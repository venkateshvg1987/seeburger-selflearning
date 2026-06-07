$content = Get-Content -Path "app.js"
$dept = ""
$level = ""
$module = ""
$inVideos = $false

foreach ($line in $content) {
    $trimmed = $line.Trim()
    if ($trimmed -match '^"(Consulting|Support)"\s*:\s*\{') {
        $dept = $Matches[1]
    }
    elseif ($trimmed -match '^"(Beginner|Intermediate|Expert)"\s*:\s*\{') {
        $level = $Matches[1]
    }
    elseif ($trimmed -match '^title\s*:\s*"([^"]+)",' -and $line.StartsWith("                    title:")) {
        $module = $Matches[1]
    }
    elseif ($trimmed -match '^videos\s*:\s*\[') {
        $inVideos = $true
    }
    elseif ($inVideos) {
        if ($trimmed -match '^\]') {
            $inVideos = $false
        }
        elseif ($trimmed -match 'title\s*:\s*"([^"]+)"\s*,\s*url\s*:\s*"([^"]+)"') {
            Write-Host "$dept | $level | $module | Title: $($Matches[1]) | URL: $($Matches[2])"
        }
    }
}
