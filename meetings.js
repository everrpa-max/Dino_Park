// Staff meetings. Two rules: everybody tells the truth, but only about their own job; and everybody remembers.
// S.mem holds what was decided. A memory is brought up once, at a later meeting, by whoever turned out to be right.
const MEET_GAP = 10, mem = () => S.mem || (S.mem = {}), canMeet = () => S.m - (S.lastMeet ?? -99) >= MEET_GAP;
const nick = k => k === 'works' ? (S.eng.on ? 'Guy' : YOURS.successor) : YOURS.short[k], backed = (...k) => k.length ? `Backed by ${k.length > 1 ? k.slice(0, -1).map(nick).join(', ') + ' and ' + nick(k[k.length - 1]) : nick(k[0])}. ` : '';
const eng = (guyLine, foodLine) => ['works', S.eng.on ? guyLine : foodLine], plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`, and = l => l.length > 1 ? l.slice(0, -1).join(', ') + ' and ' + l[l.length - 1] : l[0] || '';
const earns = b => Q.draw ? (b.pull || 0) / Q.draw * (Q.tickets + Q.shops + Q.fly - Q.serve) - DB(b).up * herdUp(b) * FEED[S.diet] : 0; // what an exhibit brings in each month after its own costs

function council(o) { // { title, grim, voices: [[who, text]], choices }
  const b = el('div'); if (o.grim) b.dataset.grim = 1; const old = o.recall === false ? null : recall(); (old ? [old] : []).concat(o.voices.filter(Boolean)).forEach(v => adviserSays(b, v[0], v[1])); if (o.extra) b.append(o.extra); if (!o.light) S.lastMeet = S.m; HOOK.ask({ big: 1, title: o.title, head: o.head, body: b, b: null, choices: o.choices.filter(Boolean) });
}
HOOK.council = council;
function recall() { // the first memory that has come true and has not been mentioned yet
  const M = mem(), say = (key, k, t) => { M[key].told = 1; return [k, t]; }, p = M.pred, a = M.after, c = M.cut, r = M.razed, name = k => DEF[k].name;
  if (p && !p.told && p.went && p.missing.length && p.bit) return say('pred', 'rangers', `I'm going to say this once. Before we opened the ${name(p.k)}, I asked for ${and(p.missing)}. We opened it anyway, and it got out.`);
  if (a && !a.told && a.patched && a.again) return say('after', 'rangers', `Last time, I said patching the ${name(a.k)} fence wasn't enough. It got out again. I'd like it noted that I said it.`);
  if (a && !a.told && a.rebuilt && S.m - a.m > 20 && S.b.some(b => b.id === a.id)) return say('after', 'money', `For the record, I grumbled about what it cost to rebuild the ${name(a.k)} fence. It hasn't let anything out since. ${nick('rangers')} was right.`);
  if (p && !p.told && p.went && p.missing.length && !p.bit && S.m - p.m > 24) return say('pred', 'money', `${nick('rangers')} wanted ${and(p.missing)} before we opened the ${name(p.k)}. We didn't wait, and it's been ${plural(Math.floor((S.m - p.m) / 12), 'year')} without an escape. Sometimes you win one.`);
  if (p && !p.told && p.opened && p.opened - p.m > 2 && p.lost > 1e5) return say('pred', 'money', `We waited ${plural(p.opened - p.m, 'month')} to open the ${name(p.k)} so we could finish ${nick('rangers')}'s list. At what it earns now, that wait cost us about ${short(p.lost)}. Maybe it was worth it. I just think someone should say the number.`);
  if (c && !c.told && S.m - c.m > 6) { const still = { rangers: S.staff, vet: S.diet === 0, press: S.service === 0, works: S.maint > 0 }[c.k]; if (still) return say('cut', c.k, { rangers: 'My people are still on half crews from the last time we ran short. I haven\'t forgotten. Neither have they.', vet: 'The animals are still on the cheap food. I bring it up every week. I\'m bringing it up again.', press: 'We cut the service staff when money was tight, and we never brought them back. Guests have noticed. They tell me. At length.', works: S.eng.on ? 'You cut my maintenance budget, remember? I do. I have it written down. In code.' : 'We\'re still not doing all the maintenance. I made a list of what we\'re skipping. I didn\'t enjoy reading it.' }[c.k]); }
  if (r && !r.told && r.fav && S.m - r.m > 3) return say('razed', 'vet', `I still walk past where the ${name(r.k)} used to be.${r.pet ? ` ${r.pet} would be ${plural(Math.max(1, Math.floor((S.m - r.born) / 12)), 'year')} old.` : ''}`);
  if (S.rv.sold && !S.rv.soldTold) { S.rv.soldTold = 1; return ['vet', `We sold the ${name(S.rv.sold)} to ${skimp()}. I haven't asked what happened to it. I want you to know that I haven't asked.`]; }
  return null;
}

// ---- 1. the morning after an escape ----
function morningAfter(a) {
  const b = S.b.find(b => b.id === a.id); if (!b) return false; if (b.gone) return emptyRange(a, b); const d = DB(b), inc = earns(b), full = fixCost(b) + Math.round(d.cost * .03), M = mem(), prior = M.after && M.after.id === b.id, pet = b.pet, note = x => { M.after = Object.assign({ m: S.m, id: b.id, k: b.k }, x); };
  council({ grim: 1, title: `The morning after`, head: { title: `${d.name} escapes`, sub: a.dead ? `${a.dead === 1 ? 'One dead' : a.dead + ' dead'} at ${S.name}` : a.inj ? `${a.inj} hurt at ${S.name}` : `Guests run for the ferry at ${S.name}`, pic: b.k }, voices: [
    ['rangers', a.dead ? `We lost ${a.dead === 1 ? 'somebody' : a.dead + ' people'} last month. I don't want to talk about money first. That fence was at ${Math.round(a.cond)}% when the ${d.name} went through it.` : `Nobody died${a.inj ? `, but ${a.inj} got hurt` : ''}. That fence was at ${Math.round(a.cond)}% when the ${d.name} went through it${covered(b) ? '.' : ', and I still have no station close enough to help.'}`],
    ['vet', well(b) < 45 ? `It wasn't being mean. Its wellbeing is ${Math.round(well(b))} out of 100. I'd try to leave too.` : `${pet ? pet + ' lives in there. ' : ''}It was scared, and it ran. Please don't punish it for a bad fence.`],
    ['money', inc > 0 ? `That exhibit clears about ${short(inc)} a month. Every month it's closed, we don't get that.` : `I checked, and that exhibit loses about ${short(-inc)} a month. So this is a good time to ask whether we want it at all.`],
    a.quiet ? ['press', 'We told the guests nothing, and forty of our own staff know. That kind of secret has a short life. I\'d rather be the one who tells it.'] : eng(b.cheap ? 'The fence was contractor grade. I didn\'t pick it. I\'m not saying who did.' : 'The fence was fine when I left it. I want to be clear about the order of events.', 'I was supposed to check that fence. I did check it! From the window. With binoculars. The small ones.')],
    choices: [
      { label: 'Rebuild the fence properly', note: `${backed('rangers', 'vet')}Costs ${short(full)}. It'll last longer than the old one.`, go() { if (S.cash < full) { note({ patched: 1 }); return `We can't afford it. It's been patched for now, and ${nick('rangers')} isn't happy.`; } spend(full); b.cond = b.told = 100; b.toldAt = S.m; b.cheap = 0; b.strong = 1; note({ rebuilt: 1 }); figure(); return 'Deeper posts, thicker cable, and a second gate. It should wear a third slower than before.'; } },
      { label: 'Patch it and reopen', note: `${inc > 0 ? backed('money') : ''}No cost. The fence stays as it is.`, go() { note({ patched: 1 }); if (prior) S.evidence++; return `It was open again by lunchtime. ${nick('rangers')} didn't say anything, which was worse.`; } },
      { label: 'Close it, and send the animals to a sanctuary', note: `${inc <= 0 ? backed('rangers', 'money') : backed('rangers')}Frees ${b.w * b.d} squares. Nothing back.`, go() { S.b = S.b.filter(o => o !== b); rep(5); relink(); figure(); repaintAll(); M.razed = { m: S.m, k: b.k, fav: pet ? 1 : 0, pet, born: b.baby }; return 'They left at dawn on the ferry. People came out to watch. It was very quiet.'; } },
      a.dead && { label: 'Put the animal down', note: 'Nobody backs this, but the newspapers are asking', go() { b.gone = b.shut = 1; rep(3); ex().forEach(o => o.well = Math.max(0, well(o) - 10)); figure(); return `A vet came over from the mainland to do it. ${nick('vet')} stayed in the clinic with the door shut. The keepers haven't been the same since, and the other animals can tell.`; } }] });
  return true;
}

function emptyRange(a, b) { // the rangers had to shoot
  const d = DB(b), c = restock(b), raw = d.draw * novelty(b) * Math.min(S.price, Q.fair * 1.3) * 30 - d.up, M = mem();
  council({ grim: 1, title: 'An empty exhibit', head: { title: `Rangers stop escaped ${d.name}`, sub: a.dead ? `${a.dead === 1 ? 'One dead' : a.dead + ' dead'} at ${S.name}` : a.inj ? `${a.inj} hurt at ${S.name}` : `Every guest at ${S.name} home safe`, pic: b.k }, voices: [
    ['rangers', `It was the right call, and I'd make it again. I don't want to have to.${a.dead ? ` We still lost ${a.dead === 1 ? 'somebody' : a.dead + ' people'}.` : a.inj ? ' Some people got hurt. Nobody died.' : ' Every guest went home safe.'} The fence was at ${Math.round(a.cond)}%, for anyone who's counting.`],
    ['vet', `${b.pet ? `${b.pet} was in there.` : 'I knew that animal.'} I'm not angry at ${nick('rangers')}. I'm angry at the fence. If we bring more in, please let it be because we fixed something.`],
    ['money', `New animals cost ${short(c)}. ${raw > 0 ? `They'd bring in roughly ${short(raw)} a month, so call it ${plural(Math.max(1, Math.ceil(c / raw)), 'month')} to earn that back.` : 'At today\'s prices they wouldn\'t earn that back.'}`],
    ['press', 'Guests keep stopping at the empty one. Some of them leave flowers. It\'s the quietest place in the park.']],
    choices: [
      { label: 'Fix the fence and start over', note: `${backed('vet')}Costs ${short(c + fixCost(b))}`, go() { const t = c + fixCost(b); if (S.cash < t) return 'We can\'t afford that yet. The sign on the gate says "Back soon."'; spend(t - c); refill(b); b.cond = b.told = 100; b.toldAt = S.m; b.cheap = 0; b.well = 50; b.pet = null; M.after = { m: S.m, id: b.id, k: b.k, rebuilt: 1 }; figure(); return 'The new ones are small, and loud, and very curious about the fence.'; } },
      { label: 'Turn it into open land', note: `Frees ${b.w * b.d} squares`, go() { S.b = S.b.filter(o => o !== b); relink(); figure(); repaintAll(); M.razed = { m: S.m, k: b.k, fav: b.pet ? 1 : 0, pet: b.pet, born: b.baby }; return `${nick('vet')} planted a tree where the gate used to be.`; } },
      { label: 'Leave it empty for now', note: 'You can restock it later from the map', go: () => 'The lights in there still come on every evening. Nobody has asked to have them turned off.' }] });
  return true;
}

// ---- 2. the first predator. Opens when Connor first tries to build one. ----
function readiness() { const L = []; if (!S.b.some(b => b.k === 'ranger')) L.push('a ranger station'); if (sumOf('backup', 'back') < Q.fence + 1) L.push('enough backup power for the fences'); if (ex().length >= S.b.filter(b => b.k === 'works').length * DEF.works.keeps) L.push('another maintenance depot'); if (!hasVet()) L.push('a veterinary clinic'); if (S.maint || S.staff) L.push(S.staff ? 'full ranger crews' : 'a full maintenance budget'); return L; }
function predator(k, build) {
  const d = DEF[k], miss = readiness(), M = mem(), c = priceOf(k, cheap), draw = Math.round(d.draw * Math.min(S.price, 250) * 30 * .8), go1 = went => { M.pred = { m: S.m, k, missing: miss, went: went ? 1 : 0 }; };
  council({ title: `Are we ready for a ${d.name}?`, head: { memo: 'rangers', title: `Before the ${d.name} opens`, sub: miss.length ? `${miss.length} thing${miss.length > 1 ? 's' : ''} still missing from my list` : 'Everything on my list is ready', pic: k }, voices: [
    ['rangers', miss.length ? `No. I want ${and(miss)} first. Once something with teeth is here, it's here every night, and I'm the one holding the flashlight.` : 'I\'ve been looking for a reason to say no. I haven\'t found one. I can\'t believe I\'m saying this, but we\'re ready.'],
    ['press', `It's what people ask for. They're polite about the ${ex()[0] ? DEF[ex()[0].k].name : 'little ones'}, and then they ask where the big one is.`],
    ['vet', S.diet === 0 ? 'We\'re feeding everyone the cheap food right now. A hungry predator is a different problem from a hungry plant-eater.' : 'It needs somewhere to hide, and something to do. Bored predators think. Keep it three squares from anything that eats plants, or neither of them will settle.'],
    ['money', `It costs ${short(c)}, which leaves us ${short(Math.max(0, S.cash - c))}. At today's prices it could bring in about ${short(draw)} a month, before ${short(d.up)} in feed.`],
    eng(Q.gives - Q.mw >= d.mw ? `It needs ${d.mw} more megawatt${d.mw === 1 ? '' : 's'}, and we have it. The fence will hold. The fence always holds. Until it doesn't.` : `It needs ${d.mw} more megawatt${d.mw === 1 ? '' : 's'}, and we don't have that. I could make it work. You wouldn't want to know how.`, 'Is it true they can smell fear? I\'m asking for planning reasons.')],
    choices: [
      { label: miss.length ? 'Build it now anyway' : 'Build it', note: miss.length ? `${backed('press')}${nick('rangers')} will remember this` : backed('rangers', 'press'), go1: miss.length ? 0 : 1, go() { go1(1); build(); } },
      { label: miss.length ? 'Get ready first' : 'Not yet', note: miss.length ? `${backed('rangers', 'vet')}You can build it whenever you like after this` : 'You can build it whenever you like after this', go1: miss.length ? 1 : 0, go() { go1(0); if (miss.length) return `${nick('rangers')} wrote the list on the whiteboard: ${and(miss)}. Underneath, somebody has drawn a very small dinosaur.`; } }] });
}

// ---- 3. nearly broke ----
function nearlyBroke() {
  const g = Q.guests * 30, feed = ex().reduce((a, b) => a + DB(b).up, 0), guards = S.b.filter(b => b.k === 'ranger').length * DEF.ranger.up, months = Math.max(0, Math.floor(S.cash / Math.max(1, -Q.net))), M = mem(), bridge = LOANS.find(l => l.id === 'x'), cut = (k, f, t) => () => { M.cut = { m: S.m, k }; f(); figure(); return t; };
  const opts = [
    !S.staff && guards && { k: 'rangers', save: guards * .35, label: 'Cut the ranger crews', go: cut('rangers', () => { S.staff = 1; S.evidence++; }, 'Half the night shift went home. The other half walk a little faster now.') },
    S.diet > 0 && feed && { k: 'vet', save: feed * (FEED[S.diet] - FEED[0]), label: 'Cut the animals\' food', go: cut('vet', () => { S.diet = 0; S.evidence++; }, 'The animals noticed at breakfast.') },
    S.service > 0 && g && { k: 'press', save: g * (CARE[S.service] - CARE[0]), label: 'Cut the service staff', go: cut('press', () => { S.service = 0; }, 'The lines are longer, and nobody remembers your name anymore.') },
    S.maint < 2 && Q.maint > 2000 && { k: 'works', save: Q.maint * (S.maint ? 1 : .6), label: 'Cut the maintenance budget', go: cut('works', () => { S.maint++; S.evidence++; }, 'Everything looks exactly the same. That\'s the trouble with maintenance.') }].filter(Boolean); if (!opts.length) return false;
  const top = opts.slice().sort((a, b) => b.save - a.save)[0], has = k => opts.some(o => o.k === k);
  council({ grim: 1, title: 'We\'re nearly out of money', head: { memo: 'money', title: 'Cash is running out', sub: `${short(Math.max(0, S.cash))} left in the bank`, pic: 'cash' }, voices: [
    ['money', `We have ${short(S.cash)} left and we're losing ${short(-Q.net)} a month. That's ${months ? plural(months, 'month') : 'less than a month'}. Something has to go. The biggest saving on the table is ${{ rangers: 'the rangers', vet: 'the animals\' food', press: 'the service staff', works: 'maintenance' }[top.k]}, at ${short(top.save)} a month.`],
    has('rangers') && ['rangers', 'Cut my people if you have to. But you only find out how many rangers you needed afterward.'],
    has('vet') && ['vet', 'They can\'t vote, so I\'m voting for them. They don\'t know we\'re broke. They just know when it\'s dinner.'],
    has('press') && ['press', 'If guests stop enjoying themselves, they stop coming. Then we\'ll be back in this room with even less money.'],
    has('works') && eng('Go ahead, cut maintenance. Nothing will happen. Nothing will happen for months. Then everything will.', 'If you want to cut something, I have a stapler I don\'t really use.')],
    choices: opts.map(o => ({ label: o.label, note: `Saves ${short(o.save)} a month. Hurts ${nick(o.k)}.`, go: o.go })).concat([!loanOk(bridge) && { label: 'Cut nothing. Borrow instead.', note: `${short(bridge.sum)} at 26% interest, ${short(pay(bridge.sum, bridge.rate, bridge.months))} a month for two years`, go() { borrow(bridge); return `Everybody went back to work, relieved. ${nick('money')} stayed behind, looking at the number.`; } }, { label: 'Change nothing', note: 'Something might turn up', go: () => 'Nobody said anything for a while. Then somebody said "Well," and they all left.' }]).filter(Boolean) });
  return true;
}

// ---- 4. out of land. Opens when there is no room for what Connor wants to build. ----
function outOfLand(k) {
  const d = DEF[k], all = S.b, room = skip => { S.b = all.filter(o => o !== skip); let ok = false; for (const t of [0, 1]) for (let x = 0; x < N && !ok; x++) for (let y = 0; y < N && !ok; y++) ok = fits(k, x, y, d.s[t], d.s[1 - t]); S.b = all; return ok; };
  const L = ex().filter(b => b.k !== k && room(b)).map(b => ({ b, inc: earns(b) })).sort((a, c) => a.inc - c.inc); if (!L.length) return false; const worst = L[0], fav = L.slice().sort((a, c) => (c.b.pet ? 200 : 0) + well(c.b) - (a.b.pet ? 200 : 0) - well(a.b))[0], risky = L.slice().sort((a, c) => DEF[c.b.k].danger - DEF[a.b.k].danger)[0], pick = [...new Set([worst, risky, fav])], nm = o => DEF[o.b.k].name;
  council({ title: 'We\'re out of land', head: { memo: 'money', title: 'No room left', sub: `Nowhere on the island fits a ${d.name}`, pic: 'land' }, voices: [
    ['money', `If you want room for ${d.sp ? 'a ' : 'the '}${d.name}, something has to go. The ${nm(worst)} ${worst.inc < 0 ? `loses ${short(-worst.inc)} a month. I'd start there.` : `earns the least, ${short(worst.inc)} a month. I'd start there.`}`],
    ['vet', fav === worst ? `Not the ${nm(fav)}.${fav.b.pet ? ` ${fav.b.pet} was born there.` : ' It\'s the happiest animal we have.'} I know what the numbers say. I don't care what the numbers say.` : `Anything but the ${nm(fav)}.${fav.b.pet ? ` ${fav.b.pet} was born there.` : ' It\'s the happiest animal we have.'}`],
    ['rangers', DEF[risky.b.k].danger > 4 ? `If I got a vote, it would be the ${nm(risky)}. I'd sleep better.` : 'None of these keep me up at night. Pick whichever one you like.'],
    ['press', novelty(worst.b) < .8 ? `Guests walk straight past the ${nm(worst)} these days. They've seen it.` : 'Whatever you choose, tell people it\'s a "farewell season." They\'ll buy T-shirts.']],
    choices: pick.map(o => { const by = [o === worst && 'money', o === risky && DEF[o.b.k].danger > 4 && 'rangers'].filter(Boolean), c = razeCost(o.b); return { label: `Bulldoze the ${nm(o)}`, note: `${backed(...by)}Costs ${short(c)}, ${o.inc < 0 ? `stops losing ${short(-o.inc)}` : `gives up ${short(o.inc)}`} a month, frees ${o.b.w * o.b.d} squares.${o === fav ? ` ${nick('vet')} will remember.` : ''}`, go() { if (!raze(o.b)) return 'We can\'t afford the demolition.'; mem().razed = { m: S.m, k: o.b.k, fav: o === fav ? 1 : 0, pet: o.b.pet, born: o.b.baby }; repaintAll(); figure(); setTimeout(() => { if (!modal) startGhost(k); }, 60); } }; }).concat([{ label: 'Leave everything where it is', note: 'You can always come back to this', go1: 1 }]) });
  return true;
}

// ---- 5. naming the hatchling ----
HOOK.name = b => {
  const i = el('input'), l = el('label', '', 'You decide. What\'s its name?'); i.id = 'petname'; i.maxLength = 16; i.placeholder = 'Type a name'; l.append(i);
  council({ light: 1, recall: false, title: 'It needs a name', head: { memo: 'vet', title: 'A new arrival', sub: `A baby ${DB(b).name} has hatched`, pic: b.k }, extra: l, voices: [['vet', 'I\'ve been calling it Professor Wiggles. Only to its face.'], ['rangers', 'Unit Seven. It\'s clear over the radio.'], ['money', 'Something we can trademark. How about "Dinosaur"?'], ['press', 'It has to fit on a mug. And the mugs have to sell.'], eng('Call it Password. Then I\'ll finally remember it.', 'Could we call it "Please Don\'t"? Then when I shout it, it\'ll know what I mean.')],
    choices: [{ label: 'That\'s its name', go1: 1, go() { b.pet = i.value.trim() || 'Professor Wiggles'; b.born0 = S.m; news('press', `The new ${DB(b).name} hatchling is called ${b.pet}.`); } }] });
};

// Called once a month, when nothing worse is going on. Says whether a meeting was held.
HOOK.meet = () => {
  const a = S.after; S.after = null; const M = mem(); if (M.pred && !M.pred.went && !M.pred.opened) { const b = ex().find(b => DB(b).meat); if (b) { M.pred.opened = S.m; M.pred.k = b.k; } } if (M.pred && M.pred.opened && M.pred.lost == null && S.m - M.pred.opened > 6) { const b = ex().find(b => b.k === M.pred.k); if (b) M.pred.lost = Math.max(0, earns(b)) * (M.pred.opened - M.pred.m); }
  if (a && canMeet() && S.m - a.m <= 2 && morningAfter(a)) return true;
  if (S.m > 14 && Q.net < 0 && S.cash > 0 && S.cash < -Q.net * 4 && canMeet() && S.m - ((M.cut || {}).m ?? -99) > 18 && nearlyBroke()) return true;
  const b = S.b.find(b => b.pet && b.born0 != null && S.m > b.born0 && (S.m - b.born0) % 12 === 0); if (b) news('vet', `${b.pet} the ${DB(b).name} is ${plural((S.m - b.born0) / 12, 'year')} old today. There was cake. It ate the box.`); return false;
};
