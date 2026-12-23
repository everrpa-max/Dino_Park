// The founder (the player), and the picture at the top of a dialog. Original pixel drawings made by code.
const oval = (cx, cy, rx, ry, f) => { for (let y = Math.floor(-ry); y <= ry; y++) for (let x = Math.floor(-rx); x <= rx; x++) if ((x * x) / (rx * rx) + (y * y) / (ry * ry) <= 1) { const c = typeof f === 'function' ? f(x / rx, y / ry, cx + x, cy + y) : f; if (c) px(cx + x, cy + y, c); } };
const poly = (p, f) => { for (let i = 1; i < p.length - 1; i++) tri(p[0], p[i], p[i + 1], typeof f === 'function' ? f : () => f); };
const dots = (s, c) => s.forEach(p => px(p[0], p[1], c));
function founder(blink) {
  return sprite('founder' + blink, 84, 96, 0, 0, () => {
    const skin = hx('#e2ae86'), dark = hx('#bb8058'), line1 = [84, 52, 38], linen = hx('#f1ead6'), fold = hx('#cfc4a6'), hair = hx('#cfa360'), straw = hx('#e3cf9a');
    // jacket
    poly([[8, 95], [12, 78], [20, 70], [32, 65], [50, 65], [62, 70], [70, 78], [74, 95]], (x, y) => sh(linen, .84 + (x - 8) / 66 * .2 + (rn(x, y) - .5) * .04));
    line([20, 80], [22, 95], fold); line([62, 80], [60, 95], fold); line([8, 95], [12, 78], line1); line([12, 78], [20, 70], line1); line([20, 70], [32, 65], line1); line([50, 65], [62, 70], line1); line([62, 70], [70, 78], line1); line([70, 78], [74, 95], line1);
    // shirt, lapels, buttons
    poly([[33, 64], [41, 95], [49, 64]], [222, 232, 236]); poly([[32, 64], [26, 72], [32, 75], [29, 78], [40, 95], [41, 92], [35, 70]], (x, y) => sh(linen, .97 + (rn(x, y) - .5) * .03)); poly([[50, 64], [56, 72], [50, 75], [53, 78], [42, 95], [41, 92], [47, 70]], (x, y) => sh(linen, 1.05));
    line([32, 75], [29, 78], fold); line([29, 78], [40, 95], fold); line([50, 75], [53, 78], fold); line([53, 78], [42, 95], fold); dots([[41, 76], [41, 82]], [150, 160, 166]);
    // neck and collar
    poly([[35, 56], [35, 66], [41, 72], [47, 66], [47, 56]], (x, y) => sh(skin, y < 63 ? .74 : .88)); poly([[33, 62], [31, 67], [38, 72], [40, 69]], [240, 244, 244]); poly([[49, 62], [51, 67], [44, 72], [42, 69]], [250, 252, 252]);
    // ears, then the face
    [[25, 1], [57, -1]].forEach(([x, s]) => { oval(x, 45, 4, 6, line1); oval(x, 45, 3, 5, (u, v) => sh(skin, s > 0 ? .84 : 1)); oval(x + s * .5, 46, 1.2, 2.6, dark); });
    const face = (ex, f) => { for (let y = 28; y <= 61 + ex; y++) { const t = (y - 28) / 33, w = (t < .5 ? 14.5 : 14.5 - Math.pow((t - .5) * 2, 2.4) * 7.4) + ex; for (let x = -Math.round(w); x <= w; x++) px(41 + x, y, f(x / w, t, 41 + x, y)); } };
    face(1, () => line1); face(0, (u, v, x, y) => sh(skin, .9 + u * .12 + (v > .85 ? -.08 : 0)));
    // hair: sandy, short, ruffled out from under the hat
    for (let x = 27; x <= 55; x++) { const n = rn(x >> 1, 5), d = 33 + Math.round(n * 3.4 + (x < 30 || x > 52 ? 6 : 0) + (x > 30 && x < 40 ? 1.4 : 0)); for (let y = 27; y <= d; y++) px(x, y, sh(hair, .78 + rn(x, y >> 2) * .42 + (y === d ? -.16 : 0))); }
    [[26, 33], [26, 35], [25, 32], [56, 33], [56, 35], [57, 32]].forEach(p => { for (let k = 0; k < 4; k++) px(p[0], p[1] + k, sh(hair, .76 + k * .06)); });
    // brows and eyes
    line([31, 38], [33, 37], [146, 104, 58]); line([33, 37], [37, 38], [146, 104, 58]); line([45, 38], [49, 37], [146, 104, 58]); line([49, 37], [51, 38], [146, 104, 58]);
    [34, 48].forEach(x => { if (blink) { line([x - 3, 43], [x + 3, 43], line1); return; } oval(x, 43, 3.2, 2.7, [250, 248, 242]); line([x - 2, 40], [x + 2, 40], line1); oval(x, 43, 1.6, 2.3, [104, 80, 48]); px(x, 43, [26, 20, 18]); px(x + 1, 42, [255, 255, 255]); });
    // nose, freckles, smile
    dots([[41, 46], [42, 47], [42, 48]], sh(skin, 1.1)); line([39, 50], [43, 50], dark); dots([[33, 49], [36, 50], [34, 51], [46, 50], [49, 49], [48, 51]], sh(skin, .82));
    for (let x = -6; x <= 6; x++) { const top = 52 + (Math.abs(x) < 4 ? 1 : 0), low = 56 - Math.round(x * x / 14); for (let y = top; y <= low; y++) px(41 + x, y, y === low ? [150, 74, 62] : [251, 249, 243]); px(41 + x, top - 1, [134, 70, 56]); } dots([[34, 51], [48, 51], [33, 50], [49, 50]], dark); line([39, 59], [43, 59], sh(skin, .86));
    // straw hat
    oval(41, 27, 28, 5.4, line1); oval(41, 26, 27, 4.6, (u, v, x, y) => sh(straw, .82 + u * .12 + (v < 0 ? .1 : -.08) + ((x + y) % 3 ? 0 : -.06)));
    poly([[26, 25], [28, 9], [33, 5], [49, 5], [54, 9], [56, 25]], line1); poly([[27, 24], [29, 10], [34, 6], [48, 6], [53, 10], [55, 24]], (x, y) => sh(straw, .84 + (x - 27) / 28 * .24 + ((x + y) % 3 ? 0 : -.06) - (y < 9 && x > 36 && x < 46 ? .14 : 0))); for (let y = 19; y < 24; y++) for (let x = 27; x <= 55; x++) px(x, y, sh(hx('#4a3826'), .9 + (x - 27) / 28 * .4));
    // cane topped with amber, and the hand on it
    for (let y = 66; y < 96; y++) { px(75, y, [120, 84, 50]); px(76, y, [92, 62, 38]); px(74, y, line1); px(77, y, line1); } oval(75.5, 60, 6, 7, [106, 62, 18]); oval(75.5, 60, 5, 6, (u, v) => sh([238, 160, 40], .92 + u * .1 - v * .24)); dots([[73, 56], [74, 56], [73, 57]], [255, 232, 170]); dots([[75, 60], [76, 61], [75, 61], [74, 60], [77, 60], [74, 62], [77, 62], [75, 59]], [66, 36, 14]);
    oval(74, 75, 6.5, 5.5, line1); oval(74, 75, 5.5, 4.5, (u, v) => sh(skin, .96 - v * .1)); [72, 75, 78].forEach(x => line([x - 3, 73], [x - 3, 76], dark)); poly([[60, 77], [69, 72], [71, 80], [63, 88]], sh(linen, .95)); line([69, 72], [71, 80], [232, 238, 238]);
  });
}
// The letter's picture: two kids on a bedroom floor at night, inventing a dinosaur park on paper.
const SLEEP_FY = 86, SLEEP_STARS = [[18, 12], [24, 18], [29, 11], [38, 20], [20, 31], [44, 33], [37, 13], [48, 28], [27, 36]];
function sleepover(w, h) {
  const fl = 60, ink = [44, 32, 36], fy = SLEEP_FY, seg = (a, b, r, c) => { const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) * 2) || 1; for (let i = 0; i <= n; i++) oval(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n, r, r, c); };
  // wall and carpet, lit by a lamp on the right
  for (let x = 0; x < w; x++) for (let y = 0; y < h; y++) { const n = rn(x >> 1, y >> 1), glow = Math.max(0, 1 - Math.hypot(x - 180, y - 12) / 160); px(x, y, y < fl ? sh([96, 84, 112], .6 + glow * .6 + n * .04) : sh([150, 100, 72], .56 + glow * .5 + n * .14 + ((x + y * 2) % 5 ? 0 : -.05))); }
  for (let x = 0; x < w; x++) { px(x, fl, [70, 50, 44]); px(x, fl - 1, [116, 94, 80]); px(x, fl - 2, [116, 94, 80]); }
  // the window, a crescent moon (the stars twinkle, drawn live)
  for (let x = 14; x <= 52; x++) for (let y = 8; y <= 40; y++) px(x, y, x === 14 || x === 52 || y === 8 || y === 40 || x === 33 || y === 24 ? [190, 174, 146] : sh([26, 34, 72], .8 + (y - 8) / 32 * .5));
  oval(46, 15, 3, 3, [236, 232, 200]); oval(47.4, 14, 2.4, 2.6, sh([26, 34, 72], .92));
  // a poster of a long-necked dinosaur
  const dg = [66, 108, 70]; for (let x = 96; x <= 128; x++) for (let y = 10; y <= 36; y++) px(x, y, x === 96 || x === 128 || y === 10 || y === 36 ? [230, 222, 198] : sh([212, 186, 112], .95 + rn(x, y) * .06));
  oval(111, 27, 7, 4, dg); seg([116, 25], [122, 16], 1.2, dg); oval(123.5, 15, 2.2, 1.5, dg); seg([105, 27], [99, 31], .8, dg); [107, 110, 113, 116].forEach(x => line([x, 29], [x, 33], dg));
  // the lamp on a box of games
  for (let x = 168; x <= 196; x++) for (let y = 40; y <= fl + 4; y++) px(x, y, x === 168 || x === 196 || y === 40 ? [90, 60, 44] : sh([128, 88, 60], .86 + rn(x, y) * .1)); line([182, 14], [182, 40], [80, 70, 60]); oval(182, 40, 4, 1.2, [80, 70, 60]); poly([[176, 3], [188, 3], [192, 14], [172, 14]], [250, 226, 150]);
  // sleeping bags, heads toward each other
  const bag = (x0, x1, c) => { for (let x = x0; x <= x1; x++) for (let y = 77; y <= 95; y++) { const e = Math.min(x - x0, x1 - x); if (e < 4 && Math.hypot(4 - e, y < 86 ? 81 - y : y - 91) > 4.5 && (y < 81 || y > 91)) continue; px(x, y, sh(c, .78 + (y < 80 ? .14 : 0) + rn(x >> 2, y) * .08 - (y > 92 ? .12 : 0))); } line([x0 + 3, 92], [x1 - 3, 92], sh(c, .55)); };
  bag(8, 94, [64, 104, 150]); bag(106, 192, [60, 118, 84]);
  // papers, notebooks, calculators and the 15 minute timer
  const flat = (q, c) => poly(q, c), page = [246, 242, 228];
  [[[34, 97], [44, 96], [45, 100], [35, 101]], [[150, 98], [159, 97], [161, 101], [151, 102]], [[60, 99], [66, 98], [67, 101], [61, 102]]].forEach(q => flat(q, sh(page, .92)));
  oval(140, 99, 1.6, 1.3, page); oval(56, 96, 1.5, 1.2, page);
  oval(100, 73, 5.5, 5.5, ink); oval(100, 73, 4.5, 4.5, [244, 240, 230]); for (let x = 96; x <= 104; x++) px(x, 68, [200, 60, 50]); oval(100, 79, 5, 1.2, ink); px(100, 73, ink);
  const kid = (hx0, d, C, elbow, hand, calc) => { const P = ([l, y]) => [hx0 + d * l, fy + y], Q = L => L.map(P);
    flat(Q([[1, -4], [19, -4], [22, 4], [4, 4]]), ink); flat(Q([[2, -3], [18, -3], [21, 3], [5, 3]]), page); line(P([11, -3]), P([12, 3]), [200, 196, 186]); [-1, 1].forEach(y => line(P([4, y]), P([19, y]), [120, 146, 196])); dots([P([5, -2]), P([6, -2]), P([8, -2]), P([14, 0]), P([15, 0]), P([17, 0]), P([6, 2]), P([7, 2]), P([15, 2])], [60, 60, 90]);
    flat(Q(calc), [62, 66, 76]); const s = calc[0]; line(P([s[0] + 1, s[1] + 1]), P([s[0] + 6, s[1] + 1]), [150, 190, 140]); for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) px(...P([s[0] + 2 + i * 2, s[1] + 3 + j]), [214, 216, 222]);
    const parts = [[[-56, -3], [-30, -4], 3, C.legs], [[-46, -4], [-40, -19], 2.6, C.legs], [[-30, -5], [-9, -10], 5, C.shirt], [[-9, -10], elbow, 2.4, C.shirt], [elbow, hand, 2, C.skin]];
    parts.forEach(p => seg(P(p[0]), P(p[1]), p[2] + 1, ink)); oval(...P([-1, -16]), 7.5, 7.5, ink); oval(...P([-40, -21]), 3.2, 2.6, ink);
    parts.forEach(p => seg(P(p[0]), P(p[1]), p[2], (x, y, X, Y) => sh(p[3], .9 + rn(X, Y >> 1) * .14)));
    oval(...P([-40, -21]), 2.2, 1.6, [236, 236, 228]);
    oval(...P([-1, -16]), 6.5, 6.5, (u, v) => v < -.3 || u * d < -.3 ? sh(C.hair, .86 + rn(u * 9, v * 9) * .2) : C.skin);
    px(...P([2, -16]), ink); px(...P([3, -12]), [150, 80, 70]); px(...P([5, -14]), sh(C.skin, .86)); oval(...P(hand), 2.2, 2.2, C.skin);
  };
  kid(78, 1, { shirt: [72, 120, 172], legs: [58, 68, 100], hair: [96, 62, 36], skin: [226, 176, 138] }, [-4, -1], [11, 0], [[18, 5], [26, 5], [27, 10], [19, 10]]);
  kid(122, -1, { shirt: [188, 72, 60], legs: [78, 80, 92], hair: [42, 34, 30], skin: [204, 152, 114] }, [-2, 1], [10, 8], [[6, 5], [14, 5], [15, 10], [7, 10]]);
}
function sleepLive(g, t) { // stars, a pencil going, a calculator answering, the timer running down
  const dot = (x, y, c) => { g.fillStyle = c; g.fillRect(x, y, 1, 1); }, still = typeof calm !== 'undefined' && calm, fy = SLEEP_FY;
  SLEEP_STARS.forEach(([x, y], i) => dot(x, y, still || Math.sin(t * 2.1 + i * 1.7) > -.4 ? '#f4f0d8' : '#59618f'));
  const o = still ? 0 : Math.round(Math.sin(t * 11)); for (let i = 0; i < 6; i++) dot(89 + o + Math.round(i * .7), fy - 1 - i, i ? '#e8c050' : '#3a2c24');
  for (let i = 0; i < 5; i++) dot(110 + i, fy + 6, (Math.floor(t * 3) * 7 + i * 3) % 5 > 1 ? '#2c4a2c' : '#96be8c');
  if (!still && (t * 3) % 1 < .5) dot(111, fy + 8, '#cc9872');
  const a = -t * .5 - Math.PI / 2; for (let r = 1; r <= 3; r++) dot(Math.round(100 + Math.cos(a) * r), Math.round(73 + Math.sin(a) * r), '#c83c32');
}
// From the letter to the park: into the boy's notebook, where his pencil draws the founder, and the drawing comes to life.
const SKETCH_END = 5.8;
function sketchTo(c, g, dt) {
  const w = c.width, h = c.height, k = c.sk || (c.sk = sketchPrep(w, h)), t = k.t = (performance.now() - k.t0) / 1000, /* real time: the game clock is capped per frame and runs slow on a busy phone */ ease = x => x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x);
  if (k.skip) k.t = Math.max(k.t, SKETCH_END); if (k.t >= SKETCH_END) { k.done = 1; return g.drawImage(k.day, 0, 0); }
  // 1. lean in on the notebook under the boy's pencil
  if (t < 1.7) { const z = 1 + 7 * ease(t / 1.4), cx = 93, cy = 85, sw = w / z, shh = h / z; g.globalAlpha = 1; g.drawImage(c.back, clamp(cx - sw / 2, 0, w - sw), clamp(cy - shh / 2, 0, h - shh), sw, shh, 0, 0, w, h); g.globalAlpha = ease((t - 1.1) / .6); g.drawImage(k.paper, 0, 0); g.globalAlpha = 1; return; }
  // 2. the pencil works outward from the face
  const p = ease((t - 1.7) / 2.8), I = k.out, a = I.data, P = k.paperD.data, S = k.sketchD.data; for (let i = 0, n = w * h; i < n; i++) { const s = k.rev[i] < p ? S : P; a[i * 4] = s[i * 4]; a[i * 4 + 1] = s[i * 4 + 1]; a[i * 4 + 2] = s[i * 4 + 2]; a[i * 4 + 3] = 255; } k.work.getContext('2d').putImageData(I, 0, 0); g.drawImage(k.work, 0, 0);
  // 3. then the colour comes in, and it is the park
  const col = ease((t - 4.5) / 1.1); if (col > 0) { g.globalAlpha = col; g.drawImage(k.day, 0, 0); g.globalAlpha = 1; }
  if (p < 1) { const r = p * k.far, an = t * 9, x = Math.round(100 + Math.cos(an) * r * 1.3), y = Math.round(54 + Math.sin(an) * r * .7), dot = (u, v, cc) => { g.fillStyle = cc; g.fillRect(u, v, 1, 1); };
    for (let i = 0; i < 12; i++) dot(x + i, y - Math.round(i * 1.1), i === 0 ? '#2a2420' : i < 2 ? '#e0b890' : i < 10 ? '#e8c050' : '#e89aa0'); g.fillStyle = '#e2b088'; g.fillRect(x + 10, y - 14, 4, 4); } // the pencil, and the hand holding it
}
function sketchPrep(w, h) {
  const mk = () => { const e = document.createElement('canvas'); e.width = w; e.height = h; return e; }, day = mk(); scene(day, 0, 'day'); const D = day.getContext('2d').getImageData(0, 0, w, h).data, L = i => D[i * 4] * .3 + D[i * 4 + 1] * .59 + D[i * 4 + 2] * .11;
  const paper = mk(), pg = paper.getContext('2d'), paperD = pg.createImageData(w, h), sk = mk(), sketchD = sk.getContext('2d').createImageData(w, h), rev = new Float32Array(w * h); let far = 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x, j = i * 4, n = rn(x, y), base = y % 9 === 4 ? [176, 194, 226] : x === 12 ? [226, 150, 150] : [246, 242, 228].map(v => v - n * 8);
    paperD.data.set([...base, 255], j); const l = L(i), e = Math.max(x < w - 1 ? Math.abs(l - L(i + 1)) : 0, y < h - 1 ? Math.abs(l - L(i + w)) : 0), hatch = l < 95 && (x + y) % 4 === 0, ink = e > 26 ? 60 + Math.max(0, 90 - e) : hatch ? 150 : 0;
    sketchD.data.set(ink ? [ink, ink - 4, ink - 10, 255] : [...base, 255], j); const d = Math.hypot((x - 100) / 1.3, (y - 54) / .7); far = Math.max(far, d); rev[i] = d; }
  for (let i = 0; i < rev.length; i++) rev[i] = rev[i] / far * .88 + rn(i % w >> 2, (i / w | 0) >> 2) * .12; pg.putImageData(paperD, 0, 0);
  return { t: 0, t0: performance.now(), day, paper, paperD, sketchD, rev, far, work: mk(), out: pg.createImageData(w, h) };
}
function scene(c, t, kind) { // the picture at the top of a dialog
  const w = c.width, h = c.height, g = c.getContext('2d'); g.imageSmoothingEnabled = false; if (kind === 'sketch' && c.back) { const dt = c.lt == null ? 0 : t - c.lt; c.lt = t; return sketchTo(c, g, dt); } if (!c.back) {
    const b = c.back = document.createElement('canvas'); b.width = w; b.height = h; const G = b.getContext('2d'), I = G.createImageData(w, h), k = [PB, PW, PH, OX, OY]; PB = I.data; PW = w; PH = h;
    if (kind === 'pit') pitStage(w, h); else if (kind === 'letter') sleepover(w, h); else for (let x = 0; x < w; x++) for (let y = 0; y < h; y++) { const r1 = 34 + Math.sin(x * .03 + 1) * 10 + Math.sin(x * .09) * 3, r2 = 52 + Math.sin(x * .04 + 4) * 7, n = rn(x >> 1, y >> 1); px(x, y, kind === 'dusk' ? (y < r1 ? sh([216, 138, 96], 1.1 - y * .004) : y < r2 ? sh(hx('#6a5a56'), .86 + n * .2) : sh(hx('#2f3d2a'), .8 + n * .3)) : y < r1 ? sh([150, 196, 208], 1 + y * .003) : y < r2 ? sh(hx('#5f7d68'), .86 + n * .2) : sh(hx('#3d6140'), .78 + n * .3)); } [PB, PW, PH, OX, OY] = k; G.putImageData(I, 0, 0);
    if (kind !== 'pit' && kind !== 'letter') { for (let i = 0; i < 26; i++) { const s = plant(i % 20), x = (i * 47) % w, y = 60 + (i * 13) % 34; G.drawImage(s.c, x - s.ox, y - s.oy); } G.drawImage(gateS().c, 8, h - 66); if (S && S.b.some(b => b.k === 'centre')) { const d = building({ k: 'centre', w: 4, d: 3 }); G.drawImage(d.c, w - d.c.width + 26, h - d.c.height + 12); } } // the visitor center only once there is one
  }
  g.drawImage(c.back, 0, 0); if (kind === 'pit') tarBubbles(g, w, h, t); if (kind === 'letter') return sleepLive(g, t); const bob = k => calm ? 0 : Math.round(Math.sin(t * 1.6 + k) * .6), blink = k => ((t + k) % 4.3) < .13 ? 1 : 0;
  if (/^meet:/.test(kind)) { const k = kind.slice(5), cx = (w >> 1) - 42; if (k !== 'works') return g.drawImage(faceFor(k)(blink(0)).c, cx, h - 96 + bob(0));
    // Guy, with his assistant peering out from behind him: never still, blinking far too often, and ducking back now and then
    const peek = (t % 7) < 5.6, shake = calm ? 0 : (Math.sin(t * 31) > .3 ? 1 : 0), a = food(((t * 1.7) % 1.6) < .14 ? 1 : 0); g.drawImage(a.c, cx + 30 + shake + (peek ? 0 : 10), h - 96 + (peek ? 6 : 16));
    return g.drawImage(guy(blink(1)).c, cx - 14, h - 96 + bob(1)); }
  const f = founder(blink(0)); g.drawImage(f.c, (w >> 1) - 42, h - 96 + bob(0));
}
