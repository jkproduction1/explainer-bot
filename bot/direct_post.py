"""ONE-OFF direct scheduling (no Telegram tap), used only when Jan explicitly asks for it (2026-12-17, elevator01).
Takes a folder from the `videos` branch and schedules it exactly like a ✅ tap would (same pinned accounts, same checks).
Normal flow stays: release.yml -> Telegram ✅ -> post-approved.yml."""
import os
import sys
from datetime import datetime, timedelta

from . import poster


def main(name: str):
    folder = poster.fetch_video(name)
    when = datetime.now(poster.TZ) + timedelta(minutes=int(os.getenv("DELAY_MIN", "10")))
    res = poster.schedule(folder, when)
    print("scheduled", name, when.isoformat(), [(r.get("post") or {}).get("_id") for r in res])


if __name__ == "__main__":
    main(sys.argv[1])
