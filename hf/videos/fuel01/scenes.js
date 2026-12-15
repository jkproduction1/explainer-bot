// fuel01: Look at your fuel gauge. See that tiny arrow?
// Facts and sources:
//  - the arrow next to the pump icon points to the side of the fuel door; most modern cars have it; became common late 80s/early 90s:
//    https://www.motor1.com/features/804101/what-fuel-gauge-arrow-means/
//  - Ford designer Jim Moylan, rainstorm April 1986, pulled up on the wrong side, wrote a memo; first in the 1989 Ford Escort / Mercury Tracer:
//    https://develop.motorbiscuit.com/what-does-arrow-on-your-dashboard-gas-gauge-actually-mean ; https://www.businesstoday.in/amp/latest/trends/photo/did-you-know-why-fuel-tank-arrows-exist-on-your-dashboard-540593-2026-07-02
//  - the hose side of the pump icon doesn't consistently match the fuel door side: https://www.snopes.com/autos/techno/icon.asp
const CUTS = [0, 5, 9, 18, 27, 33, 39, 44, 58, 63, 74, 82, 87, 99];
const T0 = CUTS.map((i, k) => k ? S[i] - 0.1 : 0);
const { P, EX, mixEx, EIO, E3, EBK, CL, seg, LERP } = K;

// the fuel gauge: dial, needle near E, pump icon, the arrow (glow = how much it is highlighted, dir -1 left / 1 right)
function gauge(g, x, y, s, t, glow, dir = 1, hoseX = 1) { const T = c => { c.translate(x, y); c.scale(s, s); }, box = [x - 420 * s, y - 420 * s, 840 * s, 840 * s];
  K.lit(g, c => { c.save(); T(c); const dg = c.createRadialGradient(-60, -80, 20, 0, 0, 360); dg.addColorStop(0, '#2c1270'); dg.addColorStop(1, '#0d0330'); c.fillStyle = dg; c.beginPath(); c.arc(0, 0, 340, 0, 7); c.fill(); c.restore(); }, { k: 1.4 * s, box, rim: 'rgba(183,155,255,.8)' });
  K.lit(g, c => { c.save(); T(c); c.strokeStyle = '#cfc4f5'; c.lineWidth = 26; c.beginPath(); c.arc(0, 0, 340, 0, 7); c.stroke(); c.restore(); }, { k: .8 * s, box });
  g.save(); T(g); g.strokeStyle = 'rgba(255,248,255,.85)'; g.lineCap = 'round';
  for (let i = 0; i <= 8; i++) { const a = Math.PI * (1.15 + .7 * i / 8), r0 = i % 4 ? 250 : 225; g.lineWidth = i % 4 ? 8 : 14; g.beginPath(); g.moveTo(Math.cos(a) * r0, Math.sin(a) * r0); g.lineTo(Math.cos(a) * 290, Math.sin(a) * 290); g.stroke(); }
  g.font = '800 64px Bri'; g.fillStyle = '#fff8ff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('E', Math.cos(Math.PI * 1.15) * 175, Math.sin(Math.PI * 1.15) * 175); g.fillText('F', Math.cos(Math.PI * 1.85) * 175, Math.sin(Math.PI * 1.85) * 175);
  // pump icon
  g.fillStyle = '#fff8ff'; g.beginPath(); g.roundRect(-46, 40, 70, 110, 10); g.fill(); g.fillStyle = '#0d0330'; g.fillRect(-34, 55, 46, 34);
  g.strokeStyle = '#fff8ff'; g.lineWidth = 10; g.beginPath(); g.moveTo(24 * hoseX, 60); g.quadraticCurveTo(64 * hoseX, 70, 58 * hoseX, 120); g.lineTo(46 * hoseX, 140); g.stroke();
  // the arrow
  const ax = dir * 92, ay = 95; K.glow(g, P.lime, 10 + 50 * glow); g.fillStyle = glow > .05 ? P.lime : '#fff8ff'; g.beginPath(); g.moveTo(ax + dir * 34, ay); g.lineTo(ax - dir * 6, ay - 30); g.lineTo(ax - dir * 6, ay + 30); g.closePath(); g.fill(); g.shadowBlur = 0;
  // needle (low fuel, trembling a little)
  const na = Math.PI * (1.2 + .02 * Math.sin(t * 3)); g.strokeStyle = P.pink; g.lineWidth = 16; K.glow(g, P.pink, 20); g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(na) * 260, Math.sin(na) * 260); g.stroke(); g.shadowBlur = 0;
  g.fillStyle = '#cfc4f5'; g.beginPath(); g.arc(0, 0, 34, 0, 7); g.fill(); g.restore(); }
function ring(g, x, y, r, a) { if (a <= 0) return; g.save(); g.globalAlpha = a; K.glow(g, P.lime, 30); g.strokeStyle = P.lime; g.lineWidth = 10; g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); g.restore(); }
// top view car (front = up), fuel door on side d (-1 left, 1 right) near the rear; hi = highlight 0..1
function carTop(g, x, y, s, rot, d, hi) { const T = c => { c.translate(x, y); c.rotate(rot); c.scale(s, s); }, box = [x - 520 * s, y - 520 * s, 1040 * s, 1040 * s];
  // wheels peeking out
  K.lit(g, c => { c.save(); T(c); c.fillStyle = '#14072e'; [[-178, -230], [178, -230], [-178, 230], [178, 230]].forEach(([a, b]) => { c.beginPath(); c.roundRect(a - 30, b - 62, 60, 124, 18); c.fill(); }); c.restore(); }, { k: .6 * s, box, shadow: false });
  // body: narrower rounded nose, wider cabin, square-ish tail
  const body = c => { c.beginPath(); c.moveTo(-120, -400); c.quadraticCurveTo(0, -428, 120, -400); c.quadraticCurveTo(180, -380, 182, -300); c.lineTo(190, 300); c.quadraticCurveTo(190, 392, 120, 400); c.lineTo(-120, 400); c.quadraticCurveTo(-190, 392, -190, 300); c.lineTo(-182, -300); c.quadraticCurveTo(-180, -380, -120, -400); c.closePath(); };
  K.lit(g, c => { c.save(); T(c); const bg = c.createLinearGradient(-200, 0, 200, 0); bg.addColorStop(0, '#5a34b8'); bg.addColorStop(.5, '#d9cffa'); bg.addColorStop(1, '#5a34b8'); c.fillStyle = bg; body(c); c.fill(); c.restore(); }, { k: 1.3 * s, box, rim: 'rgba(47,230,210,.8)' });
  g.save(); T(g);
  // mirrors
  g.fillStyle = '#7a5fd8'; [[-1], [1]].forEach(([q]) => { g.beginPath(); g.ellipse(q * 205, -105, 30, 16, q * .3, 0, 7); g.fill(); });
  // hood creases
  g.strokeStyle = 'rgba(40,10,110,.35)'; g.lineWidth = 6; g.beginPath(); g.moveTo(-70, -380); g.quadraticCurveTo(-80, -260, -90, -190); g.moveTo(70, -380); g.quadraticCurveTo(80, -260, 90, -190); g.stroke();
  // windshield (trapezoid), roof, rear window
  g.fillStyle = '#170a40'; g.beginPath(); g.moveTo(-150, -150); g.quadraticCurveTo(0, -205, 150, -150); g.lineTo(130, -60); g.quadraticCurveTo(0, -80, -130, -60); g.closePath(); g.fill();
  g.fillStyle = 'rgba(255,255,255,.2)'; g.beginPath(); g.moveTo(-110, -160); g.lineTo(-60, -172); g.lineTo(-90, -70); g.lineTo(-125, -66); g.fill();
  const rg = g.createLinearGradient(-130, 0, 130, 0); rg.addColorStop(0, '#7a5fd8'); rg.addColorStop(.5, '#cbbcff'); rg.addColorStop(1, '#7a5fd8'); g.fillStyle = rg; g.beginPath(); g.roundRect(-128, -55, 256, 230, 30); g.fill();
  g.fillStyle = '#170a40'; g.beginPath(); g.moveTo(-128, 185); g.quadraticCurveTo(0, 170, 128, 185); g.lineTo(140, 255); g.quadraticCurveTo(0, 275, -140, 255); g.closePath(); g.fill();
  // side windows (thin strips)
  g.fillStyle = '#170a40'; [-1, 1].forEach(q => { g.beginPath(); g.roundRect(q > 0 ? 140 : -158, -55, 18, 230, 8); g.fill(); });
  // headlights (front corners) + taillights (rear corners)
  K.glow(g, P.lime, 24); g.fillStyle = '#f4ffd0'; [-1, 1].forEach(q => { g.beginPath(); g.moveTo(q * 95, -398); g.quadraticCurveTo(q * 160, -385, q * 172, -335); g.lineTo(q * 150, -350); g.quadraticCurveTo(q * 120, -380, q * 95, -385); g.closePath(); g.fill(); });
  K.glow(g, P.pink, 20); g.fillStyle = P.pink; [-1, 1].forEach(q => { g.beginPath(); g.roundRect(q > 0 ? 110 : -170, 382, 60, 16, 8); g.fill(); }); g.shadowBlur = 0;
  // fuel door, rear quarter
  const fx = d * 186, fy = 230; K.glow(g, P.lime, 10 + 50 * hi); g.fillStyle = hi > .05 ? P.lime : '#8f7fd8'; g.beginPath(); g.roundRect(fx - 14, fy - 34, 28, 68, 12); g.fill(); g.restore(); }
// rain streaks over the whole frame
function rain(g, t, n, a = 1) { const R = K.R0(77); g.save(); g.globalAlpha = a; g.strokeStyle = 'rgba(200,220,255,.55)'; g.lineWidth = 3; g.lineCap = 'round';
  for (let i = 0; i < n; i++) { const x = R() * 1200, sp = 1600 + R() * 900, y = ((R() * 2200 + t * sp) % 2200) - 200; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 18, y + 60); g.stroke(); } g.restore(); }
// gas pump (station) at x, ground y
function pump(g, x, y, s, hoseTo) { const box = [x - 300 * s, y - 900 * s, 900 * s, 1000 * s];
  K.lit(g, c => { c.fillStyle = '#e6dcff'; c.beginPath(); c.roundRect(x - 110 * s, y - 620 * s, 220 * s, 620 * s, 30 * s); c.fill(); c.fillStyle = P.pink; c.fillRect(x - 110 * s, y - 620 * s, 220 * s, 90 * s); }, { k: s, box, rim: 'rgba(47,230,210,.6)' });
  g.save(); g.fillStyle = '#170a40'; g.beginPath(); g.roundRect(x - 70 * s, y - 500 * s, 140 * s, 100 * s, 14 * s); g.fill(); g.fillStyle = P.lime; g.font = `800 ${46 * s}px Bri`; g.textAlign = 'center'; g.fillText('8.88', x, y - 435 * s); g.restore();
  if (hoseTo) K.lit(g, c => { c.strokeStyle = '#1b0c44'; c.lineWidth = 22 * s; c.lineCap = 'round'; c.beginPath(); c.moveTo(x + 110 * s, y - 380 * s); c.quadraticCurveTo(hoseTo[0] - 40, y + 20, hoseTo[0], hoseTo[1]); c.stroke(); }, { k: .5 * s, box: [x - 100, y - 700, 900, 900] }); }

const SHOTS = [];
// 0 HOOK, macro: the dashboard gauge, camera pushes toward the little arrow, which starts to glow
SHOTS[0] = (g, lt, u, t) => { g.fillStyle = '#0d0330'; g.fillRect(0, 0, 1080, 1920); K.cam(g, 1.0 + .35 * EIO(u), 632, 905, () => {
    K.lit(g, c => { const dg = c.createLinearGradient(0, 300, 0, 1500); dg.addColorStop(0, '#2c1270'); dg.addColorStop(1, '#14072e'); c.fillStyle = dg; c.beginPath(); c.roundRect(-100, 360, 1280, 1100, 200); c.fill(); }, { k: 1.4, rim: 'rgba(183,155,255,.5)', box: [-200, 260, 1480, 1300] });
    gauge(g, 540, 810, 1.15, t, seg(lt, .4, 1.2), 1); ring(g, 540 + 92 * 1.15 + 10, 810 + 95 * 1.15, 70 + 10 * Math.sin(t * 6), seg(lt, .8, 1.3)); }); };
// 7 1986, rain at night: the designer pulled up on the wrong side, the hose can't reach the car
SHOTS[7] = (g, lt, u, t) => { const ig = g.createLinearGradient(0, 0, 0, 1920); ig.addColorStop(0, '#07031a'); ig.addColorStop(1, '#230a5e'); g.fillStyle = ig; g.fillRect(0, 0, 1080, 1920);
  K.cam(g, 1.03 + .06 * u, 540, 1000, () => {
    K.lit(g, c => { c.fillStyle = '#3b1d86'; c.fillRect(-100, 1250, 1300, 800); }, { k: 1, shadow: false, box: [-100, 1150, 1300, 900] });
    K.lit(g, c => { c.fillStyle = '#4c2aa8'; c.fillRect(-100, 260, 1300, 70); }, { k: .8, box: [-100, 200, 1300, 200], rim: 'rgba(183,155,255,.6)' });
    g.save(); K.glow(g, '#fff3c4', 60); g.fillStyle = 'rgba(255,243,196,.85)'; g.fillRect(100, 330, 880, 14); g.restore();
    const lg = g.createLinearGradient(0, 340, 0, 1250); lg.addColorStop(0, 'rgba(255,243,196,.18)'); lg.addColorStop(1, 'rgba(255,243,196,0)'); g.fillStyle = lg; g.fillRect(80, 340, 920, 910);
    pump(g, 200, 1260, 1, [520, 1150]);
    // the car parked with its fuel door on the FAR side: we see the near side, no door
    const R = (c => c); K.lit(g, c => { const bg = c.createLinearGradient(0, 900, 0, 1260); bg.addColorStop(0, '#e6dcff'); bg.addColorStop(1, '#5a34b8'); c.fillStyle = bg; c.beginPath(); c.moveTo(380, 1240); c.lineTo(380, 1060); c.quadraticCurveTo(460, 1030, 560, 1020); c.quadraticCurveTo(640, 900, 760, 900); c.lineTo(900, 900); c.quadraticCurveTo(1000, 905, 1060, 1020); c.lineTo(1180, 1040); c.lineTo(1180, 1240); c.closePath(); c.fill(); }, { k: 1.2, rim: 'rgba(47,230,210,.7)', box: [300, 800, 1000, 520] });
    [[500, 1240], [1050, 1240]].forEach(([x, y]) => K.lit(g, c => { c.fillStyle = '#1b0c44'; c.beginPath(); c.arc(x, y, 62, 0, 7); c.fill(); }, { k: .6, box: [x - 90, y - 90, 180, 180] }));
    g.fillStyle = '#170a40'; g.beginPath(); g.moveTo(600, 1025); g.quadraticCurveTo(660, 925, 760, 920); g.lineTo(780, 920); g.lineTo(780, 1025); g.closePath(); g.fill();
    // you, at the hose, looking at the wrong side; a "?" over your head
    K.person(g, { x: 360, y: 1010, rot: .04, sc: .5, wob: .3, ex: mixEx(EX.neutral, EX.scared, seg(lt, .4, 1)), t });
    if (lt > .5) { g.save(); g.font = '800 120px Bri'; g.fillStyle = P.lime; K.glow(g, P.lime, 30); g.textAlign = 'center'; g.fillText('?', 380 + Math.sin(t * 4) * 6, 780); g.restore(); }
    // year stamp
    g.save(); g.font = '800 150px Bri'; g.textAlign = 'center'; g.fillStyle = 'rgba(255,248,255,.92)'; K.glow(g, 'rgba(7,3,26,.9)', 30); g.fillText('1986', 540, 560 + 20 * (1 - E3(seg(lt, 0, .4)))); g.restore(); });
  rain(g, t, 170); };
// 3 TOP VIEW: the arrow points to the side where the fuel door is (dashed line from the dashboard to the door)
SHOTS[3] = (g, lt, u, t) => { K.bg(g, t, 9); K.cam(g, 1.04 + .06 * u, 540, 900, () => { const hi = seg(lt, .3, .8);
    K.lit(g, c => { c.fillStyle = '#2c1270'; c.beginPath(); c.roundRect(120, 260, 840, 1340, 60); c.fill(); }, { k: 1, shadow: false });
    g.save(); g.setLineDash([24, 22]); g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 10; g.beginPath(); g.moveTo(600, 300); g.lineTo(600, 1560); g.stroke(); g.restore();
    carTop(g, 600, 1000, 1.0, 0, 1, hi);
    gauge(g, 300, 470, .36, t, hi, 1);
    g.save(); g.setLineDash([10, 16]); g.lineCap = 'round'; g.strokeStyle = P.lime; g.lineWidth = 8; K.glow(g, P.lime, 20); g.globalAlpha = hi; g.beginPath(); g.moveTo(340, 510); g.quadraticCurveTo(1000, 560, 600 + 180, 1210); g.stroke(); g.restore(); }); };
for (let i = 0; i < CUTS.length; i++) if (!SHOTS[i]) SHOTS[i] = SHOTS[i < 3 ? 0 : i < 7 ? 3 : 7];
function SCENE(g, t) { let k = 0; for (let i = 0; i < T0.length; i++) if (t >= T0[i]) k = i;
  const lt = t - T0[k], d = (k + 1 < T0.length ? T0[k + 1] : DUR) - T0[k]; SHOTS[k](g, lt, CL(lt / d), t); K.post(g, t); }
