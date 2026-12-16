# PLAYBOOK — how every @oohgoodquestion video is made

Read this before every video, top to bottom. BRAIN.md holds the channel rules and the look; this file holds the
**method**: how to pick a topic, write the script, build tension, cut it, package it and learn from it.
Built from: the Zack D. Films frame-by-frame analysis (5 videos, 2026-12-15), the Mr Omi tutorial, public Shorts
data (sources at the bottom) and Jan's notes on every video. When Jan corrects something, it goes in here the same day.

---------------------------------------------------------------------------------------------------------------------



## 000. LOCKED FORMAT (Jan, 2026-12-16) - read this first
- **What:** 3D machines and mechanisms that everyone is curious about (vehicles, aircraft, ships, space, big engineering, physics in motion). Proven format: Kinetic Studios (median ~870k views per Short in their first month) - learn from it, never clone it (no yellow bracket HUD, no same topics).
- **Topic filter:** a mechanism you only understand when you SEE it move + a number that shocks + a reason to send it to a friend. Not in the scriptwriter-skill "taken" list, not a topic Kinetic already did.
- **Look:** clean daylight 3D world (no heavy cinematic grading needed). Three modes: REALITY (machine in its world), SIMULATION (dark space with a grid floor: paths, forces, waves), X-RAY (see-through inside). Big on-screen numbers + small labels. New angle every 1.5-3 s, camera always moving with intent. No characters by default.
- **Colours:** the old violet/lime brand is dropped. New palette + logo come later; until then neutral white captions with ONE accent colour for numbers.
- **Length (Jan, 2026-12-16): max 40 s, default ~30 s.** Every shot max 2.5 s, first cut inside 2 s (13-15 shots per 30 s). A 4-5 s shot = people scroll.
- **Render:** picture is rendered in Blender (Cycles, GPU) on Jan's PC, file per video in D:\\oohgoodquestio (1080x1920 still ~8 s on the RTX 3060). The cloud three.js render was too low quality (no GPU). Voice, captions, numbers, music, Telegram stay in the cloud pipeline.
- **Real objects look real:** wires are steel, not glowing colour bars; highlight only the one that matters, with a thin outline.
- **Brand detail:** the name OOH GOOD QUESTION appears somewhere in the world of every video as a small painted detail (deck, wall, sign).
- **Captions: always ONE line** (Jan, 2026-12-16). Short chunks of 2-4 words, never wrap; shrink the font a little before ever breaking a line.
- **Everything important must read at a glance:** the key object (e.g. the arresting wires) gets extra thickness, brightness and a contrasting edge/glow against its background. Check every still for contrast (bright on dark, dark on bright) before showing Jan.
- **Loop:** the last line ends on a connector ("That's how...", "That's why...", "So...") that flows into the first line. The first line must still work on its own.
- **Voice (chosen 2026-12-16): "vA Brian"** = ElevenLabs Brian, stability 0.35, style 0.4, speed 1.0, pauses kept up to 0.35 s (defaults in bot/config.py). Write "..." where a dramatic pause belongs.


### Captions and on-screen numbers (researched 2026-12-16)
Sources are mostly caption-tool vendor guides (weak evidence, treat as starting point, verify with our own retention data).
- Position: centre, about 60% from the top (y ~1150-1200 of 1920). Never in the bottom ~450 px (title, buttons) or right ~120 px, never in the top ~220 px.
- One line, 1-3 words, UPPERCASE, heavy sans (Montserrat ExtraBold), ~80 px at 1080 wide (about 7-10% of frame height with stroke), white with thick black outline.
- The word being spoken is highlighted in the accent colour (azure #38D6FF); small pop on each new chunk.
- Big numbers (150 MPH, 300 FT, 2.0 SEC) go in the upper third (y ~400), counting up; unit small in accent.
- Labels on objects: small tag with a thin accent line pinned to the object.
- No afterburner flames / fake VFX on models (Jan: looks bad).
- Logo: white question mark, azure target dot, dark radar grid (logo A2-blue).

## 00. Long-term goal (Jan, 2026-12-15): views, reach, money
- **Shorts = reach + subscribers, not money.** Shorts RPM ~$0.03-0.10 (~$30-100 per 1M views); long-form RPM ~$1-30. Mid-roll ads only on videos 8+ min.
- **Phase 1 (now -> 1,000 subs):** one Short a day, find the topics and look that win (log every video in data/learnings.md).
- **Phase 2:** one long-form video a week, 8-12 min, built from the topics that won as Shorts; link Shorts -> long-form. Long renders are split into parallel GitHub jobs.
- **Money comes from US/UK viewers;** India brings views but almost no ad money. Write for both, judge revenue by US/UK share.
- **Biggest monetization risk = "inauthentic content"** (YouTube YPP: mass-produced, template-like, little variation; applies to the whole channel). AI voice itself is allowed. Every video needs its own story, set/camera/light, verified facts and real work. Never ship near-identical videos.

## 0. The one sentence

**Something happens to YOUR body / YOUR life, we show it from a place you can never see, the tension rises every
second, the answer lands at the very end, and the last word drops you back into the first frame.**

---------------------------------------------------------------------------------------------------------------------

## 0b. Why it works: the brain layer (every rule below traces back to one of these)

| Mechanism (study) | What happens in the brain | Rule it gives us |
|---|---|---|
| **Curiosity = anticipated reward** (Kang et al. 2009, Psychological Science; fMRI) | curiosity about an answer lights up the caudate (reward anticipation); people spend scarce time/tokens to get the answer; answers are remembered better 1–2 weeks later, most of all when they **guessed wrong** first | ask in the hook, answer at the end; make the viewer guess wrong first ("most people think…" → "But…"). The wrong guess is what makes it stick. |
| **The waiting itself is rewarding** (Gruber, Gelman & Ranganath 2014, Neuron) | during high curiosity the midbrain dopamine area + nucleus accumbens are active **before** the answer appears, and the hippocampus remembers even unrelated things shown in that window | the middle of the video is the "anticipation window": put our recognisable look, the channel's "Ooh?" moment and the second fact there — they get remembered too. Never answer early: you'd close the window. |
| **Curiosity starts from a prediction error** (Gruber & Ranganath 2019, PACE framework) | a surprise (something that breaks what you expected) triggers curiosity, which then boosts memory | frame 0 must break an expectation (danger where you don't expect it, a familiar object doing something wrong). |
| **Orienting response to cuts** (Lang, LC4MP) | every cut / change grabs attention automatically; **related** cuts help memory, **unrelated** cuts and too many edits overload the limited capacity | change every 1–2 s, but every change continues the same story (same object, closer, inside it, next step). One new piece of information per shot; never a cut + new text + new fact at once. |
| **Emotional arousal → memory** (McGaugh; amygdala–hippocampus) | arousal releases stress hormones that make the amygdala strengthen long-term storage | mild fear/danger + relief = remembered. But the effect is an inverted U: past a point arousal hurts memory → PG danger, never gore. |
| **Self-relevance in short video** (Su et al. 2021, NeuroImage: TikTok videos picked for you) | videos matched to the person activated the default mode network (self-related thinking) and the VTA (dopamine) more than generic ones | (our inference) talk to "you", show your body/car/kitchen — content that feels picked for the viewer. |
| **Short videos switch off effortful thinking** (Hong, Su et al. 2026, NeuroImage) | immersive viewing of preferred short videos deactivates the cognitive-control network and shifts processing toward emotion and immediacy | one idea per video, simple words, emotion first. If the viewer has to think hard, they swipe. |

---------------------------------------------------------------------------------------------------------------------

## 1. Topic: the 5-point filter (a topic needs at least 4/5, ideally 5/5)

| # | Test | Why it holds people |
|---|------|---------------------|
| 1 | **It happens to YOU** (your body, your car, your kitchen, your flight) | self-relevance: the brain can't ignore "this could be me" |
| 2 | **We show what you can never see** (inside the body, inside the door, slowed down, from above) | the payoff is visual, not words; you have to watch to get it |
| 3 | **A myth or a twist** (instinct says A, the truth is B) | the "But…" turn is the re-hook in the middle |
| 4 | **Mild fear, disgust or danger** ("sweaty palms": a blade near skin, water rising, pressure building) | threat is the strongest attention driver; keep it PG, never gore |
| 5 | **It can loop** (the last beat leads straight back into the first frame) | rewatches count; a closed loop turns one watch into several |

Plus two hard gates: **science or medicine explains it** (Jan wants real science, not trivia, not history dates),
and **the facts are verifiable** from a primary source (study, health agency, safety agency, university).

Topic shapes that pass the filter most often:
- **"What happens to your body when / if you…"** (cracking knuckles, holding a sneeze, space without a suit)
- **"How X actually works on you"** (stitches, a cast saw, braces, a tattoo, anaesthesia) ← Zack's biggest short ever
- **"If you ever ___, don't ___"** (survival; the right move is the opposite of instinct: car in water, rip current, ice)
- **"Why you can't ___"** (tickle yourself, drink seawater, hum with your nose closed)

Topic shapes that fail: dates and inventors' names, brand history, general trivia, anything that needs a narrator
to "tell" instead of a picture to "show", anything a viewer can't picture happening to them.

---------------------------------------------------------------------------------------------------------------------

## 2. Structure: the beat sheet (times for a ~25 s video; scale proportionally)

| Time | Beat | What it does | Rules |
|------|------|--------------|-------|
| 0.0–1.5 s | **HOOK** | open loop + stakes | 2nd person ("You…", "If you ever…", "Look at your…"). First frame already MID-ACTION and showing the danger/object. Speech starts at 0.0 s. No title card, no logo, no intro. |
| 1.5–5 s | **INSTINCT** | what everyone thinks or does | "Most people…" / "Your first move is…" — and why it fails (pressure, physics, biology). |
| 5–8 s | **TURN** ("But…") | the re-hook | the surprising truth; a hard visual change (new place, zoom inside). This is where swipers who stayed get rewarded. |
| 8–20 s | **ESCALATION** | tension rises, the answer is earned | one step per 1–2 s, each step a NEW image. Tension tools (§3) stack up: timer runs, camera pushes closer, sound rises. |
| 20–24 s | **PAYOFF** | the answer / the relief | the thing we promised in the hook, shown, not told. End as soon as the question is answered. |
| last 0.5–1 s | **LOOP WORD** | drops back into the hook | only a connector: "So…", "But…", "And…". NEVER repeat the hook sentence (it would play twice on loop). |

Length: we don't know yet what wins for us. Test **~10 s (tip)**, **~25 s (standard)** and **~40 s (story)** and let
the numbers decide (§8). Public data points both ways: short ones loop more, 40 s+ ones were more engaging.

Open question at the TURN ("But who…?", "So where does it go?", "So why doesn't it cut you?") = the re-hook. Every
video needs one open question that is only answered in the PAYOFF.

---------------------------------------------------------------------------------------------------------------------

## 3. Tension toolkit ("sweaty palms")

Use at least 3 in every video. Stack them in the ESCALATION.

1. **Ticking clock**: a visible countdown HUD in real seconds when the topic has a time limit (60 s car, 15 s space).
   Last 5 s turn pink.
2. **Danger close to the body**: the blade an inch from the skin, the water at the window line, the needle at the
   finger. Hold it in frame a beat longer than is comfortable (0.6–1.0 s) before the relief.
3. **Camera pushes in** as the danger grows; each shot slightly closer than the last. Pull out only on relief.
4. **The point of no return**: name it ("after this, even the window won't open").
5. **Near miss**: almost — then the twist saves you (the saw touches skin… and it doesn't cut).
6. **Withhold the answer**: ask in the TURN, answer only in the PAYOFF. Never answer early.
7. **Body reactions on our character**: faces change with the beat (neutral → scared → gasp → relief). Hands to throat,
   eyes wide, sweat drops. The face IS the viewer's feeling.
8. **Sound**: a low heartbeat or rising drone under the escalation, a sharp hit on the reveal, silence-gap of
   ≤ 0.25 s right before the payoff word (the only allowed "pause").
9. **Stakes in numbers** only if they are real and sourced ("60 seconds", "5 feet in 8 seconds").

Never: real gore, real injuries, real people, anything that would make IG/YouTube limit the video.

---------------------------------------------------------------------------------------------------------------------

## 4. Script rules

- Simple English (Jan's rule): short words, short sentences, a 12-year-old in India understands every line.
- Brian at speed 1.05 ≈ **3.2 words per second**. 10 s ≈ 32 words, 25 s ≈ 80 words, 40 s ≈ 125 words.
- Every sentence must either raise a question or answer one. Cut any line that only fills time
  (Jan cut "It's been trying to tell you something for years" — filler).
- No dates, inventors, company names unless they ARE the twist.
- No CTA ("follow", "comment", "share"). The loop is the ending.
- Hook line ≤ 8 words. The hook must make sense with the sound off (captions) AND without the picture (voice).
- Write the hook last: after the payoff is clear, write the hook as the question that payoff answers.

---------------------------------------------------------------------------------------------------------------------

## 5. Visual rules (short version; details in BRAIN.md §2/§4)
- **Look (Jan, 2026-12-15): realistic cinematic 3D world + flat 2D characters.** Engine: cartoon-shorts-kit (MIT, three.js + Remotion). Light makes most of it: a mood light with a visible source (overcast/storm sky, window shafts, one warm lamp in the dark), haze/fog for depth, photo PBR materials (Poly Haven CC0: wood, plaster, metal), film grade (lower saturation, more contrast, warm vs cool), vignette.
- **Characters act, never pop:** expressions change gradually (eyes inside a blink, then mouth, ~10 frames), body moves with the emotion (lean, flinch, gesture, turn), mouth follows the voice. No hard cut between two faces.
- **Physics of contact (Jan, 2026-12-15):** anything that rests on something TOUCHES it: a pan sits on the cooktop, a cup on the table, feet on the floor. Never a gap, never levitating. Place props from the surface height (top of the surface = bottom of the prop) and give them a contact shadow; check close-ups for gaps before showing Jan.
- **Cut often, move with intent (like the Higgsfield reference):** a new angle every ~1.5-3 s (wide low -> detail -> whip -> close face), each shot with its own move (push, creep, whip pan between subjects). One slow push for 5 s is too static.
- **Camera serves attention:** every shot's angle and move point at what the viewer must look at now (object detail, face, wide). Low angle + wide lens + character close to the lens is the default for drama. Rack focus between object and face when attention moves (DOF is ON, unlike the kit's default).
- **No floating elements, ever.** A detail (gauge, arrow, number, diagram) lives INSIDE its real object and place: the fuel gauge sits in the dashboard, a cross-section is cut into the real arm lying on the real table, with the room still visible. A detail on a plain background reads as PowerPoint.
- **People use the rig** (`K.rig`): feet planted on the floor, contact shadow under each foot + soft body shadow, breathing, poses from `POSE` (stand, walk, scared, reach, sit, point, shrug, cheer) blended with `mixPose`. Emotion on the face (`EX`) AND in the body (scared = lean back, knees bent, arms up). Never a floating bust.

- Look: hf/kit "lit flat-science" (bevel, rim light, soft shadows, violet/lime palette, our faceless-free cartoon character).
- A new shot every ~2 s; something moves or changes every 1–2 s; the camera is never still.
- **Every shot has a real place** (a car on a road / at a pump, a memo on a desk). Plain background only for deliberate
  macro shots and the big re-hook moment.
- **Every object reads at first glance.** If it could be "a stick", leave it out.
- Characters stand ON the ground with a contact shadow; full body unless the shot is a deliberate close-up.
- Show, don't label. Text in the scene only for one key word or number per video.
- Captions: Bricolage 800, white, lime underline on the spoken word, 3 words, y ≈ 1150.
- Loop: the last frame must flow into frame 0 (same object, same framing direction).

---------------------------------------------------------------------------------------------------------------------

## 6. Sound

- Voice: ElevenLabs Brian, speed 1.05, no gaps > 0.25 s.
- SFX on EVERY cut (whoosh) + hits on reveals + a texture layer per scene (rain, water, engine, heartbeat).
- Music: audible but under the voice (sidechain-ducked, hf/remix.py). IG version: the viral cinematic track;
  YouTube version: licensed track only.

---------------------------------------------------------------------------------------------------------------------

## 7. Packaging

- **IG caption**: one line that restates the stakes + why to send it to someone. ≤ 4 hashtags.
- **YouTube title** (`yt_title`): the hook as a curiosity phrase, ≤ 60 characters, + one emoji, ends with #shorts.
  The title does the thumbnail's job in Shorts.
- **YouTube description** (`yt_description`): 2 plain sentences with the key fact + the source, then 3–4 hashtags.
- Post time: one video a day, 18:00 Prague (US morning, India evening).

---------------------------------------------------------------------------------------------------------------------

## 8. Measure and learn (every video, 48 h after posting)

Record in data/learnings.md, one line per video:
`date | slug | length | topic shape | hook line | viewed-vs-swiped % | avg % viewed | views 48h | subs gained | note`

Read it like this:
- **viewed vs swiped low** → the hook/first frame failed. Fix the first 1.5 s, not the rest.
- **viewed high, avg % viewed low** → the middle sags. Find the drop in the retention graph; that beat was filler.
- **avg % viewed > 100 %** → it loops. Copy that ending style.
- After every 10 videos: compare topic shapes and lengths; double down on the winner, drop the loser.

Targets (public benchmarks): the median Short holds ~45 % average view-through; the top 10 % hold ~91 %.
We aim for top 10 %.

---------------------------------------------------------------------------------------------------------------------

## 9. Pre-flight checklist (before every render — all must be YES)

- [ ] Topic passes ≥ 4/5 of the filter, has a science explanation and sourced facts (sources in scenes.js + post.json)
- [ ] Hook: 2nd person, ≤ 8 words, speech at 0.0 s, first frame mid-action with the danger visible
- [ ] One open question at the TURN, answered only in the PAYOFF; the viewer is led to guess wrong first
- [ ] Frame 0 breaks an expectation (prediction error)
- [ ] Every cut continues the same story (related cuts); max one new piece of information per shot
- [ ] ≥ 3 tension tools used
- [ ] No filler line; no dates/names unless they are the twist; no CTA
- [ ] Ends on a connector word; nothing repeats the hook sentence
- [ ] New shot every ~2 s, real place in every shot, every object readable, characters on the ground
- [ ] Captions visible from frame 0 (checked on a rendered frame at 0.3 s)
- [ ] post.json has caption, yt_title, yt_description, sources
- [ ] Stills shown to Jan and approved before the full render

---------------------------------------------------------------------------------------------------------------------

## 10. Log of Jan's corrections (newest first; each one is now a rule above)
- 2026-12-15: details floating on a plain background look like PowerPoint; characters must stand on the ground, be rigged, move and show emotion.

- 2026-12-15 fuel01: history (1986/Ford/1989) is filler for a tip — cut; "left/right" is obvious — cut; the pump-hose
  myth confused people — replaced with a relatable payoff (rental cars); end ONLY on "So…".
- 2026-12-15 fuel01: car on a plain background looks wrong — every shot needs a real place; the arrow must look like
  the real dashboard arrow (not a "play" button); top-view car must have a real car shape.
- 2026-12-15 car01: car interior with a lone door on purple didn't read as a car; a half wheel looked like "a stick".
- 2026-12-15: realistic 3D, studio, engraving, documentary and mannequin looks were all rejected — stay with hf/kit.
- 2026-12-15: YouTube needs its own title + description.

---------------------------------------------------------------------------------------------------------------------

## Sources

Brain / psychology:
- Kang et al. 2009, "The wick in the candle of learning" (curiosity → caudate, memory for surprising answers): https://pubmed.ncbi.nlm.nih.gov/19619181/
- Gruber, Gelman & Ranganath 2014, Neuron (curiosity → midbrain/accumbens anticipation, incidental memory): https://pmc.ncbi.nlm.nih.gov/articles/PMC4252494
- Gruber & Ranganath 2019, PACE framework (prediction error starts curiosity): https://pmc.ncbi.nlm.nih.gov/articles/PMC6891259
- Lang, LC4MP (orienting response, related vs unrelated cuts): https://en.wikipedia.org/wiki/LC4MP
- McGaugh, emotional arousal and lasting memory: https://www.ncbi.nlm.nih.gov/books/NBK231619/
- Bennion et al., arousal helps memory only up to a point: https://pmc.ncbi.nlm.nih.gov/articles/PMC3955981
- Su et al. 2021, NeuroImage (personalized TikTok videos → DMN + VTA): https://pubmed.ncbi.nlm.nih.gov/33951514/
- Hong, Su et al. 2026, NeuroImage (short videos deactivate cognitive control): https://s3.amazonaws.com/media.mediapost.com/uploads/SHORT_VIDEO_brain_effects.pdf

Shorts data:

- Shorts retention benchmark (508K posts): https://quso.ai/research/video-retention-benchmarks
- "Viewed vs swiped away" = hook score: https://1of10.com/blog/youtube-shorts-analytics/
- Speech in the first 3 s raises retention (Reels analysis): https://emplifi.io/?p=23678
- Most-viewed Shorts data (length/engagement): https://www.adobe.com/se/express/learn/blog/secret-to-viral-youtube-shorts
- Zack D. Films "How Stitches Work" (253M views, 31 s; ends as soon as the question is answered; title does the
  thumbnail's job): https://danielrusnok.substack.com/p/how-a-faceless-channel-engineered
- Our own Zack D. Films frame analysis (5 videos) and the Mr Omi tutorial notes: data/learnings.md (2026-12-15)
