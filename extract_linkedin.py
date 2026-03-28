# -*- coding: utf-8 -*-
from pypdf import PdfReader
from pathlib import Path

path = Path(r"C:\Users\tatha\OneDrive\Documents\personal\linkedin _resuuume\Profile (2).pdf")
out = path.parent / "profile_extracted.txt"
r = PdfReader(str(path))
with open(out, "w", encoding="utf-8") as f:
    for i in range(min(35, len(r.pages))):
        t = r.pages[i].extract_text()
        if t:
            t = t.replace("\ufb02", "fl").replace("\u2019", "'").replace("\u2013", "-")
            f.write("--- Page " + str(i + 1) + " ---\n" + t + "\n\n")
print("Pages:", len(r.pages), "->", out)
