// Sterling Skimp's portrait, his page in the Office, and the lists of small things to buy. An original pixel drawing made by code.
function skimpFace(blink, mad) {
  return sprite('skimp' + blink + (mad ? 1 : 0), 84, 96, 0, 0, () => {
    const skin = mad ? hx('#e08f78') : hx('#dcc3a0'), dark = mad ? hx('#b0553f') : hx('#a98a66'), ol = [40, 28, 36], suit = hx('#2b2233'), hair = hx('#17141c'), gold = hx('#e0b040');
    // black pinstripe suit with sharp shoulders: everything the founder's white linen is not
    poly([[2, 95], [5, 78], [10, 71], [32, 67], [52, 67], [74, 71], [79, 78], [82, 95]], (x, y) => x % 5 === 0 ? sh([98, 84, 112], .9) : sh(suit, .9 + (x - 4) / 76 * .4)); [[[2, 95], [5, 78]], [[5, 78], [10, 71]], [[10, 71], [32, 67]], [[52, 67], [74, 71]], [[74, 71], [79, 78]], [[79, 78], [82, 95]]].forEach(l => line(l[0], l[1], ol));
    poly([[33, 66], [42, 95], [51, 66]], [236, 228, 236]); poly([[39, 70], [45, 70], [46, 75], [48, 95], [36, 95], [38, 75]], (x, y) => (x + y) % 8 < 2 ? gold : [140, 26, 40]); poly([[32, 66], [24, 76], [31, 79], [40, 95], [41, 92], [35, 72]], sh(suit, 1.5)); poly([[52, 66], [60, 76], [53, 79], [44, 95], [43, 92], [49, 72]], sh(suit, 1.75));
    [[42, 80], [41, 81], [43, 81], [42, 82], [41, 83], [43, 83], [42, 84], [42, 79], [42, 85]].forEach(q => px(...q, gold)); // dollar tie pin
    poly([[36, 56], [36, 66], [42, 70], [48, 66], [48, 56]], (x, y) => sh(skin, y < 63 ? .7 : .84)); poly([[34, 63], [33, 69], [40, 72], [41, 69]], [246, 242, 248]); poly([[50, 63], [51, 69], [44, 72], [43, 69]], [252, 250, 254]);
    // long narrow face with a pointed chin
    [[27, 1], [57, -1]].forEach(([x, s]) => { oval(x, 43, 3, 5.6, ol); oval(x, 43, 2, 4.6, () => sh(skin, s > 0 ? .84 : 1)); });
    const face = (ex, f) => { for (let y = 18; y <= 66 + ex; y++) { const t = (y - 18) / 48, w = (t < .5 ? 13 : 13 - Math.pow((t - .5) / .5, 1.3) * 10) + ex; for (let x = -Math.round(w); x <= w; x++) px(42 + x, y, f(x / w, t, 42 + x, y)); } };
    face(1, () => ol); face(0, (u, v) => sh(skin, .92 + u * .12 - (v > .55 && Math.abs(u) > .55 ? .1 : 0)));
    // hair: slicked flat to a widow's peak, shining with grease
    for (let x = 28; x <= 56; x++) { const e = Math.abs(x - 42), top = 12 + Math.round(Math.pow(e / 14, 3) * 8), low = e < 10 ? 27 - Math.round(e * .75) : 20 + Math.round((e - 10) * 5); for (let y = top; y <= low; y++) px(x, y, sh(hair, 1 + ((x + (y >> 2)) % 5 === 0 ? 2.1 : 0) + (y < top + 3 && x > 44 && x < 52 ? 3 : 0))); px(x, top - 1, ol); }
    if (mad) [[[34, 14], [27, 6]], [[39, 12], [36, 3]], [[46, 12], [50, 4]], [[51, 14], [58, 8]]].forEach(l => line(l[0], l[1], hair));
    // thin brows, one very high, and narrow eyes
    if (mad) { line([30, 33], [39, 38], hair); line([30, 34], [39, 39], hair); line([54, 33], [45, 38], hair); line([54, 34], [45, 39], hair); } else { line([30, 38], [39, 39], hair); line([45, 37], [49, 32], hair); line([49, 32], [55, 34], hair); line([45, 38], [49, 33], hair); }
    [35, 49].forEach(x => { if (blink) { line([x - 4, 43], [x + 4, 43], ol); return; } oval(x, 43, 4, mad ? 3 : 2, [248, 246, 226]); oval(x + (mad ? 0 : -1), 43, 1.4, 1.8, [86, 120, 60]); px(x + (mad ? 0 : -1), 43, [14, 14, 14]); line([x - 4, mad ? 40 : 41], [x + 4, mad ? 40 : 41], ol); line([x - 3, 46], [x + 3, 46], dark); line([x - 2, 48], [x + 2, 48], sh(skin, .84)); });
    // long sharp nose, pencil mustache, and a smile with one gold tooth
    line([42, 43], [43, 51], sh(skin, 1.12)); line([40, 44], [40, 50], sh(skin, .84)); poly([[40, 49], [45, 52], [40, 53]], sh(skin, 1.04)); line([39, 53], [45, 53], dark); line([41, 55], [33, 57], hair); line([43, 55], [51, 57], hair); px(32, 56, hair); px(52, 56, hair);
    if (mad) { for (let x = -6; x <= 6; x++) { px(42 + x, 59 + Math.round(x * x / 16), ol); px(42 + x, 60 + Math.round(x * x / 16), x % 3 ? [246, 242, 226] : ol); px(42 + x, 61 + Math.round(x * x / 16), ol); } } else { for (let x = -7; x <= 8; x++) { const y = 60 - Math.round((x + 2) * (x + 2) / 30) - (x > 4 ? 1 : 0); px(42 + x, y - 1, ol); px(42 + x, y, x % 3 ? x === 2 || x === 1 ? gold : [248, 244, 228] : ol); px(42 + x, y + 1, x === 1 || x === 2 ? gold : [226, 220, 200]); px(42 + x, y + 2, ol); } line([51, 55], [52, 58], dark); }
    // the biggest telephone money can buy
    if (!mad) { for (let y = 30; y < 62; y++) for (let x = 60; x < 69; x++) px(x, y, x === 60 || x === 68 || y === 30 || y === 61 ? ol : y > 42 && y < 56 && x % 3 === 0 && y % 3 === 0 ? [250, 236, 170] : sh(gold, .8 + (x - 60) / 9 * .35)); for (let y = 12; y < 30; y++) { px(66, y, ol); px(67, y, [120, 112, 100]); } oval(66, 66, 6, 5, ol); oval(66, 66, 5, 4, sh(skin, .95)); [62, 65, 68].forEach(x => line([x, 64], [x, 68], dark)); poly([[61, 70], [71, 70], [76, 82], [64, 84]], sh(suit, 1.3)); oval(69, 67, 1.6, 1.6, [80, 200, 130]); }
  });
}
FACES.rival = skimpFace;

// ---- his page in the Office ----
function raceBars(p) {
  const r = S.rv, m = mine(), d = el('div', 'meter'); [[`${S.name}`, m, 0], [hisPark(), Math.round(r.done === 2 ? 100 : r.lab), 1]].forEach(([n, v, bad]) => { const i = el('i'), b = el('b', bad ? 'red' : ''); b.style.width = v + '%'; i.append(b); d.append(el('span', '', n), i, el('span', bad ? 'red' : '', v)); }); p.append(el('h3', '', 'The race for the T. rex'), d);
  table(p, [['You', stage(m)], [skimp(), stage(r.done === 2 ? 100 : r.lab), r.lab > m]]);
}
function rivalPage(p) {
  const r = S.rv; if (r.met < 0) return p.append(el('p', '', 'There\'s an island to the east with a lot of trucks on it. Nobody knows whose they are yet.'));
  const face = el('div', 'says'), t = el('div'); t.append(el('b', '', `${RV().name}, ${hisPark()}`), el('p', '', r.hired ? 'He runs the restrooms now. They\'re spotless.' : r.done === 1 ? 'He was second.' : r.done ? r.saved ? 'He was first. It didn\'t go the way he planned.' : 'He was first.' : 'He spares every expense.')); face.append(faceOf('rival', r.done && !r.hired), t); p.append(face);
  if (r.race) raceBars(p); if (r.bet) { const c = el('div', 'card'); c.append(el('b', '', 'The bet'), el('p', '', `${r.bet.t.charAt(0).toUpperCase() + r.bet.t.slice(1)} by ${when(r.bet.due)}, for ${usd(r.bet.sum)}. Right now: ${people(Math.round(BETS[r.bet.k].now()))}.`)); p.append(c); }
  if (!r.done) table(p, [['Your guests a day', people(Q.guests)], ['His, according to him', people(hisClaim())], ['His, really', scouted() ? people(hisReal()) : 'Nobody has counted'], ...(r.ch.open != null ? [(d => ['Guests you lose to him', `${people(d)} a day`, d > 0])(Math.max(0, withoutHim(() => Q.guests) - Q.guests))] : []), ['Bets won and lost', `${r.won} and ${r.lost}`]]);
  if (r.done) return; p.append(el('h3', '', 'What you can do about him'));
  if (r.ad) p.append(thing(ADS[r.ad.k].name, `It's over here, advertising. "${ADS[r.ad.k].slogans[r.ad.s]}."`, 'Deal with it', 0, 0, () => { closeAll(); dealAd(); }));
  ACTS.forEach(a => { const no = a.no && a.no(), w = actWait(a); p.append(thing(a.name, a.info(), no || (w ? `In ${w} month${w > 1 ? 's' : ''}` : short(a.cost)), !!no || w > 0, a.cost, () => { const s = act(a); if (!s) return nope(); panel(); dlg({ from: a.by, title: a.name, text: s, choices: [{ label: 'Good', go1: 1, go: panel }] }); save(); })); });
}

// ---- small purchases ----
function thing(name, info, price, off, cost, go) { // one line you can tap to buy
  const e = el('button', 'it sm' + (off ? ' off' : '')), m = el('div'); m.append(el('b', '', name), el('p', '', info)); e.append(m, el('strong', !off && S.cash < cost ? 'red' : '', price)); e.onclick = () => { click(); if (off) return; if (S.cash < cost) { nope(); return say(`You are ${short(cost - S.cash)} short`); } go(); }; return e;
}
function addRow(b, k, full) {
  if (k === 'paint') return thing(full ? `${DB(b).name}: fresh paint` : 'Fresh paint and thatch', 'It looks shabby. Guests have noticed.', short(paintCost(b)), 0, paintCost(b), () => { repaintIt(b); built(); panel(); restack(); save(); });
  const c = addCost(b, k), g = gain(b, k); return thing(full ? `${DB(b).name}: ${XTRA[k].name.charAt(0).toLowerCase() + XTRA[k].name.slice(1)}` : XTRA[k].name, XTRA[k].info + (g > 300 ? ` About ${short(g)} more a month right now.` : ''), short(c), 0, c, () => { buyAdd(b, k); built(); panel(); restack(); save(); });
}
function addList(p, b) { const L = addable(b).filter(k => k !== 'hedge'); if (shabby(b)) L.unshift('paint'); if (!L.length) return; p.append(el('h3', '', 'Small upgrades')); L.forEach(k => p.append(addRow(b, k))); }
function smallPage(p) {
  const L = ideas(8); p.append(el('p', '', L.length ? 'Little things that don\'t use any land. These would help most right now. Tap any building on the map for its full list.' : 'Nothing small needs doing right now. Tap any building on the map to see what it could have.')); L.forEach(o => p.append(addRow(o.b, o.k, 1)));
}
function decorPicker(p) {
  const s = SEASON[S.m % 12], extra = [0, 1, 2].map(l => { const k = S.decor, q = Q; S.decor = l; const n = figure().net; S.decor = k; Q = q; return n; }); figure(); const d = extra[S.decor] - extra[0];
  stepper(p, `Decorations: ${s[0].toLowerCase()}`, S.decor ? `${usd(decorCost(S.decor))} a month. ${d >= 0 ? `This month they bring in ${short(d)} more than they cost.` : `This month they cost ${short(-d)} more than they bring in.`} October and December pay best.` : 'None. They change with the time of year and bring a few more guests, most of all in October and December.', ['None', 'Some', 'Everywhere'], S.decor, i => { S.decor = i; restack(); });
}
