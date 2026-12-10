$root = Split-Path -Parent $PSScriptRoot
$htmlPath = Join-Path $root "outputs\index.html"
$jsPath = Join-Path $root "outputs\app.js"
$outPath = Join-Path $root "outputs\music-charts-mobile.html"

$html = Get-Content $htmlPath -Raw
$js = Get-Content $jsPath -Raw
$inline = "<script>" + [Environment]::NewLine + $js + [Environment]::NewLine + "</script>"
$combined = $html.Replace('<script src="app.js"></script>', $inline)

Set-Content -Encoding UTF8 -Path $outPath -Value $combined
Write-Host "已生成：outputs/music-charts-mobile.html"
