# -*- coding: utf-8 -*-
import fitz  # PyMuPDF
from pathlib import Path

pdf_path = r"C:\Users\tatha\OneDrive\Documents\personal\Thesis\Tathagata_Ghosh_236477_Thesis_compressed.pdf"
out_dir = Path(r"C:\Users\tatha\OneDrive\Documents\personal\assets\thesis")
out_dir.mkdir(parents=True, exist_ok=True)

# Key pages: 1=title, 6=Fig1.3 setup, 20=Fig3.6 architecture, 38=Fig4.1 ontology, 57=Fig5.3 knowledge graph
pages_to_extract = [0, 5, 19, 37, 56]  # 0-based
names = ["title", "draco-setup", "architecture", "ontology", "knowledge-graph"]

doc = fitz.open(pdf_path)
for i, page_idx in enumerate(pages_to_extract):
    if page_idx >= len(doc):
        continue
    page = doc[page_idx]
    mat = fitz.Matrix(2, 2)  # 2x scale for clarity
    pix = page.get_pixmap(matrix=mat, alpha=False)
    out_path = out_dir / f"{names[i]}.png"
    pix.save(str(out_path))
    print(f"Saved {out_path}")
doc.close()
print("Done.")
