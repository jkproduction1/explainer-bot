"""cast01 - Why the cast saw does not cut your skin. Facts + sources: scenes.js."""
import sys
from pathlib import Path
HERE = Path(__file__).parent
sys.path.insert(0, str(HERE.parent.parent))
from house import Film

W = HERE.parent.parent / "work" / "cast01"
F = Film(W, (HERE / "script.txt").read_text(), W / "assets" / "voice.json", tail=0.6)
F.captions(max_words=3)
for i in (9, 18, 22, 25, 28, 39, 47, 50, 56, 64):
    F.sfx.append((F.S[i] - 0.14, "whoosh"))
F.write((HERE / "scenes.js").read_text(), cap_style=sys.argv[1] if len(sys.argv) > 1 else "brand")
