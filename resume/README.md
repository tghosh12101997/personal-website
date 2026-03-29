# Resume (print / PDF)

- **Source:** `Tathagata_Ghosh_Resume.html` + `resume-print.css`
- **Built PDF (site root):** `../Tathagata_Ghosh_Resume.pdf` — used by the portfolio “Download CV” buttons.

## Regenerate the PDF (Windows)

From the `resume` folder, in PowerShell:

```powershell
$chrome = "C:\Program Files\Google\Chrome\Application\chrome.exe"
$html = Join-Path $PSScriptRoot "Tathagata_Ghosh_Resume.html"
$pdf  = Join-Path $PSScriptRoot "..\Tathagata_Ghosh_Resume.pdf"
& $chrome --headless --disable-gpu --no-pdf-header-footer --print-to-pdf="$pdf" "file:///$($html.Replace('\','/'))"
```

Or: open `Tathagata_Ghosh_Resume.html` in Chrome → **Print** → **Save as PDF** → A4.

After editing content, regenerate and commit the updated `Tathagata_Ghosh_Resume.pdf`.
