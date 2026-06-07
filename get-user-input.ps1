$transcriptPath = "C:\Users\v.vgovindaraj\.gemini\antigravity\brain\4076b2e5-6d9f-4836-87d9-c59d7c2c26d3\.system_generated\logs\transcript.jsonl"
$lines = Get-Content -Path $transcriptPath

foreach ($line in $lines) {
    if ($line -match '"type":"USER_INPUT"') {
        $obj = ConvertFrom-Json $line
        if ($obj.content -match "video reference links are not matching") {
            Write-Host "FOUND MATCHING USER REQUEST:" -ForegroundColor Green
            Write-Host $obj.content
            $obj.content | Out-File -FilePath "C:\Users\v.vgovindaraj\AI-Prototypes\CareerAcceleratorPlatform\requested_topics.txt"
        }
    }
}
