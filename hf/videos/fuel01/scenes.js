// fuel01: Look at your fuel gauge. See that tiny arrow?
// Facts and sources:
//  - the arrow next to the pump icon points to the side of the fuel door; most modern cars have it; became common late 80s/early 90s:
//    https://www.motor1.com/features/804101/what-fuel-gauge-arrow-means/
//  - Ford designer Jim Moylan, rainstorm April 1986, pulled up on the wrong side, wrote a memo; first in the 1989 Ford Escort / Mercury Tracer:
//    https://develop.motorbiscuit.com/what-does-arrow-on-your-dashboard-gas-gauge-actually-mean ; https://www.businesstoday.in/amp/latest/trends/photo/did-you-know-why-fuel-tank-arrows-exist-on-your-dashboard-540593-2026-07-02
//  - the hose side of the pump icon doesn't consistently match the fuel door side: https://www.snopes.com/autos/techno/icon.asp
const CUTS = [0, 5, 9, 18, 22, 26, 31, 45, 50, 55, 63, 68, 80];   // 13 shots
const T0 = CUTS.map((i, k) => k ? S[i] - 0.1 : 0);
const { P, EX, mixEx, EIO, E3, EBK, CL, seg, LERP } = K;

// the fuel gauge: dial, needle near E, pump icon, the arrow (glow = how much it is highlighted, dir -1 left / 1 right)
function gauge(g, x, y, s, t, glow, dir = 1, hoseX = -1) { const T = c => { c.translate(x, y); c.scale(s, s); }, box = [x - 420 * s, y - 420 * s, 840 * s, 840 * s];
  K.lit(g, c => { c.save(); T(c); const dg = c.createRadialGradient(-60, -80, 20, 0, 0, 360); dg.addColorStop(0, '#2c1270'); dg.addColorStop(1, '#0d0330'); c.fillStyle = dg; c.beginPath(); c.arc(0, 0, 340, 0, 7); c.fill(); c.restore(); }, { k: 1.4 * s, box, rim: 'rgba(183,155,255,.8)' });
  K.lit(g, c => { c.save(); T(c); c.strokeStyle = '#cfc4f5'; c.lineWidth = 26; c.beginPath(); c.arc(0, 0, 340, 0, 7); c.stroke(); c.restore(); }, { k: .8 * s, box });
  g.save(); T(g); g.strokeStyle = 'rgba(255,248,255,.85)'; g.lineCap = 'round';
  for (let i = 0; i <= 8; i++) { const a = Math.PI * (1.15 + .7 * i / 8), r0 = i % 4 ? 250 : 225; g.lineWidth = i % 4 ? 8 : 14; g.beginPath(); g.moveTo(Math.cos(a) * r0, Math.sin(a) * r0); g.lineTo(Math.cos(a) * 290, Math.sin(a) * 290); g.stroke(); }
  g.font = '800 64px Bri'; g.fillStyle = '#fff8ff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('E', Math.cos(Math.PI * 1.15) * 175, Math.sin(Math.PI * 1.15) * 175); g.fillText('F', Math.cos(Math.PI * 1.85) * 175, Math.sin(Math.PI * 1.85) * 175);
  // pump icon
  g.fillStyle = '#fff8ff'; g.beginPath(); g.roundRect(-46, 40, 70, 110, 10); g.fill(); g.fillStyle = '#0d0330'; g.fillRect(-34, 55, 46, 34);
  g.strokeStyle = '#fff8ff'; g.lineWidth = 10; g.beginPath(); g.moveTo(hoseX > 0 ? 12 : -34, 60); g.quadraticCurveTo(64 * hoseX, 70, 58 * hoseX, 120); g.lineTo(46 * hoseX, 140); g.stroke();
  // the arrow: small white triangle next to the pump icon, like on a real dashboard
  const ax = dir > 0 ? 50 : -80, ay = 95; g.fillStyle = '#fff8ff'; g.beginPath(); g.moveTo(ax + dir * 26, ay); g.lineTo(ax - dir * 4, ay - 20); g.lineTo(ax - dir * 4, ay + 20); g.closePath(); g.fill();
  if (glow > .02) { g.save(); g.globalAlpha = CL(glow * 1.5); K.glow(g, P.lime, 30); g.strokeStyle = P.lime; g.lineWidth = 10; g.beginPath(); g.roundRect(dir > 0 ? -66 : -104, 22, 170, 148, 34); g.stroke(); g.restore(); }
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


// gas station from above, full frame: asphalt, lane marks, oil stains, the pump island on side d with a pump stand; hose to the car's fuel door
function stationTop(g, t, d, carX, carY, hoseOn) { const ag = g.createLinearGradient(0, 0, 1080, 1920); ag.addColorStop(0, '#2a1d5e'); ag.addColorStop(1, '#170d3c'); g.fillStyle = ag; g.fillRect(-200, -200, 1480, 2400);
  const R = K.R0(19); for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${R() < .5 ? '255,255,255' : '0,0,0'},${.03 + R() * .05})`; g.fillRect(R() * 1080, R() * 1920, 3, 3); }
  g.fillStyle = 'rgba(7,3,26,.35)'; [[300, 1500, 90], [760, 520, 70], [200, 400, 50]].forEach(([x, y, r]) => { g.beginPath(); g.ellipse(x, y, r, r * .6, .4, 0, 7); g.fill(); });
  g.fillStyle = 'rgba(255,248,255,.5)'; for (let y = -100; y < 2000; y += 260) { g.fillRect(carX - d * 330 - 10, y, 20, 140); }
  // pump island on the fuel-door side
  const ix = carX + d * 330; K.lit(g, c => { c.fillStyle = '#8f7fd8'; c.beginPath(); c.roundRect(ix - 80, carY - 520, 160, 1040, 60); c.fill(); }, { k: 1, box: [ix - 200, carY - 640, 400, 1280], rim: 'rgba(183,155,255,.6)' });
  K.lit(g, c => { c.fillStyle = '#e6dcff'; c.beginPath(); c.roundRect(ix - 55, carY + 80, 110, 160, 22); c.fill(); c.fillStyle = P.pink; c.beginPath(); c.roundRect(ix - 55, carY + 80, 110, 40, 16); c.fill(); }, { k: .8, box: [ix - 150, carY - 20, 300, 360] });
  K.lit(g, c => { c.fillStyle = '#ffd94a'; [[-40, -300], [40, -300], [-40, 400], [40, 400]].forEach(([a, b]) => { c.beginPath(); c.arc(ix + a, carY + b, 18, 0, 7); c.fill(); }); }, { k: .4, box: [ix - 120, carY - 360, 240, 820] });
  if (hoseOn > 0) K.lit(g, c => { c.strokeStyle = '#14072e'; c.lineWidth = 20; c.lineCap = 'round'; c.beginPath(); c.moveTo(ix - d * 50, carY + 160); c.quadraticCurveTo(ix - d * 90, carY + 260, LERP(ix - d * 60, carX + d * 190, hoseOn), carY + 230); c.stroke(); }, { k: .5, box: [Math.min(ix, carX) - 100, carY, Math.abs(ix - carX) + 300, 400] }); }

const SHOTS = [];
// 0 HOOK, macro: the dashboard gauge, camera pushes toward the little arrow, which starts to glow
SHOTS[0] = (g, lt, u, t) => { g.fillStyle = '#0d0330'; g.fillRect(0, 0, 1080, 1920); K.cam(g, 1.0 + .35 * EIO(u), 632, 905, () => {
    K.lit(g, c => { const dg = c.createLinearGradient(0, 300, 0, 1500); dg.addColorStop(0, '#2c1270'); dg.addColorStop(1, '#14072e'); c.fillStyle = dg; c.fillRect(-300, -300, 1680, 2600); }, { k: 1.4, shadow: false, box: [-300, -300, 1680, 2600] });
    gauge(g, 540, 810, 1.15, t, seg(lt, .4, 1.2), 1);  }); };
// 7 1986, rain at night: the designer pulled up on the wrong side, the hose can't reach the car
SHOTS[7] = (g, lt, u, t) => { const ig = g.createLinearGradient(0, 0, 0, 1920); ig.addColorStop(0, '#07031a'); ig.addColorStop(1, '#230a5e'); g.fillStyle = ig; g.fillRect(0, 0, 1080, 1920);
  K.cam(g, 1.03 + .06 * u, 540, 1000, () => {
    K.lit(g, c => { c.fillStyle = '#3b1d86'; c.fillRect(-100, 1250, 1300, 800); }, { k: 1, shadow: false, box: [-100, 1150, 1300, 900] });
    K.lit(g, c => { c.fillStyle = '#4c2aa8'; c.fillRect(-100, 260, 1300, 70); }, { k: .8, box: [-100, 200, 1300, 200], rim: 'rgba(183,155,255,.6)' });
    g.save(); K.glow(g, '#fff3c4', 60); g.fillStyle = 'rgba(255,243,196,.85)'; g.fillRect(100, 330, 880, 14); g.restore();
    const lg = g.createLinearGradient(0, 340, 0, 1250); lg.addColorStop(0, 'rgba(255,243,196,.18)'); lg.addColorStop(1, 'rgba(255,243,196,0)'); g.fillStyle = lg; g.fillRect(80, 340, 920, 910);
    pump(g, 200, 1260, 1, null);
    // the car parked with its fuel door on the FAR side: we see the near side, no door
    const R = (c => c); K.lit(g, c => { const bg = c.createLinearGradient(0, 900, 0, 1260); bg.addColorStop(0, '#e6dcff'); bg.addColorStop(1, '#5a34b8'); c.fillStyle = bg; c.beginPath(); c.moveTo(380, 1240); c.lineTo(380, 1060); c.quadraticCurveTo(460, 1030, 560, 1020); c.quadraticCurveTo(640, 900, 760, 900); c.lineTo(900, 900); c.quadraticCurveTo(1000, 905, 1060, 1020); c.lineTo(1180, 1040); c.lineTo(1180, 1240); c.closePath(); c.fill(); }, { k: 1.2, rim: 'rgba(47,230,210,.7)', box: [300, 800, 1000, 520] });
    [[500, 1240], [1050, 1240]].forEach(([x, y]) => K.lit(g, c => { c.fillStyle = '#1b0c44'; c.beginPath(); c.arc(x, y, 62, 0, 7); c.fill(); }, { k: .6, box: [x - 90, y - 90, 180, 180] }));
    g.fillStyle = '#170a40'; g.beginPath(); g.moveTo(600, 1025); g.quadraticCurveTo(660, 925, 760, 920); g.lineTo(780, 920); g.lineTo(780, 1025); g.closePath(); g.fill();
    const st = EIO(seg(lt, .2, 1.2)); K.lit(g, c => { c.strokeStyle = '#1b0c44'; c.lineWidth = 22; c.lineCap = 'round'; c.beginPath(); c.moveTo(310, 880); c.quadraticCurveTo(560, 760 - 60 * st, 700 + 160 * st, 880 - 30 * st); c.stroke(); c.fillStyle = '#3a3d44'; c.beginPath(); c.arc(700 + 160 * st, 880 - 30 * st, 24, 0, 7); c.fill(); }, { k: .6, box: [250, 650, 800, 350] });
    // you, at the hose, looking at the wrong side; a "?" over your head
    K.person(g, { x: 360, y: 1010, rot: .04, sc: .5, wob: .3, ex: mixEx(EX.neutral, EX.scared, seg(lt, .4, 1)), t });
    if (lt > .5) { g.save(); g.font = '800 120px Bri'; g.fillStyle = P.lime; K.glow(g, P.lime, 30); g.textAlign = 'center'; g.fillText('?', 380 + Math.sin(t * 4) * 6, 780); g.restore(); }
    // year stamp
    g.save(); g.font = '800 150px Bri'; g.textAlign = 'center'; g.fillStyle = 'rgba(255,248,255,.92)'; K.glow(g, 'rgba(7,3,26,.9)', 30); g.fillText('1986', 540, 560 + 20 * (1 - E3(seg(lt, 0, .4)))); g.restore(); });
  rain(g, t, 170); };
// 3 TOP VIEW: the arrow points to the side where the fuel door is (dashed line from the dashboard to the door)
SHOTS[3] = (g, lt, u, t) => { K.cam(g, 1.03 + .05 * u, 540, 900, () => { const hi = seg(lt, .3, .8);
    stationTop(g, t, 1, 500, 1080, EIO(seg(lt, .6, 1.4))); carTop(g, 500, 1080, 1.0, 0, 1, hi);
    K.lit(g, c => { c.fillStyle = '#0d0330'; c.beginPath(); c.arc(300, 420, 190, 0, 7); c.fill(); }, { k: 1, box: [80, 200, 440, 440] }); gauge(g, 300, 420, .5, t, hi, 1);
    g.save(); g.setLineDash([10, 16]); g.lineCap = 'round'; g.strokeStyle = P.lime; g.lineWidth = 8; K.glow(g, P.lime, 20); g.globalAlpha = hi; g.beginPath(); g.moveTo(360, 500); g.quadraticCurveTo(900, 520, 500 + 180, 1300); g.stroke(); g.restore(); }); };

// 1 MACRO: just the arrow, a lime ring pulses around it
SHOTS[1] = (g, lt, u, t) => { g.fillStyle = '#0d0330'; g.fillRect(0, 0, 1080, 1920); K.cam(g, 2.4 + .3 * u, 560, 920, () => { gauge(g, 540, 810, 1.15, t, .6 + .4 * Math.sin(t * 6), 1); }); };
// 2 MEDIUM: you drive, eyes on the road; the arrow blinks for years, nobody looks
SHOTS[2] = (g, lt, u, t) => { const ig = g.createLinearGradient(0, 0, 0, 1920); ig.addColorStop(0, '#1a0a4a'); ig.addColorStop(1, '#0d0330'); g.fillStyle = ig; g.fillRect(0, 0, 1080, 1920);
  K.cam(g, 1.04 + .06 * u, 540, 900, () => {
    g.save(); g.beginPath(); g.roundRect(60, 220, 960, 520, 60); g.clip(); K.bg(g, t, 31); for (let i = 0; i < 8; i++) { const q = ((t * .9 + i / 8) % 1); g.fillStyle = 'rgba(255,248,255,.8)'; const w = 10 + 60 * q; g.fillRect(540 - w / 2, 420 + q * 330, w, 30 + 60 * q); } g.restore();
    K.lit(g, c => { c.strokeStyle = '#cfc4f5'; c.lineWidth = 30; c.beginPath(); c.roundRect(60, 220, 960, 520, 60); c.stroke(); }, { k: .8 });
    K.lit(g, c => { const dg = c.createLinearGradient(0, 760, 0, 1500); dg.addColorStop(0, '#4c2aa8'); dg.addColorStop(1, '#14072e'); c.fillStyle = dg; c.beginPath(); c.roundRect(-100, 760, 1280, 900, 120); c.fill(); }, { k: 1.4, rim: 'rgba(183,155,255,.5)', box: [-200, 660, 1480, 1100] });
    gauge(g, 760, 1080, .5, t, Math.floor(t * 2.5) % 2, 1);
    K.bust(g, { x: 340, y: 760, r: 150, rot: -.05, ex: EX.neutral, t, arms: .3 });
    K.lit(g, c => { c.strokeStyle = '#1b0c44'; c.lineWidth = 44; c.beginPath(); c.arc(340, 1180, 250, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); }, { k: 1, rim: 'rgba(183,155,255,.7)' }); }); };
// 4 / 5 TOP VIEW: arrow left -> tank left, arrow right -> tank right
function sideShot(d) { return (g, lt, u, t) => { K.cam(g, 1.03 + .05 * u, 540, 900, () => { const hi = seg(lt, .1, .5);
    stationTop(g, t, d, 540, 1100, EIO(seg(lt, .3, .9))); carTop(g, 540, 1100, .95, 0, d, hi);
    K.lit(g, c => { c.fillStyle = '#0d0330'; c.beginPath(); c.arc(540, 470, 190, 0, 7); c.fill(); }, { k: 1, box: [320, 250, 440, 440] }); gauge(g, 540, 470, .5, t, hi, d);
    g.save(); g.setLineDash([10, 16]); g.lineCap = 'round'; g.strokeStyle = P.lime; g.lineWidth = 8; K.glow(g, P.lime, 20); g.globalAlpha = hi; g.beginPath(); g.moveTo(540 + d * 60, 520); g.quadraticCurveTo(540 + d * 460, 760, 540 + d * 180, 1320); g.stroke(); g.restore(); }); }; }
SHOTS[4] = sideShot(-1); SHOTS[5] = sideShot(1);
// 6 RE-HOOK: "But who put it there?" a huge lime question mark over the dark gauge
SHOTS[6] = (g, lt, u, t) => { g.fillStyle = '#07031a'; g.fillRect(0, 0, 1080, 1920); K.cam(g, 1.1 - .08 * u, 540, 900, () => { g.save(); g.globalAlpha = .35; gauge(g, 540, 900, 1.1, t, 0, 1); g.restore();
    const a = EBK(seg(lt, .05, .45)); K.lit(g, c => { c.translate(540, 820); c.scale(a, a); c.font = '800 700px Bri'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = P.lime; c.fillText('?', 0, 0); }, { k: 2.4, glow: P.lime, gb: 60, box: [140, 300, 800, 1100] }); }); };
// 8 CLOSE: wrong side, he gets soaked (rain pouring, water dripping, sad face)
SHOTS[8] = (g, lt, u, t) => { const ig = g.createLinearGradient(0, 0, 0, 1920); ig.addColorStop(0, '#07031a'); ig.addColorStop(1, '#230a5e'); g.fillStyle = ig; g.fillRect(0, 0, 1080, 1920);
  K.cam(g, 1.05 + .07 * u, 540, 900, () => { K.lit(g, c => { c.fillStyle = '#4c2aa8'; c.fillRect(-100, 140, 1300, 70); }, { k: .8, box: [-100, 100, 1300, 160] }); g.save(); K.glow(g, '#fff3c4', 60); g.fillStyle = 'rgba(255,243,196,.85)'; g.fillRect(80, 210, 920, 12); g.restore(); pump(g, 900, 1500, 1.1, null); K.lit(g, c => { c.fillStyle = '#3b1d86'; c.fillRect(-100, 1500, 1300, 600); }, { k: 1, shadow: false, box: [-100, 1400, 1300, 700] });
    K.bust(g, { x: 540, y: 900, r: 240, rot: Math.sin(t * 2) * .03, ex: mixEx(EX.scared, EX.faint, seg(u, .3, .9)), t, arms: 0 });
    const R = K.R0(5); for (let i = 0; i < 14; i++) { const q = ((t * 1.3 + R()) % 1); K.sphere(g, 380 + R() * 320, 640 + q * 700, 10 + R() * 8, '#dffcff', '#4f8fc9', 1 - q); } });
  rain(g, t, 260); };
// 9 OFFICE: back at his desk he writes the memo; a sketch of the gauge with the arrow on the paper
SHOTS[9] = (g, lt, u, t) => { const wg = g.createLinearGradient(0, 0, 0, 1920); wg.addColorStop(0, '#3b2390'); wg.addColorStop(1, '#2a1466'); g.fillStyle = wg; g.fillRect(0, 0, 1080, 1920);
  K.cam(g, 1.04 + .07 * u, 540, 960, () => { const w = EIO(seg(u, .05, .8));
    // office wall: a window with rain outside, a desk lamp, a pinned sketch
    g.save(); g.beginPath(); g.roundRect(600, 160, 400, 520, 20); g.clip(); const sg = g.createLinearGradient(0, 160, 0, 680); sg.addColorStop(0, '#07031a'); sg.addColorStop(1, '#230a5e'); g.fillStyle = sg; g.fillRect(600, 160, 400, 520); rain(g, t, 90); g.restore();
    K.lit(g, c => { c.strokeStyle = '#cfc4f5'; c.lineWidth = 26; c.beginPath(); c.roundRect(600, 160, 400, 520, 20); c.stroke(); c.lineWidth = 14; c.beginPath(); c.moveTo(800, 160); c.lineTo(800, 680); c.moveTo(600, 420); c.lineTo(1000, 420); c.stroke(); }, { k: .8, box: [560, 120, 480, 600] });
    K.lit(g, c => { c.fillStyle = '#fff8ff'; c.save(); c.translate(250, 400); c.rotate(.06); c.fillRect(-120, -150, 240, 300); c.restore(); }, { k: .6, box: [100, 220, 300, 360] });
    g.save(); g.translate(250, 400); g.rotate(.06); g.strokeStyle = '#4c2aa8'; g.lineWidth = 6; g.beginPath(); g.roundRect(-80, -100, 160, 90, 30); g.stroke(); g.fillStyle = P.pink; g.beginPath(); g.arc(0, -160, 14, 0, 7); g.fill(); g.restore();
    K.lit(g, c => { c.strokeStyle = '#14072e'; c.lineWidth = 22; c.lineCap = 'round'; c.beginPath(); c.moveTo(140, 1180); c.lineTo(200, 900); c.lineTo(330, 830); c.stroke(); c.fillStyle = '#14072e'; c.beginPath(); c.moveTo(300, 790); c.lineTo(420, 820); c.lineTo(360, 900); c.closePath(); c.fill(); }, { k: .8, rim: 'rgba(255,243,196,.7)', box: [80, 740, 400, 480] });
    g.save(); g.globalCompositeOperation = 'lighter'; const lg = g.createRadialGradient(380, 900, 10, 420, 1050, 500); lg.addColorStop(0, 'rgba(255,243,196,.45)'); lg.addColorStop(1, 'rgba(255,243,196,0)'); g.fillStyle = lg; g.fillRect(0, 700, 1080, 900); g.restore();
    K.lit(g, c => { c.fillStyle = '#4c2aa8'; c.beginPath(); c.roundRect(-100, 1180, 1280, 900, 40); c.fill(); }, { k: 1.2, rim: 'rgba(183,155,255,.6)', box: [-200, 1080, 1480, 1000] });
    K.lit(g, c => { c.translate(560, 1000); c.rotate(-.06); c.fillStyle = '#fff8ff'; c.fillRect(-300, -380, 600, 760); }, { k: 1.2, box: [180, 560, 760, 880] });
    g.save(); g.translate(560, 1000); g.rotate(-.06); g.fillStyle = '#14072e'; g.font = '800 54px Bri'; g.fillText('MEMO', -250, -300); g.font = '600 30px Inter'; g.fillStyle = '#4c2aa8';
    ['Put an arrow on the', 'fuel gauge. It points', 'to the fuel door side.'].forEach((l, i) => { const n = Math.floor(l.length * CL(w * 3 - i)); g.fillText(l.slice(0, n), -250, -230 + i * 44); });
    g.save(); g.globalAlpha = seg(w, .6, 1); g.translate(0, 140); g.scale(.4, .4); g.strokeStyle = '#14072e'; g.lineWidth = 10; g.beginPath(); g.arc(0, 0, 300, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); g.fillStyle = P.lime; g.beginPath(); g.moveTo(130, 40); g.lineTo(60, 0); g.lineTo(60, 80); g.closePath(); g.fill(); g.restore(); g.restore();
    K.lit(g, c => { c.strokeStyle = P.skin; c.lineWidth = 60; c.lineCap = 'round'; c.beginPath(); c.moveTo(1150, 1500); c.quadraticCurveTo(900, 1250, 560 + 200 * w, 860 + 220 * w); c.stroke(); c.strokeStyle = '#14072e'; c.lineWidth = 16; c.beginPath(); c.moveTo(560 + 200 * w, 860 + 220 * w); c.lineTo(620 + 200 * w, 800 + 220 * w); c.stroke(); }, { k: 1, dk: 'rgba(190,40,120,.6)', rim: 'rgba(47,230,210,.8)' }); }); };
// 10 1989: the first car with the arrow drives out, the gauge pops above it
SHOTS[10] = (g, lt, u, t) => { K.cam(g, 1.02 + .06 * u, 540, 960, () => { const p = EIO(seg(lt, 0, 1)); stationTop(g, t, 1, 540, 1150, 0);
    g.save(); g.font = '800 150px Bri'; g.textAlign = 'center'; g.fillStyle = '#fff8ff'; K.glow(g, 'rgba(7,3,26,.9)', 30); g.fillText('1989', 540, 420); g.restore();
    carTop(g, 540, 1300 - 260 * p, .9, 0, 1, 1); K.lit(g, c => { c.fillStyle = '#0d0330'; c.beginPath(); c.arc(540, 700, 190 * EBK(seg(lt, .2, .6)) + 1, 0, 7); c.fill(); }, { k: 1, box: [320, 480, 440, 440] }); gauge(g, 540, 700, .5 * EBK(seg(lt, .2, .6)) + .001, t, 1, 1); }); };
// 11 TODAY: a wall of dashboards, every one with its arrow lit
SHOTS[11] = (g, lt, u, t) => { g.fillStyle = '#0d0330'; g.fillRect(0, 0, 1080, 1920); K.cam(g, 1.25 - .2 * EIO(u), 540, 900, () => {
    for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) { const i = r * 3 + c, on = seg(lt, i * .05, i * .05 + .2); gauge(g, 200 + c * 340, 320 + r * 330, .42, t + i, on, (i % 2) ? 1 : -1); } }); };
// 12 MYTH: the hose on the pump icon, a pink "no" over it
SHOTS[12] = (g, lt, u, t) => { g.fillStyle = '#0d0330'; g.fillRect(0, 0, 1080, 1920); K.cam(g, 2.3 + .2 * u, 500, 900, () => { gauge(g, 540, 810, 1.15, t, 0, 1);
    const a = seg(lt, .25, .6); if (a > 0) { const k = EBK(a); K.lit(g, c => { c.translate(470, 950); c.scale(k, k); c.strokeStyle = P.pink; c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.arc(0, 0, 80, 0, 7); c.stroke(); c.beginPath(); c.moveTo(-56, -56); c.lineTo(56, 56); c.stroke(); }, { k: .6, glow: P.pink, gb: 30, box: [325, 805, 290, 290], alpha: CL(a * 3) }); } }); };
SHOTS[13] = SHOTS[0];
const ORDER = [0, 1, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13];

function SCENE(g, t) { let k = 0; for (let i = 0; i < T0.length; i++) if (t >= T0[i]) k = i;
  const lt = t - T0[k], d = (k + 1 < T0.length ? T0[k + 1] : DUR) - T0[k]; SHOTS[ORDER[k]](g, lt, CL(lt / d), t); K.post(g, t); }
