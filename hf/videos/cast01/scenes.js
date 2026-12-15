// cast01: Why the cast saw doesn't cut your skin
// Facts and sources:
//  - a cast saw does not spin: a small-toothed blade oscillates/vibrates back and forth over a small angle:
//    https://en.wikipedia.org/wiki/Cast_saw ; https://www.sciencefocus.com/science/how-does-a-cast-saw-work
//  - the travel is under ~3 mm; skin is elastic and moves with the teeth, the brittle cast can't and breaks:
//    https://www.neoteo.com/en/why-your-plaster-cast-saw-wont-cut-your-skin ; https://uspto.report/patent/grant/4922612
//  - honest caveat (not in the script's claim "nothing happens" at the moment of touch): lacerations over bony prominences
//    and heat abrasions are possible, complications < 1 %: https://en.wikipedia.org/wiki/Cast_saw
const CUTS = [0, 9, 18, 22, 25, 28, 39, 47, 50, 56, 64];
const T0 = CUTS.map((i, k) => k ? S[i] - 0.1 : 0);
const { P, EX, mixEx, EIO, E3, EBK, CL, seg, LERP, POSE } = K;
const CAST = '#f2eefb', CASTD = '#9d94c4';

// the clinic: pale violet wall, a cabinet, a lamp, an exam table with paper; fills the whole frame
function clinic(g, t, tableY) { const wg = g.createLinearGradient(0, 0, 0, 1920); wg.addColorStop(0, '#5b46b0'); wg.addColorStop(1, '#2c1a74'); g.fillStyle = wg; g.fillRect(-200, -200, 1480, 2400);
  g.save(); g.globalAlpha = .25; g.fillStyle = '#b79bff'; for (let x = -40; x < 1120; x += 140) g.fillRect(x, -200, 4, tableY + 200); g.restore();
  K.lit(g, c => { c.fillStyle = '#7d68d6'; c.beginPath(); c.roundRect(640, 120, 380, 300, 26); c.fill(); }, { k: .9, box: [600, 80, 460, 380], rim: 'rgba(183,155,255,.6)' });
  g.fillStyle = 'rgba(20,7,46,.35)'; g.fillRect(828, 130, 4, 280); K.sphere(g, 800, 270, 10, '#e6dcff', '#7a5fd8'); K.sphere(g, 860, 270, 10, '#e6dcff', '#7a5fd8');
  // lamp arm + head
  K.lit(g, c => { c.strokeStyle = '#cfc4f5'; c.lineWidth = 18; c.lineCap = 'round'; c.beginPath(); c.moveTo(80, -50); c.lineTo(180, 300); c.lineTo(360, 380); c.stroke(); c.fillStyle = '#e6dcff'; c.beginPath(); c.ellipse(380, 400, 120, 60, .35, 0, 7); c.fill(); }, { k: .8, box: [20, -100, 520, 560] });
  g.save(); g.globalCompositeOperation = 'lighter'; const lg = g.createRadialGradient(420, 470, 20, 520, 900, 700); lg.addColorStop(0, 'rgba(255,246,220,.35)'); lg.addColorStop(1, 'rgba(255,246,220,0)'); g.fillStyle = lg; g.fillRect(0, 300, 1080, 1300); g.restore();
  // exam table with a paper sheet
  K.lit(g, c => { const tg = c.createLinearGradient(0, tableY, 0, tableY + 600); tg.addColorStop(0, '#9a82f0'); tg.addColorStop(1, '#3b1d86'); c.fillStyle = tg; c.fillRect(-200, tableY, 1480, 900); }, { k: 1.2, shadow: false, box: [-200, tableY - 50, 1480, 1000], rim: 'rgba(183,155,255,.6)' });
  g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.moveTo(-200, tableY + 6); g.lineTo(1280, tableY + 6); g.lineTo(1280, tableY + 70); g.lineTo(-200, tableY + 90); g.fill(); }
// forearm in a cast lying on the table, hand out on the right; s scale
function castArm(g, x, y, s, t, open = 0) { const box = [x - 700 * s, y - 300 * s, 1500 * s, 600 * s];
  K.lit(g, c => { c.fillStyle = P.skin; c.beginPath(); c.ellipse(x + 560 * s, y + 10 * s, 110 * s, 80 * s, -.1, 0, 7); c.fill(); for (let i = 0; i < 4; i++) { c.beginPath(); c.roundRect(x + (620 + i * 8) * s, y + (-60 + i * 34) * s, 120 * s, 30 * s, 15 * s); c.fill(); } }, { k: s, dk: 'rgba(190,40,120,.5)', rim: 'rgba(47,230,210,.7)', box });
  K.lit(g, c => { const cg = c.createLinearGradient(0, y - 130 * s, 0, y + 130 * s); cg.addColorStop(0, '#ffffff'); cg.addColorStop(.55, CAST); cg.addColorStop(1, CASTD); c.fillStyle = cg; c.beginPath(); c.roundRect(x - 640 * s, y - 120 * s, 1180 * s, 240 * s, 110 * s); c.fill(); }, { k: 1.6 * s, dk: 'rgba(60,30,140,.6)', rim: 'rgba(47,230,210,.7)', box });
  g.save(); g.strokeStyle = 'rgba(120,100,180,.35)'; g.lineWidth = 3 * s; for (let i = -5; i <= 5; i++) { g.beginPath(); g.moveTo(x + i * 100 * s - 40 * s, y - 115 * s); g.quadraticCurveTo(x + i * 100 * s, y, x + i * 100 * s + 40 * s, y + 115 * s); g.stroke(); } g.restore();
  if (open > 0) { g.save(); g.strokeStyle = '#3b1d86'; g.lineWidth = 8 * s; g.beginPath(); g.moveTo(x - 600 * s, y - 108 * s); g.lineTo(x - 600 * s + 1080 * s * open, y - 108 * s); g.stroke(); g.restore(); } }
// the cast saw: handle + round blade with teeth; osc = current oscillation angle (radians), ghost = motion trail
function saw(g, x, y, s, rot, osc, ghost = 0) { const box = [x - 500 * s, y - 300 * s, 1000 * s, 800 * s];
  K.lit(g, c => { c.translate(x, y); c.rotate(rot); c.fillStyle = '#4c2aa8'; c.beginPath(); c.roundRect(40 * s, -70 * s, 520 * s, 140 * s, 70 * s); c.fill(); c.fillStyle = P.lime; c.beginPath(); c.roundRect(300 * s, -72 * s, 60 * s, 144 * s, 20 * s); c.fill(); }, { k: 1.2 * s, rim: 'rgba(183,155,255,.8)', box });
  const blade = (a, alpha) => { g.save(); g.translate(x, y); g.rotate(rot + a); g.globalAlpha = alpha; const bg = g.createRadialGradient(-20 * s, -20 * s, 5, 0, 0, 120 * s); bg.addColorStop(0, '#ffffff'); bg.addColorStop(1, '#8f93a8'); g.fillStyle = bg;
    g.beginPath(); for (let i = 0; i < 48; i++) { const q = i / 48 * Math.PI * 2, r = (i % 2 ? 118 : 104) * s; g.lineTo(Math.cos(q) * r, Math.sin(q) * r); } g.closePath(); g.fill(); g.fillStyle = '#2a2d3a'; g.beginPath(); g.arc(0, 0, 26 * s, 0, 7); g.fill(); g.fillStyle = P.pink; g.fillRect(-4 * s, -104 * s, 8 * s, 34 * s); g.restore(); };
  if (ghost) { blade(osc - .06, .25 * ghost); blade(osc + .06, .25 * ghost); } blade(osc, 1); }
// "back and forth" arrows + a tiny ruler showing ~3 mm
function oscMark(g, x, y, a) { if (a <= 0) return; g.save(); g.globalAlpha = a; K.glow(g, P.lime, 24); g.strokeStyle = P.lime; g.lineWidth = 12; g.lineCap = 'round';
  g.beginPath(); g.arc(x, y, 300, -Math.PI / 2 - .25, -Math.PI / 2 + .25); g.stroke(); [-1, 1].forEach(d => { const q = -Math.PI / 2 + d * .25, px = x + Math.cos(q) * 300, py = y + Math.sin(q) * 300; g.beginPath(); g.moveTo(px, py); g.lineTo(px - d * 34, py - 10); g.moveTo(px, py); g.lineTo(px - d * 10, py + 30); g.stroke(); }); g.restore(); }

const SHOTS = [];
// 0 HOOK: on the exam table, the saw is coming down at your cast; the blade looks like it spins (blur); your face in the corner
SHOTS[0] = (g, lt, u, t) => { K.cam(g, 1.0 + .12 * EIO(u), 520, 980, () => { clinic(g, t, 1040); castArm(g, 470, 1150, .8, t);
    const d = EIO(seg(lt, 0, 1.6)); saw(g, 470, 640 + 330 * d, 1.1, -.35, t * 40, 1);
    g.save(); g.fillStyle = 'rgba(255,255,255,.7)'; const R = K.R0(3); for (let i = 0; i < 18 * d; i++) { const q = (t * 2 + R()) % 1; g.beginPath(); g.arc(470 + (R() - .5) * 240 * q, 1030 - 160 * q, 4 + R() * 6, 0, 7); g.fill(); } g.restore();
    K.lit(g, c => { c.translate(470, 640 + 330 * d); c.rotate(-.35); c.fillStyle = '#7fd6ff'; c.beginPath(); c.ellipse(460, -10, 120, 95, 0, 0, 7); c.fill(); c.beginPath(); c.roundRect(470, -60, 520, 120, 60); c.fill(); for (let i = 0; i < 4; i++) { c.beginPath(); c.roundRect(330 + i * 40, -120, 34, 110, 17); c.fill(); } }, { k: 1.1, dk: 'rgba(0,70,120,.5)', rim: 'rgba(255,255,255,.7)', box: [200, 200, 1100, 1100] }); }); };
// 5 MACRO: the blade, slowed down: it only swings a few degrees back and forth (ghosts + lime arrows + "3 mm" tag)
SHOTS[5] = (g, lt, u, t) => { K.cam(g, 1.05 + .06 * u, 540, 900, () => { clinic(g, t, 1240); castArm(g, 540, 1350, 1.2, t);
    const osc = Math.sin(t * 6) * .06; saw(g, 540, 1000, 2.6, -.35, osc, 1); oscMark(g, 540, 1000, seg(lt, .2, .6));
    if (lt > .5) { g.save(); g.font = '800 70px Bri'; g.textAlign = 'center'; g.fillStyle = '#fff8ff'; K.glow(g, 'rgba(7,3,26,.9)', 24); g.fillText('~3 mm', 540, 520); g.restore(); } }); };
// 7 CUTAWAY of the real arm on the exam table: cast cracks, padding, skin moves with the teeth, muscle, bone; the clinic stays visible
SHOTS[7] = (g, lt, u, t) => { K.cam(g, 1.03 + .05 * u, 480, 1060, () => { clinic(g, t, 1370); g.fillStyle = 'rgba(20,7,46,.25)'; g.fillRect(-200, -200, 1480, 2400);
    const osc = Math.sin(t * 10) * 22, top = 760, arm = c => { c.beginPath(); c.roundRect(-160, top, 1060, 600, 160); };
    K.lit(g, c => { c.fillStyle = P.skin; c.beginPath(); c.ellipse(930, 1060, 120, 150, 0, 0, 7); c.fill(); for (let i = 0; i < 4; i++) { c.beginPath(); c.roundRect(980, 950 + i * 58, 150, 46, 23); c.fill(); } }, { k: 1, dk: 'rgba(190,40,120,.5)', rim: 'rgba(47,230,210,.7)', box: [780, 880, 400, 360] });
    g.save(); g.shadowColor = 'rgba(4,0,22,.55)'; g.shadowBlur = 50; g.shadowOffsetY = 30; g.fillStyle = CAST; arm(g); g.fill(); g.restore();
    g.save(); arm(g); g.clip();
    K.lit(g, c => { c.fillStyle = CAST; c.fillRect(-200, top, 1200, 150); }, { k: 1.2, shadow: false, box: [-200, top - 40, 1200, 230], rim: 'rgba(47,230,210,.6)' });
    g.save(); g.strokeStyle = '#3b1d86'; g.lineWidth = 10; const cr = seg(lt, .2, 1.2); for (let i = 0; i < 6; i++) { const a = -1 + i * .4; g.beginPath(); g.moveTo(440, 780); g.lineTo(440 + Math.cos(a + 1.57) * 170 * cr, 780 + Math.abs(Math.sin(a + 1.57)) * 120 * cr); g.stroke(); } g.restore();
    K.lit(g, c => { c.fillStyle = '#cfc4f5'; c.fillRect(-200, top + 150, 1200, 50); }, { k: .5, shadow: false, box: [-200, top + 130, 1200, 90] });
    K.lit(g, c => { c.fillStyle = P.skin; c.beginPath(); c.moveTo(-200, 1000); for (let x = -200; x <= 1000; x += 20) { const k = Math.exp(-((x - 440) ** 2) / 22000); c.lineTo(x + osc * k, 960 + 6 * Math.sin(x * .02) - 14 * k); } c.lineTo(1000, 1500); c.lineTo(-200, 1500); c.closePath(); c.fill(); }, { k: 1.4, shadow: false, dk: 'rgba(190,40,120,.55)', rim: 'rgba(255,220,240,.8)', box: [-200, 920, 1200, 600] });
    K.lit(g, c => { c.fillStyle = '#c23a6e'; c.fillRect(-200, 1040, 1200, 400); }, { k: 1, shadow: false, box: [-200, 1020, 1200, 420] });
    K.lit(g, c => { c.fillStyle = '#fff4e0'; c.beginPath(); c.roundRect(-200, 1170, 1200, 80, 40); c.fill(); }, { k: .8, shadow: false, box: [-200, 1150, 1200, 120] });
    g.restore();
    // blade: the bottom of the big toothed disk, reaching through the cast
    { const R0 = 330, cx = 440, cy = 960 - R0 + 6; g.save(); g.shadowColor = 'rgba(4,0,22,.5)'; g.shadowBlur = 40; g.shadowOffsetY = 20; g.translate(cx, cy); g.rotate(osc / 400);
      const mg = g.createRadialGradient(-90, -110, 20, 0, 0, R0 + 30); mg.addColorStop(0, '#ffffff'); mg.addColorStop(1, '#7c8197'); g.fillStyle = mg;
      g.beginPath(); for (let i = 0; i < 120; i++) { const a = i / 120 * Math.PI * 2, r = R0 + (i % 2 ? 22 : 0); g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.fill(); g.shadowColor = 'transparent';
      g.fillStyle = '#2a2d3a'; g.beginPath(); g.arc(0, 0, 70, 0, 7); g.fill(); g.fillStyle = P.pink; g.fillRect(-8, -R0 + 10, 16, 80); g.restore();
      K.lit(g, c => { c.translate(cx, cy); c.rotate(-.75); c.fillStyle = '#4c2aa8'; c.beginPath(); c.roundRect(40, -110, 700, 220, 110); c.fill(); c.fillStyle = '#7fd6ff'; c.beginPath(); c.ellipse(560, -10, 150, 120, 0, 0, 7); c.fill(); }, { k: 1, box: [cx - 100, cy - 700, 900, 820], rim: 'rgba(183,155,255,.8)' }); }
    const R2 = K.R0(21); for (let i = 0; i < 10; i++) { const q = (lt * 1.1 + R2()) % 1, cx2 = 440 + (R2() - .5) * 300; K.lit(g, c => { c.translate(cx2 + (R2() - .5) * 260 * q, 780 - 300 * q); c.rotate(q * 4); c.fillStyle = CAST; c.beginPath(); c.moveTo(-26, -18); c.lineTo(22, -24); c.lineTo(30, 16); c.lineTo(-18, 26); c.closePath(); c.fill(); }, { k: .3, box: [cx2 - 400, 300, 800, 600], alpha: 1 - q }); }
  }); };
// W: WIDE: you sit on the exam table, arm in a cast on a tray; the doctor brings the saw down. contact shadows, real floor.
function room(g, t) { clinic(g, t, 3000); const fg = g.createLinearGradient(0, 1450, 0, 1920); fg.addColorStop(0, '#8f78e8'); fg.addColorStop(1, '#3b1d86'); g.fillStyle = fg; g.fillRect(-200, 1450, 1480, 700);
  g.save(); g.strokeStyle = 'rgba(255,255,255,.12)'; g.lineWidth = 3; for (let i = -8; i < 9; i++) { g.beginPath(); g.moveTo(540 + i * 60, 1450); g.lineTo(540 + i * 260, 2000); g.stroke(); } g.restore(); }
function floorShadow(g, x, y, w) { const sg = g.createRadialGradient(x, y, 10, x, y, w); sg.addColorStop(0, 'rgba(10,0,30,.5)'); sg.addColorStop(1, 'rgba(10,0,30,0)'); g.fillStyle = sg; g.beginPath(); g.ellipse(x, y, w, w * .13, 0, 0, 7); g.fill(); }
function wide(g, t, saw01, exP, exD) {
  room(g, t); floorShadow(g, 330, 1455, 330); floorShadow(g, 480, 1455, 150); floorShadow(g, 880, 1455, 200);
  K.lit(g, c => { c.fillStyle = '#6a52c8'; c.fillRect(110, 1150, 36, 300); c.fillRect(500, 1150, 36, 300); c.fillStyle = '#cfc4f5'; c.beginPath(); c.roundRect(60, 1100, 530, 70, 26); c.fill(); c.fillStyle = 'rgba(255,255,255,.8)'; c.fillRect(60, 1098, 530, 14); }, { k: 1, box: [30, 1050, 600, 420] });
  K.lit(g, c => { c.fillStyle = '#8b78d8'; c.fillRect(472, 1010, 18, 440); c.beginPath(); c.ellipse(481, 1448, 80, 14, 0, 0, 7); c.fill(); c.fillStyle = '#e6dcff'; c.beginPath(); c.roundRect(370, 985, 230, 30, 12); c.fill(); }, { k: .8, box: [340, 950, 300, 530] });
  const pt = K.rig(g, { x: 300, gy: 1450, seat: 1105, sc: .9, face: 1, pose: Object.assign({}, POSE.sit, { sR: 1.52, eR: .05, sL: .25, eL: .7 }), ex: exP, t, cast: 1, shadow: false });
  const sh = LERP(2.35, 2.0, saw01), d = K.rig(g, { x: 790, gy: 1450, sc: .95, face: -1, pose: Object.assign({}, POSE.reach, { sL: sh, eL: -.1, sR: .5, eR: .9, lean: .18 }), ex: exD, t, shirt: ['#ffffff', '#c9bff2'], gloves: '#7fd6ff' });
  const cx = LERP(pt.elbow[0], pt.hand[0], .5), bx = cx, by = LERP(pt.elbow[1], pt.hand[1], .5) - 46 - 52 - 160 * (1 - saw01);
  saw(g, bx, by, .5, Math.atan2(d.hand[1] - by, d.hand[0] - bx), t * 40, 1); }
SHOTS[10] = (g, lt, u, t) => K.cam(g, 1.4 + .1 * EIO(u), 520, 1080, () => wide(g, t, EIO(seg(lt, 0, 2)), mixEx(EX.neutral, EX.scared, seg(lt, .3, .9)), EX.neutral));
SHOTS[11] = (g, lt, u, t) => K.cam(g, 2.1 + .2 * u, 330, 780, () => wide(g, t, 1, EX.scared, EX.neutral));
SHOTS[12] = (g, lt, u, t) => K.cam(g, 1.45, 500, 1080, () => wide(g, t, 1, mixEx(EX.scared, EX.relief, seg(lt, .4, 1.2)), EX.neutral));
const ORDER = [10, 0, 11, 5, 5, 5, 7, 7, 7, 12, 0];
function SCENE(g, t) { let k = 0; for (let i = 0; i < T0.length; i++) if (t >= T0[i]) k = i;
  const lt = t - T0[k], d = (k + 1 < T0.length ? T0[k + 1] : DUR) - T0[k]; SHOTS[ORDER[k]](g, lt, CL(lt / d), t); K.post(g, t); }
