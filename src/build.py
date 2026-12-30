"""Builds index.html from src/index.src.html and the walk masks. Run: python3 src/build.py"""
from pathlib import Path
S = Path(__file__).resolve().parent
html = (S / "index.src.html").read_text(encoding="utf-8")
for tag, name in (("MASK", "plains"), ("TOWN", "town"), ("CAVE", "cave"), ("WOOD", "wood"), ("CRYPT", "crypt"), ("INN", "inn"), ("HOME", "home"), ("PASS", "pass"), ("VILLAGE", "village"), ("SWAMP", "swamp"), ("ROAD", "road"), ("CHAPEL", "chapel")):
    html = html.replace(f"@@{tag}@@", (S / "masks" / f"{name}.txt").read_text().strip())
assert "@@" not in html, "a mask is missing"
(S.parent / "index.html").write_text(html, encoding="utf-8")
print("index.html written,", len(html), "characters")
