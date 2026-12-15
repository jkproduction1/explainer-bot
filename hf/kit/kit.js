// Explainer kit: the channel's look as code. No image assets: every shape is drawn, then lit.
// Not a fixed asset library: each video draws whatever it needs with plain canvas calls and wraps the shapes in K.lit()
// so they pick up the same light, bevel, rim light and shadows. Reusable pieces (bg, earth, person, helmet, bubble, sphere)
// are just shortcuts. Everything is a pure function of time t (seconds) so HyperFrames can seek to any frame.
const K = (() => {
  const W = 1080, H = 1920;
  const P = { bg0: '#07031a', bg1: '#230a5e', bg2: '#4c1796', lime: '#c6ff3a', pink: '#ff4fa3', teal: '#2fe6d2', lav: '#b79bff',
              white: '#fff8ff', ink: '#14072e', skin: '#ffc4d8', hair: '#4a2390', pants: '#6a3fd6' };
  const CL = x => x < 0 ? 0 : x > 1 ? 1 : x, LERP = (a, b, t) => a + (b - a) * t;
  const EIO = x => { x = CL(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  const E3 = x => 1 - Math.pow(1 - CL(x), 3);
  const EBK = x => { x = CL(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  const seg = (t, a, b) => CL((t - a) / (b - a));            // 0..1 progress of t between a and b
  function R0(s) { return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
  function mk(w, h) { const c = document.createElement('canvas'); c.width = w || W; c.height = h || H; return c; }
  function glow(g, c, b) { g.shadowColor = c; g.shadowBlur = b; }

  // ---- light: flat shape -> bevel highlight (key light top-left), core shadow (bottom-right), rim light, soft drop shadow
  function edge(L, dx, dy, col) { const c = mk(L.width, L.height), x = c.getContext('2d'); x.drawImage(L, 0, 0);
    x.globalCompositeOperation = 'source-in'; x.fillStyle = col; x.fillRect(0, 0, L.width, L.height);
    x.globalCompositeOperation = 'destination-out'; x.drawImage(L, dx, dy); return c; }
  // o: k (bevel size, ~object scale), box [x,y,w,h] (draw area, keeps it fast), hi/dk/rim colours, glow+gb, shadow:false
  function lit(g, draw, o) { o = o || {}; const k = o.k || 1, b = o.box || [0, 0, W, H];
    const bx = Math.floor(b[0]), by = Math.floor(b[1]), L = mk(Math.ceil(b[2]), Math.ceil(b[3])), x = L.getContext('2d');
    x.save(); x.translate(-bx, -by); draw(x); x.restore();
    const eD = edge(L, -18 * k, -22 * k, o.dk || 'rgba(45,0,95,.62)'), eH = edge(L, 9 * k, 11 * k, o.hi || 'rgba(255,255,255,.62)'),
          eR = o.rim && edge(L, -5 * k, -6 * k, o.rim);
    x.globalCompositeOperation = 'source-atop';
    x.filter = `blur(${15 * k}px)`; x.drawImage(eD, 0, 0); x.filter = `blur(${6 * k}px)`; x.drawImage(eH, 0, 0);
    if (eR) { x.filter = `blur(${2.5 * k}px)`; x.drawImage(eR, 0, 0); }
    g.save(); g.globalAlpha *= o.alpha == null ? 1 : o.alpha;
    if (o.glow) { g.shadowColor = o.glow; g.shadowBlur = o.gb || 50; }
    else if (o.shadow !== false) { g.shadowColor = 'rgba(4,0,22,.5)'; g.shadowBlur = 34 * k; g.shadowOffsetX = 12 * k; g.shadowOffsetY = 22 * k; }
    g.drawImage(L, bx, by); g.restore(); }

  function sphere(g, x, y, r, c0, c1, a) { g.save(); g.globalAlpha *= a == null ? 1 : a; glow(g, c0, r * 1.2);
    const gr = g.createRadialGradient(x - r * .35, y - r * .4, r * .05, x, y, r); gr.addColorStop(0, '#fff'); gr.addColorStop(.35, c0); gr.addColorStop(1, c1);
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.restore(); }
  function bubble(g, x, y, r, col, a) { col = col || P.lime; g.save(); g.globalAlpha *= a == null ? 1 : a; glow(g, col, r * .9);
    const b = g.createRadialGradient(x, y, r * .2, x, y, r); b.addColorStop(0, 'rgba(198,255,58,.08)'); b.addColorStop(.75, 'rgba(198,255,58,.3)'); b.addColorStop(1, 'rgba(225,255,140,.95)');
    g.fillStyle = b; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.shadowBlur = 0;
    g.fillStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.ellipse(x - r * .38, y - r * .42, r * .24, r * .13, -.7, 0, 7); g.fill();
    g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.arc(x + r * .4, y + r * .45, r * .1, 0, 7); g.fill(); g.restore(); }

  // ---- background: violet night with colour haze, key-light bloom, twinkling stars, drifting out-of-focus dust
  const BG = {};
  function bg(g, t, seed) { seed = seed || 7; let c = BG[seed];
    if (!c) { c = BG[seed] = { base: mk(), R: R0(seed), stars: [], dust: [] }; const p = c.base.getContext('2d');
      const gr = p.createRadialGradient(540, 1000, 50, 540, 1000, 1300); gr.addColorStop(0, P.bg2); gr.addColorStop(.5, P.bg1); gr.addColorStop(1, P.bg0); p.fillStyle = gr; p.fillRect(0, 0, W, H);
      p.save(); p.filter = 'blur(120px)'; [[160, 1500, 320, 'rgba(255,60,160,.42)'], [950, 650, 300, 'rgba(40,230,215,.28)'], [880, 1500, 260, 'rgba(150,110,255,.34)']].forEach(([x, y, r, col]) => { p.fillStyle = col; p.beginPath(); p.arc(x, y, r, 0, 7); p.fill(); }); p.restore();
      p.save(); p.globalCompositeOperation = 'lighter'; const s = p.createRadialGradient(-40, 120, 10, -40, 120, 900); s.addColorStop(0, 'rgba(255,220,240,.5)'); s.addColorStop(.25, 'rgba(255,120,200,.16)'); s.addColorStop(1, 'rgba(0,0,0,0)'); p.fillStyle = s; p.fillRect(0, 0, W, H); p.restore();
      for (let i = 0; i < 90; i++) c.stars.push([c.R() * W, i < 3 ? 250 + c.R() * 850 : c.R() * H, 1 + c.R() * 3, .25 + c.R() * .55, c.R() < .5 ? '#fff' : (c.R() < .5 ? P.lav : P.teal), c.R() * 6.28, i < 3]);
      for (let i = 0; i < 7; i++) c.dust.push([c.R() * W, c.R() * H, 60 + c.R() * 90, .05 + c.R() * .06, c.R() < .5 ? '255,79,163' : '183,155,255', c.R() * 6.28]); }
    g.drawImage(c.base, 0, 0);
    c.stars.forEach(([x, y, r, a, col, ph, big]) => { const yy = big ? y - t * 5 : ((y - t * 5) % H + H) % H; g.globalAlpha = a * (.55 + .45 * Math.sin(t * 2 + ph)); g.fillStyle = col; g.beginPath(); g.arc(x, yy, r, 0, 7); g.fill();
      if (big) { const l = 14 + 8 * Math.sin(t * 1.6 + ph); g.save(); g.globalAlpha = .85; glow(g, '#fff', 18); g.strokeStyle = '#fff'; g.lineWidth = 3; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - l, yy); g.lineTo(x + l, yy); g.moveTo(x, yy - l); g.lineTo(x, yy + l); g.stroke(); g.restore(); } });
    c.dust.forEach(([x, y, r, a, col, ph]) => { const xx = x + Math.sin(t * .3 + ph) * 40, yy = ((y - t * 14) % (H + 300) + H + 300) % (H + 300) - 150;
      const d = g.createRadialGradient(xx, yy, 0, xx, yy, r); d.addColorStop(0, `rgba(${col},${a})`); d.addColorStop(1, `rgba(${col},0)`); g.globalAlpha = 1; g.fillStyle = d; g.beginPath(); g.arc(xx, yy, r, 0, 7); g.fill(); });
    g.globalAlpha = 1; }

  // ---- finishing pass on the whole frame: saturation, vignette, film grain. Call last (before nothing else on the canvas).
  let NOISE;
  function post(g, t) { const tmp = mk(); tmp.getContext('2d').drawImage(g.canvas, 0, 0); g.save(); g.filter = 'saturate(1.4) contrast(1.06)'; g.drawImage(tmp, 0, 0); g.restore();
    const v = g.createRadialGradient(540, 960, 600, 540, 960, 1250); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(3,0,16,.6)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
    if (!NOISE) { NOISE = mk(W + 256, H + 256); const x = NOISE.getContext('2d'), d = x.createImageData(NOISE.width, NOISE.height), R = R0(99); for (let i = 0; i < d.data.length; i += 4) { const n = R() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = n; d.data[i + 3] = 255; } x.putImageData(d, 0, 0); }
    const f = Math.floor((t || 0) * 12), sd = (f * 7919) % 997; g.save(); g.globalAlpha = .09; g.globalCompositeOperation = 'overlay'; g.drawImage(NOISE, -(sd % 256), -((sd * 31) % 256)); g.restore(); }

  // ---- Earth horizon at the bottom of the frame (top = y of the highest point)
  const EARTH = {};
  function earth(g, top, t) { let c = EARTH[top];
    if (!c) { c = EARTH[top] = mk(W, H); const p = c.getContext('2d'), cy = top + 1050;
      const at = p.createRadialGradient(540, cy, 1040, 540, cy, 1230); at.addColorStop(0, 'rgba(47,230,210,.75)'); at.addColorStop(.35, 'rgba(47,230,210,.22)'); at.addColorStop(1, 'rgba(47,230,210,0)'); p.fillStyle = at; p.beginPath(); p.arc(540, cy, 1230, 0, 7); p.fill();
      const oc = p.createRadialGradient(260, top + 60, 40, 540, cy, 1100); oc.addColorStop(0, '#3cc6e0'); oc.addColorStop(.25, '#1787ad'); oc.addColorStop(1, '#0a2a5a'); p.fillStyle = oc; p.beginPath(); p.arc(540, cy, 1050, 0, 7); p.fill();
      lit(p, q => { q.beginPath(); q.arc(540, cy, 1050, 0, 7); q.clip(); q.fillStyle = '#35cf93'; [[250, top + 80, 170, 58], [700, top + 52, 220, 66], [980, top + 140, 160, 60], [90, top + 200, 120, 50]].forEach(([x, y, a, b]) => { q.beginPath(); q.ellipse(x, y, a, b, -.1, 0, 7); q.fill(); }); },
        { k: .7, shadow: false, dk: 'rgba(0,60,70,.7)', hi: 'rgba(220,255,200,.7)' });
      p.save(); p.beginPath(); p.arc(540, cy, 1050, 0, 7); p.clip(); p.filter = 'blur(5px)'; p.fillStyle = 'rgba(255,255,255,.6)'; [[430, top + 44, 150, 15], [860, top + 120, 130, 13], [180, top + 140, 90, 10]].forEach(([x, y, a, b]) => { p.beginPath(); p.ellipse(x, y, a, b, 0, 0, 7); p.fill(); }); p.filter = 'none';
      const tm = p.createLinearGradient(620, 0, W, 0); tm.addColorStop(0, 'rgba(5,0,30,0)'); tm.addColorStop(1, 'rgba(5,0,30,.45)'); p.fillStyle = tm; p.fillRect(0, top - 20, W, 400); p.restore();
      p.save(); glow(p, '#bffff6', 26); p.strokeStyle = 'rgba(200,255,248,.9)'; p.lineWidth = 5; p.beginPath(); p.arc(540, cy, 1051, -Math.PI * .78, -Math.PI * .5); p.stroke(); p.restore(); }
    g.drawImage(c, 0, Math.sin((t || 0) * .5) * 4); }

  // ---- facial expressions: all numbers, so K.mixEx(a, b, t) blends smoothly between any two
  // eye 0 closed .. 1 open .. 1.3 wide | pupil size | brow + worried / - angry | raise brows | mw,mh mouth width,height
  // (mh 0 = a line) | curve + smile / - frown | puff cheeks 0..1 | sweat 0..1
  const EX = {
    neutral: { eye: 1, pupil: 1, brow: 0, raise: 0, mw: 28, mh: 0, curve: .3, puff: 0, sweat: 0 },
    shock:   { eye: 1.3, pupil: .75, brow: .5, raise: 1, mw: 36, mh: 46, curve: 0, puff: 0, sweat: 0 },
    scared:  { eye: 1.22, pupil: .65, brow: 1, raise: .6, mw: 46, mh: 20, curve: -.6, puff: 0, sweat: 1 },
    hold:    { eye: .8, pupil: 1, brow: -.7, raise: -.2, mw: 14, mh: 0, curve: -.3, puff: 1, sweat: 1 },
    gasp:    { eye: 1.15, pupil: .8, brow: .7, raise: .6, mw: 40, mh: 40, curve: 0, puff: 0, sweat: .6 },
    faint:   { eye: .42, pupil: 1, brow: .9, raise: .1, mw: 30, mh: 14, curve: 0, puff: 0, sweat: .5 },
    out:     { eye: 0, pupil: 1, brow: .3, raise: 0, mw: 24, mh: 9, curve: 0, puff: 0, sweat: 0 },
    relief:  { eye: .85, pupil: 1, brow: .5, raise: .5, mw: 46, mh: 0, curve: 1, puff: 0, sweat: .3 },
  };
  function mixEx(a, b, t) { t = CL(t); const o = {}; for (const k in a) o[k] = LERP(a[k], b[k], t); return o; }
  // face features in head-local units (head centre = origin, head radius = 92)
  function features(g, e, t) { e = e || EX.neutral; t = t || 0; g.lineCap = 'round';
    if (e.puff > 0) [-1, 1].forEach(d => { const cg = g.createRadialGradient(d * 60, 26, 4, d * 66, 34, 36 * e.puff + 1); cg.addColorStop(0, '#ffe3ee'); cg.addColorStop(1, '#ffb3cf'); g.fillStyle = cg; g.beginPath(); g.arc(d * 68, 36, 34 * e.puff, 0, 7); g.fill(); });
    g.save(); g.filter = 'blur(5px)'; g.fillStyle = 'rgba(255,90,160,.75)'; g.beginPath(); g.arc(-56, 36, 15, 0, 7); g.arc(56, 36, 15, 0, 7); g.fill(); g.restore();
    [-1, 1].forEach(d => { const x = d * 32, y = 5;
      if (e.eye < .15) { g.strokeStyle = P.ink; g.lineWidth = 6; g.beginPath(); g.arc(x, y - 4, 12, .15, Math.PI - .15); g.stroke(); }
      else { if (e.eye > 1.04) { g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, 15 * e.eye, 0, 7); g.fill(); }
        g.fillStyle = P.ink; g.beginPath(); g.ellipse(x, y, 11 * e.pupil, 11 * e.pupil * Math.min(1, e.eye), 0, 0, 7); g.fill();
        g.fillStyle = '#fff'; g.beginPath(); g.arc(x - 3, y - 4 * Math.min(1, e.eye), 3.5, 0, 7); g.fill();
        if (e.eye < .7) { g.strokeStyle = P.ink; g.lineWidth = 5; g.beginPath(); g.moveTo(x - 14, y - 11 * e.eye); g.lineTo(x + 14, y - 11 * e.eye); g.stroke(); } }
      g.save(); g.translate(x, -22 - e.raise * 9 - (e.eye > 1 ? 6 : 0)); g.rotate(d * e.brow * .45); g.strokeStyle = P.hair; g.lineWidth = 7; g.beginPath(); g.moveTo(-13, 0); g.lineTo(13, 0); g.stroke(); g.restore(); });
    if (e.mh < 4) { g.strokeStyle = '#7a1850'; g.lineWidth = 7; g.beginPath(); g.moveTo(-e.mw / 2, 57 - e.curve * 5); g.quadraticCurveTo(0, 57 + e.curve * 16, e.mw / 2, 57 - e.curve * 5); g.stroke(); }
    else { const mg = g.createRadialGradient(0, 62, 2, 0, 57, Math.max(e.mw, e.mh) / 2 + 2); mg.addColorStop(0, '#b0306f'); mg.addColorStop(1, '#4d0c38'); g.fillStyle = mg; g.beginPath(); g.ellipse(0, 57, e.mw / 2, e.mh / 2, 0, 0, 7); g.fill();
      if (e.mh > 24) { g.save(); g.beginPath(); g.ellipse(0, 57, e.mw / 2, e.mh / 2, 0, 0, 7); g.clip(); g.fillStyle = '#ff6fae'; g.beginPath(); g.ellipse(0, 57 + e.mh * .42, e.mw * .42, e.mh * .3, 0, 0, 7); g.fill(); g.restore(); } }
    if (e.sweat > 0) { const u = (t * .7) % 1, sx = 74, sy = -44 + u * 46; g.save(); g.globalAlpha *= e.sweat * (1 - u * .6); glow(g, P.teal, 10); g.fillStyle = '#8ff3ea'; g.beginPath(); g.moveTo(sx, sy - 13); g.quadraticCurveTo(sx + 9, sy, sx + 7, sy + 5); g.arc(sx, sy + 5, 7, 0, Math.PI); g.quadraticCurveTo(sx - 9, sy, sx, sy - 13); g.fill(); g.restore(); } }

  // ---- head alone (close-ups). o: x,y, r (radius in px), rot, ex, t, alpha
  function head(g, o) { const s = o.r / 92, x = o.x, y = o.y, rot = o.rot || 0, box = [x - o.r * 1.5, y - o.r * 1.6, o.r * 3, o.r * 3.2];
    const T = c => { c.translate(x, y); c.rotate(rot); c.scale(s, s); };
    const part = (fn, q) => lit(g, c => { c.save(); T(c); fn(c); c.restore(); }, Object.assign({ k: s, box, alpha: o.alpha }, q));
    part(c => { const hg = c.createRadialGradient(-30, -35, 10, 0, 0, 110); hg.addColorStop(0, '#ffe3ee'); hg.addColorStop(1, '#ffb3cf'); c.fillStyle = hg; c.beginPath(); c.arc(0, 0, 92, 0, 7); c.fill(); }, { dk: 'rgba(190,40,120,.6)', rim: 'rgba(47,230,210,.8)', glow: o.glow, gb: o.gb });
    part(c => { c.fillStyle = P.hair; c.beginPath(); c.arc(0, -15, 94, Math.PI * 1.02, Math.PI * 1.98); c.quadraticCurveTo(10, -75, -92, -25); c.fill(); }, { shadow: false, hi: 'rgba(190,150,255,.8)', dk: 'rgba(10,0,40,.7)' });
    g.save(); g.globalAlpha *= o.alpha == null ? 1 : o.alpha; T(g); features(g, o.ex, o.t); g.restore(); }

  // ---- head + small body, for medium close-ups (body ends ~2.45 r under the head centre)
  function bust(g, o) { const s = o.r / 92, x = o.x, y = o.y, rot = o.rot || 0, box = [x - o.r * 2, y - o.r * 1.6, o.r * 4, o.r * 4.6];
    lit(g, c => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.strokeStyle = P.skin; c.lineWidth = 50; c.lineCap = 'round'; c.beginPath(); c.moveTo(-78, 150); c.quadraticCurveTo(-150, 170, -150 - (o.arms || 0) * 20, 110 - (o.arms || 0) * 70); c.moveTo(78, 150); c.quadraticCurveTo(150, 170, 150 + (o.arms || 0) * 20, 110 - (o.arms || 0) * 70); c.stroke(); c.restore(); }, { k: s, box, alpha: o.alpha, dk: 'rgba(190,40,120,.6)', rim: 'rgba(47,230,210,.8)' });
    lit(g, c => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); const tg = c.createLinearGradient(-100, 80, 100, 230); tg.addColorStop(0, '#5ff5e4'); tg.addColorStop(1, '#16b8a8'); c.fillStyle = tg; c.beginPath(); c.roundRect(-95, 70, 190, 155, 60); c.fill(); c.restore(); }, { k: s, box, alpha: o.alpha, dk: 'rgba(0,70,110,.65)' });
    head(g, o); }

  // ---- the channel's person. o: x,y,rot,sc, sw (0..1 swollen), ex (expression, see EX), wob (limb sway), t, alpha
  function person(g, o) { const x = o.x, y = o.y, rot = o.rot || 0, sc = o.sc || 1, sw = o.sw || 0, wb = o.wob || 0;
    const r = 520 * sc * (1 + sw * .2), box = [x - r, y - r, 2 * r, 2 * r];
    const T = c => { c.translate(x, y); c.rotate(rot); c.scale(sc, sc); c.lineCap = 'round'; };
    const part = (fn, q) => lit(g, c => { c.save(); T(c); fn(c); c.restore(); }, Object.assign({ k: sc, box, alpha: o.alpha }, q));
    part(c => { c.strokeStyle = P.pants; c.lineWidth = 74 + sw * 46; c.beginPath(); c.moveTo(-40, 150); c.quadraticCurveTo(-90 - wb * 30, 260, -60 - wb * 50, 360); c.moveTo(40, 150); c.quadraticCurveTo(110 + wb * 20, 230, 140 + wb * 40, 330); c.stroke(); }, { rim: 'rgba(47,230,210,.9)' });
    part(c => { c.fillStyle = '#fff8ff'; [[-60 - wb * 50, 372], [146 + wb * 40, 344]].forEach(([a, b]) => { c.beginPath(); c.ellipse(a, b, 46 + sw * 14, 26 + sw * 10, .3, 0, 7); c.fill(); }); }, { k: sc * .6, dk: 'rgba(90,60,170,.7)' });
    part(c => { c.strokeStyle = P.skin; c.lineWidth = 52 + sw * 40; c.beginPath(); c.moveTo(-70, -40); c.quadraticCurveTo(-190, -10 + wb * 30, -200 - wb * 20, -130 + wb * 60); c.moveTo(70, -40); c.quadraticCurveTo(190, 20 - wb * 30, 215 + wb * 20, -70 - wb * 60); c.stroke(); }, { dk: 'rgba(190,40,120,.6)', rim: 'rgba(47,230,210,.8)' });
    part(c => { const tg = c.createLinearGradient(-100, -80, 100, 170); tg.addColorStop(0, '#5ff5e4'); tg.addColorStop(1, '#16b8a8'); c.fillStyle = tg; c.beginPath(); c.roundRect(-95 - sw * 34, -80, 190 + sw * 68, 250 + sw * 20, 70 + sw * 30); c.fill(); }, { dk: 'rgba(0,70,110,.65)' });
    part(c => { const hg = c.createRadialGradient(-30, -210, 10, 0, -175, 110); hg.addColorStop(0, '#ffe3ee'); hg.addColorStop(1, '#ffb3cf'); c.fillStyle = hg; c.beginPath(); c.arc(0, -175, 92 + sw * 16, 0, 7); c.fill(); }, { dk: 'rgba(190,40,120,.6)', rim: 'rgba(47,230,210,.8)' });
    part(c => { c.fillStyle = P.hair; c.beginPath(); c.arc(0, -190, 94 + sw * 16, Math.PI * 1.02, Math.PI * 1.98); c.quadraticCurveTo(10, -250, -92 - sw * 16, -200); c.fill(); }, { shadow: false, hi: 'rgba(190,150,255,.8)', dk: 'rgba(10,0,40,.7)' });
    g.save(); g.globalAlpha *= o.alpha == null ? 1 : o.alpha; T(g); g.translate(0, -175); g.scale(1 + sw * .17, 1 + sw * .17); features(g, o.ex, o.t); g.restore(); }


  // ---- RIG: full-body character with bones, poses, feet planted on the ground, contact + cast shadow, breathing.
  // o: x, gy (ground y: feet always land here), sc, face (1 right / -1 left), pose (POSE.* or mixPose / walk(ph)), ex, t,
  //    seat (y of a seat: pelvis sits there, feet still try to reach gy), shadow (false to skip), alpha
  // angles are radians from straight down, + = towards the face direction. knee < 0 bends back, elbow > 0 bends forward.
  const POSE = {
    stand:  { lean: 0,    hL: .05,  kL: -.05, hR: -.06, kR: -.04, sL: -.08, eL: .2,  sR: .06, eR: .22,  head: 0,   sq: 0 },
    scared: { lean: -.16, hL: .3,   kL: -.5,  hR: -.1,  kR: -.35, sL: 1.2,  eL: 1.3, sR: 1.0, eR: 1.5, head: -.12, sq: .12 },
    reach:  { lean: .1,   hL: .12,  kL: -.1,  hR: -.14, kR: -.06, sL: .5,   eL: .9,  sR: 1.25, eR: .35, head: .2,  sq: 0 },
    shrug:  { lean: 0,    hL: .05,  kL: -.05, hR: -.06, kR: -.04, sL: .9,   eL: -1.6, sR: -.9, eR: 1.6, head: .1,  sq: 0 },
    point:  { lean: .05,  hL: .12,  kL: -.08, hR: -.1,  kR: -.04, sL: -.1,  eL: .3,  sR: 1.5, eR: .05, head: .06, sq: 0 },
    sit:    { lean: -.05, hL: 1.45, kL: -1.4, hR: 1.35, kR: -1.3, sL: .35,  eL: .9,  sR: .2,  eR: .6,  head: 0,   sq: .04, sitting: 1 },
    cheer:  { lean: -.05, hL: .1,   kL: -.1,  hR: -.12, kR: -.05, sL: 2.9,  eL: .2,  sR: -2.9, eR: -.2, head: -.15, sq: -.06 },
  };
  function mixPose(a, b, t) { t = CL(t); const o = {}; for (const k in a) o[k] = LERP(a[k], b[k] == null ? a[k] : b[k], t); return o; }
  // walk cycle, ph = phase in cycles (e.g. t*1.6)
  function walk(ph) { const a = Math.sin(ph * Math.PI * 2), c = Math.cos(ph * Math.PI * 2);
    return { lean: .06, hL: .42 * a, kL: -.1 - .75 * Math.max(0, c), hR: -.42 * a, kR: -.1 - .75 * Math.max(0, -c),
      sL: -.4 * a, eL: .35, sR: .4 * a, eR: .35, head: .03 * c, sq: .03 * Math.abs(a), bob: -8 * Math.abs(c) }; }
  const RL = { thigh: 135, shin: 130, upper: 112, fore: 108, torso: 245, hip: 38, sh: 78 };
  function rig(g, o) { const sc = o.sc || 1, f = o.face || 1, t = o.t || 0, p = Object.assign({}, POSE.stand, o.pose || {});
    const br = Math.sin(t * 2.3) * .018, sq = p.sq || 0;
    const fk = (x, y, a1, l1, a2, l2) => { const kx = x + Math.sin(a1) * l1 * f, ky = y + Math.cos(a1) * l1, b = a1 + a2; return [kx, ky, kx + Math.sin(b) * l2 * f, ky + Math.cos(b) * l2]; };
    // local space: pelvis at (0,0), sc applied later
    const legL = fk(-RL.hip * f * .5, 0, p.hL, RL.thigh, p.kL, RL.shin), legR = fk(RL.hip * f * .5, 0, p.hR, RL.thigh, p.kR, RL.shin);
    const footY = Math.max(legL[3], legR[3]) + 24;
    let px = o.x, py = (o.gy - footY * sc) + (p.bob || 0) * sc;
    if (p.sitting && o.seat != null) py = o.seat;
    const torsoLen = RL.torso * (1 - sq) * (1 + br), lean = p.lean * f;
    const chest = [Math.sin(lean) * torsoLen, -Math.cos(lean) * torsoLen];
    const shY = -Math.cos(lean) * torsoLen * .82, shX = Math.sin(lean) * torsoLen * .82;
    const armL = fk(shX - RL.sh * .5 * f, shY, p.sL + lean, RL.upper, p.eL, RL.fore), armR = fk(shX + RL.sh * .5 * f, shY, p.sR + lean, RL.upper, p.eR, RL.fore);
    const R = 560 * sc, box = [px - R, py - R * 1.25, 2 * R, R * 2.1], A = o.alpha == null ? 1 : o.alpha;
    const W2 = c => { c.translate(px, py); c.scale(sc, sc); c.lineCap = 'round'; c.lineJoin = 'round'; };
    const part = (fn, q) => lit(g, c => { c.save(); W2(c); fn(c); c.restore(); }, Object.assign({ k: sc, box, alpha: A, shadow: false }, q));
    // ground shadows: soft body shadow + tight dark contact under each foot (they make it stand ON the floor)
    if (o.shadow !== false) { const gy = p.sitting && o.seat != null ? o.seat + 40 * sc : o.gy; g.save(); g.globalAlpha *= A;
      const sg = g.createRadialGradient(px + 60 * sc, gy, 10, px + 60 * sc, gy, 300 * sc); sg.addColorStop(0, 'rgba(10,0,30,.42)'); sg.addColorStop(1, 'rgba(10,0,30,0)');
      g.fillStyle = sg; g.beginPath(); g.ellipse(px + 60 * sc, gy, 300 * sc, 46 * sc, 0, 0, 7); g.fill();
      if (!p.sitting || o.seat == null) [legL, legR].forEach(L => { const fx = px + (L[2] + 14 * f) * sc, lift = Math.max(0, (footY - 24 - L[3])) * sc;
        const k = Math.max(0, 1 - lift / (60 * sc)); if (k <= 0) return; const cg = g.createRadialGradient(fx, gy, 2, fx, gy, 70 * sc); cg.addColorStop(0, `rgba(6,0,20,${.75 * k})`); cg.addColorStop(1, 'rgba(6,0,20,0)');
        g.fillStyle = cg; g.beginPath(); g.ellipse(fx, gy + 4 * sc, 80 * sc, 16 * sc, 0, 0, 7); g.fill(); });
      g.restore(); }
    const limb = (c, x, y, L, w1, w2) => { c.lineWidth = w1; c.beginPath(); c.moveTo(x, y); c.lineTo(L[0], L[1]); c.stroke(); c.lineWidth = w2; c.beginPath(); c.moveTo(L[0], L[1]); c.lineTo(L[2], L[3]); c.stroke(); };
    const shoe = (c, L) => { c.fillStyle = '#fff8ff'; c.beginPath(); c.ellipse(L[2] + 16 * f, L[3] + 6, 44, 24, 0, 0, 7); c.fill(); c.fillStyle = '#b9a7f0'; c.fillRect(L[2] + 16 * f - 44, L[3] + 14, 88, 10); };
    const hand = (c, L) => { c.fillStyle = o.gloves || P.skin; c.beginPath(); c.arc(L[2], L[3], 26, 0, 7); c.fill(); };
    const back = f > 0 ? [legL, armL, -1] : [legR, armR, 1];   // limbs further from camera drawn first, darker
    const front = f > 0 ? [legR, armR, 1] : [legL, armL, -1];
    const legX = s => s * RL.hip * f * .5 * f, armX = s => shX + s * RL.sh * .5 * f * f;
    part(c => { c.strokeStyle = '#3a1c8a'; limb(c, legX(back[2]), 0, back[0], 74, 64); shoe(c, back[0]); }, { dk: 'rgba(10,0,40,.7)' });
    part(c => { c.strokeStyle = '#d98cb0'; limb(c, armX(back[2]), shY, back[1], 46, 42); c.fillStyle = o.gloves ? '#4aa9d6' : '#d98cb0'; c.beginPath(); c.arc(back[1][2], back[1][3], 25, 0, 7); c.fill(); }, { dk: 'rgba(150,30,100,.6)' });
    part(c => { c.strokeStyle = P.pants; limb(c, legX(front[2]), 0, front[0], 80, 70); shoe(c, front[0]); }, { rim: 'rgba(47,230,210,.9)' });
    part(c => { c.save(); c.rotate(lean); const tg = c.createLinearGradient(-100, -torsoLen, 100, 20); const sh = o.shirt || ['#5ff5e4', '#16b8a8']; tg.addColorStop(0, sh[0]); tg.addColorStop(1, sh[1]); c.fillStyle = tg;
      c.fillStyle = P.skin; c.fillRect(-26, -torsoLen - 40, 52, 60); c.fillStyle = tg;
      const w = 190 * (1 + sq * .6); c.beginPath(); c.roundRect(-w / 2, -torsoLen, w, torsoLen + 40, [70, 70, 50, 50]); c.fill(); c.fillStyle = P.pants; c.beginPath(); c.roundRect(-w / 2, -10, w, 56, 26); c.fill(); c.restore(); }, { dk: 'rgba(0,70,110,.65)', rim: 'rgba(255,255,255,.5)' });
    part(c => { c.strokeStyle = P.skin; limb(c, armX(front[2]), shY, front[1], 50, 46); hand(c, front[1]);
      if (o.cast) { const L = front[1], dx = L[2] - L[0], dy = L[3] - L[1]; c.strokeStyle = '#f4f0ff'; c.lineWidth = 92; c.beginPath(); c.moveTo(L[0] + dx * .08, L[1] + dy * .08); c.lineTo(L[0] + dx * .92, L[1] + dy * .92); c.stroke(); } }, { dk: 'rgba(190,40,120,.6)', rim: 'rgba(47,230,210,.8)' });
    const hx = px + (chest[0] + Math.sin(lean) * 95) * sc, hy = py + (chest[1] - Math.cos(lean) * 95) * sc;
    head(g, { x: hx, y: hy, r: 92 * sc, rot: lean + p.head * f, ex: o.ex, t, alpha: A });
    const Wp = (x, y) => [px + x * sc, py + y * sc];
    return { hand: Wp(front[1][2], front[1][3]), elbow: Wp(front[1][0], front[1][1]), handB: Wp(back[1][2], back[1][3]), head: [hx, hy], pelvis: [px, py] }; }

  function helmet(g, x, y, rot, s, alpha) { const T = c => { c.translate(x, y); c.rotate(rot); c.scale(s, s); }, box = [x - 200 * s, y - 200 * s, 400 * s, 400 * s];
    lit(g, c => { c.save(); T(c); c.fillStyle = '#cfc4f5'; c.beginPath(); c.roundRect(-70, 104, 140, 34, 14); c.fill(); c.restore(); }, { k: .6 * s, box, alpha });
    lit(g, c => { c.save(); T(c); const h = c.createRadialGradient(-40, -50, 10, 0, 0, 125); h.addColorStop(0, '#ffffff'); h.addColorStop(1, '#d9cffa'); c.fillStyle = h; c.beginPath(); c.arc(0, 0, 120, 0, 7); c.fill(); c.restore(); }, { k: s, box, alpha, dk: 'rgba(70,40,160,.7)', rim: 'rgba(47,230,210,.9)' });
    g.save(); g.globalAlpha *= alpha == null ? 1 : alpha; T(g); const v = g.createLinearGradient(-84, -62, 84, 54); v.addColorStop(0, '#3b1d86'); v.addColorStop(.5, '#170a40'); v.addColorStop(1, '#0a0424'); g.fillStyle = v; g.beginPath(); g.roundRect(-84, -62, 168, 116, 54); g.fill();
    g.beginPath(); g.roundRect(-84, -62, 168, 116, 54); g.clip(); g.fillStyle = 'rgba(255,255,255,.22)'; g.beginPath(); g.moveTo(-90, -70); g.lineTo(-10, -70); g.lineTo(-70, 60); g.lineTo(-90, 60); g.fill(); g.fillStyle = 'rgba(47,230,210,.5)'; g.beginPath(); g.ellipse(40, 34, 50, 14, -.2, 0, 7); g.fill(); g.restore(); }

  // slow camera move: everything drawn inside fn is zoomed by z around (cx, cy)
  function cam(g, z, cx, cy, fn) { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); }

  return { W, H, P, CL, LERP, EIO, E3, EBK, seg, R0, mk, glow, lit, sphere, bubble, bg, post, earth, EX, mixEx, features, head, bust, person, helmet, cam, rig, POSE, mixPose, walk };
})();
