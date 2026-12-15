"""car01 - If your car ever falls into water... Facts + sources: scenes.js."""
import sys
from pathlib import Path
HERE = Path(__file__).parent
sys.path.insert(0, str(HERE.parent.parent))
from house import Film

W = HERE.parent.parent / "work" / "car01"
F = Film(W, (HERE / "script.txt").read_text(), W / "assets" / "voice.json", tail=0.6)
F.captions(max_words=3)
for i in (7, 11, 21, 26, 32, 37, 39, 48, 53, 57, 66, 74):
    F.sfx.append((F.S[i] - 0.14, "whoosh"))
F.write((HERE / "scenes.js").read_text(), cap_style=sys.argv[1] if len(sys.argv) > 1 else "brand")
