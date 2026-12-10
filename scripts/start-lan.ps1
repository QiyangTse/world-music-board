$root = Split-Path -Parent $PSScriptRoot
$port = 8080

$listenerLine = netstat -ano | Select-String ":${port}\s" | Select-String "LISTENING" | Select-Object -First 1
if (-not $listenerLine) {
  $nodePath = (Get-Command node -ErrorAction SilentlyContinue).Source
  if (-not $nodePath) {
    Write-Error "未找到 node，请先安装 Node.js 或确认 PATH。"
    exit 1
  }
  Start-Process -FilePath $nodePath -ArgumentList "`"$root\work\serve.js`"" -WorkingDirectory $root -WindowStyle Hidden
  Start-Sleep -Seconds 1
  Write-Host "已启动局域网服务，端口 $port。"
} else {
  $pidMatch = [regex]::Match($listenerLine.Line, "\s(\d+)\s*$")
  Write-Host "端口 $port 已在监听$(if ($pidMatch.Success) { "（PID $($pidMatch.Groups[1].Value)）" })。"
}

$ipLine = ipconfig | Select-String "IPv4" | Select-Object -First 1
$ip = if ($ipLine -match "(\d{1,3}(\.\d{1,3}){3})") { $matches[1] } else { "本机IP" }
Write-Host "手机同 Wi-Fi 打开：http://${ip}:${port}/"
