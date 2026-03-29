# Regenerates ../Tathagata_Ghosh_Resume.pdf from the HTML source (Chrome headless).
$ErrorActionPreference = "Stop"
$chrome = "${env:ProgramFiles}\Google\Chrome\Application\chrome.exe"
if (-not (Test-Path $chrome)) {
  $chrome = "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe"
}
$html = Join-Path $PSScriptRoot "Tathagata_Ghosh_Resume.html"
$pdf = Join-Path (Join-Path $PSScriptRoot "..") "Tathagata_Ghosh_Resume.pdf"
$uri = "file:///" + ($html.Replace("\", "/"))
& $chrome --headless --disable-gpu --no-pdf-header-footer --print-to-pdf="$pdf" $uri
Write-Host "Wrote $pdf"
