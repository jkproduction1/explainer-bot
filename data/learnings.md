# Learnings (what worked / what did not). Newest on top.

- 2026-12-15 style tests: Blender + Sketchfab/Renderpeople characters posed by code look stiff ("figurína"); purple-studio, warm
  studio, Field Notes engraving, documentary relief and faceless 2D/3D mannequins were all rejected by Jan. Back to hf/kit.
  Lesson: characters drawn/posed by code only work in our stylised cartoon kit; don't chase realism.
- 2026-12-15 Zack D. Films analysis (5 videos): almost no hard cuts, camera always moving, change every 1–2 s, 2nd-person hook
  mid-action at frame 0, no headline, "most people think… But…", loop ending, no CTA, voice without pauses > 0.25 s, strong SFX.
- 2026-12-15 car01 interior: a lone door panel on a purple background didn't read as a car; a half wheel and a belt read as
  "a stick". Fill the frame with the place's cues; drop anything that isn't instantly recognisable.

## 2026-12-15 style pivot: cinematic 3D world + 2D characters
- Rejected: our 2D canvas kit (flat violet "PowerPoint" look, primitive characters), Blender realistic characters, documentary relief, Higgsfield AI worlds (costs money per video).
- Chosen: cartoon-shorts-kit (MIT, three.js + Remotion) as the engine. Runs in the cloud without GPU: ~1.4 s per 1080x1920 frame on 1 process (2 processes ran out of memory here). Poly Haven assets come in through Jan's Blender (cloud can't reach polyhaven.com).
- Light test on the ship: storm HDRI + dark sea + fog + rain + photo PBR deck/bulwark + film grade + vignette + light shafts = huge step up. Light and real materials do most of the work.
- Jan's rules: characters change emotion gradually and act with the body; camera angle follows what the viewer must look at; rack focus allowed; no generic look (own character design, palette, light).
- Voice is too sterile: stability 0.6 + style 0 + cut pauses + speed-up. Measured pitch range 17 vs 25 semitones vs the Higgsfield example. Fix planned: lower stability, style ~0.4, emotion tags, keep dramatic pauses.
- Long-term: Shorts for reach, long-form (8-12 min, mid-roll) for money; biggest YPP risk is "inauthentic/template" content, not AI voice.
