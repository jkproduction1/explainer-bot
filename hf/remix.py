"""Second audio version of a rendered video (same picture, different music).

python3 hf/remix.py <name> <music.mp3> [start_sec] [out_name]
  reads  hf/work/<name>/renders/final.mp4 (picture) + assets/voice.mp3 + assets/sfx.wav
  writes hf/work/<name>/renders/final_ig.mp4 (default)   -> publish.py ships it as video_ig.mp4 for Instagram
Music sits clearly under the voice (same level as the house render) and fades out at the end.
"""
import subprocess, sys
from pathlib import Path

name, music = sys.argv[1], sys.argv[2]
start = float(sys.argv[3]) if len(sys.argv) > 3 else 0.0
out = sys.argv[4] if len(sys.argv) > 4 else "final_ig.mp4"
W = Path(__file__).resolve().parent / "work" / name
src = W / "renders" / "final.mp4"
dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(src)],
                           capture_output=True, text=True).stdout)
mix = (f"[1:a]volume=1.0[v];[2:a]volume=1.0[f];"
       f"[3:a]atrim=0:{dur:.2f},asetpts=N/SR/TB,volume=0.06,afade=t=in:d=0.4,afade=t=out:st={max(0, dur - 1.2):.2f}:d=1.2[m];"
       f"[v][f][m]amix=inputs=3:normalize=0:duration=longest,atrim=0:{dur:.2f},alimiter=limit=0.95[a]")
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(src), "-i", str(W / "assets" / "voice.mp3"), "-i", str(W / "assets" / "sfx.wav"),
                "-ss", str(start), "-i", music, "-filter_complex", mix, "-map", "0:v", "-map", "[a]",
                "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", str(W / "renders" / out)], check=True)
print("ok", W / "renders" / out)
