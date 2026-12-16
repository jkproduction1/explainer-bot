"""Central settings for the explainer channel (second brand, separate from @theaitoolfinds)."""
import os
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"

# Shown in every Telegram message so it can never be mixed up with the other channel.
CHANNEL_LABEL = "🔬 EXPLAINER"

# SAFETY: the accounts this repo is allowed to post to. Posting is refused until IG_USERNAME is set and found in Zernio (TikTok joins once TIKTOK_USERNAME is set),
# so a video can never land on another account that happens to be connected to the same Zernio workspace.
# Set them in GitHub: Settings > Secrets and variables > Actions > Variables (IG_USERNAME, TIKTOK_USERNAME), without "@".
IG_USERNAME = os.getenv("IG_USERNAME", "").strip().lstrip("@").lower()
TIKTOK_USERNAME = os.getenv("TIKTOK_USERNAME", "").strip().lstrip("@").lower()
# YouTube channel handle (without @). Optional: YouTube Shorts join once it is set and connected in Zernio.
YOUTUBE_USERNAME = os.getenv("YOUTUBE_USERNAME", "").strip().lstrip("@").lower()

# ElevenLabs voice: "Brian" (deep, calm American narrator; Jan picked it 2026-12-15, own voice, not the first channel's)
EL_VOICE = "nPczCjzI2devNBz1zQrb"
EL_MODEL = "eleven_v4"
EL_STABILITY = 0.35   # Jan 2026-12-16: "vA Brian" acting voice (more emotion)
EL_STYLE = 0.4
EL_PAUSE_CAP = 0.35   # Jan: shorter pauses than 0.6, still keeps a beat at "..."
EL_SIMILARITY = 0.3
EL_SPEED = 1.0  # Brian at 0.9 felt too slow to Jan

# Free fallback voice (Microsoft Edge TTS) if ElevenLabs fails
VOICE = os.getenv("TTS_VOICE", "en-US-AndrewNeural")
VOICE_RATE = os.getenv("TTS_RATE", "+4%")
