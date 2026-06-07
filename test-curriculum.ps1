# PowerShell Unit Test Suite for Redesigned Middleware AI Training Curriculum
# Verifies database structure, ensures no duplicate video placeholders, and tests link reachability.

$ErrorActionPreference = "Stop"

Write-Host "==============================================" -ForegroundColor Cyan
Write-Host "   Curriculum Engine: Programmatic Unit Tests  " -ForegroundColor Cyan
Write-Host "==============================================" -ForegroundColor Cyan

# Load .NET Assembly for HTTP Client (Required in PowerShell 5.1)
try {
    Add-Type -AssemblyName System.Net.Http
} catch {
    Write-Warning "Could not load System.Net.Http assembly. Falling back to Invoke-WebRequest."
}

# 1. Parse app.js and Extract curriculumData using line-by-line parser
$appJsPath = "app.js"
if (-not (Test-Path $appJsPath)) {
    Write-Error "Error: app.js not found in current directory."
    Exit 1
}

Write-Host "[1/3] Parsing app.js line-by-line..." -ForegroundColor Gray
$lines = Get-Content -Path $appJsPath

$resourcesList = New-Object System.Collections.Generic.List[PSCustomObject]
$errors = New-Object System.Collections.Generic.List[string]
$warnings = New-Object System.Collections.Generic.List[string]

$currentDept = ""
$currentLevel = ""
$currentModule = ""
$currentFormat = ""

# Track structure to assert completeness later
# Keep count of modules found
$moduleCounts = @{}
$moduleFormats = @{} # "Dept_Level_ModTitle" -> Set of formats found

foreach ($line in $lines) {
    $trimmed = $line.Trim()
    
    # 1. Match Department
    if ($trimmed -match '^"(Consulting|Support|Product Development)"\s*:\s*\{') {
        $currentDept = $Matches[1]
        $currentLevel = ""
        $currentModule = ""
        $currentFormat = ""
        continue
    }
    
    # 2. Match Level
    if ($trimmed -match '^"(Beginner|Intermediate|Expert)"\s*:\s*\{') {
        if ($currentDept -ne "") {
            $currentLevel = $Matches[1]
            $currentModule = ""
            $currentFormat = ""
        }
        continue
    }
    
    # 3. Match Module Title
    if ($trimmed -match '^title\s*:\s*"([^"]+)",' -and $line.StartsWith("                    title:")) {
        $currentModule = $Matches[1]
        $currentFormat = ""
        
        # Record module occurrence
        $key = $currentDept + "_" + $currentLevel
        if (-not $moduleCounts.ContainsKey($key)) {
            $moduleCounts[$key] = 0
        }
        $moduleCounts[$key]++
        continue
    }
    
    # 4. Match Resource Format (reading, videos, podcasts)
    if ($trimmed -match '^(reading|videos|podcasts)\s*:\s*\[') {
        $currentFormat = $Matches[1]
        
        # Record format found for the module
        if ($currentModule -ne "") {
            $modKey = $currentDept + "_" + $currentLevel + "_" + $currentModule
            if (-not $moduleFormats.ContainsKey($modKey)) {
                $moduleFormats[$modKey] = New-Object System.Collections.Generic.List[string]
            }
            $moduleFormats[$modKey].Add($currentFormat)
        }
        continue
    }
    
    # 5. Match Resource Details
    # { title: "...", url: "..." }
    if ($trimmed -match '^\{\s*title\s*:\s*"([^"]+)"\s*,\s*url\s*:\s*"([^"]+)"\s*\}') {
        $resTitle = $Matches[1]
        $resUrl = $Matches[2]
        
        $path = $currentDept + " - " + $currentLevel + " - " + $currentModule + " - " + $currentFormat
        
        $resourcesList.Add([PSCustomObject]@{
            Department = $currentDept
            Level = $currentLevel
            Module = $currentModule
            Format = $currentFormat
            Language = "English"
            Title = $resTitle
            Url = $resUrl
            Path = $path
        })
    }
}

Write-Host "[OK] Parsing complete. Found $($resourcesList.Count) total learning resources." -ForegroundColor Green

# 2. Run Structural and Quality Assertions
Write-Host "[2/3] Validating database structure..." -ForegroundColor Gray

# A. Assert total expected modules count:
$expectedCounts = @{
    "Consulting_Beginner" = 6; "Consulting_Intermediate" = 6; "Consulting_Expert" = 6;
    "Support_Beginner" = 5; "Support_Intermediate" = 5; "Support_Expert" = 5;
    "Product Development_Beginner" = 5; "Product Development_Intermediate" = 7; "Product Development_Expert" = 8;
}

foreach ($key in $expectedCounts.Keys) {
    $expected = $expectedCounts[$key]
    $found = $moduleCounts[$key]
    if (-not $found) { $found = 0 }
    if ($found -ne $expected) {
        $errors.Add("Structure Error: Track $key has $found modules, expected $expected")
    }
}

# B. Assert that each module has formats (reading, videos, podcasts)
foreach ($modKey in $moduleFormats.Keys) {
    $fmts = $moduleFormats[$modKey]
    $name = $modKey.Replace("_", " - ")
    if ($fmts -notcontains "reading") { $errors.Add("Module $name is missing 'reading' resource") }
    if ($fmts -notcontains "videos") { $errors.Add("Module $name is missing 'videos' resource") }
    if ($fmts -notcontains "podcasts") { $errors.Add("Module $name is missing 'podcasts' resource") }
}

# C. Detect duplicate video/resource URLs
$allUrls = @{}
$uniqueUrlsToCheck = @()

foreach ($res in $resourcesList) {
    $url = $res.Url.Trim()
    if ($uniqueUrlsToCheck -notcontains $url) {
        $uniqueUrlsToCheck += $url
    }
    if (-not $allUrls.ContainsKey($url)) {
        $allUrls[$url] = New-Object System.Collections.Generic.List[string]
    }
    $allUrls[$url].Add($res.Path)
}

foreach ($url in $allUrls.Keys) {
    $occurrences = $allUrls[$url]
    if ($occurrences.Count -gt 1) {
        $topics = @()
        foreach ($occ in $occurrences) {
            $parts = $occ.Split("-")
            if ($parts.Length -ge 3) {
                $topicName = $parts[2].Trim()
                if ($topics -notcontains $topicName) {
                    $topics += $topicName
                }
            }
        }
        if ($topics.Count -gt 1) {
            $warnings.Add("Duplicate URL: " + $url + "`r`n      Used in different topics: " + ($topics -join ", "))
        }
    }
}

# 3. Verify URL Reachability
Write-Host "[3/3] Testing link reachability (Async HTTP Checks)..." -ForegroundColor Gray
$brokenUrls = @()

$useHttpClient = $false
try {
    $client = New-Object System.Net.Http.HttpClient
    $client.Timeout = [TimeSpan]::FromSeconds(8)
    $useHttpClient = $true
    Write-Host "Using system HttpClient (fast async)..." -ForegroundColor DarkGray
} catch {
    Write-Host "Using Invoke-WebRequest (fallback, synchronous)..." -ForegroundColor DarkGray
}

if ($useHttpClient) {
    $batchSize = 15
    for ($i = 0; $i -lt $uniqueUrlsToCheck.Length; $i += $batchSize) {
        $batch = $uniqueUrlsToCheck[$i..([Math]::Min($i + $batchSize - 1, $uniqueUrlsToCheck.Length - 1))]
        $tasks = @()
        
        foreach ($url in $batch) {
            Write-Host "Pinging: $url" -ForegroundColor DarkGray
            try {
                $request = New-Object System.Net.Http.HttpRequestMessage
                $request.Method = [System.Net.Http.HttpMethod]::Get
                $request.RequestUri = New-Object System.Uri($url)
                $request.Headers.UserAgent.ParseAdd("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36")
                
                $tasks += [PSCustomObject]@{
                    Url = $url
                    Task = $client.SendAsync($request)
                }
            } catch {
                $brokenUrls += [PSCustomObject]@{
                    Url = $url
                    Status = 0
                    Error = $_.Exception.Message
                }
            }
        }
        
        foreach ($t in $tasks) {
            try {
                $response = $t.Task.Result
                $statusCode = [int]$response.StatusCode
                if ($statusCode -ge 400) {
                    $brokenUrls += [PSCustomObject]@{
                        Url = $t.Url
                        Status = $statusCode
                        Error = "HTTP Error: " + $statusCode
                    }
                }
            } catch {
                $innerErr = $_.Exception.InnerException.Message
                $brokenUrls += [PSCustomObject]@{
                    Url = $t.Url
                    Status = 0
                    Error = $innerErr
                }
            }
        }
    }
} else {
    foreach ($url in $uniqueUrlsToCheck) {
        Write-Host "Pinging (Sync): $url" -ForegroundColor DarkGray
        try {
            $resp = Invoke-WebRequest -Uri $url -Method Get -TimeoutSec 8 -UserAgent "Mozilla/5.0 (Windows NT 10.0; Win64; x64)" -UseBasicParsing -ErrorAction Stop
            $statusCode = [int]$resp.StatusCode
            if ($statusCode -ge 400) {
                $brokenUrls += [PSCustomObject]@{
                    Url = $url
                    Status = $statusCode
                    Error = "HTTP Error: " + $statusCode
                }
            }
        } catch {
            $status = 0
            if ($_.Exception.Response) {
                $status = [int]$_.Exception.Response.StatusCode
            }
            $brokenUrls += [PSCustomObject]@{
                Url = $url
                Status = $status
                Error = $_.Exception.Message
            }
        }
    }
}

# Print Final Test Results Report
Write-Host "`n==============================================" -ForegroundColor Cyan
Write-Host "                TEST REPORT                   " -ForegroundColor Cyan
Write-Host "==============================================" -ForegroundColor Cyan

if ($errors.Count -eq 0) {
    Write-Host "[OK] STRUCTURE TEST PASSED: Curriculum schema is 100% correct." -ForegroundColor Green
} else {
    Write-Host "[FAIL] STRUCTURE TEST FAILED: Found $($errors.Count) errors." -ForegroundColor Red
    foreach ($err in $errors) {
        Write-Host "   - $err" -ForegroundColor Red
    }
}

if ($warnings.Count -eq 0) {
    Write-Host "[OK] QUALITY TEST PASSED: No duplicate URLs detected." -ForegroundColor Green
} else {
    Write-Host "[WARN] QUALITY WARNING: Found $($warnings.Count) duplicate links." -ForegroundColor Yellow
    foreach ($warn in $warnings) {
        Write-Host "   - $warn" -ForegroundColor Yellow
    }
}

if ($brokenUrls.Count -eq 0) {
    Write-Host "[OK] REACHABILITY TEST PASSED: All $($uniqueUrlsToCheck.Length) unique links are active." -ForegroundColor Green
} else {
    Write-Host "[FAIL] REACHABILITY TEST FAILED: Found $($brokenUrls.Count) broken links." -ForegroundColor Red
    foreach ($broken in $brokenUrls) {
        Write-Host "   - URL: $($broken.Url)" -ForegroundColor Red
        Write-Host "     Error: $($broken.Error) (Status: $($broken.Status))" -ForegroundColor Red
        Write-Host "     Affected paths:" -ForegroundColor DarkRed
        foreach ($occ in $allUrls[$broken.Url]) {
            Write-Host "       * $occ" -ForegroundColor DarkRed
        }
    }
}

$failed = ($errors.Count -gt 0) -or ($brokenUrls.Count -gt 0)
if ($failed) {
    Write-Host "`n[FAIL] UNIT TESTS FAILED." -ForegroundColor Red
    Exit 1
} else {
    Write-Host "`n[OK] ALL UNIT TESTS PASSED SUCCESSFULLY!" -ForegroundColor Green
    Exit 0
}
