$files = @("app.js", "new_curriculum.js")
foreach ($file in $files) {
    if (Test-Path $file) {
        Write-Host "=== Non-English Video Links in $file ===" -ForegroundColor Cyan
        $content = Get-Content -Path $file
        $inVideo = $false
        foreach ($line in $content) {
            $trimmed = $line.Trim()
            if ($trimmed -match '"video"\s*:\s*\{') {
                $inVideo = $true
                continue
            }
            if ($inVideo) {
                if ($trimmed -eq "}" -or $trimmed -eq "},") {
                    $inVideo = $false
                    continue
                }
                if ($trimmed -match '"(German|Tamil|Telugu|Hindi)"') {
                    Write-Host $trimmed
                }
            }
        }
    }
}
