// Chief Ranger Dad, his security briefing, and the transport panel.
function chief(blink) {
  return sprite('chief' + blink, 84, 96, 0, 0, () => {
    const skin = hx('#e6b291'), dark = hx('#bd8262'), ol = [62, 42, 32], hair = hx('#4a3426'), khaki = hx('#b7a273'), green = hx('#3f5236'), mix = (a, b, k) => a.map((c, i) => c + (b[i] - c) * k);
    // khaki uniform shirt, green tabs, badge, shoulder radio
    poly([[4, 95], [8, 79], [18, 71], [31, 65], [52, 65], [66, 71], [76, 79], [80, 95]], (x, y) => sh(khaki, .8 + (x - 4) / 76 * .3 + (rn(x, y) - .5) * .05)); [[[4, 95], [8, 79]], [[8, 79], [18, 71]], [[18, 71], [31, 65]], [[52, 65], [66, 71]], [[66, 71], [76, 79]], [[76, 79], [80, 95]]].forEach(l => line(l[0], l[1], ol)); poly([[9, 79], [18, 72], [23, 74], [13, 82]], sh(green, .95)); poly([[75, 79], [66, 72], [61, 74], [71, 82]], sh(green, 1.12));
    poly([[36, 64], [42, 76], [48, 64]], [52, 56, 50]); poly([[35, 54], [35, 66], [42, 71], [49, 66], [49, 54]], (x, y) => sh(skin, y < 64 ? .7 : .86)); poly([[34, 61], [27, 67], [34, 77], [42, 73]], sh(khaki, .92)); poly([[50, 61], [57, 67], [50, 77], [42, 73]], sh(khaki, 1.14)); line([27, 67], [34, 77], sh(khaki, .66)); line([34, 77], [42, 73], sh(khaki, .66)); line([57, 67], [50, 77], sh(khaki, .74)); line([50, 77], [42, 73], sh(khaki, .74)); line([42, 74], [42, 95], sh(khaki, .7)); [80, 88].forEach(y => px(43, y, [70, 58, 38]));
    line([16, 85], [30, 85], sh(khaki, .7)); line([16, 85], [16, 95], sh(khaki, .7)); line([30, 85], [30, 95], sh(khaki, .7)); const bx = 60, by = 86; for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * Math.PI * .4, b = a + Math.PI * .2, c = a - Math.PI * .2; tri([bx, by], [Math.round(bx + Math.cos(a) * 7), Math.round(by + Math.sin(a) * 7)], [Math.round(bx + Math.cos(b) * 3), Math.round(by + Math.sin(b) * 3)], () => [232, 188, 74]); tri([bx, by], [Math.round(bx + Math.cos(a) * 7), Math.round(by + Math.sin(a) * 7)], [Math.round(bx + Math.cos(c) * 3), Math.round(by + Math.sin(c) * 3)], () => [196, 146, 46]); } oval(bx, by, 1.6, 1.6, [250, 224, 140]);
    for (let y = 72; y < 81; y++) for (let x = 19; x < 25; x++) px(x, y, x === 19 || x === 24 || y === 72 || y === 80 ? [20, 22, 24] : y % 2 ? [70, 74, 78] : [40, 44, 48]); line([20, 81], [17, 90], [28, 30, 32]);
    // ears and a broad, friendly face
    [[24, 1], [60, -1]].forEach(([x, s]) => { oval(x, 42, 4, 6, ol); oval(x, 42, 3, 5, () => sh(skin, s > 0 ? .86 : 1.02)); oval(x + s * .5, 43, 1.2, 2.6, dark); });
    const face = (ex, f) => { for (let y = 20; y <= 63 + ex; y++) { const t = (y - 20) / 43, w = (t < .1 ? 13 + t * 25 : t < .62 ? 15.6 : 15.6 - Math.pow((t - .62) / .38, 2.3) * 7.6) + ex; for (let x = -Math.round(w); x <= w; x++) px(42 + x, y, f(x / w, t, 42 + x, y)); } };
    face(1, () => ol); face(0, (u, v, x, y) => { const b = sh(skin, .92 + u * .12 + (v > .93 ? -.08 : 0)), k = v > .72 ? Math.min(1, (v - .72) * 6) * .17 : 0; return mix(b, hx('#6b5040'), k * (.7 + rn(x, y) * .6)); });
    // dark hair: short at the sides, longer and swept across the top
    for (let y = 22; y < 36; y++) [[26, 1], [58, -1]].forEach(([x, s]) => { for (let k = 0; k < (y < 28 ? 4 : 2); k++) px(x + s * k, y, sh(hair, .78 + rn(x + k, y) * .3)); });
    const topY = x => 9 + Math.round(Math.pow(Math.abs(x - 41) / 17, 2.4) * 10 - (x > 34 && x < 48 ? 1 : 0)), lowY = x => Math.round(20.6 + Math.pow(Math.max(0, 33 - x) / 8, 2) * 6 + Math.pow(Math.max(0, x - 52) / 6, 2) * 6 - Math.sin((x - 28) / 9) * 1.6 + (x > 44 && x < 52 ? 2 : 0)); // high on one side, with a lock falling on the other
    for (let x = 25; x <= 59; x++) { px(x, topY(x) - 1, ol); px(x, topY(x) - 2, x > 33 && x < 50 ? ol : null); for (let y = topY(x); y <= lowY(x); y++) { const sweep = Math.sin((x * .55 + y * 1.5) * .9) * .16; px(x, y, sh(hair, .86 + sweep + (y < topY(x) + 3 ? .3 : 0) + (rn(x, y) - .5) * .12)); } px(x, lowY(x) + 1, sh(skin, .74)); }
    // brows, pale blue-grey eyes with smile lines
    line([31, 34], [33, 33], [84, 60, 44]); line([33, 33], [38, 34], [84, 60, 44]); line([46, 34], [51, 33], [84, 60, 44]); line([51, 33], [53, 34], [84, 60, 44]);
    [35, 49].forEach(x => { if (blink) line([x - 3, 40], [x + 3, 40], ol); else { oval(x, 40, 3.2, 2, [250, 249, 245]); line([x - 3, 38], [x + 3, 38], ol); oval(x, 40, 1.6, 1.8, [104, 142, 158]); px(x, 40, [22, 24, 28]); px(x + 1, 39, [255, 255, 255]); } line([x - 2, 43], [x + 2, 43], sh(skin, .84)); }); [[29, 41], [28, 42], [55, 41], [56, 42]].forEach(q => px(...q, dark));
    // nose and a wide grin
    line([42, 40], [42, 46], sh(skin, 1.12)); line([43, 41], [43, 46], sh(skin, 1.06)); line([40, 48], [45, 48], dark); px(39, 47, dark); px(46, 47, dark); for (let x = -8; x <= 8; x++) { const top = 51 + (Math.abs(x) < 5 ? 1 : 0), low = 56 - Math.round(x * x / 17); for (let y = top; y <= low; y++) px(42 + x, y, y === low ? [172, 92, 82] : [252, 250, 245]); px(42 + x, top - 1, [146, 78, 66]); } [[33, 49], [32, 50], [51, 49], [52, 50], [32, 51], [52, 51]].forEach(q => px(...q, dark)); line([40, 60], [44, 60], sh(skin, .84));
  });
}
FACES.rangers = chief;

// ---- security briefing, at the top of the Safety page ----
function briefing(p) {
  const E = ex().filter(b => S.m >= b.ready && !b.gone), out = E.filter(b => !covered(b)), old = E.filter(b => b.told < 60), need = Math.max(0, Q.fence), back = sumOf('backup', 'back'), name = l => l.slice(0, 2).map(b => DB(b).name).join(' and ') + (l.length > 2 ? ` and ${l.length - 2} more` : '');
  const first = !E.length ? 'Nothing to guard yet. Get a **Ranger Station** built before the first animal arrives, not after.' : out.length ? `Nobody is close enough to help if the ${name(out)} ${out.length > 1 ? 'get' : 'gets'} out. Fix that first.` : old.length ? `The ${name(old)} fence${old.length > 1 ? 's were' : ' was'} in poor shape at the last inspection. That's where I'd expect trouble.` : S.staff || mod('darts') < 1 ? 'Every exhibit is covered, but my people are short of what they need to do the job.' : 'Every exhibit is covered and the fences looked sound when we last checked.';
  adviserSays(p, 'rangers', first, E.length && need > back ? `In a power cut the fences need ${need.toFixed(1)} MW. Our backups can give ${back.toFixed(1)}.` : '');
  if (E.length) { p.append(el('h3', '', 'If it got out today, our chance of containing it')); table(p, E.slice().sort((a, b) => DB(b).danger - DB(a).danger).slice(0, 6).map(b => { const o = Math.round(odds(b) * 100); return [DB(b).name, o + '%', o < 60]; })); }
}

// ---- getting guests to the island ----
function transport(p) {
  const b = S.boats, seats = DOCK[S.dock][1], n = DOCK[S.dock + 1], out = S.m < S.ferryOut; 
  table(p, [[`${DOCK[S.dock][2]}, ${b + 1} ferr${b ? 'ies' : 'y'}${out ? ' (one broken down)' : ''}`, `${Math.round(ferrySeats()).toLocaleString('en-US')} a day`, out], ...(Q.air ? [['By air', `${Q.air.toLocaleString('en-US')} a day`]] : []), ['Seats filled', `${Math.round(Q.guests / Math.max(1, Q.cap) * 100)}%`, Q.guests > Q.cap * .95], ...(Q.turned ? [['Turned away', `${Q.turned.toLocaleString('en-US')} a day`, 1]] : [])]);
  const r = el('div', 'col'), add = (t, s, c, f, off) => { const e = btn(t, () => { if (S.cash < c) { nope(); return say(`You are ${short(c - S.cash)} short`); } f(); built(); figure(); panel(); save(); }, '', off); e.append(el('small', '', s)); r.append(e); };
  if (b < MAXBOATS) add(`Add a ferry, ${short(BOAT[S.dock][0])}`, `${Math.round(seats * .4).toLocaleString('en-US')} more seats a day. ${short(BOAT[S.dock][1])} a month to run, full or empty. Also keeps you open if another breaks down.`, BOAT[S.dock][0], () => { S.cash -= BOAT[S.dock][0]; S.boats++; });
  if (n) { const c = dockCost(); add(`Build a ${n[2].toLowerCase()}, ${short(c)}`, `Bigger ferries: ${n[1].toLocaleString('en-US')} seats a day for the first one.${b ? ` Includes refitting your ${b} extra ferr${b > 1 ? 'ies' : 'y'}.` : ''}`, c, () => { S.cash -= c; S.dock++; }); }
  p.append(r, el('h3', '', 'By air')); ['heli', 'strip'].forEach(k => p.append(row(k))); p.append(el('p', 'note', 'Helipads and airstrips need no dock, but they take up land and guests dislike the noise.'));
}
