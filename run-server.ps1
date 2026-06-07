# run-server.ps1
# A lightweight, zero-dependency .NET HTTP Server running on PowerShell.
# Serves index.html, styles.css, app.js and files on http://localhost:8080/

$port = 8080
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$port/")

try {
    $listener.Start()
    Write-Host "==================================================" -ForegroundColor Cyan
    Write-Host "  INTEGRA AI ACADEMY - LOCAL DEVSERVER RUNNING" -ForegroundColor Magenta
    Write-Host "  URL: http://localhost:$port/" -ForegroundColor Green
    Write-Host "  Press Ctrl+C in this console to stop the server." -ForegroundColor Yellow
    Write-Host "==================================================" -ForegroundColor Cyan
    
    $currentDir = Get-Location
    
    while ($listener.IsListening) {
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response
        
        # Clean up URL path
        $urlPath = $request.Url.LocalPath
        if ($urlPath -eq "/") {
            $urlPath = "/index.html"
        }
        
        # Combine directory and file path safely
        $filePath = Join-Path $currentDir $urlPath.TrimStart('/')
        
        # Check if file exists and serve it
        if (Test-Path $filePath -PathType Leaf) {
            # Determine MIME type
            $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
            switch ($ext) {
                ".html" { $response.ContentType = "text/html; charset=utf-8" }
                ".css"  { $response.ContentType = "text/css; charset=utf-8" }
                ".js"   { $response.ContentType = "application/javascript; charset=utf-8" }
                ".json" { $response.ContentType = "application/json; charset=utf-8" }
                ".svg"  { $response.ContentType = "image/svg+xml" }
                default { $response.ContentType = "application/octet-stream" }
            }
            
            # Read and write content bytes
            $bytes = [System.IO.File]::ReadAllBytes($filePath)
            $response.ContentLength64 = $bytes.Length
            $response.OutputStream.Write($bytes, 0, $bytes.Length)
        } else {
            # File Not Found
            $response.StatusCode = 404
            $errorMsg = [System.Text.Encoding]::UTF8.GetBytes("<h1>404 File Not Found</h1><p>Path: $urlPath</p>")
            $response.ContentType = "text/html; charset=utf-8"
            $response.ContentLength64 = $errorMsg.Length
            $response.OutputStream.Write($errorMsg, 0, $errorMsg.Length)
        }
        
        # Close connection streams
        $response.OutputStream.Close()
    }
}
catch {
    Write-Error $_
}
finally {
    $listener.Stop()
}
