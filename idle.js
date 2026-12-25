// When the park stands still. Sitting on a profit is allowed, and it is never fatal. But the people around you notice, in order:
// Uncle Econ with what the money could have done, then the investors, then real news of Skimp, then the guests drifting off.
// Saving toward something you can afford within three years is not standing still. Neither is a full island, or a lab that keeps finishing things.
// Separately, a lab left idle loses geneticists to Skimp. Building anything resets all of it.
// No drawing here (the chart is drawn by econ.js), so automated players live with it too.

const IDLE_SAVE = 36; // months of saving that still count as a plan
const idleBox = () => S.idle || (S.idle = { since: S.m, sig: 0, beats: {}, lab: S.m });
const idleSig = () => S.b.reduce((a, b) => a + 1 + (b.lv || 0) + (b.n || 0), 0) + Object.keys(S.known).length; // more buildings, better buildings, bigger herds, or something new learned
const idleRival = () => S.rv.met >= 0 && !S.rv.partner && !S.rv.done;
const idleSlack = () => S.cash - Math.max(2 * M, -Math.min(0, Q.net) * 6); // what could be spent without risking the park

function idleSpot(k) { const d = DEF[k]; for (let x = 0; x < N; x++) for (let y = 0; y < N; y++) for (const t of [0, 1]) { const w = t ? d.s[1] : d.s[0], h = t ? d.s[0] : d.s[1]; if (fits(k, x, y, w, h)) return [x, y, t]; } return null; }
function idleBest() { // the best thing money on hand could have bought: which, what it costs, what it would add each month
  const slack = idleSlack(), real = S, realQ = Q, base = Q.net; let best = null;
  for (const k of Object.keys(SPECIES)) {
    if (!S.known[k] || blocked(k)) continue; const c = priceOf(k); if (c > slack) continue; const at = idleSpot(k); if (!at) continue;
    S = JSON.parse(JSON.stringify(real)); S.cash = c * 3 + 1e8; const b = build(k, at[0], at[1], 0, at[2]); let gain = 0; if (b) { b.ready = 0; b.well = 60; gain = figure().net - base; }
    S = real; Q = realQ; relink(); if (gain > 0 && (!best || gain - c / 120 > best.gain - best.c / 120)) best = { k, c, gain, again: real.b.some(b => b.k === k && !b.gone) };
  }
  figure(); return best;
}
function idleGain(k, at) { // what one more exhibit of this kind would add each month, worked out on a copy of the park
  const real = S, realQ = Q, base = Q.net; S = JSON.parse(JSON.stringify(real)); S.cash = priceOf(k) * 3 + 1e8; const b = build(k, at[0], at[1], 0, at[2]); let gain = 0; if (b) { b.ready = 0; b.well = 60; gain = figure().net - base; }
  S = real; Q = realQ; relink(); return gain;
}
function idleLoanBest() { // something a loan could buy today whose income would more than cover the repayments
  const slack = idleSlack(), G = {}; let best = null;
  for (const l of LOANS) { if (l.id === 'x' || loanOk(l)) continue; const p = pay(l.sum, l.rate, l.months);
    for (const k of Object.keys(SPECIES)) { if (!S.known[k] || blocked(k)) continue; const c = priceOf(k); if (c <= slack || c > slack + l.sum) continue; const at = idleSpot(k); if (!at) continue; const g = G[k] ?? (G[k] = idleGain(k, at)); if (g > p * 1.25 && (!best || g - p > best.gain - best.p)) best = { k, c, gain: g, l, p }; } }
  figure(); return best;
}
function idleLoan(o) { // Uncle Econ on waiting for cash you could borrow
  idleGo(idleBox().beats, 'loan'); idleBox().loanAt = S.m; const D = DEF[o.k].name, eta = Q.net > 0 ? Math.ceil((o.c - S.cash) / Q.net) : 0, waitCost = o.gain * Math.min(eta || 60, 60);
  ask({ from: 'money', title: 'Money we don\'t have yet', text: [eta && eta <= 60 ? `We're waiting until we can afford the ${D}. At this rate that's ${eta} months away, ${when(S.m + eta)}.` : `We're waiting until we can afford the ${D}. At this rate we won't get there for years.`,
    `A ${o.l.name.toLowerCase()} of ${short(o.l.sum)} would let us build it now. The repayments are ${short(o.p)} a month. The ${D} would bring in about ${short(o.gain)} a month after costs. It pays its own loan, with ${short(o.gain - o.p)} a month to spare.`,
    `Every month we wait is ${short(o.gain)} it isn't making. ${eta && eta <= 60 ? 'Over the wait' : 'Over five years'}, that's about ${short(waitCost)}. Borrowing to build something that earns more than the loan costs isn't reckless. Borrowing to buy dinner is.`], choices: [
    { label: `Take the ${o.l.name.toLowerCase()}`, note: `Brings in ${short(o.l.sum)} now. ${short(o.p)} a month for ${o.l.months / 12} years. Opens Exhibits`, go() { if (!borrow(o.l)) return 'The bank has changed its mind. He is ringing a different bank.'; HOOK.goTo('exhibits'); } },
    ...(typeof subOpen === 'function' && subOpen('office', 'investors') && !pitchWait() ? [{ label: 'Pitch the investors instead', note: 'Nothing to pay back. Opens Investors', go() { HOOK.goTo('office', 'investors'); } }] : []),
    { label: 'Keep saving', note: 'No change', go() { return 'He has written the monthly figure on a sticky note and stuck it to your door.'; } }] });
  return true;
}
const idleMemo = (k, f) => { const I = idleBox(); if (I[k + 'M'] != null && S.m - I[k + 'M'] < 6) return I[k]; I[k + 'M'] = S.m; return I[k] = f(); }; // these copy the whole park per kind of animal, so at most every six months
function idleSaving() { // cash climbing toward something specific, close enough to count as a plan
  if (Q.net <= 0) return false; const want = Object.keys(SPECIES).filter(k => S.known[k] && !S.b.some(b => b.k === k) && !blocked(k)).map(priceOf).filter(c => c > S.cash);
  return want.some(c => (c - S.cash) / Q.net <= IDLE_SAVE);
}

function idleWorks() { // every month, quietly
  const I = idleBox(), sig = idleSig(); if (sig > I.sig || S.m < 12) { if (I.since !== S.m && Object.keys(I.beats).length) idleOver(); I.since = S.m; I.beats = {}; I.bestM = I.loanM = null; } I.sig = sig;
  if (S.res || !S.b.some(b => b.k === 'lab' && S.m >= b.ready) || !Object.keys(SPECIES).some(canStudy)) I.lab = S.m;
  if (S.labGone && S.res && --S.labGone.left <= 0) { S.labGone = null; news('vet', S.labGone0 ? `Two of the geneticists who left for ${YOURS.rival.name} have come back. They say the work there was mostly press releases.` : 'Two of the geneticists who left have come back. They missed the work.'); }
  idlePromise(); S.mods = S.mods.filter(m => !m.idle); const drift = idleMo() - 22; if (I.beats.drift != null && drift > 0) S.mods.push({ k: 'crowd', f: 1 - Math.min(.1, .01 * drift), till: S.m + 1, idle: 1 }); // people have seen what we have
  if (I.beats.mom != null && idleRival()) { if (S.rv.race) S.rv.lab = Math.min(97, S.rv.lab + .3); else S.rv.head = Math.min(20, (S.rv.head || 0) + .5); } // he isn't waiting
}
const idleMo = () => S.m - idleBox().since;
function idleOver() { // they built something. Whoever was worried says so, briefly
  const I = idleBox(); if (I.beats.inv != null && I.promise) { holders().forEach(k => feel(k, 6)); news('money', 'The investors have seen the new construction. They have stopped ringing me about it.'); }
  else if (I.beats.drift != null) news('money', 'Something new to see. The guests who had stopped coming are booking again.');
}

// ---- the beats. Each happens once per stretch of standing still, in this order, and only when there was a real choice ----
function idleEvent() { // true if somebody came to see you about it
  const I = idleBox(), mo = idleMo(), B = I.beats, ok = k => B[k] == null;
  if (S.m - (I.last ?? -99) < 4) return false;
  if (ok('lab') && S.m >= 24 && S.m - I.lab >= 8 && S.cash > 5 * M && S.m - (S.labLeft ?? -99) >= 36) return idleLab();
  if (mo >= 6 && ok('loan') && S.m - (I.loanAt ?? -99) >= 24 && (idleSaving() || !idleMemo('best', idleBest))) { const L = idleMemo('loan', idleLoanBest); if (L) return idleLoan(L); } // waiting for cash a loan would pay for
  if (mo < 10) return false;
  if (idleSaving()) { if (ok('plan')) { B.plan = S.m; const c = Object.keys(SPECIES).filter(k => S.known[k] && !S.b.some(b => b.k === k) && !blocked(k)).map(k => [k, priceOf(k)]).filter(x => x[1] > S.cash).sort((a, b) => a[1] - b[1])[0]; if (c) news('money', `At this rate we'll have the money for the ${DEF[c[0]].name} by ${when(S.m + Math.ceil((c[1] - S.cash) / Q.net))}. Saving for it is a plan. I've written it on the board so nobody spends it.`); } return false; }
  const due = ok('econ') || (ok('inv') && mo >= 14 && holders().length) || (ok('mom') && mo >= 16 && idleRival()) || (ok('drift') && mo >= 22); if (!due) return false;
  const best = idleMemo('best', idleBest); if (!best) return false; // nothing worth building that we can afford, or nowhere to put it
  if (ok('econ')) return idleEcon(best, mo);
  if (ok('inv') && mo >= 14 && holders().length) return idleInv(best);
  if (ok('mom') && mo >= 16 && idleRival()) return idleMom();
  if (ok('drift') && mo >= 22) return idleDrift(best);
  return false;
}
const idleGo = (B, k) => { B[k] = S.m; idleBox().last = S.m; };

function idleEcon(best, mo) { // what waiting has cost, with a chart
  idleGo(idleBox().beats, 'econ'); const n = Math.min(mo, 24); let run = 0; const had = [0].concat(S.hist.slice(-n).map(h => run += h[1])), D = DEF[best.k].name + (best.again ? ' paddock' : ''), lost = Math.round(best.gain * Math.max(0, n - 2));
  const could = had.map((c, i) => c + best.gain * Math.max(0, i - 2)); // what it earned, against what it would have earned
  ask({ from: 'money', title: 'Money that sits still', chart: { had, could, label: `If we'd built the ${D}`, title: `Money made since ${when(S.m - n)}` }, text: [`We've had more than ${short(best.c)} spare for ${mo} months. In the bank it earns nothing, and nobody pays us for having it.`, `If we'd put it into ${best.again ? 'a second' : /^[AEIOU]/.test(D) ? 'an' : 'a'} ${D} at the best spot we have, it would be bringing in about ${short(best.gain)} a month after costs. Over those months that's roughly ${short(lost)} we didn't make, and won't get back.`], choices: [
    { label: `Show me the ${D}`, note: 'Opens Exhibits', go() { HOOK.goTo('exhibits'); } },
    { label: 'Not yet', note: 'No change', go() { return 'He has pinned the chart above the coffee machine.'; } }] });
  return true;
}
function idleInv(best) { // the investors want their money working
  idleGo(idleBox().beats, 'inv'); const H = holders(), k = H.includes('sewell') ? 'sewell' : H.slice().sort((p, q) => stakeOf(q) - stakeOf(p))[0], I = idleBox();
  const say = { sewell: `I've read the last ${idleMo()} monthly statements. I read everything. Nothing has been built. My clients did not buy a share of a savings account. I'd like that noted. I've noted it.`, stone: 'I didn\'t put my money into an island to watch it sit there. Rocks sit there. I like rocks. I don\'t pay them.', fern: 'Nothing new has been planted, built, or bred for over a year. In my experience, a garden that stops growing is starting to die. I\'d like to know what the plan is.', max: 'I ran the numbers on doing nothing. Doing nothing is very stable. It is also the slowest way I know to lose to somebody else.', toby: 'Are we building anything? Only I keep checking the website for new dinosaurs and it says the same ones. I\'ve checked a lot.' }[k];
  ask({ from: k, phone: 1, title: 'About the money', text: say, choices: [
    { label: 'Something is coming', note: 'Build within six months and they\'ll be reassured. If not, worse', go() { I.promise = S.m + 6; return 'They have put a date in their diaries.'; } },
    { label: 'It\'s my park', note: 'Every investor will think less of you', go() { H.forEach(h => feel(h, -7)); return 'There was a long silence on the line. Then a click.'; } }] });
  return true;
}
function idleMom() { // Skimp is really ahead, and it isn't smoke
  idleGo(idleBox().beats, 'mom'); const R9 = S.rv.race; if (R9) S.rv.lab = Math.min(97, S.rv.lab + 6); else { S.rv.early = 1; S.rv.head = Math.max(S.rv.head || 0, 8); }
  ask({ from: 'press', grim: 1, title: 'This one is real', text: [`I usually ignore what ${YOURS.rival.name} says. This time I checked. A supplier showed me the invoices. ${hisPark()} has hired a second genetics team, and they are doing real work, not press releases.`, R9 ? 'He is closer to his T. rex than he was a month ago, and he is not slowing down while we stand still.' : 'He is going for a T. rex. He hasn\'t announced it, which is how I know he means it. While we stand still, he gets a head start.'], choices: [
    { label: 'Get the lab moving', note: 'Opens Research', go() { HOOK.goTo('exhibits', 'lab'); } },
    { label: 'Let him try', note: 'He keeps gaining while nothing changes here', go() { return 'She has started keeping a folder on him. It is already thick.'; } }] });
  return true;
}
function idleDrift(best) { // the guests have seen everything, and go elsewhere
  idleGo(idleBox().beats, 'drift'); const riv = idleRival() && ex().length;
  ask({ from: 'money', grim: 1, title: 'Fewer bookings', text: [`Bookings are down, and it isn't the weather. People who came last year have seen everything we have.${riv ? ` They're going to ${hisPark()} instead, because he has something new.` : ''}`, `It will keep getting worse, a little every month, until there is something new here. ${best.again ? `Another ${DEF[best.k].name} paddock` : `The ${DEF[best.k].name}`} would do it.`], choices: [
    { label: `Show me the ${DEF[best.k].name}`, note: 'Opens Exhibits', go() { HOOK.goTo('exhibits'); } },
    { label: 'Understood', note: 'Bookings keep falling', go() { return 'He has drawn the line on the chart in red. It goes down.'; } }] });
  return true;
}
function idleLab() { // geneticists leave when there's nothing to do
  idleGo(idleBox().beats, 'lab'); S.labLeft = S.m; S.labGone = { left: 10 }; S.labGone0 = idleRival() ? 1 : 0; if (idleRival() && S.rv.race) S.rv.lab = Math.min(97, S.rv.lab + 3);
  ask({ from: 'vet', title: 'Two of the geneticists left', text: [`They were bored. The lab has had nothing to work on for ${S.m - idleBox().lab} months, and ${idleRival() ? `${YOURS.rival.name} offered them something to do. They took it.` : 'somebody on the mainland offered them something to do. They took it.'}`, 'Until we have the team back, research will be slower. Give the lab work and they may come back.'], choices: [
    { label: 'Give the lab work', note: 'Opens Research', go() { HOOK.goTo('exhibits', 'lab'); } },
    { label: 'Later', note: 'Research stays slower', go() { return 'She has put their coffee mugs in a box.'; } }] });
  return true;
}
function idlePromise() { // checked monthly: did "something is coming" come?
  const I = idleBox(); if (I.promise && S.m >= I.promise) { const built = I.beats.inv == null; I.promise = 0; if (!built) { holders().forEach(k => feel(k, -10)); news('money', 'The date the investors wrote in their diaries has come and gone. So has some of their patience.', 1); } }
}
