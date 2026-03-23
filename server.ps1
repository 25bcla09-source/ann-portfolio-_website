$port = 8000
$root = Get-Location

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$port/")
$listener.Start()

Write-Host "Listening on http://localhost:$port/"

try {
    while ($listener.IsListening) {

        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response

        $localPath = $request.Url.LocalPath

        if ($localPath -eq "/") {
            $localPath = "/index.html"
        }

        $path = Join-Path $root $localPath.TrimStart("/")

        if (Test-Path $path -PathType Leaf) {

            $ext = [System.IO.Path]::GetExtension($path)

            switch ($ext) {
                ".html" { $response.ContentType = "text/html" }
                ".js"   { $response.ContentType = "application/javascript" }
                ".css"  { $response.ContentType = "text/css" }
                ".json" { $response.ContentType = "application/json" }
                ".png"  { $response.ContentType = "image/png" }
                ".jpg"  { $response.ContentType = "image/jpeg" }
                ".jpeg" { $response.ContentType = "image/jpeg" }
                default { $response.ContentType = "application/octet-stream" }
            }

            try {
                $buffer = [System.IO.File]::ReadAllBytes($path)
                $response.ContentLength64 = $buffer.Length
                $response.OutputStream.Write($buffer, 0, $buffer.Length)
            } catch {
                $response.StatusCode = 500
            }

        } else {
            $response.StatusCode = 404
        }

        $response.OutputStream.Close()
        $response.Close()
    }
}
finally {
    $listener.Stop()
}
