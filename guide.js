// The advisers open the park one part at a time. Each says a few words as you reach their part, and their tab or page appears.
// S.unl: what has been opened so far (0 on a save from before this, which means everything). S.intro: who has already spoken.
const builtA = k => S.b.some(b => b.k === k), TK = { guests: 'g', exhibits: 'x', utilities: 'u', office: 'o' }, FIRST = { guests: 'build', exhibits: 'build', utilities: 'build', office: 'accounts' };
const isOpen = k => !S || !S.unl || !!S.unl[k], subOpen = (t, p) => p === FIRST[t] || isOpen(TK[t] + '.' + p);
function unlock(t, p) { if (!S.unl) return; S.unl[t] = 1; if (p) S.unl[TK[t] + '.' + p] = 1; }
const openTab = (t, p) => () => { pulseK = null; unlock(t, p); ghost = sel = null; tab = t; if (t === 'guests') sub = p || 'build'; else if (t === 'exhibits') xsub = p || 'build'; else if (t === 'utilities') usub = p || usub; else if (p) page = p; shapeTool = null; panel(); };

// meet: the first time you meet them, with their picture across the top. Those come one after another;
// the rest wait at least a month after the last one. Each opens a tab (t), maybe a page in it (p), and maybe more pages (also).
const INTROS = [
  { k: 'money1', meet: 1, from: 'money', t: 'office', when: () => 1, label: 'Meet the engineer', stay: 1,
    text: () => [`Welcome to ${S.isleName}${YOURS.to ? ', ' + YOURS.to : ''}. The island's paid for, and that leaves ${short(S.cash)}. Every dollar of it shows up in the **Office**. That's my department.`, 'First you need **power**, and I found you an engineer. He\'s good and he\'s cheap, a rare combination. Something does seem a bit off about him.', 'One more thing. Your next goal is always in the bar at the top of the screen. If you\'re ever stuck, **tap it**.'] },
  { k: 'works1', meet: 1, from: 'works', t: 'utilities', when: () => S.intro.money1, label: 'Show me Utilities',
    text: () => ['Guy Shady. Power, fences, machinery. Same thing, really: no power, no fences, no park.', 'Here\'s the order. Both are in **Utilities**, the button at the bottom of the screen:', ['Build a **Diesel Generator**, somewhere the guests can\'t see it.', 'Tap **Utilities** again and build a **Genetics Lab**. Every animal here is grown in it, even the little ones nobody needs to research.'], 'That\'s my assistant. Don\'t mind him. He\'s like that with everybody.'] },
  { k: 'vet1', meet: 1, from: 'vet', t: 'exhibits', when: () => builtA('lab'), label: 'Show me Exhibits',
    text: () => ['The lab is going up, so we can start on the animals.', ['Open your **first exhibit**. Start small: the early ones are cheap, but they barely earn more than they eat.', 'If you can, put it **by the water**. More people stop to watch.']] },
  { k: 'press1', meet: 1, from: 'press', t: 'guests', also: ['o.news'], when: () => ex().length, label: 'Show me Guests',
    text: () => ['The ferry starts bringing guests in two months. Before they get here:', ['Build **Restrooms**.', 'Build a **Food Kiosk**.'], 'I\'ll keep track of what they think of us. So will the newspapers.'] },
  { k: 'rangers1', meet: 1, from: 'rangers', t: 'safety', when: () => S.intro.press1 && ((S.b.some(b => DB(b).wc) && S.b.some(b => DB(b).food)) || S.m > 1), /* anything with restrooms and food counts, a Restaurant included: the same test as the goal */ label: 'Show me Safety',
    text: () => ['Fences fail sooner or later.', ['Build a **Ranger Station** close to your exhibits. When a fence goes, it only gets to the ones nearby.', 'Have Guy build a **Maintenance Depot** in Utilities. Fences and generators wear out, and somebody has to fix them.']] },
  { k: 'market', from: 'money', t: 'office', p: 'market', when: () => Q.guests > 0 && (kindsOpen() >= 2 || S.m >= 8), title: 'Setting prices', label: 'Show me Tickets',
    more: () => [{ from: 'press', text: 'Short version, please. He has a park to run.' }, { from: 'money', text: ['Fine. Under **Tickets** in the Office, set the price where the **green line** crosses the **red line**. That\'s where the park makes the most.', '**Then keep coming back.** Every new dinosaur, every new building, even a bad week in the papers moves those lines. A price that\'s right today is wrong in a few months. I\'ll tell you when it has slipped badly, but don\'t wait for me.', 'The rest is on the page, if you ever want it.'] }],
    text: () => [`The park is busy enough now to talk about the ticket price. We've been charging $${S.price}, which was my guess, and the right price has already moved since I made it. Now, the demand curve slopes down because each extra guest values the trip a little less than the one before, so to bring in the marginal visitor you have to lower the price for every—`] },
  { k: 'lab', from: 'vet', t: 'exhibits', p: 'lab', when: () => S.m >= 1 && S.b.some(b => b.k === 'lab' && S.m >= b.ready) && ex().length && S.intro.rangers1, title: 'Research', label: 'Show me Research',
    text: () => ['The lab can do more than grow the kinds we already know. Better-known dinosaurs bring bigger crowds, but somebody has to work out how to grow them first. Pick one under **Research**.'] },
  { k: 'tar', from: 'money', t: 'office', p: 'investors', get now() { return S.cash < 1.5e6; }, when: () => !S.intro.money2 && S.intro.rangers1 && ex().length && (S.cash < 4e6 || S.m >= 5), title: 'The Tar Pit', label: 'Show me the investors',
    text: () => ['You could wait for the ticket money to add up. Or you could walk into the **Tar Pit**.', 'Five very rich people sit there, waiting for somebody to surprise them. One is a boy with four hundred lemonade stands. You pitch the park, and if they like your answers they **pay on the spot**. You never pay it back.', ['It\'s under **Investors**, in the **Office**. Choose how much of the park to sell, then go in.', 'They all care about **different things**. Read their cards first, and don\'t make anything up.', 'They take a share of the profit for good, so **start small**. Keep more than half, or it stops being your park.'], 'If they turn you down, you can try again in a few months. It costs nothing to ask.'] },
  { k: 'rival', quiet: 1, t: 'office', p: 'rival', when: () => S.rv.met >= 0 },
  { k: 'hands', from: 'rangers', t: 'office', p: 'hands', when: () => S.m > 4 && ex().some(canVisit), title: 'Pitch in', label: 'Show me the jobs',
    text: () => ['There\'s one job a month you can do yourself, under **Pitch in**: feed somebody, round up strays, run the ticket booth. Do it well and it saves money. You also get to see the animals very, very close.'] },
  { k: 'money2', from: 'money', t: 'office', p: 'loans', get now() { return S.cash < 1e6; }, when: () => (S.intro.tar || S.unl['o.investors']) && (S.cash < 2.5e6 || S.m >= 12), title: 'Borrowing', label: 'Show me loans',
    text: () => [S.cash < 3e6 ? 'Money is getting short.' : 'Sooner or later you\'ll want more money than the park makes.', 'There\'s the Tar Pit, and there\'s the bank. The bank doesn\'t want a share of the park, and it doesn\'t ask interesting questions. It wants its money back every month, with interest, whether the month was good or not. It\'s under **Loans**, in the Office.'] },
  { k: 'mood', from: 'press', t: 'guests', p: 'mood', when: () => Q.guests > 60 && S.m >= 9, title: 'What guests think', label: 'Show me',
    text: () => ['Happy guests build your reputation, and a good reputation brings more guests. I\'ve written down what they like and what they complain about, under **Happiness**.'] },
  { k: 'plans', from: 'works', t: 'utilities', p: 'plans', also: ['u.land'], when: () => builtA('works') && ((rungNow() && rungNow().i >= LADDER.findIndex(g => g[0] === 'up')) || S.m >= 18), title: 'Plans', label: 'Show me the plans',
    text: () => ['Now there\'s a depot, my people can draw **Plans**: bigger generators, better buildings, even reshaping the island. While they\'re drawing, they look after fewer fences.', ['Pick something under **Plans** and they start drawing.', 'When the plans are done, tap that building on the map and choose **Upgrade**.'], 'Reshaping the island works the same way. The tools are under **Landscape**, and each one needs its plans first. **Earthworks** comes first.'] },
  { k: 'policy', from: 'money', t: 'office', p: 'policy', when: () => S.m >= 20, title: 'The risk dial', label: 'Show me the dial',
    text: () => ['There is one dial for how much risk the park runs, under **Risk**. Turning it down saves money every month. It works, until the day it doesn\'t.'] },
  { k: 'care', from: 'vet', t: 'exhibits', p: 'care', when: () => ex().length > 1 && (S.m >= 15 || ex().some(b => S.m >= b.ready && !b.gone && well(b) < 50)), title: 'The animals', label: 'Show me the animals',
    text: () => ['I keep an eye on the animals, under **Wellbeing**. Contented ones draw bigger crowds, get sick less often, and don\'t test the fences.'] },
  { k: 'show', from: 'press', t: 'guests', p: 'show', when: () => rungs().g2000 != null && openEx().length >= 4, title: 'One night only', label: 'Show me Spectacles',
    text: () => ['Two thousand people a day. The papers finally take my calls. So I have an idea.', 'Instead of another exhibit, we stage something **nobody has ever seen**, once, with every camera in the world watching. A race. A concert. Something enormous.', ['Look under **Spectacles**, in **Guests**.', 'Each one needs a certain dinosaur **on show**, and a few months to set up.', 'It pays in **television money** and a run of extra visitors. Happier animals spoil fewer of them.']] },
  { k: 'travel', from: 'press', t: 'guests', p: 'travel', when: () => Q.turned > 25 || S.m >= 30, title: 'Getting here', label: 'Show me transport',
    text: () => [Q.turned > 25 ? `${Q.turned.toLocaleString('en-US')} people a day want to come and can't get a seat. You can **add ferries**, build a **bigger dock**, or **fly guests in**.` : 'Everybody comes on the ferry, and it only has so many seats. When it fills up, you can **add boats**, build a **bigger dock**, or **fly people in**. It\'s all under **Getting here**.'] }
,
  { k: 'mega', from: 'money', t: 'guests', p: 'big', when: () => rungs().g5000 != null && (S.cash > 40 * M || Q.net > 4 * M), title: 'What the money is for', label: 'Show me Projects',
    text: () => ['We have more money than we can spend on squares of land, because we\'re running out of squares.', 'So we build things too big for one season: a **monorail**, a **research institute**, a **resort**, a **lagoon** out in the sea. They take years, they take no land, and they\'re paid for **month by month** while they go up.', ['They\'re under **Projects**, in **Guests**.', 'If the money runs short, the builders stop until it\'s back.', 'Something will go wrong on every one of them. When it does, you\'ll choose how to deal with it.']] },
  { k: 'rank', from: 'press', t: 'office', p: 'rank', when: () => rungs().g2000 != null && S.m % 12 >= 9, title: 'The world is watching', label: 'Show me the rankings',
    text: () => ['Every January, a travel magazine ranks the **greatest places** on Earth to visit. Paris. Rome. The Pyramids. **This January,** we\'re on the list. Somewhere.', 'For a park, they give twenty marks each for animals, safety, guests, variety and fame, out of 100. Money can\'t buy most of those.', ['It\'s under **Rankings**, in the **Office**, with what they\'d give us today.', 'The top ten takes about **87**. First place means beating Paris.', 'An escape costs safety marks for **two years**.']] },
  { k: 'stuck', from: 'money', t: 'office', p: 'investors', also: ['o.loans'], when: () => S.intro.money2 && S.m >= 12 && S.cash < 4e6 && Q.net < 150 * K && !S.loans.length && !S.equity, title: 'Treading water', label: 'Show me the investors',
    text: () => ['We\'re treading water. The park about pays its way, and there\'s nothing left over to build with. That\'s where most parks stop. Three ways out:', ['**Research** a bigger animal. The small ones barely pay for themselves. The famous ones pay for everything else.', '**Pitch investors** at the Tar Pit, under **Investors**. They pay now, and take a share of every good month forever.', '**Borrow**, but only to build something that earns more each month than the repayment.']] }
];

// Ideas: things nobody needs, that are worth a look. One line in the news strip every few months, from whoever would suggest it. Tapping the strip goes there.
const hasBuilt = k => S.b.some(b => b.k === k && !b.gone);
const IDEAS = [
  { k: 'pitch', from: 'money', when: () => S.intro.tar && S.m - S.introM >= 3 && subOpen('office', 'investors') && S.pitchAt == null && !pitchWait(), go: ['office', 'investors'], text: () => 'Idea: the Tar Pit is open, and nobody there has heard about us yet. Asking is free. Office, Investors.' },
  { k: 'pitch2', from: 'money', when: () => subOpen('office', 'investors') && holders().length > 0 && holders().length < 4 && S.equity <= .3 && S.m - (S.lastSale ?? S.m) >= 14 && !pitchWait(), go: ['office', 'investors'], text: () => `Idea: we have more to brag about than last time. The same share of the park would sell for more now. ${ABOUT[FIVE.find(k => !holders().includes(k))].name} hasn't bought in yet. Office, Investors.` },
  { k: 'look', from: 'vet', when: () => ex().some(canVisit) && subOpen('office', 'hands'), go: ['office', 'hands'], text: () => 'Idea: tap one of the paddocks on the map and choose See them up close. They\'re worth a look.' },
  { k: 'garden', from: 'press', when: () => openYet() && !hasBuilt('garden') && S.cash > 1.5 * M, go: ['guests', 'build'], text: () => 'Idea: a Fossil Garden is cheap, and guests forgive a lot more in a pleasant park. It\'s under Guests.' },
  { k: 'centre', from: 'press', when: () => openYet() && !hasBuilt('centre') && S.m >= 6, go: ['guests', 'build'], text: () => 'Idea: a Visitor Center turns the trip into a proper day out. About a fifth more people want to come. It\'s under Guests.' },
  { k: 'herd', from: 'vet', when: () => growable().length > 0 && S.cash > 1 * M, go: ['exhibits', 'build'], text: () => `Idea: the ${DB(growable()[0]).name} would like company. A full herd draws far more people than one or two. Exhibits, Grow a herd.` },
  { k: 'vet', from: 'vet', when: () => ex().length >= 3 && !hasBuilt('vet'), go: ['safety'], text: () => 'Idea: a Veterinary Clinic, under Safety. With one, I catch things before they spread.' },
  { k: 'diner', from: 'press', when: () => !hasBuilt('diner') && Q.guests > 700, go: ['guests', 'build'], text: () => 'Idea: a Restaurant feeds as many people as seven kiosks, and has its own restrooms. It\'s under Guests.' },
  { k: 'backup', from: 'works', when: () => S.b.filter(b => DB(b).gives).length >= 2 && !hasBuilt('backup'), go: ['utilities', 'build'], text: () => 'Idea: a Backup Generator keeps the fences live when the power goes. It does nothing at all until that day.' },
  { k: 'shelter', from: 'rangers', when: () => ex().some(b => DB(b).meat) && !hasBuilt('bunker'), go: ['safety'], text: () => 'Idea: now we have a meat-eater, a Storm Shelter would keep 1,500 guests safe if it ever gets out. It\'s under Safety.' },
  { k: 'land', from: 'works', when: () => S.intro.plans && S.m >= 24 && subOpen('utilities', 'land'), go: ['utilities', 'land'], text: () => 'Idea: my people can reshape the island. Dig a pond, raise high ground for a ranger post, even build a waterfall. Utilities, Landscape.' },
  { k: 'lodge', from: 'money', when: () => Q.guests > 1500 && !hasBuilt('lodge'), go: ['guests', 'build'], text: () => 'Idea: the Lagoon Lodge. People who stay the night spend money twice. It\'s expensive, and it only fills once the park is busy.' }
];
function ideaTick() { // at most one every three months, never in a month an adviser introduced something
  S.idea = S.idea || {}; if (S.m < 3 || S.m - (S.ideaM ?? -9) < 3 || (S.introM ?? -9) >= S.m) return;
  const i = IDEAS.find(i => !S.idea[i.k] && i.when()); if (!i) return; S.idea[i.k] = S.m; S.ideaM = S.m; news(i.from, i.text()); S.newsGo = { text: i.text(), go: i.go };
}

function introDlg(t) {
  const go = () => { unlock(t.t, t.p); (t.also || []).forEach(k => { if (S.unl) S.unl[k] = 1; }); }, show = () => { go(); if (!t.stay) setTimeout(openTab(t.t, t.p), 0); };
  const choices = [{ label: t.label, go1: 1, go: show }].concat(t.meet || t.now ? [] : [{ label: 'Later', note: 'It stays in the menus', go }]);
  dlg(t.meet ? { art: 'meet:' + t.from, title: who(t.from), text: t.text(), choices } : { from: t.from, title: t.title, text: t.text(), more: t.more && t.more(), choices });
  tone(660, .09, .04, 'triangle'); tone(880, .12, .04, 'triangle', 0, .09);
}
function guide() { // runs a few times a second: is it somebody's turn to speak?
  if (!live || !S || S.over || modal || !S.unl || ghost || !$('panel').hidden) return; S.intro = S.intro || {};
  priceWatch(); const t = INTROS.find(t => !S.intro[t.k] && t.when()); if (!t) return ideaTick();
  if (t.quiet) { S.intro[t.k] = 1; unlock(t.t, t.p); return; }
  if (!t.meet && !t.now && (S.m - (S.introM ?? -9) < 3 || (S.lastAsk ?? -9) >= S.m)) return ideaTick(); // after the opening, one every three months at most, and never on top of something else that month
  S.intro[t.k] = 1; if (!t.meet && !t.now) S.introM = S.m; introDlg(t);
}
