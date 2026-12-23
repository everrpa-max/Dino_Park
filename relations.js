// PR Officer Mom and the guest relations page.
function mom(blink) {
  return sprite('mom' + blink, 84, 96, 0, 0, () => {
    const skin = hx('#e8b597'), dark = hx('#c08468'), ol = [66, 42, 36], hair = hx('#3b2a22'), plum = hx('#7d5578'), cream = hx('#f3ead8');
    const strand = (x, y, f = 0) => sh(hair, .84 + f + Math.sin(x * .9 + y * .35) * .14 + (rn(x, y) - .5) * .12);
    // hair gathered behind the neck
    for (let y = 44; y < 66; y++) { const w = y < 56 ? 5 : 5 - (y - 56) * .4; for (let x = 0; x < w; x++) { px(56 + x - (y > 54 ? 1 : 0), y, strand(x, y, -.1)); } }
    // plum jacket, cream blouse, name badge
    poly([[8, 95], [12, 81], [21, 73], [33, 67], [51, 67], [63, 73], [72, 81], [76, 95]], (x, y) => sh(plum, .82 + (x - 8) / 68 * .32 + (rn(x, y) - .5) * .05)); [[[8, 95], [12, 81]], [[12, 81], [21, 73]], [[21, 73], [33, 67]], [[51, 67], [63, 73]], [[63, 73], [72, 81]], [[72, 81], [76, 95]]].forEach(l => line(l[0], l[1], ol));
    poly([[33, 66], [42, 92], [51, 66]], (x, y) => sh(cream, .94 + (x - 33) / 18 * .08)); poly([[36, 56], [36, 67], [42, 75], [48, 67], [48, 56]], (x, y) => sh(skin, y < 65 ? .74 : .9)); line([36, 67], [42, 75], sh(cream, .74)); line([48, 67], [42, 75], sh(cream, .74));
    poly([[33, 66], [27, 74], [33, 78], [31, 81], [42, 95], [42, 91], [36, 74]], sh(plum, .82)); poly([[51, 66], [57, 74], [51, 78], [53, 81], [42, 95], [42, 91], [48, 74]], sh(plum, 1.18)); line([27, 74], [33, 78], sh(plum, .58)); line([31, 81], [42, 95], sh(plum, .58)); line([57, 74], [51, 78], sh(plum, .74)); line([53, 81], [42, 95], sh(plum, .74));
    for (let y = 84; y < 89; y++) for (let x = 57; x < 68; x++) px(x, y, y === 84 || y === 88 || x === 57 || x === 67 ? [176, 132, 44] : y === 86 && x > 58 && x < 66 && x % 4 ? [120, 88, 34] : [240, 206, 112]);
    // ears with small studs, then a slim face
    [[27, 1], [57, -1]].forEach(([x, s]) => { oval(x, 45, 3, 5, ol); oval(x, 45, 2, 4, () => sh(skin, s > 0 ? .86 : 1)); px(x, 50, [246, 238, 214]); px(x, 51, [206, 182, 120]); });
    const face = (ex, f) => { for (let y = 24; y <= 65 + ex; y++) { const t = (y - 24) / 41, w = (t < .5 ? 13.4 : 13.4 - Math.pow((t - .5) / .5, 2.1) * 8) + ex; for (let x = -Math.round(w); x <= w; x++) px(42 + x, y, f(x / w, t, 42 + x, y)); } };
    face(1, () => ol); face(0, (u, v, x, y) => { const blush = Math.hypot((Math.abs(x - 42) - 9) / 4, (y - 50) / 3) < 1 ? [1.02, .96, .95] : [1, 1, 1], b = sh(skin, .94 + u * .1 + (v > .94 ? -.08 : 0)); return b.map((c, i) => c * blush[i]); });
    // dark hair drawn back from a high hairline, a few loose wisps
    const top = x => 8 + Math.round((1 - Math.sqrt(Math.max(0, 1 - Math.pow((x - 42) / 16.8, 2)))) * 20), low = x => 23 + Math.round(Math.pow(Math.abs(x - 42) / 14, 2.6) * 13); for (let x = 26; x <= 58; x++) { px(x, top(x) - 1, ol); for (let y = top(x); y <= low(x); y++) { const d = Math.abs(x - 42) / 16; px(x, y, sh(hair, .86 + Math.sin((x - 42) * (1.1 - (y - 12) * .012)) * .14 + (y < top(x) + 4 && d < .7 ? .28 : 0) + (rn(x, y) - .5) * .1)); } if (Math.abs(x - 42) < 12) px(x, low(x) + 1, sh(skin, .8)); }
    for (let y = 30; y < 41; y++) { px(27, y, strand(27, y)); px(28, y, y < 37 ? strand(28, y) : null); px(57, y, strand(57, y)); px(56, y, y < 37 ? strand(56, y) : null); } [[[28, 38], [26, 47]], [[26, 47], [27, 55]], [[57, 39], [59, 48]], [[59, 48], [58, 54]]].forEach(l => line(l[0], l[1], sh(hair, 1.1)));
    // sunglasses pushed up on the head
    [[35, 14], [49, 14]].forEach(([x, y]) => { oval(x, y, 6.2, 3.8, [112, 76, 44]); oval(x, y, 4.9, 2.7, (u, v) => sh([92, 76, 70], .8 + v * -.3 + u * .14)); line([x - 2, y - 1], [x, y - 2], [196, 184, 172]); }); line([40, 13], [44, 13], [112, 76, 44]); line([29, 15], [27, 23], [60, 42, 30]); line([55, 15], [57, 23], [60, 42, 30]);
    // arched brows, dark eyes with lashes
    const brow = hx('#4a352a'); line([31, 36], [34, 34], brow); line([34, 34], [38, 35], brow); line([53, 36], [50, 34], brow); line([50, 34], [46, 35], brow); line([33, 35], [36, 35], brow); line([51, 35], [48, 35], brow);
    [35, 49].forEach((x, i) => { if (blink) { line([x - 3, 43], [x + 3, 43], ol); return; } oval(x, 42, 3.4, 2.9, [252, 249, 245]); oval(x, 42, 1.9, 2.5, [84, 54, 36]); px(x, 42, [24, 16, 14]); px(x, 43, [24, 16, 14]); px(x + 1, 41, [255, 255, 255]); line([x - 2, 39], [x + 2, 39], [48, 32, 26]); px(i ? x + 3 : x - 3, 40, [48, 32, 26]); line([x - 2, 46], [x + 2, 46], sh(skin, .9)); });
    // nose, wide smile
    line([42, 42], [42, 48], sh(skin, 1.1)); line([40, 50], [44, 50], dark); px(39, 49, dark); px(45, 49, dark); for (let x = -7; x <= 7; x++) { const t = 53 + (Math.abs(x) < 5 ? 1 : 0), l = 58 - Math.round(x * x / 12); for (let y = t; y <= l; y++) px(42 + x, y, y >= l - 1 ? [196, 92, 92] : [253, 251, 247]); px(42 + x, t - 1, [172, 74, 78]); } [[34, 52], [50, 52], [33, 51], [51, 51]].forEach(q => px(...q, dark)); line([40, 61], [44, 61], sh(skin, .86));
  });
}
FACES.press = mom;

// What to fix first, taken from the same points that make up guest satisfaction.
const FIXES = {
  'Something to see': 'They\'ve seen everything we have in an afternoon. A new kind of animal would give them a reason to stay, and to come back.', Restrooms: 'The line for the restrooms is the first thing people mention. It\'s cheap to fix, so let\'s fix it.', Food: 'People are leaving hungry. Hungry people write letters.',
  'Pleasant surroundings': 'It\'s a lot of fences and not much else. A Fossil Garden or two would make it a nicer place to spend a day.', Service: 'We could look after people better. They remember how they were treated long after they\'ve forgotten the price.', 'Value for money': 'They feel overcharged. One bad surprise at the gate spoils the whole day.',
  'Ugly buildings in view': 'Guests can see the generators and depots. Nobody came here for those. Anything within two squares of an exhibit or a guest building is in view. Tap one and move it somewhere quieter.', 'Shabby buildings': 'Some of our buildings are looking tired. A coat of paint is cheaper than an apology.', 'Aircraft noise': 'The aircraft are loud, and I\'m hearing about it from everyone.', 'Turned away at the ferry': 'We\'re turning families away at the dock. They won\'t try twice.', 'Power shortages': 'The lights keep going out. That isn\'t charming, it\'s alarming.', 'Too few rangers about': 'Guests keep asking where all the rangers are. I\'d like a better answer.'
};
function roomTrade(r) { const stay = .045 * Math.exp(1 - Math.max(.4, r / Q.roomFair)), n = Math.min(Q.rooms, Q.guests * stay); return { n, want: Q.guests * stay, left: n * 30 * r }; }
const openYet = () => ex().some(b => S.m >= b.ready);
function momSays(p) { // the one thing most worth fixing, whichever page is showing
  if (!openYet()) { const w = S.b.some(b => DB(b).wc), f = S.b.some(b => DB(b).food); return adviserSays(p, 'press', w && f ? 'Restrooms and food, done. Now we wait for the ferry.' : `No guests yet, so no complaints. Let\'s have ${!w && !f ? '**Restrooms** and a **Food Kiosk**' : !w ? '**Restrooms**' : 'a **Food Kiosk**'} ready before they get here.`); }
  const worst = Q.why.slice().sort((a, b) => (b[2] - b[1]) - (a[2] - a[1]))[0]; adviserSays(p, 'press', worst[2] - worst[1] > 3 ? FIXES[worst[0]] : 'Honestly? They love it here. Keep doing what you\'re doing.');
}
function relations(p) {
  p.append(el('h3', '', `Guest satisfaction: ${openYet() ? Math.round(Q.sat) + ' out of 100' : 'nobody to ask yet'}`)); if (openYet()) { const dir = Q.sat - S.rep; p.append(el('p', '', `Your reputation is ${Math.round(S.rep)} and ${Math.abs(dir) < 2 ? 'holding steady' : dir > 0 ? 'rising' : 'falling'}. It slowly follows satisfaction, and it decides how many people come.`));
  const m = el('div', 'meter'); Q.why.filter(w => w[2] || w[1]).forEach(w => { const i = el('i'), b = el('b', w[1] < 0 ? 'red' : ''); b.style.width = Math.min(100, Math.abs(w[1]) / (w[2] || 20) * 100) + '%'; i.append(b); m.append(el('span', '', w[0]), i, el('span', w[1] < 0 ? 'red' : '', (w[1] > 0 ? '+' : '') + Math.round(w[1]))); }); p.append(m); }
  p.append(el('p', 'note', ['Service: fewer staff and longer waits.', 'Service: friendly and competent.', 'Service: more staff, better trained.'][S.service]), btn('How the park is run', openTab('office', 'policy')));
  decorPicker(p);
  if (Q.rooms) {
    const t = roomTrade(S.room), up = roomTrade(S.room + 10), dn = roomTrade(Math.max(20, S.room - 10)), hint = t.want > Q.rooms * 1.02 ? 'We\'re full and still turning people away. That\'s the moment to put the rate up.' : up.left > t.left * 1.004 ? 'We could ask a little more. We\'d lose a few bookings and still come out ahead.' : dn.left > t.left * 1.004 ? 'Too many empty beds. An empty room earns nothing tonight, and you can\'t sell tonight again tomorrow.' : 'That\'s about the right rate for now.';
    p.append(el('h3', '', `Lagoon Lodge: $${S.room} a night`)); table(p, [['Rooms filled', `${Math.round(t.n)} of ${Q.rooms}`, t.n < Q.rooms * .5], ['Income from rooms', `${usd(t.left)}/mo`]]); const r = el('div', 'seg');[-25, -5, 5, 25].forEach(n => r.append(btn((n > 0 ? '+$' : '-$') + Math.abs(n), () => { S.room = clamp(S.room + n, 20, 900); figure(); panel(); save(); }))); p.append(r, el('p', '', hint));
  }
}
