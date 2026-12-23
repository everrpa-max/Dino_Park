// What the megaprojects look like on the map: a building site with a crane while they go up, then the real thing.
// The lagoon, the resort and the institute stand in the sea just off the coast, so they take no land. The monorail is a ring of pillars over the island, with a train on it.

// ---- where each one goes: the first stretch of open sea in its direction, clear of the dock and of each other ----
const MEGA_AT = { lagoon: [5, 5, [25, 5, 45, -15, 65]], resort: [3, 3, [-60, -115, -35, -140]], inst: [4, 3, [150, 120, 180, 205, 95]] };
function megaSpots() {
  if (megaSpots.key === ISLE_KEY) return megaSpots.at; const at = {}, used = [], sea = (x, y) => !isLand(x, y);
  Object.keys(MEGA_AT).forEach(k => { const [w, d, dirs] = MEGA_AT[k];
    for (const a of dirs) { const t = a * Math.PI / 180; let hit = null;
      for (let r = ISLE * .5; r < ISLE + 8 && !hit; r += .5) { const x = Math.round(MID + r * Math.cos(t) - w / 2), y = Math.round(MID + r * Math.sin(t) - d / 2); let ok = true;
        for (let i = x - 1; i <= x + w && ok; i++) for (let j = y - 1; j <= y + d && ok; j++) if (!sea(i, j)) ok = false;
        if (ok && Math.hypot(x + w / 2 - GATE.x, y + d / 2 - GATE.y - 2) < 5) ok = false;
        if (ok && used.some(u => x < u[0] + u[2] + 1 && u[0] < x + w + 1 && y < u[1] + u[3] + 1 && u[1] < y + d + 1)) ok = false;
        if (ok) hit = [x, y, w, d]; }
      if (hit) { at[k] = hit; used.push(hit); break; } } });
  megaSpots.key = ISLE_KEY; return megaSpots.at = at;
}
const monoRing = () => { const n = 18, r = Math.max(4, ISLE * .58), L = []; for (let i = 0; i < n; i++) { const t = i / n * Math.PI * 2 + .2; L.push([MID + r * Math.cos(t), MID + r * Math.sin(t) * .92]); } return L; };
const megaFrac = k => { const d = megaS()[k], m = megaOf(k); return !d ? 0 : d.open ? 1 : clamp(1 - d.left / m.mo, .04, .97); };

// ---- the pictures ----
const crane = (x, y, h, z = 0) => { const p = PT(x, y, z), Y1 = [214, 168, 40], Y2 = [170, 128, 28]; for (let j = 0; j < h; j++) { px(p[0], p[1] - j, j % 4 ? Y1 : Y2); px(p[0] + 1, p[1] - j, Y2); } for (let i = -6; i < 16; i++) px(p[0] + i, p[1] - h, i % 3 ? Y1 : Y2); for (let j = 0; j < 9; j++) px(p[0] + 12, p[1] - h + j, [60, 60, 60]); for (let i = -6; i < -2; i++) for (let j = 1; j < 3; j++) px(p[0] + i, p[1] - h + j, [110, 110, 104]); };
const scaffold = (x, y, w, d, z, h) => box(x, y, w, d, z, h, (i, j) => i % 5 === 0 || j % 5 === 0 ? [214, 168, 40] : sh([150, 146, 138], .7), (i, j) => i % 5 === 0 || j % 5 === 0 ? [228, 182, 52] : [168, 164, 154], solid('#a8a49a'));
const piles = (w, d) => { for (let i = .2; i < w; i += .7) for (let j = .2; j < d; j += .7) { const p = PT(i, j); for (let k = 0; k < 4; k++) px(p[0], p[1] + k - 3, [92, 84, 70]); } };
function lagoonS(f) {
  return sprite('mgL' + (f >= 1 ? 'o' : Math.round(f * 8)), 10 * 16 + 20, 10 * 8 + 110, 5 * 16 + 10, 100, () => {
    const w = 5, d = 5, wall = (x, y, ww, dd) => tub(x, y, ww, dd, 0, 5, '#b9b4a8', '#d8d4ca'), sides = [[0, 0, w, .3], [0, d - .3, w, .3], [0, .3, .3, d - .6], [w - .3, .3, .3, d - .6]];
    if (f < 1) { sides.slice(0, Math.max(1, Math.ceil(f * 4))).forEach(s => wall(...s)); scaffold(.4, 1, .8, 3, 0, Math.round(10 * f)); crane(w - 1.2, 1.2, 34); return; }
    flat(.3, .3, w - .6, d - .6, 2, (u, v, sx, sy) => sh([44, 122, 132], .92 + ((sx + sy * 3) % 17 < 2 ? .25 : 0)));
    sides.forEach(s => wall(...s)); glassBox(.35, 1, .8, 3, 0, 9);
    [[3.1, 2.3, 1], [1.9, 3.7, -1]].forEach(([x, y, dir]) => { const p = PT(x, y, 2), N1 = [34, 58, 52], N2 = [72, 104, 92], W1 = [190, 226, 228]; for (let i = -7; i <= 7; i++) { px(p[0] + i, p[1] + 1, W1); if (Math.abs(i) < 6) { px(p[0] + i, p[1], N1); px(p[0] + i, p[1] - 1, Math.abs(i) < 4 ? N2 : N1); } if (Math.abs(i) < 3) px(p[0] + i, p[1] - 2, N2); }
      for (let k = 0; k < 22; k++) { const nx = Math.round(p[0] + dir * (4 + k * .3 + Math.sin(k / 5) * 2)), ny = Math.round(p[1] - 2 - k * 1.05); px(nx - dir, ny, N1); px(nx, ny, N1); px(nx + dir, ny, N2); }
      const hx1 = Math.round(p[0] + dir * (4 + 21 * .3 + Math.sin(21 / 5) * 2)), hy = p[1] - 25; for (let i = -1; i < 5; i++) { px(hx1 + dir * i, hy, N1); px(hx1 + dir * i, hy - 1, N2); } px(hx1 + dir * 2, hy - 1, [240, 240, 230]); });
  });
}
function resortS(f) {
  const H = 64; return sprite('mgR' + (f >= 1 ? 'o' : Math.round(f * 8)), 6 * 16 + 20, 6 * 8 + 160, 3 * 16 + 10, 150, () => {
    piles(3, 3); tub(.05, .05, 2.9, 2.9, 3, 2, '#b4ae9e', '#cfc9b8');
    if (f < 1) { scaffold(.6, .6, 1.8, 1.8, 5, Math.round(H * f)); crane(2.5, .4, Math.round(H * f) + 22, 5); return; }
    box(.6, .6, 1.8, 1.8, 5, H, (i, j) => j % 6 === 0 ? [232, 230, 222] : sh(glassWall(.8)(i, j), 1), (i, j) => j % 6 === 0 ? [240, 238, 230] : glassWall(1)(i, j), roofW);
    box(.5, .5, 2, 2, 5 + H, 2, solid('#d8d6ce', .75), solid('#e6e4dc'), roofW); const c = PT(1.5, 1.5, 7 + H); for (let a = 0; a < 6.3; a += .2) px(Math.round(c[0] + Math.cos(a) * 7), Math.round(c[1] + Math.sin(a) * 3.5), [200, 70, 50]); for (let j = -2; j <= 2; j++) { px(c[0] - 2, c[1] + j, [240, 240, 240]); px(c[0] + 2, c[1] + j, [240, 240, 240]); } px(c[0] - 1, c[1], [240, 240, 240]); px(c[0], c[1], [240, 240, 240]); px(c[0] + 1, c[1], [240, 240, 240]);
    [[.25, 2.75, '#d88a4a'], [1.2, 2.8, '#e8e2d0'], [2.75, 1.4, '#4a6a78'], [2.8, .4, '#e8e2d0']].forEach(([x, y, col]) => brolly(x, y, col, 5));
  });
}
function instS(f) {
  return sprite('mgI' + (f >= 1 ? 'o' : Math.round(f * 8)), 7 * 16 + 20, 7 * 8 + 120, 3 * 16 + 10, 110, () => {
    const w = 4, d = 3; flat(-.2, -.2, w + .4, d + .4, 0, (u, v, sx, sy) => { const e = Math.min(u, v, w + .4 - u, d + .4 - v); return e < .25 ? sh([206, 190, 150], .95 + rn(sx, sy) * .1) : sh([86, 124, 60], .85 + rn(sx >> 1, sy) * .25); });
    if (f < 1) { scaffold(.3, .4, 2, 1.3, 0, Math.round(12 * f)); scaffold(2.5, .3, 1.2, 2.2, 0, Math.round(16 * f)); crane(3.6, 2.6, 36); return; }
    whiteBox(.3, .4, 2, 1.3, 0, 11, 1); glassBox(2.5, .3, 1.2, 2.2, 0, 16); glassDome(1.3, 2.25, 0, 9, 8);
    const m = PT(.5, .5, 11); for (let j = 0; j < 18; j++) px(m[0], m[1] - j, [150, 154, 158]); px(m[0], m[1] - 18, [220, 60, 50]); px(m[0] + 1, m[1] - 18, [220, 60, 50]); bush(3.7, 2.8); bush(.2, 2.8);
  });
}
const pylonS = () => sprite('mgP', 20, 50, 10, 44, () => { const p = PT(0, 0); for (let j = 0; j < 28; j++) { px(p[0] - 1, p[1] - j, [186, 186, 180]); px(p[0], p[1] - j, [214, 214, 208]); } for (let i = -4; i <= 4; i++) { px(p[0] + i, p[1] - 28, [226, 226, 220]); px(p[0] + i, p[1] - 29, [200, 200, 194]); } });
const MEGA_S = { lagoon: lagoonS, resort: resortS, inst: instS };

// ---- onto the map: restack() calls this for the still pictures, draw() for the track and the train ----
function megaStatics(add) {
  const D = megaS(), at = megaSpots();
  Object.keys(MEGA_S).forEach(k => { if (!D[k] || !at[k]) return; const [x, y, w, d] = at[k]; add(x + y + (w + d) / 2, MEGA_S[k](megaFrac(k)), x, y); });
  if (D.mono) { const R1 = monoRing(), n = D.mono.open ? R1.length : Math.ceil(megaFrac('mono') * R1.length); R1.slice(0, n).forEach(([x, y]) => add(x + y + .05, pylonS(), x, y)); }
}
function spheresOver(cx, cy) { // the glass balls, rolling about inside any paddock rebuilt for them
  S.b.forEach(b => { if ((b.lv || 0) < 3 || S.m < b.ready || b.gone || b.shut || !DEF[b.k].sp) return; const n = Math.min(4, 1 + Math.floor(b.w * b.d / 8));
    for (let i = 0; i < n; i++) { const t = T * (.12 + i * .03) + i * 2.1 + b.id, x = b.x + b.w / 2 + Math.cos(t) * (b.w / 2 - .9) * (.6 + .3 * Math.sin(t * .7 + i)), y = b.y + b.d / 2 + Math.sin(t * 1.3) * (b.d / 2 - .9) * .8, p = iso(x, y, 4), X0 = Math.round(p[0] - cx), Y0 = Math.round(p[1] - cy);
      X.fillStyle = 'rgba(200,236,246,.55)'; X.beginPath(); X.arc(X0, Y0, 4, 0, 7); X.fill(); X.strokeStyle = 'rgba(255,255,255,.9)'; X.lineWidth = 1; X.stroke(); X.fillStyle = '#c8462e'; X.fillRect(X0 - 1, Y0 - 1, 2, 3); X.fillStyle = '#e0ab82'; X.fillRect(X0 - 1, Y0 - 2, 2, 1); X.fillStyle = '#fff'; X.fillRect(X0 - 3, Y0 - 3, 1, 1); } });
}
function megaOver(cx, cy) {
  spheresOver(cx, cy); const d = megaS().mono; if (!d || !d.open) return; const R1 = monoRing(), up = 29, P = R1.map(([x, y]) => { const p = iso(x, y, up); return [p[0] - cx, p[1] - cy]; });
  X.lineCap = 'round'; X.strokeStyle = '#8f8f88'; X.lineWidth = 3; X.beginPath(); P.forEach((p, i) => i ? X.lineTo(p[0], p[1] + 1) : X.moveTo(p[0], p[1] + 1)); X.closePath(); X.stroke();
  X.strokeStyle = '#e8e6de'; X.lineWidth = 2; X.beginPath(); P.forEach((p, i) => i ? X.lineTo(p[0], p[1]) : X.moveTo(p[0], p[1])); X.closePath(); X.stroke();
  if (S.m < (d.shut || 0)) return; const t = (T * .018) % 1; for (let c = 0; c < 3; c++) { const u = ((t - c * .012) % 1 + 1) % 1, f = u * P.length, i = Math.floor(f), a = P[i], b = P[(i + 1) % P.length], q = f - i, x = a[0] + (b[0] - a[0]) * q, y = a[1] + (b[1] - a[1]) * q;
    X.fillStyle = '#f4f2ea'; X.fillRect(Math.round(x) - 3, Math.round(y) - 4, 7, 4); X.fillStyle = '#3e7a92'; X.fillRect(Math.round(x) - 2, Math.round(y) - 3, 5, 1); X.fillStyle = '#c8462e'; X.fillRect(Math.round(x) - 3, Math.round(y), 7, 1); }
}
