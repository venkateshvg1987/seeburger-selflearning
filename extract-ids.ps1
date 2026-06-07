$filePath = "C:\Users\v.vgovindaraj\.gemini\antigravity\brain\4076b2e5-6d9f-4836-87d9-c59d7c2c26d3\.system_generated\steps\1331\content.md"
if (-not (Test-Path $filePath)) {
    Write-Error "File not found."
    Exit 1
}

$text = Get-Content -Raw -Path $filePath
# Look for videoId:"..." or watch?v=...
$regex1 = 'videoId":"([^"]+)"'
$regex2 = 'watch\?v=([a-zA-Z0-9_-]+)'

$ids = @()

$matches1 = [regex]::Matches($text, $regex1)
foreach ($m in $matches1) {
    $id = $m.Groups[1].Value
    if ($ids -notcontains $id) { $ids += $id }
}

$matches2 = [regex]::Matches($text, $regex2)
foreach ($m in $matches2) {
    $id = $m.Groups[1].Value
    if ($ids -notcontains $id) { $ids += $id }
}

Write-Host "Found $($ids.Count) video IDs in the file:" -ForegroundColor Cyan
foreach ($id in $ids) {
    Write-Host "https://www.youtube.com/watch?v=$id"
}
