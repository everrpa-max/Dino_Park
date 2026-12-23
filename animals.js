// Chief Vet Sis and the animal wellbeing page.
function sis(blink) {
  return sprite('sis' + blink, 84, 96, 0, 0, () => {
    const skin = hx('#efbea0'), dark = hx('#cc8d70'), ol = [74, 46, 36], hair = hx('#8c5433'), coat = hx('#f2f1ea'), scrub = hx('#3f8577');
    const lock = (x, y, f = 0) => sh(hair, .86 + f + Math.sin(x * 1.1 + y * .8) * .18 + (rn(x, y) - .5) * .14);
    // curly ponytail over one shoulder, drawn first so the coat sits behind it later
    const tail = () => { for (let y = 50; y < 80; y++) { const c = 60 + Math.sin((y - 50) * .42) * 2.2 - (y > 72 ? (y - 72) * .3 : 0), w = y < 54 ? 2 + (y - 50) * .6 : y > 73 ? Math.max(1, 5 - (y - 73) * .7) : 4.6; for (let x = Math.round(c - w); x <= c + w; x++) px(x, y, Math.abs(x - c) > w - .8 ? sh(hair, .55) : lock(x, y, x < c ? .12 : -.04)); } };
    // white vet coat over green scrubs
    poly([[9, 95], [13, 82], [22, 75], [33, 69], [51, 69], [62, 75], [71, 82], [75, 95]], (x, y) => sh(coat, .84 + (x - 9) / 66 * .18 + (rn(x, y) - .5) * .03)); [[[9, 95], [13, 82]], [[13, 82], [22, 75]], [[22, 75], [33, 69]], [[51, 69], [62, 75]], [[62, 75], [71, 82]], [[71, 82], [75, 95]]].forEach(l => line(l[0], l[1], ol));
    poly([[32, 68], [34, 95], [50, 95], [52, 68]], (x, y) => sh(scrub, .88 + (x - 32) / 20 * .2 + (rn(x, y) - .5) * .05)); poly([[36, 58], [36, 69], [42, 77], [48, 69], [48, 58]], (x, y) => sh(skin, y < 66 ? .76 : .92)); line([35, 68], [42, 78], sh(scrub, .66)); line([49, 68], [42, 78], sh(scrub, .66));
    poly([[33, 68], [26, 76], [31, 81], [34, 95], [36, 95], [35, 74]], sh(coat, .9)); poly([[51, 68], [58, 76], [53, 81], [50, 95], [48, 95], [49, 74]], sh(coat, 1.04)); [[[26, 76], [31, 81]], [[31, 81], [34, 95]], [[58, 76], [53, 81]], [[53, 81], [50, 95]]].forEach(l => line(l[0], l[1], [176, 174, 164]));
    // stethoscope
    [[[34, 70], [33, 78]], [[33, 78], [37, 86]], [[50, 70], [51, 78]], [[51, 78], [47, 86]], [[37, 86], [42, 88]], [[47, 86], [42, 88]], [[42, 88], [42, 91]]].forEach(l => { line(l[0], l[1], [44, 48, 54]); line([l[0][0] + 1, l[0][1]], [l[1][0] + 1, l[1][1]], [78, 84, 92]); }); oval(42, 92, 3, 3, [70, 74, 80]); oval(42, 92, 2, 2, [206, 212, 216]);
    line([17, 88], [27, 88], [176, 174, 164]); line([20, 84], [20, 88], [62, 92, 150]); line([23, 85], [23, 88], [190, 70, 60]);
    // ears, round young face
    [[26, 1], [58, -1]].forEach(([x, s]) => { oval(x, 46, 3, 5, ol); oval(x, 46, 2, 4, () => sh(skin, s > 0 ? .88 : 1)); });
    const face = (ex, f) => { for (let y = 26; y <= 64 + ex; y++) { const t = (y - 26) / 38, w = (t < .58 ? 14.4 : 14.4 - Math.pow((t - .58) / .42, 2.2) * 7.2) + ex; for (let x = -Math.round(w); x <= w; x++) px(42 + x, y, f(x / w, t, 42 + x, y)); } };
    face(1, () => ol); face(0, (u, v, x, y) => { const rosy = Math.hypot((Math.abs(x - 42) - 10) / 4, (y - 51) / 3) < 1, b = sh(skin, .94 + u * .09 + (v > .94 ? -.07 : 0)); return rosy ? [b[0] * 1.01, b[1] * .93, b[2] * .92] : b; });
    // auburn hair pulled back, with curls escaping at the sides
    const top = x => 10 + Math.round((1 - Math.sqrt(Math.max(0, 1 - Math.pow((x - 42) / 17.4, 2)))) * 20), low = x => 24 + Math.round(Math.pow(Math.abs(x - 42) / 15, 2.5) * 12) + (x % 5 === 0 ? 1 : 0); for (let x = 25; x <= 59; x++) { px(x, top(x) - 1, ol); for (let y = top(x); y <= low(x); y++) px(x, y, sh(hair, .88 + Math.sin((x - 42) * (1.2 - (y - 10) * .016)) * .15 + (y < top(x) + 4 && Math.abs(x - 42) < 11 ? .24 : 0) + (rn(x, y) - .5) * .1)); if (Math.abs(x - 42) < 13) px(x, low(x) + 1, sh(skin, .82)); }
    for (let y = 32; y < 56; y++) { const a = 26 + Math.sin(y * .75) * 1.4, b = 58 - Math.sin(y * .75 + 1) * 1.4; if (y < 52) [0, 1].forEach(k => px(Math.round(a) - k, y, lock(a - k, y, .08))); if (y < 48) [0, 1].forEach(k => px(Math.round(b) + k, y, lock(b + k, y))); } tail();
    // a pink flower behind the ear
    [[0, -3], [3, -1], [2, 2], [-2, 2], [-3, -1]].forEach(q => oval(57 + q[0], 35 + q[1], 2, 2, (u, v) => sh([232, 142, 164], 1 - v * .14 + u * .05))); oval(57, 35, 1.2, 1.2, [246, 210, 104]); line([61, 38], [63, 41], [84, 130, 72]); px(62, 40, [84, 130, 72]);
    // brows, blue-grey eyes, freckles
    const brow = hx('#85583c'); line([31, 38], [34, 36], brow); line([34, 36], [38, 37], brow); line([53, 38], [50, 36], brow); line([50, 36], [46, 37], brow);
    [35, 49].forEach(x => { if (blink) { line([x - 3, 44], [x + 3, 44], ol); return; } oval(x, 44, 3.4, 3, [252, 251, 248]); oval(x, 44, 1.9, 2.6, [96, 130, 148]); px(x, 44, [24, 30, 36]); px(x, 45, [24, 30, 36]); px(x + 1, 43, [255, 255, 255]); line([x - 2, 41], [x + 2, 41], [92, 58, 44]); line([x - 2, 48], [x + 2, 48], sh(skin, .9)); }); dots([[37, 50], [39, 49], [45, 49], [47, 50], [34, 51], [50, 51]], sh(skin, .86));
    // nose and a big smile
    line([42, 45], [42, 49], sh(skin, 1.07)); line([40, 51], [44, 51], dark); for (let x = -7; x <= 7; x++) { const t = 54 + (Math.abs(x) < 5 ? 1 : 0), l = 59 - Math.round(x * x / 13); for (let y = t; y <= l; y++) px(42 + x, y, y === l ? [198, 112, 100] : [253, 252, 248]); px(42 + x, t - 1, [164, 86, 76]); } dots([[34, 53], [50, 53], [33, 52], [51, 52]], dark); line([40, 62], [44, 62], sh(skin, .88));
  });
}
FACES.vet = sis;

function sisSays(p) { // her main concern, whichever page is showing
  const E = ex().filter(b => S.m >= b.ready && !b.gone); if (!E.length) { const W = ex().filter(b => !b.gone); return adviserSays(p, 'vet', !S.b.some(b => b.k === 'lab') ? 'Get the lab built and I\'ll get everything ready for them.' : W.length ? `The **${DB(W[0]).name}** arrive${W.length > 1 ? '' : 's'} in ${when(W[0].ready)}. Until then I\'m cleaning everything twice.` : 'Pick a dinosaur from the list, then choose its spot on the map. The first few need no research.'); }
  const low = E.slice().sort((a, b) => well(a) - well(b))[0], avg = E.reduce((a, b) => a + well(b), 0) / E.length, sick = E.filter(b => b.back);
  const say = sick.length ? `The ${DEF[sick[0].k].name} ${sick.length > 1 ? 'and others are' : 'is'} being treated. Please don't rush me.` : !hasVet() ? 'I\'m working out of a supply closet. With a proper clinic I could catch things before they get serious.' : mod('feed') < 1 ? 'I\'ve looked at what the new supplier is sending us. I wouldn\'t eat it either.' : S.diet === 0 ? 'They aren\'t getting enough to eat, or enough of the right things. You can see it in how they move.' : well(low) < 55 ? `I'm worried about the ${DB(low).name}. ${low.nerv ? 'It can see a predator from its paddock. It won\'t settle until one of them moves.' : 'It needs time, and better food.'}` : avg > 68 ? 'They\'re doing really well. When animals feel this safe, sometimes there are eggs.' : 'Everyone is healthy. They could be happier.';
  adviserSays(p, 'vet', say);
}
function careFor(p) {
  if (ex().some(canVisit)) p.append(jobRow('feed'));
  const E = ex().filter(b => S.m >= b.ready && !b.gone); if (!E.length) return p.append(el('p', '', 'Once an exhibit opens, you can see how its animals are doing here.')); const m = el('div', 'meter'); E.slice().sort((a, b) => well(a) - well(b)).forEach(b => { const i = el('i'), c = el('b', well(b) < 40 ? 'red' : ''); c.style.width = well(b) + '%'; i.append(c); m.append(el('span', '', `${DB(b).name}, ${heads(b)}${oldOnes(b) ? ' (one is old)' : ''}`), i, el('span', well(b) < 40 ? 'red' : '', Math.round(well(b)))); }); p.append(m);
  const feed = E.reduce((a, b) => a + DB(b).up * herdUp(b), 0); p.append(el('p', 'note', ['Feeding: the cheapest that will keep them alive.', 'Feeding: a sensible diet and regular checkups.', 'Feeding: fresh food, variety, and keepers with time for each animal.'][S.diet]), btn('How the park is run', openTab('office', 'policy')));
  p.append(el('p', 'note', 'Contented animals live longer, and their eggs refill the herd for free. Neglected ones die young.'));
}
