Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$out = Join-Path $root "outputs"

function New-Icon([int]$size, [string]$fileName) {
  $bmp = New-Object System.Drawing.Bitmap($size, $size)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias

  $rect = New-Object System.Drawing.Rectangle(0, 0, $size, $size)
  $brush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
    $rect,
    [System.Drawing.Color]::FromArgb(250, 36, 60),
    [System.Drawing.Color]::FromArgb(255, 107, 129),
    45
  )

  $radius = [int]($size * 0.22)
  $diameter = $radius * 2
  $shape = New-Object System.Drawing.Drawing2D.GraphicsPath
  $shape.AddArc(0, 0, $diameter, $diameter, 180, 90)
  $shape.AddArc($size - $diameter, 0, $diameter, $diameter, 270, 90)
  $shape.AddArc($size - $diameter, $size - $diameter, $diameter, $diameter, 0, 90)
  $shape.AddArc(0, $size - $diameter, $diameter, $diameter, 90, 90)
  $shape.CloseFigure()
  $g.FillPath($brush, $shape)

  $white = [System.Drawing.Brushes]::White
  $s = $size / 512.0

  $beam = [System.Drawing.PointF[]]@(
    [System.Drawing.PointF]::new([float](250 * $s), [float](120 * $s)),
    [System.Drawing.PointF]::new([float](400 * $s), [float](96 * $s)),
    [System.Drawing.PointF]::new([float](400 * $s), [float](142 * $s)),
    [System.Drawing.PointF]::new([float](250 * $s), [float](166 * $s))
  )
  $g.FillPolygon($white, $beam)
  $g.FillRectangle($white, [float](250 * $s), [float](120 * $s), [float](26 * $s), [float](190 * $s))
  $g.FillRectangle($white, [float](374 * $s), [float](96 * $s), [float](26 * $s), [float](190 * $s))
  $g.FillEllipse($white, [float](196 * $s), [float](300 * $s), [float](86 * $s), [float](64 * $s))
  $g.FillEllipse($white, [float](320 * $s), [float](276 * $s), [float](86 * $s), [float](64 * $s))

  $path = Join-Path $out $fileName
  $bmp.Save($path, [System.Drawing.Imaging.ImageFormat]::Png)
  $g.Dispose()
  $bmp.Dispose()
  Write-Host "已生成 $fileName"
}

New-Icon 512 "icon-512.png"
New-Icon 192 "icon-192.png"
New-Icon 180 "icon-180.png"
