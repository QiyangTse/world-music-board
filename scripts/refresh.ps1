param([switch]$Demo)

$root = Split-Path -Parent $PSScriptRoot

if ($Demo) {
  node (Join-Path $root "scripts\fetch-spotify.js") --demo
} else {
  node (Join-Path $root "scripts\fetch-spotify.js")
}

if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

& (Join-Path $root "scripts\build-mobile.ps1")
