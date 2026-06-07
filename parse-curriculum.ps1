$content = Get-Content -Path "app.js"
$dept = ""
$level = ""
$module = ""
$inVideos = $false
$vids = @()

foreach ($line in $content) {
    $trimmed = $line.Trim()
    
    if ($trimmed -match '^"(Consulting|Support|Product Development)"\s*:\s*\{') {
        $dept = $Matches[1]
    }
    elseif ($trimmed -match '^"(Beginner|Intermediate|Expert)"\s*:\s*\{') {
        $level = $Matches[1]
    }
    elseif ($trimmed -match '^title\s*:\s*"([^"]+)",' -and $line.StartsWith("                    title:")) {
        $module = $Matches[1]
        $vids = @()
    }
    elseif ($trimmed -match '^videos\s*:\s*\[') {
        $inVideos = $true
    }
    elseif ($inVideos) {
        if ($trimmed -match '^\]') {
            $inVideos = $false
            if ($vids.Count -eq 0) {
                Write-Host "WARNING: $dept - $level - $module has NO video links!" -ForegroundColor Yellow
            } else {
                Write-Host "$dept - $level - $module has $($vids.Count) video(s): $([string]::Join(', ', $vids))" -ForegroundColor Green
            }
        }
        elseif ($trimmed -match 'url\s*:\s*"([^"]+)"') {
            $vids += $Matches[1]
        }
    }
}
