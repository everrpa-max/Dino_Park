// Spectacles: one-night press events for the late game. Each needs one kind of dinosaur on show, takes a few months to set up, and can be staged once.
// It pays in television money, a run of extra visitors and reputation. Sometimes it goes wrong, and the papers enjoy that too, just less usefully.
const SHOWS = [
  { k: 'dash', need: 'raptor', name: 'The world\'s fastest man races a Velociraptor', cost: 1.2 * M, mo: 3, tv: 2.5 * M, lift: .12, lasts: 12, rep: 4, risk: .15,
    good: ['Raptor wins by a mile', 'World\'s fastest man "never stood a chance"'], bad: ['The race didn\'t stop at the finish line', 'Sprinter sets a new record, and is still running'] },
  { k: 'hoops', need: 'brach', name: 'Brachiosaurus basketball', cost: 2 * M, mo: 4, tv: 3.5 * M, lift: .12, lasts: 12, rep: 4, risk: .1,
    good: ['Brachiosaurus dunks on the All-Stars', 'Final score 212 to 4'], bad: ['Brachiosaurus eats the net', 'Game postponed. Hoop not recovered'] },
  { k: 'choir', need: 'para', name: 'A Parasaurolophus choir', cost: .8 * M, mo: 2, tv: 1.4 * M, lift: .08, lasts: 9, rep: 3, risk: .15,
    good: ['Dinosaur choir sells out', 'Parasaurolophus honk in perfect harmony'], bad: ['Choir honked off the stage', 'The conductor is in hiding'] },
  { k: 'air', need: 'ptera', name: 'A Pteranodon air show', cost: 1.5 * M, mo: 3, tv: 2.8 * M, lift: .1, lasts: 12, rep: 4, risk: .15,
    good: ['Pteranodons fly in formation', 'Navy pilots demand a rematch'], bad: ['Air show steals 400 hot dogs', 'The Pteranodons decline to give them back'] },
  { k: 'dinner', need: 'trex', name: 'A black-tie dinner with a T. rex', cost: 3 * M, mo: 4, tv: 8 * M, lift: .15, lasts: 18, rep: 6, risk: .15,
    good: ['Black-tie dinner with a T. rex', 'Guests agree: nobody was eaten'], bad: ['T. rex dinner ends early', 'Dessert cancelled. Guests "fine, mostly"'] },
  { k: 'space', need: 'psitta', name: 'The first dinosaur in space', cost: 9 * M, mo: 8, tv: 14 * M, lift: .25, lasts: 24, rep: 8, risk: .2,
    good: ['First dinosaur in space', 'Psittacosaurus circles the Earth sixteen times, comes home hungry'], bad: ['Space dinosaur lands in the wrong ocean', 'Picked up safe, and deeply unimpressed'] }
];
const showOf = k => SHOWS.find(s => s.k === k), showHas = s => openEx().some(b => b.k === s.need && !b.gone), showsDone = () => S.shows || (S.shows = {});

function showsWork() { // every month: is tonight the night?
  const s = S.show && showOf(S.show.k); if (!s || S.m < S.show.at) return; S.show = null; const D = showsDone();
  if (!showHas(s)) { S.cash += s.cost / 2; D[s.k] = { m: S.m, off: 1 }; return news('press', `${s.name} is off: we have no ${DEF[s.need].name.replace(' Aviary', '')} to show. Half the money came back.`); }
  const b = openEx().find(b => b.k === s.need && !b.gone), bad = R() < s.risk * (well(b) < 60 ? 2 : 1), lift = bad ? s.lift / 3 : s.lift, tv = Math.round((bad ? s.tv * .4 : s.tv) / 1e4) * 1e4;
  S.cash += tv; S.mods.push({ k: 'crowd', f: 1 + lift, till: S.m + s.lasts }); rep(bad ? -3 : s.rep); D[s.k] = { m: S.m, bad: bad ? 1 : 0 }; figure();
  const [h, sub] = bad ? s.bad : s.good;
  ask({ from: 'press', big: 1, title: bad ? 'Well, it was memorable' : 'One night only', head: { title: h, sub, pic: s.need }, text: [bad ? `${s.name} did not go to plan. The cameras caught all of it.` : `${s.name} went off without a hitch. Everybody saw it.`, `The television money came to ${short(tv)}, and about ${Math.round(lift * 100)}% more people will come for the next ${s.lasts} months${bad ? '. Some of them are coming to see what went wrong' : ''}.`], choices: [{ label: 'Back to the park', go1: 1 }] });
}

function showPage(p) { // Guests, Spectacles
  p.append(el('p', '', 'One night only. Each spectacle can be staged once, needs that dinosaur on show, and takes a few months to set up. It pays in television money and a run of extra visitors. Happy animals are less likely to spoil it.'));
  const D = showsDone(); if (S.show) { const s = showOf(S.show.k), n = S.show.at - S.m; p.append(el('p', 'note', `Getting ready: ${s.name}. ${n > 0 ? `It goes ahead in ${n} month${n > 1 ? 's' : ''}.` : 'It goes ahead this month.'}`)); }
  SHOWS.forEach(s => { const d = D[s.k], has = showHas(s), nm = DEF[s.need].name.replace(' Aviary', ''); if (d) return p.append(el('p', 'note', `${s.name}: ${d.off ? 'called off' : d.bad ? 'staged, and remembered for the wrong reasons' : 'staged'}, ${when(d.m)}.`));
    const off = !has || !!S.show, info = !has ? `Needs a ${nm} exhibit, open.` : `${s.mo} months to set up. Television pays about ${short(s.tv)}, and about ${Math.round(s.lift * 100)}% more visitors for ${s.lasts} months.${S.show ? ' One at a time.' : ''}`;
    p.append(thing(s.name, info, short(s.cost), off, s.cost, () => { spend(s.cost); S.show = { k: s.k, at: S.m + s.mo }; news('press', `It's announced: ${s.name}, in ${when(S.m + s.mo)}. The papers are already arguing about it.`); figure(); panel(); bar(); save(); })); });
}
