// Who gets along with whom. Every pair of people on the island has a small chance of becoming something:
// friends, a fan and their hero, rivals, a grudge, a feud, or two people up to something. Most pairs never do.
// A person's ties add up to a mood, and their mood moves their own part of the park. Certain shapes in the web set off rarer things.
// None of it is listed anywhere in the game. The player finds out from what people do, and from what they come and say.
// No drawing here except the page at the bottom, so automated players live with it too.
const KIN4 = ['money', 'rangers', 'vet', 'press'], TIE_ORDER = KIN4.concat(['guy', 'raptor', 'stone', 'fern', 'max', 'sewell', 'toby', 'rival']);
const tieBox = () => S.ties || (S.ties = { p: {}, done: {}, sore: [], last: -99 });
const tieCast = () => KIN4.concat(S.eng.on ? ['guy'] : [], S.seen.helper || !S.eng.on ? ['raptor'] : [], S.rv.met >= 0 && !S.rv.done ? ['rival'] : [], holders());
const tieKind = k => KIN4.includes(k) ? 'kin' : k === 'guy' ? 'eng' : k === 'raptor' ? 'kid' : k === 'rival' ? 'riv' : 'inv';
const tieN = k => k === 'guy' ? YOURS.advisers.works.replace(/^Chief Engineer /, '') : k === 'raptor' ? YOURS.successor : k === 'rival' ? YOURS.rival.name : YOURS.short[k] || { stone: 'Dr. Stone', fern: 'Dr. Meadows', max: 'Dr. Entropy', sewell: 'Mr. Sewell', toby: 'Toby' }[k];
const tieTeller = (...x) => ['press', 'rangers', 'money', 'vet'].find(k => !x.includes(k)) || 'press'; // a family member who saw it and wasn't part of it
const tieFace = k => k === 'guy' ? 'works' : k === 'raptor' ? (S.eng.on ? 'via:raptor' : 'works') : k, tieFix = o => { const m = /^via:(.*)/.exec(o.from); if (m) { o.from = tieTeller(m[1]); o.text = `${tieN(m[1])} asked me to read you this. "${o.text}"`; } return o; }, tieKey = (a, b) => TIE_ORDER.indexOf(a) < TIE_ORDER.indexOf(b) ? a + ' ' + b : b + ' ' + a;
const tieOf = (a, b) => tieBox().p[tieKey(a, b)], tieLive = () => { const C = tieCast(); return Object.entries(tieBox().p).map(([k, t]) => { const [a, b] = k.split(' '); return { k, a, b, t }; }).filter(o => o.t.st !== '?' && o.t.st !== 'none' && C.includes(o.a) && C.includes(o.b)); };

// ---- the odds. Columns: friends, a admires b, b admires a, rivals, a resents b, b resents a, feud, up to something ----
// a is whoever comes first in TIE_ORDER. Whatever is left over is "nothing much", which is nearly always the biggest share.
const TIE_ODDS = {
  'kin kin': [.10, .02, .02, .08, .012, .012, .006, .05], 'kin eng': [.06, .01, .02, .05, .04, .03, .02, .03], 'kin kid': [.07, .01, .08, .01, .02, .01, .004, .03], 'eng kid': [.09, .02, .10, .02, .05, .03, .01, .05],
  'kin inv': [.09, .04, .04, .05, .04, .05, .025, .035], 'eng inv': [.06, .02, .02, .04, .03, .06, .03, .05], 'kid inv': [.08, .06, .03, .01, .01, .03, .005, .02], 'inv inv': [.14, .03, .03, .13, .07, .07, .07, .07],
  'kin riv': [.008, .004, .02, .05, .08, .04, .04, .008], 'eng riv': [.03, .01, .01, .03, .03, .03, .03, .09], 'kid riv': [.01, .01, .004, .004, .03, .04, .01, .02], 'inv riv': [.03, .01, .02, .07, .10, .05, .07, .06]
};
// Some pairs were always more likely to notice each other. Same columns; each number multiplies the odds above.
const TIE_TWIST = {
  'stone toby': [2, 1, 6, 1, 1, 1, .5, 1], 'stone max': [1, 1, 1, 2.5, 1, 1, 2, 1], 'fern sewell': [1, 1, 1, 1, 3, 1, 2.5, 1], 'max sewell': [1, 1, 1, 1.5, 1, 3, 1, 1], 'vet fern': [3, 1, 1, 1, 1, 1, 1, 1], 'vet stone': [1.5, 1, 1, 1, 1, 1, 1, 1],
  'money sewell': [2, 1, 1, 1, 1, 1, 1, 2.5], 'money max': [1, 1, 1, 2.5, 1, 1, 1, 1], 'rangers toby': [1, 1, 5, 1, 1, 1, 1, 1], 'rangers max': [1, 1, 1, 1, 3, 1, 1, 1], 'press stone': [1, 1, 1, 1, 1, 3, 1, 1], 'press toby': [2, 1, 1, 1, 1, 1, 1, 1],
  'guy max': [2.5, 1, 1, 1, 1, 1, 1, 1], 'guy sewell': [1, 1, 1, 1, 1, 3, 1, 1], 'raptor toby': [4, 1, 1, 1, 1, 1, 1, 1], 'rangers raptor': [1, 1, 3, 1, 1, 1, 1, 1], 'vet raptor': [2, 1, 1, 1, 1, 1, 1, 1], 'money guy': [1, 1, 1, 1, 2.5, 1, 1, 1],
  'sewell rival': [1, 1, 1, 1, 1, 1, 1, 3], 'toby rival': [1, 1, 1, 1, 1, 3, 2, 1], 'money rival': [1, 1, 1, 3, 1, 1, 1, 1], 'press rival': [1, 1, 4, 1, 1, 1, 1, 1], 'stone rival': [1, 1, 1, 1, 2.5, 1, 1, 1]
};
const TIE_ST = ['friends', 'fan', 'fan', 'rivals', 'grudge', 'grudge', 'feud', 'plot'];
function tieOdds(a, b) { // a before b in TIE_ORDER
  const w = TIE_ODDS[tieKind(a) + ' ' + tieKind(b)].slice(), x = TIE_TWIST[a + ' ' + b]; if (x) x.forEach((v, i) => w[i] *= v);
  if (tieKind(a) === 'inv' && tieKind(b) === 'inv') { // it matters who was let in first
    const H = holders().sort((p, q) => S.inv[p].since - S.inv[q].since || FIVE.indexOf(p) - FIVE.indexOf(q)), ia = H.indexOf(a), ib = H.indexOf(b), aFirst = ia < ib, old = aFirst ? 4 : 5, young = aFirst ? 2 : 1;
    w[old] *= 1.7; w[young] *= 1.5; if (Math.abs(ia - ib) === 1) w[3] *= 1.6; if (Math.min(ia, ib) === 0) w[old] *= 1.3; if (Math.abs(S.inv[a].since - S.inv[b].since) <= 12) w[7] *= 1.8;
    const before = (p, q) => H.indexOf(p) < H.indexOf(q), has = (p, q) => (a === p && b === q);
    if (has('stone', 'toby') && before('toby', 'stone')) { w[3] *= 3; w[2] *= .4; } if (has('max', 'sewell')) { if (before('sewell', 'max')) w[5] *= 2; else w[3] *= 2; } if (H[0] === 'fern' && (a === 'fern' || b === 'fern')) w[0] *= 1.6;
  }
  const sum = w.reduce((x, y) => x + y, 0); return sum > .7 ? w.map(v => v * .7 / sum) : w; // nothing much is always possible
}
// One pair of each kind in a whole game. Every pair's feelings are weighed against every other pair's, and only the strongest becomes a story.
const TIE_COLS = { friends: [0], fan: [1, 2], rivals: [3], grudge: [4, 5], feud: [6], plot: [7] }, tieOne = () => tieBox().one || (tieBox().one = {}), tieFree = (st, k) => !tieOne()[st] || tieOne()[st] === k;
function tieIntense(a, b, col) { // 0 to 1: how strongly these two feel it. What the people around them feel counts, and somebody with a story already is less likely to get another
  const P = tiePull(a, b).P, warm = col <= 2, busy = tieLive().filter(o => [o.a, o.b].some(k => k === a || k === b)).length; return Math.pow(R(), 1 / (20 * tieOdds(a, b)[col] * (1 + Math.max(0, warm ? P : col === 3 || col === 7 ? 0 : -P)) * Math.pow(.35, busy)));
}
function tieChoose() { // every so often, the next kind of story finds its two people
  const T = tieBox(); if (!T.due) { // a new game, or a save from when there could be many of each: keep the strongest
    const L = tieLive(); L.forEach(o => { const c = TIE_COLS[o.t.st]; o.t.i = tieOdds(o.a, o.b)[c[1] && o.t.from === o.b ? c[1] : c[0]]; }); L.sort((x, y) => y.t.i - x.t.i).forEach(o => { if (tieFree(o.t.st, o.k)) tieOne()[o.t.st] = o.k; else tieEnd(o.t); });
    const mix = l => l.sort(() => R() - .5); T.due = {}; let at = S.m + 8 + ri(8); mix(['friends', 'fan', 'rivals']).concat(mix(['grudge', 'plot', 'feud'])).forEach(st => { if (tieOne()[st]) return; T.due[st] = at; at += 12 + ri(9); }); }
  const st = Object.keys(T.due).find(st => !tieOne()[st] && S.m >= T.due[st]); if (!st) return; const C = tieCast(); let best = null;
  for (let i = 0; i < C.length; i++) for (let j = i + 1; j < C.length; j++) { const k = tieKey(C[i], C[j]), [a, b] = k.split(' '), t = T.p[k]; if (t && t.st !== '?' && t.st !== 'none') continue; TIE_COLS[st].forEach(col => { const v = tieIntense(a, b, col); if (!best || v > best.v) best = { a, b, k, col, v }; }); }
  if (best) { tieOne()[st] = best.k; const t = T.p[best.k] = { st: '?', i: best.v }; tieRoll(best.a, best.b, t, best.col); }
}
function tieRoll(a, b, t, i) { // these two are now this to each other
  t.st = TIE_ST[i]; t.m = S.m; t.ev = 0; delete t.from; if (i === 1 || i === 4) t.from = a; if (i === 2 || i === 5) t.from = b;
  if (tieKind(a) === 'inv' && tieKind(b) === 'inv') t.first = S.inv[a].since <= S.inv[b].since ? a : b; if (t.st === 'plot') t.due = S.m + 6 + ri(9); else tieTell(a, b, t);
}
// ---- how they show it ----
const TIE_NICE = {
  money: [n => `does ${n}'s expense forms without being asked`, n => `explained compound interest to ${n}, who had asked`], rangers: [n => `saves ${n} a seat on the morning patrol`, n => `lent ${n} the good binoculars`], vet: [n => `lets ${n} hold the smallest hatchlings`, n => `named a hatchling after ${n}`],
  press: [n => `gets ${n}'s good side into every photograph`, n => `put ${n} on the front of the staff newsletter`], guy: [n => `fixed ${n}'s desk lamp. It's now extremely bright`, n => `gave ${n} a key that opens most things`], raptor: [n => `brings ${n} coffee, and most of it is still in the cup`, n => `learned how ${n} takes coffee, and has got it right once`],
  stone: [n => `mails ${n} rocks. Good ones`, n => `showed ${n} his favorite fossil. It took two hours`], fern: [n => `sent ${n} a plant that can't be killed`, n => `is teaching ${n} the Latin names of the weeds`], max: [n => `worked out ${n}'s odds and kept them to himself, which is kind, for him`, n => `told ${n} they were statistically unlikely, and meant it warmly`],
  sewell: [n => `reads ${n}'s contracts for free. He says that's never happened before`, n => `shook ${n}'s hand, and didn't wipe his own afterwards`], toby: [n => `made ${n} a card with a Stegosaurus on it`, n => `saved ${n} half a sandwich`], rival: [n => `sends ${n} fruit baskets with his own face on the ribbon`, n => `offered ${n} a job, a car and a small lake`]
};
const TIE_MEAN = {
  money: [n => `has started checking ${n}'s lunch receipts`, n => `sent ${n} a bill for a borrowed pencil`], rangers: [n => `keeps forgetting to radio ${n}`, n => `gave ${n} the radio with the flat battery`], vet: [n => `told ${n} that the animals can smell fear, and didn't blink`, n => `has started washing her hands after talking to ${n}`],
  press: [n => `left ${n} out of the brochure. Twice`, n => `spelled ${n}'s name wrong in the newsletter, a different way each time`], guy: [n => `changed ${n}'s door code to something rude`, n => `"fixed" ${n}'s chair. It leans now`], raptor: [n => `hides when ${n} comes in. He hid before, but now it's on purpose`, n => `left the room when ${n} came in, by the window`],
  stone: [n => `calls ${n} "the tourist"`, n => `corrected the way ${n} says "Diplodocus", at lunch, twice`], fern: [n => `has named a fungus after ${n}`, n => `moved every plant out of ${n}'s office`], max: [n => `sends ${n} a daily estimate of how wrong they are`, n => `drew a graph of ${n}'s mistakes and pinned it up`],
  sewell: [n => `has sent ${n} a letter. It has footnotes`, n => `asked ${n} to put that in writing. All of it`], toby: [n => `keeps correcting ${n}'s dinosaur facts. In front of people`, n => `drew ${n} as a Compsognathus. A small one`], rival: [n => `put ${n}'s face on a dartboard in his lobby, and mailed a picture of it`, n => `bought the billboard outside ${n}'s window`]
};
const TIE_HABIT = { money: 'hums while he counts', rangers: 'whistles on the radio', vet: 'leaves her boots in the corridor', press: 'says "going forward"', guy: 'borrows things and gives back different things', raptor: 'says sorry to doors', stone: 'gets dust on everything', fern: 'talks to the plants and waits for an answer', max: 'says "interesting" when something breaks', sewell: 'reads the small print out loud', toby: 'asks "why" eleven times in a row', rival: 'breathes' };
const TIE_OVER_WHAT = ['terrible jokes', 'fishing', 'a very long game of chess', 'crosswords', 'soup']; // what two friends have in common
const TIE_SKILL = { money: 'making a dollar last', rangers: 'staying calm around things with teeth', vet: 'understanding animals', press: 'handling reporters', guy: 'fixing machines', raptor: 'getting away from things quickly', stone: 'reading rocks', fern: 'growing things', max: 'arithmetic', sewell: 'reading the small print', toby: 'dinosaur facts', rival: 'selling tickets' }; // what an admirer admires: always the work
const cap1 = s => s.charAt(0).toUpperCase() + s.slice(1);
const TIE_OVER = ['who makes the better coffee', 'a chess game that has lasted a month', 'whose part of the park has the better numbers', 'who can name more dinosaurs', 'the island\'s only good stapler', 'a crossword'];
function tieTell(a, b, t) { // nobody announces anything. People just start behaving differently, and somebody notices
  if (t.st === 'none' || (t.tells || 0) >= 2) return; t.tells = (t.tells || 0) + 1; /* twice at most, and never the same words */ const first = !t.told, A = tieN(a), B = tieN(b), f = t.from, o = f === a ? b : a, F = tieN(f), O = tieN(o), n9 = t.v = t.v == null ? ri(2) : 1 - t.v, v = k => TIE_NICE[k][n9], w = k => TIE_MEAN[k][n9], was = !t.told && t.first && t.first === (f || t.first) ? ` ${tieN(t.first)} was here first, and mentions it.` : ''; if (t.st === 'rivals' && !t.over) t.over = pick(TIE_OVER);
  const s = t.st === 'friends' ? ((t.s = t.s == null ? ri(2) : n9 ? t.s : 1 - t.s) ? `${A} ${v(a)(B)}.` : `${B} ${v(b)(A)}.`) + (first ? ` They've become good friends, mostly over ${pick(TIE_OVER_WHAT)}.` : '') : t.st === 'fan' ? (first ? `${F} has decided that ${O} is the best there is at ${TIE_SKILL[o]}, and wants to be that good one day. ${F} has started taking notes.` : `${F} asked ${O} for advice again, about ${TIE_SKILL[o]}. The notebook is nearly full, and ${F}'s own work is getting better.`) : t.st === 'rivals' ? (t.told ? `${A} and ${B} are still competing over ${t.over}. Each of them says they're winning.` : `${A} and ${B} have started competing over ${t.over}. Nobody remembers who started it.${was}`)
    : t.st === 'grudge' ? `${F} ${w(f)(O)}.${t.told ? '' : ` ${O} has no idea why.`}${was}` : `${A} ${w(a)(B)}. ${B} ${w(b)(A)}.${was}`;
  t.told = 1; news('press', s, t.st === 'feud');
}
// ---- moods ----
// Friends and rivals lift a person; being resented, or feuding, wears them down. With Skimp it runs differently: a grudge against him is good for work.
function tieMood(k) {
  const T = tieBox(); let m = 0; tieLive().forEach(({ a, b, t }) => { if (a !== k && b !== k) return; const o = a === k ? b : a, riv = o === 'rival', me = k === 'rival';
    if (t.st === 'friends') m += riv ? -1 : 1; else if (t.st === 'rivals') m += riv ? 1 : me ? .5 : 1.2; else if (t.st === 'fan') m += t.from === k ? .3 : .7; else if (t.st === 'grudge') m += t.from === k ? (riv ? .6 : -.3) : me ? -.3 : -1; else if (t.st === 'feud') m += riv ? -.5 : me ? -1 : -1.5; });
  T.sore.forEach(s => { if (s.k === k && s.till > S.m) m += s.v; }); if (T.club && T.club.includes(k)) m += .5; if (T.heart === k) m += 1; return clamp(m + petMood(k), -2.5, 2.5);
}
const tieSore = (k, v, mo) => tieBox().sore.push({ k, v, till: S.m + mo }), tieChief = () => S.eng.on ? 'guy' : 'raptor';
let TIE_PULL = .004; // how easily people fall in and out with each other: more so as the goals run out
function tiesWork() { // every month, quietly
  TIE_PULL = TIE_PULL0 * (1 + 2 * drama());
  if (S.noTies) return; const T = tieBox(), C = tieCast(); T.sore = T.sore.filter(s => s.till > S.m);
  Object.keys(T.p).forEach(k => { const [a, b] = k.split(' '); if (!C.includes(a) || !C.includes(b)) delete T.p[k]; }); if (T.club && !T.club.every(k => C.includes(k))) T.club = null; if (T.heart && !C.includes(T.heart)) T.heart = null;
  tieChoose();
  petsWork(); tieSpread(); if (R() < .12) { const Q9 = tieLive().filter(o => o.t.st !== 'plot' && S.m - o.t.m > 5); const mine = C.filter(k => petOf(k) && S.m - petOf(k).m > 5); if (mine.length && (!Q9.length || R() < .4)) { const k = pick(mine); petTell(k, petOf(k)); } else if (Q9.length) { const o = pick(Q9); tieTell(o.a, o.b, o.t); } } // now and then it shows again
  S.mods = S.mods.filter(m => !m.tie); const put = (k, f) => { if (Math.abs(f - 1) > .0005) S.mods.push({ k, f, till: S.m + 1, tie: 1 }); }, M = k => C.includes(k) ? tieMood(k) : 0;
  /* moods no longer nudge anybody's department out of sight. What people feel shows in what they do, and in investors' goodwill, which is on the page */
  holders().forEach(k => { const m = M(k); if (m) feel(k, .25 * m); });
  tieQuiet();
}
const tieEnd = t => { t.st = 'none'; t.at = S.m + 24 + ri(24); delete t.from; delete t.end; delete t.due; t.known = 0; delete t.told; delete t.tells; delete t.over; }, tieSet = (t, st, from) => { const k = Object.keys(tieBox().p).find(k => tieBox().p[k] === t); if (k && !tieFree(st, k)) return tieEnd(t); /* that story belongs to two other people */ if (k) tieOne()[st] = k; delete t.told; delete t.tells; t.st = st; t.m = S.m; t.ev = 0; t.known = 1; delete t.end; delete t.due; if (from) t.from = from; else delete t.from; };
// ---- people and dinosaurs. The same idea, but one-sided: we only ever hear the person's half of it ----
// It can be a kind that's in the park or one that isn't yet. Most people take to some animal or other, mildly, and it passes.
// How strongly is a number from 0 to 1, and it is nearly always small. A feeling strong enough to put money or a promise behind is rare.
// Mild ones still matter: two people who feel the same about an animal drift together, two who don't drift apart, and feelings are catching.
const PET_ODDS = k => ({ kin: .5, eng: .45, kid: .6, riv: .4, inv: .8 })[tieKind(k)], PET_ST = ['adore', 'fear', 'grudge', 'suspect'], petName = k => DEF[k].name.replace(' Aviary', ''), petA = d => (/^[AEIOU]/.test(d) ? 'an ' : 'a ') + d;
const petI = who => clamp(Math.pow(R(), tieInv(who) ? 6 : 7) + .05, .05, 1), petTier = p => p.i >= .8 ? 2 : p.i >= .45 ? 1 : 0, petCamp = p => p.st === 'adore' ? 1 : -1, tieUp = k => { const s = tieBox().stat || (tieBox().stat = {}); s[k] = (s[k] || 0) + 1; };
// how each person tends to take it: adores, fears, resents, suspects
const PET_FEEL = { money: [2, 1, 3, 2], rangers: [2, .5, 3, 2], vet: [5, .5, 1, 1], press: [3, 2, 2, 1], guy: [3, 1, 2, 1], raptor: [2, 7, .5, 1], stone: [4, .5, 3, 1], fern: [6, .5, .5, 1], max: [1, 1, 1, 6], sewell: [1, 5, 2, 2], toby: [6, 1, 1, 1], rival: [5, 1, 2, 0] };
const petHome = p => ex().find(b => b.k === p.k && !b.gone && S.m >= b.ready), petOf = k => { const p = (tieBox().pet || {})[k]; return p && p.st && p.st !== 'over' ? p : null; };
function petPick(who, st) { // which kind. Some people have a type
  const all = Object.keys(SPECIES), have = all.filter(k => ex().some(b => b.k === k && !b.gone)), not = all.filter(k => !have.includes(k)), here = st === 'suspect' || who === 'rival' || (have.length && R() < .55), L = here ? have : not; if (!L.length) return null;
  const big = k => DEF[k].cost / M, meat = k => DEF[k].meat ? 1 : 0, w = k => who === 'raptor' ? (k === 'raptor' ? 30 : meat(k) * 3 + 1) : who === 'toby' ? (k === 'trex' ? 12 : k === 'raptor' ? 6 : 1) : who === 'stone' ? 1 / (1 + big(k) / 3) + .2 : who === 'fern' ? (meat(k) ? .3 : 2) : who === 'max' || who === 'sewell' ? meat(k) * 3 + 1 : who === 'rival' ? big(k) : who === 'vet' ? 1 / (1 + big(k) / 5) + .3 : who === 'rangers' ? meat(k) * 2 + 1 : 1;
  const talk = Object.values(tieBox().pet || {}).filter(p => p.st && p.st !== 'over').map(p => p.k), w2 = k => w(k) * (talk.includes(k) ? 3 : 1); /* the one everybody is already talking about */
  let r = R() * L.reduce((a, k) => a + w2(k), 0); return L.find(k => (r -= w2(k)) < 0) || L[0];
}
const PET_SAY = { // [when it lives here, when it doesn't]. N is the person, D the kind
  adore: [[(N, D) => `${N} eats lunch at the ${D} fence every day, and shares it.`, (N, D) => `${N} has started saying good morning to the ${D}. It has started looking up.`], [(N, D) => `${N} has a picture of ${petA(D)} on the wall, with the measurements written on it.`, (N, D) => `${N} asked again whether we're getting ${petA(D)}. That's nine times.`]],
  fear: [[(N, D) => `${N} takes the long way round, to keep clear of the ${D}.`, (N, D) => `${N} says the ${D} was looking. It may have been.`], [(N, D) => `${N} read a book about the ${D}, and hasn't slept properly since.`, (N, D) => `${N} asked, casually, whether we're ever getting ${petA(D)}. It wasn't casual.`]],
  grudge: [[(N, D) => `${N} and the ${D} had another staring contest. The ${D} won.`, (N, D) => `The ${D} has ${N}'s hat. It isn't the first hat.`], [(N, D) => `${N} made a short speech at lunch about what's wrong with the ${D}. Nobody had asked.`, (N, D) => `${N} has crossed the ${D} out of the staff dinosaur book. In pen.`]],
  suspect: [[(N, D) => `${N} is sitting by the ${D} fence with a notebook again. The ${D} is sitting on the other side.`, (N, D) => `${N} says the ${D} has been counting the keepers. ${N} has been counting them back.`], []],
  rival: { adore: [(N, D) => `${N} has sent the ${D} a ham, with his card. Again.`, (N, D) => `A man with binoculars has been watching the ${D} from a boat. The boat says SKIMP on the side.`], fear: [(N, D) => `${N}'s blimp now goes the long way round the ${D}.`, (N, D) => `${N} has cancelled his visit. Somebody told him about the ${D}.`], grudge: [(N, D) => `${N} told a newspaper that the ${D} is "overrated."`, (N, D) => `${N}'s lawyers have written to the ${D}. It ate the letter.`] }
};
const PET_MILD = { // a passing interest
  adore: [[(N, D) => `${N} stopped at the ${D} paddock on the way past, and stayed a minute.`, (N, D) => `${N} says the ${D} is "rather good."`], [(N, D) => `${N} was reading about the ${D} at lunch.`, (N, D) => `${N} mentioned the ${D} again. That's twice.`]],
  fear: [[(N, D) => `${N} walks a little faster past the ${D}.`, (N, D) => `${N} asked how high the ${D} fence is. Just asking.`], [(N, D) => `${N} doesn't care for pictures of the ${D}.`, (N, D) => `${N} changed the subject when the ${D} came up.`]],
  grudge: [[(N, D) => `${N} gave the ${D} a look. It gave one back.`, (N, D) => `${N} doesn't think much of the ${D}, and has said so once.`], [(N, D) => `${N} says the ${D} is overrated.`, (N, D) => `${N} skipped the ${D} page in the guidebook.`]],
  suspect: [[(N, D) => `${N} looked at the ${D} for a while, and wrote something down.`, (N, D) => `${N} says there's something about the ${D}.`], []]
};
const PET_WILD = { // it has taken over
  adore: [(N, D) => `${N} has moved a desk to the ${D} paddock, and works there now.`, (N, D) => `${N} has drawn up plans for ${petA(D)} paddock, with measurements, and left them on your desk.`], fear: [(N, D) => `${N} won't come to the island on days the ${D} is fed.`, (N, D) => `${N} checks every ferry for ${petA(D)}. There has never been one.`],
  grudge: [(N, D) => `${N} has written the ${D} a letter of complaint. It's eleven pages.`, (N, D) => `${N} has started a petition against the ${D}. It has one name on it.`], suspect: [(N, D) => `${N} has put a second padlock on the ${D} gate, and kept the key.`, null]
};
function petTell(who, p) { // only the strongest feeling of each sort is news, and no line is used twice in a game
  if (tieCast().some(k => k !== who && petOf(k) && petOf(k).st === p.st && petOf(k).i > p.i)) return; const h = petHome(p) ? 0 : 1, t = petTier(p), U = tieBox().said || (tieBox().said = {}), id = i => [who === 'rival' && t ? 'rival' : '', p.st, h, t, i].join(' '), i0 = p.v == null ? ri(2) : 1 - p.v, i = [i0, 1 - i0].find(i => !U[id(i)]); if (i == null) return; U[id(i)] = 1; p.v = i; const W = t === 2 && i && PET_WILD[p.st][h], L = t === 0 ? PET_MILD[p.st][who === 'rival' ? 0 : h] : who === 'rival' ? PET_SAY.rival[p.st] : PET_SAY[p.st][h], f = W || (L && L[i]); if (f) news('press', f(tieN(who), petName(p.k))); }
const petMood = k => { const p = petOf(k); if (!p) return 0; const here = !!petHome(p), v = p.st === 'adore' ? (here ? .6 : 0) : p.st === 'fear' ? (here ? (p.calm ? -.3 : -.7) : 0) : p.st === 'grudge' ? (here ? -.3 : 0) : .2; return v * (tieInv(k) ? 1.6 : 1) * p.i * 1.15; };
function petsWork() { // every month, quietly
  const T = tieBox(), C = tieCast(), P = T.pet || (T.pet = {}); if (T.petV !== 2) { T.petV = 2; Object.keys(P).forEach(k => { if (P[k].no) delete P[k]; else if (P[k].st && P[k].i == null) P[k].i = .85; }); } Object.keys(P).forEach(k => { if (!C.includes(k)) delete P[k]; });
  C.forEach(who => { let p = P[who]; const inv = tieInv(who), N = tieN(who); if (!p) p = P[who] = R() < PET_ODDS(who) ? { at: S.m + (inv ? 3 + ri(30) : 6 + ri(90)) } : { no: 1, at: S.m + 50 + ri(70) };
    if (p.no || p.st === 'over') { if (p.at == null) p.at = S.m + 30 + ri(60); if (S.m >= p.at) delete P[who]; return; } /* they may take to another one later */
    if (!p.st) { if (S.m < p.at) return; const f = PET_FEEL[who]; let r = R() * f.reduce((a, b) => a + b, 0), i = 0; while (i < 3 && (r -= f[i]) >= 0) i++; const k = petPick(who, PET_ST[i]); if (!k) { p.at = S.m + 12; return; } p.k = k; p.st = PET_ST[i]; p.m = S.m; p.ev = 0; p.i = petI(who); p.had = petHome(p) ? 1 : 0; if (p.st === 'suspect' && !p.had) p.st = 'adore'; T.pets = (T.pets || 0) + 1; tieUp('felt' + petTier(p)); if (p.i >= .8) { p.w = 1; tieUp('wild'); } petTell(who, p); return; }
    if (p.i >= .8 && !p.w) { p.w = 1; tieUp('wild'); tieUp('grew'); } const b = petHome(p), D = petName(p.k), q = p.i * 1.15, loud = p.i >= .45;
    if (b && !p.had) { p.had = 1; // it has arrived
      if (p.st === 'adore') { if (inv) feel(who, 16 * q); tieSore(who, .8 * q, 12); S.mods.push({ k: 'crowd', f: 1 + (inv ? .025 : .01) * q, till: S.m + 12 }); if (p.deal) { S.cash += p.deal.pay; news('money', `${N} has paid ${short(p.deal.pay)} toward the ${D}, as promised, and was at the fence before the paint was dry.`); p.deal = null; } else if (loud) news('press', `${N} was at the ${D} paddock before the paint was dry.`); }
      else if (p.st === 'fear' && p.promise) { p.promise = 0; feel(who, -30); news('money', `You gave ${N} your word that there would never be ${petA(D)} on this island. ${N} has now seen the ${D}.`, 1); }
      else if (p.st === 'fear') { if (inv) feel(who, -10 * q); tieSore(who, -q, 12); if (loud) news('press', `${N} has seen the new ${D}, and is now in the supply cupboard.`); }
      else if (p.st === 'grudge') { if (inv) feel(who, -8 * q); tieSore(who, -.5 * q, 8); if (loud) news('press', `${N} has seen the new ${D}, and said "Hmph," loudly enough for it to hear.`); } }
    else if (!b && p.had) { p.had = 0; if (p.st === 'adore') { if (inv) feel(who, (p.spons ? -35 : -22) * q); tieSore(who, -1.5 * q, 12); if (loud) news('press', `The ${D} is gone. ${N} has heard, and has gone very quiet.`, 1); } else if (p.st !== 'suspect') { if (inv) feel(who, 8 * q); if (loud) news('press', `${N} has heard that the ${D} is gone, and is trying not to look pleased.`); } p.st = 'over'; return; }
    if (p.deal && S.m > p.deal.due) { p.deal = null; feel(who, -12); news('money', `${N} waited for ${petA(D)} as long as agreed. The offer to help pay for one is withdrawn.`, 1); }
    if (b && p.st === 'adore') b.well = clamp(well(b) + (inv ? .8 : .5) * q, 0, 100); else if (b && p.st === 'grudge') b.well = clamp(well(b) - .25 * q, 0, 100); else if (b && p.st === 'suspect') b.cond = Math.min(100, b.cond + (p.chair ? 2 : 1.2) * q); /* somebody is checking that fence every day */
    if (p.i < .45 && S.m - p.m > 24 && (p.i -= .004) < .06) p.st = 'over'; /* a passing fancy passes */
  });
  // feelings are catching. A friend's enthusiasm rubs off; so, out of spite, does the opposite of whatever somebody you can't stand thinks
  C.forEach(a => C.forEach(b => { if (a === b) return; const pb = petOf(b), t = tieOf(a, b); if (!pb || pb.i < .25 || !t) return; const s = t.st === 'friends' || (t.st === 'fan' && t.from === a) ? 1 : t.st === 'feud' || (t.st === 'grudge' && t.from === a) ? -1 : 0; if (!s) return; const pa = petOf(a);
    if (pa) { if (pa.k === pb.k && (petCamp(pa) === petCamp(pb)) === (s > 0)) pa.i = Math.min(Math.max(pa.i, .75), pa.i + PET_EGG); return; } /* they egg each other on, or dig in, but company alone never makes an obsession */
    if (P[a] && P[a].st === 'over' && P[a].k === pb.k) return; if (R() > PET_CATCH * pb.i) return; let st = s > 0 ? pb.st : pb.st === 'adore' ? (a === 'rival' ? 'grudge' : pick(['grudge', 'grudge', 'fear'])) : 'adore'; const p = P[a] = { k: pb.k, st, m: S.m, ev: 0, i: clamp(pb.i * (.4 + R() * .4), .08, .7), from: b }; p.had = petHome(p) ? 1 : 0; if (st === 'suspect' && (!p.had || a === 'rival')) p.st = 'fear'; tieUp(s > 0 ? 'caught' : 'spite'); petTell(a, p); }));
}
const PET_CATCH = .016, PET_EGG = .002;
// ---- the park answers back. What happens to an animal changes how the people who care about it feel about each other ----
function tieTurn(x, y, st, from) { const C = tieCast(); if (x === y || !C.includes(x) || !C.includes(y)) return false; const k = tieKey(x, y), [a, b] = k.split(' '), T = tieBox(), t = T.p[k] || (T.p[k] = { st: 'none', n: 1 }); if (t.st === 'plot' || t.st === 'feud' || (t.st === st && t.from === from) || !tieFree(st, k)) return false;
  if (st === 'grudge' && tieKind(a) === 'kin' && tieKind(b) === 'kin' && R() > .4) return false; tieSet(t, st, from); t.known = 0; tieTell(a, b, t); return true; }
function tieLost(b, why) { // one of them has died
  if (S.noTies || !S.ties) return; tieCast().forEach(who => { const p = petOf(who); if (!p || p.k !== b.k || p.st !== 'adore' || p.i < .25) return; const N = tieN(who), D = petName(b.k);
    if (why === 'old') { tieSore(who, -.8 * p.i, 8); if (p.i >= .45) news('press', `${N} stood at the ${D} fence for a long time today.`); return; }
    tieSore(who, -1.2 * p.i, 12); if (who !== 'vet' && R() < p.i + .15 && tieTurn(who, 'vet', 'grudge', who)) tieUp('blamed'); }); /* it needn't have happened, and somebody was meant to be looking after it */
}
function tieOut(b) { // one of them has got out
  if (S.noTies || !S.ties) return; const C = tieCast(); C.forEach(who => { const p = petOf(who); if (!p || p.k !== b.k) return; const N = tieN(who), D = petName(b.k), loud = p.i >= .45;
    if (p.st === 'suspect') { p.i = Math.min(1, p.i + .1); tieSore(who, .8, 10); news('press', `${N} had said the ${D} was planning something. ${N} hasn't mentioned it since. ${N} hasn't needed to.`); const o = pick(C.filter(k => k !== who && k !== 'rival' && !tieSg(k, who))); if (o && R() < .5 && tieTurn(o, who, 'fan', o)) tieUp('proved'); }
    else if (p.st === 'fear') { p.i = Math.min(1, p.i + .08); p.calm = 0; const x = b.cond < 60 ? tieChief() : 'rangers'; if (who !== x && R() < p.i + .15 && tieTurn(who, x, 'grudge', who)) tieUp('blamed'); }
    else if (p.st === 'grudge') { p.i = Math.min(1, p.i + .06); if (loud) news('press', `${N} said "I told you about that ${D}" to everybody, one at a time.`); }
    else { p.i = Math.min(1, p.i + .02); if (loud) news('press', `${N} says the ${D} only wanted to stretch its legs.`); } });
}
// ---- ties pull on the ties next to them. A friend's friend is easy to like; a friend's enemy is hard to; a shared enemy is a bond ----
// Nothing here says what should come of it. Camps, outcasts and peacemakers turn up by themselves, or don't.
const TIE_PULL0 = .004, tieSg = (a, b) => { const t = tieOf(a, b); return !t ? 0 : t.st === 'friends' || t.st === 'fan' ? 1 : t.st === 'grudge' || t.st === 'feud' ? -1 : 0; };
function tiePull(a, b) { // how hard everything else is pushing these two together (above 0) or apart (below)
  const C = tieCast(), o = { P: 0, via: null, foe: null, pet: null }; for (const c of C) { if (c === a || c === b) continue; const x = tieSg(a, c), y = tieSg(c, b); if (!x || !y) continue; o.P += x * y; if (x > 0 && y > 0) o.via = c; else if (x < 0 && y < 0) o.foe = c; }
  const pa = petOf(a), pb = petOf(b); if (pa && pb && pa.k === pb.k) { o.P += (petCamp(pa) === petCamp(pb) ? 1 : -1) * (pa.i + pb.i); o.pet = pa.k; } return o;
}
function tieSpread() { // every month, quietly
  const T = tieBox(), C = tieCast(); for (let i = 0; i < C.length; i++) for (let j = i + 1; j < C.length; j++) { const k = tieKey(C[i], C[j]), [a, b] = k.split(' '), t = T.p[k]; if (!t || t.st === 'plot' || t.end) continue; const o = tiePull(a, b), P = o.P, n = Math.abs(P); if (n < .3) continue;
    const soft = tieKind(a) === 'kin' && tieKind(b) === 'kin', r = R(), A = tieN(a), B = tieN(b), sg = tieSg(a, b), open = t.st === '?' || t.st === 'none';
    if (open) continue; /* new ties only come from tieChoose, which counts this pull */
    if (sg > 0 && P < 0) { if (r < TIE_PULL * 1.5 * n) { tieUp('cooled'); news('press', `${A} and ${B} don't have lunch together any more. Nobody has said why.`); tieEnd(t); t.at = S.m + 30 + ri(30); } }
    else if (sg < 0 && P > 0) { if (r < TIE_PULL * 2 * n) { tieUp('mended'); news('press', o.foe ? `${A} and ${B} were seen laughing together in the canteen. They were talking about ${tieN(o.foe)}.` : o.via ? `${tieN(o.via)} sat ${A} and ${B} at the same table and went away. They were still there an hour later.` : `${A} and ${B} were found at the ${petName(o.pet)} fence together, not arguing.`); if (o.foe || !o.via) { tieSet(t, 'friends'); t.known = 0; t.told = 1; } else { tieEnd(t); t.at = S.m + 30 + ri(30); } } }
    else if (t.st === 'grudge' && P <= -1.5 && !soft && r < TIE_PULL * n) { tieSet(t, 'feud'); t.known = 0; tieUp('worse'); tieTell(a, b, t); }
  }
}
const PET_NAMES = ['Gerald', 'Duchess', 'Biscuit', 'Mr. Thompson', 'Clementine', 'Pudding'];
function petEvent(who, p) { // they come and say something about it. Investors put money behind it
  const N = tieN(who), D = petName(p.k), b = petHome(p), inv = tieInv(who), from = tieFace(who), glad = v => { if (inv) feel(who, v); else tieSore(who, v / 12, 8); };
  if (who === 'rival') { if (p.st !== 'adore' || !b || p.i < .8) return null; const c = tieCost(1); return { from, title: `About your ${D}`, text: `I'll be plain. I want your ${D}. I've seen it. It has presence. I don't want to buy it. I'm not a monster. I want to borrow it for one season, for ${short(c)}. It'll have its own lake.`, choices: [
    { label: 'It stays here', note: 'He won\'t like it', go() { p.st = 'grudge'; return `"Then I don't want it," said ${N}. "I never did. It's a very ordinary ${D}." He has sent it a card anyway.`; } },
    { label: 'Lend it for a season', note: `Brings in ${money1(c)}. Fewer guests while it's away`, go() { S.cash += c; S.mods.push({ k: 'crowd', f: .96, till: S.m + 6 }); if (S.rv.race) S.rv.lab = Math.min(100, S.rv.lab + 3); p.st = 'over'; return 'It came back in the spring, a little fatter, wearing a small gold collar that says SKIMP. It won\'t let anybody take the collar off.'; } }] }; }
  if (p.st === 'adore' && b && inv && p.i >= .8) { const c = tieCost(.3); return { from, title: `The ${D}`, text: `I've been to see the ${D} four times this month. I don't do that. I'd like to pay for something for it. Better food, a bigger pool, whatever it wants. ${short(c)}. All I ask is a small sign with my name on it.`, choices: [
    { label: 'Put up the sign', note: `Brings in ${money1(c)}. ${N} will take it hard if anything happens to it`, go() { S.cash += c; b.well = Math.min(100, well(b) + 20); p.spons = 1; feel(who, 8); return `The sign says "The ${D}, with thanks to ${N}." ${N} polishes it. The ${D} has been seen looking at it.`; } },
    { label: 'It doesn\'t need a sign', note: `${N} will be hurt`, go() { feel(who, -5); return `"No," said ${N}. "I suppose it doesn't." The visits haven't stopped.`; } }] }; }
  if (p.st === 'adore' && !b) return null; if (p.st === 'adore') { const nm = pick(PET_NAMES); return { from, title: 'It isn\'t about work', text: `Can I ask you something that isn't about work? I'd like to give the ${D} a name. I already have, privately. I'd like it to be official.`, choices: [
    { label: 'Go on, then', note: `${N} will be delighted`, go() { tieSore(who, .5, 12); b.well = Math.min(100, well(b) + 8); return `It's called ${nm} now. It hasn't objected. ${N} has had a small brass plate made, and paid for it.`; } },
    { label: 'We don\'t name them', note: `${N} will mind`, go() { tieSore(who, -.4, 6); return `"Of course," said ${N}. It's still called ${nm}. Only not out loud.`; } }] }; }
  if (p.st === 'adore' && inv && p.i >= .8) { const pay = Math.round(priceOf(p.k) * .3 / 1e4) * 1e4; return { from, title: `Why is there no ${D}?`, text: `Why don't you have ${petA(D)}? I've asked nicely. Now I'm asking with money. Open one within thirty months and I'll pay ${short(pay)} of what it costs.`, choices: [
    { label: 'It\'s a deal', note: `${short(pay)} when it opens. ${N} will be let down if it doesn't`, go() { p.deal = { pay, due: S.m + 30 }; feel(who, 4); return `${N} has marked the date on a calendar, and sent you a copy of the calendar.`; } },
    { label: 'I can\'t promise that', note: `${N} will be disappointed`, go() { feel(who, -4); return `"No," said ${N}. "Well. I'll keep the picture up."`; } }] }; }
  if (p.st === 'fear' && b) { const c = tieCost(.12); return { from, title: 'It looked at me', text: `I walked past the ${D} on Tuesday. It looked at me. Not at the group. At me. I'd like to know what's being done about it.`, choices: [
    { label: 'Strengthen its fence', note: `Costs ${money1(c)}`, go() { if (S.cash < c) { glad(-4); return 'There wasn\'t the money. That didn\'t help.'; } spend(c); b.cond = b.told = 100; b.toldAt = S.m; p.calm = 1; glad(6); return `The ${D} fence is the best one on the island now. ${N} has walked past it twice, quickly.`; } },
    { label: 'Come and meet it properly', note: 'It could go either way', go() { if (R() < .45) { p.st = 'adore'; p.m = S.m; glad(10); return `It sniffed ${N}'s hat, and sneezed, and ${N} laughed. They stood there for an hour. ${N} has asked what it likes to eat.`; } glad(-10); return `It sniffed ${N}'s hat, and kept the hat. ${N} left the island early.`; } },
    { label: 'It looks at everyone', note: `${N} won't like that`, go() { glad(-7); return `"That's worse," said ${N}.`; } }] }; }
  if (p.st === 'fear' && inv && p.i >= .8) return { from, title: `About the ${D}`, text: `I've been reading about the ${D}. I'd like your word that there will never be one on this island. I'd sleep better. I might even be pleasant.`, choices: [
    { label: 'You have my word', note: `${N} will be relieved. Breaking it would be costly`, go() { p.promise = 1; feel(who, 10); return `${N} has written it down, and signed it for you, and put it somewhere safe.`; } },
    { label: 'I can\'t promise that', note: `${N} won't like it`, go() { feel(who, -6); return `"I see," said ${N}, and went quiet for a while.`; } }] };
  if (p.st === 'grudge' && b) { const c = tieCost(.04); return { from, title: 'It\'s done it again', text: `The ${D} has done it again. I'm not going to say what. It knows what.`, choices: [
    { label: 'Put up a screen between them', note: `Costs ${money1(c)}`, go() { if (S.cash < c) return 'There wasn\'t the money for a screen.'; spend(c); p.st = 'over'; glad(4); return `There's a hedge now. ${N} can't see the ${D}, and the ${D} can't see ${N}. Each of them looks at the hedge sometimes.`; } },
    { label: 'Say sorry for it', note: 'It might work', go() { if (R() < .5) { p.st = 'over'; glad(6); return `${N} accepted the apology, formally, and shook your hand. The ${D} wasn't asked.`; } glad(-5); return `"It should say so itself," said ${N}.`; } },
    { label: `Take the ${D}'s side`, note: `${N} won't forget`, go() { glad(-8); return `${N} looked at you for a long time. Then ${N} looked at the ${D}. It was already looking.`; } }] }; }
  if (p.st === 'suspect' && b) return { from, title: 'I\'ve been watching it', text: `I've been watching the ${D}. It tests the fence at the same time every day. Then it looks round to see who noticed. I've written all of it down.`, choices: [
    { label: `Give ${N} a chair by the fence`, note: 'Somebody will be checking that fence every day', go() { p.chair = 1; glad(5); return `${N} found two loose bolts in the first week. The ${D} watched them being tightened.`; } },
    { label: 'It\'s just a dinosaur', note: `${N} won't like that`, go() { glad(-5); p.st = 'over'; return `"That's what it wants you to think," said ${N}, and closed the notebook.`; } }] };
  return null;
}
// ---- things that happen because of one tie. Each returns what to put on the screen ----
const tieCost = f => someCash(f * (1 + drama())), /* the late game puts more money on the table */ tieInv = k => tieKind(k) === 'inv', TIE_THING = ['the good parking space', 'the last office with a window', 'the corner table in the canteen', 'the only golf cart that goes in a straight line'], TIE_BIG = ['the seat at the head of the table', 'whose name goes first on the plaque', 'who gets the helicopter on Fridays'];
const TIE_CONTEST = ['a race around the island in golf carts', 'a dinosaur quiz, with a buzzer', 'a pie-eating contest', 'arm wrestling, best of three', 'a sandcastle competition, with the guests as judges'], TIE_IDEA = ['a night tour by lantern', 'a small museum of things guests have dropped into the paddocks', 'a garden for the staff, behind the generators', 'a film night, shown on the side of the visitor center', 'a guidebook with all the footprints drawn life-size'];
const TIE_EV = {
  feud(a, b, t) {
    const A = tieN(a), B = tieN(b), thing = pick(tieInv(a) || tieInv(b) || b === 'rival' ? TIE_BIG : TIE_THING), c = tieCost(.08), side = (w, l) => () => { tieSet(t, 'grudge', l); tieSore(l, -.6, 8); if (tieInv(l)) feel(l, -8); if (tieInv(w)) feel(w, 5); return `${tieN(w)} was gracious about it for nearly a minute. ${tieN(l)} hasn't said anything, and is saying it very loudly.`; };
    return { from: tieTeller(a, b), title: `${A} or ${B}`, text: `It's about ${thing}. ${A} says it's ${A}'s. ${B} says the same thing, only louder. They've both asked you to decide, and they're both standing right behind me.`, choices: [
      { label: 'Make them share it', note: `Costs ${money1(c)} for a very long dinner`, go() { if (S.cash < c) return 'There wasn\'t the money for dinner. They\'re still back there.'; spend(c); if (R() < .55) { tieSet(t, 'rivals'); return 'They share it now. They keep score of who has had it longer. It isn\'t friendship, but it\'s quieter.'; } tieSore(a, -.4, 6); tieSore(b, -.4, 6); return 'Dinner lasted four hours. Nobody ate. They still aren\'t speaking, and now they aren\'t speaking to you, either.'; } },
      { label: `Give it to ${A}`, note: `${B} won't forget`, go: side(a, b) }, { label: `Give it to ${B}`, note: `${A} won't forget`, go: side(b, a) }] };
  },
  grudge(a, b, t) {
    const f = t.from, o = f === a ? b : a, F = tieN(f), O = tieN(o), c = tieCost(.03);
    if (o === 'rival') return { from: tieFace(f), title: `About ${O}`, text: `I'd like to do something about ${O}. Nothing against the law. It involves his parking space and about four hundred coconuts.`, choices: [
      { label: 'I didn\'t hear that', note: 'Which means yes', go() { t.ev = S.m; if (R() < .55) { rep(3); if (S.rv.race) S.rv.lab = Math.max(0, S.rv.lab - 4); return `It was in the newspaper. ${O} spent a week finding coconuts in things. His people were too busy laughing to get much done.`; } S.mods.push({ k: 'crowd', f: .98, till: S.m + 6 }); return `${O} didn't laugh. He has bought a full page in the mainland paper to say so, and it isn't kind about the park.`; } },
      { label: 'Please don\'t', note: `${F} will sulk`, go() { tieSore(f, -.5, 6); return `"Fine," said ${F}. The coconuts are still in the shed. Nobody's talking about the coconuts.`; } }] };
    return { from: tieFace(f), title: `About ${O}`, text: `I don't like to complain. But ${O} ${TIE_HABIT[o]}, and I can't work like this. I'd like you to do something about it.`, choices: [
      { label: 'Put them on the same ferry', note: `Costs ${money1(c)}. It could go either way`, go() { if (S.cash < c) return 'There wasn\'t the money for the tickets.'; spend(c); const r = R(); if (r < .4) { tieSet(t, 'friends'); return `The ferry broke down for three hours. When it came in, ${F} and ${O} were laughing about something and wouldn't say what. They're friends now. Nobody can explain it.`; } if (r < .65) { tieSet(t, 'feud'); return `The ferry broke down for three hours. Now ${O} can't stand ${F}, either.`; } return 'They sat at opposite ends and looked at the sea. Nothing has changed, but they both got some air.'; } },
      { label: `Have a word with ${O}`, note: `${O} won't enjoy it`, go() { tieSore(o, -.7, 6); if (tieInv(o)) feel(o, -6); if (tieInv(f)) feel(f, 6); if (R() < .5) { tieEnd(t); return `${O} was hurt, and then stopped doing it. ${F} has run out of things to mind.`; } return `${O} was hurt, and is now doing it more quietly. ${F} can still tell.`; } },
      { label: `Tell ${F} to let it go`, note: `${F} won't enjoy it`, go() { tieSore(f, -.7, 6); if (tieInv(f)) feel(f, -7); if (R() < .35) { tieEnd(t); return `${F} thought about it overnight, and let it go. It took some effort. You could hear it.`; } return `"I'll try," said ${F}, who isn't going to.`; } }] };
  },
  rivals(a, b, t) {
    const A = tieN(a), B = tieN(b), what = pick(TIE_CONTEST), c = tieCost(.15);
    return { from: tieTeller(a, b), title: 'A contest', text: `${A} and ${B} want to settle it properly: ${what}. They'd like to do it where the guests can watch.${t.first ? ` ${tieN(t.first)} says whoever was here first should go first.` : ''}`, choices: [
      { label: 'Sell tickets', note: `Brings in about ${money1(c)}. Things could get broken`, go() { S.cash += c; S.mods.push({ k: 'crowd', f: 1.02, till: S.m + 4 }); const w = R() < .5 ? a : b; if (tieInv(w)) feel(w, 6); if (R() < .28 && weakest()) { const x = weakest(); x.cond = Math.max(8, x.cond - 16); return `${tieN(w)} won. The guests loved it. The ${DB(x).name} fence didn't: something went through part of it at speed, and nobody will say what.`; } return `${tieN(w)} won, and has had a small cup engraved. The guests are asking when the next one is.`; } },
      { label: 'Let them, but in private', note: 'They\'ll both be happier for it', go() { tieSore(a, .5, 8); tieSore(b, .5, 8); return 'Nobody will say who won. They both came back grinning, and one of them had sand in their hair.'; } },
      { label: 'No contests', note: 'They\'ll both sulk', go() { tieSore(a, -.6, 6); tieSore(b, -.6, 6); if (R() < .5) { tieEnd(t); return 'That took the fun out of it. They\'ve stopped competing. They\'ve stopped doing much of anything.'; } return 'They\'re doing it anyway, at night. You can hear the buzzer.'; } }] };
  },
  friends(a, b, t) {
    const A = tieN(a), B = tieN(b), c = tieCost(.3), U = tieBox().used || (tieBox().used = []), left = TIE_IDEA.filter(x => !U.includes(x)), idea = pick(left.length ? left : TIE_IDEA); U.push(idea);
    if (b === 'rival') return { from: tieTeller(a, b), title: 'Lunch on the mainland', text: `${A} has lunch with ${B} every other Friday. They talk about fishing. ${B} asks a great many questions about fences for a man who's talking about fishing.`, choices: [
      { label: `Ask ${A} what ${B} lets slip`, note: 'It works both ways', go() { t.ev = S.m; if (S.rv.race) S.rv.lab = Math.max(0, S.rv.lab - 3); return `${A} came back with a napkin covered in notes. ${B} is having trouble with his lab, and now we know which kind.`; } },
      { label: 'Ask them to stop', note: `${A} will mind`, go() { tieEnd(t); tieSore(a, -.6, 8); return `"It was only fishing," said ${A}. The lunches have stopped. So has the fruit.`; } }] };
    return { from: tieTeller(a, b), title: 'They\'ve had an idea', text: `${A} and ${B} have been drawing on napkins. They want to make ${idea}. They've asked me to ask you, because they're both too excited to do it properly.`, choices: [
      { label: 'Pay for it', note: `Costs ${money1(c)}. Guests may like it`, go() { if (S.cash < c) return 'There wasn\'t the money. They\'ve kept the napkins.'; spend(c); S.mods.push({ k: 'crowd', f: 1.025, till: S.m + 12 }); tieSore(a, .5, 12); tieSore(b, .5, 12); return 'It opened on a Saturday. It\'s a little crooked, and the guests like it more for that. They\'ve already started on another napkin.'; } },
      { label: 'Not this year', note: 'No change', go() { rep(1); return 'They\'ve built a very small one anyway, out of things from the workshop. A few guests have found it.'; } }] };
  },
  fan(a, b, t) {
    const f = t.from, o = f === a ? b : a, F = tieN(f), O = tieN(o);
    return { from: tieTeller(a, b), title: `${F} wants to learn`, text: `${F} thinks ${O} is the best there is at ${TIE_SKILL[o]}, and would like a day of lessons. ${F} has brought a notebook. Nobody has asked ${O} yet.`, choices: [
      { label: 'Why not?', note: `${F} will be thrilled`, go() { tieSore(f, .6, 10); if (tieInv(f)) feel(f, 8); if (R() < .3) { tieSore(o, -.5, 6); return `${F} asked a hundred and forty questions before lunch. ${O} is hiding in the generator building, and needs a few days.`; } tieSore(o, .5, 10); return `${O} pretended to mind for about an hour. By the afternoon ${O} was explaining everything twice, in case ${F} had missed some.`; } },
      { label: 'Better not', note: `${F} will be disappointed`, go() { tieSore(f, -.5, 6); if (tieInv(f)) feel(f, -4); return `${F} took it well, and has put the notebook away. For now.`; } }] };
  }
};
function tiePlot(a, b, t) { // what the two of them were really doing
  const A = tieN(a), B = tieN(b), ka = tieKind(a), kb = tieKind(b), ally = b === 'rival' ? a : null; t.known = 1;
  if (ally && t.kept) { tieEnd(t); return { from: ka === 'kin' ? tieFace(a) : tieTeller(a), text: ka === 'kin' ? `You kept me away from the plans, so you may as well know. I was selling ${B} a dinosaur egg. It was a coconut. I'd painted it. He'd have paid well.` : `${A} has stopped ringing ${B}. Nobody has mentioned it.`, choices: [{ label: 'OK', go1: 1 }] }; }
  if (ally && ka === 'kin') { const c = tieCost(.5); S.cash += c; if (S.rv.race) S.rv.lab = Math.max(0, S.rv.lab - 5); tieSet(t, 'grudge', 'rival'); return { from: tieFace(a), title: 'About those phone calls', text: `You may have heard I've been talking to ${B}. It's true. I sold him a dinosaur egg. He paid ${short(c)} for it. It's a coconut. I painted it. The money's in your account, and he's going to be very busy keeping it warm.`, choices: [{ label: 'Well done', go1: 1, go: () => `${B} has found out about the coconut.` }] }; }
  if (ally) { const snitch = tieLive().find(o => (o.t.st === 'grudge' || o.t.st === 'feud') && (o.a === ally || o.b === ally) && o.b !== 'rival' && (o.t.st === 'feud' || o.t.from !== ally)), s = snitch && (snitch.a === ally ? snitch.b : snitch.a);
    if (s) { if (S.rv.race) S.rv.lab = Math.max(0, S.rv.lab - 8); tieSore(ally, -1.2, 12); tieEnd(t); return { from: tieFace(s), title: 'I\'ve been watching', text: `I'm not proud of this. I've been keeping an eye on ${A}, for my own reasons. ${A} has been sending ${B} our plans. I swapped them for last year's canteen menus three weeks ago. ${B} has been building from the menus.`, choices: [{ label: 'Thank you', go1: 1, go: () => `${A} is very sorry, and very quiet. ${B}'s engineers are trying to work out what a "soup of the day" is for.` }] }; }
    if (S.rv.race) S.rv.lab = Math.min(100, S.rv.lab + 8); S.mods.push({ k: 'crowd', f: .97, till: S.m + 8 }); tieEnd(t);
    return { from: 'rangers', title: 'Somebody talked', text: `${B} knew about our next exhibit before our own guests did. He's put it on a billboard, with his name on it. There's only one way he could have known, and ${A} won't look at me.`, choices: [{ label: 'Give them another chance', note: `${A} will work hard to make up for it`, go() { tieSore(ally, .6, 12); return `${A} has promised it won't happen again, and for once sounded like it.`; } }, { label: 'Keep them away from the plans', note: `${A} will resent it`, go() { tieSore(ally, -1, 12); if (tieInv(ally)) feel(ally, -10); return `${A} gets the brochure now, like everybody else.`; } }] }; }
  if (ka === 'kin' && kb === 'kin') { rep(3); KIN4.forEach(k => tieSore(k, .5, 12)); tieSet(t, 'friends'); return { from: tieFace(a), title: 'Close your eyes', text: `${B} and I have been keeping something from you. There's a small bronze plaque by the front gate now. It has your name on it, and a date, and a very small dinosaur. We wanted it to be a surprise. We argued about the dinosaur for a month.`, choices: [{ label: 'Thank you', go1: 1, go: () => 'The guests have started touching the little dinosaur for luck. It\'s already shiny.' }] }; }
  if (ka === 'inv' && kb === 'inv') { if (R() < .5) { const c = tieCost(.6); tieSet(t, 'friends'); return { from: tieFace(a), title: 'We\'ve been talking', text: `${B} and I have been talking, and we agree on something, which worries us both. The park is making money, and we'd like to see a little of it. A one-time payment of ${short(c)}, between the two of us.`, choices: [{ label: 'Pay it', note: `Costs ${money1(c)}`, c, go() { if (S.cash < c) { feel(a, -6); feel(b, -6); return 'There wasn\'t the money. They said they understood, in the way people do when they don\'t.'; } spend(c); feel(a, 7); feel(b, 7); return 'They\'ve taken each other out to dinner with it. You weren\'t invited.'; } }, { label: 'No', note: 'They won\'t like it', go() { feel(a, -13); feel(b, -13); return 'They\'ve taken it badly, and together, which is worse.'; } }] }; }
    ex().forEach(x => { x.cond = Math.min(100, x.cond + 18); x.told = x.cond; x.toldAt = S.m; }); feel(a, 5); feel(b, 5); tieSet(t, 'friends'); return { from: tieFace(a), title: 'We\'ve been talking', text: `${B} and I went behind your back, because we knew you'd say no to spending the money. We've paid a crew to go over every fence on the island. They finished last night. You're welcome. ${B} wants it known that it was his idea, and it wasn't.`, choices: [{ label: 'Thank you', go1: 1 }] }; }
  if (a === 'guy' || b === 'guy') { const o = a === 'guy' ? b : a, O = tieN(o), c = tieCost(.25); tieEnd(t); return { from: 'rangers', title: 'In the generator shed', text: `${tieN('guy')} and ${O} have been selling "genuine dinosaur teeth" to guests out of the generator shed. They're painted bits of fence post. They've sold nine hundred.`, choices: [{ label: 'Shut it down', note: 'They\'ll both sulk', go() { tieSore('guy', -.6, 8); tieSore(o, -.6, 8); rep(1); return 'The shed is a shed again. Somebody has kept the sign.'; } }, { label: 'Put it in the gift shop', note: `Brings in ${money1(c)}. Somebody may complain one day`, go() { S.cash += c; S.evidence = (S.evidence || 0) + .5; return 'They\'re labeled "replica" now, in very small letters. They still sell.'; } }] }; }
  S.mods.push({ k: 'crowd', f: 1.02, till: S.m + 12 }); tieSore(a, .5, 10); tieSore(b, .5, 10); tieSet(t, 'friends'); return { from: tieTeller(a, b), title: 'So that\'s what it was', text: `${A} and ${B} have been building something behind the workshop for months. It's a lookout, up in a tree, with a rope ladder and a telescope. They weren't going to tell anyone. A guest found it, and now there's a line.`, choices: [{ label: 'Let the guests use it', go1: 1, go: () => 'They\'ve added a second telescope, and a rule about shoes.' }] };
}
// ---- shapes in the web. Each of these needs several ties to line up, and happens at most once ----
const tieAnd = l => l.length > 1 ? l.slice(0, -1).join(', ') + ' and ' + l[l.length - 1] : l[0];
const TIE_SHAPES = [
  ['enemy', L => { const C = tieCast(), D = tieBox().done; for (const x of C) { const h = L.filter(o => (o.a === x || o.b === x) && (o.t.st === 'feud' || (o.t.st === 'grudge' && o.t.from !== x))).map(o => o.a === x ? o.b : o.a); if (h.length >= 3 && !D['enemy ' + x]) return { x, h }; } }, ({ x, h }) => {
    const X = tieN(x), H = tieAnd(h.map(tieN)); tieBox().done['enemy ' + x] = S.m;
    if (x === 'rival') { h.forEach(k => tieSore(k, .8, 14)); rep(3); return { from: tieTeller(...h), title: 'Something everyone agrees on', text: `${H} can't agree on lunch. But they've found out that they all feel the same way about ${X}, and it's done wonders. There's a chart on the canteen wall. People are working late on purpose.`, choices: [{ label: 'Leave the chart up', go1: 1, go: () => `Somebody has drawn a small mustache on ${X}'s picture. Everyone denies it. Everyone's pleased.` }] }; }
    if (tieInv(x)) { const sh = Math.min(.05, stakeOf(x)), c = Math.round(value() * sh * .9 / 1e4) * 1e4; return { from: tieFace(x), title: 'I know when I\'m not wanted', text: `I can count. ${H} leave the room when I come in. I didn't put money into this island to eat lunch by myself. Buy back ${pct(sh)} of my share at a fair price, ${short(c)}, and I'll be here less.`, choices: [{ label: 'Buy it back', note: `Costs ${money1(c)}. It's cheaper than usual`, c, go() { if (S.cash < c) { feel(x, -5); return 'There wasn\'t the money. That didn\'t help.'; } spend(c); S.inv[x].share = +(S.inv[x].share - sh).toFixed(2); S.equity = Math.max(0, +(S.equity - sh).toFixed(2)); figure(); return `${X} took the check, and looked a little sorry that you'd said yes.`; } }, { label: 'Stay. I\'ll talk to them', note: `${X} will feel better. The others won't`, go() { feel(x, 12); h.forEach(k => tieSore(k, -.4, 6)); return `You talked to them. They're being polite to ${X} now, which everybody finds exhausting.`; } }] }; }
    const c = tieCost(.1); return { from: tieTeller(x, ...h), title: `Poor ${X}`, text: `${H} have all fallen out with ${X}, separately, for different reasons. ${X} has stopped coming to the canteen, and eats standing up, outdoors, in the rain if there is any.`, choices: [{ label: 'Throw a dinner for everyone', note: `Costs ${money1(c)}`, go() { if (S.cash < c) return 'There wasn\'t the money for a dinner.'; spend(c); const o = L9().find(o => (o.a === x || o.b === x) && (o.t.st === 'feud' || o.t.st === 'grudge')); if (o) tieEnd(o.t); tieSore(x, .8, 10); return `It was awkward until the pudding. Then ${X} told the story about the ladder, and it was all right. One of them has made it up with ${X} for good.`; } }, { label: `Give ${X} a week off`, note: `${X}'s work will suffer for a while`, go() { tieSore(x, -1, 4); tieSore(x, .6, 14); return `${X} went to the mainland and came back with a hat. It's helped more than you'd think.`; } }] };
  }],
  ['club', L => { const F = L.filter(o => o.t.st === 'friends' && o.b !== 'rival'); for (const p of F) for (const q of F) { if (p === q) continue; const sh = [p.a, p.b].find(k => k === q.a || k === q.b); if (!sh) continue; const x = p.a === sh ? p.b : p.a, y = q.a === sh ? q.b : q.a; if (x !== y && F.some(o => tieKey(o.a, o.b) === tieKey(x, y))) return { m: [sh, x, y] }; } }, ({ m }) => {
    const T = tieBox(), nm = pick(['The Tuesday Fossil Club', 'The Low Tide Society', 'The Second Breakfast Committee', 'The Island Kazoo Orchestra']); T.club = m; T.done.club = S.m; S.mods.push({ k: 'crowd', f: 1.015, till: S.m + 18 }); rep(2);
    return { from: tieTeller(...m), title: nm, text: `${tieAnd(m.map(tieN))} are all friends with one another, which doesn't happen often. They've started a club. It's called ${nm}. It meets on the dock. I'm not a member. I've asked.`, choices: [{ label: 'Good for them', go1: 1, go: () => 'Guests have started turning up to watch the meetings. The club has voted to allow it, two to one.' }] };
  }],
  ['games', L => L.filter(o => o.t.st === 'rivals').length >= 3 && {}, () => {
    const T = tieBox(), c = tieCost(.3), n = [...new Set(L9().filter(o => o.t.st === 'rivals').flatMap(o => [o.a, o.b]))]; T.done.games = S.m;
    return { from: 'press', title: 'The Island Games', text: `There are so many contests going on that I've had to make a timetable. ${tieAnd(n.map(tieN))} are all trying to beat somebody. The guests have noticed, and they've started cheering. I say we make it official: one weekend, a real trophy.`, choices: [
      { label: 'Hold the Island Games', note: `Costs ${money1(c)}. Big crowds, and wear on everything`, go() { if (S.cash < c) return 'There wasn\'t the money for a trophy, let alone the rest.'; spend(c); S.mods.push({ k: 'crowd', f: 1.05, till: S.m + 6 }); rep(3); ex().forEach(b => b.cond = Math.max(8, b.cond - 5)); n.forEach(k => tieSore(k, .5, 10)); return `${tieN(pick(n))} won the trophy, and sleeps with it. Every fence on the island has been leaned on by a crowd. It was worth it.`; } },
      { label: 'Keep it small', note: 'No change', go() { return 'They held it anyway, behind the workshop. The trophy is a bucket. It\'s a very respected bucket.'; } }] };
  }],
  ['crossed', L => { const P = L.filter(o => o.t.st === 'plot'); for (const p of P) for (const q of P) { if (p === q) continue; const sh = [p.a, p.b].find(k => k === q.a || k === q.b); if (sh && sh !== 'rival') return { p, q, sh }; } }, ({ p, q, sh }) => {
    const o1 = p.a === sh ? p.b : p.a, o2 = q.a === sh ? q.b : q.a, c = tieCost(.4), bad = o1 === 'rival' || o2 === 'rival'; tieEnd(p.t); tieEnd(q.t); S.cash += c; if (bad && S.rv.race) S.rv.lab = Math.max(0, S.rv.lab - 6); tieSore(sh, -.5, 6);
    return { from: tieTeller(sh, o1, o2), title: 'Two secrets, one person', text: bad ? `You get ${short(c)}. ${tieN(sh)} was planning a surprise party with ${tieN(o1 === 'rival' ? o2 : o1)} and a prank on ${tieN('rival')}, and mailed each of them the wrong plan. ${tieN('rival')} now has the party invitation, and says he's coming. Nobody wants back the money set aside for either one.` : `You get ${short(c)}. ${tieN(sh)} was planning a surprise party with ${tieN(o1)} and a prank with ${tieN(o2)}, and mailed each of them the wrong plan. Both surprises are spoiled, and nobody wants back the money set aside for them.`, choices: [{ label: 'Take it', go1: 1, go: () => `${tieN(sh)} is lying down in a dark room.` }] };
  }],
  ['middle', L => { const D = tieBox().done; for (const f of L.filter(o => o.t.st === 'feud' && !D['mid ' + o.k])) { const c = tieCast().find(k => k !== f.a && k !== f.b && [f.a, f.b].every(x => { const t = tieOf(k, x); return t && t.st === 'friends'; })); if (c) return { f, c }; } }, ({ f, c }) => {
    tieBox().done['mid ' + f.k] = S.m; const A = tieN(f.a), B = tieN(f.b), C = tieN(c);
    return { from: tieFace(c), title: 'I\'m in the middle', text: `I'm friends with ${A}. I'm friends with ${B}. They won't be in a room together, so I eat two lunches. I carry messages. Yesterday's message was "tell them I said nothing." I can't keep this up.`, choices: [
      { label: `Let ${C} sort them out`, note: 'It may work. It may cost a friendship', go() { if (R() < .6) { tieSet(f.t, 'rivals'); tieSore(c, .6, 10); return `${C} put them both in a rowing boat and wouldn't hand over the oars until they'd talked. They're only rivals now. ${C} is very pleased, and a little sunburned.`; } const t = tieOf(c, R() < .5 ? f.a : f.b); tieSet(t, 'grudge', t === tieOf(c, f.a) ? f.a : f.b); tieSore(c, -.6, 8); return `It didn't work, and one of them now blames ${C} for trying. ${C} is down to one lunch.`; } },
      { label: 'Stay out of it', note: `${C} will wear out`, go() { tieSore(c, -1, 10); return `${C} is still carrying messages. Today's was a drawing.`; } }] };
  }],
  ['heart', L => { const D = tieBox().done; for (const x of tieCast()) { if (x === 'rival' || D['heart ' + x] || S.m - (D.heart ?? -99) < 60) continue; const n = L.filter(o => (o.a === x || o.b === x) && (o.t.st === 'friends' || (o.t.st === 'fan' && o.t.from !== x))).length; if (n >= 4) return { x }; } }, ({ x }) => {
    const T = tieBox(), X = tieN(x); T.done['heart ' + x] = T.done.heart = S.m; T.heart = x; let extra = ''; if (tieInv(x) && GIFT[x] && !S.inv[x].gift2) { S.inv[x].gift2 = S.m; extra = ' ' + GIFT[x](); }
    return { from: tieInv(x) ? tieFace(x) : tieTeller(x), title: tieInv(x) ? 'I like it here' : `Everybody likes ${X}`, text: tieInv(x) ? `I didn't expect to like it here. I expected to own some of it. But people keep saving me a chair.${extra}` : `I've been keeping count. More people on this island are fond of ${X} than of anybody else. ${X} doesn't know, and is doing the best work of ${X}'s life without knowing why.`, choices: [{ label: tieInv(x) ? 'We like having you' : 'Don\'t tell them', go1: 1 }] };
  }],
  ['brawl', L => L.filter(o => tieInv(o.a) && tieInv(o.b)).reduce((n, o) => n + (o.t.st === 'feud' ? 2 : o.t.st === 'grudge' ? 1 : 0), 0) >= 4 && !tieBox().done.brawl && {}, () => {
    const F = L9().filter(o => (o.t.st === 'feud' || o.t.st === 'grudge') && tieInv(o.a) && tieInv(o.b)), n = [...new Set(F.flatMap(o => [o.a, o.b]))]; tieBox().done.brawl = S.m; S.trust = clamp(S.trust - 8, 0, 100); n.forEach(k => { S.inv[k].last = S.m + 12; });
    return { from: 'money', title: 'The board meeting', text: `I've sat through a lot of meetings. That one had a thrown bread roll. ${tieAnd(n.map(tieN))} have each voted to ban the others from the island. All of the motions passed. I counted twice.`, choices: [{ label: 'So nobody can come?', go1: 1, go: () => 'None of them will call for a year, in case one of the others picks up. Word has got around, so new investors will be harder to find. But it\'s very quiet.' }] };
  }],
];
const L9 = () => tieLive();
function tieShape(press) { // an unexpected combination has lined up. press: only the ones that stop the game; otherwise only the ones that don't
  const L = tieLive(), T = tieBox(); if (!press) { if (T.whisper) T.whisper = 0; /* the Island Whisper is gone; old saves stop printing it quietly */ }
  for (const o of L.filter(o => o.t.st === 'grudge' || o.t.st === 'feud')) { if (press) break; if (o.b === 'rival' || T.done['ally ' + o.k]) continue; const hates = (k, x) => { const t = tieOf(k, x); return t && k !== x && (t.st === 'feud' || (t.st === 'grudge' && t.from === k)); }, c = tieCast().find(x => x !== o.a && x !== o.b && hates(o.a, x) && hates(o.b, x)); if (c) { T.done['ally ' + o.k] = S.m; tieSet(o.t, 'friends'); news('press', `${tieN(o.a)} and ${tieN(o.b)} were seen laughing together in the canteen. They were talking about ${tieN(c)}.`); break; } }
  for (const [k, test, make] of TIE_SHAPES) { if (k !== 'enemy' && k !== 'middle' && k !== 'heart' && T.done[k] != null && (k !== 'games' || S.m - T.done.games < 70)) continue; const hit = test(L), W = T.warn || (T.warn = {}); if (!hit) { delete W[k]; continue; }
    const big = !!(TIE_PRESS[k] && TIE_PRESS[k](hit)); if (big !== !!press) continue;
    if (big) { if (rungs().g2000 == null) continue; if (W[k] == null) { W[k] = S.m; news('press', TIE_WARN[k](hit)); continue; } if (S.m - W[k] < 2) continue; delete W[k]; } /* late in the game, and never without a word first */
    return make(hit); }
}
// ---- what reaches the player ----
// Only the people the player chose to let in (investors, and Skimp) get to stop the game, and only about something already seen in the news.
// Everything else between people, and anything with nothing to decide, is told in the news and plays itself out.
// How often: the risk dial. A park run carefully is a calmer place to work.
const tieBig = k => tieInv(k) || k === 'rival', TIE_RATE = [.2, .3, .45, .6, .75];
const TIE_PRESS = { enemy: h => tieInv(h.x), middle: h => [h.f.a, h.f.b, h.c].some(tieInv), brawl: () => 1 };
const TIE_WARN = { enemy: h => `${tieN(h.x)} has started eating lunch alone.`, middle: h => `${tieN(h.c)} has been carrying notes between ${tieN(h.f.a)} and ${tieN(h.f.b)}.`, brawl: () => 'The last board meeting ran three hours over. Somebody took minutes of the shouting.' };
function tieSay(o) { // play it out without stopping the game: the choice that costs nothing, told as news
  if (!o) return; o = tieFix(o); const ch = o.choices || [], c = ch.find(c => !c.c && !/^Costs/.test(c.note || '')) || ch[ch.length - 1], r = c && c.go ? c.go() : '';
  news(o.from, o.text + (r ? ' ' + r : ''), o.grim);
}
function tieQuiet() { // the small stories, as news, whatever else is going on
  const T = tieBox(); if (S.m - (T.qAt ?? -99) < 4) return; let o = tieShape(false);
  if (!o) { const p = tieLive().find(x => x.t.st === 'plot' && S.m >= x.t.due && !tieBig(x.a) && !tieBig(x.b)); if (p) o = tiePlot(p.a, p.b, p.t); }
  if (o) { T.qAt = S.m; tieSay(o); }
}
function tieTip(a, b, t) { // somebody has been talking to Skimp. Family always turns out to be tricking him; anybody else may not be
  t.asked = 1; t.known = 1; t.due = Math.max(t.due, S.m + 2); const A = tieN(a), B = tieN(b);
  return { from: tieTeller(a), title: `${A} and ${B}`, text: `${A} has been ringing ${B} from the office phone. Twice this week. When I walked in, ${A} said "wrong number" and hung up. It was not a wrong number.`, choices: [
    { label: 'Keep them away from the plans', note: `If it's nothing, ${A} will be hurt`, go() { t.kept = 1; tieSore(a, -.8, 10); if (tieInv(a)) feel(a, -6); return `${A} gets the brochure now, like everybody else.`; } },
    { label: 'Leave it', note: 'Whatever it is goes ahead', go() { return `${A} still has a key to the drawing office.`; } }] };
}
function tieEvent() { // true if something came of it this month
  const T = tieBox(); if (S.noTies) return false; T.evAt = T.evAt || {}; const dr = drama(); if (S.m - T.last < 7 - Math.round(3 * dr) || S.m - (S.lastAsk ?? -9) < 2) return false; const L = tieLive(), big = x => tieBig(x.a) || tieBig(x.b);
  let o = tieShape(true);
  if (!o) { const p = L.find(x => x.t.st === 'plot' && big(x) && (x.b === 'rival' ? !x.t.asked && S.m - x.t.m >= 2 : S.m >= x.t.due));
    if (p) { if (p.b === 'rival') o = tieTip(p.a, p.b, p.t); else if (!p.t.hint) { p.t.hint = p.t.known = 1; p.t.due = S.m + 2; news('press', `${tieN(p.a)} and ${tieN(p.b)} keep comparing notes, and hide the notebook whenever somebody walks in. They're planning something.`); } else o = tiePlot(p.a, p.b, p.t); } }
  if (!o) { const p = L.find(x => x.t.st === 'plot' && x.b === 'rival' && x.t.asked && S.m >= x.t.due); if (p) o = tiePlot(p.a, p.b, p.t); }
  if (!o) { const hint = L.find(x => x.t.st === 'plot' && !x.t.hint && S.m - x.t.m >= 3 && R() < .25); if (hint) { hint.t.hint = hint.t.known = 1; if (hint.b !== 'rival') { hint.t.due = Math.max(hint.t.due, S.m + 2); news('press', `${tieN(hint.a)} and ${tieN(hint.b)} keep comparing notes, and hide the notebook whenever somebody walks in. They're planning something.`); } } }
  if (!o) { const k = tieCast().find(k => tieBig(k) && petOf(k) && petOf(k).v != null && petOf(k).i >= .45 && !petOf(k).ev && S.m - petOf(k).m >= 3); if (k) { petOf(k).ev = S.m; o = petEvent(k, petOf(k)); } }
  if (!o && R() < TIE_RATE[riskNow()] * (1 + dr)) { const c = L.filter(x => big(x) && x.t.st !== 'plot' && x.t.told && !x.t.ev && S.m - x.t.m >= 4 && !(x.t.st === 'feud' && x.b === 'rival') && S.m - (T.evAt[x.t.st] ?? -99) >= 40 - 20 * dr); if (c.length) { const x = pick(c); x.t.ev = S.m; T.evAt[x.t.st] = S.m; o = TIE_EV[x.t.st](x.a, x.b, x.t); } }
  if (!o) return false; if ((o.choices || []).length < 2) { tieSay(o); return false; } /* nothing to decide: it's news */
  T.last = S.m; T.count = (T.count || 0) + 1; ask(tieFix(o)); return true;
}
