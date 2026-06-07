$appJs = Get-Content -Path "app.js"
$outputFile = "video_resources_dump.txt"
$out = New-Object System.Collections.Generic.List[string]

$currentDept = ""
$currentLevel = ""
$currentModule = ""
$inVideo = $false

foreach ($line in $appJs) {
    $trimmed = $line.Trim()
    
    if ($trimmed -match '^"(Consulting|Support|Product Development)"\s*:\s*\{') {
        $currentDept = $Matches[1]
    }
    elseif ($trimmed -match '^"(Beginner|Intermediate|Expert)"\s*:\s*\{') {
        $currentLevel = $Matches[1]
    }
    elseif ($trimmed -match '^title\s*:\s*"([^"]+)",' -and $line.StartsWith("                    title:")) {
        $currentModule = $Matches[1]
    }
    elseif ($trimmed -match '^"video"\s*:\s*\{') {
        $inVideo = $true
    }
    elseif ($inVideo) {
        if ($trimmed -eq "}" -or $trimmed -eq "},") {
            $inVideo = $false
        }
        elseif ($trimmed -match '^"([^"]+)"\s*:\s*\{\s*title\s*:\s*"([^"]+)"\s*,\s*url\s*:\s*"([^"]+)"\s*\}') {
            $lang = $Matches[1]
            $title = $Matches[2]
            $url = $Matches[3]
            $out.Add("$currentDept | $currentLevel | $currentModule | $lang | Title: $title | URL: $url")
        }
    }
}

$out | Set-Content -Path $outputFile
Write-Host "Dumped $($out.Count) video resources to $outputFile" -ForegroundColor Green
