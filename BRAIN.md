# BRAIN.md: how Claude makes the explainer channel's videos (v1, 2026-11-14). Read fully before every run.

> **Before every video read PLAYBOOK.md** (topic filter, beat sheet, tension toolkit, script rules, packaging, measuring, pre-flight checklist).

Second, separate brand of Jan (first one: @theaitoolfinds, repo jkproduction1/theaitoolfinds-bot — never touch that repo from here).
Account: **@oohgoodquestion** (display name "Ooh, Good Question"; Jan chose it 2026-11-14) on Instagram + TikTok.
Repo Variables IG_USERNAME / TIKTOK_USERNAME = oohgoodquestion (Jan sets them once the accounts are connected in Zernio).

## 1. What we post
- Short educational explanations of the world: science, space, Earth, the human body, "what would happen if…".
- ONE topic per video, 20–30 s, English, simple words (grandma test: anyone understands it).
- NO AI framing: no chat UI, no "type this", no "Comment KEYWORD", no tool names.
- 1 video a day to start (2 later, once we see which topics pull). Backlog: `data/topics.md`.
- Why this channel exists: on the first account the hits were pulled by the TOPIC, not the AI tool (Earth "what if" 676k,
  space, "what's inside", Pisa / tattoo / Hindenburg 87k in a day).

## 2. Structure of every video
1. **Hook = the strongest moment of the video, always** (Jan, 2026-12-15). Spoken in 2nd person ("If you ever…", "You have about…") from frame 0, the first frame already mid-action. No headline text on screen (Zack D. Films analysis, 2026-12-15).
   Best-pulling shape: **"If you ever ___, do/don't ___"** (survival, the right move is the opposite of instinct) → why instinct fails → "But…" → the steps, one every 1–2 s → loop. A visible **countdown HUD** (real seconds) when the topic has a time limit.
2. The story in 3–4 beats. Every beat is SHOWN by the picture (see §4), the voice only names it.
3. **The answer at the end** (the payoff the hook promised).
4. **No "Follow" ending** (Jan, 2026-12-15). The video is built to **loop**: the last line and the last frame lead straight back into the first one (e.g. the answer ends on the hook's image, or the last sentence finishes with the first words), so viewers watch it twice.
- Voice (ElevenLabs, Brian) + word-by-word captions + music under the voice, always. Music is quiet: clearly under the voice (Jan: quieter than space01).
- Nothing ever stands still: slow camera push-in, floating, drifting particles, twinkling stars.
- **A new shot every ~2 s, something changes every 1–2 s** (Jan, 2026-11-14 + Zack analysis 2026-12-15). A 25 s video = 10–12 shots, cut on the voice (`CUTS` = word indices in
  scenes.js). **Change the camera distance from shot to shot**: wide → close → detail → wide; go close whenever the emotion
  matters, because a face is read before anything else. Inside each shot keep a slow push-in or drift.
- **Show the whole character** (Jan, 2026-11-14). When a person is in the shot, the whole body is in frame (head to feet),
  not a cut-off bust or a floating head. Exceptions only where the fact needs a detail (a mouth, an eye, an x-ray of the
  lungs) or a short emotional close-up; even then prefer a tighter framing of the full figure over a cropped body.
- **The face acts.** The character's expression follows the situation and blends smoothly (`K.EX`: neutral, shock, scared,
  hold, gasp, faint, out, relief; `K.mixEx(a, b, t)`); add new expressions to the kit when a topic needs them.
- Stills of every shot go to Jan BEFORE the full render (he wants still references first for anything new).

- **Captions** (Jan, 2026-12-15): Bricolage 800, white, no outline/box, 3 words at a time, the spoken word gets a lime underline;
  at y ≈ 1150 (above the IG/YouTube UI). `F.captions(max_words=3)` + `F.write(..., cap_style="brand")`. Not the generic CapCut look.
- **Every object must read at first glance** (Jan, 2026-12-15: "looks like a stick"). If a shape isn't instantly recognisable
  (a half steering wheel, a strap), leave it out instead.
- **Loop ending = only the connector word** (Jan, 2026-12-15): the script ends on "So..." / "But..." and the video jumps
  back to the hook. Never repeat the hook sentence at the end, it plays twice when the video loops.
- **Rig** (2026-12-15): `K.rig(g,{x, gy, seat, sc, face, pose, ex, t, shirt, gloves, cast})` draws a full body with bones; returns `{hand, elbow, handB, head, pelvis}` so props (a saw, a phone) attach to the real hand. Poses: `K.POSE.*`, `K.walk(phase)`, `K.mixPose(a,b,t)`. Feet always land on `gy` (contact shadows built in).
- **No floating details**: zoom INTO the place instead of cutting to a plain background (see PLAYBOOK §5).
- **Every shot has a real place** (Jan, 2026-12-15): a car is always on a road, at a pump or in a garage; a memo lies on a desk
  in an office. A plain gradient/space background only for deliberate macro shots or the big re-hook moment.
- **Places must read as places**: an interior fills the WHOLE frame with its cues (a car: door panel wrapping the window, roof
  liner + grab handle, A-pillar, dashboard corner, seat, armrest switches, mirror outside). Never an object on a plain coloured
  background pretending to be a room.

- **YouTube gets its own title + description** (Jan, 2026-12-15). In post.json: `yt_title` (≤100 chars, a curiosity hook,
  ends with #shorts) and `yt_description` (2–3 plain sentences with the key fact + the source, then 3–4 hashtags incl. #shorts).
  The IG caption is not reused on YouTube.

## Blender story videos (elevator01, lightning01) – house rules (Jan, 2026-12-17/18)
- **Captions = the elevator01 style** (`overlay_el.py`): Montserrat 800, UPPERCASE, white with a thick black outline (9 px at 1080 w),
  the word being spoken in accent blue (56,214,255), 1–3 words per chunk on ONE line, short pop-in (+10 % scale for 0.09 s),
  centred at y ≈ 1180 of 1920. Max text width 900 px (auto-shrink font) so captions never run to the frame edges.
  Older notes above (Bricolage / Inter, no outline) are for the 2D/HF kit only.
- **Voice**: ElevenLabs Brian, speed 1.15, stability ~0.7–0.9, style 0–0.05, pause_cap ~0.12. Plain, calm, matter-of-fact read –
  no acted drama on short punch lines ("Flash. Bang. Nothing." must not sound theatrical or deflated). Make 2–3 variants and let Jan pick.
- **Mix**: the voice always wins. NO ducking / sidechain (Jan rejected it) — SFX and music are simply mixed lower, at a fixed level, never louder than the voice;
  music clearly audible but under it. Same balance as elevator01.
- **Workflow**: show stills for approval before any animation render; render ONE Blender job at a time (two in parallel only
  slow each other down); final render in Cycles 1080x1920 only after the voice and cut lengths are locked.
- Do only what Jan asked in that step (e.g. "make the voice" = voice only), then show it.

## 3. Facts (hard rule)
- Every number and claim is checked against reliable sources (space agencies, universities, Britannica, peer-reviewed or
  well-sourced science journalism) BEFORE the script is written. No invented numbers. If sources disagree, say the range
  ("about 10 to 15 seconds") or leave the number out.
- Sources go into `post.json` → `sources` (publish.py refuses a video without them) and as a comment at the top of scenes.js.
  Jan sees them in the Telegram approval message.

## 4. Look: "lit flat-science" (hf/kit/kit.js) — approved by Jan 2026-11-14, re-confirmed 2026-12-15
- Tested and rejected 2026-12-15: realistic Blender characters, warm studio, "Field Notes" engraving, documentary relief,
  faceless mannequins. Our cartoon character in this kit is the channel's look; don't drift back to those.
- Flat vector shapes drawn in code, then **lit**: bevel highlight from a key light top-left, core shadow bottom-right,
  teal rim light, soft drop shadows between layers, light bloom, vignette, grain, out-of-focus dust. It should read as an
  After Effects animation, not as flat stickers. Use `K.lit()` for every solid shape.
- Palette (own identity, NOT Kurzgesagt's dark blue + orange): night violet #230a5e / #4c1796, lime #c6ff3a, hot pink #ff4fa3,
  teal #2fe6d2, lavender #b79bff, white #fff8ff. Vivid, saturated (K.post adds saturation).
- No mascot (Jan: it distracts). No characters, birds, logos or looks of other channels. Own designs only.
- **Show, don't label.** Jan: labels like "You black out in ~15 s" cannot be read in time and make chaos. Each fact gets a
  visual device instead (a timer ring running out, bubbles on the tongue, a dashed ghost of the original size, a crossed-out
  explosion). A big number as a graphic is fine ("15 s"). A text label only rarely, as an extra.
- **Headline**: Bricolage Grotesque 800, white, ONE key phrase in lime with a glow. Only during the hook.
- **Captions**: Inter 600, plain white, word by word. NO shadow, NO outline, NO box or dark band behind them (Jan rejected
  all three). They sit at y ≈ 1340–1410 (above the IG/TikTok UI), so every scene keeps that strip dark and free of bright shapes.
- The kit is code, not a fixed asset set: every video may draw any new shape; the kit only guarantees the same light and feel.

## 5. Pipeline (same engine as the first channel, trimmed)
1. Pick the topic (`data/topics.md`), verify facts, write `hf/videos/<name>/script.txt` (one line, last sentence
   no "Follow" line; the last sentence loops back into the hook).
2. Voice: put `{"name": "<name>", "text": "<script>"}` into `data/voice_queue.json`, push, run workflow **Voice (ElevenLabs)**
   → `voice-samples/<name>.mp3` + `.json` (word timings) on the `videos` branch.
3. `hf/new.sh <name>` (scratch project in hf/work/<name>; `OFFLINE=1` = silent voice with estimated timings for layout tests).
4. Write `scenes.js` (`function SCENE(g, t)`), `build.py` (see hf/house.py docstring), `post.json`
   `{topic, caption, summary_cs, sources, cover_at}`; `python3 hf/videos/<name>/build.py`.
5. Check stills at several times (hook frame, every beat, end card) BEFORE the full render, then `hf/render.sh <name>`
   (about 25 s of render time per second of video on a CPU box).
6. `python3 hf/publish.py <name>` → folder on the `videos` branch; run workflow **Release video to Telegram** with that folder.
7. Jan taps ✅ / 🧪 / ❌ in Telegram; **Post approved videos** schedules it through Zernio.

## 6. Posting and safety
- **Two audio versions of every video** (Jan, 2026-12-15): `video_ig.mp4` with popular film/piano music for Instagram
  (Hans Zimmer, Max Richter, Clint Mansell, Einaudi, Yann Tiersen type: slow build, peak on the answer) made with
  `hf/remix.py`, and `video.mp4` with licensed music for YouTube Shorts (monetization goal): only YouTube Audio Library tracks
  with a Creative Commons (CC BY) licence, credit line in `post.json` → `music_credit_yt`. The poster sends them as two
  separate posts at the same time. Music library: `music/` + `music/tracks.json` (note licence + credit per track).
- Nothing is ever posted without Jan's ✅ in Telegram. Claude never posts, never touches API keys or secrets.
- Every Telegram message starts with **🔬 EXPLAINER** so it cannot be mixed up with the first channel.
- Instagram only for now (Jan, 2026-11-14); TikTok joins when the Variable TIKTOK_USERNAME is set. The poster posts ONLY to the pinned usernames and refuses otherwise
  (never "the first account in Zernio").
- Captions: 1–2 simple sentences + the question, max 4 hashtags. TikTok AI disclosure stays on (AI voice).
- Default slot 18:00 Prague (Variable POST_SLOTS, comma separated, to change or add a second one).

## 7. Brand collaborations (later, once the numbers are there)
Same look, the brand's thing becomes the topic: (a) "how it works" about their product, (b) the brand's story as a 25 s
animated explainer, (c) a normal science video "brought to you by X" (3 s end tag). The palette can take one brand colour
as an accent. Paid videos are labelled as such (TikTok commercialContentType = brand_content, IG paid partnership).
Occasional unpaid "how X works" videos about well-known products serve as samples to show brands.

## 8. Director checklist (PASS only if all true)
- Hook question readable and spoken in the first second; answer delivered at the end; the ending loops seamlessly into the first second (no "Follow" line).
- Every fact has a source in post.json; no number that is not in a source.
- Every beat understandable with the sound off (picture + caption), and nothing bright under the captions.
- No AI framing, no mascot, nothing that looks like another channel. 20–30 s. Music audible but under the voice.

## 9. Learning loop
`data/stats.json` (workflow Stats, read-only) → write what worked into `data/learnings.md` (topic type, hook wording,
retention) and reorder `data/topics.md` accordingly.
