// car01: If your car ever falls into water...
// Facts and sources (Dr. Gordon Giesbrecht, University of Manitoba, 150+ car submersion tests):
//  - about 60 s to get out; doors can't be opened soon after impact (water pressure), side windows also fail after ~60 s:
//    https://www.pressreader.com/canada/montreal-gazette/20220513/281728388114075 ; https://www.cbsnews.com/philadelphia/news/underwater-escape-getting-out-of-a-car-alive
//  - SWOC: seatbelts off, windows open, out immediately, children first (oldest first); don't use the phone first:
//    https://www.npr.org/2024/03/26/1241003930/car-submerged-underwater-escape ; https://news.umanitoba.ca/?p=81660
//  - electric windows normally work for 30-60 s: https://www.jems.com/patient-care/a-tried-and-true-approach-to-escaping-from-sinking-vehicles-and-the-guy-behind-the-testing/
//  - waiting for the car to fill so the door opens is dangerous advice (AAA): https://cluballiance.aaa.com/the-extra-mile/advice/car/how-to-escape-a-sinking-vehicle
const CUTS = [0, 7, 11, 21, 26, 32, 37, 39, 48, 53, 57, 66, 74];
const T0 = CUTS.map((i, k) => k ? S[i] - 0.1 : 0);
const { P, EX, mixEx, EIO, E3, EBK, CL, seg, LERP } = K;
const CAR = '#b79bff', CARD = '#5a34b8';

// water: surface line at y (screen px), gentle waves; everything below is tinted teal-deep
function water(g, y, t, a = 1) { g.save(); g.globalAlpha *= a; const wv = x => y + Math.sin(x * .012 + t * 2.2) * 10 + Math.sin(x * .03 - t * 3) * 4;
  const wg = g.createLinearGradient(0, y - 20, 0, 1920); wg.addColorStop(0, 'rgba(47,230,210,.38)'); wg.addColorStop(.18, 'rgba(18,110,160,.5)'); wg.addColorStop(.6, 'rgba(10,40,110,.8)'); wg.addColorStop(1, 'rgba(7,3,40,.94)');
  g.fillStyle = wg; g.beginPath(); g.moveTo(-50, 1980); for (let x = -50; x <= 1130; x += 20) g.lineTo(x, wv(x)); g.lineTo(1130, 1980); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(220,255,250,.85)'; g.lineWidth = 6; K.glow(g, P.teal, 18); g.beginPath(); for (let x = -50; x <= 1130; x += 20) x === -50 ? g.moveTo(x, wv(x)) : g.lineTo(x, wv(x)); g.stroke();
  g.restore(); }
// cute rounded car, side view. (x,y) = centre of the body, s scale, rot radians. win(c) draws what is seen through the side window.
function car(g, x, y, s, rot, t, win) { const T = c => { c.translate(x, y); c.rotate(rot); c.scale(s, s); }, box = [x - 520 * s, y - 520 * s, 1040 * s, 1040 * s];
  K.lit(g, c => { c.save(); T(c); c.fillStyle = '#1b0c44'; [[-200, 110], [200, 110]].forEach(([a, b]) => { c.beginPath(); c.arc(a, b, 78, 0, 7); c.fill(); }); c.restore(); }, { k: s, box, dk: 'rgba(0,0,0,.6)' });
  K.lit(g, c => { c.save(); T(c); c.fillStyle = '#cfc4f5'; [[-200, 110], [200, 110]].forEach(([a, b]) => { c.beginPath(); c.arc(a, b, 34, 0, 7); c.fill(); }); c.restore(); }, { k: .5 * s, box, shadow: false });
  K.lit(g, c => { c.save(); T(c); const bg = c.createLinearGradient(0, -200, 0, 140); bg.addColorStop(0, '#e6dcff'); bg.addColorStop(.5, CAR); bg.addColorStop(1, CARD); c.fillStyle = bg;
      c.beginPath(); c.moveTo(-380, 90); c.lineTo(-380, -20); c.quadraticCurveTo(-370, -70, -300, -80); c.lineTo(-180, -90); c.quadraticCurveTo(-120, -210, 0, -215); c.lineTo(110, -215); c.quadraticCurveTo(200, -210, 250, -90);
      c.lineTo(340, -70); c.quadraticCurveTo(390, -55, 390, 0); c.lineTo(390, 90); c.quadraticCurveTo(390, 120, 360, 120); c.lineTo(-350, 120); c.quadraticCurveTo(-380, 120, -380, 90); c.closePath(); c.fill(); c.restore(); },
    { k: 1.4 * s, box, dk: 'rgba(40,10,110,.7)', rim: 'rgba(47,230,210,.8)' });
  // side windows (dark glass) + what's inside
  g.save(); T(g); const wp = new Path2D(); wp.moveTo(-150, -95); wp.quadraticCurveTo(-100, -190, 0, -192); wp.lineTo(40, -192); wp.lineTo(40, -95); wp.closePath();
  const wp2 = new Path2D(); wp2.moveTo(70, -95); wp2.lineTo(70, -192); wp2.lineTo(105, -192); wp2.quadraticCurveTo(185, -185, 220, -95); wp2.closePath();
  g.fillStyle = '#170a40'; g.fill(wp); g.fill(wp2); g.save(); g.clip(wp); if (win) win(g); g.restore();
  g.fillStyle = 'rgba(255,255,255,.18)'; g.beginPath(); g.moveTo(-60, -192); g.lineTo(-20, -192); g.lineTo(-90, -95); g.lineTo(-130, -95); g.fill();
  g.strokeStyle = 'rgba(40,10,110,.6)'; g.lineWidth = 5; g.beginPath(); g.moveTo(55, -200); g.lineTo(55, 100); g.stroke(); g.beginPath(); g.moveTo(-120, 0); g.lineTo(-80, 0); g.stroke();
  // headlight
  K.glow(g, P.lime, 30); g.fillStyle = '#f4ffd0'; g.beginPath(); g.ellipse(372, -20, 16, 26, 0, 0, 7); g.fill(); g.restore(); }
function drops(g, x, y, t, n, spread, seed) { const R = K.R0(seed); for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (R() - .5) * spread, v = 300 + R() * 500, q = (t * (0.8 + R() * .6) + R() * .3) % 1;
    K.sphere(g, x + Math.cos(a) * v * q, y + Math.sin(a) * v * q + 600 * q * q, 8 + R() * 16, '#dffcff', '#2fa8c9', 1 - q); } }
// 60 s countdown HUD, real seconds from frame 0
function hud(g, t) { const left = Math.max(0, 60 - t), p = left / 60, x = 540, y = 230, r = 86, col = left < 40 ? P.pink : P.lime;
  g.save(); g.fillStyle = 'rgba(7,3,26,.55)'; g.beginPath(); g.arc(x, y, r + 30, 0, 7); g.fill(); g.restore();
  g.save(); g.lineCap = 'round'; g.strokeStyle = 'rgba(255,255,255,.12)'; g.lineWidth = 16; g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); K.glow(g, col, 30); g.strokeStyle = col; g.beginPath(); g.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * p); g.stroke(); g.restore();
  g.save(); g.font = '800 84px Bri'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff8ff'; g.fillText(String(Math.ceil(left)), x, y + 4); g.restore(); }
// a word that lives in the scene (caption variant B): lit, extruded, pops in
function sceneWord(g, txt, x, y, size, col, a, rot = 0) { if (a <= 0) return; const k = EBK(a), box = [x - size * 4, y - size * 1.2, size * 8, size * 2.4];
  K.lit(g, c => { c.translate(x, y); c.rotate(rot); c.scale(k, k); c.font = `800 ${size}px Bri`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(txt, 0, 0); }, { k: size / 120, box, glow: col, gb: 40, alpha: CL(a * 3) }); }


// pink "no" mark (circle + slash), lit, pops in
function noMark(g, x, y, r, a) { if (a <= 0) return; const k = EBK(a);
  K.lit(g, c => { c.translate(x, y); c.scale(k, k); c.strokeStyle = P.pink; c.lineWidth = r * .2; c.lineCap = 'round'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); c.beginPath(); c.moveTo(-r * .7, -r * .7); c.lineTo(r * .7, r * .7); c.stroke(); }, { k: r / 160, glow: P.pink, gb: 40, box: [x - r * 1.6, y - r * 1.6, r * 3.2, r * 3.2], alpha: CL(a * 3) }); }
// lime arrow (water pressure), pointing in direction ang
function arrow(g, x, y, ang, len, col, a = 1) { K.lit(g, c => { c.translate(x, y); c.rotate(ang); c.fillStyle = col; c.beginPath(); c.moveTo(0, -18); c.lineTo(len - 50, -18); c.lineTo(len - 50, -44); c.lineTo(len, 0); c.lineTo(len - 50, 44); c.lineTo(len - 50, 18); c.lineTo(0, 18); c.closePath(); c.fill(); }, { k: .5, glow: col, gb: 24, box: [x - len - 60, y - len - 60, 2 * len + 120, 2 * len + 120], alpha: a }); }
const face = (ex, t, rot = -.2) => c => { c.save(); c.translate(-50, -105); K.head(c, { x: 0, y: 0, r: 70, rot, ex, t }); c.restore(); };

const SHOTS = [
  // 0 HOOK, wide: the car noses into the water, splash, the driver's face in the window
  (g, lt, u, t) => { K.bg(g, t, 7); K.cam(g, 1.02 + .08 * u, 540, 900, () => { const sink = EIO(seg(lt, 0, 2.4));
      car(g, 520, 760 + 160 * sink, 1.05, .32 + .12 * sink, t, c => { c.save(); c.translate(-50, -105); K.head(c, { x: 0, y: 0, r: 70, rot: -.2, ex: mixEx(EX.neutral, EX.shock, seg(lt, .1, .5)), t }); c.restore(); });
      water(g, 1000, t); drops(g, 760, 980, t, 26, 1.8, 3); }); },
];
// 1 CLOSE outside: the door, half under water; your hand pulls the handle, nothing happens
SHOTS[1] = (g, lt, u, t) => { K.bg(g, t, 9); K.cam(g, 1.25 + .1 * u, 520, 900, () => {
    car(g, 560, 860, 1.9, .18, t, face(EX.scared, t, -.1)); water(g, 1060, t);
    noMark(g, 560, 700, 150, seg(lt, .25, .55)); }); };
// 2 CROSS-SECTION: water pushes on the door from outside, you push from inside, it doesn't move
SHOTS[2] = (g, lt, u, t) => { K.bg(g, t, 11); K.cam(g, 1.02 + .06 * u, 540, 860, () => {
    g.save(); g.beginPath(); g.rect(600, 0, 600, 1920); g.clip(); water(g, 380, t); g.restore();
    K.lit(g, c => { const dg = c.createLinearGradient(520, 0, 640, 0); dg.addColorStop(0, '#e6dcff'); dg.addColorStop(1, CARD); c.fillStyle = dg; c.beginPath(); c.roundRect(540, 300, 90, 1100, 30); c.fill(); }, { k: 1.2, rim: 'rgba(47,230,210,.8)' });
    for (let i = 0; i < 6; i++) { const y = 470 + i * 150, push = Math.sin(t * 6 + i) * 10; arrow(g, 1080 + push, y, Math.PI, 300 + (i % 2) * 60, P.lime, .95); }
    K.person(g, { x: 330 + Math.sin(t * 30) * 4, y: 900, rot: .32, sc: .95, wob: -.6, ex: mixEx(EX.scared, EX.hold, seg(u, .2, .6)), t }); }); };
// 3 CLOSE: your hand with the phone, a call screen, NO
SHOTS[3] = (g, lt, u, t) => { K.bg(g, t, 13); K.cam(g, 1.05 + .08 * u, 540, 820, () => { const dip = EIO(seg(u, .55, 1));
    K.lit(g, c => { c.strokeStyle = P.skin; c.lineCap = 'round'; c.lineWidth = 120; c.beginPath(); c.moveTo(-100, 1500); c.quadraticCurveTo(250, 1250, 420, 1040 + 200 * dip); c.stroke(); }, { k: 1.2, dk: 'rgba(190,40,120,.6)', rim: 'rgba(47,230,210,.8)' });
    K.lit(g, c => { c.translate(540, 820 + 220 * dip); c.rotate(-.12 + .3 * dip); c.fillStyle = '#14072e'; c.beginPath(); c.roundRect(-190, -360, 380, 720, 60); c.fill(); }, { k: 1.2, rim: 'rgba(183,155,255,.9)', box: [200, 300, 700, 1300] });
    g.save(); g.translate(540, 820 + 220 * dip); g.rotate(-.12 + .3 * dip); const sg = g.createLinearGradient(0, -330, 0, 330); sg.addColorStop(0, '#4c1796'); sg.addColorStop(1, '#230a5e'); g.fillStyle = sg; g.beginPath(); g.roundRect(-165, -330, 330, 660, 44); g.fill();
    g.fillStyle = '#fff8ff'; g.font = '800 64px Bri'; g.textAlign = 'center'; g.fillText('911', 0, -170); K.sphere(g, 0, 170, 64, P.lime, '#5d9a00'); g.restore();
    noMark(g, 540, 820, 230, seg(lt, .2, .5)); water(g, 1500 - 300 * dip, t); }); };
// 4 WIDE: help is far away (ambulance on the far shore), you are in the water
SHOTS[4] = (g, lt, u, t) => { K.bg(g, t, 17); K.cam(g, 1 + .05 * u, 540, 900, () => {
    K.lit(g, c => { c.fillStyle = '#3b1d86'; c.beginPath(); c.moveTo(-50, 700); c.quadraticCurveTo(300, 560, 700, 640); c.quadraticCurveTo(900, 680, 1130, 620); c.lineTo(1130, 900); c.lineTo(-50, 900); c.closePath(); c.fill(); }, { k: 1, shadow: false, rim: 'rgba(183,155,255,.6)' });
    const ax = 230 + 60 * u; K.lit(g, c => { c.fillStyle = '#fff8ff'; c.beginPath(); c.roundRect(ax - 50, 600, 100, 50, 10); c.fill(); c.fillStyle = P.pink; c.fillRect(ax - 8, 610, 16, 30); c.fillRect(ax - 20, 618, 40, 14); }, { k: .4, box: [ax - 80, 560, 160, 120] });
    K.sphere(g, ax - 20, 594, 9, (Math.floor(t * 6) % 2) ? '#ff4f6a' : '#4fa3ff', '#222', 1);
    g.save(); g.setLineDash([4, 22]); g.lineCap = 'round'; g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 8; g.beginPath(); g.moveTo(ax + 60, 640); g.quadraticCurveTo(600, 760, 760, 1000); g.stroke(); g.restore();
    water(g, 880, t); car(g, 760, 1080, .55, .35, t, face(EX.scared, t)); }); };
// 5 MEDIUM: the nose dives, water climbs the windows, the clock is the hero
SHOTS[5] = (g, lt, u, t) => { K.bg(g, t, 19); K.cam(g, 1.1 + .1 * u, 540, 900, () => { const d = EIO(u);
    car(g, 520, 820 + 120 * d, 1.25, .38 + .1 * d, t, face(mixEx(EX.scared, EX.gasp, d), t)); water(g, 930, t); drops(g, 860, 930, t, 12, 1.2, 9); }); };
// 6 MEDIUM-CLOSE: you in the seat, the belt across your chest; you press the red button and the belt flies off
SHOTS[6] = (g, lt, u, t) => { K.bg(g, t, 21); K.cam(g, 1.04 + .08 * u, 540, 820, () => { const off = EIO(seg(u, .3, .75));
    K.lit(g, c => { const sg = c.createLinearGradient(0, 300, 0, 1500); sg.addColorStop(0, '#6a3fd6'); sg.addColorStop(1, '#2c1270'); c.fillStyle = sg; c.beginPath(); c.roundRect(240, 300, 600, 1300, [200, 200, 40, 40]); c.fill(); c.fillStyle = '#4c2aa8'; c.beginPath(); c.roundRect(390, 160, 300, 170, 70); c.fill(); }, { k: 1.4, rim: 'rgba(183,155,255,.6)' });
    K.bust(g, { x: 540, y: 620, r: 210, rot: 0, ex: mixEx(EX.scared, EX.gasp, off), t, arms: 0 });
    K.lit(g, c => { c.strokeStyle = '#3a3d44'; c.lineWidth = 70; c.lineCap = 'butt'; const k = off; c.beginPath(); c.moveTo(380 - 200 * k, 760 - 500 * k); c.lineTo(720 + 300 * k, 1060 - 200 * k); c.stroke(); }, { k: 1, rim: 'rgba(47,230,210,.6)' });
    K.lit(g, c => { c.fillStyle = '#cfc4f5'; c.beginPath(); c.roundRect(700, 1030, 190, 110, 34); c.fill(); c.fillStyle = P.pink; c.beginPath(); c.roundRect(745, 1058, 100, 56, 20); c.fill(); }, { k: .8, glow: off > .05 ? P.pink : null, gb: 30 });
    K.lit(g, c => { c.strokeStyle = P.skin; c.lineCap = 'round'; c.lineWidth = 64; c.beginPath(); c.moveTo(470, 900); c.quadraticCurveTo(640, 1010, 790 + 6 * Math.sin(t * 20) * (1 - off), 1080); c.stroke(); }, { k: 1, dk: 'rgba(190,40,120,.6)', rim: 'rgba(47,230,210,.8)' }); }); };
// 7 CLOSE, driver's view of the driver's door: the whole frame is the cabin (roof liner, A-pillar, dashboard, seat), the glass slides down, water right under it
SHOTS[7] = (g, lt, u, t) => { g.fillStyle = '#1a0a4a'; g.fillRect(0, 0, 1080, 1920);
  K.cam(g, 1.03 + .06 * u, 560, 800, () => { const op = EIO(seg(u, .12, .8));
    g.save(); g.transform(1, -.05, 0, 1, 0, 40);   // slight 3/4 perspective: the door runs away from us
    const WX = 60, WY = 360, WW = 900, WH = 520; const winPath = c => { c.beginPath(); c.moveTo(WX, WY + WH); c.lineTo(WX, WY + 170); c.quadraticCurveTo(WX + 20, WY, WX + 230, WY); c.lineTo(WX + WW, WY); c.lineTo(WX + WW, WY + WH); c.closePath(); };
    // outside: sky, mirror, water just under the window line
    g.save(); winPath(g); g.clip(); K.bg(g, t, 13); water(g, WY + WH - 110 - 50 * u, t);
    K.lit(g, c => { c.fillStyle = '#9a82f0'; c.beginPath(); c.roundRect(700, 600, 240, 160, 50); c.fill(); }, { k: .8 }); g.fillStyle = '#3b1d86'; g.beginPath(); g.roundRect(726, 624, 188, 112, 36); g.fill();
    const gy = WY + WH * op; g.fillStyle = 'rgba(170,150,255,.32)'; g.fillRect(WX, gy, WW, WH); g.fillStyle = 'rgba(255,255,255,.28)'; g.beginPath(); g.moveTo(WX + 260, gy); g.lineTo(WX + 340, gy); g.lineTo(WX + 260, gy + WH); g.lineTo(WX + 180, gy + WH); g.fill();
    g.save(); K.glow(g, P.lime, 30); g.fillStyle = P.lime; const ax = WX + WW / 2, ay = gy + 110 + Math.sin(t * 8) * 8; g.beginPath(); g.moveTo(ax - 70, ay); g.lineTo(ax + 70, ay); g.lineTo(ax + 70, ay + 70); g.lineTo(ax + 130, ay + 70); g.lineTo(ax, ay + 190); g.lineTo(ax - 130, ay + 70); g.lineTo(ax - 70, ay + 70); g.closePath(); g.globalAlpha = 1 - seg(op, .6, .9); g.fill(); g.restore();
    g.restore();
    // the door itself: one panel that wraps around the window and runs off every edge
    K.lit(g, c => { const dg = c.createLinearGradient(0, 300, 0, 1980); dg.addColorStop(0, '#a48ef2'); dg.addColorStop(.35, '#7a5fd8'); dg.addColorStop(1, '#2c1270'); c.fillStyle = dg;
        c.fillRect(-200, 300, 1500, 1900); c.globalCompositeOperation = 'destination-out'; winPath(c); c.fill(); c.globalCompositeOperation = 'source-over'; }, { k: 1.5, dk: 'rgba(30,5,90,.7)', rim: 'rgba(47,230,210,.5)', box: [-200, 200, 1500, 2000] });
    K.lit(g, c => { c.strokeStyle = '#2c1270'; c.lineWidth = 12; winPath(c); c.stroke(); }, { k: .4, shadow: false, box: [-200, 200, 1500, 1000] });
    // armrest with the window switches, inner handle, speaker grille
    K.lit(g, c => { const ag = c.createLinearGradient(0, 980, 0, 1080); ag.addColorStop(0, '#d9cffa'); ag.addColorStop(1, '#7a5fd8'); c.fillStyle = ag; c.beginPath(); c.roundRect(-100, 985, 1000, 100, 50); c.fill(); }, { k: 1, dk: 'rgba(30,5,90,.6)', rim: 'rgba(47,230,210,.6)', box: [-200, 900, 1300, 300] });
    [[150, 0], [310, 1]].forEach(([x, on]) => { K.lit(g, c => { c.fillStyle = '#2a1466'; c.beginPath(); c.roundRect(x, 1000, 130, 66, 26); c.fill(); }, { k: .5, shadow: false });
      K.lit(g, c => { c.fillStyle = on ? P.lime : '#6f5fc0'; c.beginPath(); c.roundRect(x + 18, 1012, 94, 42, 18); c.fill(); }, on ? { k: .4, glow: P.lime, gb: 26 } : { k: .4, shadow: false }); });
    K.lit(g, c => { c.fillStyle = '#5a34b8'; c.beginPath(); c.roundRect(620, 1380, 300, 110, 55); c.fill(); c.fillStyle = '#d9cffa'; c.beginPath(); c.roundRect(655, 1410, 170, 44, 22); c.fill(); }, { k: .7 });
    g.save(); g.fillStyle = '#24105e'; g.beginPath(); g.arc(300, 1690, 150, 0, 7); g.fill(); g.fillStyle = 'rgba(183,155,255,.35)'; for (let yy = -120; yy <= 120; yy += 24) for (let xx = -120; xx <= 120; xx += 24) if (xx * xx + yy * yy < 130 * 130) { g.beginPath(); g.arc(300 + xx, 1690 + yy, 5, 0, 7); g.fill(); } g.restore();
    g.restore();
    // cabin around the door: roof liner with a grab handle, A-pillar + dashboard corner on the right, seat bolster bottom-left
    K.lit(g, c => { const rg = c.createLinearGradient(0, 0, 0, 380); rg.addColorStop(0, '#120638'); rg.addColorStop(1, '#3b2390'); c.fillStyle = rg; c.beginPath(); c.moveTo(-50, -50); c.lineTo(1130, -50); c.lineTo(1130, 250); c.quadraticCurveTo(540, 380, -50, 300); c.closePath(); c.fill(); }, { k: 1.2, rim: 'rgba(183,155,255,.6)', box: [-100, -100, 1300, 520] });
    K.lit(g, c => { c.strokeStyle = '#b79bff'; c.lineWidth = 26; c.lineCap = 'round'; c.beginPath(); c.moveTo(260, 300); c.quadraticCurveTo(330, 360, 400, 305); c.stroke(); }, { k: .6, box: [200, 240, 260, 160] });
    K.lit(g, c => { const pg = c.createLinearGradient(900, 0, 1100, 0); pg.addColorStop(0, '#5a34b8'); pg.addColorStop(1, '#2a1466'); c.fillStyle = pg; c.beginPath(); c.moveTo(1130, 180); c.lineTo(980, 330); c.lineTo(1010, 900); c.lineTo(1130, 1000); c.closePath(); c.fill(); }, { k: 1, rim: 'rgba(47,230,210,.6)', box: [900, 100, 300, 1000] });
    K.lit(g, c => { const dg = c.createLinearGradient(0, 1100, 0, 1500); dg.addColorStop(0, '#4c2aa8'); dg.addColorStop(1, '#1a0a4a'); c.fillStyle = dg; c.beginPath(); c.moveTo(1130, 1080); c.quadraticCurveTo(960, 1100, 930, 1250); c.lineTo(930, 1980); c.lineTo(1130, 1980); c.closePath(); c.fill();
        c.fillStyle = '#14072e'; c.beginPath(); c.roundRect(965, 1170, 140, 80, 24); c.fill(); }, { k: 1.1, rim: 'rgba(183,155,255,.6)', box: [880, 1000, 300, 1000] });
    K.lit(g, c => { const sg = c.createLinearGradient(-60, 0, 260, 0); sg.addColorStop(0, '#120638'); sg.addColorStop(1, '#4c2aa8'); c.fillStyle = sg; c.beginPath(); c.moveTo(-60, 1300); c.quadraticCurveTo(200, 1320, 190, 1600); c.lineTo(170, 1980); c.lineTo(-60, 1980); c.closePath(); c.fill(); }, { k: 1.2, rim: 'rgba(183,155,255,.5)', box: [-100, 1200, 400, 800] });
    // your hand comes in from the left, above the captions, and presses the window switch
    K.lit(g, c => { c.strokeStyle = P.skin; c.lineCap = 'round'; c.lineWidth = 76; c.beginPath(); c.moveTo(-80, 1160); c.quadraticCurveTo(230, 1120, 370, 1020); c.stroke(); c.lineWidth = 40; c.beginPath(); c.moveTo(300, 1080); c.lineTo(385, 1010); c.stroke(); }, { k: 1, dk: 'rgba(190,40,120,.6)', rim: 'rgba(47,230,210,.8)', box: [-150, 900, 650, 400] }); }); };
// 8 MEDIUM: kids out first, the oldest one climbing through the open window
SHOTS[8] = (g, lt, u, t) => { K.bg(g, t, 23); K.cam(g, 1.12 - .05 * u, 540, 860, () => { const out = EIO(seg(u, .05, .8));
    car(g, 540, 1000, 1.35, .08 + Math.sin(t * 1.3) * .02, t, face(EX.scared, t, .1));
    K.person(g, { x: 470 + 40 * out, y: 870 - 300 * out, rot: -.4 + .4 * out, sc: .4, wob: Math.sin(t * 3) * .5, ex: mixEx(EX.scared, EX.relief, out), t });
    water(g, 1010, t); }); };
// 9 WIDE: car half under, you on the roof, the kid already out
SHOTS[9] = (g, lt, u, t) => { K.bg(g, t, 23); K.cam(g, 1.06 - .05 * u, 540, 900, () => {
    car(g, 540, 1080 + 30 * u, 1.05, .05 + Math.sin(t * 1.3) * .02, t);
    K.person(g, { x: 470, y: 690 + Math.sin(t * 1.3) * 8, rot: -.05, sc: .62, wob: Math.sin(t * 2) * .4, ex: mixEx(EX.scared, EX.relief, seg(u, .2, .7)), t });
    K.person(g, { x: 760, y: 770 + Math.sin(t * 1.3 + .5) * 8, rot: .1, sc: .42, wob: Math.sin(t * 2.4) * .5, ex: EX.relief, t });
    water(g, 1000, t); }); };
// 10 UNDER WATER: most people wait inside while the car fills up
SHOTS[10] = (g, lt, u, t) => { K.bg(g, t, 29); K.cam(g, 1.04 + .08 * u, 540, 900, () => {
    water(g, 300, t); car(g, 540, 1000 + 40 * u, 1.3, .12, t, c => { face(mixEx(EX.scared, EX.gasp, u), t, .05)(c); c.fillStyle = 'rgba(47,160,200,.55)'; c.fillRect(-200, -95 - 100 * u, 300, 200); });
    g.save(); g.fillStyle = 'rgba(10,40,110,.35)'; g.fillRect(0, 300, 1080, 1620); g.restore();
    const R = K.R0(13); for (let i = 0; i < 14; i++) { const q = ((lt * .5 + R()) % 1); K.bubble(g, 420 + R() * 260, 820 - q * 520, 8 + R() * 18, '#bff6ff', 1 - q); } }); };
// 11 CLOSE: too late, the switch is pressed but the glass won't move, water presses on it, the light dies
SHOTS[11] = (g, lt, u, t) => { const k7 = SHOTS[7]; g.save(); k7(g, 0.05, 0, t); g.restore();
  g.save(); g.fillStyle = 'rgba(10,40,110,.55)'; g.fillRect(0, 0, 1080, 1920); g.restore();
  for (let i = 0; i < 4; i++) arrow(g, 1100 + Math.sin(t * 6 + i) * 10, 430 + i * 120, Math.PI, 260, P.lime, .9);
  noMark(g, 540, 620, 190, seg(lt, .3, .6));
  const bo = EIO(seg(u, .4, 1)), vg = g.createRadialGradient(540, 800, Math.max(1, 900 - 700 * bo), 540, 800, 1500 - 700 * bo); vg.addColorStop(0, 'rgba(7,3,26,0)'); vg.addColorStop(1, 'rgba(7,3,26,.95)'); g.fillStyle = vg; g.fillRect(0, 0, 1080, 1920); };
SHOTS[12] = SHOTS[0];
function SCENE(g, t) { let k = 0; for (let i = 0; i < T0.length; i++) if (t >= T0[i]) k = i;
  const lt = t - T0[k], d = (k + 1 < T0.length ? T0[k + 1] : DUR) - T0[k]; SHOTS[k](g, lt, CL(lt / d), t); hud(g, t); K.post(g, t); }
