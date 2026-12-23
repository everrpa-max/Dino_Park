// ============================================================
// THE PERSONAL PARTS. Everything here is meant to be changed.
// Keep the quote marks and commas; change the words between them.
// ============================================================
const YOURS = {
  parkName: '',        // blank = the player chooses when the game starts
  islandName: 'the island',
  to: 'Connor',        // who the game is for: he is the park's founder
  from: '-Uncle Econ',  // who it is from

  // The first thing he reads. One string per paragraph. Blank = a short plain briefing.
  letter: ['Connor, when I was about your age I had a sleepover with my best friend. We stayed up all night with notepads, calculators, and a 15 minute timer inventing and then playing a game where you had to open and expand a dinosaur park. I lost the rulebook we made soon after and still think of it as one of the most fun things I\'ve ever done. I\'ve tried to recapture that here with some new computer magic and sprinkles of your life and my life since. I hope you enjoy it, and Merry Christmas.'],

  // The people who advise him. Names only; the jobs stay the same.
  advisers: { money: 'Uncle Econ', rangers: 'Chief Ranger Dad', vet: 'Chief Vet Sis', works: 'Chief Engineer Guy Shady', press: 'PR Officer Mom' },

  short: { money: 'Uncle Econ', rangers: 'Dad', vet: 'Sis', press: 'Mom' }, // what they call each other in meetings

  // The owner of the other park. He never gets the founder's name right: he works through this list.
  rival: { name: 'Sterling Skimp', park: 'Skimp Kingdom', wrongNames: ['Conrad', 'Colin', 'Corwin', 'Cornelius', 'Calvin', 'Condor', 'Connie', 'Carson', 'Corndog', 'Kenneth', 'Cannon', 'Curtis'] },

  successor: 'Raptor Food',   // takes over if the chief engineer leaves

  // Extra newspaper headlines, shown now and then.
  headlines: [],

  // Strange things for late in the game. Example of the format:
  // { year: 2004, from: 'press', title: 'A title', text: 'What has happened.',
  //   choices: [ { label: 'Do this', cash: -500000, rep: 5, result: 'What came of it.' },
  //              { label: 'Do that', cash: 250000, rep: -5, result: 'What came of it.' } ] },
  events: []
};
