# -*- coding: utf-8 -*-
from pypdf import PdfReader

path = r"C:\Users\tatha\OneDrive\Documents\personal\Thesis\Tathagata_Ghosh_236477_Thesis_compressed.pdf"
out = r"C:\Users\tatha\OneDrive\Documents\personal\Thesis\thesis_text.txt"

r = PdfReader(path)
with open(out, "w", encoding="utf-8") as f:
    for i in range(len(r.pages)):
        t = r.pages[i].extract_text()
        if t:
            t = t.replace("\ufb02", "fl").replace("\u2019", "'").replace("\u2013", "-")
            f.write("--- Page " + str(i + 1) + " ---\n")
            f.write(t)
            f.write("\n\n")
print("Done. Pages:", len(r.pages))
