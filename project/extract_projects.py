# -*- coding: utf-8 -*-
from pypdf import PdfReader
from pathlib import Path

base = Path(r"C:\Users\tatha\OneDrive\Documents\personal\project")
files = ["ocr.pdf", "OTTOBoT.pdf", "project partner.pdf"]
out_dir = base / "extracted"
out_dir.mkdir(exist_ok=True)

for f in files:
    path = base / f
    if not path.exists():
        print(f"Skip {f}")
        continue
    name = path.stem.replace(" ", "_")
    out_path = out_dir / f"{name}.txt"
    try:
        r = PdfReader(str(path))
        with open(out_path, "w", encoding="utf-8") as out:
            for i in range(min(25, len(r.pages))):
                t = r.pages[i].extract_text()
                if t:
                    t = t.replace("\ufb02", "fl").replace("\u2019", "'").replace("\u2013", "-")
                    out.write("--- Page " + str(i + 1) + " ---\n")
                    out.write(t)
                    out.write("\n\n")
        print(f"OK {f} -> {out_path} ({len(r.pages)} pages)")
    except Exception as e:
        print(f"Error {f}: {e}")
