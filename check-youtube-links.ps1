# PowerShell Script to check playability of YouTube links in app.js
$appJsPath = "app.js"
if (-not (Test-Path $appJsPath)) {
    Write-Error "app.js not found."
    Exit 1
}

$content = Get-Content -Raw -Path $appJsPath
# Find all youtube URLs
$regex = 'https?://(?:www\.)?youtube\.com/watch\?v=[a-zA-Z0-9_-]+|https?://youtu\.be/[a-zA-Z0-9_-]+|https?://(?:www\.)?youtube\.com/playlist\?list=[a-zA-Z0-9_-]+'
$matches = [regex]::Matches($content, $regex)

$uniqueUrls = @()
foreach ($m in $matches) {
    $url = $m.Value
    if ($uniqueUrls -notcontains $url) {
        $uniqueUrls += $url
    }
}

Write-Host "Found $($uniqueUrls.Count) unique YouTube links. Testing oEmbed validation..." -ForegroundColor Cyan

$successCount = 0
$failCount = 0

# Set security protocol for WebRequests
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

foreach ($url in $uniqueUrls) {
    # If it is a playlist, the oEmbed URL has a different endpoint or we can try oEmbed for playlists
    if ($url -like "*playlist*") {
        $oembedUrl = "https://www.youtube.com/oembed?url=$([uri]::EscapeDataString($url))&format=json"
    } else {
        $oembedUrl = "https://www.youtube.com/oembed?url=$([uri]::EscapeDataString($url))&format=json"
    }
    
    Write-Host "Checking: $url" -NoNewline
    try {
        $response = Invoke-RestMethod -Uri $oembedUrl -Method Get -TimeoutSec 10 -UserAgent "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
        Write-Host " -> OK! (Title: $($response.title))" -ForegroundColor Green
        $successCount++
    } catch {
        # Check status code or error
        $errMsg = $_.Exception.Message
        if ($_.Exception.InnerException) {
            $errMsg += " | " + $_.Exception.InnerException.Message
        }
        
        Write-Host " -> FAILED! ($errMsg)" -ForegroundColor Red
        $failCount++
    }
}

Write-Host "`nTest complete: $successCount Succeeded, $failCount Failed." -ForegroundColor Cyan
