// The rules of the park. No drawing here, so automated players can test it.
const N = 28, MID = 14, START_YEAR = 1990, SAVE = 'dino-park-strategy-1';
const K = 1e3, M = 1e6;

// ---- what can be built ----
// s = [tiles wide, tiles deep], up = running cost a month, draw = guests a day it can pull in at a fair price
// danger 0-10, mw = power, res = [research cost, months], need = must be researched first
const SPECIES = {
  hypsi:  { name: 'Hypsilophodon', s: [2, 2], cost: .26 * M, up: 10 * K, draw: 33, danger: 1, mw: .1, info: 'Waist-high, nervous and very fast. A good place to start.' },
  scute:  { name: 'Scutellosaurus', s: [2, 2], cost: .36 * M, up: 13 * K, draw: 43, danger: 1, mw: .1, info: 'The size of a big dog, with hundreds of bony studs down its back.' },
  hetero: { name: 'Heterodontosaurus', s: [2, 2], cost: .45 * M, up: 16 * K, draw: 54, danger: 1, mw: .1, need: 'hypsi', res: [.06 * M, 2], info: 'Small and odd: it has three different kinds of teeth.' },
  psitta: { name: 'Psittacosaurus', s: [2, 2], cost: .56 * M, up: 19 * K, draw: 66, danger: 1, mw: .1, res: [.09 * M, 2], info: 'It has a beak like a parrot, and bristles on its tail.' },
  coelo:  { name: 'Coelophysis', s: [3, 2], cost: .72 * M, up: 25 * K, draw: 83, danger: 2, mw: .2, res: [.12 * M, 3], info: 'A slim little hunter that eats lizards and insects. It moves in a group.' },
  proto:  { name: 'Protoceratops', s: [3, 2], cost: .9 * M, up: 31 * K, draw: 100, danger: 2, mw: .2, res: [.15 * M, 3], need: 'psitta', info: 'A sheep-sized cousin of Triceratops, frill and all.' },
  dryo:   { name: 'Dryosaurus', s: [3, 3], cost: 1.1 * M, up: 39 * K, draw: 115, danger: 1, mw: .2, info: 'Small plant-eater. Cheap to keep, and few people have heard of it.' },
  campto: { name: 'Camptosaurus', s: [3, 3], cost: 1.85 * M, up: 59 * K, draw: 172, danger: 2, mw: .3, need: 'dryo', info: 'A steady, unglamorous plant-eater. Reliable, barely profitable.' },
  scelid: { name: 'Scelidosaurus', s: [3, 3], cost: 2.3 * M, up: 67 * K, draw: 207, danger: 2, mw: .3, res: [.25 * M, 4], need: 'scute', info: 'An early armored dinosaur. Slow, sturdy and hard to upset.' },
  ouran:  { name: 'Ouranosaurus', s: [4, 3], cost: 2.8 * M, up: 79 * K, draw: 242, danger: 2, mw: .3, res: [.3 * M, 4], need: 'campto', info: 'It has a tall sail along its back that shows up well in photographs.' },
  plateo: { name: 'Plateosaurus', s: [4, 3], cost: 3.1 * M, up: 85 * K, draw: 257, danger: 2, mw: .3, res: [.35 * M, 5], info: 'Long-necked and large enough to photograph well.' },
  kentro: { name: 'Kentrosaurus', s: [4, 3], cost: 4.4 * M, up: 110 * K, draw: 395, danger: 4, mw: .5, res: [.8 * M, 8], need: 'scelid', info: 'Spikes along the back and tail. The first animal guests ask for by name.' },
  pachy:  { name: 'Pachycephalosaurus', s: [3, 3], cost: 4.8 * M, up: 115 * K, draw: 430, danger: 4, mw: .4, res: [.7 * M, 7], need: 'hetero', info: 'The one with the domed head. It settles arguments by head-butting, including arguments with fences.' },
  iguan:  { name: 'Iguanodon', s: [4, 4], cost: 5.4 * M, up: 128 * K, draw: 482, danger: 3, mw: .5, res: [.9 * M, 7], need: 'ouran', info: 'One of the first dinosaurs ever named. It has a spike for a thumb.' },
  rham:   { name: 'Rhamphorhynchus Aviary', s: [4, 4], cost: 6.4 * M, up: 150 * K, draw: 530, danger: 3, mw: .6, res: [1.2 * M, 9], air: 1, info: 'A netted dome of flying reptiles. Safe, but the dome is costly to maintain.' },
  cerato: { name: 'Ceratosaurus', s: [4, 4], cost: 8.2 * M, up: 178 * K, draw: 680, danger: 7, mw: 1, res: [1.9 * M, 12], need: 'coelo', meat: 1, info: 'Your first large predator. Guests pay for teeth. So do insurers.' },
  amarg:  { name: 'Amargasaurus', s: [5, 4], cost: 11.5 * M, up: 215 * K, draw: 870, danger: 4, mw: .8, res: [2.4 * M, 10], need: 'plateo', info: 'A long-necked giant with two rows of tall spines down its neck.' },
  para:   { name: 'Parasaurolophus', s: [5, 4], cost: 13 * M, up: 235 * K, draw: 960, danger: 3, mw: .9, res: [2.8 * M, 11], need: 'iguan', info: 'The duckbill with the long hollow crest. It honks through it, and you can hear it across the island.' },
  stego:  { name: 'Stegosaurus', s: [5, 4], cost: 15 * M, up: 260 * K, draw: 1080, danger: 5, mw: 1, res: [3.2 * M, 12], need: 'kentro', info: 'A household name, and the first exhibit with a real margin.' },
  ptera:  { name: 'Pteranodon Aviary', s: [5, 4], cost: 17 * M, up: 280 * K, draw: 1200, danger: 4, mw: 1.2, res: [3.6 * M, 12], need: 'rham', air: 1, info: 'The one everybody calls a pterodactyl: a long crest and a twenty-foot wingspan. It needs a much bigger dome.' },
  trike:  { name: 'Triceratops', s: [5, 5], cost: 24 * M, up: 320 * K, draw: 1450, danger: 5, mw: 1.2, res: [4.5 * M, 14], need: 'proto', info: 'Families plan vacations around it. Needs a great deal of room.' },
  dilo:   { name: 'Dilophosaurus', s: [4, 4], cost: 21 * M, up: 270 * K, draw: 1150, danger: 8, mw: 1.4, res: [4 * M, 13], need: 'cerato', meat: 1, info: 'Compact, popular and quick. Earns well for the space.' },
  brach:  { name: 'Brachiosaurus', s: [6, 5], cost: 36 * M, up: 430 * K, draw: 2150, danger: 3, mw: 1.2, res: [6.5 * M, 16], need: 'amarg', info: 'Visible from the ferry. Takes up more land than anything else.' },
  raptor: { name: 'Velociraptor', s: [4, 4], cost: 44 * M, up: 520 * K, draw: 2600, danger: 9, mw: 2.5, res: [9 * M, 18], need: 'dilo', meat: 1, info: 'Intelligent. It tests the fence in a different place each day.' },
  trex:   { name: 'Tyrannosaurus rex', s: [6, 5], cost: 85 * M, up: 900 * K, draw: 5200, danger: 10, mw: 4, res: [18 * M, 24], need: 'raptor', meat: 1, info: 'The reason people know the word dinosaur.' }
};
const BUILDS = {
  wc:      { cat: 'guests', name: 'Restrooms', s: [1, 1], cost: 140 * K, up: 4 * K, wc: 450, info: 'Serves 450 guests a day.' },
  kiosk:   { cat: 'guests', name: 'Food Kiosk', s: [1, 1], cost: 190 * K, up: 7 * K, food: 400, info: 'Serves 400 guests a day. Guests who eat spend about $8 more.' },
  centre:  { cat: 'guests', name: 'Visitor Center', s: [4, 3], cost: 3.6 * M, up: 34 * K, mw: .4, one: 1, info: 'Raises demand for the whole park by 20%.' },
  diner:   { cat: 'guests', name: 'Restaurant', s: [2, 2], cost: 1.9 * M, up: 42 * K, mw: .3, food: 3000, wc: 1200, info: 'Feeds 3,000 a day and has its own restrooms.' },
  garden:  { cat: 'guests', name: 'Fossil Garden', s: [2, 2], cost: 420 * K, up: 5 * K, nice: 5, info: 'Makes the park pleasanter. Guests forgive more.' },
  lodge:   { cat: 'guests', name: 'Lagoon Lodge', s: [3, 3], cost: 11 * M, up: 190 * K, mw: .8, rooms: 130, info: '130 rooms. You set the nightly rate under Guests, Happiness. Only fills once the park is busy.' },
  heli:    { cat: 'guests', name: 'Helipad', s: [2, 2], cost: 2.3 * M, up: 34 * K, seats: 120, fare: 60, loud: 1, info: 'Brings 120 guests a day who pay about $60 each on top for the flight. Noisy, and grounded by storms.' },
  strip:   { cat: 'guests', name: 'Airstrip', s: [7, 2], cost: 9.5 * M, up: 130 * K, seats: 1600, loud: 2, year: 1994, info: 'Brings 1,600 guests a day without a ferry. Very noisy, grounded by storms, and it eats land.' },
  gen:     { cat: 'utility', name: 'Diesel Generator', s: [2, 2], cost: 1.2 * M, up: 18 * K, gives: 3, ugly: 1, info: 'Supplies 3 MW. Ugly: keep it away from where guests go.' },
  lab:     { cat: 'utility', name: 'Genetics Lab', s: [3, 2], cost: 2.8 * M, up: 30 * K, mw: .6, one: 1, info: 'Every animal is grown here, even the small ones that need no research. It also runs your research.' },
  geo:     { cat: 'utility', name: 'Geothermal Plant', s: [3, 3], cost: 15 * M, up: 70 * K, gives: 14, ugly: 1, rx: 'b_geo', info: 'Supplies 14 MW and rarely fails.' },
  backup:  { cat: 'utility', name: 'Backup Generator', s: [1, 1], cost: 620 * K, up: 5 * K, back: 2.5, ugly: 1, info: 'Keeps 2.5 MW of fences live in a power cut. Does nothing at all until then.' },
  works:   { cat: 'utility', name: 'Maintenance Depot', s: [2, 2], cost: 780 * K, up: 18 * K, keeps: 5, ugly: 1, info: 'Looks after the fences and machinery of 5 exhibits.' },
  ranger:  { cat: 'safety', name: 'Ranger Station', s: [2, 1], cost: 540 * K, up: 18 * K, range: 6.5, info: 'Responds to escapes within range.' },
  vet:     { cat: 'safety', name: 'Veterinary Clinic', s: [2, 2], cost: 1.1 * M, up: 30 * K, vet: 1, info: 'Catches illness before it spreads.' },
  tower:   { cat: 'guests', name: 'Observation Tower', s: [1, 1], cost: 700 * K, up: 9 * K, mw: .1, reach: 3, rx: 'b_tower', info: 'Exhibits within three squares draw 10% more people. It does not add up: two towers by one exhibit count once.' },
  mill:    { cat: 'utility', name: 'Feed Mill', s: [2, 2], cost: 1.8 * M, up: 22 * K, mw: .3, mill: 6, ugly: 1, rx: 'b_mill', info: 'Exhibits within six squares cost a fifth less to feed. Ugly.' },
  bunker:  { cat: 'safety', name: 'Storm Shelter', s: [2, 1], cost: 900 * K, up: 3 * K, hide: 1500, info: 'Protects 1,500 guests when something gets out.' }
};
// Small things to buy for a building you already have. They take no land. pull = more guests for that exhibit, to = which buildings can have it.
const XTRA = {
  bench:   { to: b => DB(b).sp, name: 'Benches and shade', cost: 9 * K, nice: .3, info: 'Somewhere to sit out of the sun.' },
  sign:    { to: b => DB(b).sp, name: 'Information signs', cost: 16 * K, pull: .02, info: 'Draws 2% more people.' },
  photo:   { to: b => DB(b).sp, name: 'Photo spot', cost: 39 * K, pull: .03, info: 'Draws 3% more people.' },
  cart:    { to: b => DB(b).sp, name: 'Snack cart', cost: 38 * K, up: 1.2 * K, food: 110, info: 'Feeds 110 guests a day.' },
  light:   { to: b => DB(b).sp, name: 'Evening lights', cost: 68 * K, pull: .035, info: 'Draws 3.5% more, and looks good after dark.' },
  deck:    { to: b => DB(b).sp, name: 'Viewing platform', cost: 145 * K, pull: .07, info: 'Draws 7% more people.' },
  stalls:  { to: b => b.k === 'wc', name: 'Extra stalls', cost: 40 * K, up: 1 * K, wc: 160, info: 'Serves 160 more guests a day.' },
  hatch:   { to: b => b.k === 'kiosk', name: 'Second window', cost: 52 * K, up: 1.6 * K, food: 140, info: 'Serves 140 more guests a day.' },
  terrace: { to: b => b.k === 'diner', name: 'Shaded terrace', cost: 130 * K, up: 5 * K, food: 600, nice: .6, info: 'Seats 600 more guests a day.' },
  fount:   { to: b => b.k === 'garden', name: 'Fountain', cost: 45 * K, nice: 1.2, info: 'Makes the garden a place to stop.' },
  hedge:   { to: b => DB(b).ugly, name: 'Screen of palms', cost: 34 * K, info: 'Hides it from guests.' }
};
const DEF = {};
// ---- development trees. Each building can be rebuilt in place as a better version, once the lab has drawn up the plans.
// set: what changes. res: [cost, months] in the lab. up: price to rebuild in place. mo: months it is out of service while the work is done.
const UPG = {
  gen: [{ name: 'Twin Diesel Plant', set: { gives: 6, up: 30 * K }, res: [.15 * M, 2], up: 1.4 * M, mo: 1, info: 'Twice the power on the same ground.' },
    { name: 'Gas Turbine Plant', set: { gives: 10, up: 44 * K, ugly: 0 }, res: [.5 * M, 4], up: 3.2 * M, mo: 1, info: 'Ten MW, and quiet and clean enough to stand beside guests.' },
    { name: 'Fuel Cell Plant', set: { gives: 16, up: 60 * K, ugly: 0 }, res: [.9 * M, 5], up: 5 * M, mo: 1, info: '16 MW from white tanks and quiet humming. Clean enough to put beside the restaurants.' }],
  backup: [{ name: 'Battery Bank', set: { back: 6, up: 7 * K }, res: [.1 * M, 2], up: .5 * M, mo: 0, info: 'Holds 6 MW of fences in a power cut instead of 2.5.' },
    { name: 'Grid Storage', set: { back: 12, up: 12 * K }, res: [.4 * M, 3], up: 1.4 * M, mo: 0, info: 'Holds 12 MW of fences in a power cut, twice the Battery Bank.' }],
  works: [{ name: 'Workshop', set: { keeps: 8, up: 26 * K }, res: [.12 * M, 2], up: .7 * M, mo: 1, info: 'Looks after 8 exhibits instead of 5.' },
    { name: 'Engineering Yard', set: { keeps: 12, up: 36 * K }, res: [.3 * M, 3], up: 1.3 * M, mo: 1, info: 'Looks after 12 exhibits.' },
    { name: 'Engineering Center', set: { keeps: 18, up: 55 * K, ugly: 0 }, res: [.8 * M, 4], up: 3 * M, mo: 1, info: 'Glass offices over the workshops. Looks after 18 exhibits, and guests don\'t mind the sight of it.' }],
  lab: [{ name: 'Sequencing Wing', set: { up: 48 * K, fast: .7 }, res: [.3 * M, 3], up: 2.2 * M, mo: 0, info: 'Every research project takes 30% less time.' },
    { name: 'Embryo Nursery', set: { up: 70 * K, fast: .7, nursery: .78 }, res: [.6 * M, 4], up: 3.5 * M, mo: 0, info: 'New exhibits, extra animals and restocking all cost 22% less.' },
    { name: 'Genome Center', set: { up: 110 * K, fast: .55, nursery: .7 }, res: [1.2 * M, 5], up: 6 * M, mo: 0, info: 'Research takes 45% less time, and new animals cost 30% less to grow.' }],
  wc: [{ name: 'Restroom Block', set: { wc: 1200, up: 8 * K }, res: [.06 * M, 2], up: .18 * M, mo: 0, info: 'Serves 1,200 a day on the same square.' },
    { name: 'Comfort Station', set: { wc: 2600, up: 15 * K, mw: .05 }, res: [.25 * M, 3], up: .45 * M, mo: 0, info: 'Serves 2,600 a day on the same square. Two floors, and nobody waits.' },
    { name: 'Guest Services Pavilion', set: { wc: 4500, up: 26 * K, mw: .1, nice: .4 }, res: [.6 * M, 4], up: .9 * M, mo: 1, info: 'Serves 4,500 a day, with lockers and a first-aid desk that make the whole park a little pleasanter.' }],
  kiosk: [{ name: 'Snack Bar', set: { food: 1100, up: 14 * K }, res: [.08 * M, 2], up: .3 * M, mo: 0, info: 'Feeds 1,100 a day on the same square.' },
    { name: 'Food Hall', set: { food: 2400, up: 26 * K, mw: .1 }, res: [.3 * M, 3], up: .6 * M, mo: 0, info: 'Feeds 2,400 a day on the same square: three counters and seats upstairs.' },
    { name: 'Food Court', set: { food: 4200, wc: 600, up: 45 * K, mw: .2 }, res: [.7 * M, 4], up: 1.3 * M, mo: 1, info: 'Feeds 4,200 a day, and has restrooms of its own for 600.' }],
  diner: [{ name: 'Dining Hall', set: { food: 6000, wc: 2400, up: 70 * K, mw: .5, nice: .5 }, res: [.5 * M, 4], up: 2.4 * M, mo: 1, info: 'Feeds 6,000 a day instead of 3,000, with restrooms for 2,400, on the same four squares.' },
    { name: 'Grand Restaurant', set: { food: 10000, wc: 4000, up: 110 * K, mw: .8, nice: 1.5 }, res: [1.1 * M, 5], up: 4 * M, mo: 2, info: 'Feeds 10,000 a day, with restrooms for 4,000. People come back to the park just to eat here.' }],
  garden: [{ name: 'Fern Walk', set: { nice: 12, up: 9 * K }, res: [.1 * M, 2], up: .45 * M, mo: 0, info: 'More than twice as pleasant. Guests forgive a lot more.' },
    { name: 'Botanical Conservatory', set: { nice: 22, up: 16 * K }, res: [.4 * M, 3], up: 1.2 * M, mo: 1, info: 'A glass dome full of the plants the dinosaurs knew. Nearly twice as pleasant as the Fern Walk.' }],
  centre: [{ name: 'Discovery Theater', set: { boost: 1.35, up: 55 * K }, res: [.5 * M, 4], up: 4.5 * M, mo: 2, info: 'Raises demand for the whole park by 35% instead of 20%.' },
    { name: 'Natural History Hall', set: { boost: 1.45, up: 85 * K, mw: .6 }, res: [1 * M, 5], up: 8 * M, mo: 2, info: 'Skeletons, eggs and a hatchery window. Raises demand for the whole park by 45%.' },
    { name: 'Museum of the Dinosaurs', set: { boost: 1.55, up: 125 * K, mw: .9, nice: 1 }, res: [2 * M, 6], up: 14 * M, mo: 3, info: 'The museum every school wants to visit. Raises demand for the whole park by 55%, and makes it pleasanter.' }],
  lodge: [{ name: 'Lagoon Lodge, East Wing', set: { rooms: 260, up: 330 * K }, res: [.4 * M, 3], up: 9 * M, mo: 2, info: '260 rooms instead of 130.' },
    { name: 'Lagoon Lodge Tower', set: { rooms: 450, up: 520 * K }, res: [.8 * M, 4], up: 16 * M, mo: 3, info: '450 rooms in a glass tower with a pool on the roof.' }],
  heli: [{ name: 'Heliport', set: { seats: 320, up: 70 * K }, res: [.3 * M, 3], up: 2.6 * M, mo: 1, info: 'Brings 320 guests a day instead of 120. Just as noisy.' },
    { name: 'Sky Terminal', set: { seats: 600, up: 110 * K }, res: [.7 * M, 4], up: 5 * M, mo: 2, info: 'Brings 600 guests a day instead of 320, through a glass terminal. Still noisy.' }],
  ranger: [{ name: 'Ranger Post with Jeeps', set: { range: 9, up: 26 * K }, res: [.12 * M, 2], up: .5 * M, mo: 0, info: 'Reaches 9 squares instead of 6.5.' },
    { name: 'Air Patrol Base', set: { range: 13, up: 48 * K, loud: 1 }, res: [.45 * M, 4], up: 1.9 * M, mo: 1, info: 'A helicopter. Reaches 13 squares, and guests can hear it.' },
    { name: 'Response Center', set: { range: 16, up: 70 * K, loud: 1 }, res: [.9 * M, 4], up: 3.5 * M, mo: 1, info: 'A glass control room, cameras on every fence and a helicopter on the roof. Reaches 16 squares.' }],
  vet: [{ name: 'Animal Hospital', set: { vet: 2, up: 52 * K }, res: [.25 * M, 3], up: 1.6 * M, mo: 0, info: 'Animals are happier, and nearly every illness is caught early.' },
    { name: 'Veterinary Institute', set: { vet: 3, up: 80 * K }, res: [.6 * M, 4], up: 3 * M, mo: 0, info: 'Specialists for every kind. Animals are happier than any hospital can make them.' }],
  bunker: [{ name: 'Deep Shelter', set: { hide: 4000, up: 6 * K }, res: [.1 * M, 2], up: 1 * M, mo: 0, info: 'Protects 4,000 guests instead of 1,500.' },
    { name: 'Guest Safety Center', set: { hide: 9000, up: 12 * K }, res: [.4 * M, 3], up: 2.2 * M, mo: 0, info: 'Protects 9,000 guests, under a garden roof with a glass entrance.' }],
  strip: [{ name: 'Island Airport', set: { seats: 3200, up: 220 * K }, res: [1.5 * M, 5], up: 18 * M, mo: 3, info: 'Twice the flights: 3,200 guests a day, with a glass terminal and a control tower. Still very noisy.' }],
  geo: [{ name: 'Geothermal Station', set: { gives: 24, up: 100 * K, ugly: 0 }, res: [1.2 * M, 5], up: 12 * M, mo: 2, info: '24 MW instead of 14, in white towers people stop to photograph.' }],
  tower: [{ name: 'Skywalk Tower', set: { reach: 5, up: 16 * K }, res: [.4 * M, 3], up: 1.4 * M, mo: 1, info: 'A glass pod on a white spire. Exhibits within five squares draw 10% more people, instead of three.' }],
  mill: [{ name: 'Feed Science Lab', set: { mill: 9, up: 30 * K, ugly: 0 }, res: [.5 * M, 3], up: 2.4 * M, mo: 1, info: 'Exhibits within nine squares cost a fifth less to feed, and it is no longer an eyesore.' }]
};
// Exhibits have one tree of their own, and every paddock is rebuilt separately.
const PEN = [{ name: 'Moat', res: [.25 * M, 3], f: .14, mo: 1, info: 'A dry moat inside the fence. Escapes are about half as likely.' },
  { name: 'Viewing Gallery', res: [.5 * M, 4], f: .18, mo: 1, info: 'A covered gallery along the moat. The exhibit draws 15% more people.' },
  { name: 'Glass Sphere Rides', res: [1.6 * M, 6], f: .22, mo: 2, herb: 1, info: 'Guests roll right in among the animals inside glass balls, steering themselves. Nobody can explain how the steering works, or why the animals put up with it. Plant-eaters only. The exhibit draws 25% more people, and some balls come back with tooth marks.' }];
const penOk = (b, l) => !!PEN[l - 1] && !(PEN[l - 1].herb && (DEF[b.k].meat || DEF[b.k].air)); // the glass balls are for plant-eaters on the ground
const penCost = (b, l) => Math.round(DEF[b.k].cost * PEN[l - 1].f / 1e4) * 1e4;
const TD = {}; Object.keys(UPG).forEach(k => { let c = 0; TD[k] = [null]; UPG[k].forEach((u, i) => { c += u.up; TD[k].push(Object.assign({}, BUILDS[k], u.set, { name: u.name, info: u.info, cost: BUILDS[k].cost + c })); }); });
const DB = b => (b.lv && TD[b.k] && TD[b.k][b.lv]) || DEF[b.k];
// Plans the lab can draw up, alongside the animals. u_gen1 is the first upgrade of the generator; b_tower is a new kind of building; p_1 is the moat.
const PROJ = {}; Object.keys(UPG).forEach(k => UPG[k].forEach((u, i) => PROJ[`u_${k}${i + 1}`] = { name: u.name, res: u.res, need: i ? `u_${k}${i}` : null, get info() { return `${u.info} Rebuild a ${i ? UPG[k][i - 1].name : BUILDS[k].name} in place for ${short(u.up)}${u.mo ? `, out of service for ${u.mo === 1 ? 'a month' : u.mo + ' months'}` : ''}.`; }, line: k, lv: i + 1 }));
Object.assign(PROJ, { b_geo: { name: 'Geothermal Plant', res: [1.2 * M, 6], need: 'u_gen1', info: 'A new kind of power plant: 14 MW, and it rarely fails. It costs $15M to build.', make: 'geo' },
  b_tower: { name: 'Observation Tower', res: [.15 * M, 2], info: 'A new building. Exhibits within three squares draw 10% more people.', make: 'tower' },
  b_mill: { name: 'Feed Mill', res: [.3 * M, 3], info: 'A new building. Exhibits within six squares cost a fifth less to feed.', make: 'mill' },
  t_earth: { name: 'Earthworks', res: [.1 * M, 2], info: 'Diggers and dump trucks. Fill in a square of river or pond to build on, or dig a pond beside an exhibit to give it a view.', land: 1 },
  t_dredge: { name: 'Dredging', res: [.25 * M, 3], need: 't_earth', info: 'A dredger to cut waterways. Extend a river, pond or the sea inland one square at a time, cheaper than digging ponds, so a channel can run past a row of exhibits and give each of them a view.', land: 1 },
  t_reclaim: { name: 'Land Reclamation', res: [2.4 * M, 8], need: 't_dredge', info: 'The dredgers pump sand from the seabed behind a sea wall, the way Hong Kong and Singapore built airports. New land, one square at a time, in the shallows next to the shore. The most expensive ground on the island.', land: 1 },
  t_grade: { name: 'Grading', res: [.2 * M, 2], need: 't_earth', info: 'Raise a square into high ground for a ranger station, or level a hill to build on.', land: 1 },
  t_blast: { name: 'Blasting', res: [.35 * M, 3], need: 't_earth', info: 'Clear rock away, one square at a time. Expensive, and the only way to build where the cliffs are.', land: 1 },
  t_falls: { name: 'Cascade', res: [1.1 * M, 5], need: 't_blast', info: 'Build a waterfall of your own: two squares of cliff with a pool beneath. Exhibits within three squares draw 30% more people.', land: 1 },
  x_move: { name: 'Paddock Relocation', res: [2.5 * M, 6], need: 'p_1', info: 'Cranes, crates and a convoy at night: a whole exhibit taken down and put up somewhere else, animals and all. It costs well over half what the exhibit did, it is closed for two months, and the animals hate every minute of it.', move: 1 },
  p_1: { name: 'Moat', res: PEN[0].res, info: `${PEN[0].info} Each exhibit is rebuilt separately, for about a seventh of what it cost.`, pen: 1 },
  p_2: { name: 'Viewing Gallery', res: PEN[1].res, need: 'p_1', info: `${PEN[1].info} Each exhibit is rebuilt separately, after its moat.`, pen: 2 },
  p_3: { name: 'Glass Sphere Rides', res: PEN[2].res, need: 'p_2', info: `${PEN[2].info} Each exhibit is rebuilt separately, after its gallery.`, pen: 3 } });
PROJ.u_geo1.need = 'b_geo'; PROJ.u_tower1.need = 'b_tower'; PROJ.u_mill1.need = 'b_mill'; // a better version of a building only after the plans for the building itself
const RX = k => SPECIES[k] || PROJ[k];
// ---- the depot's drawing office: plans for better buildings and for reshaping the land. While its engineers are drawing, the crews look after fewer exhibits.
const PLAN_COST = 3, planQ = () => S.planQ || (S.planQ = []), hasDepot = () => S.b.some(b => b.k === 'works' && b.on && S.m >= b.ready);
// Every depot has its own drawing office: one plan each at a time. S.plans is what's being drawn; S.plan stays as the first of them, for everything that only asks whether anything is.
const planSlots = () => S.b.filter(b => b.k === 'works' && b.on && S.m >= b.ready).length, plansNow = () => { const P = S.plans || (S.plans = S.plan ? [S.plan] : []); if (S.plan !== (P[0] || null)) S.plan = P[0] || null; return P; }, /* after a load the two are separate copies: the list wins */ syncPlan = () => { S.plan = plansNow()[0] || null; }, planOf = k => plansNow().find(p => p.k === k);
const planLeft = p => Math.ceil(p.left / (p.rush ? 2 : 1)); // months on the calendar
const planBusy = k => !!planOf(k) || planQ().includes(k), RUSH = 3; // rushed plans go twice as fast for three times the money each month
const canPlan = k => !!PROJ[k] && !S.known[k] && (!PROJ[k].need || S.known[PROJ[k].need]), canQueuePlan = k => !!PROJ[k] && !S.known[k] && !planBusy(k) && (!PROJ[k].need || S.known[PROJ[k].need] || planBusy(PROJ[k].need));
function drawPlan(k) { const d = PROJ[k]; plansNow().push({ k, left: d.res[1], of: d.res[1], per: Math.round(d.res[0] / d.res[1]) }); syncPlan(); S.planQ = planQ().filter(x => x !== k); figure(); }
function stopPlan(k) { const p = planOf(k); if (!p) return; S.plans = plansNow().filter(x => x !== p); syncPlan(); S.planQ = [k].concat(planQ().filter(x => x !== k)); figure(); }
function queuePlan(k) { if (!canQueuePlan(k)) return false; if (plansNow().length < planSlots() && canPlan(k)) drawPlan(k); else planQ().push(k); return true; }
function unplan(k) { let Q = planQ().filter(x => x !== k), n = -1; while (n !== Q.length) { n = Q.length; Q = Q.filter(x => !PROJ[x].need || S.known[PROJ[x].need] || !!planOf(PROJ[x].need) || Q.includes(PROJ[x].need)); } S.planQ = Q; }
function planNext() { if (!hasDepot()) return false; let any = false; for (const k of planQ().slice()) { if (plansNow().length >= planSlots()) break; if (canPlan(k)) { drawPlan(k); any = true; } } S.planQ = planQ().filter(k => !S.known[k] && !planOf(k)); return any; }
function planMonth() { if (!plansNow().length) return planNext(); if (!hasDepot()) return; plansNow().slice(0, planSlots()).forEach(p => { p.left -= p.rush ? 2 : 1; if (p.left > 0) return; p.left = 0; const k = p.k; S.known[k] = 1; S.plans = plansNow().filter(x => x !== p); syncPlan(); const ub = upNow(); news('works', `Plans for the ${PROJ[k].name} are ready.${PROJ[k].move ? ' Tap an exhibit on the map and choose Move.' : PROJ[k].land ? ' Utilities, Landscape.' : ub ? ` Tap your ${DB(ub).name} on the map and choose Upgrade.` : ''}`); HOOK.planDone(k, ub); }); syncPlan(); planNext(); }
const depotKeeps = () => Math.max(0, sumOf('works', 'keeps') - PLAN_COST * Math.min(plansNow().length, planSlots()));
// ---- terraforming. Each change is kept in S.tf (square -> ground) and laid over the island's own ground whenever it is loaded.
const SHAPE_T = {
  fill: { name: 'Fill in water', need: 't_earth', cost: 80 * K, from: [1], to: 0, say: 'River or pond becomes ground you can build on.' },
  dig: { name: 'Dig a pond', need: 't_earth', cost: 120 * K, from: [0], to: 1, say: 'An exhibit beside it gets a view, 12% more people.' },
  dredge: { name: 'Dredge a waterway', need: 't_dredge', cost: 60 * K, from: [0, 4], to: 1, adj: 1, say: 'Water reaches one square further inland. It must touch a river, a pond or the sea. Exhibits beside it get a view, 12% more people.' },
  reclaim: { name: 'Reclaim land from the sea', need: 't_reclaim', cost: 1.1 * M, sea: 1, say: 'A walled square of new ground in the shallows, touching the shore. Only where the water is shallow, and not in the way of the dock.' },
  raise: { name: 'Raise high ground', need: 't_grade', cost: 150 * K, from: [0], to: 4, say: 'A ranger station on high ground reaches three squares further.' },
  lower: { name: 'Level a hill', need: 't_grade', cost: 100 * K, from: [4], to: 0, say: 'High ground becomes ordinary ground.' },
  blast: { name: 'Blast away rock', need: 't_blast', cost: 320 * K, from: [2], to: 0, say: 'Cliff becomes ground you can build on.' },
  falls: { name: 'Build a waterfall', need: 't_falls', cost: 6 * M, from: [0, 4], to: 3, w: 2, say: 'Two squares of cliff with a pool in front. Tap where the pool should go: the cliff goes on the two squares behind it.' }
};
const wet = (x, y) => !isLand(x, y) || terr(x, y) === 1 || terr(x, y) === 3;
const shapeOk = (k, x, y) => { const T = SHAPE_T[k], gy = GATE.y, sq = []; if (T.sea) return x >= 1 && y >= 1 && x < N - 1 && y < N - 1 && !isLand(x, y) && coast(x, y) > -2.6 && !(Math.abs(x - MID) <= 2 && y >= gy - 1) && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(d => isLand(x + d[0], y + d[1])); if (T.adj && ![[1, 0], [-1, 0], [0, 1], [0, -1]].some(d => wet(x + d[0], y + d[1]))) return false; for (let i = 0; i < (T.w || 1); i++) { sq.push([x + i, y]); if (T.w) sq.push([x + i, y - 1]); } return sq.every(([i, j]) => isLand(i, j) && !at(i, j) && !entrance(i, j) && !(Math.abs(i - MID) <= 1 && j >= gy - 6) && (j !== y || T.from.includes(terr(i, j))) && (j === y || terr(i, j) !== 1)); };
function reshape(k, x, y) { const T = SHAPE_T[k]; if (!S.known[T.need] || !shapeOk(k, x, y) || S.cash < T.cost) return false; S.cash -= T.cost; S.tfN = (S.tfN || 0) + 1; if (T.sea) { (S.rec = S.rec || {})[id(x, y)] = 1; S.t[id(x, y)] = 3; relink(); figure(); return true; } S.tf = S.tf || {}; for (let i = 0; i < (T.w || 1); i++) { S.tf[id(x + i, y)] = T.to; if (T.w) S.tf[id(x + i, y - 1)] = 2; S.t[id(x + i, y)] = 0; } if (T.w) (S.tfFalls = S.tfFalls || []).push([x, y, T.w]); layTf(); S.tfN = (S.tfN || 0) + 1; relink(); figure(); return true; }
function layTf() { if (typeof S === 'undefined' || !S || !S.tf) return; for (const k in S.tf) TERR[+k] = S.tf[k]; (S.tfFalls || []).forEach(f => { if (!FALLS.some(g => g[0] === f[0] && g[1] === f[1])) FALLS.push(f.slice()); }); }
const topLv = k => { let l = 0; while (UPG[k] && UPG[k][l] && S.known[`u_${k}${l + 1}`]) l++; return l; };
const upNow = () => S.b.find(b => S.m >= b.ready && !b.gone && nextUp(b)); // something you own that you have the plans to rebuild
const nextUp = b => { if (DEF[b.k].sp) { const l = (b.lv || 0) + 1; return penOk(b, l) && S.known['p_' + l] ? { name: PEN[l - 1].name, cost: penCost(b, l), mo: PEN[l - 1].mo, lv: l } : null; } const l = (b.lv || 0) + 1, u = UPG[b.k] && UPG[b.k][l - 1]; return u && S.known[`u_${b.k}${l}`] ? { name: u.name, cost: Math.round(u.up * mod('build')), mo: u.mo, lv: l } : null; };
const labAt = f => S.b.filter(b => b.k === 'lab' && b.on && S.m >= b.ready).reduce((a, b) => Math.min(a, DB(b)[f] || 1), 1);
const sumOf = (k, f, ok = () => true) => S.b.filter(b => b.k === k && b.on && S.m >= b.ready && ok(b)).reduce((a, b) => a + (DB(b)[f] || 0), 0);
function upgrade(b) { const u = nextUp(b); if (!u || S.cash < u.cost || S.m < b.ready) return false; S.cash -= u.cost; b.lv = u.lv; b.cond = b.told = 100; b.toldAt = S.m; if (u.mo) b.ready = S.m + u.mo; b.upAt = S.m; relink(); figure(); HOOK.upgraded && HOOK.upgraded(b); return true; }
Object.keys(SPECIES).forEach(k => DEF[k] = Object.assign(SPECIES[k], { cat: 'exhibit', sp: 1 })); Object.assign(DEF, BUILDS);
const CLEAR = 9 * K, RAZE = .04;
const DOCK = [[0, 900, 'Jetty'], [2.4 * M, 2200, 'Ferry terminal'], [12 * M, 5500, 'Harbor'], [38 * M, 22000, 'Deep-water port']];
// Extra ferries: [price, running cost a month] at each size of dock. Each adds 40% of the dock's seats.
const BOAT = [[.8 * M, 20 * K], [1.9 * M, 48 * K], [4.6 * M, 115 * K], [15 * M, 420 * K]], MAXBOATS = 4;
const ferrySeats = () => { const n = 1 + S.boats * .4, broke = S.m < S.ferryOut; return DOCK[S.dock][1] * (broke ? n - (S.boats ? .4 : .6) : n); }; // a lone ferry that breaks down is covered by a small hired boat
const dockCost = () => DOCK[S.dock + 1][0] + S.boats * (BOAT[S.dock + 1][0] - BOAT[S.dock][0]);
const LOANS = [
  { id: 's', name: 'Development loan', sum: 3 * M, rate: .085, months: 144 },
  { id: 'm', name: 'Commercial loan', sum: 8 * M, rate: .1, months: 180 },
  { id: 'l', name: 'Expansion bond', sum: 25 * M, rate: .095, months: 180 },
  { id: 'x', name: 'Bridging loan', sum: 2 * M, rate: .26, months: 24 }
];

// What it costs to serve one guest for one day. The last part is overtime and crowding, which climbs steeply as the seats to the island fill up.
const SERVE = [['Transport fuel and crew', 1.2], ['Guest staff', .9], ['Cleaning and trash', .5], ['First aid and breakages', .3]], SERVE1 = SERVE.reduce((a, c) => a + c[1], 0), CROWD = 8;
const CARE = [-.7, 0, 1.7], serve1 = () => SERVE1 + CARE[S.service] + WAGE * rivalPull(); // the service standard changes what each guest costs
// Competition. A second park is a close substitute, so fewer people come at every price, and the gap widens the more you charge: demand moves left and gets flatter.
// It never lifts demand above what it would be without him. It also bids up wages.
// A good reputation makes this park harder to swap for his, which weakens all three.
const FLAT = .19, WAGE = .22; let alone = 0; // alone: work the sums as if he did not exist
const rivalPull = () => { const r = S.rv; if (alone || !r || r.ch.open == null || r.ch.fall != null) return 0; return Math.min(1, (S.m - r.ch.open + 1) / 12) * (r.done === 2 ? 1.7 : r.done === 1 ? .45 : 1) * clamp(1.45 - S.rep / 85, .35, 1.3); };
const flat1 = () => 1 + FLAT * rivalPull(), pullAt = x => { const v = Math.max(.35, x); return 1 + .35 * (flat1() - 1) - flat1() * v; }; // x: the price next to what guests think is fair
function withoutHim(f) { const q = Q; alone = 1; figure(); const v = f(); alone = 0; Q = q; return v; }
const marginal = (g, cap) => serve1() + CROWD * Math.pow(g / cap, 4); // cost of the next guest
const serveAll = (g, cap) => g * serve1() + CROWD * g * Math.pow(g / cap, 4) / 5; // a day's total: the area under that curve

let S, HOOK = { news() { }, ask() { }, end() { }, changed() { }, alarm() { }, meet() { return false; }, name() { }, debut() { }, idleLab() { }, planDone() { }, rung() { }, goTo() { } };
const R = () => Math.random(), ri = n => Math.floor(R() * n), clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const usd = n => (n < 0 ? '-$' : '$') + Math.abs(Math.round(n)).toLocaleString('en-US');
const short = n => { const a = Math.abs(n), s = n < 0 ? '-$' : '$'; return a >= 1e9 ? s + (a / 1e9).toFixed(2) + 'B' : a >= 1e6 ? s + (a / 1e6).toFixed(a < 1e7 ? 2 : 1).replace(/\.?0+$/, '') + 'M' : a >= 1e3 ? s + Math.round(a / 1e3) + 'K' : s + Math.round(a); };
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], when = m => MON[m % 12] + ' ' + (START_YEAR + Math.floor(m / 12)), year = () => START_YEAR + S.m / 12;
const who = k => k === 'exguy' ? `Guy Shady, ${YOURS.rival.park}` : k === 'works' && S && !S.eng.on ? (S.eng.hired ? 'Chief Engineer ' : 'Interim Chief Engineer ') + YOURS.successor : k === 'rival' ? YOURS.rival.name : YOURS.advisers[k] || INVN(k);

// ---- the island ----
const id = (x, y) => x + y * N;
const ISLE_NOW = 10.3; let ISLE = ISLE_NOW; // radius in tiles. Older saves are moved onto the bigger map when they load.
// The islands for sale at the start. r is the radius in tiles; shape is how lumpy the coast is and how far it's stretched east to west.
// What an island does to the park lasts for good. They are much the same size: the ground is what differs.
const START_CASH = 48 * M, LANDS = {
  gull: { name: 'Gull Cay', r: 12, shape: [.5, .4, 0], price: 29 * M, say: 'Low and marshy, twenty minutes from the mainland.', does: 'More guests make the trip, and there is water beside a lot of the land. The lagoon and creeks leave few places for the biggest paddocks.', mods: [['crowd', 1.05]], has: 'A lagoon in the middle, creeks out to the sea, three ponds and a little high ground.', terr: [['blob', 1, 14, 11, 3.3], ['river', [[17, 11], [21, 9], [27, 9]]], ['river', [[13, 8], [12, 5], [12, 1]]], ['blob', 1, 7, 8, 1.7], ['blob', 1, 21, 17, 1.6], ['blob', 1, 7, 18, 1.5], ['river', [[11, 13], [8, 15], [3, 15]]], ['high', 18, 4, 3, 2]] },
  bruma: { name: 'Isla Bruma', r: 11.4, shape: [.7, .45, 0], price: 32 * M, say: 'A good round island, an hour out.', does: 'Nothing unusual about it, good or bad.', mods: [], has: 'A waterfall in the north, a river running west to the sea, and a hill in the east.', terr: [['rock', 12, 5, 4, 2], ['falls', 13, 7, 2], ['river', [[13, 8], [13, 10], [11, 11], [9, 12], [6, 13], [1, 13]]], ['high', 20, 12, 3, 3]] },
  colmillo: { name: 'Isla Colmillo', r: 7.2, shape: [.4, .3, 0], price: 30 * M, say: 'Crooked, all arms and bays. It looks very fine from the ferry.', does: 'A few more guests. The arms are too narrow for big paddocks, but a meat-eater out on one is a long way from everything else.', mods: [['crowd', 1.03]], lobes: [[11, 9, 3.4], [7.5, 6.5, 3], [4.5, 3.8, 2.6], [18, 9, 3.4], [21.5, 5.5, 3], [24.5, 8.5, 2.6], [4.5, 15.5, 3.2], [3.5, 20, 2.6], [22, 17.5, 3.6], [25, 21, 2.6]], has: 'A ridge on the north-west arm, crags on the north-east hook, and a stream to the south-east.', terr: [['high', 5, 4, 3, 2], ['river', [[14, 12], [15, 15], [17, 17], [20, 18]]], ['rock', 21, 4, 2, 2]] },
  lejana: { name: 'Isla Lejana', r: 12.3, shape: [.7, .45, 0], price: 27 * M, say: 'Volcanic and rocky, three hours out, and cheap for its size.', does: 'Fewer guests make the trip. There is rock everywhere: the biggest paddocks only fit once some of it is blasted away.', mods: [['crowd', .96]], has: 'An old volcano with a waterfall, a river to the west coast, crags all over and high ground in the north.', terr: [['blob', 2, 14, 7, 2.8], ['falls', 13, 10, 2], ['river', [[13, 11], [11, 14], [7, 16], [2, 17]]], ['rock', 6, 6, 2, 3], ['rock', 21, 7, 3, 2], ['rock', 19, 13, 2, 2], ['rock', 9, 11, 1, 2], ['rock', 23, 17, 2, 3], ['rock', 5, 20, 3, 1], ['rock', 17, 19, 1, 2], ['rock', 10, 19, 2, 1], ['rock', 3, 11, 2, 2], ['rock', 24, 11, 1, 2], ['high', 16, 3, 3, 2], ['high', 8, 4, 2, 2]] }
};
// the islands as they were before December 2026, for parks saved on them
const LANDS1 = {
  gull: { name: 'Gull Cay', r: 7.7, shape: [.55, .35, 0], price: 30 * M, say: 'Small, and twenty minutes from the mainland.', does: 'More guests make the trip. The land runs out early.', mods: [['crowd', 1.04]], has: 'A freshwater pond and one small hill.', terr: [['pond', 16, 12, 2, 1], ['high', 10, 10, 2, 2]] },
  bruma: { name: 'Isla Bruma', r: 10.3, shape: [.7, .45, 0], price: 32 * M, say: 'A good round island, an hour out.', does: 'Nothing unusual about it, good or bad.', mods: [], has: 'A waterfall in the north, a river running west to the sea, and a hill in the east.', terr: [['rock', 12, 6, 4, 2], ['falls', 13, 8, 2], ['river', [[13, 9], [13, 10], [11, 11], [9, 12], [6, 13], [3, 13]]], ['high', 19, 12, 3, 3]] },
  colmillo: { name: 'Isla Colmillo', r: 10, shape: [.5, .35, 2], price: 31.5 * M, say: 'Long and narrow. It looks very fine from the ferry.', does: 'A few more guests. Big paddocks are awkward to fit.', mods: [['crowd', 1.02]], has: 'A long ridge of high ground down the north side, and a stream at the east end.', terr: [['high', 8, 9, 12, 2], ['river', [[20, 12], [22, 13], [24, 13], [27, 13]]]] },
  lejana: { name: 'Isla Lejana', r: 11.9, shape: [.7, .45, 0], price: 33 * M, say: 'The biggest for sale, and three hours out.', does: 'Room for everything. Fewer guests make the trip, and there is less money to start with.', mods: [['crowd', .97]], has: 'An old volcano with a waterfall, a long river to the east coast, a lagoon and a plateau in the west.', terr: [['rock', 15, 5, 5, 3], ['falls', 17, 8, 2], ['river', [[17, 9], [17, 11], [19, 13], [21, 15], [23, 17], [27, 18]]], ['pond', 7, 15, 3, 2], ['high', 6, 9, 4, 3]] }
};
let SHAPE = LANDS.bruma, ISLE_KEY = '', ISLE_FAR = 12; // ISLE_FAR: how far the land reaches from the middle
// lobes are circles of extra land joined on, bays are circles of sea cut out: [x, y, radius]
const coastOf = (r, L, x, y) => { const sh = L.shape, a = x + .5 - MID, b = y + .5 - MID, t = Math.atan2(b, a); let v = r + Math.sin(t * 3 + 1) * sh[0] + Math.sin(t * 5) * sh[1] + Math.cos(t * 2) * sh[2] - Math.hypot(a, b); (L.lobes || []).forEach(o => { v = Math.max(v, o[2] - Math.hypot(x + .5 - o[0], y + .5 - o[1])); }); (L.bays || []).forEach(o => { v = Math.min(v, Math.hypot(x + .5 - o[0], y + .5 - o[1]) - o[2]); }); return v; }, coast = (x, y) => coastOf(ISLE, SHAPE, x, y); // tiles inland from the sea
const isLand = (x, y) => x >= 0 && y >= 0 && x < N && y < N && (coast(x, y) > .35 || !!(typeof S !== 'undefined' && S && S.rec && S.rec[x + y * N]));
const GATE = { x: MID, y: 0 }; // ---- what stands on the land before anything is built. 1 water, 2 rock, 3 the pool under a waterfall, 4 high ground. Only high ground can be built on ----
let TERR = new Uint8Array(N * N), FALLS = [];
const terr = (x, y) => x < 0 || y < 0 || x >= N || y >= N ? 0 : TERR[id(x, y)], noBuild = (x, y) => { const t = terr(x, y); return t > 0 && t < 4; };
function layTerr(L, gy) { TERR = new Uint8Array(N * N); FALLS = []; const put = (x, y, t) => { x = Math.floor(x); y = Math.floor(y); if (isLand(x, y) && !(Math.abs(x - MID) <= 1 && y >= gy - 6) && (t === 3 || TERR[id(x, y)] !== 3)) TERR[id(x, y)] = t; };
  (L || []).forEach(f => { if (f[0] === 'river') { const P = f[1]; for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], n = Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])) * 4; let ox = a[0], oy = a[1]; for (let s = 0; s <= n; s++) { const x = Math.round(a[0] + (b[0] - a[0]) * s / n), y = Math.round(a[1] + (b[1] - a[1]) * s / n); if (x !== ox && y !== oy) put(ox, y, 1); put(x, y, 1); ox = x; oy = y; } } }
    else if (f[0] === 'blob') { for (let x = 0; x < N; x++) for (let y = 0; y < N; y++) if (Math.hypot(x + .5 - f[2], y + .5 - f[3]) < f[4]) put(x, y, f[1]); }
    else if (f[0] === 'falls') { for (let i = 0; i < f[3]; i++) put(f[1] + i, f[2], 3); FALLS.push([f[1], f[2], f[3]]); } else for (let i = 0; i < f[3]; i++) for (let j = 0; j < f[4]; j++) put(f[1] + i, f[2] + j, f[0] === 'rock' ? 2 : f[0] === 'pond' ? 1 : 4); }); }
function setIsle(r, land, flat, old) { const L = (old ? LANDS1 : LANDS)[land] || LANDS.bruma; ISLE = r; SHAPE = L; ISLE_KEY = r + (land || '') + (old ? 1 : 2); ISLE_FAR = 0; for (let x = 0; x < N; x++) for (let y = 0; y < N; y++) if (coast(x, y) > .35) ISLE_FAR = Math.max(ISLE_FAR, Math.hypot(x + .5 - MID, y + .5 - MID)); GATE.y = N - 1; while (!isLand(MID, GATE.y)) GATE.y--; layTerr(flat ? [] : L.terr, GATE.y); layTf(); } setIsle(ISLE_NOW);

function fresh(name, land) {
  const L = LANDS[land] || LANDS.bruma; land = LANDS[land] ? land : 'bruma'; setIsle(L.r, land);
  const s = { v: 1, isle: L.r, land, isleName: L.name, terr: 1, name: name || YOURS.parkName || 'Dinosaur Park', m: 0, cash: START_CASH - L.price, geo: 2, t: Array(N * N).fill(0), b: [], uid: 1, price: 24, open: 1, dock: 0, boats: 0, ferryOut: 0, service: 1, room: 150, diet: 1, eng: newEng(),
    maint: 0, staff: 0, screen: 1, risk: 1, decor: 0, rv: newRival(), ins: 2, rep: 50, known: { hypsi: 1, scute: 1, dryo: 1, campto: 1 }, res: null, loans: [], equity: 0, inv: {}, fee: null, hand: { last: -1, h: {} }, shown: {}, trust: 70, demand: null, later: [], log: [], hist: [],
    dead: 0, closed: 0, red: 0, shade: 0, seen: {}, mods: L.mods.map(([k, f]) => ({ k, f, till: 1e9, isle: 1 })), best: {}, total: 0, over: 0, evidence: 0, unl: {}, intro: {} };
  for (let i = 0; i < 4; i++) s.t[id(GATE.x, GATE.y - i)] = 3; return s;
}
const at = (x, y) => S.b.find(b => x >= b.x && y >= b.y && x < b.x + b.w && y < b.y + b.d);
// 0 jungle, 3 cleared, 1 guest walkway, 2 service track. Walkways are scenery: they draw themselves, cost nothing and never block a building.
const tile = (x, y) => x < 0 || y < 0 || x >= N || y >= N ? -1 : WALK[id(x, y)] || S.t[id(x, y)], entrance = (x, y) => x === GATE.x && y >= GATE.y - 1;
const ex = () => S.b.filter(b => DB(b).sp);
let NET = new Set(), WALK = Array(N * N).fill(0); // NET: where guests stroll
const STEP = [[1, 0], [-1, 0], [0, 1], [0, -1]];
function relink() { // tidy the land and lay out the walkways afresh
  resite(); S.t = S.t.map(v => v ? 3 : 0); WALK = Array(N * N).fill(0); NET = new Set(); const all = new Set(), full = new Set(); S.b.forEach(b => { for (let i = b.x; i < b.x + b.w; i++) for (let j = b.y; j < b.y + b.d; j++) full.add(id(i, j)); });
  const lay = (k, t) => { if (!WALK[k] || t === 1) WALK[k] = t; all.add(k); if (t === 1) NET.add(k); }; for (let i = 0; i < 4 && !full.has(id(GATE.x, GATE.y - i)); i++) lay(id(GATE.x, GATE.y - i), 1);
  S.b.forEach(b => {
    b.on = true; b.seen = DB(b).ugly && !(b.add || {}).hedge ? near(b, 2) : 0; const t = DB(b).cat === 'exhibit' || DB(b).cat === 'guests' ? 1 : 2, from = t === 1 ? NET : all, goal = new Set(rim(b).map(p => id(...p))); if ([...goal].some(k => from.has(k))) return;
    const back = new Map(), q = [...from]; q.forEach(k => back.set(k, -1)); for (let h = 0; h < q.length; h++) { const k = q[h]; if (goal.has(k)) { for (let c = k; !from.has(c); c = back.get(c)) lay(c, t); return; } const x = k % N, y = k / N | 0; for (const s of STEP) { const a = x + s[0], c = y + s[1], n = id(a, c); if (isLand(a, c) && !full.has(n) && !back.has(n)) { back.set(n, k); q.push(n); } } }
  });
}
const rim = b => { const r = []; for (let i = 0; i < b.w; i++) r.push([b.x + i, b.y - 1], [b.x + i, b.y + b.d]); for (let i = 0; i < b.d; i++) r.push([b.x - 1, b.y + i], [b.x + b.w, b.y + i]); return r.filter(p => p[0] >= 0 && p[1] >= 0 && p[0] < N && p[1] < N); };
const near = (b, n) => S.b.some(o => o !== b && (DB(o).cat === 'exhibit' || DB(o).cat === 'guests') && Math.max(o.x - b.x - b.w, b.x - o.x - o.w, o.y - b.y - b.d, b.y - o.y - o.d) < n) ? 1 : 0; // would guests at a nearby attraction see it?
const mid = b => [b.x + b.w / 2, b.y + b.d / 2];
// ---- where a thing stands matters. Three rules, and all of them can be read off the map ----
// 1. A paddock beside water draws 12% more people; within three squares of a waterfall, 30% more.
// 2. Plant-eaters with a meat-eater's paddock closer than three squares are nervous: their wellbeing drops.
// 3. A ranger station on high ground reaches three squares further.
const VIEW_WATER = .12, VIEW_FALLS = .3, APART = 3, NERVES = 14, HIGH = 3;
const gapTo = (b, x, y) => Math.max(x - (b.x + b.w - 1), b.x - x, y - (b.y + b.d - 1), b.y - y, 0), gapOf = (a, o) => Math.max(o.x - a.x - a.w, a.x - o.x - o.w, o.y - a.y - a.d, a.y - o.y - o.d);
function siteOf(k, x, y, w, d, skip) { // what this spot would do for this thing
  const g = { x, y, w, d }, D = DEF[k], o = { view: 0, falls: 0, nerv: null, scares: [], high: 0 }; if (D.sp) { for (let i = x - 3; i < x + w + 3; i++) for (let j = y - 3; j < y + d + 3; j++) { const t = terr(i, j); if (t === 3 && gapTo(g, i, j) <= 3) o.falls = 1; else if (t === 1 && gapTo(g, i, j) <= 1) o.view = Math.max(o.view, VIEW_WATER); } if (o.falls) o.view = VIEW_FALLS;
    ex().forEach(e => { if (e === skip || e.gone || gapOf(g, e) >= APART) return; if (!D.meat && DB(e).meat) o.nerv = e; if (D.meat && !DB(e).meat) o.scares.push(e); }); }
  if (k === 'ranger') { let n = 0; for (let i = x; i < x + w; i++) for (let j = y; j < y + d; j++) if (terr(i, j) === 4) n++; o.high = n * 2 >= w * d ? 1 : 0; } return o;
}
function resite() { S.b.forEach(b => { const s = siteOf(b.k, b.x, b.y, b.w, b.d, b); b.view = s.view; b.nerv = s.nerv ? 1 : 0; b.high = s.high; }); const near1 = (b, k, f) => S.b.some(o => o.k === k && o.on && Math.hypot(mid(o)[0] - mid(b)[0], mid(o)[1] - mid(b)[1]) <= (DB(o)[f] || DEF[k][f]) + Math.max(b.w, b.d) / 2); ex().forEach(b => { b.tower = near1(b, 'tower', 'reach') ? 1 : 0; b.milled = near1(b, 'mill', 'mill') ? 1 : 0; }); }
const covered = (b, placed) => S.b.filter(r => r.k === 'ranger' && (placed || r.on && S.m >= r.ready) && Math.hypot(mid(r)[0] - mid(b)[0], mid(r)[1] - mid(b)[1]) <= DB(r).range + (r.high ? HIGH : 0) + Math.max(b.w, b.d) / 2).length;

// ---- monthly figures ----
let Q = {};
// ---- animal wellbeing, 0 to 100. Contented animals draw more people, fall ill less, and leave the fences alone. ----
const FEED = [.88, 1, 1.14], well = b => b.well ?? 50, hasVet = () => S.b.some(o => o.k === 'vet' && o.on), vetLv = () => S.b.reduce((a, o) => o.k === 'vet' && o.on && S.m >= o.ready ? Math.max(a, DB(o).vet) : a, 0);
const wellGoal = b => clamp(50 + [-22, 0, 16][S.diet] + (hasVet() ? vetLv() > 2 ? 24 : vetLv() > 1 ? 18 : 10 : -10) - (mod('feed') < 1 ? 14 : 0) - (S.dark ? 8 : 0) - (b.nerv ? NERVES : 0), 0, 100);
const thrive = () => ex().forEach(b => { b.well = well(b) + (wellGoal(b) - well(b)) * .12; });
const hatching = b => heads(b) > 1 && well(b) > 68 && S.m - b.ready > 14 && !b.shut && !b.gone && S.m - (b.baby ?? -99) > 60;
// ---- small purchases, shabbiness and decorations ----
const addCost = (b, k) => Math.round(XTRA[k].cost * (DB(b).sp ? clamp(Math.pow(DB(b).cost / (1.5 * M), XTRA[k].pull ? 1 : .5), .85, 40) : 1) / 1e3) * 1e3;
const addable = b => S.m < b.ready ? [] : Object.keys(XTRA).filter(k => XTRA[k].to(b) && !(b.add || {})[k] && (k !== 'hedge' || b.seen));
const sumAdd = (b, f) => { let n = 0; for (const k in b.add || {}) n += XTRA[k][f] || 0; return n; };
const SHABBY = 1e9, shabby = b => !DB(b).sp && DB(b).cat === 'guests' && S.m - Math.max(b.born, b.paint || -999) > SHABBY, paintCost = b => Math.round(Math.max(8 * K, DB(b).cost * .03) / 1e3) * 1e3;
function repaintIt(b) { const c = paintCost(b); if (S.cash < c) return false; S.cash -= c; b.paint = S.m; figure(); return true; }
function buyAdd(b, k) { const c = addCost(b, k); if (S.cash < c || !addable(b).includes(k)) return false; S.cash -= c; b.add = Object.assign({}, b.add, { [k]: 1 }); relink(); figure(); return true; }
function gain(b, k) { // what it would add each month at today's prices, by the game's own sums
  const was = b.add, seen = b.seen, a = Q.net, keep = Q; b.add = Object.assign({}, was, { [k]: 1 }); if (k === 'hedge') b.seen = 0; const c = figure().net; b.add = was; b.seen = seen; Q = keep; return c - a;
}
function ideas(n) { return []; } // the small purchases are gone: none of them was a real decision
function ideasOld(n) {
  const L = []; S.b.forEach(b => { if (shabby(b)) L.push({ b, k: 'paint', c: paintCost(b), v: 40 }); addable(b).forEach(k => { const c = addCost(b, k), g = gain(b, k); L.push({ b, k, c, g, v: k === 'hedge' ? 60 : k === 'stalls' ? (Q.wcOk < 1 ? 80 : -1) : XTRA[k].food ? (Q.foodOk < 1 ? 50 + g / c * 100 : -1) : g / c * 300 + (XTRA[k].nice ? (Q.why[3][1] < 10 ? 22 : 4) : 0) }); }); });
  return L.filter(o => o.v > 0).sort((a, b) => b.v - a.v).slice(0, n);
}
const SEASON = [['New Year lanterns', .8], ['Carnival colors', 1], ['Spring flowers', .7], ['Spring flowers', .7], ['Spring flowers', .7], ['Summer flags', 1], ['Summer flags', 1], ['Summer flags', 1], ['Harvest stalls', .7], ['Halloween pumpkins', 1.8], ['Harvest stalls', .8], ['Christmas lights', 2]], LIFT = [0, .02, .045];
const decorCost = l => l ? [0, 3 * K, 8 * K][l] + [0, 1 * K, 2.6 * K][l] * ex().length : 0, decorLift = () => 1 + LIFT[S.decor || 0] * SEASON[S.m % 12][1];
// ---- the herd. One choice: add another animal. An exhibit opens with one, for less money, and grows to four (a T. rex has room for one mate). ----
const FULL = k => k === 'trex' ? 2 : 4, START = k => k === 'trex' ? 1 : .62, heads = b => b.n || FULL(b.k), HERD = [.58, .74, .88, 1]; // parks saved before this have full herds
const herdDraw = b => b.k === 'trex' ? [1, 1.22][heads(b) - 1] : HERD[heads(b) - 1], herdUp = b => b.k === 'trex' ? heads(b) * .4 + .6 : .7 + .2 * (heads(b) - 1), paid = b => DB(b).sp ? START(b.k) + (b.k === 'trex' ? .25 : .14) * (heads(b) - 1) : 1;
const roomFor = b => DB(b).sp && S.m >= b.ready && !b.gone && !b.shut && heads(b) < FULL(b.k), animalCost = b => Math.round(DB(b).cost * (b.k === 'trex' ? .25 : .14) * labAt('nursery') / 1e3) * 1e3;
function addAnimal(b) { const c = animalCost(b); if (!roomFor(b) || S.cash < c) return false; S.cash -= c; lives(b).push(lifeOf(b.k) * .85); b.n = heads(b) + 1; b.born = Math.min(S.m, b.born + 6); figure(); return true; }
// ---- lives. b.left holds the months each animal has ahead of it. Contented animals live longer and lay eggs that refill the herd; neglected ones do not last. A hatchling Connor has named is never on the list. ----
const lifeOf = k => { const c = DEF[k].cost; return (c < 1 * M ? 150 : c < 6 * M ? 220 : 340) * (.72 + R() * .6); };
const lives = b => { if (!b.left || b.left.length !== heads(b)) b.left = Array.from({ length: heads(b) }, () => lifeOf(b.k) * (.45 + R() * .4)); return b.left; }; // parks saved before this: give everyone an age
const oldOnes = b => lives(b).filter(x => x < 14).length, FEW = ['no', 'one', 'two', 'three', 'four'];
function lose(b, why) { // one animal dies
  tieLost(b, why);
  const L = lives(b), d = DB(b), n = L.length - 1; L.splice(L.indexOf(Math.min(...L)), 1); b.n = n; if (!n) { b.n = 1; b.left = null; b.gone = b.shut = 1; b.back = 0; } const left = n ? `${n === 1 ? 'There is one' : `There are ${FEW[n]}`} left.` : 'The paddock is empty.';
  if (why === 'old') { if (!S.byeDone) S.bye = { k: b.k, n }; news('vet', `${pick([`Our oldest ${d.name} died in its sleep last night.`, `We said goodbye to an old ${d.name} this morning. It had a good, long life.`, `An old ${d.name} died today, with the others around it.`])} ${left}`, !n); } else news('vet', `We lost one of the ${d.name}${why === 'ill' ? ' to the illness' : '. It was never really well here'}. ${left}`, 1);
}
function lifeGoesOn() { // once a month
  ex().forEach(b => { if (S.m < b.ready || b.gone) return; const w = well(b), r = w < 35 ? 1.7 : w > 70 ? .8 : 1; b.left = lives(b).map(x => x - r); if (Math.min(...b.left) <= 0) return lose(b, w < 35 ? 'sad' : 'old');
    if (w > 68 && heads(b) > 1 && heads(b) < FULL(b.k) && !b.shut && R() < .045) { b.left.push(lifeOf(b.k)); b.n = heads(b) + 1; news('vet', `A ${DB(b).name} egg has hatched! That makes ${FEW[b.n]}.`); } });
}
function farewell() { // the first time one dies of old age, Sis comes to talk about it
  const f = S.bye; if (!f || S.byeDone) return false; S.byeDone = 1; S.bye = null; const n = DB(f).name;
  ask({ from: 'vet', grim: 1, title: 'The first goodbye', text: [`Our oldest ${n} died last night. It was asleep by the water. Nothing was wrong. It was just old.`, 'This is what it means to look after something. If we do it right, they get a long life, and sometimes there are eggs, and it goes on.'], choices: [{ label: 'Plant some flowers by the gate', note: 'Costs $500', go() { spend(500); S.flowers = 1; rep(1); return `Everybody came. ${YOURS.short.rangers} brought a shovel and said it was dusty out there, and kept wiping his eyes.`; } }, { label: 'Spend the day with the others', note: 'The park can wait', go() { ex().forEach(b => b.well = Math.min(100, well(b) + 4)); return 'You sat on the fence until it got dark. One of the little ones fell asleep on your shoe.'; } }] }); return true;
}
function refill(b) { const c = restock(b); if (S.cash < c) return false; S.cash -= c; b.gone = b.shut = 0; b.n = 1; b.left = [lifeOf(b.k) * .85]; b.well = 50; figure(); return true; }
const novelty = b => .66 + .34 * Math.exp(-(S.m - b.born) / 110);
const runs = b => b.on && !b.shut && S.m >= b.ready;
const assets = () => S.b.reduce((a, b) => a + DB(b).cost * paid(b) * (.4 + .4 * Math.exp(-(S.m - b.born) / 120)), 0) + DOCK.slice(1, S.dock + 1).reduce((a, d) => a + d[0] * .5, 0);
const debt = () => S.loans.reduce((a, l) => a + l.left, 0);
const mod = k => S.mods.filter(m => m.k === k && m.till > S.m).reduce((a, m) => a * m.f, 1);
const value = () => Math.max(17 * M, assets() * .8 + Math.max(0, (Q.avg || 0)) * 34 - debt());
function figure() {
  const q = { draw: 0, up: 0, mw: 0, gives: 0, wc: 0, food: 0, nice: 0, rooms: 0, maint: 0, value: 0, risk: 0, list: [], fence: 0, air: 0, heli: 0, loud: 0, shab: 0 };
  let boost = 1, ugly = 0; const seen = {};
  S.b.forEach(b => {
    const d = DB(b); q.up += sumAdd(b, 'up') + d.up * (d.sp ? herdUp(b) * mod('feed') * mod('hfeed') * FEED[S.diet] * (b.milled ? .8 : 1) : 1) * (b.shut ? .7 : 1); if (!b.on || S.m < b.ready) { if (d.ugly && b.seen) ugly++; return; }
    q.gives += (d.gives || 0) * (b.down ? 0 : 1); q.mw += d.mw || 0; if (d.ugly && b.seen) ugly++; q.wc += (d.wc || 0) + sumAdd(b, 'wc'); q.food += (d.food || 0) + sumAdd(b, 'food'); q.nice += (d.nice || 0) + sumAdd(b, 'nice'); if (shabby(b)) q.shab++; q.rooms += d.rooms || 0; if (d.seats && S.storm !== S.m) { q.air += d.seats; if (d.fare) q.heli += d.seats; } q.loud += d.loud || 0; if (b.k === 'centre') boost = Math.max(boost, d.boost || 1.2);
    if (d.sp) { seen[b.k] = (seen[b.k] || 0) + 1; q.fence += d.mw; q.value += d.cost; q.risk += d.cost * (.4 + d.danger / 8); if (!b.shut) { b.pull = d.draw * herdDraw(b) * (1 + sumAdd(b, 'pull') + (b.view || 0) + (b.tower ? .1 : 0) + (b.lv > 1 ? .15 : 0) + (b.lv > 2 ? .25 : 0)) * novelty(b) * (.92 + .0016 * well(b)) * (seen[b.k] > 1 ? .45 : 1); q.draw += b.pull; } else b.pull = 0; }
  });
  const E = ex(), depots = depotKeeps(), plan = [1, .4, 0][S.maint];
  q.care = E.length ? Math.min(1, depots / E.length) : 1; q.maint = q.value * .0032 * plan * (.35 + .65 * q.care) * (S.eng.key ? .82 : 1) * mod('hfix'); q.parts = (5 * K + (S.eng.on && S.eng.g ? 8 * K + S.b.length * 450 : 0)) * mod('hparts');
  if (typeof megaFig === 'function') boost *= megaFig(q); /* the megaprojects: late.js */
  q.short = q.mw > q.gives + .001; q.ugly = ugly; q.fair = 19 + 5.5 * Math.sqrt(q.draw / 250);
  const kinds = Object.keys(seen).length, meat = E.some(b => DB(b).meat && !b.shut);
  q.base = q.draw * boost * (.45 + S.rep / 90) * (kinds < 2 ? .75 : 1) * (q.short ? .6 : 1) * (S.open && !S.closed ? 1 : 0) * mod('crowd') * decorLift() * [.82, .86, .98, 1, .98, 1.12, 1.22, 1.2, .96, .9, .88, 1.08][S.m % 12]; q.want = q.base * Math.exp(pullAt(S.price / q.fair));
  q.up += S.boats * BOAT[S.dock][1]; q.deco = decorCost(S.decor); q.cap = ferrySeats() + q.air; q.guests = Math.round(Math.min(q.want, q.cap)); q.turned = Math.max(0, Math.round(q.want - q.cap));
  const g = Math.max(1, q.guests); q.wcOk = Math.min(1, q.wc / g); q.foodOk = Math.min(1, q.food / g);
  q.why = [['Something to see', Math.min(14, kinds * 2) + (meat ? 4 : 0), 18], ['Restrooms', 17 * q.wcOk, 17], ['Food', 15 * q.foodOk, 15], ['Pleasant surroundings', Math.min(14, q.nice * 12 / Math.sqrt(Math.max(4, q.draw / 120)) / 5), 14], ['Service', [-8, 0, 9][S.service], 9], ['Value for money', -clamp((S.price / q.fair - 1) * 30, -8, 25), 8], ['Ugly buildings in view', -Math.min(20, ugly * 6), 0], ['Shabby buildings', -Math.min(8, q.shab * 1.2), 0], ['Aircraft noise', -Math.min(12, q.loud * 3), 0], ['Turned away at the ferry', q.turned ? -8 : 0, 0], ['Power shortages', q.short ? -15 : 0, 0], ['Too few rangers about', S.staff ? -4 : 0, 0]]; // [what, points now, best possible]
  q.sat = clamp(34 + q.why.reduce((a, w) => a + w[1], 0), 0, 100);
  q.tickets = q.guests * 30 * S.price * (1 - mod0('free')); q.shops = q.guests * 30 * 8 * q.foodOk; q.roomFair = 120 + S.rep * .6; q.stay = .045 * Math.exp(1 - Math.max(.4, S.room / q.roomFair)); q.full = q.rooms ? Math.min(1, q.guests * q.stay / q.rooms) : 0; q.beds = q.rooms * q.full * 30 * S.room; q.fly = 30 * 60 * Math.min(q.guests, q.heli);
  q.serve = serveAll(q.guests, q.cap) * 30; q.admin = 22 * K + (S.rv.hired ? 2 * K : 0) + (S.staff ? -.35 : 0) * S.b.filter(b => b.k === 'ranger').length * DEF.ranger.up;
  q.ins = S.ins ? (9 * K + q.risk * .0011 * (1 + S.dead * .06)) * [0, .4, 1][S.ins] : 0;
  q.res = (S.res ? S.res.per : 0) + plansNow().slice(0, planSlots()).reduce((a, p) => a + p.per * (p.rush ? RUSH : 1), 0); q.loan = S.loans.reduce((a, l) => a + l.pay, 0); q.fee = S.fee ? Math.min(S.fee.per, S.fee.left) : 0;
  q.income = q.tickets + q.shops + q.beds + q.fly; q.costs = q.up + q.maint + q.admin + q.ins + q.serve + q.parts + q.deco; q.profit = q.income - q.costs;
  q.share = Math.max(0, q.profit - q.loan) * S.equity; q.net = q.profit - q.res - q.loan - q.fee - q.share - (q.mega || 0); q.avg = Q.avg || 0; return Q = q;
}
const mod0 = k => 1 - mod(k);
// ---- the market for tickets, using exactly the numbers the game charges ----
const demandAt = p => Q.base * Math.exp(pullAt(p / Q.fair)); // guests a day who would come at price p
const priceFor = g => Q.fair * (1 + .35 * (flat1() - 1) - Math.log(g / Q.base)) / flat1(); // the same curve read the other way
function trade(p) { // one month at price p, before fixed costs
  const g = Math.min(demandAt(p), Q.cap), tickets = g * 30 * p * (1 - mod0('free')), shops = 30 * 8 * Math.min(g, Q.food), beds = Math.min(Q.rooms, g * Q.stay) * 30 * S.room, fly = 30 * 60 * Math.min(g, Q.heli), serve = serveAll(g, Q.cap) * 30; return { p, g, want: demandAt(p), tickets, shops, beds, fly, serve, left: tickets + shops + beds + fly - serve };
}
function bestPrice() { let b = null; for (let p = 5; p <= 250; p++) { const t = trade(p); if (!b || t.left > b.left) b = t; } return b; }
// ---- looking ahead: the same monthly sums with the known future in them, and no luck, good or bad ----
function project(n) {
  const real = S, realQ = Q, out = []; S = JSON.parse(JSON.stringify(S)); S.b.forEach(b => { if (b.down) b.down = Math.max(b.down, S.m); });
  for (let i = 0; i < n; i++) { const q = figure(); S.cash += q.net; if (S.fee && (S.fee.left -= S.fee.per) <= 1) S.fee = null; S.loans.forEach(l => { l.left = Math.max(0, l.left + l.left * l.rate / 12 - l.pay); l.n--; }); S.loans = S.loans.filter(l => l.n > 0 && l.left > 1); if (S.closed) S.closed--; else if (q.guests) S.rep += (q.sat - S.rep) * .055; if (S.res && --S.res.left <= 0) S.res = null; thrive(); S.m++; S.b.forEach(b => { if (b.down && S.m >= b.down) b.down = 0; if (b.back && S.m >= b.back) b.shut = b.back = 0; }); out.push({ m: S.m, cash: S.cash, net: q.net, guests: q.guests }); }
  S = real; Q = realQ; return out;
}
const pending = () => S.b.filter(b => S.m < b.ready);
function worth(b) { // what something still being built should add each month once it opens
  const real = S, realQ = Q; S = JSON.parse(JSON.stringify(S)); const a = figure().net; S.b.find(o => o.id === b.id).ready = 0; const c = figure().net; S = real; Q = realQ; return c - a;
}
const runway = () => Q.net < 0 && S.cash > 0 ? Math.ceil(S.cash / -Q.net) : 0; // months left if every month were like this one

// ---- building ----
const siteCost = (x, y, w, d) => { let c = 0; for (let i = x; i < x + w; i++) for (let j = y; j < y + d; j++) if (S.t[id(i, j)] === 0) c += CLEAR; return c; };
const priceOf = (k, cheap) => Math.round((TD[k] && topLv(k) ? TD[k][topLv(k)] : DEF[k]).cost * (DEF[k].sp ? START(k) * (cheap ? .72 : 1) * (S.screen ? 1 : .88) * labAt('nursery') : 1) * mod('build'));
function fits(k, x, y, w = DEF[k].s[0], d = DEF[k].s[1], skip) { for (let i = x; i < x + w; i++) for (let j = y; j < y + d; j++) { if (!isLand(i, j) || entrance(i, j) || noBuild(i, j)) return false; const o = at(i, j); if (o && o !== skip) return false; } return true; }
function blocked(k) { // why something cannot be built yet, or ''
  const d = DEF[k]; if (d.sp && !S.b.some(b => b.k === 'lab')) return 'Needs a Genetics Lab'; if (d.sp && !S.known[k]) return 'Needs research'; if (d.one && S.b.some(b => b.k === k)) return 'Already built'; if (d.year && year() < d.year) return 'Available in ' + d.year; if (d.rx && !S.known[d.rx]) return 'Needs plans from the depot'; return '';
}
function build(k, x, y, cheap, turn) {
  const d = DEF[k], w = turn ? d.s[1] : d.s[0], h = turn ? d.s[0] : d.s[1]; if (blocked(k) || !fits(k, x, y, w, h)) return null; const c = priceOf(k, cheap) + siteCost(x, y, w, h); if (S.cash < c) return null;
  S.cash -= c; const b = { id: S.uid++, k, x, y, w, d: h, born: S.m, ready: S.m + (d.sp ? 2 : d.cost > 2 * M ? 1 : 0), cond: 100, told: 100, toldAt: S.m }; if (!d.sp && topLv(k)) b.lv = topLv(k); if (d.sp) { b.n = 1; b.left = [lifeOf(k) * .85]; b.cheap = cheap ? 1 : 0; if (cheap) S.evidence += 2; if (!S.screen) { S.evidence++; if (R() < .5) b.ill = S.m + 14 + ri(30); } }
  for (let i = x; i < x + w; i++) for (let j = y; j < y + h; j++) S.t[id(i, j)] = 3; S.b.push(b); relink(); figure(); return b;
}
const moveCost = b => DEF[b.k].sp ? Math.round(DEF[b.k].cost * .62 / 1e4) * 1e4 : Math.round(Math.max(15 * K, DB(b).cost * .12) / 1e3) * 1e3, canMove = b => S.m >= b.ready && !b.gone && (!DEF[b.k].sp || !!S.known.x_move); // an exhibit only once the depot has drawn up the relocation plans
function move(b, x, y, w, d) { // take it down and put it up again somewhere else
  if (!canMove(b) || !fits(b.k, x, y, w, d, b)) return false; const c = moveCost(b) + siteCost(x, y, w, d); if (S.cash < c) return false;
  S.cash -= c; Object.assign(b, { x, y, w, d }); if (DEF[b.k].sp) { b.ready = S.m + 2; b.well = Math.max(0, well(b) - 20); b.cond = b.told = 100; b.toldAt = S.m; b.movedAt = S.m; } for (let i = x; i < x + w; i++) for (let j = y; j < y + d; j++) S.t[id(i, j)] = 3; if (b.add && b.add.hedge) { b.add = Object.assign({}, b.add); delete b.add.hedge; } relink(); figure(); return true;
}
const razeCost = b => Math.round(Math.max(20 * K, DB(b).cost * RAZE));
function raze(b) { const c = razeCost(b); if (S.cash < c) return false; S.cash -= c; S.b = S.b.filter(o => o !== b); relink(); figure(); return true; }
const renewCost = b => Math.round(DB(b).cost * .28), fixCost = b => Math.round(DB(b).cost * .0016 * (100 - b.cond) + 12 * K), INSPECT = 15 * K;
const renewAge = b => Math.max(b.born, S.m - 8), renewGain = b => novelty({ born: renewAge(b) }) - novelty(b); // a renovated exhibit feels about eight months old. It never makes a newer one older
function renew(b) { const c = renewCost(b); if (S.cash < c) return false; S.cash -= c; b.born = renewAge(b); b.cond = b.told = 100; b.toldAt = S.m; b.renewAt = S.m; figure(); return true; }
function inspect(b) { if (S.cash < INSPECT) return false; S.cash -= INSPECT; b.told = b.cond; b.toldAt = S.m; return true; }
function fix(b) { const c = fixCost(b); if (S.cash < c) return false; S.cash -= c; b.cond = b.told = 100; b.toldAt = S.m; b.down = 0; figure(); return true; }
const restock = b => Math.round(DB(b).cost * .22 * labAt('nursery')); // the first animal back in an empty exhibit

// ---- research ----
// every research line ends in an animal people know. lineEnd: where this one's line ends; lineLeft: how many research steps from here to there
const nextIn = k => Object.keys(SPECIES).find(x => SPECIES[x].need === k), lineEnd = k => { while (nextIn(k)) k = nextIn(k); return k; }, lineLeft = k => { let n = 0; for (let x = k; x; x = nextIn(x)) if (SPECIES[x].res && !S.known[x]) n++; return n; };
const canStudy = k => !!SPECIES[k] && RX(k).res && !S.known[k] && (!RX(k).need || S.known[RX(k).need]);
const resMo = k => Math.max(PROJ[k] ? 1 : 2, Math.round(RX(k).res[1] * (S.screen || PROJ[k] ? 1 : .6) * labAt('fast') * (S.labGone ? 1.25 : 1) * (typeof megaOn === 'function' && megaOn('inst') ? .75 : 1)) - (k === 'trex' && S.rv.amber ? 6 : 0));
function study(k) { const d = RX(k), mo = resMo(k); S.res = { k, left: mo, of: mo, per: Math.round(d.res[0] / d.res[1]) }; S.resQ = resQ().filter(x => x !== k); figure(); }
// The lab can be told what to do next, so it never has to stand idle. A kind can be lined up as soon as whatever it depends on is under way or in the line.
const resQ = () => S.resQ || (S.resQ = []), resBusy = k => !!(S.res && S.res.k === k) || resQ().includes(k);
const canQueue = k => !!SPECIES[k] && !!RX(k).res && !S.known[k] && !resBusy(k) && (!RX(k).need || S.known[RX(k).need] || resBusy(RX(k).need));
function queueRes(k) { if (!canQueue(k)) return false; if (!S.res && canStudy(k)) study(k); else resQ().push(k); return true; }
function unqueue(k) { let Q = resQ().filter(x => x !== k), n = -1; while (n !== Q.length) { n = Q.length; Q = Q.filter(x => !RX(x).need || S.known[RX(x).need] || (S.res && S.res.k === RX(x).need) || Q.includes(RX(x).need)); } S.resQ = Q; } /* anything that depended on it goes too */
function resNext() { const Q = resQ(); for (let i = 0; i < Q.length; i++) if (canStudy(Q[i])) { study(Q[i]); return true; } S.resQ = Q.filter(k => !S.known[k]); return false; }

// ---- money ----
const pay = (p, r, n) => p * (r / 12) / (1 - Math.pow(1 + r / 12, -n));
const credit = () => Math.max(12 * M, assets() * .75) - debt();
function loanOk(l) { if (l.id === 'x') return S.loans.some(o => o.id === 'x') ? 'You already have one' : ''; if (S.red) return 'Not while you are overdrawn'; return l.sum > credit() ? 'Not enough assets to borrow against' : ''; }
function borrow(l) { if (loanOk(l)) return false; S.loans.push({ id: l.id, name: l.name, left: l.sum, rate: l.rate, pay: pay(l.sum, l.rate, l.months), n: l.months }); S.cash += l.sum; figure(); return true; }
function repay(i) { const l = S.loans[i]; if (S.cash < l.left) return false; S.cash -= l.left; S.loans.splice(i, 1); figure(); return true; }
// Selling a share means a visit to the Tar Pit: see investors.js.
const backCost = (p, k) => Math.round(value() * p * (k === 'skimp' && S.rv.done ? .6 : k === 'skimp' ? 1.8 : (typeof backFrom === 'function' && backFrom(k)) || 1.5));
function buyBack(p, k) { const i = S.inv[k]; p = +Math.min(p, i ? i.share : unnamed()).toFixed(2); const c = backCost(p, k); if (S.cash < c || p <= 0) return false; S.cash -= c; if (i) i.share = +(i.share - p).toFixed(2); S.equity = Math.max(0, +(S.equity - p).toFixed(2)); if (S.equity < .2) S.demand = null; figure(); return true; }

// ---- news and decisions ----
function news(from, text, bad) { S.log.unshift({ m: S.m, from, text, bad: bad ? 1 : 0 }); S.log.length = Math.min(S.log.length, 40); HOOK.news(from, text, bad); }
const ask = o => { S.lastAsk = S.m; HOOK.ask(o); }; // { from, title, text, choices:[{label, note, go() -> result text}] }
const rep = n => S.rep = clamp(S.rep + n, 0, 100);
const spend = n => { S.cash -= n; };
const later = (mo, k, d) => S.later.push({ at: S.m + mo, k, d });

function harm(b, worse) { // an escape that went badly
  const d = DB(b), g = Q.guests || 0, shelter = sumOf('bunker', 'hide'), exposed = clamp((g - shelter) / Math.max(200, g), .15, 1);
  const inj = Math.round((1 + R() * d.danger * .9) * exposed * worse), dead = d.danger >= 5 ? Math.round(R() * d.danger * .34 * exposed * worse) : (R() < .06 * worse ? 1 : 0); S.dead += dead; if (dead) (S.deadAt || (S.deadAt = [])).push(S.m); if (S.after) { S.after.dead += dead; S.after.inj += inj; } const claim = inj * .22 * M + dead * 2.4 * M, scale = clamp(assets() / (50 * M), .35, 3), sum = claim * scale;
  rep(-(6 + inj + dead * 9)); S.trust = clamp(S.trust - 8 - dead * 6, 0, 100); if (dead) S.closed = Math.max(S.closed, dead > 2 ? 3 : 2); if (inj || dead) later(2 + ri(4), 'suit', { sum, dead, inj }); return { inj, dead };
}
const odds = b => { const cov = covered(b), skill = (S.staff ? .6 : 1) * mod('darts'); return clamp((cov ? .62 + .14 * Math.min(3, cov) : .16) * skill + .12 - DB(b).danger * .035, .05, .96); }; // chance the rangers contain an escape
function breach(b, why) {
  const d = DB(b), cov = covered(b), chance = odds(b); b.out = 1; (S.esc || (S.esc = [])).push(S.m); b.told = b.cond; b.toldAt = S.m; S.after = { id: b.id, m: S.m, cond: b.cond, dead: 0, inj: 0, quiet: 0 }; { const M = S.mem || {}; if (M.pred && M.pred.went && d.meat) M.pred.bit = 1; if (M.after && M.after.id === b.id) M.after.again = 1; } S.rv.sting = { k: 'breach', m: S.m, b: b.k }; invEscape(b); tieOut(b); HOOK.alarm(b);
  const done = t => { b.out = 0; figure(); HOOK.changed(); return t; }, hurtText = h => h.dead ? `${h.dead} killed and ${h.inj} injured. The authorities have closed the park while they investigate.` : h.inj ? `${h.inj} injured. No deaths.` : 'Nobody was hurt.';
  ask({ from: 'rangers', big: 1, b, title: `${d.name}: containment lost`, text: `${why} ${cov ? `${cov} ranger ${cov > 1 ? 'teams are' : 'team is'} in range.` : 'There are no rangers in range.'} ${Q.guests.toLocaleString('en-US')} guests are in the park.`, choices: [
    { label: 'Send in the rangers', note: `About ${Math.round(chance * 100)}% to contain it`, go() { spend(45 * K); if (R() < chance) { b.cond = Math.max(b.cond, 60); return done('Contained. The animal is sedated and back inside. The fence has been patched, not repaired.'); } const h = harm(b, 1); b.cond = 55; return done('They were not quick enough. ' + hurtText(h)); } },
    { label: 'Evacuate the park', note: `Lose about ${short(Q.income * .6)} of income`, go() { spend(Q.income * .6); rep(-5); b.cond = 55; if (R() < .9 - d.danger * .015) return done('The guests got out. The ferries ran all night and the papers noticed, but nobody was hurt.'); const h = harm(b, .4); return done('Most got out. ' + hurtText(h)); } },
    { label: 'Shoot to kill', note: `Lose the animals. Restocking costs ${short(restock(b))}`, go() { b.shut = 1; b.gone = 1; rep(-4); b.cond = 60; if (R() < (cov ? .95 : .62)) return done('It is over. The exhibit is empty, and it cost a fortune to fill.'); const h = harm(b, .7); return done('It took too long to find a clear shot. ' + hurtText(h)); } },
    { label: 'Say nothing and hope', note: 'No cost today', go() { S.evidence += 4; if (S.after) S.after.quiet = 1; if (R() < .34 + (10 - d.danger) * .045) { later(8 + ri(16), 'leak', { name: d.name }); b.cond = 55; return done('It wandered back to its feeding station at dusk. Forty staff know what happened.'); } const h = harm(b, 1.7); later(5 + ri(8), 'leak', { name: d.name }); b.cond = 50; return done('The guests had no warning. ' + hurtText(h)); } }] });
}
const DUE = {
  suit({ sum, dead, inj }) {
    const cut = S.evidence > 3, cover = S.ins === 2 ? (cut ? .35 : .85) : S.ins === 1 ? (cut ? .1 : .4) : 0, win = clamp(.6 - S.evidence * .06, .05, .6);
    ask({ from: 'money', big: 1, title: 'The families are suing', text: `${dead ? `${dead} dead and ` : ''}${inj} injured. They are asking for ${usd(sum)}. ${S.ins ? cut ? `The insurer has read the maintenance and building records. It will cover only ${Math.round(cover * 100)}%.` : `The insurer will cover ${Math.round(cover * 100)}%.` : 'You have no insurance.'}`, choices: [
      { label: 'Settle', note: `Costs you ${short(sum * (1 - cover) * .8)}`, go() { spend(sum * (1 - cover) * .8); rep(3); return 'Settled, without a trial.'; } },
      { label: 'Fight it in court', note: `About ${Math.round(win * 100)}% to win. Losing costs ${short(sum * (1 - cover) * 1.7)}`, go() { later(9 + ri(6), 'verdict', { won: R() < win, c: sum * (1 - cover) * 1.7 }); spend(250 * K); return 'The lawyers have been paid $250,000 to start. It will take most of a year.'; } }] });
  },
  verdict({ won, c }) { if (won) { news('money', 'The court found in your favor.'); rep(4); } else { spend(c); rep(-9); news('money', `The court found against the park. Damages: ${usd(c)}.`, 1); } },
  leak({ name }) { rep(-16); S.trust = clamp(S.trust - 14, 0, 100); S.closed = Math.max(S.closed, 1); const f = Math.max(300 * K, Q.income * .5); spend(f); news('press', `A former employee told a newspaper about the ${name} escape you kept quiet. Fined ${usd(f)} and closed for a month.`, 1); },
  bribe() { rep(-10); S.closed = Math.max(S.closed, 1); spend(600 * K); news('press', 'The import official you paid has been arrested and has named the park. Fined $600,000 and closed for a month.', 1); },
  show({ c }) { if (Q.guests) S.cash += c; },
  sick() { const b = ex().filter(b => !b.shut)[0]; if (b) b.ill = S.m; }
};
// Offers that come up as time passes. when() says whether one makes sense now.
// ---- Guy Shady. S.eng: on = still works here, g = secretly guilty, s = how close he is to acting, key = has full access ----
// ---- one dial for how much risk the park runs. It sets feed, service, maintenance, ranger crews, insurance and screening together ----
const RISK = [
  { name: 'By the book', diet: 2, service: 2, maint: 0, staff: 0, ins: 2, screen: 1, say: 'The best feed and the best service. Everything mended, full ranger crews, full insurance, every animal screened.' },
  { name: 'Careful', diet: 1, service: 1, maint: 0, staff: 0, ins: 2, screen: 1, say: 'Sensible feed and service. Everything mended, full ranger crews, full insurance, every animal screened.' },
  { name: 'Lean', diet: 1, service: 1, maint: 1, staff: 0, ins: 1, screen: 1, say: 'Things wear a little faster than they are mended, and fences are checked once a year. Insurance covers 40% of a claim.' },
  { name: 'Cutting corners', diet: 0, service: 0, maint: 1, staff: 1, ins: 1, screen: 0, say: 'The cheapest feed, the fewest staff, skeleton ranger crews. New animals are not screened: research is 40% faster and animals cost 12% less.' },
  { name: 'Reckless', diet: 0, service: 0, maint: 2, staff: 1, ins: 0, screen: 0, say: 'Nothing is mended and nothing is insured. You pay every claim yourself.' }
];
const RISK_K = ['diet', 'service', 'maint', 'staff', 'ins', 'screen'], riskFit = l => RISK_K.filter(k => S[k] === RISK[l][k]).length, riskNow = () => S.risk ?? RISK.map((o, l) => l).sort((a, b) => riskFit(b) - riskFit(a) || Math.abs(a - 1) - Math.abs(b - 1))[0], riskExact = () => riskFit(riskNow()) === RISK_K.length;
function setRisk(l) { const was = riskNow(); if (l > was) S.evidence += l - was; RISK_K.forEach(k => S[k] = RISK[l][k]); S.risk = l; figure(); }
const riskCost = l => { const keep = {}, q = Q; RISK_K.forEach(k => { keep[k] = S[k]; S[k] = RISK[l][k]; }); const n = figure().net; RISK_K.forEach(k => S[k] = keep[k]); Q = q; return n; }; // what a month would leave at that setting
// Guy's story keeps its own timetable, like Skimp's: a clue every six to nine months, starting a few months after his assistant turns up, in this order. A beat that can't happen yet waits its turn.
const GUY_BEATS = ['invoice', 'raise', 'keys', 'late'];
function guyTurn() {
  if (!S.eng.on || S.m < 12 || !S.seen.helper || S.m - S.seen.helper < 4 || S.m - (S.eng.beat ?? -99) < (S.eng.gap || 7)) return false;
  const k = GUY_BEATS.find(k => !S.seen[k]); if (!k) { if (S.eng.g && S.m - S.eng.beat >= 12) { S.eng.beat = S.m; S.eng.s++; } return false; } // after the last clue, a guilty man keeps getting readier
  const o = OFFERS.find(o => o.k === k); if (!o.when()) return false; S.seen[k] = S.m; S.eng.beat = S.m; S.eng.gap = 6 + ri(4); ask(o.make()); return true;
}
const newEng = () => ({ on: 1, g: R() < .6 ? 1 : 0, s: 2, key: 0, hired: 0 });
function inquiry() { // an audit or a search. It finds the truth, and an innocent man remembers being searched.
  if (!S.eng.g) { S.eng.s = Math.min(S.eng.s + 1, 4); rep(0); return 'Nothing. Every bolt is accounted for. He knows we looked, and he has stopped saying good morning.'; }
  const c = Math.round(Math.min(900 * K, 120 * K + S.m * 9 * K)); S.cash += c; S.eng.on = 0; S.eng.key = 0; S.eng.out = 'caught'; S.eng.outAt = S.m; rep(1); return `A cooler with a false bottom, two passports, and a boat booked for the next storm. He's gone, and we recovered ${usd(c)}. Now nobody knows how the computers work.`;
}
function heist() {
  const b = ex().filter(b => S.m >= b.ready && !b.gone).sort((a, c) => DB(c).danger - DB(a).danger)[0]; S.eng.on = 0; S.eng.key = 0; S.dark = 1; const loss = () => S.mods.push({ k: 'crowd', f: .9, till: S.m + 30 });
  ask({ from: 'rangers', big: 1, title: 'The fences are off', text: `Every fence on the island lost power at the same moment${S.storm && S.m - S.storm <= 1 ? ', in the middle of a storm' : ''}. Guy Shady isn't at his desk. A boat is leaving the east side with our embryos on it, and I don't have enough people to do two things at once.`, choices: [
    { label: 'Get the fences back on', note: 'The boat gets away', go() { S.dark = 0; loss(); spend(160 * K); S.evidence++; rivalStole(); S.eng.out = 'fled'; S.eng.outAt = S.m;  return `Power is back, and everything is still where it should be. The embryos are not. ${YOURS.rival.name} will have our animals within the year, and some of our visitors with them.`; } },
    { label: 'Stop that boat', note: `The ${DB(b).name} fence stays off`, go() { S.force = b.id; b.cond = Math.min(b.cond, 35); if (R() < .6) { const c = 900 * K; S.cash += c; rep(6); S.eng.out = 'jailed'; S.eng.outAt = S.m;  return `We got him at the reef. The embryos are safe, and so is ${usd(c)} he had been moving off the island for years. Nobody has checked on the ${DB(b).name} yet.`; } loss(); rivalStole(); S.eng.out = 'fled'; S.eng.outAt = S.m; return `He knew the reef better than we did. The embryos are gone. And nobody has checked on the ${DB(b).name} yet.`; } }] });
}
const OFFERS = [
  // ---- the engineer. The wording differs when he is guilty: the clues are fair. ----
  { k: 'breaker', when: () => !S.eng.on && S.eng.met && ex().length > 1 && S.b.some(b => DB(b).gives), make: () => { const out = () => { S.b.filter(b => DB(b).gives && b.k !== 'geo').slice(0, 1).forEach(b => { b.down = S.m + 1; }); }; return { from: 'works', title: 'Somebody has to reset the breaker', text: `The switch is in the shed on the far side of the ${DEF[ex().sort((a, b) => DB(b).danger - DB(a).danger)[0].k].name}. It's a four-minute walk. I timed it on a map. I've written a letter to my mother, just in case.`, choices: [{ label: 'Send him with two rangers', note: 'Costs $25,000', go() { spend(25 * K); S.eng.nerve = (S.eng.nerve || 0) + 1; return 'He did it. He held one ranger\'s sleeve the entire way, but he did it.'; } }, { label: 'Send him alone', note: 'He might manage it', go() { if (R() < .45) { S.eng.nerve = (S.eng.nerve || 0) + 2; return 'He was back in three minutes. He says he ran. He has been telling everyone about it.'; } out(); return 'He was found nine hours later, up a tree. What he had been running from was a palm leaf. A generator is out for a month.'; } }, { label: 'Go and do it yourself', note: 'He can talk you through it on the radio', go() { if (R() < .7) { rep(3); return 'He told you the wrong switch twice, but you got there. The staff are talking about it.'; } out(); return 'It was the third switch. He had said the second. A generator is out for a month.'; } }] }; } },
  { k: 'locked', when: () => !S.eng.on && S.eng.met && !S.eng.hired, make: () => ({ from: 'works', title: 'He won\'t come out', text: 'I heard something in the vents, so I\'ve locked the control room from the inside. I have crackers. I can stay here for days. The only problem is that I\'ve also locked the controls in here with me, and I don\'t know what most of them do.', choices: [{ label: 'Talk him out gently', note: 'Takes all day', go() { S.eng.nerve = (S.eng.nerve || 0) + 1; return 'It was a mouse. He has named it. He seems a little better.'; } }, { label: 'Have the door taken off', note: 'Costs $18,000', go() { spend(18 * K); ex().forEach(b => { b.cond = Math.max(5, b.cond - 4); }); return 'He screamed, and leaned on a great many buttons. Most of them have been put back.'; } }] }) },
  { k: 'raise', when: () => S.eng.on && S.m > 13, make: () => ({ from: 'works', title: 'A word about my pay', text: 'I run your power, your fences and your phones. I have seen what the dinosaurs cost. I have also seen what I cost. One of those numbers is embarrassing.', choices: [{ label: 'Give him a bonus', note: 'Costs $130,000', go() { spend(130 * K); S.eng.s = Math.max(0, S.eng.s - 2); return 'Pleasure doing business with you. I mean that. Mostly.'; } }, { label: 'Tell him no', note: 'He does know all the passwords', go() { S.eng.s += 2; return 'Fine. No problem. Totally fine. I will just go back to my desk, where everything is controlled from.'; } }] }) },
  { k: 'invoice', when: () => S.eng.on && S.m > 8, make: () => ({ from: 'money', title: 'An unusual invoice', text: `Engineering wants $85,000 paid to a company called Coastal Parts. ${S.eng.g ? 'I called the number on it, and got a laundromat.' : 'I called the number on it. A very tired man confirmed every item.'} It is probably nothing.`, choices: [{ label: 'Pay it', note: 'Costs $85,000', go() { spend(85 * K); if (S.eng.g) { S.eng.s++; return 'Paid. No parts have turned up yet. I am told they are "on a boat."'; } S.b.filter(b => DB(b).gives).forEach(b => b.cond = Math.min(98, b.cond + 25)); return 'Paid. The parts came on Tuesday, and the generators have never sounded better.'; } }, { label: 'Refuse until he explains', note: 'No cost', go() { S.eng.s++; return S.eng.g ? 'He withdrew the invoice. He said it was a typing error. All of it.' : 'He explained for forty minutes, with diagrams. Then he said to forget it, and the old parts went back in.'; } }] }) },
  { k: 'keys', when: () => S.eng.on && !S.eng.key && S.m > 18 && ex().length > 2, make: () => ({ from: 'works', title: 'One system to run it all', text: 'Right now it takes nine people to run the fences. Give me full access and I can automate the lot. Maintenance drops 18%, starting today. Everything would go through one computer. Mine.', choices: [{ label: 'Give him full access', note: `Saves about ${short(Q.maint * .18)} a month, and more as you grow`, go() { S.eng.key = 1; S.eng.s += 2; return 'It works. It works really well. Nobody else has any idea how.'; } }, { label: 'Keep it the way it is', note: 'No change', go() { return 'Suit yourself. Nine people. With clipboards.'; } }] }) },
  { k: 'late', when: () => S.eng.on && S.m > 26, make: () => ({ from: 'rangers', grim: 1, title: 'A door opened at 2:14 a.m.', text: `Guy Shady's card opened the embryo store in the middle of the night. He says a freezer alarm went off. ${S.eng.g ? 'I checked the log. There was no alarm.' : 'I checked the log. There was an alarm.'} Do you want me to take it further?`, choices: [{ label: 'Look into it properly', note: 'Costs $40,000', go() { spend(40 * K); return inquiry(); } }, { label: 'Leave it', note: 'We do need him', go() { S.eng.s++; return 'Understood. I have written down the time, in case anyone asks me later.'; } }] }) },
  // ---- the animals ----
  { k: 'birth', when: () => ex().some(hatching), make: () => { const b = ex().filter(hatching).sort((a, c) => well(c) - well(a))[0], d = DB(b), c = Math.round(d.cost * .12 / 1e4) * 1e4; return { from: 'vet', title: `${d.name}: an egg has hatched`, text: 'Nobody planned this one. It is healthy, it is loud, and it only happens when the animals feel safe. A zoo on the mainland has already called.', choices: [{ label: 'Raise it here', note: 'People will come to see it', go() { b.baby = S.m; b.born = Math.min(S.m, b.born + 30); rep(7); HOOK.name(b); return 'It follows the keepers everywhere. The line to see it goes back to the gate.'; } }, { label: 'Sell it to the zoo', note: `Brings in ${short(c)}`, go() { b.baby = S.m; b.well = Math.max(0, well(b) - 25); S.cash += c; return 'It left on the morning ferry. The parents called for it for nine days.'; } }] }; } },
  { k: 'offfood', when: () => ex().some(b => S.m >= b.ready && !b.shut), make: () => { const L = ex().filter(b => S.m >= b.ready && !b.shut).sort((a, c) => well(a) - well(c)), b = L[0], d = DB(b); return { from: 'vet', grim: 1, title: `The ${d.name} isn't eating`, text: 'It may be nothing. I would like to close the exhibit for a month and watch it properly. If I am wrong, we lose a month. If I am right, we catch it early.', choices: [{ label: 'Close the exhibit for a month', note: 'It earns nothing until then', go() { b.shut = 1; b.back = S.m + 1; b.ill = 0; b.well = Math.min(100, well(b) + 15); return 'It was an infected tooth. One small operation, and it is eating again.'; } }, { label: 'Keep it open and hope', note: 'No cost today', go() { if (R() < .5) { b.ill = S.m + 2; b.well = Math.max(0, well(b) - 18); return 'It is still not eating.'; } return 'It started eating again on Thursday. Nobody knows why.'; } }] }; } },
  { k: 'turtle', when: () => S.m > 8, make: () => ({ from: 'vet', grim: 1, title: 'Something washed up on the beach', text: 'A sea turtle, tangled in fishing net and barely moving. It is not one of ours, and nobody would pay to see it. I can save it.', choices: [{ label: 'Treat it', note: 'Costs $35,000', go() { spend(35 * K); rep(5); return 'It swam away three weeks later. Two hundred guests came down to the beach to see it go.'; } }, { label: 'We are not a hospital', note: 'No cost', go() { rep(-3); return 'She stayed with it until it got dark.'; } }] }) },
  { k: 'shows', when: () => Q.guests > 200 && ex().length > 2, make: () => { const c = Math.round(Q.income * .07 / 1e3) * 1e3; return { from: 'vet', grim: 1, title: 'Five shows a day', text: 'The marketing people want the animals woken up for guests every two hours. They would do it. They would hate it.', choices: [{ label: 'Let them sleep', note: 'No change', go() { ex().forEach(b => b.well = Math.min(100, well(b) + 4)); return 'Thank you. So say all of them.'; } }, { label: 'Put on the shows', note: `About ${short(c)} more a month, for a year`, go() { for (let i = 1; i <= 12; i++) later(i, 'show', { c }); ex().forEach(b => b.well = Math.max(0, well(b) - 22)); return 'The crowds love it. The animals have started pacing.'; } }] }; } },
  // ---- guest relations ----
  { k: 'refund', when: () => S.storm && S.m - S.storm <= 3 && Q.guests > 100, make: () => { const c = Math.round(Q.tickets * .25 / 1e3) * 1e3; return { from: 'press', grim: 1, title: 'Refunds after the storm', text: 'Hundreds of guests spent the storm in a corridor, and they are writing to us. The fine print says we owe them nothing.', choices: [{ label: 'Refund everyone', note: `Costs ${short(c)}`, go() { spend(c); rep(7); return 'The complaints stopped. Some of them became thank-you letters.'; } }, { label: 'Offer a free return visit', note: `Costs about ${short(c * .35)}`, go() { spend(c * .35); rep(2); return 'Most people accepted. A few pointed out that they had not enjoyed the first one.'; } }, { label: 'Point to the fine print', note: 'No cost today', go() { rep(-7); return 'Legally, we were right. They told everyone they know.'; } }] }; } },
  { k: 'critic', when: () => Q.guests > 220 && S.m > 12, make: () => ({ from: 'press', title: 'A guidebook writer is coming', text: 'Nobody else here knows who they are. We could roll out the red carpet, or let them see the park as it really is.', choices: [{ label: 'Roll out the red carpet', note: 'Costs $60,000', go() { spend(60 * K); rep(3); return 'A kind review, though it did mention how attentive everybody was.'; } }, { label: 'Treat them like any other guest', note: `Guest satisfaction is ${Math.round(Q.sat)} out of 100`, go() { if (Q.sat >= 60) { rep(10); return 'They stayed an extra day at their own expense. It is the best review on the coast.'; } rep(Q.sat >= 48 ? 1 : -9); return Q.sat >= 48 ? 'Three stars out of five. Fair, if we are honest.' : 'They described an ordinary day here, in detail. That was the problem.'; } }] }) },
  { k: 'lost', when: () => Q.guests > 150, make: () => { const c = Math.max(20 * K, Math.round(Q.income * .04 / 1e3) * 1e3); return { from: 'press', grim: 1, title: 'A child is missing', text: 'A six-year-old was last seen near the jungle path twenty minutes ago. If we close the gates and search, every guest will know.', choices: [{ label: 'Close the gates and search', note: `Costs about ${short(c)}`, go() { spend(c); rep(4); return 'Found in half an hour, asleep behind the food kiosk. The whole park applauded.'; } }, { label: 'Send one ranger, quietly', note: 'No cost, and no fuss', go() { if (R() < .6) return 'Found within the hour. The family never learned how few people were looking.'; rep(-11); S.evidence++; return 'Found safe, but after dark, and by another guest. The family went to the newspapers.'; } }] }; } },
  { k: 'school', when: () => S.m > 10 && Q.guests > 100, make: () => ({ from: 'press', title: 'School trips', text: 'The school district would send us classes all year round if we let them in cheaply. They are noisy, and they bring packed lunches.', choices: [{ label: 'Give schools a discount', note: 'About 5% off ticket sales for two years', go() { S.mods.push({ k: 'free', f: .95, till: S.m + 24 }, { k: 'crowd', f: 1.03, till: S.m + 48 }); rep(6); return 'The first class has been. Two of them cried when it was time to go home.'; } }, { label: 'Full price for everybody', note: 'No change', go() { return 'They are going to the sugar museum instead.'; } }] }) },
  { k: 'overbook', when: () => Q.rooms && Q.full > .85, make: () => ({ from: 'press', grim: 1, title: 'The lodge is overbooked', text: 'Somebody sold more rooms than we have. Nine families are standing in the lobby with their luggage, and the last ferry has gone.', choices: [{ label: 'Give them staff rooms and free dinner', note: 'Costs $45,000', go() { spend(45 * K); rep(4); return 'They got a better story than the one they paid for, and most have booked again.'; } }, { label: 'Let them sleep in the lobby', note: 'Refund the rooms only', go() { rep(-7); return 'There are photographs of it.'; } }] }) },
  { k: 'import', when: () => S.m > 6, make: () => ({ from: 'money', title: 'Held at customs', text: 'A shipment of fencing parts is stuck. The proper paperwork takes a month and $180,000 in storage. An official suggests $30,000, in cash, today.', choices: [{ label: 'Do the paperwork', note: 'Costs $180,000', go() { spend(180 * K); return 'The parts arrived five weeks late, with a receipt.'; } }, { label: 'Pay the official', note: 'Costs $30,000', go() { spend(30 * K); S.evidence++; if (R() < .6) later(14 + ri(30), 'bribe'); return 'The parts arrived the same afternoon.'; } }] }) },
  { k: 'feed', when: () => ex().length > 1, make: () => ({ from: 'vet', title: 'A cheaper feed supplier', text: 'A new supplier would cut animal costs by 14% for two years. They could not produce a single test certificate.', choices: [{ label: 'Stay with the current supplier', note: 'No change', go() { return 'Nothing changes. Nothing saved, either.'; } }, { label: 'Sign the cheaper contract', note: `Saves about ${short(ex().reduce((a, b) => a + DB(b).up, 0) * .14)} a month`, go() { S.mods.push({ k: 'feed', f: .86, till: S.m + 24 }); S.evidence++; if (R() < .65) later(7 + ri(14), 'sick'); return 'Signed. The first delivery smelled a little odd.'; } }] }) },
  { k: 'darts', when: () => S.b.some(b => b.k === 'ranger'), make: () => ({ from: 'rangers', title: 'Out-of-date equipment', text: 'The rangers\' tranquilizer stock expires this month. Replacing it costs $210,000. The old stock "will probably still work".', choices: [{ label: 'Replace it', note: 'Costs $210,000', go() { spend(210 * K); return 'Replaced. With luck you will never find out whether it mattered.'; } }, { label: 'Keep the old stock', note: 'No cost today', go() { S.evidence++; S.mods.push({ k: 'darts', f: .7, till: S.m + 60 }); return 'The expiry dates have been painted over.'; } }] }) },
  { k: 'tour', when: () => S.m > 10 && Q.guests > 150, make: () => { const c = Math.round(Q.income * 4 / 1e4) * 1e4; return { from: 'money', title: 'A tour company\'s offer', text: `They will pay ${usd(c)} now for free entry for their customers. That is one guest in six, for three years.`, choices: [{ label: 'Take the money', note: `${short(c)} now, 16% off ticket sales until ${when(S.m + 36)}`, go() { S.cash += c; S.mods.push({ k: 'free', f: .84, till: S.m + 36 }); return 'Signed. Their buses are already at the ferry.'; } }, { label: 'Turn it down', note: 'No change', go() { return 'They have gone to your competitor, a water park.'; } }] }; } },
  { k: 'strike', when: () => S.m > 18, make: () => { const c = Math.round(Q.up * .9 / 1e4) * 1e4; return { from: 'works', title: 'Staff want a pay settlement', text: 'Nobody has had a rise since the park opened. They have a point, and they also have the keys to the power station.', choices: [{ label: 'Pay it', note: `Costs ${short(c)}`, go() { spend(c); return 'Work carries on.'; } }, { label: 'Refuse', note: 'Half of them may walk out', go() { if (R() < .6) { S.mods.push({ k: 'crowd', f: .6, till: S.m + 2 }); S.b.forEach(b => b.cond -= 9); rep(-4); return 'They walked out. For two months half the park is shut, and nobody is mending fences.'; } return 'They grumbled, and stayed. This time.'; } }] }; } },
  { k: 'press', when: () => S.m > 14 && S.evidence > 1, make: () => ({ from: 'press', grim: 1, title: 'A reporter is asking questions', text: 'She has heard the park cuts corners, and wants to see the maintenance logs.', choices: [{ label: 'Open the books', note: 'Reputation will suffer now', go() { rep(-4 - Math.min(8, S.evidence)); S.evidence = Math.max(0, S.evidence - 3); return 'An unpleasant article, quickly forgotten. Your lawyers are quietly relieved.'; } }, { label: '"No comment"', note: 'It may blow over', go() { if (R() < .5) { rep(-6 - S.evidence * 1.5); return 'She found the contractor instead. The story ran on page one.'; } return 'It blew over.'; } }] }) },
  { k: 'film', when: () => Q.guests > 500 && ex().some(b => DB(b).meat), make: () => ({ from: 'press', title: 'A night event', text: 'A television company will pay $900,000 to film inside the predator range after dark. They would need the inner fence switched off.', choices: [{ label: 'Refuse', note: 'No change', go() { return 'They have gone to film sharks.'; } }, { label: 'Allow it', note: '$900,000 now', go() { S.cash += 900 * K; S.evidence++; const b = ex().filter(b => DB(b).meat)[0]; if (R() < .35) { b.cond = Math.min(b.cond, 45); S.force = b.id; return 'The footage is superb. The fence did not come back on.'; } rep(5); return 'Nobody was eaten, and the footage is superb.'; } }] }) }
];
// What investors expect once they own enough of the park.
function board() {
  if (S.demand || S.equity < .2) return; const force = S.equity >= .5, o = [];
  o.push({ t: `reach ${Math.round(Math.max(200, Q.guests * 1.35) / 50) * 50} guests a day`, k: 'guests', v: Math.round(Math.max(200, Q.guests * 1.35) / 50) * 50, mo: 18 });
  if (!ex().some(b => DB(b).meat) && (S.known.kentro || S.known.cerato)) o.push({ t: 'open a predator exhibit', k: 'meat', mo: 30 }); if (Q.profit > 0) o.push({ t: `make ${short(Q.profit * 1.3 + 30 * K)} a month before loans`, k: 'profit', v: Q.profit * 1.3 + 30 * K, mo: 15 }); if (S.maint === 0 && Q.maint > 20 * K) o.push({ t: 'cut the maintenance budget', k: 'cut', mo: 2 });
  const d = o[ri(o.length)], text = `Investors own ${Math.round(S.equity * 100)}% of the park. They want you to ${d.t} by ${when(S.m + d.mo)}.`, take = () => { S.demand = { ...d, due: S.m + d.mo }; if (d.k === 'cut') { S.maint = 1; S.demand = null; S.trust = Math.min(100, S.trust + 6); figure(); return 'The maintenance budget has been cut. You will have to watch those fences yourself.'; } return 'It is in the minutes. They will remember.'; };
  const v = boardVoice(); ask({ from: v.from, title: 'The board has met', text: (v.say ? v.say + ' ' : '') + text + (force ? ' They hold a majority, so this is not a request.' : ''), choices: force ? [{ label: 'Accept', note: 'You have no vote to stop it', go: take }] : [{ label: 'Agree', note: 'Failing will cost you their confidence', go: take }, { label: 'Refuse', note: 'Costs confidence now', go() { S.trust = clamp(S.trust - 16, 0, 100); holders().forEach(k => { S.inv[k].mood = Math.max(5, S.inv[k].mood - 6); }); return 'A frosty meeting.'; } }] });
}
function boardCheck() {
  const d = S.demand; if (d) { const ok = d.k === 'guests' ? Q.guests >= d.v : d.k === 'meat' ? ex().some(b => DB(b).meat && S.m >= b.ready) : Q.profit >= d.v; if (ok) { S.demand = null; S.trust = Math.min(100, S.trust + 14); news('money', 'The board is satisfied. They have already started discussing the next target.'); } else if (S.m >= d.due) { S.demand = null; S.trust = clamp(S.trust - 26, 0, 100); news('money', `You did not ${d.t} in time. The board is losing patience.`, 1); } }
  if (S.equity >= .5 && S.trust <= 0) return end('board'); if (S.equity > 0 && S.equity < .5 && S.trust <= 0) { rep(-10); S.trust = 24; news('press', 'Your investors have criticized you in the newspapers.', 1); }
}
function end(k) { if (S.over) return; S.over = k; HOOK.end(k); }

// ---- lines at the restrooms and the food. Mom says so in the news; the health inspector comes if the restrooms stay bad ----
const nf = n => Math.round(n).toLocaleString('en-US');
function linesWork() {
  if (Q.guests < 100 || !ex().some(b => S.m >= b.ready)) return; const L = S.lines || (S.lines = { wc: 0, food: 0, bad: 0, insp: -99 });
  for (const k of ['wc', 'food']) {
    const ok = k === 'wc' ? Q.wcOk : Q.foodOk; let lv = ok < .6 ? 2 : ok < .85 ? 1 : 0; if (!lv && L[k] && ok < .95) lv = L[k]; if (lv === L[k]) continue; // it has to be properly fixed before she says so
    const n = Q.guests * (1 - ok), lost = Q.guests * 30 * 8 * (1 - ok);
    news('press', k === 'wc' ? (lv === 2 ? `The restroom lines are over an hour long. About ${nf(n)} guests a day can't get in at all. People are leaving early, and telling everyone why.` : lv === 1 ? `There's a line for the restrooms most of the afternoon. We have room for ${nf(Q.wc)} guests a day, and ${nf(Q.guests)} are coming.` : 'The restroom lines are gone. Nobody has mentioned restrooms all week, which is how it should be.')
      : (lv === 2 ? `The food stands run out by lunchtime. About ${nf(n)} guests a day go hungry, and we're missing roughly ${short(lost)} a month in food sales.` : lv === 1 ? `The food lines are long at lunch. Some people give up and eat their own sandwiches. That's about ${short(lost)} a month we aren't selling.` : 'Everybody who wants lunch can get it again.'), lv === 2 && lv > L[k]);
    L[k] = lv;
  }
  if (L.wc === 2) L.bad++; else L.bad = Math.min(L.bad, 0);
  if (L.bad >= 3) { L.bad = -6; /* a few months to fix it before anyone comes again */ const f = Math.max(25e3, Math.round(Math.min(6e5, Q.income * .15) / 5e3) * 5e3), again = S.m - L.insp <= 12; L.insp = S.m; spend(f); rep(-3); if (again) S.closed = Math.max(S.closed, 1);
    news('press', again ? `The health inspector came back. The restrooms are no better, so we've been fined ${short(f)} and closed for a month until they are.` : `A health inspector came about the restrooms. We've been fined ${short(f)}. If it isn't fixed, they'll be back, and next time they can close us.`, 1); }
}

// ---- one month passes ----
const POPGAP = 8;
function month() {
  if (S.over) return; figure(); const q = Q, mo = S.m % 12; S.cash += q.net; S.total += q.guests * 30; S.hist.push([Math.round(S.cash), Math.round(q.net), q.guests]); if (S.hist.length > 120) S.hist.shift();
  q.avg = (S.avg = (S.avg || 0) * .85 + q.profit * .15); S.loans.forEach(l => { const i = l.left * l.rate / 12; l.left = Math.max(0, l.left + i - l.pay); l.n--; }); S.loans = S.loans.filter(l => l.n > 0 && l.left > 1);
  if (S.closed) S.closed--; if (S.closed === 0 && q.guests) S.rep += (q.sat - S.rep) * .055;
  planMonth();
  if (S.res && --S.res.left <= 0) { S.known[S.res.k] = 1; const k9 = S.res.k; const ok9 = PROJ[k9] ? `Plans for the ${PROJ[k9].name} are ready.` : `${SPECIES[k9].name} can now be bred.`; news('vet', ok9); S.res = null; const nx9 = SPECIES[k9] && nextIn(k9); if (resNext()) news('vet', `${ok9} The lab has moved on to the ${RX(S.res.k).name}.`); else if (nx9 && canStudy(nx9) && S.cash > 3 * SPECIES[nx9].res[0] + 2 * M && Q.net > 0) { study(nx9); news('vet', `${ok9} The lab has moved on to the ${SPECIES[nx9].name}, on the way to the ${SPECIES[lineEnd(nx9)].name.replace(' Aviary', '')}.`); } else HOOK.idleLab(k9); } else if (!S.res && resQ().length) resNext();
  thrive();
  // wear
  const plan = [1, .4, 0][S.maint]; let budget = depotKeeps();
  S.b.forEach(b => { const d = DB(b); if (d.sp) { const care = plan * (budget-- > 0 ? 1 : .25); b.cond += -2.1 * (b.cheap ? 1.8 : b.strong ? .67 : 1) * (S.eng.on ? .96 : S.eng.hired ? 1.05 : 1.2) + care * 2.6 * (b.cheap ? 1.1 : 1); } else if (d.gives || d.back) b.cond += -1.3 + (b.k === 'geo' ? .6 : 0) + plan * (S.b.some(o => o.k === 'works' && o.on) ? 1.4 : .3); b.cond = clamp(b.cond, 5, 98 + (S.m - b.born < 3 ? 2 : 0)); if (S.maint === 0 && S.m % 4 === 0 || S.m % 12 === 0) { b.told = b.cond; b.toldAt = S.m; } });
  S.m++; S.b.forEach(b => { if (S.m === b.ready && DB(b).sp) { news('press', `The ${DB(b).name} exhibit is open.`); if (!S.shown[b.k]) { S.shown[b.k] = S.m; HOOK.debut(b); } } });
  // trouble: at most one crisis a month
  S.later.filter(l => l.at <= S.m).forEach(l => DUE[l.k](l.d || {})); S.later = S.later.filter(l => l.at > S.m);
  let storm = 0; if (mo >= 5 && mo <= 10 && R() < .13) { storm = 1; S.storm = S.m; S.b.forEach(b => b.cond = Math.max(5, b.cond - 4 - ri(9))); news('works', 'A tropical storm crossed the island. Everything took some wear.'); }
  if (R() < .006 * (1 + S.boats * .5)) { S.ferryOut = S.m + 1; news('works', S.boats ? 'A ferry has broken down. The others are covering for a month.' : 'The only ferry has broken down. A small hired boat is all we have for a month.', 1); }
  let cut = q.short ? 1 : 0; S.b.filter(b => DB(b).gives).forEach(b => { const bad = (1 - b.cond / 100) ** 2 * .16 * (S.eng.on ? .75 : S.eng.hired ? 1.1 : 1.5) * (storm ? 2.5 : 1) + (storm ? .06 : .002); if (b.down) { if (S.m >= b.down) b.down = 0; } else if (b.k !== 'geo' ? R() < bad : R() < bad * .3) { b.down = S.m + 1; cut = 1; news('works', `The ${DB(b).name} has failed. It will take a month to repair.`, 1); spend(DB(b).cost * .04); } });
  figure(); const back = sumOf('backup', 'back', b => b.cond > 25), dark = cut && Q.fence > back + Math.max(0, Q.gives);
  if (cut && !dark && Q.fence) news('works', 'The power failed. The backup generators held the fences.'); if (dark && Q.fence) news('works', 'The fences are not at full power.', 1); S.dark = dark ? 1 : 0;
  const live = ex().filter(b => S.m >= b.ready && !b.gone); let hit = live.find(b => b.id === S.force); S.force = 0;
  for (const b of live.sort(() => R() - .5)) { if (hit) break; const d = DB(b), p = (d.air ? .4 : 1) * d.danger / 10 * ((1 - b.cond / 100) ** 2 * .3) * (1.35 - .007 * well(b)) * (dark ? 3 : 1) * (storm ? 2 : 1) * (b.lv ? .5 : 1) + (dark ? d.danger * .006 : d.danger * .00012) * (b.lv ? .5 : 1); if (R() < p) hit = b; }
  const robbed = S.eng.on && S.eng.g && S.m > 36 && S.eng.s >= 4 && live.length > 1 && (storm ? R() < .75 : R() < .012); if (robbed) { hit = null; heist(); }
  else if (storm && S.eng.on && R() < .28) { S.b.filter(b => DB(b).gives).forEach(b => { b.cond = Math.max(b.cond, 85); b.down = 0; }); news('works', 'Guy Shady spent the storm inside the generator building, keeping the power on. Nobody asked him to.'); }
  if (hit) breach(hit, dark ? 'The fences were without power.' : hit.cond < 50 ? (hit.cheap ? 'The bargain fencing gave way.' : 'A worn section of fence gave way.') : 'It found a weak point.');
  live.forEach(b => { if (b.ill && S.m >= b.ill) { b.ill = 0; const v = vetLv(); if (v && R() < (v > 1 ? .95 : .7)) { spend(90 * K); news('vet', `Illness found early in the ${DB(b).name}. Treated for $90,000.`); } else { b.shut = 1; b.back = S.m + 4; spend(DB(b).cost * .06); rep(-3); news('vet', `The ${DB(b).name} are seriously ill. The exhibit is closed for four months.`, 1); if (R() < (v ? .1 : .4)) lose(b, 'ill'); } } else if (!S.b.some(o => o.k === 'vet' && o.on) && R() < .0025 * clamp(2 - well(b) / 50, .3, 2)) b.ill = S.m + 1; if (b.back && S.m >= b.back) { b.shut = b.back = 0; } });
  lifeGoesOn(); rivalWorks(); invWorks(); tiesWork(); idleWorks(); linesWork(); if (typeof showsWork === 'function') showsWork(); if (typeof megaWork === 'function') megaWork(); const hush = S.m - (S.lastAsk ?? -99) < POPGAP, hushD = S.m - (S.lastAsk ?? -99) < POPGAP - Math.round(4 * drama()); /* after anything that stops the game, a stretch in which only the story and real trouble may */
  if (!hit && !robbed && farewell()) { /* one thing at a time */ }
  else if (!hit && !robbed && S.m - (S.lastAsk ?? -99) >= 2 && idleEvent()) { /* somebody noticed the park standing still. It answers the player's own choice, so it needn't wait out the hush */ }
  else if (!hit && !robbed && !hushD && careEvent()) { /* something to look after */ }
  else if (!hit && !robbed && !hush && investorCall()) { /* the phone rang */ }
  else if (!hit && !robbed && rivalChapter()) { /* a step in the story */ }
  else if (!hit && !robbed && S.lastAsk !== S.m && guyTurn()) { /* the engineer's story moves on, like Skimp's: story beats aren't held back by the quiet spell */ }
  else if (!hit && !robbed && typeof rankTurn === 'function' && rankTurn()) { /* January: the world's best parks */ }
  else if (!hit && !robbed && !hushD && typeof megaTurn === 'function' && megaTurn()) { /* trouble on a megaproject */ }
  else if (!hit && !robbed && !hushD && tieEvent()) { /* something between two people */ }
  else if (!hit && !robbed && !hush && HOOK.meet()) { /* a staff meeting is enough for one month */ }
  else if (!hit && !robbed && !S.eng.on && !S.eng.met) { S.eng.met = 1; ask({ from: 'works', title: 'Your new engineer', text: 'Hi. Hello. It\'s me. So, Guy isn\'t coming back? I have his chair now, and about a third of his passwords. Is that window supposed to be open? Can a raptor fit through that window?', choices: [{ label: 'You will be fine', note: 'He costs nothing extra', go() { return '"People keep saying that," he said, and moved his chair against the wall.'; } }] }); }
  else if (!hit && !robbed && S.eng.on && S.m > 8 && !S.seen.helper && S.b.some(b => DB(b).gives)) { S.seen.helper = 1; ask({ from: 'works', title: 'My second in command', text: `This is my assistant. Everybody calls him ${YOURS.successor}. It started as a joke, and then he flinched. He wants to run the night shift by himself. I said I'd ask.`, choices: [
    { label: 'Let him try', note: 'What could go wrong in one night?', go() { spend(12 * K); S.eng.nerve = (S.eng.nerve || 0) + 1; return 'The power went off for eleven seconds. He says it felt longer. He has asked to go back to carrying things.'; } }, { label: 'Not yet', note: 'No change', go() { return 'He looked extremely relieved, and dropped a wrench.'; } }] }); }
  else if (!hit && !robbed) { const mine = (YOURS.events || []).find((e, i) => year() >= e.year && !S.seen['y' + i] && (S.seen['y' + i] = 1)); if (mine) ask({ from: mine.from, title: mine.title, text: mine.text, choices: mine.choices.map(c => ({ label: c.label, note: c.cash ? (c.cash > 0 ? 'Brings in ' : 'Costs ') + short(Math.abs(c.cash)) : '', go() { S.cash += c.cash || 0; rep(c.rep || 0); return c.result; } })) });
    else if (hush) { /* quiet */ } else if (S.m >= 6 && S.m % 5 === 2 && R() < .62) { const p = OFFERS.filter(o => !GUY_BEATS.includes(o.k) && (S.seen[o.k] || -99) < S.m - 40 && o.when()); if (p.length) { const o = p[ri(p.length)]; S.seen[o.k] = S.m; ask(o.make()); } } else if (S.m % 9 === 4) board(); else if (rivalTurn()) { /* he had something to say */ } else if (YOURS.headlines.length && R() < .12) news('press', YOURS.headlines[ri(YOURS.headlines.length)]); }
  boardCheck(); goals();
  if (S.m % 12 === 0 && S.evidence > 0) S.evidence = Math.max(0, S.evidence - .5);
  if (S.cash < 0) { S.red++; if (S.red >= 4) return end('broke'); news('money', S.red === 1 ? 'We are overdrawn. The bank will give us three months.' : `Still overdrawn. ${4 - S.red} month${S.red === 3 ? '' : 's'} until the bank takes the park.`, 1); } else S.red = 0;
  figure(); HOOK.changed();
}
const GOALS = [
  ['first', 'Open your first exhibit', () => ex().some(b => S.m >= b.ready && b.on)], ['black', 'Run an operating profit for a month', () => Q.profit > 0], ['net', 'Make money across a whole year, after every cost and loan', () => S.hist.length >= 12 && S.hist.slice(-12).reduce((a, h) => a + h[1], 0) > 0], ['g500', 'Welcome 500 guests a day', () => Q.guests >= 500],
  ['meat', 'Open a predator exhibit', () => ex().some(b => DB(b).meat && S.m >= b.ready)], ['g2000', 'Welcome 2,000 guests a day', () => Q.guests >= 2000], ['mil', 'Make $1 million in a month', () => Q.net >= M], ['free', 'Own the park outright: no loans, no investors', () => S.best.mil && !S.loans.length && !S.equity],
  ['trex', 'Open Tyrannosaurus rex', () => S.b.some(b => b.k === 'trex' && S.m >= b.ready)], ['g10k', 'Welcome 10,000 guests a day', () => Q.guests >= 10000]
];
// ---- the ladder: one next thing to do, always something that playing well brings closer. [key, what, how, how far along from 0 to 1] ----
const openEx = () => ex().filter(b => S.m >= b.ready && !b.gone), kindsOpen = () => new Set(openEx().map(b => b.k)).size, part = (v, n) => clamp(v / n, 0, 1);
const LADDER = [
  ['power', 'Get the power on', 'Utilities: build a Diesel Generator.', () => +S.b.some(b => DB(b).gives)],
  ['lab', 'Build a Genetics Lab', 'Utilities. Every animal is grown in it, even the ones that need no research.', () => +S.b.some(b => b.k === 'lab')],
  ['first', 'Place your first exhibit', 'Exhibits: choose a dinosaur, then choose its spot. It takes a few months to build, but you can get on with other things meanwhile.', () => +!!ex().length],
  ['basics', 'Give guests restrooms and food', 'Guests: a Restroom and a Food Kiosk.', () => (S.b.some(b => DB(b).wc) + S.b.some(b => DB(b).food)) / 2, () => S.b.some(b => DB(b).wc) ? 'Build a Food Kiosk, in Guests' : S.b.some(b => DB(b).food) ? 'Build Restrooms, in Guests' : 'Give guests restrooms and food'],
  ['crew', 'Build a Ranger Station and a Maintenance Depot', 'Safety: a Ranger Station close to your exhibits, for when a fence fails. Utilities: a Maintenance Depot, to keep the fences and generators fixed.', () => (S.b.some(b => b.k === 'ranger') + S.b.some(b => b.k === 'works')) / 2, () => S.b.some(b => b.k === 'ranger') ? 'Build a Maintenance Depot, in Utilities' : S.b.some(b => b.k === 'works') ? 'Build a Ranger Station, in Safety' : 'Build a Ranger Station and a Maintenance Depot'],
  ['view', 'Give one exhibit a view', 'A paddock beside water draws 12% more people. Within three squares of a waterfall it draws 30% more. Moving one counts.', () => +ex().some(b => b.view && !b.gone)],
  ['two', 'Place a second kind of dinosaur', 'A park with one kind loses a quarter of its visitors.', () => part(new Set(ex().filter(b => !b.gone).map(b => b.k)).size, 2)],
  ['cover', 'Put every exhibit in range of a ranger station', 'Safety. A station on high ground reaches three squares further.', () => { const E = ex().filter(b => !b.gone); return E.length ? E.filter(b => covered(b, 1)).length / E.length : 0; }], /* counts what's placed, like the other early goals: a station going up beside paddocks going up is done */
  ['black', 'Run an operating profit', 'Office, Tickets: the chart shows where the money is. Then give them more to see.', () => Q.profit > 0 ? 1 : clamp(Q.income / Math.max(1, Q.costs), 0, .95)],
  ['up', 'Rebuild something in place', 'Build a Maintenance Depot, have it draw up plans for a better version of something you own (Utilities, Plans), then tap the building and choose Upgrade.', () => +S.b.some(b => b.lv) || (Object.keys(S.known).some(k => PROJ[k] && !PROJ[k].land) ? .5 : S.plan ? .25 : 0), () => { const b = upNow(); return b ? `Tap your ${DB(b).name} on the map, then Upgrade` : S.plan ? `Wait for the depot's plans: ${PROJ[S.plan.k].name}` : 'Rebuild something in place'; }],
  ['study', 'Research a new kind', 'Exhibits, Research. Line up the next one too.', () => Object.keys(S.known).filter(k => SPECIES[k]).length > 4 ? 1 : S.res ? .2 + .7 * (1 - S.res.left / S.res.of) : 0],
  ['g500', 'Welcome 500 guests a day', 'More kinds, a fair price, and enough seats on the ferry.', () => part(Q.guests, 500)],
  ['three', 'Have three kinds on show', 'Each new kind is worth more than a second paddock of an old one.', () => part(kindsOpen(), 3)],
  ['net', 'Make money across a whole year', 'After every cost, loan and investor.', () => S.hist.length >= 12 && S.hist.slice(-12).reduce((a, h) => a + h[1], 0) > 0 ? 1 : part(S.hist.slice(-12).filter(h => h[1] > 0).length, 13)],
  ['meat', 'Open a predator', 'They draw crowds. Leave three clear squares between a meat-eater and any plant-eater.', () => +openEx().some(b => DB(b).meat)],
  ['calm', 'Keep every plant-eater calm beside a predator', 'No plant-eater within three squares of a meat-eater. Nervous animals test the fence.', () => { const H = openEx().filter(b => !DB(b).meat); return openEx().some(b => DB(b).meat) && H.length ? H.filter(b => !b.nerv).length / H.length : 0; }],
  ['g2000', 'Welcome 2,000 guests a day', 'A bigger dock, and something worth the crossing.', () => part(Q.guests, 2000)],
  ['views', 'Give three exhibits a view', 'The best spots are few. Put your biggest draws on them.', () => part(openEx().filter(b => b.view).length, 3)],
  ['mil', 'Make $1 million in a month', 'After every cost.', () => part(Q.net, M)],
  ['g5000', 'Welcome 5,000 guests a day', 'A harbor, and the animals people cross an ocean for.', () => part(Q.guests, 5000)],
  ['top3', 'Make the world\'s top 50 destinations', 'Office, Rankings. Every January, against Paris, Rome and the Pyramids. Judged on animals, safety, guests, variety and fame.', () => typeof bestPlace !== 'function' || !S.rank ? 0 : bestPlace() <= 50 ? 1 : .5],
  ['kind', 'Keep every animal content for a year', 'Wellbeing above 60 in every paddock, twelve months running. Crowding, a predator next door, cheap feed and a missing vet all pull it down.', () => ex().filter(b => !b.gone).length >= 5 ? part(S.kindRun || 0, 12) : 0],
  ['peace', 'A year without a feud', 'Nobody on the staff or the board refusing to speak to anybody, twelve months running. When two people fall out, settle it before it spreads.', () => drama() > 0 ? part(S.peaceRun || 0, 12) : 0],
  ['trex', 'Open Tyrannosaurus rex', 'Research the Velociraptor, then the rex. Give it the best spot you have.', () => S.b.some(b => b.k === 'trex' && S.m >= b.ready) ? 1 : S.known.trex ? .7 : S.res && S.res.k === 'trex' ? .5 : S.known.raptor ? .3 : 0],
  ['free', 'Own the park outright', 'No loans and no investors.', () => !S.loans.length && !S.equity && Q.net > 0 ? 1 : .5 * !S.loans.length + .4 * !S.equity],
  ['mega', 'Open a megaproject', 'Guests, Projects. Years to build, and no land needed.', () => !S.mega ? 0 : Object.keys(S.mega).some(k => S.mega[k].open) ? 1 : .5],
  ['g10k', 'Welcome 10,000 guests a day', 'Everything, working at once.', () => part(Q.guests, 10000)],
  ['top10', 'Make the world\'s top ten destinations', 'Office, Rankings. It takes about 87 points out of 100. Twenty each for animals, safety, guests, variety and fame.', () => typeof bestPlace !== 'function' || !S.rank ? 0 : bestPlace() <= 10 ? 1 : part(100 - bestPlace(), 90) * .9],
  ['best', 'Be named the greatest place on Earth', 'Office, Rankings. Better than Paris. That means almost full marks on everything.', () => typeof bestPlace !== 'function' || !S.rank ? 0 : bestPlace() === 1 ? 1 : bestPlace() <= 10 ? .5 : .2],
  ['thrice', 'The greatest place on Earth, three years running', 'Stay ahead of Paris for three Januaries in a row.', () => typeof topRun !== 'function' ? 0 : part(topRun(), 3)]
];
// which tab at the bottom each early goal is built from: that button pulses until the goal is done
const RUNG_TAB = { power: 'utilities', lab: 'utilities', first: 'exhibits', basics: 'guests', crew: () => S.b.some(b => b.k === 'ranger') ? 'utilities' : 'safety', up: () => upNow() || S.plan ? null : 'utilities', cover: 'safety', study: 'exhibits' };
// As the goals run out, the people and the animals matter more: 0 while eight or more goals are left, full strength with two left. Ties and care read it for how often and how much.
const drama = () => { const left = LADDER.filter(g => rungs()[g[0]] == null).length; return clamp((8 - left) / 6, 0, 1); };
const rungs = () => S.rung || (S.rung = {}), rungNow = () => { const i = LADDER.findIndex(g => rungs()[g[0]] == null); return i < 0 ? null : { i, of: LADDER.length, k: LADDER[i][0], what: LADDER[i][4] ? LADDER[i][4]() : LADDER[i][1], how: LADDER[i][2], p: clamp(LADDER[i][3](), 0, 1) }; };
function ladder() { const now = rungNow(); LADDER.forEach(g => { if (rungs()[g[0]] == null && g[3]() >= 1) { rungs()[g[0]] = S.m; if (now && g[0] === now.k) { rep(1); S.log.unshift({ m: S.m, from: 'press', text: `Done: ${g[1].charAt(0).toLowerCase() + g[1].slice(1)}.`, bad: 0 }); S.log.length = Math.min(S.log.length, 40); HOOK.rung(g); /* into the log only: an old "Done" left in the strip at the bottom reads like the next thing to do */ } } }); }
function goals() { if (S.runAt !== S.m) { S.runAt = S.m; const E = openEx(); S.kindRun = E.length >= 5 && E.every(b => well(b) > 60) ? (S.kindRun || 0) + 1 : 0; S.peaceRun = drama() > 0 && !(typeof tieLive === 'function' && !S.noTies && tieLive().some(x => x.t.st === 'feud' && x.a !== 'rival' && x.b !== 'rival')) ? (S.peaceRun || 0) + 1 : 0; } /* both count only once they apply: five open paddocks, and the late game */ ladder(); GOALS.forEach(g => { if (!S.best[g[0]] && g[2]()) S.best[g[0]] = S.m; }); }
const goalNow = () => GOALS.find(g => !S.best[g[0]]);
const landLeft = () => { let free = 0, all = 0; for (let x = 0; x < N; x++) for (let y = 0; y < N; y++) if (isLand(x, y) && !noBuild(x, y)) { all++; if (!at(x, y) && !entrance(x, y)) free++; } return [free, all]; };
