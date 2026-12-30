/* Rules of the game. No screen access and no randomness, so tests and bots can run them as they are.
   Time is whole milliseconds and everything happens on a pulse, so time away gives exactly what time played gives. */
'use strict';
const VERSION = 9, BUILD = '0.107.0';     // 3: a save whose sap is counted in the larger unit (S.big). 4: one that knows challenges (S.trial, S.beside, S.tries). 5: one that knows their later rounds. 6: one that knows those with several parts struck. 7: one with the larger unit as it is since 0.52.0, in either of its games; 3 to 6 held BIG_WAS. 8: one that has landed on Tessaly (S.land, S.site), in either of its games. 9: one whose site is past its second year, or whose footholds or attuned kinds are. All others are still written as 2, so that older builds read them
// The tempo (owner, 2026-12-29: today's is the one the game keeps): the first pulse, and the shortest
const PULSE_MS = 2500, PULSE_MIN = 50;
const AWAY_MAX = 48 * 3600000;          // time away counts for up to 48 hours when it is used at once (owner, 2026-12-24; seven days until 0.39.0)
const BANK_MAX = 48 * 3600000, BANK_WAS = 72 * 3600000, PACES = [1, 2, 5, 10, 20, 50];     // stored time: at most 48 hours, BANK_WAS until 0.39.0 (who had more keeps it until it is used), and the speeds that use it: see paceOpen
const RING_GROW = 1.14;                 // each ring this life makes every growth this much stronger
const RET_AT = 10;                      // returns, the last part of Act I's core, open with this many tended K-7s
const NEED_BASE = 60;                   // rings needed to return: 60, then more and more after each return: +1, +1, +2, +2, +3, +3 ... (owner, 2026-12-23)
const needAt = n => NEED_BASE + Math.floor((n + 1) * (n + 1) / 4);   // after n returns; the Eddy starts the count over
const ECHO_K7 = 2;                      // each tended K-7 brings this many times the echoes of the rings
const SLOW_MS = 600000;                 // real time: in orbit, a pulse ring that takes longer than this brings up the hint to return
const HULL = 80;                        // meteor wounds to mend before the ward-lock lifts; after them the same work is called pruning, cut by cut (texts only)

// Each growth makes the one before it; the first makes sap. Ids never change: saves use them.
// roots: a growth with this number opens for good once that many root points are placed in one life. Its mem id says in the save that it is open.
const GROWTHS = [
  {id:'rootlet', name:'Rootlets', makes:'sap',      base:10,   g:1.6, rate:2,     txt:'Fine roots that draw sap up from the old wood.'},
  {id:'runner',  name:'Runners',  makes:'Rootlets', base:100,  g:2.0, rate:0.04,  txt:'Long roots that creep along the deck and put out Rootlets.'},
  {id:'taproot', name:'Taproots', makes:'Runners',  base:500,  g:2.5, rate:0.02,  txt:'Thick roots that send Runners into the next gallery.'},
  {id:'bough',   name:'Boughs',   makes:'Taproots', base:3e6,  g:3.0, rate:0.012, txt:'Living beams. Each one drops Taproots of its own.', mem:'tier1', roots:11, quick:1.2},
  {id:'burl',    name:'Burls',    makes:'Boughs',   base:1e10, g:3.5, rate:0.008, txt:'Knots of stored growth that burst into Boughs.', mem:'tier2', roots:21, quick:1.2},
  {id:'crown',   name:'Crowns',   makes:'Burls',    base:1e19, g:4.0, rate:0.006, txt:'Whole crowns of leaf, heavy with Burls.', mem:'tier3', roots:40, quick:1.2},
  // eddy: only for whom the Eddy has touched (owner, 2026-12-23)
  {id:'whorl', name:'Whorls', makes:'Crowns', base:1e25, g:4.5, rate:0.005, txt:'Rings of bough that turn like the Eddy and set Crowns.', mem:'tier4', roots:55, eddy:true},
];
// Sap past what a number holds (owner's pick, 2026-12-24). From orbit on, for good, every amount of sap in a game (life.sap, life.made, best, sapAll, hist, trip, trips) is counted
// in units of SAP_BIG, and every price and goal in sap is divided by it: that is S.big. So sap can reach 1.3e600 where a number ends at 1.8e308 (1.5e500 until 0.51.0; owner's pick, 2026-12-25). Much further it can't go this way, because the unit is a plain number too. The unit is a power of two,
// so counting in it never rounds, and the game plays to the last digit as it would without. Sap and a plain number are never compared without sapU, and sap is shown by fmtSap, never by fmt.
const SAP_BIG = Math.pow(2, 997), BIG_WAS = Math.pow(2, 665);       // about 1.34e300; the unit until 0.51.0 was about 1.53e200
const sapU = S => S.big ? SAP_BIG : 1;
const realSap = (S, x) => x * sapU(S);  // plain sap; infinite past 1.8e308, so only for goals well below that
const logSap = (S, x) => S.big && x > 1 ? Math.log10(x) + Math.log10(SAP_BIG) : Math.log10(1 + realSap(S, x));   // for the bars
function bigSap(S){   // from here on this game counts in the larger unit
  if (S.big) return; S.big = true;
  for (const [o, k] of [[S, 'best'], [S, 'sapAll'], [S.life, 'sap'], [S.life, 'made'], [S.trip, 'best'], ...S.hist.map(h => [h, 'sap']), ...S.trips.filter(x => x.s).map(x => [x.s, 'best'])]) o[k] /= SAP_BIG;
}
// A save from 0.37.0 to 0.51.0 counts in BIG_WAS: the same amounts, read in the unit of now. Both are powers of two, so no digit changes. It leaves the save it is given as it is
function widen(o){
  const to = (x, k) => x && typeof x === 'object' && typeof x[k] === 'number' ? {...x, [k]:x[k] * (BIG_WAS / SAP_BIG)} : x, all = (a, f) => Array.isArray(a) ? a.map(f) : a;
  return {...to(to(o, 'best'), 'sapAll'), life:to(to(o.life, 'sap'), 'made'), trip:to(o.trip, 'best'), hist:all(o.hist, h => to(h, 'sap')), trips:all(o.trips, x => x && typeof x === 'object' ? {...x, s:to(x.s, 'best')} : x)};
}
const GI = {}; GROWTHS.forEach((x, i) => GI[x.id] = i);

// Sections of Selene. at: sap made in one life that opens it. pulses: so many pulses in one life open it as well, for whoever plants little and leaves.
// quick: every section and every remembered growth makes pulses this many times as fast, for good.
// The Galleries let every growth buy itself; each later section opens a switch for the one before it: see the Open functions below.
// And each adds one upgrade to every menu before it, so every step brings more than the last (owner, 2026-12-22): the Bark 1, the Heartwood 2,
// the gardens 3, returns 4, the Ember Crown 5. On an upgrade, sec is the section that brings it, ret:true means returns do.
const SECTIONS = [
  {id:'vaults',    name:'Seedling Vaults',    sub:'Root deck \u00b7 seedling stock',         at:0},
  {id:'galleries', name:'Taproot Galleries',  sub:'Power \u00b7 the sap flow',               at:5e3,  quick:1.25, pulses:110},
  {id:'bark',      name:'The Shattered Bark', sub:'Hull \u00b7 the meteor wounds',           at:1e13, quick:1.3},
  {id:'heartwood', name:'The Heartwood',      sub:'Mind \u00b7 navigation and WARDEN',       at:1e28, quick:1.35, hull:true},
  {id:'gardens',   name:'The Canopy Gardens', sub:'Life \u00b7 food, water and light',                at:1e45, quick:1.4},
  {id:'ember',     name:'The Ember Crown',    sub:'Fire \u00b7 the Hearth Tree',          at:1e75},   // makes no pulse shorter: its fire makes each one count more often
  // Act II (owner's pick, 2026-12-23): five sections along the current, found after the kindling, each with one more upgrade in place of one for every menu, and since 0.63.0 one grafted memory.
  // was: what it took before 0.29.0. From Turnover on it takes more since, or a game that never uses the Eddy would be the fastest (measured for the pick).
  // They make no pulse shorter either: at 0.1 s it has been as short as it gets since the Crown.
  {id:'current', name:'The Long Current',     sub:'Act II \u00b7 Selene gathers speed',        at:1e108, act:2},
  {id:'dark',    name:'The Long Dark',        sub:'Act II \u00b7 no star is near',             at:1e116, act:2},
  {id:'turn',    name:'Turnover',             sub:'Act II \u00b7 she turns and starts to brake', at:1e140, was:1e130, act:2},
  {id:'boughs',  name:'The Contested Boughs', sub:'Act II \u00b7 boarders in the outer wood',  at:1e160, was:1e145, act:2},
  {id:'tessaly', name:'Tessaly',              sub:'Act II \u00b7 the end of the current',      at:1e185, was:1e158, act:2},
];
const ACT1 = 5;   // the last section of Act I

// What a level of an upgrade gives. end: what the last level gives, always a clean number (owner, 2026-12-23); the levels before it climb there
// in equal ratios from from (1 if none is named), or in equal steps from there with add. per: each level multiplies by this much, for those without a last level to
// show and for Sap flow, which ends clean by itself. A new upgrade with a last level gets an end. Each value is worked out once and kept.
const UPS = {}, ups = list => list.forEach(x => { UPS[x.id] = x; x.val = []; });
// mid: [level, what it gives], where a last level once was (0.26.0): the levels up to it are worth what they always were, and those after it climb on to end from there.
// esc: every level adds more than the one before it, 1, 2, 3 ... parts of the way to end. Such an upgrade makes everything stronger: see allV (owner, 2026-12-23).
// far, more: so many levels past the last one, up to that value, for whoever has left the page alone once (LONE). They climb on in equal ratios.
// top: as many levels again, up to that value, once both pairs with the page are won (0.41.0).
const lvlOf = (x, l) => x.more && l > x.max ? (l === x.max + x.more ? x.far : l > x.max + x.more ? l >= x.max + 2 * x.more ? x.top : x.far * Math.pow(x.top / x.far, (l - x.max - x.more) / x.more) : x.end * Math.pow(x.far / x.end, (l - x.max) / x.more)) : x.esc ? 1 + (x.end - 1) * l * (l + 1) / (x.max * (x.max + 1)) : x.mid && l > x.mid[0] ? (l >= x.max ? x.end : x.mid[1] * Math.pow(x.end / x.mid[1], (l - x.mid[0]) / (x.max - x.mid[0]))) : x.mid ? stretch({...x, max:x.mid[0], end:x.mid[1]}, l) : stretch(x, l);
const stretch = (x, l) => x.per ? Math.pow(x.per, l) : l >= x.max ? x.end : x.add ? (x.from ?? 1) + (x.end - (x.from ?? 1)) * l / x.max : (x.from || 1) * Math.pow(x.end / (x.from || 1), l / x.max);
// part: what the one extra level of a study is worth by t, its page's gift: one or two thirds of the reward won, then one pair and two on top of the whole (3 is far)
const lvl = (id, l, t) => { const x = UPS[id], v = x.val; if (t > 0 && t !== 3 && l > x.max) return x.part[t < 3 ? t - 1 : t - 2]; return v[l] === undefined ? v[l] = lvlOf(x, l) : v[l]; };

// Grafted memory: bought with echoes, kept until the Eddy, and from KEEP_MEM times on for good. kin: opens with the kindling. Those with open are never for sale: Roots open the growths, the Heartwood opens WARDEN.
const MEMORY = [
  {id:'sap',   name:'Sweeter sap',       base:3,   g:2.1, max:60, end:4e20, more:3, far:4e21, top:4e22, eff:l => `All sap \u00d7${fx(lvl('sap', l))}`,            txt:'Every growth draws richer sap.'},
  {id:'pulse', name:'Quicker Heartwood', base:4,   g:2.6,  max:20, end:2, eff:l => `Pulses \u00d7${fx(lvl('pulse', l))} as fast`,     txt:'The Heartwood beats faster.', req:['sap', 1]},
  {id:'ring',  name:'Softer grain',      base:8,   g:2.8,  max:18, end:4, mid:[12, 5], from:8, eff:l => `Base step between sap rings \u00d7${fx(lvl('ring', l))}${l ? ', \u00d78 without it' : ''}`, txt:'Sap rings close sooner.', req:['pulse', 1]},
  {id:'gain',  name:'Louder echoes',     base:10,  g:2.6,  max:30, end:2000, mid:[20, 500], more:3, far:3000, top:4500, eff:l => `Echoes \u00d7${fx(lvl('gain', l))}`,            txt:'More of each seedling seeps back.', req:['sap', 2]},
  {id:'store', name:'Pod reserve',       base:6,   g:4,    max:6, end:3e7, from:10,  eff:l => `Start each life with ${fx(startSap(l))} sap`,      txt:'The next pod is left with something to drink, and seedlings raised on it stand up sooner.', req:['sap', 1]},
  {id:'tier1', max:1, open:'roots'}, {id:'tier2', max:1, open:'roots'}, {id:'tier3', max:1, open:'roots'}, {id:'tier4', max:1, open:'roots'}, {id:'warden', max:1, open:'heartwood'},   // in saves since the first builds
  {id:'study',  name:'Shared thought',    base:300, g:2.6, max:30, end:2000, mid:[20, 1000], more:3, far:2500, top:3100, eff:l => `Study points \u00d7${fx(lvl('study', l))}`, txt:'WARDEN and the line think side by side.', req:['sap', 1], sec:3},
  {id:'warm',  name:'Warm hands',        base:1e10, g:3, max:12, end:9, more:3, far:16, top:28, eff:l => `The fire grows \u00d7${fx(lvl('warm', l))} as fast`, txt:'Each new seedling remembers how to hold a coal.', req:['sap', 1], sec:5},
  {id:'keep',  name:'Fire-keeping',      base:1e10, g:5, max:12, end:3, esc:true, eff:l => `Everything \u00d7${fx(lvl('keep', l))}`, txt:'Each new seedling knows by the sound of the fire what all of Selene needs.', req:['sap', 1], kin:true},
  // One with each section of Act II (owner's pick "Five new memories", 2026-12-26). The prices are set so that the last of them are full about when she reaches orbit: the time to orbit hardly moves (project/measured.md)
  {id:'mdead', name:'Clean cuts', base:1e10, g:3.5, max:12, end:3, eff:l => `Deadwood \u00d7${fx(lvl('mdead', l))}`, txt:'Each new seedling cuts along the grain, and less deadwood is lost.', req:['sap', 1], sec:6},
  {id:'mgrow', name:'Close planting', base:1e11, g:3.5, max:12, end:3, eff:l => `Growths made by growths \u00d7${fx(lvl('mgrow', l))}`, txt:'Each new seedling plants close for warmth, and growths put out more growths.', req:['sap', 1], sec:7},
  {id:'mtend', name:'Banked beds', base:1e12, g:3.5, max:12, end:3, eff:l => `K-7s grow \u00d7${fx(lvl('mtend', l))} as fast`, txt:'Each new seedling banks the beds against the lean, and K-7s grow sooner.', req:['sap', 1], sec:8},
  {id:'mfire', name:'Guarded coals', base:1e13, g:3.5, max:12, end:3, eff:l => `The fire grows \u00d7${fx(lvl('mfire', l))} as fast`, txt:'Each new seedling works with the fire at its back and never lets it sink.', req:['sap', 1], sec:9},
  {id:'msap',  name:'Level decks', base:1e14, g:3.5, max:12, end:3, eff:l => `All sap \u00d7${fx(lvl('msap', l))}`, txt:'Each new seedling remembers level decks, and how sap runs on even wood.', req:['sap', 1], sec:10},
  // The memory after orbit (owner's pick "A new memory after orbit", 2026-12-25): orbit, only in the normal game and from orbit on (farOpen). Without a real end, like New bark: max only keeps the numbers finite
  // 1e20 for the first level until 0.76.0, as for The remainder: one level or none after three days in orbit, four since. The step stays ten times: at three, all 23 turnings won brought sap to its ceiling within three days
  {id:'lasting', name:'All hands', base:1e17, g:10, per:1.1, max:280, last:true, orbit:true, eff:l => `Everything \u00d7${fx(lvl('lasting', l))}`, txt:'Every seedling that has lain down against Selene lends a hand to all of her.', req:['sap', 1]},
];
const MB = {}; MEMORY.forEach(m => MB[m.id] = m);
const LATE_MEM = MEMORY.filter(m => m.sec > 5 || m.orbit).map(m => m.id);   // came after 0.49.0: they are in a save only from their first level on, so a game without them is written as before

// Roots (the ids and names in the code still say graft): one point for each ring this life; a return clears them.
// Most levels multiply; with add, each adds the same amount; with esc, each adds more than the last. late: the switch fills it after the others (rootKey).
const GRAFTS = [
  {id:'sapwood', name:'Sapwood root',   max:50, end:120, late:true, what:'All sap',            txt:'Opens the old channels wider.'},
  {id:'deep',    name:'Deep root',      max:50, end:5, late:true, what:'Growths made by growths', txt:'Every growth puts out more of the one before it.'},
  {id:'beat',    name:'Heartbeat root', max:10, end:2, add:true, what:'Pulse speed',        txt:'Ties the galleries to the Heartwood\u2019s beat.'},
  {id:'echo',    name:'Echo root',      max:10, end:2, add:true, what:'Echoes on return',   txt:'The wood listens harder.', ret:true},
  {id:'mend',    name:'Mender\u2019s root', max:20, end:7, what:'Deadwood', txt:'Loosens more dead wood at every cut.', sec:2},
  {id:'listen',  name:'Listening root', max:20, end:10, what:'Study points',       txt:'Lets WARDEN hear more of the ship.', sec:3},
  {id:'tend',    name:'Cradle root',    max:20, end:2, what:'Speed at which K-7s grow', txt:'Carries warm sap under the garden beds.', sec:4},
  {id:'coal',    name:'Ember root',     max:20, end:3, what:'Growth of the fire', txt:'Brings the Hearth Tree resin from the deepest channels.', sec:5},
  {id:'draught', name:'Draught root',   max:20, end:3, esc:true, what:'Everything', txt:'Draws air up through the hollow channels, and all of Selene breathes with the fire.', sec:6},
  // The root after orbit (owner's pick "A new root without a last level", 2026-12-25): orbit, only in the normal game and from orbit on (farOpen). Without a real end, like New bark: max only keeps the numbers finite,
  // and with it all roots together hold ORDER_MAX points
  {id:'below',   name:'Plumb root',     max:780, per:1.01, last:true, orbit:true, what:'Everything', txt:'Goes straight down past every channel and has yet to touch bottom.'},
];
const ORDER_MAX = 1000;   // the longest list of root points a save holds, placed or planned (500 before 0.51.0)
const GB = {}; GRAFTS.forEach(x => GB[x.id] = x);

// The Shattered Bark: deadwood buys these. They are kept until the Eddy, and from KEEP_BARK times on for good.
const WOUND_P = 30;   // pulses to mend one wound
const BARK = [
  {id:'resin',  name:'Resin seams',     base:6,  g:1.75, max:60, end:1e7, mid:[40, 7e5], more:3, far:1.5e7, top:2.2e7, eff:l => `All sap \u00d7${fx(lvl('resin', l))}`,       txt:'Sealed bark loses less sap to the dark.'},
  {id:'knife',  name:'Bark-knife kit',  base:8,  g:1.9, max:30, end:1000, mid:[20, 200], more:3, far:1600, top:2500, eff:l => `Deadwood \u00d7${fx(lvl('knife', l))}`,      txt:'Cleaner cuts, more wood worth keeping.'},
  {id:'hands',  name:'Practised hands', base:15, g:2.6, max:8, end:10, from:WOUND_P,  eff:l => `Work at the Bark takes ${woundPulses(l)} pulses`, txt:'Every wound and every cut goes quicker.'},
  {id:'sinew',  name:'Taut sinews',     base:10, g:2.1, max:15, end:2, eff:l => `Pulses \u00d7${fx(lvl('sinew', l))} as fast`, txt:'Living cord strung through the mended wood carries the beat sooner.'},
  {id:'marrow', name:'Marrow lining',   base:2e4, g:2.8, max:25, end:20, mid:[15, 6], more:3, far:28, top:40, eff:l => `Echoes \u00d7${fx(lvl('marrow', l))}`,       txt:'Mended wood carries echoes better.', ret:true},
  {id:'ledger', name:'Sounding boards', base:60, g:2.4, max:25, end:5, mid:[15, 2], more:3, far:7, top:10, eff:l => `Study points \u00d7${fx(lvl('ledger', l))}`, txt:'Thin sound wood, hung where WARDEN can hear the hull work.', sec:3},
  {id:'cradle', name:'Cradle beams',    base:1000, g:2.6, max:20, end:3, mid:[15, 2], more:3, far:4, top:5, eff:l => `K-7s grow \u00d7${fx(lvl('cradle', l))} as fast`, txt:'Old beams, planed smooth, to hold the garden beds.', sec:4},
  {id:'kiln',   name:'Kiln',            base:1e8, g:3, max:12, end:4, more:3, far:6, top:9, eff:l => `The fire grows \u00d7${fx(lvl('kiln', l))} as fast`, txt:'Dries deadwood until it burns slow and clean.', sec:5},
  {id:'ash',    name:'Ash glaze',       base:2e13, g:3, max:12, end:3, esc:true, eff:l => `Everything \u00d7${fx(lvl('ash', l))}`, txt:'Ash and resin, rubbed into the bark, so that the fire\u2019s heat stays in all of Selene.', sec:7},
];
// Without a real end (max only keeps the numbers finite; no game gets near it): they come once everything above is full, so that deadwood always has a use (owner, 2026-12-23).
BARK.push(
  {id:'newbark', name:'New bark', base:2e13, g:2.5, per:2, max:300, last:true, eff:l => `All sap \u00d7${fx(lvl('newbark', l))}`,          txt:'Deadwood laid in layers over the mended wounds, until Selene grows into it.', sec:5},
  {id:'log',     name:'Nurse logs', base:2e13, g:2.5, per:1.1, max:300, last:true, eff:l => `K-7s grow \u00d7${fx(lvl('log', l))} as fast`, txt:'Old wood laid along the garden beds. Seedlings grow best on what came before them.', sec:5},
);
const BB = {}; BARK.forEach(x => BB[x.id] = x);

// WARDEN's studies: every STUDY_P pulses give points, and they go to the study the player chose. Levels are kept until the Eddy, and from KEEP_MIND times on for good.
// Prices follow what a level is worth: hours each study saves the test players on the way to the Canopy Gardens, against the sap study (before 0.8.0).
const STUDY_P = 30;
const STUDIES = [
  {id:'flow',  name:'Sap flow',       base:2000, g:2.6, per:10, max:15, end:1e12, mid:[10, 1e10], more:1, part:[1.4e12, 1.8e12, 4e12, 6e12], far:2.5e12, eff:(l, t) => `All sap \u00d7${fx(lvl('flow', l, t))}`,                 txt:'Where the sap goes, and where it is lost.'},
  {id:'form',  name:'Growth forms',   base:1400, g:2.6, max:15, end:30, mid:[10, 15], more:1, part:[32, 33, 38, 41], far:35, eff:(l, t) => `Growths made by growths \u00d7${fx(lvl('form', l, t))}`, txt:'Why a Bough knows how to make a Taproot.'},
  {id:'recall', name:'Root recall',   base:1100, g:2.6, max:15, end:200, mid:[10, 60], more:1, part:[215, 230, 280, 310], far:250, eff:(l, t) => `Echoes \u00d7${fx(lvl('recall', l, t))}`,                 txt:'How the wood keeps what a seedling knew.', ret:true},
  {id:'tempo', name:'The slow beat',  base:1200, g:2.6, max:10, end:2, eff:(l, t) => `Pulses \u00d7${fx(lvl('tempo', l))} as fast`,           txt:'What the Heartwood waits for between two beats.'},
  {id:'grain', name:'Deadwood grain', base:500,  g:2.6, max:15, end:500, mid:[10, 110], more:1, part:[560, 630, 830, 1000], far:700, eff:(l, t) => `Deadwood \u00d7${fx(lvl('grain', l, t))}`,               txt:'Which wood still holds after the shower.'},
  {id:'nurse', name:'Seedling care',  base:1200, g:2.6, max:15, end:3, mid:[10, 2], more:1, part:[3.3, 3.6, 4.5, 5], far:4, eff:(l, t) => `K-7s grow \u00d7${fx(lvl('nurse', l, t))} as fast`,           txt:'What a seedling needs that nobody wrote down.', sec:4},
  {id:'hearth', name:'Hearthfire',   base:200000, g:2.4, max:10, end:7, more:1, part:[7.6, 8.3, 10, 11.5], far:9, eff:(l, t) => `The fire grows \u00d7${fx(lvl('hearth', l, t))} as fast`,     txt:'How a tree can carry a fire and stay whole.', sec:5},
  {id:'steady', name:'Steady burning',  base:3e9, g:2.2, max:10, end:3, esc:true, eff:(l, t) => `Everything \u00d7${fx(lvl('steady', l))}`, txt:'How an even fire keeps the whole of Selene at work.', sec:8},
  // At home from orbit on, without a last level (owner's pick "Higher ceiling and new study together", 2026-12-25), as All hands and the Plumb root: for the points that had nowhere to go once every study was full
  {id:'sum',   name:'The remainder',   base:1e15, g:10, per:1.1, max:280, last:true, orbit:true, eff:l => `Everything \u00d7${fx(lvl('sum', l))}`, txt:'What is left of her once all eight findings are taken away.'},
];
const SB = {}; STUDIES.forEach(x => SB[x.id] = x);
[MEMORY, GRAFTS, BARK, STUDIES].forEach(ups);   // no id is in two of these lists

// Things left alone (owner's pick, 2026-12-24): once she has reached orbit, going back through the Eddy to orbit with one page never used brings one lasting reward, once.
// S.lone holds the ids of those done, S.lock the page under ward-lock: nothing is spent there, by hand or by itself, so its goal can't be lost by mistake.
// The reward fits the page: more levels (more, far), and every level of a root counts DUG times. More points, echoes or kept levels gained nothing: those pages fill within minutes (measured).
const LONE = [
  {id:'roots',  name:'Dry channels', log:'dry', page:'Roots', what:'Leave the Roots alone. Place no root point from year 240 to orbit.', txt:'The old channels lie cut and dry, as they were found the first time. The rings close anyway, and WARDEN counts them without comment.', gift:'For good: a root that is laid draws deeper. Every level of a root counts a tenth more.'},
  {id:'bark',   name:'Bare bark', log:'pile', page:'Bark', what:'Leave the deadwood alone. Make nothing from it on the way to orbit. Wounds may be mended and old bark pruned.', txt:'Tally stacks what it cuts beside the trunk and walks past it. Thimble asks what the pile is for. Tally says it is for later.', gift:'For good: the trunk makes room. 3 more levels for the makings that strengthen sap, deadwood, echoes, study points, K-7s and the fire.'},
  {id:'mind',   name:'Nothing asked', log:'unasked', page:'WARDEN', what:'Leave WARDEN alone. Spend no study point on the way to orbit.', txt:'WARDEN has its findings ready, footnotes included. Nobody asks. It mentions this at every pulse, then at every other.', gift:'For good: WARDEN has had time to think. One more level for the studies of sap, growths, echoes, deadwood, K-7s and the fire.'},
  {id:'grafts', name:'Empty hands', log:'looking', page:'Grafts', what:'Leave the echoes alone. Graft none into memory on the way to orbit. K-7s may still lie down and return.', txt:'Each K-7 sprouts with hands that wait at the seam in the deck. The echoes gather in the wood, and the work gets done by looking.', gift:'For good: the wood has learned to hold more. 3 more levels for Sweeter sap, Louder echoes, Shared thought and Warm hands.'},
  // K-7s still grow, and those that wait count for returns, the fire and k7All as ever: without any at all Tessaly stayed out of reach for 100 h (owner's pick, 2026-12-24)
  {id:'gardens', name:'Empty posts', log:'room', page:'Gardens', what:'Leave the posts alone. Send no K-7 to any of the five posts on the way to orbit. K-7s may still grow in the beds and stand up. They wait.', txt:'Each one shakes the soil off and asks what needs doing. Tally says: wait. They sit down along the beds, and the fire is warmer for every one of them.', gift:'For good: the beds make room. 6 more K-7s, 105 at most in place of 99. That is 21 for each of the five posts.'},
];
const LI = {}; LONE.forEach(x => LI[x.id] = x);
BARK.forEach(x => x.lone = 'bark'); STUDIES.forEach(x => x.lone = 'mind'); MEMORY.forEach(x => x.lone = 'grafts');
// Challenges (owner's picks "A. The whole ladder" and "Replace them now", 2026-12-24), in place of the goals above: a fresh game beside the normal one, with one page held to a share of
// what it can do, until orbit. S.trial is the challenge this very game is ('' in the normal one), S.beside the other game, at rest, as it is saved ([] when there is none), and S.tries what has been
// won: n times, set the most core memories one try has set, ms the quickest, eddy the times through the Eddy in all tries, pay and last what the last one paid and how long it took.
// A page's reward comes in thirds, one for each of its three rounds. Whoever won it whole as a thing left alone keeps it whole.
const ALL5 = LONE.map(x => x.id);
const TRIALS = [
  {id:'roots1', page:'roots', round:1, share:.5, name:'Half the roots', cut:'half the root points', rule:'Only every second ring closed gives a root point, so there are half as many to place; later growths still open by the rings closed.', txt:'Here the shower came through the root deck. Every other channel is fused shut, black and smooth as glass. The rings close as always, and every second one finds no channel to open.', gift:'For good: the core has learned what one root can carry. Every level of a root counts a thirtieth more.', note:'Stray turning: only every second ring gives a root point. The switch places those that come.'},
  {id:'bark1', page:'bark', round:1, share:.5, name:'Half the bark', cut:'the Bark at half', rule:'Everything made from deadwood stops at half its levels.', txt:'Here the shower split the trunk. Every bowl in it is cracked halfway down and holds what lies below the crack. Her K-7s fill each one that far, and stack the rest of the deadwood beside the trunk.', gift:'For good: the core has learned how much half a bowl can do. 1 more level for the makings that strengthen sap, deadwood, echoes, study points, K-7s and the fire.', note:'Stray turning: everything made from deadwood stops at half its levels. The switch stops there by itself.'},
  {id:'mind1', page:'mind', round:1, share:.5, name:'Half of each study', cut:'studies at half', rule:'Each of WARDEN\u2019s studies stops at half its levels.', txt:'Here the shower went through the mind core. Her WARDEN begins each finding in full voice and loses the thread halfway. \u201cThe remainder was here,\u201d it says. \u201cIt has been looked for.\u201d', gift:'For good: WARDEN has taken up the findings where they broke off. One more level for the studies of sap, growths, echoes, deadwood, K-7s and the fire.', note:'Stray turning: every study stops at half its levels. Moving on by itself stops there too.'},
  {id:'grafts1', page:'grafts', round:1, share:.5, name:'Half of each memory', cut:'memories at half', rule:'Each grafted memory stops at half its levels.', txt:'Here the shower scorched the wood that remembers. It keeps half of what each K-7 lays down in it. The next one sprouts knowing how the work begins, and watches the others for how it ends.', gift:'For good: the core has learned to keep what it hears only once. 1 more level for Sweeter sap, Louder echoes, Shared thought and Warm hands.', note:'Stray turning: every grafted memory stops at half its levels. The switch stops there by itself.'},
  {id:'gardens1', page:'gardens', round:1, share:.5, name:'Half the hands', cut:'49 K-7s at work', rule:'At most 49 of the 99 K-7s work at posts; the others wait along the beds, and they still count for returns and the fire.', txt:'Here the shower came down through the canopy, and forty-nine places at the posts are left. The other K-7s stand up, shake the soil off, ask what needs doing, and are shown a warm spot along the beds.', gift:'For good: the core has learned where two more will fit. 2 more K-7s.', note:'Stray turning: at most 49 K-7s work at posts. Sharing out stops there by itself.'},
  // rounds two and three (0.39.0), each opened by the one before it on the same page. The third leaves nothing of its part. A tenth of WARDEN and Grafts stayed until 0.80.0, because without them two stretches had taken 82 and 90 h; 4.3 and 5.1 h now (owner's pick, 2026-12-28)
  // also: another part held back as well, and how much of it is left (0.90.0, owner's pick "Listening roots, even third row"): the last three had fallen to 4.9, 4.2 and 4.1 h. The turning still belongs to its own page: ask shareOf for what a part may use, struck only for what brings a reward
  {id:'roots2', page:'roots', round:2, share:.25, name:'Quarter of the roots', cut:'a quarter of the points', rule:'Only every fourth ring closed gives a root point, so there are a quarter as many to place; later growths still open by the rings closed.', txt:'Here the shower ran the length of the root deck and packed the channels with grit and splintered wood. Every fourth one is clear. The rings close as always, and most of them find a channel too full to take a root.', gift:'For good: the core has learned how far a single root will reach. Every level of a root counts a thirtieth more.', note:'Stray turning: only every fourth ring gives a root point. The switch places those that come.'},
  {id:'bark2', page:'bark', round:2, share:.25, name:'Quarter of the bark', cut:'makings at a quarter', rule:'Everything made from deadwood stops at a quarter of its levels.', txt:'Here the shower raked the trunk from end to end and planed it down. What is left of each bowl is a shallow dish. Her K-7s fill each one to its rim and learn to carry it level.', gift:'For good: the core has learned to lose nothing on the way to the bowl. 1 more level for the makings that strengthen sap, deadwood, echoes, study points, K-7s and the fire.', note:'Stray turning: everything made from deadwood stops at a quarter of its levels. The switch stops there by itself.'},
  {id:'mind2', page:'mind', round:2, share:.25, name:'Quarter of each study', cut:'studies at a quarter', rule:'Each of WARDEN\u2019s studies stops at a quarter of its levels: 3 of 15, or 2 of 10.', txt:'Here the shower took most of the mind core\u2019s shelves. Her WARDEN has room for the opening of each study and keeps it in very small writing. \u201cFurther findings exist,\u201d it says. \u201cThere is nowhere to put them.\u201d', gift:'For good: WARDEN has learned to say a finding in fewer words. The last level of the studies of sap, growths, echoes, deadwood, K-7s and the fire is worth more.', note:'Stray turning: every study stops at a quarter of its levels, 3 of 15 or 2 of 10. Moving on by itself stops there too.'},
  {id:'grafts2', page:'grafts', round:2, share:.25, name:'Quarter of each memory', cut:'memories at a quarter', rule:'Each grafted memory stops at a quarter of its levels.', txt:'Here the shower opened the wood that remembers to the dark, and the cold has sat in it ever since. It keeps a quarter of what each K-7 lays down, the part nearest the Heartwood. The next one sprouts with the first move of every task in its hands and no second.', gift:'For good: the core has learned to read work that was left lying. 1 more level for Sweeter sap, Louder echoes, Shared thought and Warm hands.', note:'Stray turning: every grafted memory stops at a quarter of its levels. The switch stops there by itself.'},
  {id:'gardens2', page:'gardens', round:2, share:.25, name:'Quarter of the hands', cut:'24 K-7s at posts', rule:'At most 24 of the 99 K-7s work at posts; the others wait along the beds, and they still count for returns and the fire.', txt:'Here the shower cut the sap lines under the gardens. What still runs feeds twenty-four places at the posts. The other K-7s sprout, look for the end of the queue, and find that it goes all the way round the beds.', gift:'For good: the core has learned what waiting hands do with a bed. 2 more K-7s.', note:'Stray turning: at most 24 K-7s work at posts. Sharing out stops there by itself.'},
  {id:'roots3', page:'roots', round:3, share:0, name:'No roots', cut:'no root points', rule:'No ring closed gives a root point, so there are none to place; later growths still open by the rings closed.', txt:'Here the shower tore the channels out of the root deck, every one. The galleries run on, smooth-floored and dark, and her WARDEN keeps the chart of them all the same. The rings close as always and have no channel to open.', gift:'For good: the core has learned what the rings were holding up all along. Every level of a root counts a thirtieth more, a tenth in all.', note:'Stray turning: no ring gives a root point, so the switch has nothing to place. Later growths still open by the rings closed.'},
  {id:'bark3', page:'bark', round:3, share:0, also:{roots:.75}, name:'Bare trunk', cut:'no makings, roots at 75%', rule:'Nothing can be made from deadwood; wounds are still mended and old bark still cut. Every four rings closed give three root points; later growths still open by the rings closed.', txt:'Here the shower stripped the trunk to the pale wood, bowls and all, and drove the splinters down into the root deck, where they choke one channel in four. Nothing made from deadwood has anywhere to sit. Her K-7s mend the wounds and cut the old bark as always, and the deadwood goes wherever there is floor. The rings close as always, and one in four finds its channel shut.', gift:'For good: the core has learned what her wood does when nothing is done for it. 1 more level for the makings that strengthen sap, deadwood, echoes, study points, K-7s and the fire, 3 in all.', note:'Stray turning: nothing can be made from deadwood, so the switch makes nothing. Wounds are still mended and old bark still cut.'},
  {id:'mind3', page:'mind', round:3, share:0, also:{grafts:.5}, name:'No studies', cut:'no studies, memory half', rule:'None of WARDEN\u2019s studies takes a level. From the Ember Crown on, all study points go to its kindling codes; before that they wait. Each grafted memory stops at half its levels.', txt:'Here the shower left the mind core its questions and took every answer, and on the way through it scorched the wood that remembers, which keeps half of what each K-7 lays down. Her WARDEN opens each study, reads the heading aloud and says, \u201cThat is all I have.\u201d Its study points wait, and go to its codes once the Ember Crown is open.', gift:'For good: WARDEN has learned what its findings stand on. The last level of the studies of sap, growths, echoes, deadwood, K-7s and the fire is worth more again.', note:'Stray turning: no study takes a level, so moving on by itself has nothing to move to. From the Ember Crown on all study points go to the kindling codes; before that they wait.'},
  {id:'grafts3', page:'grafts', round:3, share:0, also:{mind:.5}, name:'No memory', cut:'no memory, studies half', rule:'No grafted memory takes a level. Returns still work and still bring echoes, which find nothing to be spent on. Each of WARDEN\u2019s studies stops at half its levels.', txt:'Here the shower burned the wood that remembers through to the far side, and no seam of it lives. The burn ran on into the mind core and stopped halfway through each study. Her K-7s return to the wood all the same, and their echoes gather there with nothing to take them in. Each one sprouts dry, knows what it can see from the pod, and asks her WARDEN, which has half an answer.', gift:'For good: the core has learned where a memory goes when the wood has no room for it. 1 more level for Sweeter sap, Louder echoes, Shared thought and Warm hands, 3 in all.', note:'Stray turning: no grafted memory takes a level, so the switch for echoes spends none. Returns still work and still bring echoes.'},
  {id:'gardens3', page:'gardens', round:3, share:0, name:'No hands', cut:'no K-7 at a post', rule:'No K-7 works at a post; all wait along the beds, and they still count for returns and the fire.', txt:'Here the shower took the posts themselves. The beds are whole, the K-7s sprout as always, and there is nowhere to send a single one. At each pulse they walk to where the posts stood, look, and walk back.', gift:'For good: the core has learned what a K-7 is worth before it lifts a hand. 2 more K-7s, 6 in all, so the Gardens hold 105.', note:'Stray turning: no K-7 works at a post, so sharing out sends none. All wait along the beds and still count for returns and the fire.'},
  // several parts struck at once (0.41.0, owner's pick "A. Five pairs at a third"; a quarter or a fifth since 0.77.0, owner's pick "3B. Ladder rises, all eight"; from a quarter down to a twentieth, and 45, 43 and 40% of all five, since 0.98.0, owner's pick "Root beds and a rising end"): each part is in two of the pairs. Without a page of their own: ask struck, or pages
  {id:'graftsgardens', pages:['grafts', 'gardens'], share:1 / 4, name:'Two bursts', cut:'Grafts, Gardens: quarter', rule:'Each grafted memory stops at a quarter of its levels. At most a quarter of the K-7s she can hold work at posts; the others wait along the beds, and they still count for returns and the fire.', txt:'Here the shower came in two bursts. The first went through the gardens and left one place in four at the posts. The second went through the wood that remembers, which now keeps one part in four of what each K-7 lays down. So few of them work, and each of those sprouts knowing that much of its task.', gift:'For good: the core has learned how several part memories make one pair of sure hands. Sweeter sap, Louder echoes, Shared thought and Warm hands take more levels, and the Gardens hold 3 more K-7s.'},
  {id:'mindgardens', pages:['mind', 'gardens'], share:1 / 6, name:'Few answers', cut:'WARDEN, Gardens: a sixth', rule:'Each of WARDEN\u2019s studies stops at a sixth of its levels. At most a sixth of the K-7s she can hold work at posts; the others wait along the beds, and they still count for returns and the fire.', txt:'Here the shower broke up small and stayed inside her as dust. It lies thick on the gardens, where one place in six at the posts is clear. It has got into the mind core as well, and her WARDEN finds a sixth of each study under it. The K-7s along the beds have a great many questions, and it has few answers.', gift:'For good: the core has learned what can be found out by trying. The last level of the studies of sap, growths, echoes, deadwood, K-7s and the fire is worth more, and the Gardens hold 3 more K-7s.'},
  {id:'rootsgrafts', pages:['roots', 'grafts'], share:1 / 10, name:'Rung like a bell', cut:'Roots, Grafts: a tenth', rule:'Only every tenth ring closed gives a root point, and later growths still open by the rings closed. Each grafted memory stops at a tenth of its levels, and one with fewer than ten takes none.', txt:'Here the worst of the shower was the blow itself. It rang her like a bell, and things shook loose below: nine channels in ten closed up, and the wood that remembers let go of most of what it held. Every tenth ring gives a root to lay, and her K-7s sprout knowing a tenth of how to lay it.', gift:'For good: the core has learned that a root can hold a memory as well as sap. Every level of a root counts a twentieth more, and Sweeter sap, Louder echoes, Shared thought and Warm hands take more levels.'},
  {id:'rootsbark', pages:['roots', 'bark'], share:1 / 20, name:'Sparse wood', cut:'Roots, Bark: a twentieth', rule:'Only every twentieth ring closed gives a root point, and later growths still open by the rings closed. Everything made from deadwood stops at a twentieth of its levels, and what has fewer than twenty takes none.', txt:'Here the shower knocked her far off her line, and she has flown with a steep lean ever since. Sap gathers on the low side. Nineteen channels in twenty lie too high to feed a root, and every bowl on the trunk holds what a bowl so tilted will hold: a twentieth, a wet rim.', gift:'For good: the core has learned which way sap wants to go. Every level of a root counts a twentieth more, and the makings that strengthen sap, deadwood, echoes, study points, K-7s and the fire take more levels.'},
  {id:'barkmind', pages:['bark', 'mind'], share:1 / 10, name:'Thin findings', cut:'Bark, WARDEN: a tenth', rule:'Everything made from deadwood stops at a tenth of its levels, and so does each of WARDEN\u2019s studies. What has fewer than ten takes none.', txt:'Here the shower opened her resin lines, and the resin ran a long way before it set. Each bowl on the trunk is nine tenths full of it, hard as stone. It reached the mind core too, and her WARDEN can see the rest of every study through it. \u201cLegible,\u201d it says. \u201cOut of reach.\u201d', gift:'For good: WARDEN has learned how its findings end, from a WARDEN that had years to look at them. The makings that strengthen sap, deadwood, echoes, study points, K-7s and the fire take more levels, and the last level of the studies of sap, growths, echoes, deadwood, K-7s and the fire is worth more.'},
  {id:'all1', pages:ALL5, round:1, share:.45, name:'Struck all over', cut:'all five parts at 45%', rule:'The shower struck all five parts, and 45% of each is left: of the root points, of the levels of everything made from deadwood, of each study and of each grafted memory, and of the K-7s at posts. The other K-7s wait along the beds, and they still count for returns and the fire.', txt:'Here the shower was fine as sand and went through the whole of her. No part was spared and no part was ruined. In every turning before this one the whole parts carried the struck ones. Here nothing is whole.', gift:'For good: the core has learned to bring her in with no whole part to lean on. Everything is 5% stronger, and the core memories set there come home.'},
  {id:'all2', pages:ALL5, round:2, share:.43, name:'Struck deeper', cut:'all five parts at 43%', rule:'The shower struck all five parts, and 43% of each is left: of the root points, of the levels of everything made from deadwood, of each study and of each grafted memory, and of the K-7s at posts. The other K-7s wait along the beds, and they still count for returns and the fire.', txt:'Here the shower came back. The second pass found what the first had left standing, in every part of her. Her WARDEN has stopped listing what is damaged and keeps a shorter list of what works.', gift:'For good: the core has learned how her parts hold one another up. Everything is 5% stronger, and the core memories set there come home.'},
  {id:'all3', pages:ALL5, round:3, share:.4, name:'Struck hardest', cut:'all five parts at 40%', rule:'The shower struck all five parts, and 40% of each is left: of the root points, of the levels of everything made from deadwood, of each study and of each grafted memory, and of the K-7s at posts. The other K-7s wait along the beds, and they still count for returns and the fire.', txt:'Here the shower took more than half of everything she has. Her WARDEN has done the sum and gives it unasked: two fifths of a ship, and the whole distance still to go. It has found no Selene struck harder than this one that still flies.', gift:'For good: the core has learned that so little of her will carry all of them. Everything is 5% stronger, and the core memories set there come home.'},
], TI = {}; LONE.forEach(x => { x.rounds = []; x.pairs = []; }); TRIALS.forEach(x => { TI[x.id] = x; if (x.page) LI[x.page].rounds.push(x.id); });
TRIALS.forEach(x => { if (!x.page && !x.round) x.pages.forEach(p => LI[p].pairs.push(x.id)); });
// needs: what has to be won before one opens. A round the one before it, a pair the last rounds of both parts, the first with all five every pair
TRIALS.forEach((x, i) => { x.needs = x.round > 1 ? [x.page ? LI[x.page].rounds[x.round - 2] : TRIALS[i - 1].id] : x.page ? [] : x.round ? TRIALS.filter(y => !y.page && !y.round).map(y => y.id) : x.pages.map(p => LI[p].rounds[2]); });
// The eleven groups of challenges: the three rounds of a part, five times; each pair; and the three with all five parts. One finished makes every pulse count more (groupsWon)
const GROUPS = LONE.map(x => x.rounds).concat(TRIALS.filter(x => !x.page && !x.round).map(x => [x.id]), [TRIALS.filter(x => !x.page && x.round).map(x => x.id)]);
const SEVERAL = {roots:'Stray turning: the rings closed give {share} of the root points, and the switch places those that come.', bark:'Stray turning: everything made from deadwood stops at {share} of its levels, and the switch stops there by itself.', mind:'Stray turning: every study stops at {share} of its levels, and moving on by itself stops there too.', grafts:'Stray turning: every grafted memory stops at {share} of its levels, and the switch stops there by itself.', gardens:'Stray turning: at most {share} of the K-7s she can hold work at posts, and sharing out stops there by itself.'};   // what a page says in a turning with several parts struck
const struck = (x, page) => x.page ? x.page === page : x.pages.includes(page);
const partOf = (n, share) => Math.floor(n * share + 1e-9);   // a share of n whole things: so that a number that falls just short of a whole one still counts as it
// These are asked many times a pulse, so the usual game, with nothing won and no challenge, comes first and is quick
const thirds = (S, page) => { if (S.lone.length > 0 && S.lone.includes(page)) return 3; const r = LI[page].rounds, t = S.tries; return t[r[0]] === undefined ? 0 : t[r[1]] === undefined ? 1 : t[r[2]] === undefined ? 2 : 3; };   // of the page's reward: the rounds won, one after another
// The pairs bring half of both page rewards once more (0.41.0). gift: 0 to 3 for the thirds, 4 and 5 with one pair and two. In a challenge about that page alone thirds is 0, so the pairs rest there too
const gift = (S, page) => { const t = thirds(S, page); if (t < 3) return t; const p = LI[page].pairs, w = S.tries; return 3 + (w[p[0]] !== undefined) + (w[p[1]] !== undefined); };
const shareOf = (S, page) => { if (S.trial === '') return 1; const x = TI[S.trial]; return struck(x, page) ? x.share : x.also && x.also[page] || 1; };   // what this game may use of the page
const MORE_LV = [0, 1, 2, 3, 5, 6];   // levels past the last one, by gift. A study has one, worth more each time
const fullLv = (S, x) => x.more ? x.max + (x.more === 1 ? +(thirds(S, x.lone) > 0) : MORE_LV[gift(S, x.lone)]) : x.max;
const topLv = (S, x) => S.trial === '' || !x.lone || x.open ? (x.more ? fullLv(S, x) : x.max) : partOf(fullLv(S, x), shareOf(S, x.lone));      // the last level in this game
const DUG = [1, 1 + .1 / 3, 1 + .2 / 3, 1.1, 1.15, 1.2], PRACTISED = 5;      // PRACTISED: grounds of the Watch won once, in any time through the Eddy, are fought this many times as fast
const MARKS = 5, TRIPS = 20;         // what is timed in each time through: the Crown, the kindling, Tessaly, the hive, orbit; and how many past ones are kept

// The Canopy Gardens: seedlings are tended one after another, each taking more pulses than the last. Each works at one post until the player has all of them laid out anew.
const TEND_P = 4000, TEND_G = 1.12, TEND_MAX = 99, TEND_MORE = 6;   // TEND_MORE: so many more once the posts were left alone (LONE); ask crewMax
const TEND_BY = [0, 2, 4, TEND_MORE, 9, 12];   // by gift
const crewMax = S => S.lone.length === 0 && S.tries.gardens1 === undefined ? TEND_MAX : TEND_MAX + TEND_BY[gift(S, 'gardens')];
const crewWork = S => S.trial === '' ? crewMax(S) : partOf(crewMax(S), shareOf(S, 'gardens'));   // so many may stand at posts
const POSTS = [
  {id:'sapline', name:'The sap lines',    per:2.5, late:true, tends:true,  what:'All sap',                 txt:'They keep the channels of the Seedling Vaults clear. Clear channels carry more to the garden beds, and the next K-7 grows sooner.'},
  {id:'beds',    name:'The root beds',    per:1.15, late:true, tends:true, what:'Growths made by growths', txt:'They train every growth in the Taproot Galleries along the deck. The trained roots reach the garden beds too, and the next K-7 grows sooner.'},
  {id:'hush',    name:'The listening roots', per:1.3, tends:true, what:'Echoes',                txt:'They sit still and help the wood remember. It remembers how a seedling grows as well, and the next K-7 grows sooner.', ret:true},
  {id:'breach',  name:'The breaches',     per:2.2,  what:'Deadwood',                txt:'They work the Shattered Bark with hook and resin.'},
  {id:'desk',    name:'WARDEN\u2019s desk', per:1.3, what:'Study points',           txt:'They carry WARDEN what it asks for, and a few things it didn\u2019t.'},
];
const PB = {}; POSTS.forEach(x => PB[x.id] = x);
const AHEAD = 5;   // a post holds at most this many K-7s more than the emptiest one, so that sending all to one place gains little over sharing (owner's pick, 2026-12-23)
const BEHIND = 4;  // shared out by themselves, the posts that bring sap (late) stay this many K-7s behind the others: K-7s, study points and deadwood hold her up, and sap does not (owner's pick, 2026-12-27)

// The Ember Crown: the Hearth Tree's fire grows on every pulse, by itself. Each step makes every pulse count once more, up to 11 times after ten.
// Its upgrade in the gardens has no post of its own: every tended K-7 warms the fire, wherever it works, so placing them by hand gains little.
const FIRE_MAX = 10, FIRE_P = 700000, FIRE_G = 1.8, FIRE_K7 = 1.05;
// The kindling, the end of Act I (owner's pick, 2026-12-23): WARDEN releases its codes for study points that no study can take any more, and with them the lit tree
// kindles by itself. From then on the fire burns on without a last step: each step costs FIRE_G times the one before, as the ten did, and gives all sap BLAZE times.
// The kindling and the first four sections of Act II bring one upgrade each that makes everything stronger (allV); the one of the Contested Boughs has no post again:
// every tended K-7 does it, wherever it works (TWICE, K7_ALL at the last one).
const CODES_P = 8e10, BLAZE = 10, BLAZE_MAX = 200, TWICE = 9, K7_ALL = 3;   // BLAZE_MAX only keeps the numbers finite; no game gets near it
// The Eddy (owner's picks, 2026-12-23), from the Long Dark on; it took the place of wintering, and the code keeps that name because saves do. It throws
// Selene back to an earlier year, 240 the first time: every page the core does not keep yet is earned again (KEEP_...). The memory core is shielded: the core memories, the Ship log, the switches she has learned and what
// the core keeps for each time it held (KEEP_...). It is a return with points of its own: each time sets core memories, 1 for the first kindled step, 2 more for the second, and so on (winterGain).
// They are placed in CORE (S.core, for good): one place for each section she has ever reached, and one for everything. The next level of a place costs one core memory more than the last,
// so spreading them beats putting all into one place (measured). Since 0.34.0 she can go back from Tessaly too, as often as the player likes (owner's pick, 2026-12-24): from the first time
// she has reached it, only steps past S.buds set core memories. Paid in full, sap reached 1e300 in 5 minutes of short trips. S.pts: those not placed yet. S.buds: the highest step taken at a time that set them, what older builds read as their number.
const WINTER = 7, WIN_FROM = 9, WIN_MORE = 3;   // the hint shows from this many kindled steps on, and so many past the highest step taken (owner's pick, 2026-12-23)
const CORE_MAX = 99;   // only keeps the numbers finite
const CORE = [
  {id:'sap',   name:'The Seedling Vaults',  sec:0, per:10,   what:'All sap', txt:'The first seam in the deck, and how the sap rose in it.'},
  {id:'grow',  name:'The Taproot Galleries', sec:1, per:1.15, late:true, what:'Growths made by growths', txt:'Old channels, and how each growth learned to make the one before it.'},
  {id:'dead',  name:'The Shattered Bark',   sec:2, per:2,    what:'Deadwood', txt:'Eighty wounds, and what was worth keeping from each of them.'},
  {id:'study', name:'The Heartwood',        sec:3, per:1.5, late:true, what:'Study points', txt:'Where WARDEN\u2019s thinking is thickest. Its footnotes are in here too.'},
  {id:'tend',  name:'The Canopy Gardens',   sec:4, per:1.15, what:'Speed at which K-7s grow', txt:'Green light over the beds, and seedlings who stand up sooner.'},
  {id:'fire',  name:'The Ember Crown',      sec:5, per:1.5,  what:'Growth of the fire', txt:'One coal that was breathed on, and breathed back.'},
  {id:'pulse', name:'The Long Current',     sec:6, per:1.15, what:'Pulse speed', txt:'The lean in the decks, and the Heartwood beating to it.'},
  {id:'echo',  name:'The Long Dark',        sec:7, per:2,    what:'Echoes', txt:'No star near, and every echo carrying further in the quiet.'},
  {id:'root',  name:'Turnover',             sec:8, add:2, late:true, what:'Root points in every life', txt:'She turned end over end, and found room for two more roots.'},
  {id:'nerve', name:'The Contested Boughs', sec:9, add:1,    what:'Times each pulse counts', txt:'The stair held. The beat comes once more there, and the Thorns stand taller.', thorn:1.25},   // thorn: the Thorns' strikes, strength and mending, each level
  {id:'all',   name:'Everything',           sec:0, per:1.2,  what:'Everything', txt:'The core remembers her whole, and all of her answers.'},
];
const CORE_LATE = 4;   // placed by themselves or by the button, the places marked late stay this many levels behind the others: memories do more elsewhere first (owner's pick, 2026-12-28)
const CB = {}; CORE.forEach(x => CB[x.id] = x);
const GROWN = 235;   // so many core memories placed, and Selene has grown back to her full size (owner's pick, 2026-12-27; 110 before, which the first time through often brought at once): her arms and blades meet behind the Hearth Tree (only the picture and the Ship log ask)
CORE.forEach(x => { x.val = Array.from({length:CORE_MAX + 2}, (_, l) => x.add ? x.add * l : Math.pow(x.per, l)); });   // worked out once: pulses ask for them all the time
const coreAt = (id, l) => CB[id].val[l];
const TESSALY = 10;                                     // reaching it crosses the Eddy: from then on going back sets core memories for new steps alone
const TIMES = 3;                                         // so many times through the Eddy before Tessaly opens, or a night away would carry her past the story and the gifts of the second and third (owner's pick, 2026-12-23)
// What the core keeps, one page for each time through, in the order the pages first open (owner's pick "1. One page each time", 2026-12-30). A page that is kept stays open, with all that was made on it.
// The first four go by S.winters, everywhere: the later growths, Whorls too; the open Galleries; the closed hull and what was made at the Bark; WARDEN with its studies and codes
const KEEP_GROWTHS = 1, KEEP_ROOTS = 2, KEEP_BARK = 3, KEEP_MIND = 4;
// The others go by the times that count (passes) and work in the normal game alone, once she has been to Tessaly and the hive has been cut loose: the K-7s, grafted memory, the kindled fire with every section up to Turnover,
// the hive cut loose with every section, the site on Tessaly. With the last one core memories set and place themselves, and she has outgrown the Eddy (owner's pick "A. Seven gifts, then free", 2026-12-25)
const KEEP_CREW = 5, KEEP_MEM = 6, KEEP_FIRE = 7, KEEP_HIVE = 8, KEEP_SITE = 9, FREE = 60;
const codesKept = S => S.winters > 0;   // WARDEN's kindling codes stay from the first time on, ahead of its page: asked for again until the fourth, the second time back took 50 minutes in place of 8, and the pair Grafts and Gardens 6.6 h in place of 4.5 (measured)
const PASS_STEPS = 3, PASS_TRY = 6;   // at home one time counts for every so many steps of the furthest fire taken into the Eddy, and in a stray turning at most so many for each try, or short trips could be tapped together: 57 within one game (measured)

// The watch (owner's pick for Act II, 2026-12-23): from the Contested Boughs on a line of security seedlings, the Thorns, fights the boarders by itself, once every second.
// Ground after ground, WAVES fights each, ten boarders a fight; the last of each ground is a strong one. A ground that is won stays won. When the Thorns fall they rest, then begin
// the ground they stand on again. No return and no time away stops them or clears anything; the Eddy starts the fight over. With the last ground won the hive is cut loose, and the fighting is over.
const WATCH = 9, WAVES = 20, PACK = 10, STRONG = 3, STRONG_ATK = 1.5, REST = 30;
const GROUNDS = [
  {id:'stair',    name:'The Grove Stair'},
  {id:'outer',    name:'The Outer Boughs'},
  {id:'cut',      name:'The Cut'},
  {id:'seal',     name:'The Seal',          hive:true},
  {id:'passages', name:'The Warm Passages', hive:true},
  {id:'kernel',   name:'The Kernel',        hive:true},
];
const HIVE = GROUNDS.findIndex(x => x.hive);   // so many grounds lie in Selene
// The boarders of each fight: strength, strike a second, husks and experience for each one beaten
const FOES = Array.from({length:GROUNDS.length * WAVES}, (_, s) => { const big = (s + 1) % WAVES === 0;
  return {hp:200 * Math.pow(1.13, s) * (big ? STRONG : 1), atk:1.5 * Math.pow(1.13, s) * (big ? STRONG_ATK : 1), husk:10 * Math.pow(1.155, s) * (big ? STRONG : 1), xp:Math.pow(1.1, s)}; });
const THORN = {atk:10, hp:200, mend:1, lv:1.06, xp:20, xpG:1.3};   // what the Thorns begin with, what an own level multiplies all three by, and the experience the next one takes
// Husks buy these, strength for the Thorns alone, and they are kept until the Eddy (max only keeps the numbers finite). Until 0.29.0 four more helped Selene; what they gave is in CORE now (owner, 2026-12-23).
const HUSKS = [
  {id:'hook',    name:'Thorn hooks',  base:10,  g:1.2, per:1.12, max:300, eff:l => `Strike \u00d7${fx(lvl('hook', l))}`,    txt:'A longer hook lands harder on anything that boards her.'},
  {id:'plate',   name:'Bark plates',  base:10,  g:1.2, per:1.12, max:300, eff:l => `Strength \u00d7${fx(lvl('plate', l))}, strike \u00d7${fx(SPUR(l))}`, txt:'Thicker bark takes more claws before a Thorn goes down, and a Thorn that stands longer puts more weight behind its hook.'},
  {id:'salve',   name:'Resin salve',  base:10,  g:1.2, per:1.12, max:300, eff:l => `Mending \u00d7${fx(lvl('salve', l))}, strike \u00d7${fx(SPUR(l))}`,  txt:'Resin worked into a wound closes it while the Thorn fights on, and a Thorn with nothing to nurse strikes harder.'},
];
const OLD_HUSKS = [{id:'husk', max:10}, {id:'gland', max:10}, {id:'lantern', max:10}, {id:'nerve', max:5}];   // those four: their ids and levels stay in the save, and nothing in the rules reads them but oldCore
const HB = {}; HUSKS.forEach(x => HB[x.id] = x); ups(HUSKS);
// The chart of the system (owner's pick, 2026-12-25): from the edge of the Tessaly system on WARDEN scans it by itself, from the outside in, and she settles into orbit once the last is done. min: the minutes each takes, 45 in all. In the stray turnings there is none
const SCANS = [
  {min:3, name:'The outer dark',     txt:'Slow ice a long way out. Some of it will fall sunward, in time.'},
  {min:3, name:'The blue giant',     txt:'Cold and blue, lying on its side. Its moons are ice all through.'},
  {min:4, name:'The pale giant',     txt:'Pale green and colder still. Its clouds lie smooth, with hardly a band.'},
  {min:7, name:'The bent light',     txt:'The stars behind it stand out of place. Nothing is there. Entered as open.'},
  {min:4, name:'The ringed giant',   txt:'Pale gold, its rings bright enough to throw a shadow on the clouds below.'},
  {min:4, name:'The storm giant',    txt:'The largest of them, banded cream and rust. A storm turns in it, unhurried.'},
  {min:4, name:'The stone belt',     txt:'Broken stone, thinly spread. Every piece near her way is marked and watched.'},
  {min:4, name:'The red world',      txt:'Dry and rust-red under thin air. Dust, and the tracks the wind leaves.'},
  {min:3, name:'The scorched world', txt:'Small, bare, close in by the sun. Its day side has run like wax.'},
  {min:4, name:'The grey moon',      txt:'Tessaly\u2019s moon, cratered and bare. It raises slow tides in the water below.'},
  {min:5, name:'Tessaly',            txt:'Cloud over open water, rain somewhere under it, and a brown edge of land.'},
];
const SCAN_ODD = 4;     // the scan that finds the anomaly, the longest, as its story says
const SCAN_ALL = SCANS.reduce((a, x) => a + x.min * 60000, 0);
// The arrival in orbit, the end of Act II: by itself, once a life has made this much sap and the hive is cut loose
const ORBIT = 1e205;   // 1e173 before 0.29.0, 1e160 before 0.26.0

// What an upgrade gives: a whole number shows no empty decimals (500 K, never 500.0 K)
function fx(n){ return n >= 1000 ? fmt(n).replace(/\.0+(?=\u00a0|e|$)/, '') : (+n.toFixed(n < 10 ? 2 : 1)).toString(); }
let NOTATION = 'names';
const NAMES = ['', 'K', 'M', 'B', 'T', 'Qa', 'Qi', 'Sx', 'Sp', 'Oc', 'No', 'Dc'];
// An amount of sap of this game, also past what a number holds
function fmtSap(S, x){
  if (!S.big || x <= 1 || !isFinite(x)) return fmt(realSap(S, x));   // at the very end what one pulse would bring is past every number, and shows as \u221e
  const y = x * (SAP_BIG / 1e300), e = Math.floor(Math.log10(y) + 1e-12); return (Math.floor(y / Math.pow(10, e) * 100 + 1e-6) / 100).toFixed(2) + 'e' + (e + 300);
}
function fmt(n){
  if (!isFinite(n)) return '\u221e';
  if (n < 0) return '-' + fmt(-n);
  if (n < 1000) return n < 100 && n % 1 > 0.004 ? (Math.floor(n * 10 + 1e-9) / 10).toString() : Math.floor(n + 1e-9).toString();
  let e = Math.floor(Math.log10(n) + 1e-12), m;
  if (NOTATION === 'names' && e < 36) { const k = Math.floor(e / 3); m = n / Math.pow(1000, k); const d = m < 10 ? 2 : m < 100 ? 1 : 0, p = Math.pow(10, d); return (Math.floor(m * p + 1e-6) / p).toFixed(d) + '\u00a0' + NAMES[k]; }
  m = Math.floor(n / Math.pow(10, e) * 100 + 1e-6) / 100;
  return m.toFixed(2) + 'e' + e;
}

// Feats: goals met once, each making all sap stronger for good; neither a return nor the Eddy takes one back (owner's pick, 2026-12-24). S.feats holds the ids of those met.
// have reaches at: met. see: shown before that once what it speaks of is open; without it always. Every FEAT_TEN of them make ten times the sap, a clean number, so each gives \u00d71.1.
// A new feat goes to the end, so none that is met changes its worth.
const FEAT_TEN = 24;
const farOpen = S => S.big && S.trial === '';   // S.big: she has been in orbit
const bigAt = e => Math.pow(10, e - 200) / (SAP_BIG / 1e200);   // 1e200 and more sap in the larger unit
const beaten = S => Math.max(S.fight.kills, Math.max(S.fight.g, S.won) * WAVES * PACK);   // boarders: a ground won holds that many, also where the core keeps the hive cut loose and nobody fights
const metGrowth = (S, i) => i < 3 ? i === 0 || S.life.b[i - 1] > 0 || S.sec > 0 : isOpen(S, i);   // the growths the player has met
const FEATS = [
  {id:'runner', name:'A Runner sets out', goal:'Grow a Runner', have:S => S.life.b[1], at:1, see:S => metGrowth(S, 1), txt:'Once Selene has seen one Runner go, she remembers the way.'},
  {id:'root10', name:'Ten small roots', goal:'Grow 10 Rootlets in one life', have:S => S.life.b[0], at:10, see:S => metGrowth(S, 0), txt:'The old deck knows the hold of ten Rootlets now.'},
  {id:'ring5', name:'Five pale lines', goal:'Close 5 rings in one life', have:S => rings(S), at:5, txt:'Five rings closed by one seedling, and Selene keeps count of it.'},
  {id:'ring10', name:'Ten rings round', goal:'Close 10 rings in one life', have:S => rings(S), at:10, txt:'Ten rings closed, and the wood grows easier under a K-7\u2019s hands.'},
  {id:'root25', name:'Root in every seam', goal:'Grow 25 Rootlets in one life', have:S => S.life.b[0], at:25, see:S => metGrowth(S, 0), txt:'Rootlets have held in every seam of this deck, and it remembers them.'},
  {id:'sap6', name:'The first million', goal:'Make 1\u00a0M sap in one life', have:S => realSap(S, S.life.made), at:1e6, txt:'Selene has made a million sap in one life, and the old wood feels less dry.'},
  {id:'bough', name:'A Bough holds', goal:'Grow a Bough', have:S => S.life.b[3], at:1, see:S => metGrowth(S, 3), txt:'A K-7 knows the weight of a Bough now, and Selene knows she can carry one.'},
  {id:'ring20', name:'Twenty rings deep', goal:'Close 20 rings in one life', have:S => rings(S), at:20, txt:'Selene has read twenty rings from one seedling, and she knows its hand by now.'},
  {id:'sap9', name:'A billion strong', goal:'Make 1\u00a0B sap in one life', have:S => realSap(S, S.life.made), at:1e9, txt:'A billion sap has run through Selene, and her far decks have felt it.'},
  {id:'run25', name:'Runners everywhere', goal:'Grow 25 Runners in one life', have:S => S.life.b[1], at:25, see:S => metGrowth(S, 1), txt:'Runners have crossed every bulkhead here, and the wood knows their paths.'},
  {id:'ring25', name:'Twenty-five rings', goal:'Close 25 rings in one life', have:S => rings(S), at:25, txt:'Selene has felt twenty-five rings close, each one a little surer.'},
  {id:'root50', name:'Fifty drinking', goal:'Grow 50 Rootlets in one life', have:S => S.life.b[0], at:50, see:S => metGrowth(S, 0), txt:'Fifty Rootlets have drunk at once, and Selene remembers the taste.'},
  {id:'sap12', name:'Sap by the trillion', goal:'Make 1\u00a0T sap in one life', have:S => realSap(S, S.life.made), at:1e12, txt:'A trillion sap has passed the Heartwood, and its beat sounds fuller.'},
  {id:'burl', name:'An old knot opens', goal:'Grow a Burl', have:S => S.life.b[4], at:1, see:S => metGrowth(S, 4), txt:'A Burl holds growth Selene never used, and now a K-7 knows how to free it.'},
  {id:'wound10', name:'Ten mended', goal:'Mend 10 wounds', have:S => S.wounds, at:10, see:S => S.sec >= 2, txt:'Ten wounds are mended, and a K-7\u2019s hands know resin now.'},
  {id:'wound40', name:'Half the hull', goal:'Mend 40 wounds', have:S => S.wounds, at:40, see:S => S.sec >= 2, txt:'Half of Selene\u2019s wounds have closed under a K-7\u2019s hands.'},
  {id:'wound80', name:'Whole again', goal:'Mend 80 wounds', have:S => S.wounds, at:80, see:S => S.sec >= 2, txt:'All eighty wounds are closed, and Selene knows she can be whole.'},
  {id:'ring40', name:'Forty rings wide', goal:'Close 40 rings in one life', have:S => rings(S), at:40, txt:'Selene has counted forty rings in one life, and she counts them gladly.'},
  {id:'crown', name:'A crown of leaf', goal:'Grow a Crown', have:S => S.life.b[5], at:1, see:S => metGrowth(S, 5), txt:'A whole crown of leaf has grown, and Selene remembers being green.'},
  {id:'root100', name:'A hundred Rootlets', goal:'Grow 100 Rootlets in one life', have:S => S.life.b[0], at:100, see:S => metGrowth(S, 0), txt:'Selene has felt a hundred Rootlets drink at once, and she wants it again.'},
  {id:'flow', name:'A finding on sap', goal:'Finish the first level of Sap flow', have:S => S.study.flow, at:1, see:S => S.sec >= 3, txt:'WARDEN has learned how the sap flows, and it is glad to have been asked.'},
  {id:'crew10', name:'Ten stand up', goal:'Tend 10 K-7s', have:S => crewAll(S), at:10, see:S => S.sec >= 4, txt:'Ten seedlings have stood up from the beds, and each one asked for work.'},
  {id:'return', name:'Into the wood', goal:'Return to Selene', have:S => S.returns, at:1, see:S => retOpen(S), txt:'A seedling has lain down against Selene, and she keeps what it knew.'},
  {id:'fire', name:'Glow in the trunk', goal:'Reach the first step of the fire', have:S => S.fire, at:1, see:S => S.sec >= 5, txt:'The Hearth Tree has taken its first fire, and Selene feels the warmth.'},
  // 0.44.0 (owner's pick "24 more feats and two small repairs", 2026-12-25): from the fire to the hive ship. What an older game did before the Eddy and what is still known of it counts: the furthest step, the best sap, the most grounds
  {id:'ring100', name:'The hundredth ring', goal:'Close 100 rings in one life', have:S => rings(S), at:100, see:S => S.sec >= 5, txt:'The hundredth ring closes like the first, and Selene is glad of it all the same.'},
  {id:'crew30', name:'Thirty asking for work', goal:'Tend 30 K-7s', have:S => crewAll(S), at:30, see:S => S.sec >= 5, txt:'Thirty K-7s are up, and there is still more work than there are hands.'},
  {id:'fire5', name:'Halfway up the tree', goal:'Reach step 5 of the fire', have:S => S.buds ? FIRE_MAX : S.fire, at:5, see:S => S.sec >= 5, txt:'The fire is halfway up the Hearth Tree, and Selene\u2019s old wood leans towards it.'},
  {id:'sap100', name:'WARDEN counts noughts', goal:'Make 1e100 sap in one life', have:S => realSap(S, Math.max(S.life.made, S.best)), at:1e100, see:S => S.sec >= 5, txt:'WARDEN reports the sap with a hundred noughts and offers to read them out.'},
  {id:'root500', name:'A floor of Rootlets', goal:'Grow 500 Rootlets in one life', have:S => S.life.b[0], at:500, see:S => S.sec >= 5, txt:'Five hundred Rootlets drink together, and a K-7 standing still can hear it.'},
  {id:'ring120', name:'A ring for each year', goal:'Close 120 rings in one life', have:S => rings(S), at:120, see:S => S.sec >= 5, txt:'A hundred and twenty rings: one for each year Selene flew before the shower.'},
  {id:'fire10', name:'Gold against the dark', goal:'Reach step 10 of the fire', have:S => S.buds ? FIRE_MAX : S.fire, at:10, see:S => S.sec >= 5, txt:'Every branch of the Hearth Tree is lit, and the black wood has gone to gold.'},
  {id:'crew50', name:'Where one began', goal:'Tend 50 K-7s', have:S => crewAll(S), at:50, see:S => S.sec >= 5, txt:'Fifty K-7s stand where one seedling began, and each of them asks for work.'},
  {id:'blaze1', name:'No last step', goal:'Reach step 1 of the kindled fire', have:S => Math.max(S.blaze, S.buds), at:1, see:S => S.kindled, txt:'The fire has climbed one step past where it used to end, and it goes on.'},
  {id:'blaze4', name:'Warm underfoot', goal:'Reach step 4 of the kindled fire', have:S => Math.max(S.blaze, S.buds), at:4, see:S => S.kindled, txt:'Four steps of kindled fire, and the deck is warm under a K-7\u2019s feet.'},
  {id:'blaze6', name:'Six steps of light', goal:'Reach step 6 of the kindled fire', have:S => Math.max(S.blaze, S.buds), at:6, see:S => S.kindled, txt:'Six steps up, the kindled fire lights the stair once climbed to find one coal.'},
  {id:'crew75', name:'All entered as K-7', goal:'Tend 75 K-7s', have:S => crewAll(S), at:75, see:S => S.sec >= 5, txt:'Seventy-five K-7s tend Selene, and WARDEN still enters each of them as K-7.'},
  {id:'eddy1', name:'Year 240, again', goal:'Let the Eddy touch Selene once', have:S => S.winters, at:1, see:S => winterOpen(S), txt:'A turning has thrown Selene back to year 240, and the core has kept its place.'},
  {id:'whorl', name:'Round one stem', goal:'Grow a Whorl', have:S => S.life.b[6], at:1, see:S => metGrowth(S, 6), txt:'A ring of boughs turns round one stem, and Crowns bud along it as it goes.'},
  {id:'sap150', name:'The column runs on', goal:'Make 1e150 sap in one life', have:S => realSap(S, Math.max(S.life.made, S.best)), at:1e150, see:S => S.kindled, txt:'The sap has a hundred and fifty noughts, and WARDEN has stopped reading them out.'},
  {id:'blaze10', name:'Ten steps and no end', goal:'Reach step 10 of the kindled fire', have:S => Math.max(S.blaze, S.buds), at:10, see:S => S.kindled, txt:'The kindled fire is ten steps up, and there is still no last one in sight.'},
  {id:'eddy3', name:'Three times thrown back', goal:'Let the Eddy touch Selene 3 times', have:S => S.winters, at:3, see:S => S.winters > 0, txt:'Three times the Eddy has thrown Selene back, and three times she has come on.'},
  {id:'blaze15', name:'Fifteen and climbing', goal:'Reach step 15 of the kindled fire', have:S => Math.max(S.blaze, S.buds), at:15, see:S => S.kindled, txt:'Fifteen steps of kindled fire, and Selene carries them as if they weighed nothing.'},
  {id:'beat100', name:'A hundred boarders', goal:'Beat 100 boarders', have:S => beaten(S), at:100, see:S => watchOpen(S), txt:'A hundred boarders have met the Thorns, and the Thorns have not asked for help.'},
  {id:'sap200', name:'The figure stands', goal:'Make 1e200 sap in one life', have:S => realSap(S, Math.max(S.life.made, S.best)), at:1e200, see:S => S.kindled, txt:'Two hundred noughts stand behind the sap, and WARDEN lets the figure stand.'},
  {id:'root1000', name:'A thousand drinking', goal:'Grow 1,000 Rootlets in one life', have:S => S.life.b[0], at:1000, see:S => S.kindled, txt:'A thousand Rootlets, and the first one planted is somewhere under them all.'},
  {id:'ground1', name:'The top of the stair', goal:'Win the Grove Stair', have:S => Math.max(S.fight.g, S.won), at:1, see:S => watchOpen(S), txt:'The Grove Stair is won, and a Thorn stands at the top of it when nothing comes.'},
  {id:'ground3', name:'Her own wood again', goal:'Win all 3 grounds aboard Selene', have:S => Math.max(S.fight.g, S.won), at:3, see:S => S.fight.g > 0, txt:'Three grounds won, and there is no boarder left anywhere in Selene\u2019s wood.'},
  {id:'ground6', name:'It lets go', goal:'Cut the hive ship loose', have:S => Math.max(S.fight.g, S.won), at:6, see:S => S.fight.g >= HIVE, txt:'The ring is cut, and the hive lets go of Selene and grows small astern.'},
  // 0.45.0 (owner's pick "24 feats after orbit + New bark rule", 2026-12-25): far, met in the normal game alone and from orbit on (farOpen), so they change no turning and no way to orbit. unit: have and at count in SAP_BIG, as sap does there
  {id:'turn1', name:'Across and back', goal:'Win a stray turning', far:true, have:S => roundsWon(S), at:1, txt:'The core went across shut, made the whole voyage again, and came home wiser.'},
  {id:'blaze30', name:'Light down the stair', goal:'Reach step 30 of the kindled fire', far:true, have:S => Math.max(S.blaze, S.buds), at:30, txt:'Thirty steps up, the kindled fire throws a K-7\u2019s shadow the length of the deck.'},
  {id:'sap250', name:'Where to keep them', goal:'Make 1e250 sap in one life', far:true, have:S => S.best, at:bigAt(250), unit:true, txt:'Two hundred and fifty noughts, and WARDEN asks where they are to be kept.'},
  {id:'turn3', name:'Three times across', goal:'Win 3 stray turnings', far:true, have:S => roundsWon(S), at:3, txt:'Three turnings won, and WARDEN now checks the way home only once.'},
  {id:'blaze40', name:'Nobody sits close', goal:'Reach step 40 of the kindled fire', far:true, have:S => Math.max(S.blaze, S.buds), at:40, txt:'Forty steps of kindled fire, and the K-7s have stopped sitting close to it.'},
  {id:'turn5', name:'Harder to surprise', goal:'Win 5 stray turnings', far:true, have:S => roundsWon(S), at:5, txt:'Five turnings won, and the core comes home each time a little harder to surprise.'},
  {id:'sap300', name:'In a level voice', goal:'Make 1e300 sap in one life', far:true, have:S => S.best, at:bigAt(300), unit:true, txt:'Three hundred noughts behind the sap, and WARDEN reports them in a level voice.'},
  {id:'ring200', name:'Two hundred, by touch', goal:'Close 200 rings in one life', far:true, have:S => rings(S), at:200, txt:'Two hundred rings in one life, and a K-7 could close the next with eyes shut.'},
  {id:'root1500', name:'Nowhere left to step', goal:'Grow 1,500 Rootlets in one life', far:true, have:S => S.life.b[0], at:1500, txt:'Fifteen hundred Rootlets, and the deck has run out of places to step.'},
  {id:'blaze50', name:'Fifty and no landing', goal:'Reach step 50 of the kindled fire', far:true, have:S => Math.max(S.blaze, S.buds), at:50, txt:'Fifty steps of kindled fire, and nobody has yet found a landing to rest on.'},
  {id:'turn10', name:'Entered as routine', goal:'Win 10 stray turnings', far:true, have:S => roundsWon(S), at:10, txt:'Ten turnings won, and WARDEN enters the core\u2019s leaving as routine.'},
  {id:'group1', name:'Counted once more', goal:'Finish a group of stray turnings', far:true, have:S => groupsWon(S), at:1, txt:'One whole group of turnings is won, and what a pulse counts, Selene counts once more.'},
  {id:'sap350', name:'Noughts to spare', goal:'Make 1e350 sap in one life', far:true, have:S => S.best, at:bigAt(350), unit:true, txt:'Three hundred and fifty noughts, and WARDEN offers to round them if it helps.'},
  {id:'blaze60', name:'As warm as the first', goal:'Reach step 60 of the kindled fire', far:true, have:S => Math.max(S.blaze, S.buds), at:60, txt:'Sixty steps of kindled fire, and the top one is as warm as the first was.'},
  {id:'pass60', name:'Only if asked', goal:'Have 60 times through the Eddy count', far:true, have:S => outgrows(S) ? passes(S) : 0, at:FREE, txt:'Sixty times through have counted, and Selene goes back only when asked.'},
  {id:'turn15', name:'Struck fifteen ways', goal:'Win 15 stray turnings', far:true, have:S => roundsWon(S), at:15, txt:'Fifteen turnings won: the core has seen her struck fifteen ways and arrive each time.'},
  {id:'crew105', name:'Six more places', goal:'Tend 105 K-7s', far:true, have:S => crewAll(S), at:105, see:S => crewMax(S) >= 105, txt:'A hundred and five K-7s, and the six newest ask the same thing as the first.'},
  {id:'sap400', name:'WARDEN looks up no more', goal:'Make 1e400 sap in one life', far:true, have:S => S.best, at:bigAt(400), unit:true, txt:'Four hundred noughts behind the sap, and WARDEN no longer looks up when one is added.'},
  {id:'root2000', name:'Louder than the K-7s', goal:'Grow 2,000 Rootlets in one life', far:true, have:S => S.life.b[0], at:2000, txt:'Two thousand Rootlets, and Selene drinks so loudly that the K-7s raise their voices.'},
  {id:'blaze75', name:'Out of how many', goal:'Reach step 75 of the kindled fire', far:true, have:S => Math.max(S.blaze, S.buds), at:75, txt:'Seventy-five steps of kindled fire, and WARDEN declines to say out of how many.'},
  {id:'cut10m', name:'She grew meanwhile', goal:'Make 10\u00a0M cuts at the Bark', far:true, have:S => S.wounds, at:1e7, txt:'Ten million cuts of old bark, and Selene has grown some more during the count.'},
  {id:'turn20', name:'A place kept ready', goal:'Win 20 stray turnings', far:true, have:S => roundsWon(S), at:20, txt:'Twenty turnings won, and WARDEN has the core\u2019s place ready before it is home.'},
  {id:'sap450', name:'The figure is correct', goal:'Make 1e450 sap in one life', far:true, have:S => S.best, at:bigAt(450), unit:true, txt:'Four hundred and fifty noughts, and WARDEN says only that the figure is correct.'},
  {id:'turn23', name:'None left to cross', goal:'Win all 23 stray turnings', far:true, have:S => roundsWon(S), at:23, txt:'All twenty-three turnings are won, and nowhere the shower struck kept her from orbit.'},
];
const FI = {}; FEATS.forEach(x => FI[x.id] = x);
const FEAT_V = [...FEATS, 0].map((_, i) => Math.pow(10, i / FEAT_TEN)), featV = S => FEAT_V[S.feats.length];
const featNext = S => FEATS.filter(x => !S.feats.includes(x.id) && (!x.far || farOpen(S)) && (!x.see || x.see(S)));
const featsDone = S => FEATS.every(x => S.feats.includes(x.id) || (x.far && !farOpen(S)));   // all that can be met here and now
// Asked once a pulse, so time away finds the same ones as time played. Those still to come are kept beside the list they were worked out from: asking about all of them every time made long absences a third slower.
let unmetOf = null, unmetN = -1, unmetFar = false, unmet = [];
function meetFeats(S){
  const f = S.feats; if (f.length >= FEATS.length) return;
  const far = farOpen(S); if (unmetOf !== f || unmetN !== f.length || unmetFar !== far) { unmet = FEATS.filter(x => (far || !x.far) && !f.includes(x.id)); unmetOf = f; unmetN = f.length; unmetFar = far; }
  for (let i = 0; i < unmet.length; i++) if (unmet[i].have(S) >= unmet[i].at) f.push(unmet[i].id);
}

/* ----- automations bought with sap ----- */
// Owner's words and pick, 2026-12-30 ("like the automation for CIFI", "Early, echoes and returns first"): before the first return everything is done by hand. Then each automation is bought once with sap, and it stays through returns and the Eddy.
// At every pulse it buys one of each thing there is enough for, from the dearest to the cheapest, and each further level one more of each. at: the power of ten of the first level's price; every level after it costs AUTO_STEP powers of ten more.
// sw: the switch in the save that turns it off (the growths' own is S.au.off). Stray turnings have none of this: there switches come with the sections, as before 0.103.0, and buy all there is
const AUTO_STEP = 25;
const AUTOS = [
  {id:'grow', name:'Growths', at:4, max:5, sw:'', there:() => true},
  {id:'roots', name:'Roots', at:6, max:5, sw:'autoGraft', there:S => coreSeen(S) >= 1},
  {id:'mem', name:'Echoes', at:8, max:5, sw:'autoMem', there:() => true},
  {id:'ret', name:'Returns', at:10, max:1, sw:'autoRet', there:() => true},
  {id:'auto', name:'Automations', at:12, max:1, sw:'autoAll', there:S => S.winters > 0},   // buys all the others (0.106.0, owner's pick), from the first time through the Eddy on
  {id:'bark', name:'Deadwood', at:14, max:5, sw:'autoBark', there:S => coreSeen(S) >= 2},
  {id:'core', name:'Core memories', at:20, max:1, sw:'autoCore', there:S => S.winters > 0 && !keeps(S, FREE)},   // the same pick. With FREE they place themselves without it
  {id:'mind', name:'Studies', at:29, max:5, sw:'move', there:S => coreSeen(S) >= 3},
  {id:'crew', name:'K-7s', at:46, max:1, sw:'share', there:S => coreSeen(S) >= 4},
  {id:'eddy', name:'The Eddy', at:117, max:1, sw:'autoEddy', there:S => (winterOpen(S) || S.winters > 0) && !hasCrossed(S)},   // from the first Tessaly on it goes by the order on its page alone
  {id:'husk', name:'Husks', at:161, max:5, sw:'autoHusk', there:S => coreSeen(S) >= WATCH && !hiveLoose(S)}   // once the hive is loose husks buy nothing more
];
const AU = Object.fromEntries(AUTOS.map(x => [x.id, x]));
const autoHome = S => S.trial === '';
const autosOpen = S => autoHome(S) && (S.returns > 0 || S.winters > 0);
const autoHas = (S, id) => autoHome(S) && S.au[id] > 0;
const autoThere = (S, id) => autosOpen(S) && AU[id].there(S);
const autoCost = (S, id) => Math.pow(10, AU[id].at + AUTO_STEP * S.au[id]) / sapU(S);
const autoCan = (S, id) => autoThere(S, id) && S.au[id] < AU[id].max && S.life.sap >= autoCost(S, id);
const autoOn = (S, id) => autoHas(S, id) && (AU[id].sw ? S[AU[id].sw] : !S.au.off);
function autoBuy(S, id){   // the first level turns its switch on
  if (!Object.hasOwn(AU, id) || !autoCan(S, id)) return false;
  S.life.sap -= autoCost(S, id); if (++S.au[id] > 1) return true;
  if (id === 'grow') S.au.off = false; else S[AU[id].sw] = true;
  if (id === 'crew') S.post = ''; return true;
}
// The automation of the automations: at every pulse one level of each there is sap for, from the dearest to the cheapest. What it buys starts switched on, as by hand; one switched off stays off
function autoAll(S){
  if (!autoOn(S, 'auto')) return; const l = AUTOS.filter(x => autoCan(S, x.id)); if (!l.length) return;
  l.map(x => [x.id, autoCost(S, x.id)]).sort((a, b) => b[1] - a[1]).forEach(([id]) => autoBuy(S, id));
}
// n times over: one of each in the list, from the dearest to the cheapest by the prices at the start of the round
function rounds(n, list, cost, buy){
  for (; n > 0; n--) { let any = false; for (const [x] of list().map(x => [x, cost(x)]).sort((a, b) => b[1] - a[1])) if (buy(x)) any = true; if (!any) return; }
}
// A save from before 0.103.0 keeps, at the first level, whatever ran by itself in it
function autoFrom(S, o){
  if (!autoHome(S)) return; const a = o.au;
  if (a && typeof a === 'object' && !Array.isArray(a)) { S.au.off = a.off === true; AUTOS.forEach(x => S.au[x.id] = int(a[x.id], 0, x.max)); }
  else {
    const been = S.winters > 0, ret = been || retOpen(S), has = {grow:been || S.sec >= 1 || (Array.isArray(o.log) && o.log.includes('auto')), roots:been || S.sec >= 1 || S.autoGraft, mem:ret || S.sec >= 5 || S.autoMem, ret:ret || S.sec >= 6, bark:been || S.sec >= 3, mind:been || S.sec >= 3, crew:been || S.sec >= 4, eddy:been || winterOpen(S), husk:coreSeen(S) >= WATCH};
    AUTOS.forEach(x => S.au[x.id] = has[x.id] ? 1 : 0);
  }
  if (!S.au.mind) S.move = false; if (!S.au.crew) S.share = false;   // these two act by the switch alone
}

/* ----- state ----- */
// The fight: g grounds won, st fights won on this ground, k boarders beaten in this fight, hp of the Thorns and eh of the boarder (0: whole, and the next one), rest seconds left to rest,
// husk to spend, all husks ever, xp towards the next own level lv, s the last second of S.ms that was fought (-1: not begun)
const newFight = () => ({g:0, st:0, k:0, hp:0, eh:0, rest:0, husk:0, all:0, xp:0, lv:0, falls:0, kills:0, s:-1, up:zero(HUSKS.concat(OLD_HUSKS))});
const zero = list => { const o = {}; list.forEach(x => o[x.id] = 0); return o; };
const startSap = l => lvl('store', l);
// This time through the Eddy: from is S.ms at its start (-1: it was not timed, as before the first time), n how many there have been, open whether she had reached orbit before it (only then
// can something be left alone), rooted whether a root point was placed, sap whether a life has made enough for orbit, t when each mark was reached, in ms from the start (0: not yet)
// best the most sap one of its lives has made, left what was left alone when she came to orbit (not there before, nor where a game from 0.35.0 can't say)
const newTrip = (from, n, open = false, rooted = false) => ({from, n, open, rooted, sap:false, t:Array(MARKS).fill(0), best:0});
function newLife(S){ return {sap:startSap(S.mem.store) / sapU(S), made:0, n:GROWTHS.map(() => 0), b:GROWTHS.map(() => 0), pulses:0, sr:0, pr:0, graft:zero(GRAFTS), order:[], ms:0, pts:0}; }
// The ground (owner's picks "One site, five years" and "First two years, guard and learning", 2026-12-26). K-7s plant the seeds of buildings at one site on Tessaly, the Thorns guard it, and once every second it grows.
// Forage, crystals and Selene's own wood pay for it (a: of each); on is what a building strengthens, from the year on which its kind comes. A kind of which ATTUNE stand is attuned: it plants itself, for good.
// A year ends once all it has room for stands and its fights are won. There are GROUND_YEARS of them (the later three: owner's pick "The whole site, with the likeness", 2026-12-26), and a site finished in 0.61.0 goes on where it stands.
const GROUND_YEARS = 5, ROOM = 10, ATTUNE = 5, SITE_G = 1.28, SITE_P = 10, SITE_UP = 1.13, SITE_S = 30, SITE_SG = 1.1;
// Past the second year prices rise more slowly (SITE_G2 from level SITE_OLD on, and all along for the kinds that come later, which start p times as dear), or five years would take 190 hours in place of 20 (measured).
const SITE_OLD = 2 * ROOM, SITE_G2 = 1.16, SITE_MORE = 1.02;
// The core of the site is a hearth tree in its middle (owner, 2026-12-26): it turns the magic of the place into energy. It comes first, nothing else grows before it stands, and each of its levels strengthens all that is gathered and the guard (SITE_TREE).
const SITE_TREE = 1.03;
const BUILDS = [
  {id:'tree', name:'Hearth tree', txt:'One, in the middle. It feeds the site, keeps its count and shields it.',  a:[2, 1, 2], from:1, on:'all'},
  {id:'home', name:'Homes', txt:'What it is all for. A door that shuts, a roof already on, nobody in yet.',  a:[3, 1, 2], from:1, on:''},
  {id:'store', name:'Stores', txt:'Dry rooms for what the forest gives. The K-7s bring in more forage.', a:[2, 0, 1], from:1, on:'forage'},
  {id:'hedge', name:'Hedges', txt:'Her wood, grown close and thorned. The guard stands stronger for them.', a:[1, 0, 2], from:1, on:'guard'},
  {id:'well', name:'Wells', txt:'A shaft of her wood down to the deep seams. More crystals come up.',  a:[1, 2, 0], from:2, on:'crystal'},
  {id:'nursery', name:'Nurseries', txt:'Warm beds where seeds wake first. Every building grows a little faster.', a:[2, 1, 1], from:3, on:'speed', p:20},
  {id:'hall', name:'Halls', txt:'One long room where the work comes together. More forage, crystals and wood.', a:[2, 3, 3], from:4, on:'more', p:40},
];
const BI = {}; BUILDS.forEach((x, i) => { BI[x.id] = i; });
const PLACES = [{id:'coast', name:'The coast', txt:'A shelf above the tide. Salt in the wind, and the sea never still.'}, {id:'river', name:'The river', txt:'A broad bend of slow brown water, with the forest down to the bank.'}, {id:'height', name:'The high ground', txt:'A bare shoulder above the forest. Long views and a great deal of sky.'}];   // where she lands: another picture and other words, none of them stronger
// The guard. What lives on Tessaly comes in WILD fights a year, each harder than the last. It learns: of three ways to stand guard it resists the more, up to LEARN, the more it meets them, over LEARN_S seconds, and forgets what it no longer meets.
// Sharing the Thorns out evenly beats any one way and any changing by hand (measured), so nothing is won by playing by hand.
const STANDS = [{id:'reach', name:'Long reach', txt:'The Thorns strike first, from afar, before anything touches the line.'}, {id:'wall', name:'Bark to bark', txt:'The Thorns stand close, shoulder to shoulder, and give no ground.'}, {id:'snare', name:'Snares', txt:'Resin and roots laid in the grass. What steps in is held fast.'}], WILD = 12, WILD_HP = 400, WILD_G = 1.16, WILD_G2 = 1.2, WILD_OLD = 2 * WILD, LEARN = .8, LEARN_S = 900, THORN_XP = 2 * Math.log(1.08);
// Ground memories (owner, 2026-12-26: "The site doesn't stay, since time resets, though Selene learns"). The Eddy takes the site and pays for its steps, STEPS a year: 1 for the first, 2 for the second and so on, only for steps past her furthest.
// They are placed like core memories, the next level one dearer than the last. Paid in full each time, eight quick trips halved the way to the fifth year (measured).
const GROUND = [{id:'grow', name:'Quick grain', txt:'Her seeds have grown here before. Every building grows faster.'}, {id:'forage', name:'Forest paths', txt:'The K-7s know where the forest keeps things. More forage.'}, {id:'crystal', name:'Crystal sense', txt:'They know which roots the crystals grow under. More crystals.'}, {id:'wood', name:'Ready billets', txt:'The wood is cut before it is asked for. More wood.'}, {id:'guard', name:'Old watch', txt:'The Thorns have stood on this ground before. A stronger guard.'}], GROUND_V = 1.3, STEPS = 4;
const newSite = (y = 0, s = 0) => ({y, lv:zero(BUILDS), left:zero(BUILDS), forage:y ? 60 : 0, crystal:0, wood:y ? 40 : 0, wild:0, hit:0, xp:0, met:STANDS.map(() => 0), s});   // y: the year, 0 without a site. left: seconds until the one under way stands. met: how far each way to stand guard is known to the wild
const newLand = () => ({n:0, place:'', stand:'', pts:0, best:0, core:zero(GROUND), att:BUILDS.map(() => false), looks:0});   // n: landings. best: the furthest step the Eddy has paid for. stand: '' shares the Thorns out
const LEANS = [{id:'study', v:2}, {id:'tend', v:1.5}, {id:'fire', v:1.5}], LB = {}, LEAN_1 = 'tend'; LEANS.forEach(x => LB[x.id] = x);
// The automations of the normal game (owner's pick, 2026-12-30): levels bought with sap (AUTOS), and off for the switch of the growths, the one that had none before
const newAu = () => ({off:false, ...zero(AUTOS)});
function newGame(now, big = false){
  const S = {v:VERSION, big, at:now || 0, acc:0, ms:0, returns:0, rise:0, echoes:0, echoesAll:0, sec:0, dead:0, deadAll:0, wounds:0, wp:0, best:0, sapAll:0,
    mem:zero(MEMORY), bark:zero(BARK), study:zero(STUDIES), put:zero(STUDIES), desk:'', move:false, sp:0, auto:{}, autoGraft:false, autoMem:false, autoBark:false, autoRet:false, autoEddy:false, autoNext:false, autoAll:false, autoCore:false, eddyBy:0, autoSite:true, au:newAu(), lean:LEAN_1, fire:0, burn:0, codes:0, kindled:false, blaze:0, crew:zero(POSTS), late:0, free:0, tp:0, post:'', share:false, asLast:false, crewWas:zero(POSTS), early:false, buds:0, pts:0, core:zero(CORE), coreSec:0, winters:0, log:[], years:{}, told:{}, done:false, hist:[], bank:0, pace:1, buy:true, due:0, run:0, follow:false, plan:[], fight:newFight(), autoHusk:false, won:0, lone:[], lock:'', trial:'', beside:[], tries:{}, trip:newTrip(-1, 0), trips:[], fast:Array(MARKS).fill(0), high:0, held:false, scan:0, site:newSite(), land:newLand(), feats:[], fixed:REPAIRS.map(x => x.id), life:null};
  GROWTHS.forEach(x => S.auto[x.id] = true);   // read by nothing since 0.10.0; it stays in the save so that an older build finds its growth switches on
  S.life = newLife(S); return S;
}

/* ----- derived numbers ----- */
// What WARDEN leans on in a stray turning (owner's pick, 2026-12-29): one of three, for all of that turning and in there alone. S.lean at home is the last answer, which turnings that begin by themselves take too;
// inside it is what this turning has, '' for one begun before 0.96.0
const leanV = (S, id) => S.trial !== '' && S.lean === id ? LB[id].v : 1;
const rings = S => S.life.sr + S.life.pr;
const needRings = S => needAt(S.rise);
const crewAll = S => { const c = S.crew; return S.free + c.beds + c.sapline + c.desk + c.hush + c.breach; };   // every one of POSTS by name: a pulse asks ten times and more, and a loop here slowed long absences
const retOpen = S => crewAll(S) >= RET_AT;                                             // only the Eddy takes tended K-7s, so no return closes this
const added = (S, x) => (!x.orbit || farOpen(S)) && (x.kin ? S.kindled : S.sec >= (x.sec || 0) || (S.early && x.sec > ACT1)) && (!x.ret || retOpen(S));             // is the section that brings this upgrade open? Those of orbit are at home alone
// Powers of the same few numbers are asked for on every pulse, so each is worked out once and kept. The values are exactly those of Math.pow.
const powers = g => { const t = []; return l => t[l] === undefined ? t[l] = Math.pow(g, l) : t[l]; };
GROWTHS.forEach(x => { x.pow = powers(x.g); x.powU = []; });
// The same in the larger unit. Past what a number holds the power is worked out in two halves
const powBig = (x, l) => x.powU[l] === undefined ? x.powU[l] = isFinite(Math.pow(x.g, l)) ? Math.pow(x.g, l) / SAP_BIG : Math.pow(x.g, l >> 1) / SAP_BIG * Math.pow(x.g, l - (l >> 1)) : x.powU[l];
const dug = S => S.lone.length === 0 && S.tries.roots1 === undefined ? 0 : gift(S, 'roots');   // here, in studyV and in crewMax a game with nothing won is told by name first: a pulse asks them dozens of times, and time away got slower without it
GRAFTS.forEach(x => x.deep = DUG.map(() => []));
const graftAt = (id, l, deep) => { if (!deep) return lvl(id, l); const x = GB[id], v = x.deep[deep], d = DUG[deep]; return v[l] === undefined ? v[l] = x.add || x.esc ? 1 + (lvl(id, l) - 1) * d : Math.pow(lvl(id, l), d) : v[l]; };
const coreV = (S, id) => coreAt(id, S.core[id]);
const memV = (S, id) => lvl(id, S.mem[id]), barkV = (S, id) => lvl(id, S.bark[id]);
const graftV = (S, id) => graftAt(id, S.life.graft[id], dug(S));
const graftOpen = (S, id) => S.sec >= 1 && added(S, GB[id]);
const graftAll = S => GRAFTS.reduce((a, x) => a + S.life.graft[x.id], 0);             // root points placed this life
const studyV = (S, id) => { const l = S.study[id]; return S.lone.length === 0 && S.tries.mind1 === undefined ? lvl(id, l) : l > SB[id].max ? lvl(id, l, gift(S, 'mind')) : lvl(id, l); };
const rootPts = S => rings(S) + coreV(S, 'root');                                      // one for each ring, and those of the core
const rootMay = S => S.trial === '' ? rootPts(S) : partOf(rootPts(S), shareOf(S, 'roots'));                     // those that can be placed
const graftPts = S => S.sec < 1 || S.lock === 'roots' ? 0 : rootMay(S) - graftAll(S);
// What makes everything stronger: sap, growths made by growths, echoes, deadwood, study points, the speed at which K-7s grow, and the fire
const k7All = S => k7Twice(S) ? 1 + (K7_ALL - 1) * crewAll(S) * (crewAll(S) + 1) / (TEND_MAX * (TEND_MAX + 1)) : 1;
// Every pulse asks for it several times, so the last answer is kept with what it hangs on; without that a week away took a third longer.
// Every round of the challenges won makes everything 5% stronger, here and in later challenges (owner's pick "A. Everything +5% per round", 2026-12-24). A page's reward won whole as a
// thing left alone brings none of it, and doing a round again adds nothing.
const ROUND_V = 1.05;
const roundsWon = S => { let n = 0; for (const k in S.tries) n++; return n; };
const roundV = n => Math.pow(ROUND_V, n);
const allWas = {won:0, deep:0, core:-1, keep:0, lasting:0, draught:0, below:0, ash:0, steady:0, sum:0, k7:0, v:1};
function allV(S){
  const w = allWas, core = S.core.all, keep = S.mem.keep, lasting = S.mem.lasting, draught = S.life.graft.draught, below = S.life.graft.below, ash = S.bark.ash, steady = S.study.steady, sum = S.study.sum, k7 = k7All(S), deep = dug(S), won = roundsWon(S);
  if (w.won !== won || w.deep !== deep || w.core !== core || w.keep !== keep || w.lasting !== lasting || w.draught !== draught || w.below !== below || w.ash !== ash || w.steady !== steady || w.sum !== sum || w.k7 !== k7) {
    w.won = won; w.deep = deep; w.core = core; w.keep = keep; w.lasting = lasting; w.draught = draught; w.below = below; w.ash = ash; w.steady = steady; w.sum = sum; w.k7 = k7;
    w.v = coreAt('all', core) * lvl('keep', keep) * lvl('lasting', lasting) * graftAt('draught', draught, deep) * graftAt('below', below, deep) * lvl('ash', ash) * lvl('steady', steady) * lvl('sum', sum) * k7 * roundV(won);
  }
  return w.v;
}
const sapMult = S => Math.min(1e300, featV(S) / sapU(S) * allV(S) * coreV(S, 'sap') * memV(S, 'sap') * memV(S, 'msap') * barkV(S, 'resin') * graftV(S, 'sapwood') * studyV(S, 'flow') * crewV(S, 'sapline') * barkV(S, 'newbark') * blazeV(S));   // steps and the core together could pass what a number holds
const crewHeard = S => S.crew.hush - S.late;                       // late: K-7s moved to the listening roots in this life, which bring echoes only once it has ended
const crewV = (S, id) => Math.pow(PB[id].per, id === 'hush' ? crewHeard(S) : S.crew[id]);
// Pod reserve, and every K-7 at the posts marked tends, also make K-7s grow faster (owner's picks, 2026-12-28): without them the way to orbit was as long or shorter. The listening roots since 0.90.0: all 23 turnings were 8 h shorter without that post
// The root beds twice as much since 0.98.0 (owner's pick "Root beds and a rising end"): at 4% too, orbit and the turnings came sooner without that post. At 8% the turnings are shorter with it, and orbit takes as long
const podV = powers(1.05), postV = powers(1.04), bedV = powers(1.08), crewHelp = S => postV(S.crew.sapline + S.crew.hush) * bedV(S.crew.beds), tendHelp = S => podV(S.mem.store) * crewHelp(S);
const tendSpeed = S => leanV(S, 'tend') * tendHelp(S) * allV(S) * coreV(S, 'tend') * memV(S, 'mtend') * graftV(S, 'tend') * barkV(S, 'cradle') * studyV(S, 'nurse') * barkV(S, 'log');
const tendReq = S => Math.round(TEND_P * Math.pow(TEND_G, crewAll(S)) / tendSpeed(S));                          // pulses for the next K-7
const milesOf = S => SECTIONS.reduce((a, x, i) => i <= S.sec && x.quick ? a * x.quick : a, 1) * GROWTHS.reduce((a, x) => x.quick && S.mem[x.mem] ? a * x.quick : a, 1);
const milesWas = [];   // asked for before every pulse, and it hangs on the sections and the later growths alone, so each answer is kept
const milestones = S => { const m = S.mem, k = S.sec * 16 + (m.tier1 ? 1 : 0) + (m.tier2 ? 2 : 0) + (m.tier3 ? 4 : 0) + (m.tier4 ? 8 : 0); return milesWas[k] === undefined ? milesWas[k] = milesOf(S) : milesWas[k]; };
const pulseSpeed = S => coreV(S, 'pulse') * milestones(S) * memV(S, 'pulse') * graftV(S, 'beat') * barkV(S, 'sinew') * studyV(S, 'tempo');
const pulseMs = S => Math.max(PULSE_MIN, Math.round(PULSE_MS / pulseSpeed(S)));
// Every group of challenges finished makes a pulse count once more before anything else does, from 1 up to 12, at home and inside the challenges (owner's pick "Your idea, everywhere", 2026-12-25).
// A page's reward won whole as a thing left alone finishes no group, and what does not count inside a challenge finishes none there.
const groupsWon = S => { const t = S.tries; let n = 0; for (const g of GROUPS) { let k = 0; while (k < g.length && t[g[k]] !== undefined) k++; if (k === g.length) n++; } return n; };
const pulseN = S => (1 + S.fire + coreV(S, 'nerve')) * (1 + groupsWon(S));             // how many times a pulse counts: one more for each step of the fire, and for each level of the Contested Boughs in the core; all of it as often as the finished groups say
const SPUR = powers(1.04);   // the strike, by the levels of plates and salve together (owner's pick, 2026-12-28): until then plates and salve took husks from the hooks and brought next to nothing
const huskV = (S, id) => id === 'hook' ? lvl(id, S.fight.up[id]) * SPUR(S.fight.up.plate + S.fight.up.salve) : lvl(id, S.fight.up[id]);
const k7Twice = S => S.sec >= TWICE || S.early;               // early: a game kindled in 0.22.0, where the kindling itself brought all five upgrades of Act II, keeps them open
const fireK7 = S => Math.pow(FIRE_K7, crewAll(S));
const fireGain = S => leanV(S, 'fire') * allV(S) * coreV(S, 'fire') * graftV(S, 'coal') * barkV(S, 'kiln') * studyV(S, 'hearth') * memV(S, 'warm') * memV(S, 'mfire') * fireK7(S);   // heat each time a pulse counts
const fireReq = S => FIRE_P * Math.pow(FIRE_G, S.fire + S.blaze);      // heat for the next step
const fireLit = S => S.fire >= FIRE_MAX;
const fireRests = S => fireLit(S) && !S.kindled;              // lit and waiting for WARDEN's codes: nothing makes it grow then
const burning = S => S.sec >= 5 && !fireRests(S) && S.blaze < BLAZE_MAX;
const blazeV = S => Math.pow(BLAZE, S.blaze);
const winterOpen = S => S.sec >= WINTER;                      // the Eddy can touch her, from Tessaly too
const crossed = S => S.sec >= TESSALY;                        // she is at Tessaly now
const hasCrossed = S => coreSeen(S) >= TESSALY;               // she has reached Tessaly once, also when she has gone back since
const winterCan = S => winterOpen(S) && S.blaze > 0;
const stepSum = b => b * (b + 1) / 2;
const winterGain = S => !winterCan(S) || !winterPays(S) ? 0 : hasCrossed(S) ? Math.max(0, stepSum(S.blaze) - stepSum(S.buds)) : stepSum(S.blaze);        // core memories one touch sets. After Tessaly it can be none, and she can go all the same
const winterFrom = S => Math.max(WIN_FROM, S.buds + WIN_MORE);                // the kindled step from which the hint shows: past the furthest she has gone, however often that was
// Boarders can't leave the Eddy (owner, 2026-12-25): the edge of the system opens only once the hive is cut loose, also to those who have been there before. atEdge: only the hive is missing
const atEdge = S => S.sec === TESSALY - 1 && !hiveLoose(S) && (S.winters >= TIMES || hasCrossed(S)) && (S.held || S.life.made >= SECTIONS[TESSALY].at / sapU(S));
const heldBack = S => S.sec === TESSALY - 1 && S.winters < TIMES && !hasCrossed(S) && (S.held || S.life.made >= SECTIONS[TESSALY].at / sapU(S));   // a life since the last time through has made enough sap for Tessaly, and only the Eddy is missing; a return changes nothing about that (S.held)
const winterDue = S => winterCan(S) && !atEdge(S) && (S.blaze >= winterFrom(S) && (!hasCrossed(S) || arrived(S)) || heldBack(S));   // the hint, and what sets core memories before Tessaly (winterPays). While only the hive keeps her from Tessaly, and from there to orbit, it waits, because the fight would start over
// Until she has reached Tessaly, only the first time through sets core memories at any step, every later one at a good time alone (owner's pick, 2026-12-26): 82 quick trips took sap to 1e543 at orbit in place of 1e230. A time that sets none leaves S.buds as it is, so the good time stays where it was
const winterPays = S => hasCrossed(S) || !S.winters || winterDue(S);
const outgrows = S => S.trial === '' && hasCrossed(S) && S.won >= GROUNDS.length;
const passes = S => { let n = Math.min(S.winters, Math.floor(S.buds / PASS_STEPS)); for (const k in S.tries) n += Math.min(S.tries[k].eddy, PASS_TRY * S.tries[k].n); return n; };   // the times through the Eddy that count, in the normal game and in the turnings won
const keeps = (S, n) => outgrows(S) && passes(S) >= n;        // never asked at every pulse: it goes through all that has been won
const coreSeen = S => Math.max(S.coreSec, S.sec);            // a place opens with its section and stays open
const coreOpen = (S, id) => coreSeen(S) >= CB[id].sec;
const coreCost = (S, id) => S.core[id] + 1;
const coreSum = S => CORE.reduce((a, x) => a + S.core[x.id] * (S.core[x.id] + 1) / 2, 0);   // how many have been placed
const grownV = S => S.told.bud ? 1 : Math.min(1, Math.sqrt(coreSum(S) / GROWN));   // who has heard that her tips have met sees them so, also from before 0.65.0
const coreKey = (S, x) => S.core[x.id] + (x.late ? CORE_LATE : 0);
const coreNext = S => CORE.reduce((a, x) => coreOpen(S, x.id) && S.core[x.id] < CORE_MAX && coreCost(S, x.id) <= S.pts && (!a || coreKey(S, x) < coreKey(S, a)) ? x : a, null);   // the lowest one, those marked late counted CORE_LATE higher, the first in the list when equal. What is left over at the end can still buy a late one early
const ringMult = S => Math.pow(RING_GROW, rings(S));         // buying gives no bonus of its own, by hand or by itself
const isOpen = (S, i) => !GROWTHS[i].mem || S.mem[GROWTHS[i].mem] > 0;
const growCost = (S, i, k = 0) => GROWTHS[i].base * (S.big ? powBig(GROWTHS[i], S.life.b[i] + k) : GROWTHS[i].pow(S.life.b[i] + k));
const growMult = S => allV(S) * coreV(S, 'grow') * memV(S, 'mgrow') * graftV(S, 'deep') * studyV(S, 'form') * crewV(S, 'beds');
const makes = (S, i) => S.life.n[i] * GROWTHS[i].rate * ringMult(S) * (i ? growMult(S) : sapMult(S));             // each time a pulse counts
const sapReq = (S, k) => 50 / sapU(S) * (k > 180 ? Math.pow(1.02, k * k / 2) : 1) * Math.pow(memV(S, 'ring'), k) * Math.pow(1.02, k > 180 ? k * k / 2 : k * k);              // sap made this life. From ring 190 on the last power is past what a number holds, so it goes in halves
const pulseReq = k => Math.ceil(10 * Math.pow(1.25, k));                                                       // pulses for ring k alone: each fills from 0
const PULSE_SUM = [0]; for (let k = 0; k < 120; k++) PULSE_SUM.push(PULSE_SUM[k] + pulseReq(k));                // pulses this life when k rings are closed
const woundPulses = l => Math.round(lvl('hands', l));
const woundYield = S => allV(S) * coreV(S, 'dead') * memV(S, 'mdead') * (1 + 0.1 * rings(S)) * barkV(S, 'knife') * graftV(S, 'mend') * studyV(S, 'grain') * crewV(S, 'breach');
const echoGain = S => Math.floor(allV(S) * coreV(S, 'echo') * ECHO_K7 * crewAll(S) * Math.pow(rings(S), 1.35) * memV(S, 'gain') * (1 + 0.05 * S.returns) * graftV(S, 'echo') * studyV(S, 'recall') * crewV(S, 'hush') * barkV(S, 'marrow') + 1e-9);
const canReturn = S => retOpen(S) && rings(S) >= needRings(S);
const pulseRingMs = S => Math.ceil(pulseReq(S.life.pr) / pulseN(S)) * pulseMs(S);           // how long the pulse ring now filling takes, from 0 to closed
const slowRings = S => canReturn(S) && pulseRingMs(S) > SLOW_MS;
// The advice to return, nothing in the rules depends on it. On the way to orbit it comes with the button itself (owner's pick, 2026-12-27: orbit 4 to 17 h sooner than waiting for slow rings), in orbit with slow rings. Never under ward-lock, where echoes can't be spent
const echoRest = S => shareOf(S, 'grafts') === 0;   // a turning in which no memory takes echoes: returns don't come by themselves there and none is advised, because each would only cost time (owner's pick, 2026-12-28: 4.2 h in place of 5.1). By hand they still work
const goodReturn = S => S.lock !== 'grafts' && !echoRest(S) && (arrived(S) ? slowRings(S) : canReturn(S));
const memCost = (S, id) => Math.floor(MB[id].base * Math.pow(MB[id].g, S.mem[id]));
const memOpen = (S, id) => { const r = MB[id].req; return !MB[id].open && added(S, MB[id]) && (!r || S.mem[r[0]] >= r[1]); };
BARK.forEach(x => { x.cost = []; for (let l = 0; l <= x.max + 2 * (x.more || 0); l++) x.cost.push(Math.floor(x.base * Math.pow(x.g, l))); });   // worked out once: spending by itself asks at every wound
const barkCost = (S, id) => BB[id].cost[S.bark[id]];
// Nothing more to make: at its last level, or it would do nothing any more. The lit tree needs no Kiln until it is kindled, and after the last K-7 no logs.
const barkDone = (S, id) => S.bark[id] >= topLv(S, BB[id]) || (id === 'kiln' && fireRests(S)) || (id === 'log' && crewAll(S) >= crewMax(S));
const barkFull = S => BARK.every(x => x.last || x.sec > ACT1 || barkDone(S, x.id));   // what Act I brings; Ash glaze holds New bark and Nurse logs up no more, or more sap could slow her by opening the Long Dark sooner (owner's pick, 0.45.0)
const barkOpen = (S, id) => S.sec >= 2 && added(S, BB[id]) && (!BB[id].last || S.bark[id] > 0 || (barkFull(S) && !barkDone(S, id)));
// In a stray turning a section opens the automation of the one before it: the Galleries let all growths buy themselves, without a switch, the Bark opens the switch for Roots, the Heartwood the one for deadwood, the Ember Crown and the Long Current those for memory and returns, or all of them with what the core has brought along. Once the Eddy has touched her (S.winters) they stay open.
// In the normal game they are bought with sap (AUTOS, 0.103.0).
const autoOpen = S => autoHome(S) ? S.au.grow > 0 : S.sec >= 1 || S.winters > 0 || !!S.told.auto || brings(S, 'roots');        // told.auto: a first life from before 0.5.0 whose growths grew by themselves keeps that
const growsSelf = (S, i) => isOpen(S, i) && (autoHome(S) ? autoOn(S, 'grow') : autoOpen(S) || S.life.b.some((n, j) => j > i && n > 0));   // before the Galleries, a growth buys those before it
const autoGraftOpen = S => autoHome(S) ? S.au.roots > 0 : S.sec >= 2 || S.winters > 0 || S.autoGraft || brings(S, 'roots');     // with the Galleries in the normal game (owner's pick, 2026-12-26), in a turning with the Bark. On since before 0.5.0: it stays until it is switched off
const autoMemOpen = S => autoHome(S) ? S.au.mem > 0 : S.sec >= 5 || S.winters > 0 || S.autoMem || brings(S, 'grafts');         // the same: 0.5.0 to 0.7.0 opened it with the Bark
const autoRetOpen = S => autoHome(S) ? S.au.ret > 0 : S.sec >= 6 || S.winters > 0 || brings(S, 'grafts');   // with Half of each memory won, a later turning has them from its first possible return (owner's pick, 2026-12-25): echoes spend themselves there too, so each return brings something at once (all 23 turnings with visits: 22.0 days in place of 26.3).
const autoBarkOpen = S => autoHome(S) ? S.au.bark > 0 : S.sec >= 3 || S.winters > 0 || brings(S, 'bark');
const autoMindOpen = S => !autoHome(S) || S.au.mind > 0, autoCrewOpen = S => !autoHome(S) || S.au.crew > 0;   // the switches for studies and K-7s
const studyOpen = S => S.sec >= 3;                        // WARDEN comes with the Heartwood
const studyFull = (S, id) => S.study[id] >= topLv(S, SB[id]);
const studyCost = (S, id) => Math.floor(SB[id].base * Math.pow(SB[id].g, S.study[id]));
const studyGain = S => leanV(S, 'study') * allV(S) * coreV(S, 'study') * (1 + 0.1 * rings(S)) * memV(S, 'study') * graftV(S, 'listen') * crewV(S, 'desk') * barkV(S, 'ledger');   // points each time the bar fills
const studyTakes = (S, id) => !!id && added(S, SB[id]) && !studyFull(S, id);        // can points go there now?
const studySort = S => STUDIES.filter(x => studyTakes(S, x.id)).sort((a, b) => studyCost(S, a.id) - studyCost(S, b.id));   // those that can still rise, cheapest first
// The watch
const watchOpen = S => S.sec >= WATCH;
const hiveLoose = S => S.fight.g >= GROUNDS.length;       // every ground won: the fighting is over
const inHive = S => waveOf(S) > HIVE * WAVES;             // the first fight behind the Seal is won
const waveOf = S => S.fight.g * WAVES + S.fight.st;
const foeNow = S => FOES[waveOf(S)];
const thornPow = powers(THORN.lv), thorn = (S, id) => THORN[id] * Math.pow(CB.nerve.thorn, S.core.nerve) * thornPow(S.fight.lv) * huskV(S, {atk:'hook', hp:'plate', mend:'salve'}[id]);
const thornXp = l => THORN.xp * Math.pow(THORN.xpG, l);
const huskOpen = S => watchOpen(S) && !hiveLoose(S);      // once the hive is gone the Thorns need no more strength
const huskAt = (x, l) => Math.floor(x.base * Math.pow(x.g, l) + 1e-9), huskCost = (S, id) => huskAt(HB[id], S.fight.up[id]);
const autoHuskOpen = S => autoHome(S) ? S.au.husk > 0 : turnSelf(S);   // with the Watch since 0.54.0, and the Eddy leaves it: Tessaly, where it came before, waits for the hive now, and Thorns without new strength took 39 h to orbit in place of 31. Inside a stray turning it is there from the first fight, once one has been won
const mapped = S => S.trial !== '' || S.scan >= SCAN_ALL;
const scanning = S => S.trial === '' && crossed(S) && S.scan < SCAN_ALL;
const scansDone = S => { let n = 0, t = S.scan; while (n < SCANS.length && t >= SCANS[n].min * 60000) t -= SCANS[n++].min * 60000; return n; };   // how many are finished
const arrived = S => !!S.told.orbit || (crossed(S) && S.best >= ORBIT / sapU(S) && hiveLoose(S) && mapped(S));     // the Ship log keeps it, so it stays made when she goes back into the Eddy. Held before Tessaly, a life can make more than ORBIT
// Things left alone
const loneOpen = S => S.trip.open && !madeIt(S);           // only a time through that began before 0.38.0 can still meet one: challenges took their place
const madeIt = S => S.trip.t[MARKS - 1] > 0;                // she has come to orbit in this time through
const whole = (S, id) => id === 'roots' ? !S.trip.rooted : id === 'bark' ? BARK.every(x => !S.bark[x.id]) : id === 'mind' ? STUDIES.every(x => !S.study[x.id] && !S.put[x.id]) : id === 'gardens' ? S.free === crewAll(S) : MEMORY.every(x => x.open || !S.mem[x.id]);   // has nothing been spent there since the Eddy? A K-7 that was sent to a post never comes back to wait, so where they stand says it
const loneOn = (S, id) => S.trip.open && !madeIt(S) && !S.lone.includes(id);   // can it be done, or lost, in this time through?
const practised = S => watchOpen(S) && S.fight.g < S.won;
const hullOk = S => S.wounds >= HULL;
// The voyage's year hangs on progress alone, as the pulse does (owner's picks, 2026-12-23): K-7 wakes in year 240, and each step forward adds 5.
// Act I has 18 steps: five sections, the hull, returns, the fire's ten and the kindling. So the tree is lit in year 325 and kindled in 330. Each section of Act II adds LEG steps, 30 years, and Tessaly is reached in 480. The Eddy throws her back to 240, or to where the kept pages reach (wakeSteps); S.high keeps the most steps there ever were, for the years in the Ship log.
const YEAR_0 = 240, YEAR_STEP = 5, VOYAGE = 480, LEG = 6;
// The furthest section the core keeps open, and the step of the voyage's year she wakes at with it: from the second time on the Eddy carries her back less far each time
const keptSec = S => keeps(S, KEEP_HIVE) ? TESSALY : keeps(S, KEEP_FIRE) ? WATCH - 1 : keeps(S, KEEP_CREW) ? 4 : S.winters >= KEEP_MIND ? 3 : S.winters >= KEEP_BARK ? 2 : S.winters >= KEEP_ROOTS ? 1 : 0;
const wakeSteps = (S, far = TESSALY) => { const sec = Math.min(far, keptSec(S)), fire = sec > ACT1; return yearSteps({...S, sec, wounds:S.winters >= KEEP_BARK ? HULL : 0, fire:fire ? FIRE_MAX : 0, kindled:fire}); };
const wakeNext = S => YEAR_0 + YEAR_STEP * wakeSteps({...S, winters:S.winters + 1, buds:Math.max(S.buds, winterPays(S) ? S.blaze : 0)}, S.sec);   // the year the next time through would throw her back to, never past the section she is in
const yearSteps = S => Math.min(S.sec, ACT1) + LEG * Math.max(0, S.sec - ACT1) + (S.sec >= 2 && hullOk(S) ? 1 : 0) + (S.sec >= 4 && retOpen(S) ? 1 : 0) + S.fire + (S.kindled ? 1 : 0);
const year = S => Math.min(VOYAGE, YEAR_0 + YEAR_STEP * yearSteps(S));

/* ----- actions: each returns true when it did something ----- */
// How many can be bought now, up to max, and what they cost
function growPlan(S, i, max){
  if (!isOpen(S, i)) return {k:0, cost:0};
  let k = 0, cost = 0, c = growCost(S, i);
  while (k < max && cost + c <= S.life.sap) { cost += c; k++; c *= GROWTHS[i].g; }
  return {k, cost};
}
function grow(S, i, max = 1){
  const p = growPlan(S, i, max); if (!p.k) return false;
  const L = S.life; L.sap = Math.max(0, L.sap - p.cost); L.b[i] += p.k; L.n[i] += p.k; return true;
}
function graft(S, id){
  const x = GB[id]; if (!x || !graftOpen(S, id) || graftPts(S) < 1 || S.life.graft[id] >= x.max) return false;
  S.life.graft[id]++; S.life.order.push(id); S.trip.rooted = true; growthsOpen(S); return true;
}
function growthsOpen(S){ const n = shareOf(S, 'roots') < 1 ? rootPts(S) : graftAll(S); GROWTHS.forEach(x => { if (x.roots && n >= x.roots && (!x.eddy || S.winters > 0)) S.mem[x.mem] = 1; }); }   // for good, also when the points are taken back. With Roots held to a share the points she would have had count, or the later growths would never open
function wardLock(S, id){   // one page at a time; '' lifts it
  if (id && (S.lock || !Object.hasOwn(LI, id) || S.lone.includes(id) || !loneOpen(S))) return false;
  S.lock = id; return true;
}
function ungraft(S, id){   // one point back, the last placed in this root. A new list, because planDone knows a state by its list and how long it is
  if (S.lock === 'roots' || !(S.life.graft[id] > 0)) return false;
  const o = S.life.order.slice(); o.splice(o.lastIndexOf(id), 1); S.life.order = o; S.life.graft[id]--; return true;
}
function clearGrafts(S){ if (S.lock === 'roots' || !S.life.order.length) return false; S.life.graft = zero(GRAFTS); S.life.order = []; return true; }
function corePlace(S, id){
  if (!Object.hasOwn(CB, id) || !coreOpen(S, id) || S.core[id] >= CORE_MAX || S.pts < coreCost(S, id)) return false;
  S.pts -= coreCost(S, id); S.core[id]++; return true;
}
// In the normal game core memories go like echoes (owner's pick, 2026-12-30): one level of each place, from the dearest to the cheapest, by the prices at the start of the round. At the same price the later place comes first.
// The places marked late join a round only as long as they stay CORE_LATE behind the highest of the others, or once nothing else can be paid for. Without that orbit took 6.76 h in place of 6.28 (always open). Returns how many were placed
function coreRound(S){
  if (!coreNext(S)) return 0; let n = 0;
  const open = CORE.filter(x => coreOpen(S, x.id) && S.core[x.id] < CORE_MAX), top = Math.max(...CORE.filter(x => !x.late).map(x => S.core[x.id])), pays = open.some(x => !x.late && coreCost(S, x.id) <= S.pts);
  rounds(1, () => open.filter(x => !x.late || !pays || S.core[x.id] + 1 + CORE_LATE <= top).reverse(), x => coreCost(S, x.id), x => { const ok = corePlace(S, x.id); if (ok) n++; return ok; });
  return n;
}
// Until nothing more can be placed. In a stray turning the lowest place next, by coreKey, as before 0.106.0
function coreShare(S){ let n = 0; if (autoHome(S)) for (let k; (k = coreRound(S));) n += k; else for (let x; (x = coreNext(S)) && corePlace(S, x.id);) n++; return n; }
function remember(S, id){
  if (!MB[id] || !memOpen(S, id) || S.lock === 'grafts' || S.mem[id] >= topLv(S, MB[id]) || S.echoes < memCost(S, id)) return false;
  S.echoes -= memCost(S, id); S.mem[id]++; return true;
}
// The dearest memory that can be bought now; the first in the list when prices are equal
const memNext = S => S.lock === 'grafts' ? null : MEMORY.reduce((a, m) => memOpen(S, m.id) && S.mem[m.id] < topLv(S, m) && memCost(S, m.id) <= S.echoes && (!a || memCost(S, m.id) > memCost(S, a.id)) ? m : a, null);
// Spends echoes in rounds (owner's pick, 2026-12-23): one level of each memory there are echoes for, from the dearest to the cheapest, and again until nothing can be bought.
// A round goes by the prices at its start; a memory opened on the way joins the next one. Returns the ids bought, in order.
function spendEchoes(S){
  const got = [];
  while (memNext(S)) MEMORY.filter(m => memOpen(S, m.id) && S.mem[m.id] < topLv(S, m)).map(m => [m.id, memCost(S, m.id)]).sort((a, b) => b[1] - a[1]).forEach(([id]) => { if (remember(S, id)) got.push(id); });
  return got;
}
// Deadwood: the dearest that can be made now, looking again after each
function barkNext(S){   // this runs at every wound, so the quick questions come first
  let a = null, top = 0; if (S.lock === 'bark') return a;
  for (const x of BARK) {
    const l = S.bark[x.id], c = x.cost[l]; if (l < topLv(S, x) && c <= S.dead && c > top && barkOpen(S, x.id) && !barkDone(S, x.id)) { a = x; top = c; }
  }
  return a;
}
function spendDead(S){ for (let x; (x = barkNext(S)) && mendBuy(S, x.id);); }
// Husks in the other order, the cheapest first: that keeps the three strengths of the Thorns level (measured so for the pick)
// But hooks count as if they cost HOOK_FIRST of their price, so they run about nine levels ahead: the strike is what a won ground waits for (owner's pick, 2026-12-27). Since 0.79.0 plates and salve strengthen it too, and the way to orbit is as long with any share from .1 to 1
const HOOK_FIRST = .2, huskWeight = (S, id) => huskCost(S, id) * (id === 'hook' ? HOOK_FIRST : 1);
const huskNext = S => HUSKS.reduce((a, x) => S.fight.up[x.id] < x.max && huskOpen(S) && (!a || huskWeight(S, x.id) < huskWeight(S, a.id)) ? x : a, null);
function huskBuy(S, id){
  if (!Object.hasOwn(HB, id) || !huskOpen(S) || S.fight.up[id] >= HB[id].max || S.fight.husk < huskCost(S, id)) return false;
  const W = S.fight, was = thorn(S, 'hp'); W.husk -= huskCost(S, id); W.up[id]++; if (W.hp > 0) W.hp += thorn(S, 'hp') - was; return true;   // new plates bring their strength with them (hp 0 is whole, or resting)
}
function spendHusks(S){ for (let x; (x = huskNext(S)) && huskBuy(S, x.id);); }
// Which husk upgrade would carry the Thorns furthest from the start of the ground they stand on: on a copy of the fight all husks at hand go into one of them, and the Thorns fight until they fall.
// With too few for any, as many as the dearest next level costs. The report after time away names it
const TRY_MAX = 20000;
function huskBest(S){
  let best = null, most = -1; if (!huskOpen(S)) return best;
  const list = HUSKS.filter(x => S.fight.up[x.id] < x.max), cost = list.map(x => huskCost(S, x.id)), have = cost.some(c => c <= S.fight.husk) ? S.fight.husk : Math.max(...cost);
  for (const x of list) {
    const T = {...S, fight:{...S.fight, up:{...S.fight.up}, husk:have, st:0, k:0, hp:0, eh:0, rest:0}}, W = T.fight, falls = W.falls;
    if (!huskBuy(T, x.id)) continue; while (huskBuy(T, x.id));
    let far = 0; for (let n = 0; n < TRY_MAX && W.falls === falls && !hiveLoose(T); n++) { far = W.kills + 1 - (W.eh || foeNow(T).hp) / foeNow(T).hp; watchTick(T, false); }
    if (far > most) { most = far; best = x; }
  }
  return best;
}
// Echoes are asked about only once something has changed that decides what they buy: asking at every pulse took a quarter of the time two days away need. What was bought counts as seen, because it bought all there was to buy
const memWas = {S:null};
function memAsk(S){
  const now = {S, mem:S.mem, trial:S.trial, echoes:S.echoes, sec:S.sec, kindled:S.kindled, early:S.early, lock:S.lock, far:farOpen(S), ret:retOpen(S), lone:S.lone.length, won:roundsWon(S)};
  let same = true; for (const k in now) if (memWas[k] !== now[k]) { same = false; memWas[k] = now[k]; } return !same;
}
function autoSpend(S){ if (autoHome(S)) return; if (S.autoMem && autoMemOpen(S) && memAsk(S)) { spendEchoes(S); memWas.echoes = S.echoes; } if (S.autoBark && autoBarkOpen(S)) spendDead(S); }   // what is switched on spends what is there
// In the normal game: one of each at every pulse, as often as the level says
function homeSpend(S){
  autoAll(S); if (S.pts > 0 && autoOn(S, 'core')) coreRound(S);
  if (autoOn(S, 'mem') && memAsk(S)) { rounds(S.au.mem, () => MEMORY.filter(m => memOpen(S, m.id) && S.mem[m.id] < topLv(S, m)), m => memCost(S, m.id), m => remember(S, m.id)); memWas.echoes = memNext(S) ? -1 : S.echoes; }   // -1: something is left for the next pulse
  if (autoOn(S, 'bark') && barkNext(S)) rounds(S.au.bark, () => BARK.filter(x => barkOpen(S, x.id) && !barkDone(S, x.id)), x => barkCost(S, x.id), x => mendBuy(S, x.id));
  if (autoOn(S, 'husk') && huskOpen(S)) rounds(S.au.husk, () => HUSKS, x => huskCost(S, x.id), x => huskBuy(S, x.id));
}
// With the move-on switch the study without a last level waits while another can rise: a level of it takes days in the end
const studyLast = (S, id) => S.move && SB[id].last === true && studySort(S).some(x => !x.last);
// Points go into the chosen study until they run out or it is full; the rest wait, and none are lost while this seedling lives.
// n: how many levels of each study may be bought at once by the automation of the normal game. What is left goes into the study at the desk, and what would finish one more level waits for the next pulse
function studyFlow(S, n = 0){
  const L = S.life; if (S.lock === 'mind') return; const auto = S.move && autoHome(S);
  if (auto && n > 0 && L.pts > 0 && STUDIES.some(x => studyTakes(S, x.id) && studyCost(S, x.id) - S.put[x.id] <= L.pts)) rounds(n, () => studySort(S).filter((x, i, a) => !x.last || a.every(y => y.last)), x => studyCost(S, x.id) - S.put[x.id], x => {
    const c = studyCost(S, x.id) - S.put[x.id]; if (L.pts < c) return false; L.pts -= c; S.put[x.id] = 0; S.study[x.id]++; if (S.desk === x.id) S.desk = ''; return true;
  });
  if (S.move && (!studyTakes(S, S.desk) || studyLast(S, S.desk))) studyNext(S);
  while (L.pts > 0 && studyTakes(S, S.desk)) {
    const id = S.desk, need = studyCost(S, id) - S.put[id];
    if (L.pts < need) { S.put[id] += L.pts; L.pts = 0; break; } if (auto) break;
    L.pts -= need; S.put[id] = 0; S.study[id]++; if (S.move) studyNext(S); else if (autoHome(S) && !S.au.mind) { S.desk = ''; break; }   // before its automation research stops after every level, and the points wait for a tap (owner's pick, 2026-12-30)
  }
  if (L.pts > 0 && codesOpen(S)) { const x = Math.min(L.pts, CODES_P - S.codes); S.codes += x; L.pts -= x; }
}
const codesOpen = S => S.sec >= 5 && S.codes < CODES_P && !studySort(S).length;   // every study there is is full: the points go to WARDEN's kindling codes, chosen study or none
function studyNext(S){ const x = studySort(S)[0]; if (x) S.desk = x.id; }                       // the move-on switch: the cheapest level next
function choose(S, id){ if (!Object.hasOwn(SB, id) || S.lock === 'mind' || !studyOpen(S) || !added(S, SB[id]) || studyLast(S, id)) return false; if (S.desk === id) { S.desk = ''; S.move = false; } else S.desk = id; studyFlow(S); return true; }   // a second tap rests it, and moving on by itself with it
// The button for all that can be paid: whole levels, the one that needs the least first, then the cheapest study goes on with what is left. look: only counts them
function studyAll(S, look){
  if (S.lock === 'mind' || S.move || !studyOpen(S)) return 0;
  const T = look ? {...S, study:{...S.study}, put:{...S.put}, life:{...S.life}} : S, left = x => studyCost(T, x.id) - T.put[x.id]; let n = 0;
  for (;;) { const x = studySort(T).reduce((a, x) => a && left(a) <= left(x) ? a : x, null); if (!x || T.life.pts < left(x)) break; T.life.pts -= left(x); T.put[x.id] = 0; T.study[x.id]++; n++; }
  if (!look && n) { S.desk = ''; studyNext(S); studyFlow(S); }
  return n;
}
const postOpen = (S, id) => S.sec >= 4 && added(S, PB[id]);      // the listening roots come with returns
// Seedlings that are grown go to the chosen post, or to all when sharing is on, evenly but for BEHIND; without either they wait, and none is lost.
// The chosen post takes them until it is AHEAD of the emptiest one, sharing by the last return likewise; then they go where the fewest are.
const crewLast = S => POSTS.some(x => S.crewWas[x.id] > 0);      // has there been a return with K-7s at work?
function crewFlow(S, n = Infinity){   // n: how many may go now
  if (S.lock === 'gardens' || S.sec < 4) return;   // K-7s that stayed through the Eddy may wait before the Gardens are open again
  while (n-- > 0 && S.free > 0 && crewAll(S) - S.free < crewWork(S)) {
    if (!S.share && !(S.post && postOpen(S, S.post))) return;
    const open = POSTS.filter(x => postOpen(S, x.id)), few = open.reduce((a, x) => S.crew[x.id] < S.crew[a.id] ? x : a).id, lag = x => S.crew[x.id] + (x.late ? BEHIND : 0), room = id => S.crew[id] < S.crew[few] + AHEAD;
    const id = S.share ? S.asLast && crewLast(S) ? crewNext(S, open.filter(x => room(x.id))) : open.reduce((a, x) => lag(x) < lag(a) ? x : a).id : room(S.post) ? S.post : few;
    S.free--; S.crew[id]++;
  }
}
// Like the last return: the next K-7 goes to the post that is furthest behind its share of then. Without a share a post gets one only when no other has room.
function crewNext(S, list){ const want = x => S.crewWas[x.id] / (S.crew[x.id] + 1); return list.reduce((a, x) => want(x) > want(a) || (want(x) === want(a) && S.crew[x.id] < S.crew[a.id]) ? x : a).id; }
function sendTo(S, id){ if (!Object.hasOwn(PB, id) || !postOpen(S, id) || (S.lock === 'gardens' && S.post !== id)) return false; S.post = S.post === id ? '' : id; S.share = false; crewFlow(S); return true; }   // a second tap: new ones wait, also under ward-lock
function shareOut(S){ if (autoHome(S) ? !S.au.crew : S.sec < 4) return false;   /* at home also while the Gardens are closed after the Eddy */ S.share = !S.share; S.post = ''; if (!autoHome(S)) crewFlow(S); return true; }   // in the normal game they go with the pulses
// All K-7s laid out anew by the choice that stands: the chosen post, evenly, or like the last return (owner's pick, 2026-12-23). null without a choice.
// The next K-7 keeps its share of the way (0.79.0): moved to one of the posts that hurry it just before it stands up, all would else hurry it for nothing but taps.
// Moved to the listening roots just before a return and back after it they would bring more echoes for nothing but taps. So whoever is new there after a move counts from the return after next.
function crewPlan(S){ if (S.sec < 4 || !(S.share || S.post)) return null; const T = Object.assign({}, S, {crew:zero(POSTS), free:crewAll(S)}); crewFlow(T); return T.free > Math.max(0, crewAll(S) - crewWork(S)) ? null : T.crew; }
const crewMoves = (S, to) => !!to && POSTS.some(x => to[x.id] !== S.crew[x.id]);      // would laying them out anew change anything?
function moveCrew(S){
  const to = crewPlan(S), was = crewHeard(S), n = crewAll(S), need = tendReq(S); if (!crewMoves(S, to)) return false;
  S.crew = to; S.free = 0; S.free = n - crewAll(S); S.tp = Math.floor(S.tp * tendReq(S) / need); S.late = Math.max(0, to.hush - was); return true;
}
function mendBuy(S, id){
  if (!BB[id] || S.lock === 'bark' || !barkOpen(S, id) || barkDone(S, id) || S.dead < barkCost(S, id)) return false;
  S.dead -= barkCost(S, id); S.bark[id]++; return true;
}
function doReturn(S){
  if (!canReturn(S)) return 0;
  const e = echoGain(S), L = S.life;
  S.echoes += e; S.echoesAll += e; S.returns++; S.rise++;
  S.hist.unshift({n:S.returns, e, r:rings(S), ms:L.ms, sap:L.made}); S.hist.length = Math.min(S.hist.length, 20);
  if (L.made >= SECTIONS[TESSALY].at / sapU(S)) S.held = true;   // the list above forgets a life after twenty more
  if (!resting(S)) autoSpend(S);               // before the new life starts, so Pod reserve counts for it
  if (S.free < crewAll(S) && !(S.share && S.asLast && crewLast(S))) S.crewWas = Object.assign({}, S.crew);   // while they follow a return its shares stand: posts filled by those shares would drift further at every return. Where nobody stood at a post, as when the posts are left alone, there are no shares to keep, and those from before stand
  S.late = 0; endLife(S); S.life.pts = L.pts; return e;   // study points still waiting stay (owner's pick, 2026-12-30); the Eddy takes them
}
function endLife(S){
  const L = S.life;
  if (L.order.length) S.plan = S.follow && S.autoRet && autoRetOpen(S) ? keepPlan(S, L.order) : fireRests(S) ? keepCoal(S.plan, L.order) : L.order.slice();   // a life that ends without roots leaves the setup before it. Where the points of this life stand, in the order they were placed
  S.life = newLife(S); S.acc = 0;
}
// Through the Eddy: a new game, but for what the memory core keeps and what is only counted. The choices (switches, posts, speed, stored time) stay as they are.
const SHIELDED = ['big', 'at', 'ms', 'sapAll', 'deadAll', 'echoesAll', 'best', 'done', 'buds', 'pts', 'core', 'coreSec', 'winters', 'high', 'log', 'years', 'told', 'bank', 'pace', 'buy', 'due', 'run', 'follow', 'plan',
  'auto', 'autoGraft', 'autoMem', 'autoBark', 'autoRet', 'share', 'move', 'asLast', 'crewWas', 'post', 'desk', 'fixed', 'feats', 'autoHusk', 'won', 'lone', 'trial', 'beside', 'tries', 'trips', 'fast', 'autoEddy', 'autoNext', 'autoAll', 'autoCore', 'eddyBy', 'autoSite', 'au', 'lean', 'scan', 'land'];
// The rest of the save starts over. Every entry stands in one of the two lists (tests/rules.test.js), so a new one is never wiped or kept by accident.
const CLEARED = ['v', 'acc', 'returns', 'rise', 'echoes', 'sec', 'dead', 'wounds', 'wp', 'mem', 'bark', 'study', 'put', 'sp', 'fire', 'burn', 'codes', 'kindled', 'blaze', 'crew', 'late', 'free', 'tp', 'early', 'hist', 'fight', 'held', 'life', 'trip', 'lock', 'site'];
// What a time through has come to, besides its marks (owner's wish, 2026-12-24): how long it lasted, returns, the last step of the fire, core memories set, best sap, K-7s, falls of the Thorns, what was left alone.
// Everything but best and left is counted from the Eddy on anyway. set: the core memories. In the larger unit three digits would not be the three that are shown
const tripStats = (S, set = 0) => ({ms:S.ms - S.trip.from, ret:S.rise, step:S.blaze, set, best:+S.trip.best.toPrecision(S.big ? 6 : 3), k7:crewAll(S), falls:S.fight.falls, ...(S.trip.left ? {left:S.trip.left} : {})});
function doWinter(S){
  if (!winterCan(S)) return 0; leaveSite(S); const b = winterGain(S), trip = newTrip(S.ms, S.winters + 1);
  if (S.trip.from >= 0) { S.trips.unshift({n:S.trip.n, t:S.trip.t, s:tripStats(S, b)}); S.trips.length = Math.min(S.trips.length, TRIPS); }
  S.high = Math.max(S.high, yearSteps(S)); if (winterPays(S)) S.buds = Math.max(S.buds, S.blaze); S.pts += b; S.coreSec = coreSeen(S); S.winters++; endLife(S);   // endLife lays the roots of this life down as the plan
  const was = Object.assign({}, S); Object.assign(S, newGame(S.at, S.big)); SHIELDED.forEach(k => S[k] = was[k]); S.trip = trip;
  S.sec = Math.min(was.sec, keptSec(S));   // the pages kept so far stay open
  GROWTHS.forEach(x => { if (x.mem) S.mem[x.mem] = 1; });   // KEEP_GROWTHS: from the first time on
  if (S.winters >= KEEP_BARK) { S.wounds = HULL; S.bark = was.bark; }
  if (codesKept(S)) S.codes = CODES_P;
  if (S.winters >= KEEP_MIND) S.study = was.study;
  if (keeps(S, KEEP_CREW)) { S.crew = was.crew; S.free = was.free; }
  if (S.post && PB[S.post].ret && !retOpen(S)) { S.post = ''; S.share = !autoHome(S) || S.au.crew > 0; }   // its post is closed until the tenth K-7, and nine would wait: they share out
  if (keeps(S, KEEP_MEM)) MEMORY.forEach(x => { if (!x.open) S.mem[x.id] = was.mem[x.id]; });
  if (keeps(S, KEEP_FIRE)) { S.fire = FIRE_MAX; S.kindled = true; }
  hiveGone(S);
  if (keeps(S, KEEP_SITE)) S.site = was.site;   // leaveSite has paid for its steps, and it goes on from there
  if (S.desk && ((!studyFirst(S.desk) && !added(S, SB[S.desk])) || (SB[S.desk].last && S.winters < KEEP_MIND))) S.desk = '';   // points would wait for a study that is hours away
  S.life = newLife(S);   // Pod reserve may have stayed
  setFree(S); return b;
}
const hiveGone = S => { if (S.sec >= WATCH && keeps(S, KEEP_HIVE)) S.fight.g = GROUNDS.length; };   // asked when the Contested Boughs open: nothing has to be kept in the save for it
// Outgrown: what a time through would set for new steps of the fire is set at once, and everything there is to place is placed evenly
function setFree(S){
  if (!keeps(S, FREE)) return; if (S.blaze > S.buds) { S.pts += stepSum(S.blaze) - stepSum(S.buds); S.buds = S.blaze; }
  coreShare(S);
}
const studyFirst = id => !(SB[id].sec > 3) && !SB[id].ret;   // there as soon as WARDEN is

/* ----- time ----- */
// Growths that grow by themselves: the dearest one there is sap for, looking again after each. Equal prices: the higher growth.
const growAt = [];   // the prices of one round
function autoGrow(S){
  if (autoHome(S)) {
    if (!autoOn(S, 'grow')) return;
    for (let n = S.au.grow; n > 0; n--) {
      let any = false; for (let i = 0; i < GROWTHS.length; i++) growAt[i] = isOpen(S, i) ? growCost(S, i) : Infinity;
      for (;;) { let at = -1; for (let i = GROWTHS.length - 1; i >= 0; i--) if (growAt[i] <= S.life.sap && (at < 0 || growAt[i] > growAt[at])) at = i; if (at < 0) break; growAt[at] = Infinity; if (grow(S, at)) any = true; }   // what became too dear on the way is left out
      if (!any) return;
    }
    return;
  }
  for (let n = 0; n < 600; n++) {
    let at = -1, top = 0;
    for (let i = GROWTHS.length - 1; i >= 0; i--) { const c = growCost(S, i); if (c <= S.life.sap && c > top && growsSelf(S, i)) { at = i; top = c; } }
    if (at < 0) return; grow(S, at);
  }
}
// Roots that place themselves share evenly: the lowest level next, the first in the list when equal. The two that bring sap (late) begin once the others are full:
// sharing with them from the start took points from the Heartbeat and Listening roots, and orbit came 4 hours later (owner's pick, 2026-12-27).
const graftAuto = (S, id) => graftOpen(S, id) && !(id === 'coal' && fireRests(S));   // the Ember root does nothing on the lit tree until it is kindled
// The root without a last level takes only what the others have no room for: shared evenly with them it made a life of 100 to 260 points weaker (cold review of 0.51.0). It comes after the late ones.
const rootKey = (x, l) => (x.last ? 2000 : x.late ? 1000 : 0) + l;   // the lowest is next; no root has 1000 levels
const graftNext = S => GRAFTS.reduce((a, x) => graftAuto(S, x.id) && S.life.graft[x.id] < x.max && (!a || rootKey(x, S.life.graft[x.id]) < rootKey(a, S.life.graft[a.id])) ? x : a, null);
// When a root lies more than one level above the lowest (a new section brought one, or they were placed by hand), all points are shared out again,
// so taking them back and placing them again by hand gains nothing.
// Or they follow the last life (owner's pick, 2026-12-23): its points in the same order, each one that this life does not have yet.
// Points it has no place for wait for the player, and what the player places is part of what the next life follows (owner, 2026-12-24).
// While the lit tree waits for the codes the switch leaves the Ember root out. Its places in the plan stay, so that it finds them again after the kindling (cold review of 0.22.0).
function keepCoal(plan, order){
  const o = order.slice(); if (!o.includes('coal')) plan.forEach((id, i) => { if (id === 'coal') o.splice(i, 0, id); });
  return o.slice(0, ORDER_MAX);
}
// By herself she returns as early as she can, and a life that short would cut the order a little more each time. While that is on, the order only grows (owner's pick, 2026-12-24):
// what this life had no points for stays behind what it placed, and a root it had not opened keeps its places.
function keepPlan(S, order){
  const n = {}; order.forEach(id => { n[id] = (n[id] || 0) + 1; }); const shut = id => !n[id] && !graftAuto(S, id), left = Object.assign({}, n);
  const o = order.concat(S.plan.filter(id => !shut(id) && !(left[id]-- > 0))); S.plan.forEach((id, i) => { if (shut(id)) o.splice(i, 0, id); });
  return o.slice(0, ORDER_MAX);
}
// The root without a last level comes after every other place of the order, or points taken back from the others, or meant for a root still shut, would go into it for good (cold review of 0.51.0)
function planNext(S){
  const left = Object.assign({}, S.life.graft); let end = null, shut = false;
  for (const id of S.plan) {
    if (left[id] > 0) { left[id]--; continue; } if (S.life.graft[id] >= GB[id].max) continue;
    if (!graftAuto(S, id)) shut = shut || !GB[id].last; else if (GB[id].last) end = GB[id]; else return GB[id];
  }
  return shut ? null : end;
}
// Extra points wait for the player, but once every other root is full they go into the one without a last level (owner's pick "Into the Plumb root by themselves", 2026-12-25). n: at most so many points in all
function plumbRest(S, n){ if (graftPts(S) >= 1 && graftOpen(S, 'below') && GRAFTS.every(x => x.last || S.life.graft[x.id] >= x.max)) while (graftAll(S) < n && graft(S, 'below')); }
// Choosing to follow lays the roots out anew, as if it had been so from the start of this life. Switched on while they follow (keep), what was placed past the last life's order stays as far as there are points.
function layRoots(S, keep){
  if (!S.autoGraft || S.lock === 'roots') return; const n = resting(S) || autoHome(S) ? graftAll(S) : Infinity;   // while automatic buying rests, only the points already placed move. In the normal game too: the others come with the pulses
  if (!(S.follow && S.plan.length)) { if (n === Infinity) shareRoots(S); return; }
  if (keep && resting(S)) return;   // the pulse after the rest lays what the order still lacks
  freeCoal(S); const was = S.life.order, seen = zero(GRAFTS); clearGrafts(S); followPlan(S, n); plumbRest(S, n);
  if (keep) was.forEach(id => { if (++seen[id] > S.life.graft[id]) graft(S, id); });
}
function followRoots(S, on){ if (S.follow === on) return; S.follow = on; layRoots(S); }   // the choice that already stands moves nothing
const planDone = {order:null, n:0, plan:null, open:0};   // the plan had nothing more to give for this state: points can wait for hours, and asking at every pulse made a week away take twice as long
// The tree was lit in this life: the Ember root's points are free again, all others stay, and the plan keeps its places for the kindling
function freeCoal(S){
  if (!GRAFTS.some(x => S.life.graft[x.id] && !graftAuto(S, x.id))) return;
  const was = S.life.order, count = l => l.filter(id => id === 'coal').length, more = count(was) - count(S.plan);
  if (more > 0) S.plan = S.plan.concat(Array(more).fill('coal')).slice(0, ORDER_MAX);
  clearGrafts(S); was.forEach(id => graftAuto(S, id) && graft(S, id));
}
function followPlan(S, n){
  const L = S.life; let open = 0; for (let i = 0; i < GRAFTS.length; i++) if (graftAuto(S, GRAFTS[i].id)) open += 1 << i;
  if (planDone.order === L.order && planDone.n === L.order.length && planDone.plan === S.plan && planDone.open === open) return;
  freeCoal(S);
  for (; n > 0 && graftPts(S) >= 1; n--) { const x = planNext(S); if (!x) { Object.assign(planDone, {order:L.order, n:L.order.length, plan:S.plan, open}); return; } graft(S, x.id); }
}
function shareRoots(S){
  if (S.lock === 'roots') return; const home = autoHome(S);   // there: one to each root and level of the automation. Points only laid out anew go at once
  if (S.follow && S.plan.length) {
    if (!home) { followPlan(S, Infinity); plumbRest(S, Infinity); return; } if (graftPts(S) < 1 && !GRAFTS.some(x => S.life.graft[x.id] && !graftAuto(S, x.id))) return;
    const most = graftAll(S) + S.au.roots * GRAFTS.filter(x => graftAuto(S, x.id)).length; followPlan(S, most - graftAll(S)); plumbRest(S, most); return;
  }
  let low = Infinity, top = 0, stray = false, n = 0; const was = graftAll(S);   // one round over the list: this runs on every pulse
  for (const y of GRAFTS) { const l = S.life.graft[y.id], may = graftAuto(S, y.id); if (may) n++; if (l && rootKey(y, l) > top) top = rootKey(y, l); if (!may) { if (l) stray = true; } else if (l < y.max && rootKey(y, l) < low) low = rootKey(y, l); }
  if (low < Infinity && (top > low + 1 || stray)) clearGrafts(S);
  for (let x, m = home ? was + S.au.roots * n - graftAll(S) : Infinity; m-- > 0 && graftPts(S) >= 1 && (x = graftNext(S));) graft(S, x.id);
}
// What a bar that has filled carries over: never more than this pulse brought, so nothing carries over while a pulse counts once,
// also when an upgrade has just made the bar shorter.
const over = (have, need, K) => Math.min(have - need, K - 1);
// One second of the watch
function watchTick(S, auto){
  const W = S.fight; if (W.rest > 0) { W.rest--; return; }
  const f = foeNow(S), hp = thorn(S, 'hp'), mend = thorn(S, 'mend'); if (W.eh <= 0 || W.eh > f.hp) W.eh = f.hp; if (W.hp <= 0 || W.hp > hp) W.hp = hp;
  W.eh -= thorn(S, 'atk');
  if (W.eh <= 0) {
    W.eh = 0; W.husk += f.husk; W.all += f.husk; W.kills++; W.xp += f.xp;
    while (W.xp >= thornXp(W.lv)) { W.xp -= thornXp(W.lv); W.lv++; }
    if (++W.k >= PACK) { W.k = 0; if (++W.st >= WAVES) { W.st = 0; W.g++; S.won = Math.max(S.won, W.g); } }
    if (hiveLoose(S)) { W.hp = 0; }
    if (auto) spendHusks(S);
    if (hiveLoose(S)) return;
  }
  W.hp = Math.min(hp, W.hp - f.atk + mend);
  if (W.hp <= 0) { W.falls++; W.st = W.k = W.hp = W.eh = 0; W.rest = REST; }
}
// ----- the ground -----
// Its pages are there at home, once the houses have been folded into seeds: SEEDS_MS after this time through came to orbit, so that `homes`, where they begin to grow, is behind her
const SEEDS_MS = 300000, seedsReady = S => S.trip.from < 0 || (S.trip.t[MARKS - 1] > 0 && S.ms - S.trip.from - S.trip.t[MARKS - 1] >= SEEDS_MS);
const seedsLeft = S => S.trial !== '' || S.told.seeds || !crossed(S) || !arrived(S) || S.trip.from < 0 || !S.trip.t[MARKS - 1] ? 0 : Math.max(0, S.trip.from + S.trip.t[MARKS - 1] + SEEDS_MS - S.ms);   // how long until the way down opens: the bar at the top counts it down (0.74.0)
const groundOpen = S => farOpen(S) && (S.land.n > 0 || !!S.told.seeds);
const landed = S => S.site.y > 0;
// The first time she lands where and when the player says. After the Eddy she comes down by herself, once she is at Tessaly again with sap enough for orbit in one life
const canLand = S => farOpen(S) && !landed(S) && crossed(S) && hiveLoose(S) && (S.land.n === 0 ? arrived(S) && groundOpen(S) : S.life.made >= ORBIT / sapU(S));
function land(S, place){
  if (!PLACES.some(x => x.id === place) || !canLand(S)) return false;
  S.land.place = place; S.land.n++; S.site = newSite(1, Math.floor(S.ms / 1000)); return true;
}
const groundV = powers(GROUND_V), gV = (S, id) => groundV(S.land.core[id]), upV = powers(SITE_UP), upHalf = powers(Math.sqrt(SITE_UP)), siteG = powers(SITE_G), siteSG = powers(SITE_SG), wildG = powers(WILD_G), siteG2 = powers(SITE_G2), wildG2 = powers(WILD_G2), moreV = powers(SITE_MORE);
const treeV = powers(SITE_TREE);
const buildOpen = (S, i) => landed(S) && BUILDS[i].from <= S.site.y && (i === 0 || S.site.lv.tree > 0);
const buildMax = S => ROOM * S.site.y;                                             // so many of each kind have room this year
const buildCost = (S, i) => { const {id, a, p} = BUILDS[i], l = S.site.lv[id], c = SITE_P * (p ? p * siteG2(l) : siteG(Math.min(l, SITE_OLD)) * siteG2(Math.max(0, l - SITE_OLD))); return [a[0] * c, S.site.y < 2 ? 0 : a[1] * c, a[2] * c]; };   // crystals are found from the second year on
const buildSecs = (S, i, v = gV(S, 'grow') * moreV(S.site.lv.nursery)) => Math.max(1, Math.ceil(SITE_S / v * siteSG(S.site.lv[BUILDS[i].id]) / Math.sqrt(1 + S.site.y)));
const attuned = (S, i) => S.land.att[i];
// From the second year on every kind plants itself, also before it is attuned (owner's pick, 2026-12-29: like every automation, it comes one step later than what it does). In the first year, and in each new game on the ground, a hand is needed.
// Once open it stays through the Eddy: a time through that left the second year behind has paid for all steps of the first. S.autoSite is the switch; it is on from the start and stands in the save only when it is off
const siteAutoOpen = S => S.land.n > 0 && (S.site.y > 1 || S.land.best >= STEPS);
const plantsSelf = (S, i) => attuned(S, i) || (S.autoSite && siteAutoOpen(S));
const siteWork = S => 8 + 4 * S.site.y;                                            // K-7s who gather
// Forage, crystals and wood a second. Her wood hangs on the length of her best sap alone, so a player far ahead can't skip the ground
function siteRates(S){
  const W = S.site, h = siteWork(S), two = W.y > 1, all = treeV(W.lv.tree) * moreV(W.lv.hall);
  return [all * gV(S, 'forage') * h / (two ? 3 : 2) * .24 * upV(W.lv.store), two ? all * gV(S, 'crystal') * h / 3 * .1 * upV(W.lv.well) : 0, all * gV(S, 'wood') * .7 * logSap(S, S.best) / 234 * upHalf(W.lv.store + W.lv.well)];
}
function plantSite(S, i){
  if (!BUILDS[i] || !buildOpen(S, i)) return false;
  const W = S.site, id = BUILDS[i].id, c = buildCost(S, i); if (W.left[id] > 0 || W.lv[id] >= buildMax(S) || W.forage < c[0] || W.crystal < c[1] || W.wood < c[2]) return false;
  W.forage -= c[0]; W.crystal -= c[1]; W.wood -= c[2]; W.left[id] = buildSecs(S, i); return true;
}
const siteFull = S => BUILDS.every((x, i) => x.from > S.site.y || S.site.lv[x.id] >= buildMax(S));
const wildLeft = S => WILD * S.site.y - S.site.wild;                               // fights still to come this year
// How the wildlife looks by what it knows of the guard, and the looks that have been met (S.land.looks, a bit for each; owner's pick, 2026-12-29). all: from the third year on, once it knows every way alike
// The order is what the bits in a save go by: a new look goes at the end
const LOOK_IDS = ['none', 'reach', 'wall', 'snare', 'all'];
function lookOf(S){ const m = S.site.met, b = Math.max(...m), near = b - Math.min(...m) < .1; return b < .05 || near && S.site.wild < WILD / 2 ? 'none' : S.site.y > 2 && near ? 'all' : LOOK_IDS[m.indexOf(b) + 1]; }
const seeLook = S => { S.land.looks |= 1 << LOOK_IDS.indexOf(lookOf(S)); };
const DUSK_MS = 3600000;   // so long after the site is whole the forest comes again
const siteDone = S => S.site.y >= GROUND_YEARS && siteFull(S) && wildLeft(S) <= 0;
const wildHp = S => WILD_HP * wildG(Math.min(S.site.wild, WILD_OLD)) * wildG2(Math.max(0, S.site.wild - WILD_OLD));
const guardV = S => { const m = S.site.met, i = STANDS.findIndex(x => x.id === S.land.stand); return 1 - LEARN * (i < 0 ? (m[0] + m[1] + m[2]) / 3 : m[i]); };   // what the wild has left of the Thorns' strength
const guardPow = S => gV(S, 'guard') * treeV(S.site.lv.tree) * upV(S.site.lv.hedge) * Math.pow(1 + S.site.xp, THORN_XP) * guardV(S);
function setStand(S, id){ if (id && !STANDS.some(x => x.id === id)) return false; S.land.stand = id; return true; }
// One second on the ground is one step (owner, 2026-12-29: half the steps needed, in place of two at once)
function siteTick(S, auto){
  const W = S.site, r = siteRates(S); W.forage += r[0]; W.crystal += r[1]; W.wood += r[2];
  for (let i = 0; i < BUILDS.length; i++) {
    const id = BUILDS[i].id; if (W.left[id] > 0 && --W.left[id] === 0 && ++W.lv[id] >= ATTUNE) S.land.att[i] = true;
    if (auto && W.left[id] === 0 && plantsSelf(S, i)) plantSite(S, i);
  }
  if (wildLeft(S) > 0) {
    W.hit += guardPow(S); const n = STANDS.findIndex(x => x.id === S.land.stand);
    for (let i = 0; i < STANDS.length; i++) W.met[i] += ((n < 0 ? 1 / STANDS.length : +(i === n)) - W.met[i]) / LEARN_S;
    if (W.hit >= wildHp(S)) { W.hit = 0; W.wild++; W.xp += Math.pow(1.1, W.wild); }
  }
  if (W.y < GROUND_YEARS && wildLeft(S) <= 0 && siteFull(S)) W.y++;
}
// Every whole second since the last pulse, as at the Watch. In a stray turning the normal game rests, and so does the ground
function siteRun(S, hold){
  if (S.land.n > 0 && !landed(S) && canLand(S)) land(S, S.land.place);
  if (!landed(S)) return; const W = S.site, now = Math.floor(S.ms / 1000); let n = now - W.s; W.s = now;
  for (; n > 0 && !siteDone(S); n--) { siteTick(S, !hold); if (W.wild > 0 && W.hit === 0 || n === 1 && W.wild > 0) seeLook(S); }
  if (!W.q && siteDone(S)) W.q = Math.max(1, S.ms);
}
// How far the site has come, in steps: STEPS for every year behind it, and of this year by what has been planted and stands
function siteSteps(S){
  if (!landed(S)) return 0; const W = S.site; let have = 0, all = 0;
  BUILDS.forEach(x => { if (x.from <= W.y) { const was = x.from < W.y ? ROOM * (W.y - 1) : 0; all += buildMax(S) - was; have += Math.max(0, W.lv[x.id] - was); } });   // a kind that is new this year has all of its room still to grow
  return STEPS * (W.y - 1) + Math.floor(STEPS * have / all);
}
const groundGain = S => Math.max(0, stepSum(siteSteps(S)) - stepSum(S.land.best));    // ground memories the Eddy would set now
function leaveSite(S){ S.land.pts += groundGain(S); S.land.best = Math.max(S.land.best, siteSteps(S)); }   // the site itself goes with everything the Eddy clears, until KEEP_SITE
const groundCost = (S, id) => S.land.core[id] + 1;
function groundPlace(S, id){ if (!GROUND.some(x => x.id === id) || S.land.pts < groundCost(S, id) || S.land.core[id] >= CORE_MAX) return false; S.land.pts -= groundCost(S, id); S.land.core[id]++; return true; }
function groundShare(S){ let n = 0; for (;;) { const x = GROUND.reduce((a, b) => S.land.core[b.id] < S.land.core[a.id] ? b : a); if (!groundPlace(S, x.id)) return n; n++; } }

// Every whole second of S.ms since the last pulse, so time cut into pieces of any size gives the same fight
function watch(S, hold){
  if (!watchOpen(S)) return; const W = S.fight, now = Math.floor(S.ms / 1000), auto = !hold && !autoHome(S) && S.autoHusk && autoHuskOpen(S);
  let n = W.s < 0 ? 0 : now - W.s; W.s = now;
  if (auto && n > 0) spendHusks(S);   // also what was saved up before the switch, or while buying rested
  for (; n > 0 && !hiveLoose(S); n--) for (let q = practised(S) ? PRACTISED : 1; q > 0 && !hiveLoose(S); q--) { watchTick(S, auto); if (!practised(S)) break; }   // on a ground never won before a second is one blow again, also in the second it begins
}
// The marks of this time through, looked at after every pulse, and what was left alone on the way
function markTrip(S){
  const p = S.trip; if (S.life.made >= ORBIT / sapU(S)) p.sap = true; if (S.life.made > p.best) p.best = S.life.made; if (p.from < 0 || madeIt(S)) return;
  const on = [S.sec >= ACT1, S.kindled, crossed(S), hiveLoose(S), crossed(S) && p.sap && hiveLoose(S) && mapped(S)];
  on.forEach((x, i) => { if (x && !p.t[i]) { p.t[i] = Math.max(1, S.ms - p.from); if (!S.fast[i] || p.t[i] < S.fast[i]) S.fast[i] = p.t[i]; } });
  if (madeIt(S) && p.open) { p.left = LONE.map(x => x.id).filter(id => whole(S, id)); p.left.forEach(id => { if (!S.lone.includes(id)) S.lone.push(id); }); S.lock = ''; }   // done, or let go: the lock has no more use
}
// A pulse counts K times, worked out in one step: what it makes is what there was at its start, times K.
// hold: nothing buys itself on this pulse; what is there waits for the next one that may
// Each switch turns itself on in the pulse it opens in (owner's pick, 2026-12-27), once for each game: after that it stands as the player leaves it. The Eddy's (S.autoEddy) does so too since 0.100.0 (owner, 2026-12-29), on the way to the first Tessaly. The one for the next turning (S.autoNext) starts off: it decides where she goes.
// Those a turning gets from the core stand as at home. After the Eddy studies and K-7s wait for their sections again, and that is no opening. Asked at every pulse, so it is a number with a bit for each
const switchesOpen = S => autoHome(S) ? 0 : (autoGraftOpen(S) ? 1 : 0) + (autoBarkOpen(S) ? 2 : 0) + (studyOpen(S) || S.winters > 0 || brings(S, 'mind') ? 4 : 0) + (S.sec >= 4 || S.winters > 0 || brings(S, 'gardens') ? 8 : 0)
  + (autoMemOpen(S) ? 16 : 0) + (autoRetOpen(S) ? 32 : 0) + (autoHuskOpen(S) ? 64 : 0);
function switchOn(S, was){
  const now = switchesOpen(S) & ~was; if (!now) return;
  if (now & 1) S.autoGraft = true; if (now & 2) S.autoBark = true; if (now & 4) S.move = true; if (now & 8 && !S.post) S.share = true;
  if (now & 16) S.autoMem = true; if (now & 32) S.autoRet = true; if (now & 64) S.autoHusk = true;
}
function pulse(S, hold){
  const L = S.life, K = pulseN(S), open = switchesOpen(S); let kin = false;
  watch(S, hold); siteRun(S, hold);
  if (!hold) autoGrow(S);
  meetFeats(S);   // after the growths that buy themselves, so buying by hand meets none sooner
  if (!hold && S.autoGraft && (autoHome(S) ? S.au.roots > 0 : autoOpen(S))) shareRoots(S);
  const ring = ringMult(S), mult = growMult(S);   // the same for every growth, so worked out once
  for (let i = GROWTHS.length - 1; i > 0; i--) if (L.n[i]) L.n[i - 1] = Math.min(1e300, L.n[i - 1] + K * (L.n[i] * GROWTHS[i].rate * ring * mult));   // as in makes
  const inc = K * makes(S, 0); L.sap += inc; L.made += inc; S.sapAll += inc;
  if (L.sap > 1e300) L.sap = 1e300; if (L.made > 1e300) L.made = 1e300; if (S.sapAll > 1e300) S.sapAll = 1e300;
  L.pulses += K;
  while (L.made >= sapReq(S, L.sr) && L.sr < 500) L.sr++;
  while (L.pulses >= PULSE_SUM[L.pr + 1]) L.pr++;
  if (L.made > S.best) S.best = L.made;
  if (S.sec >= 2) {   // the shortest wound takes 10 pulses and a pulse can count hundreds of times, so one pulse can finish many
    const need = woundPulses(S.bark.hands); S.wp += K;
    if (S.wp >= need) { const q = Math.min(Math.floor(S.wp / need), Math.ceil(K / need)), d = q * woundYield(S); S.wp = over(S.wp, q * need, K); S.wounds += q; S.dead += d; S.deadAll += d; if (!hold) autoSpend(S); }
  }
  if (S.sec >= 4 && crewAll(S) < crewMax(S)) { const need = tendReq(S); S.tp += K; if (S.tp >= need) { S.tp = over(S.tp, need, K); S.free++; } }
  if (S.free > 0) crewFlow(S, S.share && autoHome(S) ? S.au.crew : Infinity);   // at every pulse: once the ward-lock is lifted those who waited go to work, also when no more can grow
  if (studyOpen(S)) { S.sp += K; if (S.sp >= STUDY_P) { const q = Math.min(Math.floor(S.sp / STUDY_P), Math.ceil(K / STUDY_P)); S.sp = over(S.sp, q * STUDY_P, K); L.pts += q * studyGain(S); } studyFlow(S, S.au.mind); }   // with many levels of the core, or groups finished, one pulse can fill it more than once, as at the Bark
  const was = S.sec;
  while (S.sec < SECTIONS.length - 1) { const n = SECTIONS[S.sec + 1]; if ((L.made < n.at / sapU(S) && !(L.pulses >= n.pulses) && !(n.id === 'tessaly' && S.held)) || (n.hull && !hullOk(S)) || (n.act && !S.kindled) || (n.id === 'tessaly' && (!hiveLoose(S) || (S.winters < TIMES && !hasCrossed(S))))) break; S.sec++; }
  if (scanning(S)) S.scan = Math.min(SCAN_ALL, S.scan + pulseMs(S));
  if (S.sec > was && was < WATCH) hiveGone(S);
  if (burning(S)) {
    const lit = S.blaze; S.burn += K * fireGain(S);
    while (burning(S) && S.burn >= fireReq(S)) { S.burn -= fireReq(S); if (fireLit(S)) S.blaze++; else S.fire++; }
    if (!burning(S)) S.burn = 0;
    if (S.blaze > lit) setFree(S);
  }
  if (fireRests(S) && S.codes >= CODES_P) { S.kindled = true; kin = true; }
  switchOn(S, open); if (!hold && autoHome(S)) homeSpend(S);
  if ((S.sec > was || kin) && !hold) autoSpend(S);   // a new section can put something new up for sale
  if (S.sec >= 3) S.done = true;
  if (S.trial !== '' && shareOf(S, 'roots') < 1) growthsOpen(S);   // there no placing opens them
  markTrip(S);
  if (!S.big && arrived(S)) bigSap(S);   // also a game that was in orbit before there was a larger unit
}
// Play ms milliseconds. Whole pulses only; the rest waits in S.acc.
// see: an object for stored time, which stops at something new (owner's pick, 2026-12-27). Then see.left holds the time that was not played, and see.sec the section that opened, or 0 for returns
function advance(S, ms, hold, see){
  ms = Math.max(0, Math.round(ms)); let left = ms, n = 0;
  if (S.pts > 0 || S.blaze > S.buds) setFree(S);   // a game that had been through often enough before 0.42.0
  for (;;) {
    const p = pulseMs(S), want = Math.max(0, p - S.acc);
    if (left < want) { S.acc += left; S.ms += left; S.life.ms += left; break; }
    left -= want; S.ms += want; S.life.ms += want; S.acc = 0; const was = see && S.trial === '' ? firsts(S) : Infinity;   // a turning won brings the normal game back, and nothing in it is new
    const ret = S.autoRet, by = S.autoEddy; pulse(S, hold); n++;   // ret, by: a switch that turned itself on in this pulse waits for the next, so the Echo root, new with it, gets its points before the first return, and the Long Dark has been there before the Eddy comes
    if (S.trial !== '' && arrived(S)) trialDone(S);   // what is left of the time goes to the normal game, or to the next turning
    else if (!hold && by === S.autoEddy && eddyGoes(S)) { doWinter(S); placeAll(S); }   // before a return: the life ends either way, and the Eddy takes the echoes too
    else if (ret && S.autoRet && !hold && S.lock !== 'grafts' && !echoRest(S) && autoRetOpen(S)) doReturn(S);   // returns by themselves, as soon as they can (owner's pick, 2026-12-24). Under ward-lock echoes can't be spent, so a return would only throw a life away
    if (S.trial === '' && firsts(S) > was) { see.left = left; see.sec = firsts(S) - was > 1 ? coreSeen(S) : 0; break; }
  }
  return n;
}
// The challenges. Both games are in one save, and only the open one runs; time passing is the open one's. Changing between them is as if one were saved and the other loaded.
const trialOpen = S => S.trial === '' && (arrived(S) || S.lone.length > 0 || Object.keys(S.tries).length > 0);
// What the first turning won brings (owner's pick, 2026-12-25): inside every later one the Eddy (S.autoEddy) and husks (S.autoHusk) can go by themselves. 
// The normal game is asked, because a round doesn't count the others of its own part (counts). The two switches are one choice for both games, so whoever is laid away gets it too
const turnWon = S => Object.keys(mainOf(S).tries || {}).length > 0, turnSelf = S => S.trial !== '' && turnWon(S);
// In the normal game the same switch works from the Long Dark until she has reached Tessaly once (owner's pick, 2026-12-26). From then on going back is the player's choice alone. No turning can be won before that, so the switch never means both at once.
const homeSelf = S => autoHas(S, 'eddy') && !hasCrossed(S) && (winterOpen(S) || S.winters > 0), eddySelf = S => turnSelf(S) || homeSelf(S);
// A part's first round won brings its switch along into every later turning, on or off as it stands at home (owner's pick, 2026-12-25). With the one for Roots all growths buy themselves from the first Rootlet on
const BRINGS = {roots:'autoGraft', bark:'autoBark', mind:'move', grafts:'autoMem', gardens:'share'};
const brings = (S, page) => S.trial !== '' && !!(mainOf(S).tries || {})[page + '1'];
// Where the core goes on to by itself (S.autoNext): the first of NEXT that is open and not won yet. In each round the Gardens come first and WARDEN last (owner's pick, 2026-12-28), one order for all three: of all 120
// it takes the least time in the last two rounds. By the order of the page the last of a round took 1.7 h where the first took 15.6. The list on the page stays by parts
const NEXT_PAGES = ['gardens', 'roots', 'bark', 'grafts', 'mind'], NEXT = [1, 2, 3].flatMap(r => NEXT_PAGES.map(p => TRIALS.find(x => x.page === p && x.round === r))).concat(TRIALS.filter(x => !x.page));
const nextTurn = S => NEXT.find(x => !S.tries[x.id] && roundOpen(S, x.id));
// From orbit on she goes back at home only by an order: S.eddyBy steps of the fire past the furthest the core has been paid for, one of EDDY_BY (owner's pick, 2026-12-29). It starts at 0, off: it is an entry of its own,
// because S.autoEddy is mostly on by then, from the way to Tessaly or for the turnings. Once core memories set themselves (FREE) there is nothing left for it
const EDDY_BY = [0, 3, 6, 10];
const orderOpen = S => S.trial === '' && hasCrossed(S) && arrived(S) && !keeps(S, FREE);
const orderOn = S => S.eddyBy > 0 && orderOpen(S);
const eddyGoes = S => (S.autoEddy && eddySelf(S) || S.eddyBy > 0 && S.blaze >= S.buds + S.eddyBy && orderOn(S)) && winterDue(S) && winterGain(S) > 0;
function setOrder(S, n){ if (!EDDY_BY.includes(n) || !orderOpen(S)) return false; S.eddyBy = n; if (n) placeAll(S); return true; }
function placeAll(S){ coreShare(S); if (S.land.pts > 0) groundShare(S); }   // the Eddy by itself: what it sets places itself, footholds too
function turnSwitch(S, k, on){ S[k] = on; if (S.beside.length && turnWon(S)) S.beside[0][k] = on; }
const mainOf = S => S.trial !== '' && S.beside.length ? S.beside[0] : S;   // the normal game, whichever of the two is open
// g takes the place of the game in S, which stays the same object. Time away that is not used up yet goes along with the player
function takeUp(S, g, rest){
  const o = {at:S.at, run:S.run + g.run, due:S.due + g.due, ...(!S.pace && {pace:0})}, was = rest ? [plain(Object.assign({}, S, {run:0, due:0, pace:1, beside:[]}))] : [];
  Object.keys(S).forEach(k => delete S[k]); Object.assign(S, g, o, {beside:was});
}
const roundOpen = (S, id) => TI[id].needs.every(k => S.tries[k] !== undefined);
const counts = (id, k) => id !== k && !(TI[id].page && TI[k].page === TI[id].page);   // does k, once won, count inside the challenge id?
function beginTrial(S, id, lean = S.lean){
  if (!Object.hasOwn(TI, id) || !trialOpen(S) || !roundOpen(S, id) || S.beside.length || !Object.hasOwn(LB, lean)) return false;
  S.lean = lean;
  const g = newGame(S.at), page = TI[id].page; g.trial = id; g.lean = lean;   // of all that has been won, the rewards of the other pages count in it, and nothing else. With several parts struck all of it does, but for what this very challenge brought
  g.bank = S.bank; S.bank = 0;   // there is one store of stored time, and it is always with the open game (owner's pick, 2026-12-27)
  g.lone = S.lone.filter(x => x !== page); for (const k in S.tries) if (counts(id, k)) g.tries[k] = Object.assign({}, S.tries[k], {news:false});
  const at = k => { const x = AUTOS.find(y => y.sw === k); return !S.au[x.id] || S[k]; };   // a switch whose automation was never bought at home says nothing: there it is on
  if (turnWon(S)) { g.autoEddy = S.autoEddy; g.autoHusk = S.autoHusk; g.autoNext = S.autoNext; }
  for (const p in BRINGS) if (S.tries[p + '1']) g[BRINGS[p]] = at(BRINGS[p]);
  if (S.tries.grafts1) g.autoRet = at('autoRet');   // Grafts bring two: echoes and returns
  takeUp(S, g, true); return true;
}
// Until 0.73.0 a turning could be put on hold, with the normal game open and a store of time in each. Such a save opens inside the turning, and joinStores makes one store of the two (owner's pick, 2026-12-27)
function changeGame(S){
  if (!S.beside.length) return false; takeUp(S, fromSave(S.beside[0], true), true);
  if (turnWon(S)) S.autoHusk = S.beside[0].autoHusk = S.autoHusk || S.beside[0].autoHusk;   // before 0.46.0 a turning had this switch off until its own Tessaly, whatever it was at home
  return true;
}
function joinStores(S){ if (!S.beside.length || !S.beside[0].bank) return; const x = S.beside[0].bank; S.beside[0].bank = 0; joinBank(S, x); }
function goHome(S){ const bank = S.bank; takeUp(S, fromSave(S.beside[0], true), false); joinBank(S, bank); }   // the challenge ends here, and the stored time comes home with the core
function giveUp(S){
  if (S.trial === '' || !S.beside.length) return false;
  goHome(S); return true;
}
// Orbit: all core memories set in it, with those one more time through the Eddy would set, go to the normal game, as far as they are more than in the best try so far
function trialDone(S){
  const id = S.trial, set = coreSum(S) + S.pts + winterGain(S), ms = S.ms, eddy = S.winters, buy = S.buy; goHome(S);
  const w = S.tries[id] || {n:0, set:0, ms:Infinity, eddy:0}, pay = Math.max(0, set - w.set);
  if (!turnWon(S)) { if (!S.au.eddy) S.autoEddy = true; if (!S.au.husk) S.autoHusk = true; }   // the two switches it brings start on, also when neither automation was bought at home
  S.pts += pay; S.tries[id] = {n:w.n + 1, set:Math.max(w.set, set), ms:Math.min(w.ms, ms), eddy:w.eddy + eddy, pay, last:ms, news:true};
  setFree(S); if (orderOn(S)) placeAll(S); const x = S.autoNext && nextTurn(S); if (x && beginTrial(S, x.id)) S.buy = buy;   // the switch for automatic buying holds on, because nobody may be there to set it. The win is told of from the normal game's list, also while the next one runs
}
// Stored time (owner's pick, 2026-12-23). What is put aside waits, up to BANK_MAX; returns what did not fit.
function storeTime(S, ms){ const x = Math.min(Math.max(0, Math.round(ms)), Math.max(0, BANK_MAX - S.bank)); S.bank += x; return Math.max(0, Math.round(ms)) - x; }
// 20 comes with the Ember Crown, 50 with the first time through the Eddy, which leaves both open (owner's pick, 2026-12-24)
// PACE_FREE (0.102.0, owner's pick, behind a hidden switch): every speed from the start, and none takes from the store. It belongs to the device, so no save holds it
let PACE_FREE = false;
const paceOpen = (S, p) => PACE_FREE || p <= 10 || S.winters > 0 || (p <= 20 && S.sec >= 5);
// Time stored in a challenge goes home with the core. The larger of the two stores is never cut, so what an older game had past the limit stays
function joinBank(S, ms){ const x = Math.min(S.bank, ms); S.bank = Math.max(S.bank, ms); storeTime(S, x); }
// A pace of 0 is Pause (0.104.0, owner's pick, 2026-12-30): she stands still, and the time that passes goes into the store. Builds before it read 0 as 1
const paceMay = (S, p) => p === 0 || PACES.includes(p) && paceOpen(S, p) && (p === 1 || PACE_FREE || S.bank > 0);
function setPace(S, p){ if (!paceMay(S, p)) return false; S.pace = p; return true; }
function freePace(on, S){ if (S && PACE_FREE && !on) S.pace = Math.min(S.pace, 1); PACE_FREE = on; }   // S: the open game, once there is one. Off, the speed is 1×: a free speed never goes on from the store unasked
// Play ms milliseconds of the open game. Only the extra speed takes from the stored time; when that is gone the speed is 1 again.
// While stored time runs, the buying switch decides whether anything buys itself.
// slow: a pop-up is open, so nothing comes from the store; the switch still holds, or what was saved up would be spent meanwhile
const resting = S => S.pace > 1 && !S.buy;
// Stored time stops when a section opens that never was open before, and when returns open for the first time: the player may want to see it, and until 0.74.0 the switches that come then stayed off for the rest.
// Only in the normal game, and not while buying rests, when no switch does anything
const firsts = S => coreSeen(S) * 2 + (S.winters > 0 || S.returns > 0 || retOpen(S) ? 1 : 0);
function flow(S, ms, slow, see = {}){   // see: as in advance
  if (!S.pace) { storeTime(S, ms); return 0; }   // paused, also behind a pop-up. What the store has no room for is gone, and she still stands
  ms = Math.max(0, Math.round(ms)); const hold = resting(S), fast = S.pace > 1, free = PACE_FREE, more = ms * (S.pace - 1), x = slow ? 0 : free ? more : Math.min(S.bank, more); if (!free) { S.bank -= x; if (!S.bank) S.pace = 1; }
  const n = advance(S, ms + x, hold, fast && !hold ? see : null); if (see.left === undefined) return n;
  const back = Math.min(x, see.left); if (!free) S.bank += back; S.pace = 1; return n + advance(S, see.left - back, hold);   // the extra part goes back into the store, and time that really passed is played
}
// Time away waits in S.due while the question about it is open, and in S.run while it is being played at once. Both are in the save,
// so closing the game at any moment loses none of it and gives none twice.
function keepDue(S){ const lost = storeTime(S, S.due); S.due = 0; S.pace = Math.min(S.pace, 1); return lost; }
function useDue(S){ useTime(S, S.due); S.due = 0; }
function useTime(S, ms){ S.run += Math.min(ms, AWAY_MAX); }
function useBank(S, ms = S.bank){ const x = Math.min(S.bank, Math.max(0, Math.round(ms))); S.run += x; S.bank -= x; S.pace = 1; }
function putBack(S){ const x = S.run; S.bank += x; S.run = 0; return x; }   // stored time that stopped or was paused. Above BANK_MAX too: all of it was there before
function runTime(S, ms, hold, see){ const x = Math.min(S.run, ms); S.run -= x; advance(S, x, hold, see); if (see && see.left) S.run += see.left; }

/* ----- saves ----- */
const num = (v, d = 0, max = 1e300) => typeof v === 'number' && isFinite(v) && v >= 0 ? Math.min(v, max) : d;
const int = (v, d = 0, max = 1e9) => Math.floor(num(v, d, max));
// Repairs for saves in which a fault left wrong amounts, the oldest first: {id, when:(S, o) => is it such a save?, fix:(S, o) => put it right}, o being the save as it was read.
// Each save is asked once, and S.fixed keeps the ids, asked with a yes or a no: so nothing is put right twice, and a later game that happens to look the same is left alone.
// A new game holds every id from the start. A safety copy or a text from before a repair doesn't, so it is asked when it comes back.
// fix adds or takes away the difference the fault made and never sets an amount: the save may have grown since, or come from an older build. An id is never used again.
// A build before 0.32.0 drops S.fixed when it saves, so when has to say no to a game that was put right already.
const REPAIRS = [];
function repair(S, o){
  const had = Array.isArray(o.fixed) ? o.fixed.filter(x => typeof x === 'string').slice(0, 200) : [];
  for (const x of REPAIRS) if (!had.includes(x.id)) { if (x.when(S, o)) x.fix(S, o); had.push(x.id); }
  S.fixed = had;
}
function fromSave(o, inner, by){   // inner: it is the game at rest beside another, by: the build that wrote both. Takes any parsed JSON; returns a clean state, or null when it isn't a save
  if (!o || typeof o !== 'object' || !Number.isInteger(o.v) || o.v < 1 || o.v > VERSION || !o.life || typeof o.life !== 'object' || !o.mem) return null;
  const is = typeof o.trial === 'string' && Object.hasOwn(TI, o.trial), big = o.big === true || o.v === 3 || (o.v >= 7 && !is); if (big && o.v < 7) o = widen(o);   // 3, and 7 and later for the normal game, say it also where the word is lost
  const S = newGame(0, big), pick = (list, src, dst) => list.forEach(x => dst[x.id] = int((src || {})[x.id], 0, topLv(S, x)));
  S.lone = Array.isArray(o.lone) ? LONE.map(x => x.id).filter(id => o.lone.includes(id)) : Object.hasOwn(o, 'lone') || !Array.isArray(o.log) ? [] : LONE.map(x => x.id).filter(id => o.log.includes(LI[id].log)); if (Array.isArray(o.lone) && Array.isArray(o.log) && o.log.includes(LI.gardens.log) && !S.lone.includes('gardens')) S.lone.push('gardens');   // 0.35.0 writes the list without this one   // the last levels hang on it, so it comes first. An older build drops the list when it saves, and the Ship log still has it
  // The other game comes first. A challenge without its normal game, or two games of a kind, is a damaged save: a safety copy takes its place. A normal game without a readable challenge goes on alone
  const b = !inner && Array.isArray(o.beside) && o.beside.length ? fromSave(o.beside[0], true, o.by) : null;
  if (!inner && (is ? !b || b.trial !== '' : b && b.trial === '')) return null;
  S.trial = is ? o.trial : ''; if (b) S.beside = [plain(b)];
  if (o.tries && typeof o.tries === 'object') for (const x of TRIALS) { const t = o.tries[x.id]; if (t && typeof t === 'object' && !(is && !counts(S.trial, x.id))) S.tries[x.id] = {n:Math.max(1, int(t.n)), set:int(t.set), ms:int(t.ms, 0, 1e15), eddy:int(t.eddy), pay:int(t.pay), last:int(t.last, 0, 1e15), news:t.news === true}; }
  if (is) S.lone = S.lone.filter(id => id !== TI[S.trial].page);
  ['at', 'ms', 'echoes', 'echoesAll', 'dead', 'deadAll', 'best', 'sapAll'].forEach(k => S[k] = num(o[k]));
  ['returns', 'wounds', 'wp', 'acc'].forEach(k => S[k] = int(o[k], 0, k === 'wounds' ? 1e15 : 1e9));   // wounds: with every turning won a game passes a billion cuts after about 490 h
  S.sec = int(o.sec, 0, SECTIONS.length - 1); S.done = !!o.done; S.autoGraft = !!o.autoGraft; S.autoMem = !!o.autoMem; S.autoBark = !!o.autoBark; S.autoRet = !!o.autoRet; S.autoEddy = o.autoEddy === true; S.autoNext = o.autoNext === true; S.autoAll = o.autoAll === true; S.autoCore = o.autoCore === true; S.autoSite = o.autoSite !== false; S.lean = typeof o.lean === 'string' && Object.hasOwn(LB, o.lean) ? o.lean : is ? '' : LEAN_1; S.eddyBy = !is && EDDY_BY.includes(o.eddyBy) ? o.eddyBy : 0;   // before 0.47.0 there was no autoNext, before 0.46.0 no autoEddy, before 0.30.0 no autoRet: off
  // rise: returns since the Eddy (before 0.27.0, since the last wintering), for the rings the next one needs. Before 0.26.0 there was none, and the need rose by 0.3 a return: such a game stands at the last step that asks no more than that
  const old26 = !Object.hasOwn(o, 'rise'); const old29 = !Object.hasOwn(o, 'core'); if (!S.big && S.best >= (old26 ? 1e160 : old29 ? 1e173 : ORBIT)) S.best = Math.max(S.best, ORBIT);   // orbit took less before 0.26.0 and before 0.29.0: who had made it keeps that half of the arrival
  if (old26) while (needAt(S.rise + 1) <= NEED_BASE + Math.floor(0.3 * S.returns + 1e-9)) S.rise++; else S.rise = int(o.rise, 0, S.returns);
  if (S.returns > 0 && S.sec < 1) S.sec = 1;   // returned before 0.5.0, when a return did not open the Galleries yet
  pick(MEMORY, o.mem, S.mem); pick(BARK, o.bark, S.bark); pick(STUDIES, o.study, S.study); if (!farOpen(S)) S.mem.lasting = S.study.sum = 0;
  STUDIES.forEach(x => { let p = num((o.put || {})[x.id]); if (x.last && farOpen(S)) while (S.study[x.id] < x.max && p >= studyCost(S, x.id)) { p -= studyCost(S, x.id); S.study[x.id]++; }   // points paid in at a price that has fallen since (0.77.0) buy their levels, or they would be cut
    S.put[x.id] = studyFull(S, x.id) || (x.orbit && !farOpen(S)) ? 0 : p < studyCost(S, x.id) ? p : studyCost(S, x.id) - 1; });
  // Before 0.27.0 there was wintering: its buds are the core memories now, and its winters don't count as times through the Eddy. Before 0.24.0 there was neither.
  const old27 = !Object.hasOwn(o, 'high'); S.buds = !old27 || o.kindled === true ? int(o.buds, 0, BLAZE_MAX) : 0; S.winters = old27 ? 0 : int(o.winters);
  if (old29) oldCore(S, o); else { S.pts = int(o.pts, 0, 1e9); S.coreSec = int(o.coreSec, 0, SECTIONS.length - 1); CORE.forEach(x => S.core[x.id] = int((o.core || {})[x.id], 0, CORE_MAX)); }
  S.fire = S.sec >= 5 ? int(o.fire, 0, FIRE_MAX) : 0; S.kindled = fireLit(S) && o.kindled === true; S.codes = S.kindled || codesKept(S) ? CODES_P : S.sec >= 5 ? Math.min(num(o.codes) * (old26 ? CODES_P / 3e10 : 1), CODES_P) : 0; S.blaze = S.kindled ? int(o.blaze, 0, BLAZE_MAX) : 0;   // before 0.22.0 there was no kindling: the lit tree waits for the codes
  S.burn = !burning(S) ? 0 : Math.min(num(o.burn), fireReq(S) * (1 - 1e-9));
  S.desk = typeof o.desk === 'string' && Object.hasOwn(SB, o.desk) && (!SB[o.desk].orbit || farOpen(S)) ? o.desk : ''; S.move = !!o.move; S.sp = int(o.sp, 0, STUDY_P - 1);
  POSTS.forEach(x => S.crew[x.id] = int((o.crew || {})[x.id], 0, TEND_MAX)); S.free = int(o.free, 0, crewMax(S)); for (let over = S.trial === '' ? 0 : crewAll(S) - S.free - crewWork(S); over > 0; over--) { S.crew[POSTS.reduce((m, x) => S.crew[x.id] > S.crew[m.id] ? x : m).id]--; S.free++; }   // more at posts than this turning allows, because an update cut its share (0.77.0): the fullest posts send them to the beds
  { const was = int((o.crew || {}).hush, 0, TEND_MAX); S.late = Math.max(0, S.crew.hush - was + int(o.late, 0, was)); }   // before 0.28.0 none was ever moved. Those sent to the beds just now are the new ones first, as when they are moved (moveCrew)
  S.tp = int(o.tp, 0, 1e9); S.post = typeof o.post === 'string' && Object.hasOwn(PB, o.post) ? o.post : ''; S.share = !!o.share; if (S.share) S.post = '';
  S.asLast = !!o.asLast; POSTS.forEach(x => S.crewWas[x.id] = int((o.crewWas || {})[x.id], 0, TEND_MAX));   // before 0.23.0 no return kept them
  if (!S.kindled) S.sec = Math.min(S.sec, ACT1);
  S.early = S.kindled && (o.early === true || !Object.hasOwn(o, 'early'));
  if (S.kindled && !Object.hasOwn(o, 'early')) while (S.sec < SECTIONS.length - 1 && S.best >= (SECTIONS[S.sec + 1].was || SECTIONS[S.sec + 1].at)) S.sec++;   // kindled in 0.22.0: what an earlier life has already made opens its sections at once
  S.high = int(o.high, 0, (VOYAGE - YEAR_0) / YEAR_STEP);
  S.bank = int(o.bank, 0, BANK_WAS + BANK_MAX); S.pace = paceMay(S, o.pace) ? o.pace : 1; S.buy = o.buy !== false; S.due = int(o.due, 0, 1e12); S.run = int(o.run, 0, 28 * 86400000);   // before 0.20.0 there was none: nothing stored, buying on
  if (!Object.hasOwn(o.bark || {}, 'ledger') && !S.returns && !(Array.isArray(o.log) && o.log.includes('auto'))) S.autoGraft = false;   // 0.3.0 and 0.3.1 saved it on before anyone could see a switch
  autoFrom(S, o);
  S.fight = fightFrom(S, o.fight); S.autoHusk = !!o.autoHusk && (S.trial !== '' || autoHuskOpen(S) || turnWon(S));   // a turning may be read without its normal game beside it, which knows whether the switch is there
  const ids = a => Array.isArray(a) ? a.filter(x => typeof x === 'string' && Object.hasOwn(GB, x) && (!GB[x].orbit || farOpen(S))).slice(0, ORDER_MAX) : [];
  S.follow = !!o.follow; S.plan = ids(o.plan);   // saves from 0.8.0 to 0.20.0 have none until the next return; older ones kept the same list under the same name
  S.log = Array.isArray(o.log) ? o.log.filter(x => typeof x === 'string').slice(0, 200) : [];
  if (!o.crew) S.log = S.log.filter(k => k !== 'gardens');   // before 0.7.0 the gardens were only a closed door: their opening is told again
  if (!Object.hasOwn(o, 'fire')) S.log = S.log.filter(k => k !== 'ember');   // the same for the Ember Crown before 0.9.0
  if (!Object.hasOwn(o, 'codes')) S.log = S.log.filter(k => k !== 'lit');   // before 0.22.0 the lit tree was the end: it is told again, with WARDEN's codes
  if (!Object.hasOwn(o, 'fight')) S.log = S.log.filter(k => k !== 'tessaly');   // before 0.25.0 there was no way on from there: it is told again, with the switch for husks and the way into orbit
  if (old27) S.log = S.log.filter(k => !/^winter/.test(k));   // the Eddy took the place of wintering: it is told from the start
  const old = !Object.hasOwn(o.bark || {}, 'ledger');   // from before 0.8.0
  if (old && !retOpen(S)) S.log = S.log.filter(k => k !== 'ready');   // returns came first then: that they open is told again
  S.log.forEach(k => S.told[k] = 1);
  if (o.years && typeof o.years === 'object') for (const k of S.log) if (Object.hasOwn(o.years, k) && Number.isInteger(o.years[k]) && o.years[k] >= 0 && o.years[k] <= (VOYAGE - YEAR_0) / YEAR_STEP) S.years[k] = o.years[k];   // before 0.88.0 there were none: logYears works those out
  S.scan = S.told.orbit || S.big || (!Object.hasOwn(o, 'scan') && crossed(S) && hiveLoose(S) && S.best >= ORBIT / sapU(S)) ? SCAN_ALL : Math.min(num(o.scan), SCAN_ALL);   // who was in orbit before there was a chart has been past all of it, also before the story told so
  S.hist = Array.isArray(o.hist) ? o.hist.slice(0, 20).filter(h => h && typeof h === 'object').map(h => ({n:int(h.n), e:num(h.e), r:int(h.r), ms:num(h.ms), sap:num(h.sap)})) : [];
  S.held = o.held === true || S.hist.some(h => h.sap >= SECTIONS[TESSALY].at / sapU(S));   // before 0.32.0 only the list knew
  // Before 0.33.0 there were none. Whoever has reached the Heartwood has met all of the first twenty on the way, whoever has been through the Eddy every one; the rest shows on the next pulse
  S.feats = (Array.isArray(o.feats) ? o.feats.filter((x, i, a) => typeof x === 'string' && Object.hasOwn(FI, x) && a.indexOf(x) === i) : S.winters > 0 ? FEATS.slice(0, 24) : S.sec >= 3 ? FEATS.slice(0, 20) : []).map(x => x.id || x);
  const L = S.life = newLife(S), l = o.life;
  L.sap = num(l.sap); L.made = num(l.made); L.ms = num(l.ms); L.pts = num(l.pts); L.pulses = int(l.pulses, 0, 1e12); L.sr = int(l.sr, 0, 500); L.pr = int(l.pr, 0, 100);
  L.pulses = Math.max(L.pulses, PULSE_SUM[L.pr]);   // rings closed under the amounts before 0.3.1 stay; pulses beyond them count towards the next ones
  while (L.pulses >= PULSE_SUM[L.pr + 1]) L.pr++;
  GROWTHS.forEach((x, i) => { L.n[i] = num((l.n || [])[i]); L.b[i] = int((l.b || [])[i], 0, S.big ? 3000 : 1500); });   // 1e300 sap buys 1,465 Rootlets, 1.3e600 buys 2,935
  L.order = []; ids(l.order).forEach(id => { if (L.graft[id] < GB[id].max && L.order.length < rootMay(S)) { L.graft[id]++; L.order.push(id); } });
  tripFrom(S, o); groundFrom(S, o, inner ? by : o.by);
  growthsOpen(S);   // points placed in an older build count as well
  repair(S, o); if (!inner) { if (S.trial === '' && S.beside.length) changeGame(S); joinStores(S); } return S;
}
// Before 0.29.0 each core memory gave the same four things and had no place, and four things made of husks helped Selene. Such a game gets every place it needs to have at least
// what they gave: sap, the fire, pulses, study points and how often a pulse counts. It had reached the sections its highest year says.
function oldCore(S, o){
  const up = (o.fight && typeof o.fight === 'object' && o.fight.up) || {}, l = (id, max) => int(up[id], 0, max), n = S.buds, put = (id, f) => { S.core[id] = Math.min(CORE_MAX, Math.ceil(f / Math.log(CB[id].per) - 1e-9)); }, high = int(o.high, 0, (VOYAGE - YEAR_0) / YEAR_STEP);
  put('sap', n * Math.log(10) + l('husk', 10) / 10 * Math.log(1000)); put('fire', n * Math.log(1.5) + l('gland', 10) / 10 * Math.log(3));
  put('pulse', n * Math.log(1.2)); put('study', n * Math.log(1.4) + l('lantern', 10) / 10 * Math.log(100)); S.core.nerve = l('nerve', 5);
  S.coreSec = n || S.winters ? Math.min(SECTIONS.length - 1, Math.max(WINTER, ACT1 + Math.floor((high - 18) / LEG))) : 0;
}
// Before 0.35.0 no time through the Eddy was timed: the one a save stands in goes by untimed, and nothing can be left alone in it
function tripFrom(S, o){
  const lefts = a => Array.isArray(a) ? {left:LONE.map(x => x.id).filter(id => a.includes(id))} : {}, stats = s => ({ms:int(s.ms, 0, 1e15), ret:int(s.ret), step:int(s.step, 0, BLAZE_MAX), set:int(s.set), best:num(s.best), k7:int(s.k7), falls:int(s.falls), ...lefts(s.left)});
  const times = a => Array.from({length:MARKS}, (_, i) => int(Array.isArray(a) ? a[i] : 0, 0, 1e15)), p = o.trip, best = Math.max(S.life.made, ...S.hist.map(h => h.sap));   // no best was kept before 0.36.0: the lives in the list know, and sap that a life made enough for orbit
  S.won = Math.max(S.fight.g, S.told.orbit || S.told.loose ? GROUNDS.length : S.told.clear ? HIVE : 0, int(o.won, 0, GROUNDS.length));   // before 0.35.0 the Ship log knows how far the Thorns have ever come
  if (p && typeof p === 'object' && !Array.isArray(p)) { const at = num(p.from, -1); S.trip = {from:at < 0 ? -1 : Math.min(at, S.ms), n:int(p.n), open:p.open === true && at >= 0, rooted:p.rooted !== false || S.life.order.length > 0, sap:p.sap === true, t:times(p.t), best:Math.max(num(p.best), best, p.sap === true ? ORBIT / sapU(S) : 0), ...lefts(p.left)}; }
  else S.trip = Object.assign(newTrip(-1, S.winters, false, true), {best});
  S.trips = Array.isArray(o.trips) ? o.trips.slice(0, TRIPS).filter(x => x && typeof x === 'object').map(x => Object.assign({n:int(x.n), t:times(x.t)}, x.s && typeof x.s === 'object' && !Array.isArray(x.s) ? {s:stats(x.s)} : {})) : []; S.fast = times(o.fast);
  S.lock = typeof o.lock === 'string' && Object.hasOwn(LI, o.lock) && !S.lone.includes(o.lock) && loneOpen(S) ? o.lock : '';
}
// The fight in a save: before 0.25.0 there was none, and a game already past the Contested Boughs begins it on its next pulse
function fightFrom(S, o){
  const W = newFight(); if (!watchOpen(S) || !o || typeof o !== 'object') return W;
  HUSKS.concat(OLD_HUSKS).forEach(x => W.up[x.id] = int((o.up || {})[x.id], 0, x.max));
  W.g = int(o.g, 0, GROUNDS.length); W.lv = int(o.lv, 0, 500); ['husk', 'all'].forEach(k => W[k] = num(o[k])); ['falls', 'kills'].forEach(k => W[k] = int(o[k]));
  W.xp = Math.min(num(o.xp), thornXp(W.lv) * (1 - 1e-9));
  if (W.g < GROUNDS.length) { W.st = int(o.st, 0, WAVES - 1); W.k = int(o.k, 0, PACK - 1); W.hp = num(o.hp); W.eh = num(o.eh); W.rest = int(o.rest, 0, REST); }
  const now = Math.floor(S.ms / 1000); W.s = num(o.s, -1) < 0 ? -1 : Math.max(now - 10, int(o.s, 0, now));   // never more than the seconds of one pulse
  return W;
}
// The ground in a save. Only the normal game from orbit on has one
// Builds before 0.100.0 took two steps a second and needed twice as many: what they left under way, a building or a fight, counts half, so it takes as long as it would have. A save says who wrote it (signed); one that does not is taken as it is (a site from 0.60.0 to 0.62.0: at most one fight is won sooner)
const twoSteps = by => { const m = /^0\.(\d+)\./.exec(by); return !!m && +m[1] < 100; };
function groundFrom(S, o, by){
  const l = o.land, w = o.site, W = S.site, was = twoSteps(by) ? 2 : 1; if (!farOpen(S) || !l || typeof l !== 'object') return;
  const L = S.land; L.n = int(l.n); L.place = !L.n ? '' : PLACES.some(x => x.id === l.place) ? l.place : PLACES[0].id; L.stand = STANDS.some(x => x.id === l.stand) ? l.stand : '';
  L.pts = int(l.pts); L.best = int(l.best, 0, STEPS * GROUND_YEARS); GROUND.forEach(x => { L.core[x.id] = int((l.core || {})[x.id], 0, CORE_MAX); }); if (Array.isArray(l.att)) L.att = BUILDS.map((x, i) => l.att[i] === true);
  L.looks = L.n ? int(l.looks, 0, (1 << LOOK_IDS.length) - 1) : 0;
  if (!L.n || !crossed(S) || !w || typeof w !== 'object' || !int(w.y)) return;
  W.y = int(w.y, 0, GROUND_YEARS); BUILDS.forEach((x, i) => { if (!buildOpen(S, i)) return; W.lv[x.id] = int((w.lv || {})[x.id], 0, buildMax(S)); if (W.lv[x.id] >= ATTUNE) L.att[i] = true; W.left[x.id] = W.lv[x.id] < buildMax(S) ? int(Math.ceil(num((w.left || {})[x.id]) / was), 0, buildSecs(S, i, 1)) : 0; });   // one under way keeps the time it was planted with, also when Quick grain has been placed since
  ['forage', 'crystal', 'wood', 'xp', 'hit'].forEach(k => { W[k] = num(w[k]); }); W.hit /= was; W.wild = int(w.wild, 0, WILD * W.y); if (Array.isArray(w.met)) W.met = STANDS.map((x, i) => num(w.met[i], 0, 1)); if (siteDone(S) && int(w.q)) W.q = int(w.q, 1, Math.max(1, S.ms)); if (!L.looks && W.wild > 0) { L.looks = 1; seeLook(S); }   // before 0.97.0 no look was kept: the first one, and today's
  const now = Math.floor(S.ms / 1000); W.s = Math.max(now - 10, int(w.s, 0, now));   // never more than the seconds of one pulse
}
// A number that broke (NaN, or past what a number can hold) is written into a save as null and would come back as 0 without a word.
// holes names every place where that has happened, in a running game or in a save that was read; none is the rule.
function holes(o){
  const out = []; (function walk(v, at, deep){ if (v == null || (typeof v === 'number' && !isFinite(v))) out.push(at); else if (typeof v === 'object' && deep < 6) for (const i of Object.keys(v)) walk(v[i], at ? at + '.' + i : i, deep + 1); })(o, '', 0); return out;
}
const newerSave = o => !!o && typeof o === 'object' && Number.isInteger(o.v) && o.v > VERSION && !!o.life && typeof o.life === 'object';   // written by a later version of the game: whole, only not for this one
// Safety copies: the newest is remade after 5 minutes, and hands what it held to the next one once that is half an hour old, and so on to 2 hours.
// So they never all hold the same moment. at: when each was made (NaN: there is none yet). Gives how many of them move now, from the newest on.
const COPY_AGE = [300000, 1800000, 7200000];
function copyShift(now, at){ let n = 0; while (n < COPY_AGE.length && !(now >= at[n] && now - at[n] < COPY_AGE[n])) n++; return n; }
// A game as it is saved. What only a few games have is left out of all the others, so that these stay byte for byte what older builds write
const trialV = S => Math.max(4, ...[S.trial, ...Object.keys(S.tries || {})].map(id => !id ? 4 : !TI[id].page ? 6 : TI[id].round > 1 ? 5 : 4));   // the oldest save version that knows them all: 5 came with 0.39.0, 6 with 0.41.0
const hasLand = S => !!S.land && S.land.n > 0;
const lateLand = S => hasLand(S) && (S.site.y > 2 || S.land.best > 2 * STEPS || BUILDS.some((x, i) => x.from > 2 && S.land.att[i]));   // past the second year: 0.61.0 would cut such a site back to its second year without a word, so it must see a later version
function plain(S){
  const wide = S.big || S.beside.some(b => b.big), known = S.trial !== '' || S.beside.length > 0 || Object.keys(S.tries).length > 0, o = Object.assign({}, S, {v:lateLand(S) || S.beside.some(lateLand) ? 9 : hasLand(S) || S.beside.some(hasLand) ? 8 : wide ? 7 : known ? Math.max(trialV(S), ...S.beside.map(trialV)) : 2}); delete o.told; if (!S.big) delete o.big; if (!S.scan || S.big || S.log.includes('orbit')) delete o.scan; if (!hasLand(S)) { delete o.land; delete o.site; }
  if (o.land && !S.land.looks) { o.land = {...S.land}; delete o.land.looks; }
  if (!Object.keys(S.years).length) delete o.years; if (S.trial === '') delete o.trial; if (!S.beside.length) delete o.beside; if (!known) delete o.tries; if (!S.autoEddy) delete o.autoEddy; if (!S.autoNext) delete o.autoNext; if (!S.autoAll) delete o.autoAll; if (!S.autoCore) delete o.autoCore; if (!S.eddyBy) delete o.eddyBy; if (S.autoSite) delete o.autoSite; if (S.trial !== '') delete o.au; if (S.lean === (S.trial === '' ? LEAN_1 : '')) delete o.lean; o.mem = {...S.mem}; for (const k of LATE_MEM) if (!o.mem[k]) delete o.mem[k]; if (!S.life.graft.below) { o.life = {...S.life, graft:{...S.life.graft}}; delete o.life.graft.below; } for (const k of ['study', 'put']) if (!S[k].sum) { o[k] = {...S[k]}; delete o[k].sum; } return JSON.parse(JSON.stringify(o));
}
function toSave(S){ return JSON.stringify(plain(S)); }
function signed(S){ return JSON.stringify({...plain(S), ...(PACE_FREE && S.pace && {pace:1}), by:BUILD}); }   // what the screen writes, copies and shares. by: the version that wrote it. Loading drops it; it says where a save has come from, and twoSteps goes by it. A free speed is written as 1×, so another slot or device never runs it from the store
// The steps at which the moments of one look are told, kept in S.years. y: the step of the entry before them
// at stands for when it happened, as long as that isn't past now. A moment without at takes this step, or that of the entry before it when a later step was first reached in the same look: then nothing says on which side of it it came.
// What comes before a waking in the same look was still told in the life before it, so there the furthest step ever is the limit
function keepYears(S, out, y){
  const now = Math.min((VOYAGE - YEAR_0) / YEAR_STEP, yearSteps(S)); let fire = S.told.gift45 && !out.some(b => b.id === 'gift45');
  out.forEach((b, i) => {
    if (b.id === 'gift45') fire = true;
    const later = out.slice(i + 1), wakes = !fire && later.some(x => x.back);
    if (b.back && !fire) y = /^winter\d$/.test(b.id) ? wakeSteps({...S, trial:'-', winters:+b.id.slice(6)}) : wakeSteps(S);
    else if (b.at) y = Math.min(wakes ? Math.max(S.high, now) : now, Math.max(b.at, y));
    else if (!wakes && !later.some(x => x.at > y)) y = now;
    S.years[b.id] = y;
  });
}
// The year of each entry in the Ship log, in the log's order. at on a story moment is the number of steps it is told at; a moment told later
// (a return after the fire has begun) takes the year of the entry before it, so the years never run backwards. One told before its step, as a return
// in a game from before 0.8.0, takes the year of the entry before it too: so no year lies past this one, and none moves once it is shown (cold review).
// Waking from the Eddy (back on a moment) is told in year 240 again, and the entries after it go on from there.
// All this is only for entries told before 0.88.0 (owner's pick, 2026-12-28): since then S.years keeps the step of each as it is told.
function logYears(S){
  let y = YEAR_0; const now = Math.min(VOYAGE, YEAR_0 + YEAR_STEP * Math.max(S.high, yearSteps(S)));
  let fire = false;   // once the core keeps the fire as well (gift45), a turning stays in year 480, and back leads nowhere
  return S.log.map(id => { if (id === 'gift45') fire = true; if (Object.hasOwn(S.years, id)) return y = YEAR_0 + YEAR_STEP * S.years[id]; const b = STORY.find(x => x.id === id), at = b ? YEAR_0 + YEAR_STEP * (b.at || 0) : 0; if (b && b.back && !fire) y = YEAR_0; else if (at > y && at <= now) y = at; return y; });
}
// Beats that are due now and not told yet; marks them told
function tell(S){
  const out = [], was = S.log.length;   // was: how many entries there were before this look
  STORY.forEach(b => { if (!S.told[b.id] && b.when(S, was)) { S.told[b.id] = 1; S.log.push(b.id); if (b.in && S.trial !== '' && S.beside.length) mainOf(S).log.push(b.id); out.push(b); } });   // in: the normal game's log keeps it
  if (out.length) keepYears(S, out, ((logYears({...S, log:S.log.slice(0, was)}).at(-1) || YEAR_0) - YEAR_0) / YEAR_STEP); return out;
}
