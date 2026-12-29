# Windows標準 PowerShell 5.1 ローカルHTTPサーバー（TcpListener方式・追加ソフト＆管理者権限不要）
param(
    [int]$Port = 8765
)

$ErrorActionPreference = "Stop"
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$RootDir = Split-Path -Parent $ScriptDir

$MimeTypes = @{
    ".html" = "text/html; charset=utf-8"
    ".css"  = "text/css; charset=utf-8"
    ".js"   = "application/javascript; charset=utf-8"
    ".json" = "application/json; charset=utf-8"
    ".svg"  = "image/svg+xml"
    ".png"  = "image/png"
    ".ico"  = "image/x-icon"
    ".webm" = "audio/webm"
}

$Listener = New-Object System.Net.Sockets.TcpListener([System.Net.IPAddress]::Loopback, $Port)
$Listener.Start()

Write-Host "========================================================"
Write-Host "  広島ガイド道場 ローカルサーバー起動中"
Write-Host "  URL: http://127.0.0.1:$Port/"
Write-Host "  終了するにはこのウィンドウを閉じてください (Ctrl+C)"
Write-Host "========================================================"

try {
    while ($true) {
        $Client = $Listener.AcceptTcpClient()
        try {
            $Client.ReceiveTimeout = 3000
            $Stream = $Client.GetStream()
            $Reader = New-Object System.IO.StreamReader($Stream, [System.Text.Encoding]::ASCII, $false, 1024, $true)
            $RequestLine = $Reader.ReadLine()
            if ([string]::IsNullOrWhiteSpace($RequestLine)) {
                $Client.Close()
                continue
            }
            # 残りのヘッダーを読み飛ばす
            while ($true) {
                $Line = $Reader.ReadLine()
                if ([string]::IsNullOrEmpty($Line)) { break }
            }

            $Parts = $RequestLine.Split(" ")
            $RawTarget = if ($Parts.Length -ge 2) { $Parts[1] } else { "/" }
            $PathOnly = $RawTarget.Split("?")[0]
            $RelPath = [System.Uri]::UnescapeDataString($PathOnly.TrimStart("/"))
            if ([string]::IsNullOrWhiteSpace($RelPath)) { $RelPath = "index.html" }

            $SafeRel = $RelPath.Replace("/", "\")
            $FullPath = [System.IO.Path]::GetFullPath((Join-Path $RootDir $SafeRel))

            if (-not $FullPath.StartsWith($RootDir, [System.StringComparison]::OrdinalIgnoreCase)) {
                $Header = "HTTP/1.1 403 Forbidden`r`nContent-Length: 9`r`nConnection: close`r`n`r`nForbidden"
                $HBytes = [System.Text.Encoding]::ASCII.GetBytes($Header)
                $Stream.Write($HBytes, 0, $HBytes.Length)
            } elseif (Test-Path -LiteralPath $FullPath -PathType Leaf) {
                $Ext = [System.IO.Path]::GetExtension($FullPath).ToLowerInvariant()
                $ContentType = if ($MimeTypes.ContainsKey($Ext)) { $MimeTypes[$Ext] } else { "application/octet-stream" }
                $Body = [System.IO.File]::ReadAllBytes($FullPath)
                $Header = "HTTP/1.1 200 OK`r`nContent-Type: $ContentType`r`nContent-Length: $($Body.Length)`r`nCache-Control: no-cache`r`nConnection: close`r`n`r`n"
                $HBytes = [System.Text.Encoding]::ASCII.GetBytes($Header)
                $Stream.Write($HBytes, 0, $HBytes.Length)
                $Stream.Write($Body, 0, $Body.Length)
            } else {
                $Header = "HTTP/1.1 404 Not Found`r`nContent-Length: 9`r`nConnection: close`r`n`r`nNot Found"
                $HBytes = [System.Text.Encoding]::ASCII.GetBytes($Header)
                $Stream.Write($HBytes, 0, $HBytes.Length)
            }
            $Stream.Flush()
        } catch {
            # 単一クライアント切断等は無視して継続
        } finally {
            $Client.Close()
        }
    }
} finally {
    $Listener.Stop()
}
