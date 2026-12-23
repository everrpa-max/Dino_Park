// Day and night, weather, seasonal decorations, and the sprites for small purchases. Looks only: nothing here changes the sums.
// The sky keeps its own time, so running the game fast does not make it flicker.
const DAY = 90, hour = () => ((T + 8) / DAY) % 1, dark = () => { const h = hour(); return h < .58 ? 0 : h < .7 ? (h - .58) / .12 : h < .9 ? 1 : 1 - (h - .9) / .1; };
const sky = { rain: 0, cloud: 0, mist: 0, bow: 0, flash: 0 }, ease = (a, b, r) => a + (b - a) * Math.min(1, r);
function weather(dt) { // what it should be doing now; everything fades in and out
  const mo = S.m % 12, wet = mo >= 5 && mo <= 10, r = rn(Math.floor(T / 55), S.b.length ? 7 : 3), storm = S.storm === S.m && S.m ? 1 : 0, shower = storm || r < (wet ? .4 : .14) ? 1 : 0, cloud = storm ? 1 : shower ? .8 : r < (wet ? .75 : .45) ? .5 : 0, mist = !shower && hour() > .88 && r > .5 ? 1 : 0;
  if (!shower && sky.rain > .25 && sky.rain < .6 && dark() < .2) sky.bow = 1; sky.bow = Math.max(0, sky.bow - dt / 14);
  sky.rain = ease(sky.rain, shower, dt * .5); sky.cloud = ease(sky.cloud, cloud, dt * .3); sky.mist = ease(sky.mist, mist, dt * .2); sky.storm = ease(sky.storm || 0, storm, dt * .6); if (storm && !calm && sky.flash <= 0 && R() < dt * .07) sky.flash = 1; sky.flash = Math.max(0, sky.flash - dt * 2.4);
}
const raining = () => sky.rain > .4;
const blob = (w, h, c, f) => { const k = document.createElement('canvas'); k.width = w; k.height = h; const g = k.getContext('2d'); f(g); return k; };
let glowC = null, cloudC = null; const nightC = document.createElement('canvas');
function sprites1() {
  glowC = blob(48, 48, 0, g => { const q = g.createRadialGradient(24, 24, 1, 24, 24, 24); q.addColorStop(0, 'rgba(255,206,120,.85)'); q.addColorStop(.35, 'rgba(255,176,80,.34)'); q.addColorStop(1, 'rgba(255,150,60,0)'); g.fillStyle = q; g.fillRect(0, 0, 48, 48); });
  cloudC = blob(260, 130, 0, g => { [[70, 70, 60], [130, 56, 54], [190, 74, 58], [110, 88, 40]].forEach(([x, y, r]) => { const q = g.createRadialGradient(x, y, r * .3, x, y, r); q.addColorStop(0, 'rgba(16,28,40,.5)'); q.addColorStop(1, 'rgba(16,28,40,0)'); g.fillStyle = q; g.setTransform(1, 0, 0, .5, 0, 30); g.fillRect(0, -60, 260, 260); }); });
}
// ---- Skimp's advertising ----
let adAt = null; // where it is on the map, and how high
const yachtS = f => sprite('yacht' + f, 78, 50, 39, 38, () => {
  const p = [39, 38], s = f ? -1 : 1, r = (x, y, w, h, c) => { for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) px(p[0] + s * (x + i), p[1] - y - j, sh(hx(c), .9 + j / h * .15)); };
  for (let j = 0; j < 9; j++) { const a = -30 + j * .3, b = 22 + j * 1.6; for (let x = Math.round(a); x < b; x++) px(p[0] + s * x, p[1] - j, j === 5 ? [224, 176, 64] : j < 2 ? [70, 48, 92] : sh([240, 236, 244], .86 + j * .02)); }
  r(-24, 9, 38, 7, '#e9e4ee'); r(-18, 16, 24, 6, '#d9d2e2'); r(-12, 22, 12, 4, '#6a3f8f'); for (let x = -22; x < 12; x += 4) r(x, 11, 2, 3, '#3a3350'); for (let x = -16; x < 4; x += 4) r(x, 18, 2, 2, '#3a3350'); r(-6, 26, 1, 10, '#8a8494'); for (let i = 0; i < 9; i++) for (let j = 0; j < 5; j++) px(p[0] + s * (-7 - i), p[1] - 31 - j, (i + j) % 4 ? [106, 63, 143] : [224, 176, 64]); r(16, 9, 5, 7, '#2a2430'); r(17, 11, 3, 3, '#8a8494'); [[-27, '#c8493a'], [-23, '#3f7fb0'], [8, '#e6b23c'], [12, '#5d9a54']].forEach(([x, c], i) => { r(x, 16 - (i < 2 ? 7 : 0), 2, 4, c); px(p[0] + s * x, p[1] - 20 + (i < 2 ? 7 : 0), [214, 168, 130]); });
});
const blimpS = f => sprite('blimp' + f, 104, 54, 52, 27, () => {
  const s = f ? -1 : 1; for (let y = -17; y <= 17; y++) for (let x = -44; x <= 44; x++) { const e = x * x / 1936 + y * y / 289; if (e <= 1) px(52 + x, 22 + y, e > .93 ? [44, 26, 62] : Math.abs(y) > 10 && Math.abs(y) < 13 ? [224, 176, 64] : sh([112, 68, 150], 1.16 - y * .022 + (x % 11 === 0 ? -.1 : 0))); }
  for (let i = 0; i < 13; i++) for (let j = -i; j <= i; j++) if (Math.abs(j) > 3 || i > 8) px(52 - s * (35 + i), 22 + j, [224, 176, 64]); for (let x = -10; x < 11; x++) for (let y = 0; y < 7; y++) px(52 + x, 41 + y, y < 2 ? [60, 44, 74] : x % 5 === 0 ? [60, 44, 74] : y < 5 ? [246, 214, 130] : [60, 44, 74]);
});
function adMovers(L) {
  const a = S.rv.ad; adAt = null; if (!a) return; if (a.k === 'yacht') { const w = T * .05 + 1.2, r = Math.min(15.5, ISLE_FAR + 2.4), x = MID + Math.cos(w) * r, y = MID + Math.sin(w) * r, right = -Math.sin(w) - Math.cos(w) > 0; adAt = { x, y, z: 14, r: 34 }; L.push({ z: x + y, s: yachtS(right ? 0 : 1), x, y, up: calm ? 0 : Math.round(Math.sin(T * 1.7)) }); }
  else { const w = T * .06, q = Math.sin(w) * 3.2, x = MID + q, y = MID - q, z = 74 + (calm ? 0 : Math.sin(T * .8) * 3); adAt = { x, y, z, r: 46 }; L.push({ z: 94, s: blimpS(Math.cos(w) > 0 ? 0 : 1), x, y, up: z, shade: 1 }); }
}
function adSign() { // the words, on the sharp layer
  const a = S.rv.ad; if (!a || !adAt) return; const p = toScr(adAt.x, adAt.y, adAt.z), k = Z(); V.textAlign = 'center'; if (a.k === 'blimp') { V.font = `900 ${Math.round(13 * k)}px Tahoma,Verdana,sans-serif`; V.fillStyle = '#ffe9a8'; V.fillText(skimp().toUpperCase(), p[0], p[1] - .5 * k, 70 * k); }
  const s = ADS[a.k].slogans[a.s], y = p[1] + (a.k === 'blimp' ? 22 * k + 14 : -30 * k); V.font = '700 12px Tahoma,Verdana,sans-serif'; const w = V.measureText(s).width + 14; V.fillStyle = '#e0b040'; V.fillRect(p[0] - w / 2 - 2, y - 12, w + 4, 22); V.fillStyle = '#4a2a68'; V.fillRect(p[0] - w / 2, y - 10, w, 18); V.fillStyle = '#ffe9a8'; V.fillText(s, p[0], y + 3);
  if (a.k === 'yacht' && !calm) for (let i = 0; i < 3; i++) { const q = (T * .35 + i / 3) % 1; V.globalAlpha = 1 - q; V.font = `700 ${14 + i * 2}px sans-serif`; V.fillStyle = COLORS[i]; V.fillText('♪', p[0] + 26 * k + Math.sin(q * 6 + i) * 8 + q * 14, p[1] - q * 44); } V.globalAlpha = 1;
}
const adHit = (x, y) => { if (!S.rv.ad || !adAt) return false; const p = toScr(adAt.x, adAt.y, adAt.z); return Math.abs(x - p[0]) < adAt.r * Z() && Math.abs(y - p[1]) < 22 * Z(); };
let lamps = []; // [map x, map y, height, size], worked out whenever the map is laid out again
function findLamps() {
  lamps = [[GATE.x, GATE.y + .5, 30, 1], [GATE.x + 1, GATE.y + .5, 30, 1]]; S.b.forEach(b => { if (S.m < b.ready || b.down) return; const d = DB(b); if (d.sp) { const q = smallPen(b) ? [b.x + b.w - 1, b.y + b.d - 1] : hutAt(b); lamps.push([q[0] + .6, q[1] + .6, 4, .8]); if ((b.add || {}).light) [[0, 0], [b.w, 0], [0, b.d], [b.w, b.d]].forEach(c => lamps.push([b.x + c[0], b.y + c[1], 12, 1.1])); } else if (b.k !== 'strip' && b.k !== 'garden') lamps.push([b.x + b.w * .6, b.y + b.d * .75, 7, Math.min(1.7, .7 + (b.w + b.d) * .13)]); });
  NET.forEach(k => { if (rn(k, 5) > .72) lamps.push([k % N + .1, (k / N | 0) + .1, 5, .55]); }); if (S.decor) trims.forEach(t => lamps.push([t[0], t[1], 6, .6]));
}
const COLORS = ['#c8493a', '#e6b23c', '#3f7fb0', '#f1ead6', '#5d9a54'];
function drawSky(w, h, cx, cy) {
  if (!glowC) sprites1(); const n = dark(), at1 = (x, y, z) => { const p = iso(x, y, z); return [p[0] - cx, p[1] - cy]; };
  if (sky.cloud > .03) { X.globalAlpha = sky.cloud * (1 - n * .6); for (let i = 0; i < 5; i++) { const x = ((i * 310 + T * 7) % 1300) - 650, y = ((i * 170) % 560) - 60; X.drawImage(cloudC, x - cx, y - cy); } X.globalAlpha = 1; }
  if (sky.rain > .03) { X.fillStyle = `rgba(30,50,66,${.16 * sky.rain + .2 * (sky.storm || 0)})`; X.fillRect(0, 0, w, h); if (!calm) { X.fillStyle = `rgba(200,220,232,${.42 * sky.rain})`; const c = Math.round(w * h / 800 * (1 + (sky.storm || 0))); for (let i = 0; i < c; i++) X.fillRect((i * 97 + T * 60) % w | 0, (i * 53 + T * 330) % h | 0, 1, 4); } }
  if (sky.mist > .03) { X.fillStyle = `rgba(226,232,228,${.2 * sky.mist})`; X.fillRect(0, 0, w, h); }
  if (sky.bow > .02 && n < .3) { const p = iso(MID, MID); X.lineWidth = 3; ['#c8584a', '#dc9a4a', '#e2cf62', '#6aa860', '#5588b4', '#7c62a0'].forEach((c, i) => { X.globalAlpha = .32 * Math.min(1, sky.bow * 2); X.strokeStyle = c; X.beginPath(); X.arc(p[0] - cx, p[1] - cy + 130, 285 - i * 3, Math.PI * 1.08, Math.PI * 1.92); X.stroke(); }); X.globalAlpha = 1; }
  if (n > .01) {
    if (nightC.width !== w || nightC.height !== h) { nightC.width = w; nightC.height = h; } const mixc = (a, b, k) => Math.round(a + (b - a) * k), warm = Math.max(0, 1 - Math.abs(n - .35) * 3) * (hour() < .8 ? 1 : .5); // a touch of sunset on the way
    X.globalCompositeOperation = 'multiply'; X.fillStyle = `rgb(${mixc(255, 84, n) + Math.round(warm * 40)},${mixc(255, 96, n)},${mixc(255, 158, n) - Math.round(warm * 46)})`; X.fillRect(0, 0, w, h);
    X.globalCompositeOperation = 'lighter'; const a = Math.max(0, (n - .3) / .7) * (S.dark || Q.short ? .35 : 1), lit = (x, y, s, k) => { X.globalAlpha = a * k; X.drawImage(glowC, Math.round(x - 24 * s), Math.round(y - 24 * s), 48 * s, 48 * s); };
    if (a) { for (const l of lamps) { const p = at1(l[0], l[1], l[2]); if (p[0] > -30 && p[0] < w + 30 && p[1] > -30 && p[1] < h + 30) lit(p[0], p[1], l[3], .52); } if (adAt) { const p = at1(adAt.x, adAt.y, adAt.z); if (S.rv.ad.k === 'yacht') [-24, -10, 4, 16].forEach((d, i) => lit(p[0] + d, p[1] + 2, .6 + (calm ? 0 : Math.sin(T * 3 + i * 2) * .12), .6)); else { lit(p[0], p[1] + 20, .7, .7); lit(p[0], p[1], 1.5, .22); } } }
    X.globalAlpha = 1; X.globalCompositeOperation = 'source-over'; if (a && S.decor && S.m % 12 === 11) trims.forEach((t, i) => { const p = at1(t[0], t[1], 0); for (let k = 0; k < 5; k++) { X.fillStyle = COLORS[(i + k + (calm ? 0 : T * 2 | 0)) % 5]; X.fillRect(Math.round(p[0] - 3 + (k * 5) % 7), Math.round(p[1] - 3 - k * 3), 1, 1); } });
  }
  if (sky.flash > .02) { X.fillStyle = `rgba(226,234,246,${.2 * sky.flash})`; X.fillRect(0, 0, w, h); }
}

// ---- decorations, one kind for each time of year ----
let trims = [];
const trim = (m, v) => sprite('trim' + m + v, 26, 40, 13, 34, () => {
  const p = [13, 34], post = (h, c = [92, 66, 42]) => { for (let j = 0; j < h; j++) { px(p[0], p[1] - j, c); px(p[0] + 1, p[1] - j, sh(c, .7)); } }, ball = (x, y, r, c) => oval(p[0] + x, p[1] - y, r, r, (u, w) => sh(hx(c), 1 - w * .2 + u * .1));
  if (m === 11) { for (let j = 0; j < 19; j++) { const w = Math.round((6 - (j % 7) * .5) * (1 - j / 26)); for (let i = -w; i <= w; i++) px(p[0] + i, p[1] - 2 - j, (i * 3 + j * 5 + v) % 11 === 0 ? hx(COLORS[(j + v) % 5]) : sh([46, 98, 54], .8 + (i + w) / (2 * w + 1) * .5)); } [[0, 22], [-1, 21], [0, 21], [1, 21], [0, 20]].forEach(q => px(p[0] + q[0], p[1] - q[1], [250, 220, 100])); }
  else if (m === 0) { post(18); ball(0, 17, 4, '#c43a2c'); line([p[0] - 3, p[1] - 17], [p[0] + 3, p[1] - 17], [240, 186, 70]); line([p[0], p[1] - 12], [p[0], p[1] - 10], [240, 186, 70]); }
  else if (m === 1) { post(19); for (let i = 0; i < 7; i++) for (let j = 0; j < 7 - i; j++) px(p[0] + 2 + i, p[1] - 18 + j + (i >> 1), hx(['#8a4a9a', '#e0b23c', '#3f8f6a'][(i + j + v) % 3])); ball(0, 20, 1.6, '#e0b23c'); }
  else if (m < 5) { for (let i = -4; i < 5; i++) for (let j = 0; j < 4; j++) px(p[0] + i, p[1] - j, sh([150, 104, 70], .8 + i * .04)); for (let k = 0; k < 13; k++) { const x = -5 + (k * 5) % 11, y = 4 + (k * 3) % 6; px(p[0] + x, p[1] - y, [78, 132, 62]); px(p[0] + x, p[1] - y - 1, hx(['#e07a92', '#f2d25c', '#f4efe2', '#a884c8'][(k + v) % 4])); px(p[0] + x + 1, p[1] - y - 1, hx(['#e07a92', '#f2d25c', '#f4efe2', '#a884c8'][(k + v) % 4])); } }
  else if (m < 8) { post(24, [206, 200, 184]); const c = hx(['#c8493a', '#3f7fb0', '#e6b23c'][v % 3]); for (let i = 0; i < 9; i++) for (let j = 0; j < 7; j++) px(p[0] + 2 + i, p[1] - 23 + j + Math.round(Math.sin(i * .9)), j === 3 ? [246, 240, 224] : c); }
  else if (m === 9) { [[-4, 1, 2.2], [2, 2, 3.4]].forEach(([x, y, r]) => { ball(x, y, r, '#dc7a2a'); px(p[0] + x, p[1] - y - Math.round(r), [80, 110, 50]); }); [[1, 3], [3, 3], [1, 1], [2, 0], [3, 1]].forEach(q => px(p[0] + q[0], p[1] - q[1], [255, 226, 110])); }
  else { for (let i = -6; i < 7; i++) for (let j = 0; j < 6; j++) px(p[0] + i, p[1] - j, sh([206, 168, 84], .8 + rn(i, j) * .35)); ball(-3, 8, 2.4, '#c8772e'); ball(3, 8, 2, '#8a9a3e'); ball(0, 9, 2, '#b8463a'); }
});
function addTrims(add) {
  trims = []; if (!S.decor) return; const m = S.m % 12, cells = [...NET]; [[GATE.x - .15, GATE.y + .95], [GATE.x + 1.1, GATE.y + .95]].concat(cells.filter(k => rn(k, 13) > (S.decor > 1 ? .55 : .8)).map(k => [k % N + .06, (k / N | 0) + .06])).forEach((t, i) => { trims.push(t); add(t[0] + t[1] + .12, trim(m, i % 4), t[0], t[1]); });
}

// ---- small purchases, standing outside the exhibit or building they belong to ----
const bit = k => sprite('bit' + k, 30, 40, 15, 33, () => {
  const p = [15, 33], r = (x, y, w, h, c) => { for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) px(p[0] + x + i, p[1] - y - j, sh(hx(c), .88 + i / w * .22)); };
  if (k === 'bench') { r(-5, 3, 10, 2, '#8a6240'); r(-5, 6, 10, 1, '#a67a50'); r(-4, 0, 1, 3, '#4a3626'); r(4, 0, 1, 3, '#4a3626'); r(7, 0, 1, 13, '#4a3626'); for (let i = -5; i < 6; i++) for (let j = 0; j < 4 - Math.abs(i) / 2; j++) px(p[0] + 7 + i, p[1] - 12 - j, (i & 2) ? [232, 224, 200] : [78, 140, 120]); }
  else if (k === 'sign') { r(-4, 0, 1, 8, '#4a3626'); r(4, 0, 1, 8, '#4a3626'); r(-6, 6, 13, 7, '#7a5636'); r(-5, 7, 11, 5, '#eee2be'); [[-3, 10], [-2, 10], [-1, 10], [1, 10], [2, 10], [-3, 8], [-1, 8], [0, 8], [2, 8], [3, 8]].forEach(q => px(p[0] + q[0], p[1] - q[1], [90, 70, 50])); }
  else if (k === 'photo') { r(-6, 0, 2, 14, '#6a4a30'); r(5, 0, 2, 14, '#6a4a30'); r(-6, 12, 13, 2, '#e0b23c'); for (let i = -3; i < 5; i++) for (let j = 0; j < 6; j++) if ((i - .5) ** 2 + (j - 3) ** 2 < 11) px(p[0] + i, p[1] - j - 2, [110, 138, 78]); px(p[0] + 2, p[1] - 6, [30, 30, 24]); }
  else if (k === 'cart') { r(-6, 3, 12, 6, '#c8493a'); r(-6, 8, 12, 1, '#f2e8cc'); r(-5, 9, 1, 5, '#4a3626'); r(4, 9, 1, 5, '#4a3626'); for (let i = -8; i < 8; i++) for (let j = 0; j < 4; j++) px(p[0] + i, p[1] - 13 - j, (i >> 1) & 1 ? [244, 238, 220] : [214, 92, 70]); [-4, 4].forEach(x => oval(p[0] + x, p[1] - 2, 2, 2, [50, 44, 40])); }
  else if (k === 'deck') { r(-8, 0, 1, 12, '#5b3f25'); r(7, 0, 1, 12, '#5b3f25'); r(-1, 0, 1, 12, '#5b3f25'); r(-9, 11, 18, 2, '#a07c50'); r(-9, 17, 18, 1, '#7a5a3a'); for (let i = -9; i < 10; i += 3) r(i, 13, 1, 4, '#7a5a3a'); r(-4, 13, 1, 4, '#4a7ab0'); r(2, 13, 1, 4, '#d0a040'); px(p[0] - 4, p[1] - 17, [214, 168, 130]); px(p[0] + 2, p[1] - 17, [138, 95, 65]); for (let j = 0; j < 11; j += 2) r(9 - (j >> 2), j, 3, 1, '#a07c50'); }
  else if (k === 'light') { r(0, 0, 1, 16, '#3a3a36'); r(-1, 16, 3, 3, '#ffe08a'); r(-2, 19, 5, 1, '#3a3a36'); }
  else if (k === 'fount') { for (let a = 0; a < 40; a++) { const q = a / 40 * 6.283; px(Math.round(p[0] + Math.cos(q) * 8), Math.round(p[1] - 4 + Math.sin(q) * 4), [214, 204, 178]); } oval(p[0], p[1] - 4, 7, 3, [104, 176, 188]); r(0, 4, 1, 9, '#d8f0f4'); [[-2, 11], [2, 11], [-3, 9], [3, 9], [-1, 13], [1, 13]].forEach(q => px(p[0] + q[0], p[1] - q[1], [226, 244, 248])); }
  else if (k === 'terrace') { [-5, 4].forEach((x, n) => { r(x, 0, 1, 11, '#4a3626'); for (let i = -4; i < 5; i++) for (let j = 0; j < 4 - Math.abs(i) / 2; j++) px(p[0] + x + i, p[1] - 10 - j, (i & 2) ? [240, 232, 210] : n ? [70, 130, 150] : [200, 90, 70]); }); }
  else if (k === 'stalls') { r(-4, 0, 8, 11, '#b09468'); r(-2, 0, 4, 8, '#5b3f25'); for (let i = -6; i < 6; i++) for (let j = 0; j < 4 - Math.abs(i) / 2; j++) px(p[0] + i, p[1] - 11 - j, sh(TH, .9 + i * .03)); }
  else if (k === 'hatch') { r(-4, 4, 8, 5, '#e8b862'); r(-5, 3, 10, 1, '#5b3f25'); for (let i = -6; i < 6; i++) for (let j = 0; j < 3; j++) px(p[0] + i, p[1] - 9 - j, (i >> 1) & 1 ? [244, 238, 220] : [90, 140, 100]); }
});
const SPOT = { bench: .16, sign: .5, photo: .84, cart: .18, deck: .5, light: .9 };
function addBits(b, add) {
  if (DB(b).sp && b.lv > 1 && !DB(b).air) { const n = b.w - .5, y = b.y + b.d - .5; add(b.x + .25 + y + .45, sprite('gal' + n, Math.ceil((n + .4) * 16) + 20, Math.ceil((n + .4) * 8) + 40, 16, 30, () => { tub(0, 0, n, .32, 0, 4, '#9a8a66', '#b9ab8c'); for (let i = 0; i <= n; i += .5) tub(i, 0, .05, .05, 4, 7, '#6f5a3c'); tub(-.04, -.04, n + .08, .4, 11, 1, '#7fa8b0', '#bfe0e4'); }), b.x + .25, y); }
  const a = b.add || {}; for (const k in a) { if (k === 'hedge') { for (let i = 0; i < b.w * 2; i++) add(b.x + i / 2 + b.y + b.d + .3, plant(i * 3 % 14), b.x + i / 2 + .3, b.y + b.d - .04); for (let i = 0; i < b.d * 2; i++) add(b.x + b.w + b.y + i / 2 + .3, plant(i * 5 % 14), b.x + b.w - .04, b.y + i / 2 + .3); continue; }
    let x, y; if (DB(b).sp) { const front = k === 'bench' || k === 'sign' || k === 'photo', t = SPOT[k]; if (front) { x = b.x + b.w * t; y = b.y + b.d + .16; } else { x = b.x + b.w + .16; y = b.y + b.d * t; } } else if (k === 'fount') { x = b.x + 1.5; y = b.y + 1.5; } else { x = b.x + b.w - .12; y = b.y + b.d - .14; } add(x + y + .5, bit(k), x, y); }
}
