"""space01 - What happens to your body in space without a suit? (channel video #1). Facts + sources: scenes.js / post.json."""
import sys
from pathlib import Path
HERE = Path(__file__).parent
sys.path.insert(0, str(HERE.parent.parent))
from house import Film

W = HERE.parent.parent / "work" / "space01"
F = Film(W, (HERE / "script.txt").read_text(), W / "assets" / "voice.json", tail=1.4)
F.captions(max_words=3)
for i in (5, 16, 20, 25, 30, 38, 41, 45, 57):   # a soft whoosh on every cut
    F.sfx.append((F.S[i] - 0.14, "whoosh"))
F.write((HERE / "scenes.js").read_text())

