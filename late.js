// The late game: what a rich park is for. Megaprojects to build without land, a yearly world ranking that money alone can't win,
// and the investors' price for leaving. Loaded after shows.js. rules.js calls megaFig from figure(), and megaTurn and rankTurn from the month.

// ---- megaprojects: years to build, paid month by month, and they can go wrong on the way ----
const MEGA = [
  { k: 'mono', name: 'The Monorail', cost: 90 * M, mo: 30, up: 180 * K, lift: 1.08, nice: 10, cat: 2, info: 'A track on pillars over the whole island. Guests ride above the paddocks instead of walking between them. About 8% more people want to come, and the park is a lot pleasanter.',
    slip: ['The pillars on the north side are sinking into the jungle.', 'The cars arrived. They are the wrong width for the track.', 'A pillar went up through the middle of a paddock fence.'] },
  { k: 'inst', name: 'Dinosaur Research Institute', cost: 120 * M, mo: 36, up: 300 * K, cat: 0, info: 'Laboratories, a teaching hospital and three hundred scientists. Research takes a quarter less time, and the animals are looked after better every month.',
    slip: ['The scientists want a bigger lab. They have drawn it on the wall.', 'The sterile wing is not sterile. Something has been living in it.', 'The microscopes went to Skimp Kingdom by mistake. They are not coming back.'] },
  { k: 'resort', name: 'Harbor Resort', cost: 160 * M, mo: 36, up: 900 * K, rooms: 1200, lift: 1.04, cat: 4, info: 'A twelve-story hotel on the harbor, with 1,200 rooms at the Lodge\'s rate. People stay longer, and the papers write about the view.',
    slip: ['The ninth floor is two feet lower on one side.', 'The marble came from the wrong quarry. It is pink.', 'A storm took the scaffolding off the east face.'] },
  { k: 'lagoon', name: 'Plesiosaur Lagoon', cost: 240 * M, mo: 48, up: 1.6 * M, draw: 4500, cat: 3, need: () => S.b.some(b => b.k === 'lab' && b.lv >= 2), needs: 'Needs the Embryo Nursery in your Genetics Lab.', info: 'A walled sea pen off the coast, with an underwater gallery. Long-necked sea reptiles, which nobody alive has seen swim. It draws like a T. rex and takes no land at all.',
    slip: ['The sea wall leaks. Fish are getting in. Worse, something might get out.', 'The gallery glass cracked in testing. It was supposed to be impossible.', 'The first hatchlings won\'t go near the water.'] }
];
const megaOf = k => MEGA.find(m => m.k === k), megaS = () => S.mega || (S.mega = {}), megaOn = k => !!(megaS()[k] && megaS()[k].open);
const megaBuilding = () => Object.keys(megaS()).filter(k => !megaS()[k].open);
function megaFig(q) { // called from figure(): what the open ones add, and what the ones going up cost this month. Returns the lift in demand
  let lift = 1; q.mega = 0; const D = megaS();
  Object.keys(D).forEach(k => { const m = megaOf(k), d = D[k]; if (d.open) { if (S.m < (d.shut || 0)) return; q.up += m.up; q.draw += m.draw || 0; q.nice += m.nice || 0; q.rooms += m.rooms || 0; lift *= m.lift || 1; } else if (!d.stall) q.mega += d.per; });
  return lift;
}
function megaWork() { // every month: the ones going up move on, if they were paid
  if (megaOn('inst')) ex().forEach(b => { if (!b.gone) b.well = Math.min(100, well(b) + 1); }); /* the Institute's vets */
  const D = megaS(); Object.keys(D).forEach(k => { const m = megaOf(k), d = D[k]; if (d.open) return;
    if (S.cash < d.per * 2) { if (!d.stall) { d.stall = 1; news('money', `Work on the ${m.name} has stopped: we can't pay the builders this month. It starts again when the money's there.`, 1); } return; }
    if (d.stall) { d.stall = 0; news('money', `The builders are back on the ${m.name}.`); }
    d.paid += d.per; if (--d.left > 0) return;
    d.open = S.m; const bad = d.flaw && R() < 1 - .65 ** d.flaw; if (bad) { d.shut = S.m + 4; rep(-4); } else rep(5); figure();
    ask({ from: bad ? 'works' : 'press', big: 1, title: bad ? 'Opening night' : 'It\'s open', head: { title: bad ? `${m.name} opens, then closes` : `${m.name} opens`, sub: bad ? 'The corners that were cut have been found' : `${short(d.paid)} and ${Math.round((S.m - d.at) / 12 * 10) / 10} years later`, pic: m.k === 'lagoon' ? 'boat' : m.k === 'resort' ? 'land' : 'cash' },
      text: bad ? [`The ${m.name} opened this month, and had to close the same week. The shortcuts we took while it was going up all failed at once.`, 'It will be shut for four months while it is put right. The papers have noticed.'] : [`The ${m.name} is open. ${m.info}`], choices: [{ label: 'Back to the park', go1: 1 }] });
  });
}
function megaTurn() { // at most one problem a month, on something that has been going up for a while
  const D = megaS(), k = megaBuilding().find(k => !D[k].stall && S.m - D[k].at >= 6 && S.m - (D[k].slipAt ?? D[k].at) >= 10 && D[k].left > 3); if (!k || (D[k].slips && R() > .35)) return false; /* the first problem always comes, once it's six months in */
  const m = megaOf(k), d = D[k]; d.slipAt = S.m; const why = m.slip[(d.slips = (d.slips || 0) + 1) % m.slip.length], fix = Math.round(m.cost * .1 / 1e5) * 1e5;
  ask({ from: 'works', title: `The ${m.name}`, head: { title: `Trouble at the ${m.name}`, sub: why, pic: 'crate', memo: 1 }, text: [why, `Putting it right properly costs ${short(fix)}. Or we lose six months, or we make do and hope.`], choices: [
    { label: 'Put it right', note: `Costs ${short(fix)} now`, go() { spend(fix); d.paid += fix; return 'Fixed properly. The builders seemed surprised to be asked.'; } },
    { label: 'Take the extra time', note: '6 months later, and the crews cost more while they wait', go() { const rest = d.per * d.left * 1.05; d.left += 6; d.per = Math.round(rest / d.left); return 'The schedule moved. The crews moved slower to match.'; } },
    { label: 'Make do', note: 'No cost and no delay. For now', go() { d.flaw = (d.flaw || 0) + 1; return 'It\'ll do. Everybody agreed not to write down how.'; } }] });
  return true;
}
function megaPage(p) { // Guests, Projects
  p.append(el('p', '', 'Projects too big for one season, and they take no land. Each is paid month by month while it goes up, and takes years. If the money runs short the builders stop until it comes back. Things will go wrong along the way.'));
  const D = megaS(); MEGA.forEach(m => { const d = D[m.k];
    if (d && d.open) return p.append(el('p', 'note', `${m.name}: open since ${when(d.open)}${S.m < (d.shut || 0) ? `, closed for repairs until ${when(d.shut)}` : ''}. Costs ${short(m.up)} a month to run.`));
    if (d) return p.append(el('p', 'note', `${m.name}: ${d.stall ? 'stopped, waiting for money' : 'going up'}. ${d.left} month${d.left > 1 ? 's' : ''} of work left at ${short(d.per)} a month. ${short(d.paid)} spent so far${d.flaw ? `. Corners cut: ${d.flaw}` : ''}.`));
    const no = m.need && !m.need() ? m.needs : megaBuilding().length >= 2 ? 'Two at a time is all the builders can take.' : '';
    p.append(thing(m.name, `${no ? no + ' ' : ''}${m.info} ${m.mo} months, at about ${short(m.cost / m.mo)} a month. Running it costs ${short(m.up)} a month once it's open.`, short(m.cost), !!no, Math.round(m.cost / m.mo * 2), () => { D[m.k] = { at: S.m, left: m.mo, per: Math.round(m.cost / m.mo), paid: 0 }; news('money', `Work has started on the ${m.name}. It should open in ${when(S.m + m.mo)}.`); figure(); if (typeof restack === 'function') restack(); panel(); bar(); save(); }));
  });
}

// ---- the world's greatest destinations: judged every January. We're up against Paris, so the top of the list is brutal ----
const WORLD = [['Paris', 95], ['Rome', 94], ['The Great Wall of China', 93], ['The Taj Mahal', 92], ['The Pyramids of Giza', 92], ['The Grand Canyon', 91], ['Machu Picchu', 90], ['Kyoto', 89], ['Venice', 89], ['London', 88], ['Petra', 87], ['New York City', 87], ['Angkor Wat', 86], ['Niagara Falls', 85], ['Mount Fuji', 84], ['Santorini', 84], ['The Sydney Opera House', 83], ['Iguazu Falls', 83], ['Disney World', 82], ['Las Vegas', 80]];
const ODDITY = ['The World\'s Largest Ball of Twine, Kansas', 'Carhenge, Nebraska', 'A concrete dinosaur beside Highway 10', 'The Mystery Spot, California', 'A forty-foot fiberglass hot dog, Ohio', 'The World\'s Biggest Rubber Band Ball', 'A gas station shaped like a teapot'];
const hash = (a, b) => { const n = Math.sin(a * 91.7 + b * 47.3) * 9341.7; return n - Math.floor(n); };
const RANK_CATS = ['Animals', 'Safety', 'Guests', 'Variety', 'Fame'];
const since = (L, n) => (L || []).filter(m => S.m - m < n).length;
const nth = n => n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
function myMarks() { // out of 20 each. The megaprojects lift one each
  const c = [clamp((avgWell() - 40) / 2, 0, 20), clamp(20 - 5 * since(S.esc, 24) - 8 * since(S.deadAt, 24), 0, 20), clamp((Q.sat - 40) / 2.5, 0, 20), clamp(kindsOpen() * 1.8, 0, 20), clamp((S.rep - 30) / 3, 0, 20)];
  MEGA.forEach(m => { if (megaOn(m.k)) c[m.cat] = Math.min(20, c[m.cat] + 3); }); return c.map(x => Math.round(x));
}
function rankList(y) { // y: the year being judged. Every year one roadside oddity gets a run of good press and sneaks up the list
  const L = WORLD.map(([n, b], i) => ({ n, s: Math.round(b + (hash(i, y) - .5) * 3) })), odd = ODDITY[Math.floor(hash(77, y) * ODDITY.length)];
  L.push({ n: odd, s: Math.round(79 + hash(78, y) * 11), odd: 1 }); L.sort((a, b) => b.s - a.s); const floor = L[L.length - 1].s;
  const at = v => { const above = L.filter(x => x.s > v).length; return v >= floor ? above + 1 : L.length + 1 + Math.round((floor - v) * 2.5); }; /* below every name on the list there are a great many other places */
  const me = myMarks(), mine = me.reduce((a, x) => a + x, 0), pl = at(mine); if (mine >= floor) L.splice(pl - 1, 0, { n: S.name || 'Your park', s: mine, me: 1 });
  const sk = !S.rv.done && S.rv.met != null && S.rv.met >= 0 ? Math.round(Math.min(82, 52 + 1.3 * (y - 1990) + (hash(9, y) - .5) * 6)) : null;
  return { y, L, marks: me, pl, odd, mine, sk: sk == null ? null : at(sk) + (sk < mine ? 1 : 0) };
}
const rankS = () => S.rank || (S.rank = { hist: [] }), lastRank = () => { const h = rankS().hist; return h[h.length - 1]; }, myPlace = r => !r ? 0 : r.pl || r.L.findIndex(x => x.me) + 1;
const bestPlace = () => rankS().hist.reduce((a, r) => Math.min(a, myPlace(r)), 999), topRun = () => { let n = 0; for (const r of rankS().hist.slice().reverse()) { if (myPlace(r) === 1) n++; else break; } return n; };
function rankTurn() { // early in the year, once the papers have been mentioned
  const y = START_YEAR + Math.floor(S.m / 12) - 1; if (S.m < 12 || S.m % 12 > 3 || !S.intro || !S.intro.rank || rankS().y >= y || S.lastAsk === S.m) return false; /* January, or the first quiet month after it */ const R0 = rankS(); R0.y = y; const r = rankList(y); R0.hist.push(r); if (R0.hist.length > 25) R0.hist.shift();
  const pl = myPlace(r), i = r.L.findIndex(x => x.me), top = r.L[0], above = i > 0 ? r.L[i - 1] : null, below = i >= 0 ? r.L[i + 1] : null, low = r.marks.indexOf(Math.min(...r.marks)), run = topRun(), oi = r.L.findIndex(x => x.odd) + 1; rep(pl === 1 ? 4 : pl <= 10 ? 2 : 0);
  ask({ from: 'press', big: 1, title: `The ${r.y} list`, head: { title: pl === 1 ? (run > 1 ? `Greatest place on Earth, ${run} years running` : `Greater than ${r.L[1].n}`) : pl <= 10 ? `${nth(pl)} greatest place on Earth` : `${nth(pl)} in the world`, sub: pl === 1 ? 'Named the world\'s greatest destination' : above && below ? `Just behind ${above.n}, just ahead of ${below.n}` : above ? `Just behind ${above.n}` : `${top.n} is first again`, pic: 'land' },
    text: [`The World's Greatest Destinations for ${r.y} are out. We came ${nth(pl)}, with ${r.marks.reduce((a, x) => a + x, 0)} points out of 100. ${top.me ? '' : `${top.n} is first, with ${top.s}.`}`, oi <= 12 && !r.L[oi - 1].me ? `${r.odd} came ${nth(oi)}. Nobody can explain it.` : '', r.sk ? `${YOURS.rival.park} came ${nth(r.sk)}.${r.sk > pl ? ' Somebody should frame that.' : ''}` : '', `They marked us lowest on ${RANK_CATS[low].toLowerCase()}: ${r.marks[low]} of 20.`].filter(Boolean), choices: [{ label: 'See the list', go() { if (typeof openTab === 'function') openTab('office', 'rank')(); } }, { label: 'Back to the park', go1: 1 }] });
  return true;
}
const RANK_TIP = ['Contented animals: room, a vet, good feed, no predators next door.', 'No escapes and nobody hurt, two years running. Every incident costs marks for two years.', 'Happy guests: food, restrooms, somewhere pleasant, a fair price.', 'Different kinds on show. Eleven kinds is full marks.', 'Reputation. It comes slowly from good years, and goes fast.'];
function rankPage(p) { // Office, Rankings
  const r = lastRank(), now = myMarks(); p.append(el('p', '', 'Every January a travel magazine ranks the greatest places on Earth to visit, out of 100. Paris, Rome, the Pyramids. For a park they judge five things, twenty marks each: animals, safety, guests, variety and fame.'));
  if (r) { const pl = myPlace(r), rows = r.L.slice(0, 10).map((x, j) => [`${j + 1}. ${x.n}`, `${x.s}`, false]); const oi = r.L.findIndex(x => x.odd) + 1, more = []; if (pl > 10) more.push([pl, S.name || 'Your park', r.mine ?? r.marks.reduce((a, x) => a + x, 0)]); if (r.sk) more.push([r.sk, YOURS.rival.park, '']); if (oi > 10) more.push([oi, r.L[oi - 1].n, r.L[oi - 1].s]); more.sort((a, b) => a[0] - b[0]).forEach((x, j) => { if (!j || x[0] > more[j - 1][0] + 1) rows.push(['…', '', false]); rows.push([`${x[0]}. ${x[1]}`, `${x[2]}`, false]); }); p.append(el('h3', '', `${r.y}: ${nth(pl)} in the world`)); table(p, rows); } else p.append(el('p', 'note', 'The first list comes out in January.'));
  p.append(el('h3', '', 'If they judged us today')); table(p, RANK_CATS.map((c, i) => [c, `${now[i]} of 20`, now[i] < 12]).concat([['Total', `${now.reduce((a, x) => a + x, 0)} of 100`, false]]));
  const low = now.indexOf(Math.min(...now)); p.append(el('p', 'note', `Weakest: ${RANK_CATS[low].toLowerCase()}. ${RANK_TIP[low]}${Object.keys(megaS()).length ? '' : ' Each megaproject also adds 3 marks to one of these.'} The top ten takes about 87. First place takes more than Paris.`));
}

// ---- the investors' price for leaving. Each will sell the last of their share only on one condition ----
const LAST = {
  stone: () => kindsOpen() >= 8 ? '' : `He'll sell the last of it when eight kinds are on show. You have ${kindsOpen()}.`,
  fern: () => avgWell() >= 75 ? '' : `She'll sell the last of it when the animals' wellbeing averages 75. It's ${Math.round(avgWell())}.`,
  max: () => { const n = S.m - Math.max(-1, ...(S.esc || [])); return n >= 24 ? '' : `He'll sell the last of it after two years without an escape. It's been ${Math.min(n, S.m)} months.`; },
  toby: () => S.b.some(b => b.k === 'trex' && S.m >= b.ready) ? '' : 'He\'ll sell the last of it once the T. rex is open. You promised.',
  sewell: () => ''
};
const BYE = {
  stone: 'Dr. Stone has sold back the last of his share. He asked to keep visiting the small ones, on weekdays, when it\'s quiet.',
  fern: 'Dr. Meadows has sold back the last of her share. She left a fern on your desk. It will outlive the park.',
  max: 'Dr. Entropy has sold back the last of his share. He says the odds were always that you\'d buy him out eventually.',
  sewell: 'Mr. Sewell has sold back the last of his share, and billed you for the meeting where he did it.',
  toby: 'Toby has sold back the last of his share. He asked to keep the certificate. He\'s having it framed.'
};
const lastBlock = (k, f) => LAST[k] && f >= stakeOf(k) - .001 ? LAST[k]() : '';
const backFrom = k => { const i = S.inv[k]; if (!i || !ABOUT[k]) return 0; return Math.min(2.4, 1.3 + i.mood / 200 + .03 * Math.max(0, S.m - i.since) / 12 + (k === 'sewell' ? .3 : 0)); }; // the happier they are, the longer they've held it, the more it costs
