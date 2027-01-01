const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path');
const {R, play} = require('../tools/bot.js');
const ALL = R.FEATS.map(x => x.id).slice(0, 24);   // what an older save past the Eddy proves: the feats of 0.33.0. Those of 0.44.0 and 0.45.0 are met on the next pulse
const none = (S, o) => ({won:o.fight ? o.fight.g : 0, lone:[], lock:'', trip:{...R.newTrip(-1, S.winters, false, true), best:Math.max(S.life.made, ...S.hist.map(x => x.sap))}, trips:[], fast:[0, 0, 0, 0, 0]});   // what a save from before 0.35.0 gets: nothing timed, nothing left alone
const rt = S => R.fromSave(JSON.parse(R.toSave(S)));
const bare = S => { const o = JSON.parse(R.toSave(S)); for (const g of [o, ...(o.beside || [])]) delete g.au; return o; };   // the save without the automations bought with sap (0.103.0), which no fixture before v2-autos.json has: what an older game gets of them is looked at on its own
// 0.108.0: both orders are kept in place of the choices of before. A digit for each K-7: those that stand there, and those of the last return, one to each post in turn
const LED_POSTS = R.POSTS.map(x => x.id), turns = c => { const n = LED_POSTS.map(id => (c || {})[id] || 0); let o = ''; while (n.some(x => x > 0)) n.forEach((x, i) => { if (x > 0) { n[i]--; o += i; } }); return o; };
const led = o => { o = structuredClone(o); for (const g of [o, ...(o.beside || [])]) { if (!('posted' in g)) { g.posted = turns(g.crew); g.postPlan = turns(g.crewWas); } for (const k of ['post', 'follow', 'asLast', 'crewWas']) delete g[k]; } return o; };
test('a save loads back exactly, at every stage', () => {
  for (const h of [0, 0.05, 0.5, 1.4, 3.5, 6, 9]) { const S = play('open', {maxH:h, goal:5}).state; R.tell(S); assert.deepEqual(JSON.parse(R.toSave(rt(S))), JSON.parse(R.toSave(S)), h + ' h'); }
});
test('a loaded save plays on exactly like the one that was never saved', () => {
  const a = play('open', {maxH:1.4}).state, b = rt(a); R.advance(a, 3600e3); R.advance(b, 3600e3); assert.deepEqual(JSON.parse(R.toSave(b)), JSON.parse(R.toSave(a)));
});
// 0.77.0 (owner's pick "3B. Ladder rises, all eight"): what an older fixture is once loaded. Points paid into The remainder at 1e20 for the first level buy the levels they pay for at 1e15, and none is lost;
// a turning under way in one of the last eight keeps the levels its smaller share allows, and its K-7s past that go from the posts to the beds
const cheaper = o => { o = structuredClone(o); const p = o.put && o.put.sum; if (!p) return o; let n = o.study.sum || 0, x = p; while (x >= 1e15 * 10 ** n) { x -= 1e15 * 10 ** n; n++; } o.put.sum = x; if (n) o.study.sum = n; return o; };
const PAIR_NOW = {study:{flow:2, form:2, recall:2, tempo:1, grain:2, nurse:2, hearth:1, steady:0}, crew:{sapline:3, beds:3, hush:4, breach:4, desk:4}, free:62}, harder = o => o.trial === 'mindgardens' ? Object.assign(structuredClone(o), structuredClone(PAIR_NOW)) : o;
test('old saves still load (add a fixture with every new save version)', () => {
  const d = path.join(__dirname, 'fixtures'), f = fs.readdirSync(d).filter(x => x.endsWith('.json')); assert.ok(f.length >= 2);
  for (const x of f) { const raw = JSON.parse(fs.readFileSync(path.join(d, x), 'utf8')), S = R.fromSave(raw), o = harder(cheaper(raw)); assert.ok(S, x); if (x === 'v4-back.json') { assert.equal(S.trial, 'roots1', 'one on hold opens inside'); R.changeGame(S); } for (const k of ['returns', 'echoes', 'wounds', 'sec']) assert.deepEqual(S[k], o[k], x + ' ' + k); for (const k of ['mem', 'bark', 'study', 'put', 'crew']) for (const i in S[k]) if ((x !== 'v2-eddy.json' || i !== 'tier4') && (x !== 'v2-roots.json' || i !== 'tier2')) assert.equal(S[k][i], (o[k] || {})[i] || 0, `${x} ${k} ${i}`); for (const k of ['mem', 'bark']) for (const i in o[k]) assert.ok(i in S[k], i); for (const k of ['desk', 'move', 'sp']) assert.deepEqual(S[k], k in o ? o[k] : k === 'desk' ? '' : k === 'move' ? false : 0, x + ' ' + k); assert.equal(S.life.pts, o.life.pts || 0); assert.deepEqual([S.free, S.tp, S.share, S.posted, S.postPlan], [o.free || 0, o.tp || 0, !!o.share, 'posted' in o ? o.posted : turns(S.crew), 'postPlan' in o ? o.postPlan : turns(o.crewWas)], x); }
});
test('both orders and the automations earned in a stray turning go through a save, there and at home (0.108.0)', () => {
  const o = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'v9-orders.json'), 'utf8')), S = R.fromSave(o), H = S.beside[0]; assert.equal(S.trial, 'gardens1');
  assert.deepEqual([S.posted, S.postPlan, S.plan, S.life.order], [o.posted, '4412', ['sapwood', 'beat', 'deep', 'deep', 'echo', 'mend'], o.life.order]); assert.deepEqual([S.au.roots, S.au.crew, S.au.grow, S.au.mem], [2, 1, 0, 0]);
  assert.deepEqual([H.postPlan, H.plan], ['0123401234', ['deep', 'sapwood', 'beat', 'deep', 'echo', 'sapwood']]); assert.ok(H.au.grow > 0, 'those at home stay'); assert.deepEqual(rt(S), S);
  assert.deepEqual(S.life.order, S.plan.slice(0, 4)); const T = rt(S); S.coreSec = 10; R.pulse(S); assert.deepEqual(S.life.order, S.plan, 'and the order goes on where it was, two at a pulse');
  const all = T.life.order.length + 2; R.pulse(T); assert.deepEqual([T.plan, T.life.order.length], [[], all], 'since 0.110.0 a root open for the first time in this turning and without a place has all laid anew, and no point is lost');
});
test('more than a thousand Rootlets, as on the way to orbit, stay bought', () => { const S = R.newGame(0); S.life.b[0] = 1465; assert.equal(rt(S).life.b[0], 1465); });
test('things that are not saves are refused', () => { for (const x of [null, 1, 'x', [], {}, {v:1}, {v:99, life:{}, mem:{}}, {v:0, life:{}, mem:{}}]) assert.equal(R.fromSave(x), null); });
test('a tampered save comes back clean', () => {
  const o = JSON.parse(R.toSave(play('open', {maxH:1}).state)); Object.assign(o, {echoes:-5, dead:'<b>', sec:77, log:['wake', {}, '<img>'], hist:[{n:'<x>'}, null]}); o.life.n = [null, 'a', NaN]; o.life.order = Array(400).fill('beat'); o.life.sap = 1e999;
  const S = R.fromSave(o); assert.equal(S.echoes, 0); assert.equal(S.dead, 0); assert.equal(S.sec, 5); assert.equal(S.hist[0].n, 0); assert.ok(S.life.graft.beat <= 10); assert.ok(R.graftPts(S) >= 0);
  R.advance(S, 600e3); assert.ok(isFinite(S.life.sap));
});
test('broken counts are rounded down, never up', () => { const o = JSON.parse(R.toSave(R.newGame(0))); o.returns = 2.7; o.mem.sap = 1.9; const S = R.fromSave(o); assert.equal(S.returns, 2); assert.equal(S.mem.sap, 1); });
// A save from 0.37.0 to 0.51.0 as this build writes it: the same amounts in the unit of now, 2^332 times larger, and version 7. All others stay as they are
const now = o => { o = structuredClone(o); const k = 2 ** -332, turn = g => { for (const [x, i] of [[g, 'best'], [g, 'sapAll'], [g.life, 'sap'], [g.life, 'made'], [g.trip, 'best'], ...g.hist.map(h => [h, 'sap']), ...g.trips.filter(t => t.s).map(t => [t.s, 'best'])]) x[i] *= k; g.v = 7; }; if (o.v >= 7) return o; const b = o.beside && o.beside[0]; if (o.big) turn(o); if (b && b.big) turn(b); if (b && (o.big || b.big)) o.v = 7; if (b && o.big) b.v = b.big ? 7 : b.v; return o; };
test('every save version there has been has a fixture', () => {
  const d = path.join(__dirname, 'fixtures'), v = new Set(fs.readdirSync(d).filter(x => x.endsWith('.json')).map(x => JSON.parse(fs.readFileSync(path.join(d, x), 'utf8')).v)); for (let i = 1; i <= R.VERSION; i++) assert.ok(v.has(i), 'version ' + i);
});
test('each game keeps its own automation choice through a save, whatever the log says', () => {
  for (const log of [[], ['auto']]) for (const v of [true, false]) {
    const S = R.newGame(0); S.returns = 3; S.log = log; S.autoGraft = S.autoMem = S.autoBark = v; const T = rt(S); assert.deepEqual([T.autoMem, T.autoBark], [v, v]);
    assert.equal(T.autoGraft, v);
  }
});
test('names every object carries are no grafts: such a save loads and plays on', () => {
  const o = JSON.parse(R.toSave(R.newGame(0))); Object.assign(o, {returns:5, sec:1, log:['auto'], autoGraft:false}); o.life.sr = 4; o.life.order = ['constructor', 'toString', ['deep']];
  const S = R.fromSave(o); assert.deepEqual(S.life.order, []); R.advance(S, 1e4); assert.equal(R.graftPts(S), 4);
});
test('a life from before pulse rings filled from 0 keeps its rings and never shows an overfull one', () => {
  const o = JSON.parse(R.toSave(R.newGame(0))); o.life.pulses = 200; o.life.pr = 9; const S = R.fromSave(o);
  assert.equal(S.life.pr, 9); for (let i = 0; i < 74; i++) R.pulse(S); assert.equal(S.life.pr, 9); R.pulse(S); assert.equal(S.life.pr, 10);
  o.life.pulses = 300; assert.equal(R.fromSave(o).life.pulses, 300); assert.equal(R.fromSave(o).life.pr, 9);   // further along than that: nothing is taken
  o.life.pulses = 21; o.life.pr = 0; assert.equal(R.fromSave(o).life.pr, 1); o.life.pulses = 23; assert.equal(R.fromSave(o).life.pr, 2);   // rings already due close on load
});
test('a first life from 0.3.1, saved with a Roots switch on that nobody had seen, starts it off; before the first return nothing is bought', () => {
  const o = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'v1-first-life-031.json'), 'utf8')); assert.ok(o.autoGraft && o.life.b[1] > 0 && o.returns === 0);
  const S = R.fromSave(o), b = S.life.b.slice(); assert.ok(!R.autoOpen(S) && !S.autoGraft); S.life.sap = 1e6; S.life.made = 0; R.pulse(S); assert.equal(S.life.b[0], b[0]);
  o.log.push('auto'); { const T = R.fromSave(o); assert.ok(T.autoGraft && T.au.roots === 1 && T.au.grow === 1); T.life.sap = 1e6; R.pulse(T); assert.ok(T.life.b[0] > b[0], 'what ran before runs on'); }; o.log.pop(); o.returns = 1; assert.ok(R.fromSave(o).autoGraft);   // shown before: kept
});
test('growths that were switched off in an older build buy themselves now, and an older build finds its switches on', () => {
  const o = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'v2-roots.json'), 'utf8')); for (const i in o.auto) o.auto[i] = false; const S = R.fromSave(o); S.life.sap = 1e9; const n = S.life.b[0] + S.life.b[1] + S.life.b[2]; R.pulse(S); assert.ok(S.life.b[0] + S.life.b[1] + S.life.b[2] > n); assert.deepEqual(JSON.parse(R.toSave(S)).auto, {rootlet:true, runner:true, taproot:true, bough:true, burl:true, crown:true, whorl:true});
});
test('a first life of 0.9.0, whose Galleries opened at 300 sap, keeps them open under the new 5,000', () => { const o = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'v2-first-life-090.json'), 'utf8')), S = R.fromSave(o); assert.ok(o.sec === 1 && o.life.made < 5000 && !o.auto.runner); R.pulse(S); assert.equal(S.sec, 1); R.advance(S, 600e3); assert.ok(S.life.b[1] > o.life.b[1] && S.life.b[2] > 0); });
test('tampered studies come back clean and play on', () => {
  const o = JSON.parse(R.toSave(R.newGame(0))); Object.assign(o, {sec:3, study:{flow:99, form:-1, recall:1.5}, put:{flow:50, form:1e12, recall:'x', grain:499.5}, desk:'constructor', move:1, sp:5000}); delete o.au; o.mem.warden = 1; o.life.pts = -3;
  const S = R.fromSave(o); assert.deepEqual(S.study, {flow:15, form:0, recall:1, tempo:0, grain:0, nurse:0, hearth:0, steady:0, sum:0}); assert.deepEqual(S.put, {flow:0, form:1399, recall:0, tempo:0, grain:499.5, nurse:0, hearth:0, steady:0, sum:0}); assert.deepEqual([S.desk, S.move, S.sp, S.life.pts], ['', true, 29, 0]); R.advance(S, 600e3); assert.ok(isFinite(S.life.pts) && S.study.grain >= 1);
  for (const x of [undefined, null, 5, []]) { o.study = o.put = x; assert.ok(R.fromSave(o)); }
});
test('a save from before the studies starts them empty, and is written as version 2', () => {
  const o = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'v1-door.json'), 'utf8')), S = R.fromSave(o); assert.equal(o.v, 1); assert.equal(JSON.parse(R.toSave(S)).v, 2); assert.ok(R.studyOpen(S) && !R.memOpen(S, 'warden')); assert.equal(S.desk, ''); assert.equal(S.move, false);
});
test('saves from before 0.5.0 start the new switches off; one that has returned finds the Galleries open', () => {
  const load = f => JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', f), 'utf8')), S = R.fromSave(load('v2-studies.json')); assert.deepEqual([S.autoMem, S.autoBark, S.autoGraft], [false, false, true]);
  const o = JSON.parse(R.toSave(R.newGame(0))); assert.equal(R.fromSave(o).sec, 0); o.returns = 1; assert.equal(R.fromSave(o).sec, 1);
  const N = load('v2-automation.json'), T = R.fromSave(N); assert.ok(N.autoMem && N.autoBark && T.autoMem && T.autoBark);
});
test('saves from before the gardens start them empty; tended seedlings, their order and the switch come through a save', () => {
  const load = f => JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', f), 'utf8')), S = R.fromSave(load('v2-automation.json')); assert.deepEqual([R.crewAll(S), S.tp, S.posted, S.postPlan, S.share, S.bark.sinew, S.study.tempo], [0, 0, '', '', false, 0, 0]);
  const T = R.fromSave(load('v2-gardens.json')); assert.ok(T.share && T.sec === 4 && R.crewAll(T) >= 5 && T.bark.sinew > 0); assert.equal(T.posted.length, R.crewAll(T) - T.free); T.share = false; T.free = 2; assert.ok(R.postK7(T, 'hush')); T.postPlan = '20413'; const U = rt(T); assert.equal(T.posted.slice(-1), '2'); assert.deepEqual([U.share, U.posted, U.postPlan, U.free], [false, T.posted, '20413', 1]);
});
test('a save that had found the gardens as a closed door is told of their opening, once', () => {
  const o = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'v2-gardens.json'), 'utf8')); assert.ok(o.log.includes('gardens')); assert.ok(!R.tell(R.fromSave(o)).some(b => b.id === 'gardens'));
  delete o.crew; const S = R.fromSave(o); assert.ok(R.tell(S).some(b => b.id === 'gardens')); assert.equal(S.log.filter(k => k === 'gardens').length, 1); assert.ok(!R.tell(rt(S)).some(b => b.id === 'gardens'));
});
test('tampered seedlings come back clean and play on', () => {
  const o = JSON.parse(R.toSave(R.newGame(0))); Object.assign(o, {sec:4, crew:{beds:-3, hush:1.5, desk:1e9, constructor:4}, free:'x', tp:-1, posted:'29x92', postPlan:'0a57' + '3'.repeat(2000), share:1}); delete o.au; const S = R.fromSave(o);
  assert.deepEqual(S.crew, {sapline:0, beds:0, hush:1, breach:0, desk:99}); assert.deepEqual([S.free, S.tp, S.share, S.posted.length, S.posted.slice(0, 3), S.postPlan.length, S.postPlan.slice(0, 3)], [0, 0, true, 100, '244', 1000, '033'], 'as many in the order as stand there');
  for (const x of [undefined, null, 5, []]) { o.posted = o.postPlan = x; const T = R.fromSave(o); assert.deepEqual([T.posted.length, T.postPlan], [100, '']); } R.advance(S, 600e3); assert.ok(isFinite(S.life.sap));
  for (const x of [null, 5, []]) { o.crew = x; assert.equal(R.fromSave(o).posted, ''); }
});
test('games from before 0.8.0 keep growths, memory and echoes, and are told when returns open again', () => {
  const load = f => JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', f), 'utf8')), o = load('v2-studies.json'), S = R.fromSave(o); assert.ok(o.log.includes('ready') && S.returns > 0 && !R.retOpen(S) && !R.canReturn(S)); assert.deepEqual([S.mem, S.echoes], [{...o.mem, warm:0, keep:0, tier4:0, lasting:0, mdead:0, mgrow:0, mtend:0, mfire:0, msap:0}, o.echoes]);
  assert.ok(!R.tell(S).some(b => b.id === 'ready')); S.crew.beds = 10; assert.ok(R.tell(S).some(b => b.id === 'ready')); assert.ok(!R.tell(rt(S)).some(b => b.id === 'ready'));
  const T = R.fromSave(load('v2-gardens.json')); assert.ok(R.retOpen(T)); assert.ok(!R.tell(T).some(b => b.id === 'ready'));   // ten K-7s already: nothing closes
});
test('enough points placed in an older build open their growth on loading', () => { const o = JSON.parse(R.toSave(R.newGame(0))); o.sec = 1; o.life.sr = 26; o.life.order = Array(26).fill('deep'); const S = R.fromSave(o); assert.deepEqual([S.mem.tier1, S.mem.tier2, S.mem.tier3], [1, 1, 0]); o.life.sr = 10; assert.equal(R.fromSave(o).mem.tier1, 0); });
test('a first life keeps its switches through a save, also before the log has told of them', () => { const S = R.newGame(0); S.sec = 2; S.autoGraft = true; assert.ok(rt(S).autoGraft); });
test('the fire comes through a save; saves from before it start it cold and are told of the Crown again, once', () => {
  const load = f => JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', f), 'utf8')), o = load('v2-crown-door.json'), S = R.fromSave(o); assert.ok(o.log.includes('ember') && !('fire' in o)); assert.deepEqual([S.sec, S.fire, S.burn], [5, 0, 0]);
  assert.deepEqual(R.tell(S).map(b => b.id), ['ember']); assert.equal(S.log.filter(k => k === 'ember').length, 1); assert.deepEqual(R.tell(rt(S)), []);
  const n = load('v2-ember.json'), T = R.fromSave(n); assert.ok(n.fire === 4 && n.burn > 0); assert.deepEqual([T.fire, T.burn], [n.fire, n.burn]); assert.ok(!R.tell(T).length); const a = T, b = rt(T); R.advance(a, 1200e3); R.advance(b, 1200e3); assert.deepEqual(JSON.parse(R.toSave(b)), JSON.parse(R.toSave(a))); assert.ok(a.fire > 4);
});
test('a tampered fire comes back clean: whole steps, never past ten, never an overfull step, none before the Crown', () => {
  const o = JSON.parse(R.toSave(R.newGame(0))), at = (sec, fire, burn) => { Object.assign(o, {sec, fire, burn}); const S = R.fromSave(o); return [S.fire, S.burn]; };
  assert.deepEqual([at(5, 99, 5), at(5, 10, 5), at(5, -1, 'x'), at(5, 2.7, 100), at(4, 3, 100), at(5, null, NaN)], [[10, 0], [10, 0], [0, 0], [2, 100], [0, 0], [0, 0]]);
  const [f, b] = at(5, 1, 1e300); assert.equal(f, 1); assert.ok(b < 700000 * 1.8 && b > 700000); const S = R.fromSave(o); R.pulse(S); assert.equal(S.fire, 2);
});
test('a tree lit before the kindling was built waits for the codes, and the points that lay idle go into them', () => {
  const load = f => JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', f), 'utf8')), o = load('v2-lit.json'), S = R.fromSave(o); assert.ok(!('codes' in o) && !('kindled' in o) && o.fire === 10 && o.life.pts > 1e9);
  assert.deepEqual([S.fire, S.codes, S.kindled, S.blaze, S.burn, S.life.pts, S.mem.keep, S.bark.ash, S.study.steady, S.life.graft.draught], [10, 0, false, 0, 0, o.life.pts, 0, 0, 0, 0]); assert.deepEqual(R.tell(S).map(b => b.id), ['lit']); assert.deepEqual(R.tell(rt(S)), []); for (let i = 0; i < 120; i++) R.pulse(S); assert.ok(S.codes === 0 && S.life.pts === 0 && S.study.grain >= 14 && S.study.flow > 10, 'the new levels of 0.26.0 come first');
  { const T = R.fromSave(o); for (const x of R.STUDIES) if (!(x.sec > 5)) T.study[x.id] = x.max; R.pulse(T); assert.ok(T.codes >= o.life.pts && T.life.pts === 0); }
  for (let i = 0; i < 180 && !S.blaze; i++) R.advance(S, 6e4); assert.ok(S.kindled && S.blaze > 0 && !S.early); assert.deepEqual(R.tell(S).map(b => b.id).slice(0, 2), ['kindle', 'blaze1']);
});
test('the kindling comes through a save: codes part-way, and the steps after it', () => {
  const o = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'v2-kindled.json'), 'utf8')), S = R.fromSave(o); assert.ok(o.kindled && o.blaze === 3); assert.deepEqual([S.kindled, S.codes, S.blaze, S.burn, S.fire], [true, 8e10, 3, o.burn, 10]); assert.ok(S.burn > 0); assert.deepEqual(R.tell(S).map(b => b.id), ['storey'], 'the five memories of 0.63.0 are news to it');
  for (const [l, k] of [[R.MEMORY, 'mem'], [R.BARK, 'bark'], [R.STUDIES, 'study']]) assert.deepEqual(S[k], {...S[k], ...o[k]}); assert.deepEqual(S.life.graft, {...o.life.graft, below:0}); assert.ok(S.life.graft.draught > 0);
  const b = rt(S); R.advance(S, 1200e3); R.advance(b, 1200e3); assert.deepEqual(JSON.parse(R.toSave(b)), JSON.parse(R.toSave(S)));
  const T = R.fromSave(JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'v2-lit.json'), 'utf8'))); for (const x of R.STUDIES) if (!(x.sec > 5)) T.study[x.id] = x.max; R.pulse(T); assert.ok(T.codes > 0 && !T.kindled); assert.equal(rt(T).codes, T.codes);
});
test('a tampered kindling comes back clean: never before the lit tree, and the codes whole once it is kindled', () => {
  const o = JSON.parse(R.toSave(R.newGame(0))), at = (sec, fire, kindled, codes, blaze, burn = 0) => { Object.assign(o, {sec, fire, kindled, codes, blaze, burn}); const S = R.fromSave(o); return [S.kindled, S.codes, S.blaze, S.burn]; };
  assert.deepEqual([at(5, 9, true, 5, 4), at(5, 10, true, 5, 4, 7), at(5, 10, 1, 5, 4, 7), at(4, 10, true, 5, 4), at(5, 10, false, 1e99, 4), at(5, 10, true, 0, 1e9, 7), at(5, 10, true, 0, 2.7), at(5, 10, false, 'x', -1)],
    [[false, 5, 0, 0], [true, 8e10, 4, 7], [false, 5, 0, 0], [false, 0, 0, 0], [false, 8e10, 0, 0], [true, 8e10, R.BLAZE_MAX, 0], [true, 8e10, 2, 0], [false, 0, 0, 0]]);
  const [k, , n, b] = at(5, 10, true, 0, 3, 1e300); assert.ok(k && n === 3 && b < 700000 * Math.pow(1.8, 13)); const S = R.fromSave(o); R.pulse(S); assert.equal(S.blaze, 4);
});
test('a very long life keeps its pulses through a save', () => { const o = JSON.parse(R.toSave(R.newGame(0))); o.life.pulses = 5e9; assert.equal(R.fromSave(o).life.pulses, 5e9); });
test('more than 48 hours stored in 0.39.0 or before stays until it is used, also what a challenge brings home, and nothing is added past the limit', () => {
  const H = 3600e3, o = JSON.parse(R.toSave(R.newGame(0))), at = bank => R.fromSave({...o, bank}); for (const h of [48, 49, 60, 72]) { const S = rt(at(h * H)); assert.equal(S.bank, h * H); assert.equal(R.storeTime(S, 5 * H), 5 * H); assert.equal(S.bank, h * H, 'neither cut nor filled'); S.due = 3 * H; assert.equal(R.keepDue(S), 3 * H); assert.equal(S.bank, h * H); }
  { const S = at(60 * H); S.coreSec = 9; S.returns = 1; S.pace = 5; R.flow(S, 3 * H); assert.equal(S.bank, 48 * H, 'used like any other'); R.flow(S, H); assert.equal(R.storeTime(S, 9 * H), 5 * H); assert.equal(S.bank, 48 * H); } assert.equal(R.fromSave({...o, run:200 * H}).run, 200 * H, 'time that was being played goes on');
  const two = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'v4-turning.json'), 'utf8')); for (const [c, h, sum] of [[60, 0, 60], [0, 60, 60], [60, 10, 60], [10, 70, 70], [20, 10, 30], [30, 30, 48], [60, 55, 60]]) for (const inside of [true, false]) { const {beside:[b], ...t} = two, S = R.fromSave(inside ? {...t, bank:c * H, beside:[{...b, bank:h * H}]} : {...b, bank:h * H, beside:[{...t, bank:c * H}]}), say = [c, h, inside].join(); assert.deepEqual([S.trial, S.bank, S.beside[0].bank], ['gardens1', sum * H, 0], say); assert.equal(rt(S).bank, sum * H, 'joined once'); assert.ok(R.giveUp(S)); assert.equal(S.bank, sum * H, say); }
});
test('stored time comes through a save; saves from before it start with none, at normal speed, with automatic buying on', () => {
  const load = f => JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', f), 'utf8')), o = load('v2-stored.json'), S = R.fromSave(o); assert.deepEqual([S.bank, S.pace, S.buy], [30 * 3600e3 + 1234, 5, false]); assert.deepEqual([rt(S).bank, rt(S).pace, rt(S).buy], [S.bank, 5, false]);
  for (const f of ['v1-bark.json', 'v2-tenth.json']) { const T = R.fromSave(load(f)); assert.deepEqual([T.bank, T.pace, T.buy], [0, 1, true]); }
});
test('a tampered store comes back clean', () => {
  const o = JSON.parse(R.toSave(R.newGame(0))), at = (bank, pace) => { Object.assign(o, {bank, pace}); const S = R.fromSave(o); return [S.bank, S.pace]; };
  assert.deepEqual([at(1e15, 10), at(-5, 5), at('x', 2), at(99.9, 3), at(0, 10), at(5, '10'), at(NaN, null)], [[120 * 3600e3, 10], [0, 1], [0, 1], [99, 1], [0, 1], [5, 1], [0, 1]]);
  Object.assign(o, {due:-1, run:'x', buy:0}); { const S = R.fromSave(o); assert.deepEqual([S.due, S.run, S.buy], [0, 0, true]); } Object.assign(o, {due:7.5, run:1e300}); { const S = R.fromSave(o); assert.deepEqual([S.due, S.run], [7, 28 * 86400000]); } delete o.due; delete o.run; assert.deepEqual([R.fromSave(o).due, R.fromSave(o).run], [0, 0]);
});
test('the last life\u2019s roots and the switch come through a save; older saves have none to follow', () => {
  const load = f => JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', f), 'utf8')), o = load('v2-follow.json'), S = R.fromSave(o); assert.ok(o.plan.length > 50 && S.autoGraft); assert.deepEqual([S.plan, rt(S).plan, rt(S).autoGraft], [o.plan, o.plan, true]); assert.deepEqual(S.life.order, o.life.order);
  assert.deepEqual(R.fromSave(load('v1-door.json')).plan, load('v1-door.json').plan);   // builds before 0.8.0 kept the last life's order under the same name
  for (const f of ['v2-returns.json', 'v2-stored.json']) { const T = R.fromSave(load(f)); assert.deepEqual(T.plan, []); }
  Object.assign(o, {plan:['constructor', 'deep', ['beat'], 5, 'nothing', ...Array(1900).fill('beat')]}); const T = R.fromSave(o); assert.deepEqual([T.plan.length, T.plan[0], T.plan[1]], [1000, 'deep', 'beat']); T.autoGraft = true; R.advance(T, 60000); assert.ok(R.graftPts(T) >= 0 && T.life.graft.beat <= 10); for (const x of [null, 'deep', {}, 7]) { o.plan = x; assert.deepEqual(R.fromSave(o).plan, []); }
});
test('Act II in a save: closed before the kindling, a game kindled in 0.22.0 keeps its five upgrades and finds the sections its best life has earned', () => {
  const load = f => JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', f), 'utf8')), o = load('v2-kindled.json'), S = R.fromSave(o); assert.ok(!('early' in o) && S.early && S.sec === 5 && R.k7Twice(S)); assert.ok(rt(S).early && rt(S).sec === 5);
  for (const [best, sec] of [[0.9e108, 5], [1e108, 6], [1e131, 8], [1e146, 9], [1e200, 10]]) { o.best = best; assert.equal(R.fromSave(o).sec, sec, String(best)); }
  const n = JSON.parse(R.toSave(R.fromSave(load('v2-kindled.json')))); n.early = false; n.best = 1e200; { const T = R.fromSave(n); assert.deepEqual([T.early, T.sec], [false, 5], 'a newer game opens them by playing'); } n.sec = 8; assert.equal(R.fromSave(n).sec, 8); n.kindled = false; n.early = true; { const T = R.fromSave(n); assert.deepEqual([T.sec, T.early], [5, false]); } n.kindled = true; n.sec = 99; assert.equal(R.fromSave(n).sec, 10);
});
test('an older save that knew how many stood at each post at the last return gets an order from it, one to each post in turn; damaged ones come back clean', () => {
  const load = f => JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', f), 'utf8')), o = load('v2-act2.json'), S = R.fromSave(o); assert.ok(o.asLast && o.sec === 7 && o.kindled && !o.early); assert.deepEqual([S.postPlan, S.posted, S.sec, rt(S).postPlan], [turns(o.crewWas), turns(o.crew), 7, turns(o.crewWas)]); assert.deepEqual(R.tell(S).map(b => b.id), ['r10', 'r15', 'winter', 'storey']); const b = rt(S); R.advance(S, 1200e3); R.advance(b, 1200e3); assert.deepEqual(JSON.parse(R.toSave(b)), JSON.parse(R.toSave(S)));
  for (const f of ['v1-door.json', 'v2-gardens.json', 'v2-kindled.json']) assert.equal(R.fromSave(load(f)).postPlan, '');
  Object.assign(o, {crewWas:{beds:-3, hush:1e9, desk:'x', constructor:4}, asLast:1}); assert.equal(R.fromSave(o).postPlan, '2'.repeat(99)); for (const x of [null, 5, []]) { o.crewWas = x; assert.equal(R.fromSave(o).postPlan, ''); }
});
test('a wintered game of 0.26.0 keeps all it has: its buds are core memories, and it is told of the Eddy', () => {
  const load = f => JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', f), 'utf8')), o = load('v2-wintered.json'), S = R.fromSave(o); assert.ok(o.buds === 7 && o.winters === 1 && o.sec === 7 && o.blaze > 7 && !('high' in o) && o.log.includes('winter1')); assert.deepEqual([S.buds, S.winters, S.blaze, S.sec, S.kindled, S.mem, S.bark, S.study, S.crew], [7, 0, o.blaze, 7, true, {...S.mem, ...o.mem}, {...S.bark, ...o.bark}, {...S.study, ...o.study}, o.crew]); assert.ok(!S.log.some(k => /^winter/.test(k)) && S.log.length === o.log.filter(k => !/^winter/.test(k)).length); assert.deepEqual(R.tell(S).map(b => b.id), ['winter', 'bigger', 'far', 'storey'], 'and, past step 5 in the Long Dark, of the building stock (0.55.0)'); assert.deepEqual(R.tell(rt(S)), []); const b = rt(S); R.advance(S, 1200e3); R.advance(b, 1200e3); assert.deepEqual(JSON.parse(R.toSave(b)), JSON.parse(R.toSave(S)));
  for (const f of ['v1-door.json', 'v2-kindled.json', 'v2-act2.json']) { const T = R.fromSave(load(f)); assert.deepEqual([T.buds, T.winters, T.high], [0, 0, 0]); } assert.deepEqual(R.tell(R.fromSave(load('v2-act2.json'))).map(b => b.id), ['r10', 'r15', 'winter', 'storey'], 'a game already in the Long Dark is told of it, once'); assert.ok(!R.tell(R.fromSave(load('v2-tessaly.json'))).some(b => b.id === 'winter'), 'past Tessaly nobody is');
});
test('a game thrown back by the Eddy comes through a save whole, before its tree is kindled again; tampered ones come back clean', () => {
  const o = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'v2-eddy.json'), 'utf8')), S = R.fromSave(o); assert.ok(o.buds > 0 && o.winters === 2 && !o.kindled && o.sec > 0 && o.sec < 5 && o.high === 30 && o.codes === R.CODES_P && o.autoMem); { const n = bare(S); assert.deepEqual(n, led({...o, ...none(S, o), autoRet:false, held:false, fixed:[], feats:ALL, late:0, mem:{...o.mem, tier4:1}, auto:{...o.auto, whorl:true}, life:{...o.life, n:[...o.life.n, 0], b:[...o.life.b, 0]}, pts:0, coreSec:7, core:n.core})); } assert.deepEqual(R.tell(S).map(b => b.id), ['bigger'], 'its core memories have let her grow, and it is told of it'); { const W = rt(S); W.life.b[6] = 1; assert.deepEqual(R.tell(W).map(b => b.id), ['whorl'], 'and of Whorls once the first one grows'); } assert.deepEqual(R.tell(rt(S)), []); assert.deepEqual([R.autoMemOpen(S), R.hullOk(S), R.year(S) < 270], [true, true, true]);
  const b = rt(S); R.advance(S, 1200e3); R.advance(b, 1200e3); assert.deepEqual(JSON.parse(R.toSave(b)), JSON.parse(R.toSave(S)));
  const at = x => { const T = R.fromSave({...o, ...x}); return [T.buds, T.winters, T.high]; }; assert.deepEqual([at({buds:-1, winters:'x', high:-3}), at({buds:2.7, winters:1.5, high:1e9}), at({buds:1e9, winters:3, high:null})], [[0, 0, 0], [2, 1, 48], [R.BLAZE_MAX, 3, 0]]); assert.equal(R.fromSave({...o, codes:-5}).codes, R.CODES_P); assert.equal(R.fromSave({...o, winters:0, codes:5}).codes, 0);
});
test('the fight comes through a save; a game of 0.24.0 already at Tessaly begins it at once and is told of the way into orbit', () => {
  const load = f => JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', f), 'utf8')), o = load('v2-fight.json'), S = R.fromSave(o); assert.ok(o.sec === 10 && o.fight.g === 3 && o.fight.up.husk > 0 && o.autoHusk); assert.deepEqual([S.fight, S.autoHusk, rt(S).fight], [o.fight, true, o.fight], 'what husks once made for Selene stays in the save as well'); assert.deepEqual(R.tell(S).map(b => b.id), ['bigger', 'bud', 'storey']); assert.deepEqual(R.tell(rt(S)), []); const b = rt(S); R.advance(S, 1200e3); R.advance(b, 1200e3); assert.deepEqual(JSON.parse(R.toSave(b)), JSON.parse(R.toSave(S))); assert.ok(S.fight.kills > o.fight.kills);
  const t = load('v2-tessaly.json'), T = R.fromSave(t); assert.ok(!('fight' in t) && t.sec === 10 && t.log.includes('tessaly')); assert.deepEqual([T.fight.g, T.fight.husk, T.fight.s, T.autoHusk], [0, 0, -1, false]); assert.deepEqual(R.tell(T).map(b => b.id), ['bigger', 'bud', 'watch', 'tessaly', 'storey']); R.advance(T, 60e3); assert.ok(T.fight.kills > 0 && T.fight.kills <= 6, 'nothing is fought for the time before'); assert.deepEqual(R.tell(T).map(b => b.id), ['keeping'], 'Fire-keeping is cheap now, and its first level brings its moment');
  for (const f of ['v1-door.json', 'v2-wintered.json']) assert.deepEqual([R.fromSave(load(f)).fight.g, R.fromSave(load(f)).autoHusk], [0, false]);
});
test('a tampered fight comes back clean', () => {
  const o = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'v2-fight.json'), 'utf8')), now = Math.floor(o.ms / 1000), at = (x, k) => { o.fight = {...x, up:x.up || {}}; const S = R.fromSave(o); return k.map(i => S.fight[i]); };
  assert.deepEqual(at({g:99, st:99, k:99, rest:9, hp:5, husk:-4, lv:-1, xp:1e9, falls:'x', s:now}, ['g', 'st', 'k', 'rest', 'hp', 'husk', 'lv', 'falls', 's']), [6, 0, 0, 0, 0, 0, 0, 0, now]); assert.deepEqual(at({g:2.9, st:99, k:99, rest:1e9, s:5}, ['g', 'st', 'k', 'rest', 's']), [2, 19, 9, 30, now - 10]); assert.ok(at({xp:1e9, lv:3}, ['xp'])[0] < R.thornXp(3)); assert.deepEqual([at({s:now + 9}, ['s']), at({s:-7}, ['s']), at({s:'a'}, ['s']), at({}, ['s'])], [[now], [-1], [-1], [-1]]);
  o.fight = {up:{hook:-1, plate:1e9, nerve:99, constructor:5}, eh:1e300, hp:1e300}; const S = R.fromSave(o); assert.deepEqual([S.fight.up.hook, S.fight.up.plate, S.fight.up.nerve, Object.keys(S.fight.up).length], [0, 300, 5, 7]); R.advance(S, 60e3); assert.ok(isFinite(S.fight.hp) && S.fight.hp <= R.thorn(S, 'hp') && S.fight.eh <= R.foeNow(S).hp);
  for (const x of [null, 5, 'x', []]) { o.fight = x; const T = R.fromSave(o); assert.deepEqual([T.fight.g, T.fight.s, T.fight.up.hook], [0, -1, 0]); } o.sec = 8; o.fight = {g:4, up:{}}; assert.deepEqual([R.fromSave(o).fight.g, R.fromSave(o).autoHusk], [0, false]);
});
test('the rings a return needs, 0.26.0: the count comes through a save, and an older game stands at the last step that asks no more than it did', () => {
  const o = JSON.parse(R.toSave(R.newGame(0))); assert.equal(o.rise, 0); o.rise = o.returns = 7; assert.deepEqual([R.fromSave(o).rise, rt(R.fromSave(o)).rise], [7, 7]); for (const [x, n] of [[-3, 0], ['x', 0], [2.9, 2], [null, 0], [1e9, 7]]) { o.rise = x; assert.equal(R.fromSave(o).rise, n); }
  delete o.rise; for (let n = 0; n <= 400; n++) { o.returns = n; const S = R.fromSave(o), was = 60 + Math.floor(0.3 * n + 1e-9); assert.ok(R.needRings(S) <= was && R.needAt(S.rise + 1) > was, String(n)); }
  o.returns = 50; const S = R.fromSave(o); assert.deepEqual([S.rise, R.needRings(S), S.returns], [6, 72, 50]); assert.equal(rt(S).rise, 6);
});
test('WARDEN\u2019s codes cost more since 0.26.0: an older game keeps the share it had, and complete codes stay complete', () => {
  const o = JSON.parse(R.toSave(R.newGame(0))); Object.assign(o, {sec:5, fire:10, codes:1.5e10}); assert.equal(R.fromSave(o).codes, 1.5e10); o.fire = 9; delete o.rise; assert.equal(R.fromSave(o).codes, 4e10); o.codes = 3e10; assert.equal(R.fromSave(o).codes, R.CODES_P); assert.equal(rt(R.fromSave(o)).codes, R.CODES_P);
});
test('the sap for orbit rose from 1e160 to 1e173 in 0.26.0 and to 1e205 in 0.29.0: an older game that had made it keeps that half of the arrival, hive loose or not yet', () => {
  const o = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'v2-fight.json'), 'utf8')), n = o.fight.g; for (const [rise, made] of [[undefined, 1e160], [0, 1e173]]) { o.fight.g = n; if (rise === undefined) delete o.rise; else o.rise = rise; o.best = made; o.scan = R.SCAN_ALL; const S = R.fromSave(o); assert.equal(S.best, R.ORBIT); assert.ok(!R.arrived(S)); S.fight.g = 6; assert.ok(R.arrived(S) && R.arrived(rt(S))); o.fight.g = 6; assert.ok(R.arrived(R.fromSave(o))); o.best = made * .9; assert.ok(!R.arrived(R.fromSave(o))); }
  const N = JSON.parse(R.toSave(R.fromSave(o))); N.best = 1e180; assert.equal(R.fromSave(N).best, 1e180, 'a newer game has to reach it');
});
// 0.29.0: core memories have places. Before it each gave the same four things, and four things made of husks helped Selene
test('an older game gets places in the core worth at least what its core memories and husk finds gave, and plays on; the changed save comes back the same', () => {
  const load = f => JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', f), 'utf8'));
  for (const f of ['v2-wintered.json', 'v2-eddy.json', 'v2-fight.json', 'v2-moved.json']) { const o = load(f), S = R.fromSave(o), n = o.buds, u = (o.fight || {up:{}}).up || {}, l = (id, max, end) => Math.pow(end, (u[id] || 0) / max), at = id => R.coreV(S, id) * (1 + 1e-9);
    assert.ok(n > 0 && at('sap') >= 10 ** n * l('husk', 10, 1000) && at('fire') >= 1.5 ** n * l('gland', 10, 3) && at('pulse') >= 1.2 ** n && at('study') >= 1.4 ** n * l('lantern', 10, 100) && S.core.nerve === (u.nerve || 0), f); assert.ok(at('sap') < 100 * 10 ** n * l('husk', 10, 1000)); assert.deepEqual([S.pts, S.coreSec >= 7], [0, true]);
    const b = rt(S); assert.deepEqual([b.core, b.coreSec, b.pts], [S.core, S.coreSec, 0]); R.advance(S, 600e3); R.advance(b, 600e3); assert.deepEqual(JSON.parse(R.toSave(b)), JSON.parse(R.toSave(S))); }
  for (const f of ['v1-door.json', 'v2-kindled.json', 'v2-act2.json']) { const S = R.fromSave(load(f)); assert.ok(Object.values(S.core).every(x => !x) && S.coreSec === 0 && S.pts === 0, f); }
  const o = load('v2-fight.json'); o.fight.up.nerve = 9; o.fight.up.lantern = 10; const S = R.fromSave(o); assert.equal(S.core.nerve, 5); assert.ok(R.coreV(S, 'study') >= 1.4 ** o.buds * 100);
  for (const [f, w] of [['v2-eddy', [8, 7, 8, 11]], ['v2-fight', [19, 14, 18, 21]]]) assert.deepEqual(['sap', 'study', 'fire', 'pulse'].map(k => R.fromSave(load(f + '.json')).core[k]), w, f + ': enough, and no more than that');
  for (const [high, sec] of [[24, 7], [30, 7], [35, 7], [36, 8], [41, 8], [42, 9], [48, 10]]) assert.equal(R.fromSave({...load('v2-eddy.json'), high}).coreSec, sec, String(high));
});
test('tampered core memories come back clean', () => {
  const o = JSON.parse(R.toSave(R.newGame(0))); Object.assign(o, {pts:-4, coreSec:99, core:{sap:2.7, grow:-1, dead:1e9, study:'x', constructor:5}}); const S = R.fromSave(o); assert.deepEqual([S.pts, S.coreSec, S.core.sap, S.core.grow, S.core.dead, S.core.study, Object.keys(S.core).length], [0, 10, 2, 0, R.CORE_MAX, 0, 11]); R.advance(S, 60e3); assert.ok(isFinite(S.life.sap)); o.pts = 7.9; assert.equal(R.fromSave(o).pts, 7);
  for (const x of [null, 5, [], 'x']) { o.core = x; assert.ok(Object.values(R.fromSave(o).core).every(v => v === 0)); }
});
test('a game of 0.29.0 thrown back by the Eddy, with core memories placed and some still to place, comes through a save whole', () => {
  const o = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'v2-core.json'), 'utf8')), S = R.fromSave(o); assert.ok(o.pts > 0 && o.core.sap > 0 && o.winters > 0 && o.mem.tier4 === 1); assert.deepEqual(bare(S), led({...o, ...none(S, o), autoRet:false, held:false, fixed:[], feats:ALL})); const b = rt(S); R.advance(S, 1200e3); R.advance(b, 1200e3); assert.deepEqual(JSON.parse(R.toSave(b)), JSON.parse(R.toSave(S)));
});
test('a game of 0.26.0, with levels past the old last ones, comes through a save and plays on', () => {
  const o = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'v2-rise.json'), 'utf8')), S = R.fromSave(o); assert.ok(o.rise === 11 && S.mem.gain > 20 && S.bark.knife > 20 && S.study.grain > 10); for (const k of ['mem', 'bark', 'study', 'put']) assert.deepEqual(S[k], {...S[k], ...o[k]}, k); for (const k of ['rise', 'codes']) assert.equal(S[k], o[k], k);
  assert.equal(R.needRings(S), 96); const b = rt(S); R.advance(S, 1200e3); R.advance(b, 1200e3); assert.deepEqual(JSON.parse(R.toSave(b)), JSON.parse(R.toSave(S)));
});
test('K-7s moved to the listening roots in this life (0.28.0) come through a save, and an older game has none', () => {
  const load = f => JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', f), 'utf8')), o = load('v2-moved.json'), S = R.fromSave(o); assert.ok(o.late === 4 && S.late === 4 && R.crewHeard(S) === S.crew.hush - 4 ); assert.equal(rt(S).late, 4);
  { const U = rt(S); assert.ok(R.unpostK7(U, 'hush') && U.late === 3); const T = rt(U); assert.deepEqual([T.late, T.back, T.out, T.free, T.posted], [3, 1, 0, U.free, U.posted], 'one taken back is remembered as such'); }
  for (const [x, n] of [[-1, 0], ['x', 0], [2.9, 2], [null, 0], [1e9, S.crew.hush]]) { o.late = x; assert.equal(R.fromSave(o).late, n); }
  for (const f of ['v2-tessaly.json', 'v2-gardens.json', 'v1-door.json']) { const T = R.fromSave(load(f)); assert.equal(T.late, 0); assert.equal(R.crewHeard(T), T.crew.hush); }
  const a = R.fromSave(load('v2-moved.json')), b = rt(a); R.advance(a, 1200e3); R.advance(b, 1200e3); assert.deepEqual(JSON.parse(R.toSave(b)), JSON.parse(R.toSave(a)));
});
test('a game of 0.30.0 with returns by themselves and 50 times the speed comes through a save whole; in every older game the switch is off', () => {
  const d = path.join(__dirname, 'fixtures'), load = f => JSON.parse(fs.readFileSync(path.join(d, f), 'utf8')), o = load('v2-self-return.json'), S = R.fromSave(o); assert.ok(o.autoRet === true && o.pace === 50 && o.winters === 1); assert.deepEqual(bare(S), led({...o, ...none(S, o), held:false, fixed:[], feats:ALL}));
  const b = rt(S), n = S.returns; R.advance(S, 3600e3); R.advance(b, 3600e3); assert.ok(S.returns > n); assert.deepEqual(JSON.parse(R.toSave(b)), JSON.parse(R.toSave(S)));
  for (const f of fs.readdirSync(d).filter(x => x.endsWith('.json') && !/autos|autobuy|storey|years|self-return|held|feats|lone|posts|chart|big|v4|v5|v6|v7|v8|v9/.test(x))) { const x = load(f); assert.ok(!('autoRet' in x), f); assert.equal(R.fromSave(x).autoRet, false, f); }
});
// Saves are safe from loss (0.31.0)
test('no save there has been and no game that is played holds a broken number', () => {
  const d = path.join(__dirname, 'fixtures'); for (const x of fs.readdirSync(d).filter(x => x.endsWith('.json'))) { const o = JSON.parse(fs.readFileSync(path.join(d, x), 'utf8')), S = R.fromSave(o); assert.deepEqual([R.holes(o), R.holes(S)], [[], []], x); R.tell(S); R.advance(S, 600e3); assert.deepEqual(R.holes(S), [], x); }
  assert.deepEqual(R.holes(R.newGame(0)), []); assert.deepEqual(R.holes(play('open', {maxH:12, fire:11}).state), []);
});
test('a broken number is found wherever it is, in the game and in the save it would write', () => {
  const S = R.newGame(0); S.echoes = NaN; S.life.n[2] = Infinity; S.fight.hp = -Infinity; S.mem.sap = undefined; assert.deepEqual(R.holes(S).sort(), ['echoes', 'fight.hp', 'life.n.2', 'mem.sap']);
  assert.deepEqual(R.holes(JSON.parse(R.toSave(S))).sort(), ['echoes', 'fight.hp', 'life.n.2']); let deep = {}; for (let i = 0; i < 1e4; i++) deep = {a:deep}; assert.deepEqual(R.holes(deep), []);
  assert.deepEqual(R.holes({a:{b:{c:{d:{e:null}}}}}), ['a.b.c.d.e']); assert.deepEqual(R.holes({a:{b:{c:{d:{e:{f:null}}}}}}), ['a.b.c.d.e.f']); assert.deepEqual(R.holes({a:{b:{c:{d:{e:{f:{g:null}}}}}}}), []);   // no save goes as deep as that
});
test('a save from a later version is told apart from a damaged one', () => {
  const o = JSON.parse(R.toSave(R.newGame(0))); assert.equal(R.newerSave(o), false); assert.equal(R.newerSave({...o, v:R.VERSION + 1}), true); for (const x of [null, 5, 'x', [], {v:99}, {v:99, life:3}, {...o, v:2.5}, {...o, v:'99'}]) assert.equal(R.newerSave(x), false);
});
test('safety copies move on after 5 minutes, half an hour and 2 hours, and a clock set back stops none', () => {
  const m = 60e3, now = 1e9, f = (...a) => R.copyShift(now, a.map(x => now - x * m)); assert.deepEqual(R.COPY_AGE, [5 * m, 30 * m, 120 * m]);
  assert.equal(f(4.9, 200, 200), 0); assert.equal(f(5, 29.9, 200), 1); assert.equal(f(5, 30, 119.9), 2); assert.equal(f(5, 30, 120), 3); assert.equal(f(0, 0, 0), 0); assert.equal(f(-1, 0, 0), 1); assert.equal(R.copyShift(now, [NaN, NaN, NaN]), 3); assert.equal(R.copyShift(now, []), 3);
  // a day of play, saved every 15 s: the ages the three copies have
  let at = [NaN, NaN, NaN]; const lo = [1e9, 1e9, 1e9], hi = [0, 0, 0]; for (let t = 0; t < 1440 * m; t += 15e3) { for (let n = R.copyShift(t, at), j = n - 1; j >= 0; j--) at[j] = j ? at[j - 1] : t; if (t > 200 * m) at.forEach((x, i) => { lo[i] = Math.min(lo[i], (t - x) / m); hi[i] = Math.max(hi[i], (t - x) / m); }); }
  assert.ok(lo[1] >= 5 && lo[2] >= 30 && hi[0] <= 5 && hi[1] <= 36 && hi[2] <= 156, `${lo} ${hi}`);
});
// The game survives its own errors (0.32.0)
test('a named repair puts a save right once, by the difference, also a copy from before it; a new game needs none', () => {
  const load = () => JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'v2-core.json'), 'utf8')), o = load(); let asked = 0; assert.ok(o.echoes > 0 && !('fixed' in o));
  R.REPAIRS.push({id:'a', when:(S, o) => { asked++; return o.returns === load().returns; }, fix:S => { S.echoes += 5; }}, {id:'b', when:() => false, fix:() => assert.fail('not this one')});
  try {
    const S = R.fromSave(o); assert.deepEqual([S.echoes, S.fixed, asked], [o.echoes + 5, ['a', 'b'], 1]); const T = rt(S); assert.deepEqual([T.echoes, T.fixed, asked], [o.echoes + 5, ['a', 'b'], 1], 'never twice'); assert.equal(R.fromSave(load()).echoes, o.echoes + 5, 'a copy from before it is asked again');
    R.REPAIRS.push({id:'c', when:() => true, fix:S => { S.dead += 7; }}); const U = rt(S); assert.deepEqual([U.dead, U.fixed, U.echoes], [S.dead + 7, ['a', 'b', 'c'], o.echoes + 5], 'a later repair runs alone'); assert.deepEqual(R.newGame(0).fixed, ['a', 'b', 'c']); assert.equal(rt(R.newGame(0)).dead, 0, 'a new game has nothing to put right');
    for (const x of [null, 5, 'a', {}, [3, null]]) assert.equal(R.fromSave({...o, fixed:x}).echoes, o.echoes + 5);
  } finally { R.REPAIRS.length = 0; }
  assert.deepEqual(R.fromSave(load()).fixed, []); assert.deepEqual(R.fromSave({...o, fixed:['later']}).fixed, ['later'], 'an id this build does not know is kept');
});
test('sap enough for Tessaly in a life since the Eddy is remembered: older saves take it from their list of lives, once', () => {
  const o = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'v2-core.json'), 'utf8')), at = h => R.fromSave({...o, held:undefined, ...h}).held; const life = sap => [{n:1, e:1, r:1, ms:1, sap}];
  assert.deepEqual([at({hist:life(9.9e184)}), at({hist:life(1e185)}), at({hist:[], held:true}), at({hist:[], held:1})], [false, true, true, false]);
  const h = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'v2-held.json'), 'utf8')), S = R.fromSave(h); assert.ok(h.held === true && h.winters < R.TIMES && h.sec === 9 && Array.isArray(h.fixed)); assert.deepEqual(bare(S), led({...h, ...none(S, h), feats:ALL})); assert.equal(S.trip.best, h.best, 'the best life since the Eddy comes from the list'); assert.ok(R.heldBack(S)); const b = rt(S); R.advance(S, 1200e3); R.advance(b, 1200e3); assert.deepEqual(JSON.parse(R.toSave(b)), JSON.parse(R.toSave(S)));
});

test('feats come through a save; an older game has those its sections prove, the rest shows on the next pulse, and tampered ones come back clean', () => {
  const d = path.join(__dirname, 'fixtures'), load = f => JSON.parse(fs.readFileSync(path.join(d, f), 'utf8')), o = load('v2-feats.json'), S = R.fromSave(o); assert.ok(o.feats.length > 5 && o.feats.length < 20); assert.deepEqual(bare(S), led({...o, ...none(S, o)})); const b = rt(S), n = S.feats.length; R.advance(S, 3600e3); R.advance(b, 3600e3); assert.ok(S.feats.length > n); assert.deepEqual(JSON.parse(R.toSave(b)), JSON.parse(R.toSave(S)));
  for (const f of fs.readdirSync(d).filter(x => x.endsWith('.json') && !/autos|autobuy|storey|years|feats|lone|posts|chart|big|v4|v5|v6|v7|v8|v9/.test(x))) { const x = load(f); assert.ok(!('feats' in x), f); assert.deepEqual(R.fromSave(x).feats, R.fromSave(x).winters > 0 ? ALL : x.sec >= 3 ? ALL.slice(0, 20) : [], f); }
  const h = play('open', {maxH:4, goal:3}).state; assert.deepEqual([...h.feats].sort().join(), ALL.slice(0, 20).sort().join(), 'the Heartwood does prove the first twenty');
  const at = feats => R.fromSave({...o, feats}).feats; assert.deepEqual([at(['ring5', 'ring5', 'x', 'constructor', 3, null, 'runner']), at([]), at('ring5'), at({length:3})], [['ring5', 'runner'], [], [], []]);
});
test('0.44.0: a game with the 24 older feats keeps them and their worth, meets the new ones it has earned, also those after orbit (0.45.0), and they come through a save', () => {
  const o = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'v6-outgrown.json'), 'utf8')); assert.equal(o.feats.length, 24); const S = R.fromSave(o); assert.deepEqual([S.feats, R.featV(S)], [o.feats, 10]); R.advance(S, 1000); assert.ok(S.feats.length > 40, S.feats.length); assert.deepEqual(S.feats.slice(0, 24), o.feats); R.advance(S, 7200e3); assert.equal(R.FEATS.filter(x => !S.feats.includes(x.id)).map(x => x.id).join(), 'cut10m,turn20,sap450,turn23'); assert.deepEqual(rt(S).feats, S.feats); assert.equal(R.featV(rt(S)), R.featV(S));
});
test('the number of cuts at the Bark stays past a billion', () => { const S = R.newGame(0); for (const n of [80, 1e9, 5e9 + 7, 1e15]) { S.wounds = n; assert.equal(rt(S).wounds, n); } S.wounds = 1e16; assert.equal(rt(S).wounds, 1e15); });
// Things left alone (0.35.0)
test('a time through the Eddy with a page under ward-lock comes through a save whole and plays on; what is left alone keeps its extra levels', () => {
  const o = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'v2-lone.json'), 'utf8')), S = R.fromSave(o); assert.ok(o.lock === 'mind' && o.lone.join() === 'roots,bark' && o.trip.open && o.trip.from > 0 && o.trips.length === 2 && o.won === 6 && o.fast[4] > 0 && o.bark.resin === 63); assert.deepEqual(bare(S), led({...o, trip:{...o.trip, best:S.trip.best}})); assert.equal(S.trip.best, Math.max(o.life.made, ...o.hist.map(h => h.sap)), '0.35.0 kept no best sap: the lives it lists know'); const b = rt(S); R.advance(S, 600e3); R.advance(b, 600e3); assert.deepEqual(JSON.parse(R.toSave(b)), JSON.parse(R.toSave(S))); assert.ok(R.whole(S, 'mind') && S.life.pts > 0);
  assert.equal(R.fromSave({...o, lone:[]}).bark.resin, 60, 'without the reward the old last level stands');
});
test('a game from before 0.35.0: its time through goes by untimed and can meet nothing; who has made orbit has won every ground', () => {
  const o = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'v2-core.json'), 'utf8')), S = R.fromSave(o); assert.deepEqual([S.trip.from, S.trip.open, S.trip.rooted, S.lone, S.lock, S.trips], [-1, false, true, [], '', []]); assert.equal(S.won, S.fight.g);
  const T = k => R.fromSave({...o, fight:undefined, log:o.log.filter(x => !/clear|loose|orbit/.test(x)).concat(k)}).won; assert.deepEqual([T([]), T('clear'), T('loose'), T('orbit')], [0, 3, 6, 6], 'the log knows how far the Thorns came');
  const n = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'v2-lone.json'), 'utf8')); delete n.lone; assert.deepEqual(R.fromSave(n).lone, ['roots', 'bark'], 'an older build drops the list, and the log brings it back'); for (const x of R.LONE) assert.ok(R.STORY.some(b => b.id === x.log));
});
test('tampered goals and times come back clean', () => {
  const o = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'v2-lone.json'), 'utf8')), at = h => R.fromSave({...o, ...h});
  for (const x of [null, 5, 'roots', {}, ['constructor', 'nothing', 7]]) assert.deepEqual(at({lone:x}).lone, []); assert.deepEqual(at({lone:['bark', 'bark', 'roots']}).lone, ['roots', 'bark']);
  for (const x of [null, 5, 'constructor', 'bark', 'moss']) assert.equal(at({lock:x}).lock, ''); assert.equal(at({lock:'grafts'}).lock, 'grafts'); assert.equal(at({lone:[], log:[], trip:null, lock:'mind'}).lock, '', 'no lock before orbit');
  for (const x of [null, 5, 'x', [], {}]) { const S = at({trip:x, trips:x, fast:x}); assert.deepEqual([S.trip.from, S.trip.open, S.trip.rooted, S.trip.t, S.trips, S.fast], [-1, false, true, [0, 0, 0, 0, 0], [], [0, 0, 0, 0, 0]]); R.advance(S, 60e3); assert.deepEqual(R.holes(S), []); }
  const S = at({trip:{from:1e300, n:-4, open:1, t:[-1, 2.5, 'x']}, trips:Array(50).fill({n:1, t:[1]}), won:99}); assert.deepEqual([S.trip.from, S.trip.n, S.trip.open, S.trip.t, S.trips.length, S.won], [S.ms, 0, false, [0, 2, 0, 0, 0], R.TRIPS, 6]);
  assert.ok(!at({trip:{...o.trip, from:-1}}).trip.open, 'untimed is never open'); { const l = {...o.life, order:['deep']}; assert.ok(at({lock:'', trip:{...o.trip, rooted:false}, life:l}).trip.rooted, 'a placed point is a used page'); } { const l = {...o.life, order:[]}; assert.ok(!at({trip:{...o.trip, rooted:false}, life:l}).trip.rooted, 'and none placed is an unused one'); } assert.equal(at({trips:[null, 5, {n:2, t:[7]}]}).trips.length, 1);
});
// K-7s left alone and the statistics (0.36.0)
test('a time through with the posts under ward-lock and the statistics of the one before come through a save whole and play on; damaged ones come back clean', () => {
  const o = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'v2-posts.json'), 'utf8')), S = R.fromSave(o); assert.ok(o.lock === 'gardens' && o.free > 80 && o.trips.length === 3 && o.trips[0].s.ret > 0 && !o.trips[1].s && o.trip.best > 0); assert.deepEqual(bare(S), led(now(o))); const b = rt(S); R.advance(S, 240e3); R.advance(b, 240e3); assert.deepEqual(JSON.parse(R.toSave(b)), JSON.parse(R.toSave(S))); assert.ok(R.whole(S, 'gardens') && S.free > o.free);
  const at = h => R.fromSave({...o, ...h}); assert.deepEqual([at({free:105}).free, at({free:105, lock:'', lone:['gardens']}).free, at({free:300, lone:['gardens']}).free], [99, 105, 105]);
  assert.deepEqual(at({lone:['bark'], log:[...o.log, 'room']}).lone, ['bark', 'gardens'], '0.35.0 drops it from the list, and the log brings it back'); assert.deepEqual(at({lone:['bark'], log:'room'}).lone, ['bark']); assert.equal(at({lone:['gardens']}).lock, '');
  const t = s => at({trips:[{n:1, t:[], s}]}).trips[0]; for (const s of [null, 5, 'x', []]) assert.ok(!('s' in t(s))); assert.deepEqual(t({}).s, {ms:0, ret:0, step:0, set:0, best:0, k7:0, falls:0}); assert.deepEqual(t({ms:-1, ret:'x', step:1e9, best:null, left:['bark', 'constructor', 7]}).s, {ms:0, ret:0, step:200, set:0, best:0, k7:0, falls:0, left:['bark']});
  const T = at({trip:{...o.trip, best:'x', left:['mind', 'x']}}).trip; assert.ok(T.best >= o.life.made && T.left.join() === 'mind'); { const low = {life:{...o.life, made:1e120}, hist:[]}, b = sap => at({...low, trip:{...o.trip, best:0, sap}}).trip.best; assert.deepEqual([b(true), b(false)], [R.ORBIT, 1e120], 'sap enough for orbit is proof of a better life than the list still knows'); } assert.deepEqual(R.holes(at({trip:{...o.trip, best:null, left:null}})), []);
});
// Sap in a larger unit from orbit on (0.37.0)
test('a game past 1e308 sap comes through a save whole and plays on; older builds leave it alone, and a game before orbit is written as before', () => {
  const load = f => JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', f), 'utf8')), o = load('v3-big.json'), S = R.fromSave(o); assert.ok(o.v === 3 && o.big === true && o.best > 1e180 && o.trips.some(x => x.s && x.s.best > 1e150)); assert.deepEqual(bare(S), led(now(o))); assert.match(R.fmtSap(S, S.best), /^\d\.\d\de38\d$/, 'it reads as it did');
  const b = rt(S); R.advance(S, 300e3); R.advance(b, 300e3); assert.deepEqual(JSON.parse(R.toSave(b)), JSON.parse(R.toSave(S))); assert.deepEqual(R.holes(S), []);
  assert.ok(!R.newerSave(o) && R.newerSave({...o, v:R.VERSION + 1})); assert.equal(JSON.parse(R.toSave(R.newGame(0))).v, 2); const c = R.fromSave(load('v2-core.json')); assert.ok(!c.big && JSON.parse(R.toSave(c)).v === 2);
  for (const x of ['x', 1, null]) assert.equal(R.fromSave({...load('v2-core.json'), big:x}).big, false); { const n = {...o}; delete n.big; assert.ok(R.fromSave(n).big, 'version 3 is the larger unit, also where a save has lost the word for it'); }
});
test('a save made in orbit by an older build takes the larger unit on its first pulse and loses nothing', () => {
  const o = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'v2-posts.json'), 'utf8')), S = R.fromSave(o); assert.ok(!S.big && S.told.orbit && !('big' in o)); assert.equal(S.best, o.best); R.pulse(S); assert.ok(S.big);
  assert.equal(S.best * R.SAP_BIG, o.best); assert.equal(S.trips[0].s.best * R.SAP_BIG, o.trips[0].s.best); if (o.hist.length) assert.equal(S.hist[0].sap * R.SAP_BIG, o.hist[0].sap); assert.equal(R.fmtSap(S, S.best), R.fmt(o.best));
});
test('in the larger unit a save still proves what it proved: sap enough for Tessaly and orbit, more than 1,500 Rootlets', () => {
  const o = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'v3-big.json'), 'utf8')), u = x => x / R.BIG_WAS, at = h => R.fromSave({...o, held:undefined, hist:[], ...h}), life = sap => [{n:1, e:1, r:1, ms:1, sap:u(sap)}];
  assert.deepEqual([at({hist:life(1.01e185)}).held, at({hist:life(9e184)}).held], [true, false]); const t = sap => at({life:{...o.life, made:u(1e120)}, trip:{...o.trip, best:0, sap}}).trip.best; const near = (x, y) => assert.ok(Math.abs(x * R.SAP_BIG / y - 1) < 1e-12, x + ' ' + y); near(t(true), R.ORBIT); near(t(false), 1e120);
  near(at({best:u(1e200)}).best, 1e200); assert.deepEqual([2935, 9999].map(n => at({life:{...o.life, b:[n]}}).life.b[0]), [2935, 3000]);
});
// Two games in one save (0.38.0)
const two = f => JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', f), 'utf8'));
test('a save in a challenge and one beside it come back whole, play on alike and are left alone by older builds', () => {
  const a = two('v4-turning.json'), b = two('v4-back.json'); assert.deepEqual([a.v, a.trial, a.beside.length, a.beside[0].trial, a.beside[0].big], [4, 'gardens1', 1, undefined, true]); assert.deepEqual([b.v, b.trial, b.beside[0].trial, Object.keys(b.tries)], [4, undefined, 'roots1', ['gardens1']]);
  for (const o of [a, b]) { const S = R.fromSave(o); { const G = R.fromSave(o); if (o === b) { assert.equal(G.trial, 'roots1', 'one on hold opens inside'); R.changeGame(G); } const w = now(o); assert.deepEqual(bare(G), led(w)); } assert.deepEqual(R.holes(S), []); const T = rt(S); R.advance(S, 600e3); R.advance(T, 600e3); assert.deepEqual(JSON.parse(R.toSave(T)), JSON.parse(R.toSave(S))); assert.ok(R.changeGame(S) && R.changeGame(T)); R.advance(S, 60e3); R.advance(T, 60e3); assert.deepEqual(JSON.parse(R.toSave(T)), JSON.parse(R.toSave(S))); }
  const v = f => JSON.parse(R.toSave(R.fromSave(two(f)))); for (const f of ['v2-core.json', 'v3-big.json']) { const o = v(f); assert.equal(o.v, two(f).big ? 7 : 2, f); for (const k of ['trial', 'beside', 'tries']) assert.ok(!(k in o), 'a game without challenges is written as before'); }
});
test('a damaged pair of games: the normal one is never lost quietly, and nothing invented gets in', () => {
  const a = two('v4-turning.json'), b = two('v4-back.json'), at = (o, h) => R.fromSave({...o, ...h});
  for (const x of [undefined, [], null, 'x', [null], [{v:2}], [a], [{...a.beside[0], life:null}]]) assert.equal(at(a, {beside:x}), null, 'a challenge without its normal game is no save, so a safety copy takes over');
  assert.equal(at(b, {beside:[b.beside[0]], trial:'bark1'}), null, 'two of a kind'); assert.equal(at(b, {beside:[a.beside[0]]}), null); { const S = at(b, {beside:[{v:4}]}); assert.ok(S && S.trial === '' && !S.beside.length && S.tries.gardens1, 'an unreadable challenge goes, the normal game stays'); }
  { const S = at(b, {beside:[b.beside[0], a]}); assert.equal(S.beside.length, 1); assert.ok(!('beside' in at(a, {beside:[{...a.beside[0], beside:[b]}]}).beside[0]), 'none inside another'); }
  const t = x => at(b, {tries:x, beside:undefined}).tries; for (const x of [null, 5, [], {constructor:{n:1}}, {bark9:{n:1}}, {bark1:7}]) assert.deepEqual(t(x), {}); assert.deepEqual(t({bark1:{n:-1, set:'x', ms:null}}).bark1, {n:1, set:0, ms:0, eddy:0, pay:0, last:0, news:false});
  { const S = at(a, {tries:{gardens1:b.tries.gardens1, bark1:b.tries.gardens1}, lone:['gardens', 'mind']}); assert.deepEqual([Object.keys(S.tries), S.lone], [['bark1'], ['mind']], 'its own page\u2019s reward does not count inside'); }
});
// Rounds two and three (0.39.0): only a save that knows one of them is written as version 5
test('a save in a later round, beside one or after one is version 5 and comes back whole; without one it stays version 4', () => {
  const o = two('v5-round2.json'), wr = S => JSON.parse(R.toSave(S)); assert.deepEqual([o.v, o.trial, Object.keys(o.beside[0].tries)], [5, 'gardens2', ['gardens1']]); const S = R.fromSave(o); assert.deepEqual(bare(S), led(now(o))); const T = rt(S); R.advance(S, 600e3); R.advance(T, 600e3); assert.deepEqual(wr(T), wr(S));
  assert.ok(R.changeGame(S)); assert.deepEqual([wr(S).v, wr(rt(S)).trial], [7, 'gardens2'], 'on hold'); assert.ok(!R.giveUp(S) && R.changeGame(S) && R.giveUp(S)); S.big = false; assert.equal(wr(S).v, 4, 'given up, counted as if she had not been in orbit'); S.tries.gardens2 = {...S.tries.gardens1}; const n = wr(S); assert.equal(n.v, 5, 'won'); S.big = true; { const w = wr(S); assert.equal(w.v, 7); assert.deepEqual(wr(R.fromSave(w)), w); } S.big = false; assert.ok(R.beginTrial(S, 'mind1')); assert.equal(wr(S).v, 5, 'and in another challenge'); assert.equal(R.crewMax(S), 103);
  for (const f of ['v4-turning.json', 'v4-back.json']) { const S = R.fromSave(two(f)); for (const g of [S, ...S.beside]) g.big = false; assert.equal(wr(S).v, 4, f); }
});
test('levels a turning does not allow are cut on loading, also down to none', () => { const S = R.fromSave({...two('v5-round2.json'), trial:'bark3', bark:{resin:7, knife:1e9}, study:{flow:99}}); assert.ok(R.BARK.every(x => S.bark[x.id] === 0)); assert.equal(S.study.flow, 15); });
// Several parts struck (0.41.0): only a save that knows one of these turnings is written as version 6
test('a save in a pair, beside one or after one is version 6 and comes back whole; without one it stays as it was', () => {
  const o = two('v6-pair.json'), wr = S => JSON.parse(R.toSave(S)); assert.deepEqual([o.v, o.trial, o.beside.length, Object.keys(o.tries).length], [6, 'mindgardens', 1, 16]); const S = R.fromSave(o); assert.deepEqual(bare(S), led(harder(now(o)))); assert.deepEqual(R.holes(S), []); const T = rt(S); R.advance(S, 600e3); R.advance(T, 600e3); assert.deepEqual(wr(T), wr(S));
  assert.ok(R.changeGame(S)); assert.deepEqual([wr(S).v, wr(rt(S)).trial], [7, 'mindgardens'], 'on hold'); assert.ok(!R.giveUp(S) && R.changeGame(S) && R.giveUp(S)); S.big = false; assert.equal(wr(S).v, 6, 'one is won'); delete S.tries.graftsgardens; assert.equal(wr(S).v, 5); assert.ok(R.beginTrial(S, 'mindgardens')); assert.equal(wr(S).v, 6, 'begun'); assert.equal(R.crewMax(S), 105);
  for (const [f, v] of [['v4-turning.json', 4], ['v5-round2.json', 5]]) { const S = R.fromSave(two(f)); for (const g of [S, ...S.beside]) g.big = false; assert.equal(wr(S).v, v, f); }
  const L = R.fromSave({...o, study:{flow:99, tempo:99}, crew:{beds:99}}); assert.deepEqual([L.study.flow, L.study.tempo], [2, 1], 'levels past a sixth are cut'); assert.deepEqual([L.crew.beds, L.free - (o.free || 0)], [18, 81], 'K-7s past a sixth go to the beds, and none is lost');
});
test('an outgrown game loads as it was, and nothing about the pages kept is kept in the save', () => {
  const o = two('v6-outgrown.json'), S = R.fromSave(o); assert.deepEqual(bare(S), led(now(o))); assert.deepEqual([o.v, S.sec, S.kindled, S.winters, S.fight.g], [6, 10, true, 10, R.GROUNDS.length]); assert.ok(R.keeps(S, R.FREE)); assert.deepEqual([...Object.keys(o), 'au'].sort(), Object.keys(JSON.parse(R.toSave(R.newGame(0)))).filter(k => !['posted', 'postPlan'].includes(k)).concat('big', 'tries', 'post', 'follow', 'asLast', 'crewWas').sort());
  const T = rt(S); R.advance(S, 36e5); R.advance(T, 36e5); assert.deepEqual(JSON.parse(R.toSave(T)), JSON.parse(R.toSave(S)));
});
test('the switch of the Eddy is in the save only while it is on, and older games load with it off', () => {
  for (const f of fs.readdirSync(path.join(__dirname, 'fixtures')).filter(f => f.endsWith('.json'))) { const S = R.fromSave(JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', f), 'utf8'))); if (S && !['v2-years.json', 'v6-self.json', 'v4-next.json', 'v8-ground.json', 'v9-halls.json', 'v9-rows.json', 'v9-wants.json'].includes(f)) { assert.equal(S.autoEddy, false, f); assert.ok(!R.toSave(S).includes('autoEddy'), f); } }
  const o = two('v6-self.json'), S = R.fromSave(o); assert.deepEqual([o.v, S.trial, S.autoEddy, S.autoHusk, S.beside[0].autoEddy, S.sec], [6, 'mind1', true, true, true, 2]); assert.deepEqual(bare(S), led(now(o))); R.changeGame(S); assert.ok(S.autoEddy && S.beside[0].autoHusk);
  for (const x of [1, 'yes', {}, null]) assert.equal(R.fromSave({...o, autoEddy:x}).autoEddy, false, 'only a true switch is on');
});
test('the switch for the next turning is in the save only while it is on, and a win not told of yet stays with the game at home', () => {
  for (const f of fs.readdirSync(path.join(__dirname, 'fixtures')).filter(f => f.endsWith('.json') && f !== 'v4-next.json')) { const S = R.fromSave(JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', f), 'utf8'))); if (S) { assert.equal(S.autoNext, false, f); assert.ok(!R.toSave(S).includes('autoNext'), f); } }
  const o = two('v4-next.json'), S = R.fromSave(o); assert.deepEqual([o.v, S.trial, S.autoNext, S.beside[0].autoNext, S.beside[0].tries.roots1.news, S.tries.roots1.news, S.autoGraft, S.autoBark, R.autoOpen(S), R.autoBarkOpen(S)], [4, 'mind1', true, true, true, false, true, true, true, true]); assert.deepEqual(bare(S), led(now(o))); assert.equal(R.toSave(S).length - R.toSave(Object.assign(R.fromSave(o), {autoNext:false})).length, '"autoNext":true,'.length);
  for (const x of [1, 'yes', {}, null]) assert.equal(R.fromSave({...o, autoNext:x}).autoNext, false, 'only a true switch is on');
});
// 0.50.0: the memory after orbit
test('levels of the memory after orbit come through a save whole; without one the save is written as before, and a game that can\u2019t have it loads with none', () => {
  const o = two('v6-ninth.json'), S = R.fromSave(o); assert.deepEqual([o.v, o.mem.lasting, o.big, S.told.ninth], [6, 15, true, 1]); assert.deepEqual(bare(S), led(now(o)));
  const T = rt(S); R.advance(S, 36e5); R.advance(T, 36e5); assert.deepEqual(JSON.parse(R.toSave(T)), JSON.parse(R.toSave(S)));
  const none = {...o.mem}; delete none.lasting; for (const x of [undefined, 0, -3, 'a', null, NaN]) { const N = R.fromSave({...o, mem:{...none, lasting:x}}); assert.equal(N.mem.lasting, 0); assert.ok(!('lasting' in JSON.parse(R.toSave(N)).mem)); } assert.equal(R.fromSave({...o, mem:{...none, lasting:1e9}}).mem.lasting, 280);
  const early = two('v2-kindled.json'); early.mem.lasting = 9; assert.equal(R.fromSave(early).mem.lasting, 0, 'before orbit'); const t = two('v4-turning.json'); t.mem.lasting = 9; assert.equal(R.fromSave(t).mem.lasting, 0, 'in a turning');
  t.beside[0].big = true; t.beside[0].mem.lasting = 4; const B = R.fromSave(t); assert.equal(B.beside[0].mem.lasting, 4, 'it rests with the game at home'); assert.equal(rt(B).beside[0].mem.lasting, 4);
});
// 0.63.0: the five memories of Act II
test('levels of the five memories of Act II come through a save whole; without one the save is written as before', () => {
  const FIVE = ['mdead', 'mgrow', 'mtend', 'mfire', 'msap'], o = two('v2-storey.json'), S = R.fromSave(o); assert.ok(FIVE.some(id => o.mem[id] > 0) && FIVE.some(id => !(id in o.mem)) && S.told.storey); for (const id of FIVE) assert.equal(S.mem[id], o.mem[id] || 0, id);
  assert.deepEqual(bare(S), led(o)); const T = rt(S); R.advance(S, 36e5); R.advance(T, 36e5); assert.deepEqual(JSON.parse(R.toSave(T)), JSON.parse(R.toSave(S)));
  for (const f of ['v2-kindled.json', 'v6-ninth.json', 'v9-halls.json']) { const was = JSON.parse(R.toSave(R.fromSave(two(f)))).mem; for (const id of FIVE) assert.ok(!(id in was), f + ' ' + id); }
  for (const id of FIVE) { const N = x => R.fromSave({...o, mem:{...o.mem, [id]:x}}); for (const x of [undefined, 0, -3, 'a', null, NaN]) { assert.equal(N(x).mem[id], 0); assert.ok(!(id in JSON.parse(R.toSave(N(x))).mem)); } assert.equal(N(1e9).mem[id], 12); }
});
// 0.51.0: the root after orbit
test('points in the root after orbit come through a save whole, also far past 500 in all; without one the save is written as before, and a game that can\u2019t have it loads with none', () => {
  const o = two('v6-plumb.json'), S = R.fromSave(o); assert.ok(o.v === 6 && o.big && o.life.graft.below > 100 && S.told.plumb && o.plan.includes('below')); assert.equal(o.life.order.filter(x => x === 'below').length, o.life.graft.below); assert.deepEqual(bare(S), led(now(o)));
  const T = rt(S); R.advance(S, 36e5); R.advance(T, 36e5); assert.deepEqual(JSON.parse(R.toSave(T)), JSON.parse(R.toSave(S)));
  const none = two('v6-ninth.json'); assert.ok(!('below' in none.life.graft)); { const N = R.fromSave(none); assert.equal(N.life.graft.below, 0); assert.ok(!('below' in JSON.parse(R.toSave(N)).life.graft)); }
  const L = R.fromSave(o); L.life.sr = 500; L.core.root = 99; L.plan = [...L.plan, ...Array(600).fill('below')].slice(0, 1000); L.autoGraft = true; L.au.roots = 999; R.shareRoots(L); assert.ok(L.life.order.length > 600); { const M = rt(L); assert.deepEqual([M.life.order, M.plan, M.life.graft], [L.life.order, L.plan, L.life.graft]); }
  const early = two('v6-plumb.json'); early.v = 2; early.big = false; for (const k of ['tries', 'trial', 'beside']) delete early[k]; const E = R.fromSave(early); assert.ok(!E.big && E.life.graft.below === 0 && !E.life.order.includes('below') && !E.plan.includes('below'), 'before orbit');
});
// 0.52.0: the higher ceiling and the study after orbit
test('every save of an older build that counts in the larger unit reads the same in the one of now, at home and in a turning, and plays on from there', () => {
  let n = 0; for (const f of fs.readdirSync(path.join(__dirname, 'fixtures')).filter(f => f.endsWith('.json'))) { const o = two(f), S = R.fromSave(o); if (!S || o.v >= 7) continue; const c = structuredClone(o);
    assert.deepEqual(JSON.parse(R.toSave(R.fromSave(JSON.parse(R.toSave(S))))), JSON.parse(R.toSave(S)), f + ' a second time'); if (S.trial !== (o.trial || '')) R.changeGame(S);   /* one on hold opens inside */ for (const [g, G] of [[o, S], ...(o.beside && o.beside.length ? [[o.beside[0], R.fromSave(S.beside[0], true)]] : [])]) if (g.big) { n++; for (const [x, y] of [[g.best, G.best], [g.sapAll, G.sapAll], [g.life.sap, G.life.sap], [g.life.made, G.life.made], [g.trip.best, G.trip.best], ...g.hist.map((h, i) => [h.sap, G.hist[i].sap]), ...g.trips.map((t, i) => t.s ? [t.s.best, G.trips[i].s.best] : [1, 2 ** -332])]) assert.equal(y, x * 2 ** -332, f); assert.equal(R.toSave(G).includes('"v":7'), true); }
    else assert.equal(G.best, Math.max(g.best, G.best)); assert.deepEqual(o, c, 'the save that was read stays as it is'); }
  assert.ok(n >= 9, 'games in the larger unit: ' + n);
});
test('a game at the old ceiling of 1.5e500 reads the same and goes on past it', () => {
  const o = two('v6-outgrown.json'); o.best = o.sapAll = o.life.made = o.life.sap = o.trip.best = 1e300; o.life.b[0] = 2440; o.core.sap = 60; o.life.n = o.life.n.map((_, i) => i ? 0 : 1e295); const S = R.fromSave(o); S.autoRet = false; assert.equal(R.fmtSap(S, S.best), '1.53e500'); R.advance(S, 60e3); assert.ok(S.best > 1e210 && S.life.b[0] > 2445, R.fmtSap(S, S.best) + ' ' + S.life.b[0]); assert.deepEqual(R.holes(S), []);
});
test('version 7 is for a game in the larger unit and for one with such a game beside it; damaged ones read clean', () => {
  const o = two('v7-sum.json'); { const n = {...o}; delete n.big; assert.ok(R.fromSave(n).big && R.fromSave(n).best === o.best, 'also where the word is lost'); n.trial = 'x'; assert.ok(R.fromSave(n).big && R.fromSave(n).best === o.best, 'and the turning is unknown'); }
  const t = R.fromSave(two('v4-turning.json')); assert.deepEqual([JSON.parse(R.toSave(t)).v, t.big, t.beside[0].v], [7, false, 7]); assert.ok(!R.fromSave(JSON.parse(R.toSave(t))).big, 'the turning itself counts as before');
  const w = two('v3-big.json'); for (const x of [null, 5, 'a', []]) { const S = R.fromSave({...w, trip:x, hist:[x, {sap:x}], trips:[x, {n:1, s:x}], best:x}); assert.ok(S && isFinite(S.best) && !R.holes(S).length); } assert.equal(R.fromSave({...w, life:{...w.life, sap:'x'}}).life.sap, 0);
});
test('levels of the study after orbit come through a save whole; without one the save has no word of it, and a game that can\u2019t have it loads with none', () => {
  const o = two('v7-sum.json'), S = R.fromSave(o); assert.ok(o.v === 7 && o.big && o.study.sum > 5 && o.put.sum > 0 && S.told.sum); assert.deepEqual(bare(S), led(cheaper(o))); { const paid = (n, x, b) => { for (let i = 0; i < n; i++) x += b * 10 ** i; return x; }; assert.ok(Math.abs(paid(S.study.sum, S.put.sum, 1e15) - paid(o.study.sum, 0, 1e15) - o.put.sum) < 1e16 && S.study.sum === 15, 'every point paid in counts'); }
  const T = rt(S); R.advance(S, 36e5); R.advance(T, 36e5); assert.deepEqual(JSON.parse(R.toSave(T)), JSON.parse(R.toSave(S)));
  for (const x of [undefined, 0, -3, 'a', null, NaN]) { const w = JSON.parse(R.toSave(R.fromSave({...o, study:{...o.study, sum:x}, put:{...o.put, sum:x}}))); assert.ok(!('sum' in w.study) && !('sum' in w.put)); } assert.equal(R.fromSave({...o, study:{...o.study, sum:1e9}}).study.sum, 280); { const w = JSON.parse(R.toSave(R.fromSave({...o, study:{...o.study, sum:0}, put:{...o.put, sum:5}}))); assert.ok(!('sum' in w.study) && w.put.sum === 5, 'points on the way to the first level'); }
  for (const f of ['v2-kindled.json', 'v4-turning.json']) { const e = two(f); e.study.sum = 9; e.put.sum = 5; e.desk = 'sum'; const E = R.fromSave(e); assert.deepEqual([E.study.sum, E.put.sum, E.desk], [0, 0, ''], f); }
});
const zeroCrew = p => Object.fromEntries(Object.keys(p.crew).map(k => [k, 0]));
test('points paid in at an older price buy levels of the study after orbit alone, at home in orbit alone, and stop at the last one', () => {   // 0.77.0
  for (const f of ['v2-kindled.json', 'v4-turning.json']) { const e = two(f); e.put.sum = 3e19; const E = R.fromSave(e); assert.deepEqual([E.study.sum, E.put.sum], [0, 0], f); }
  const o = two('v8-ground.json'), F = R.fromSave({...o, study:{...o.study, flow:3}, put:{...o.put, flow:1e30}}); assert.deepEqual([F.study.flow, F.put.flow], [3, R.studyCost(F, 'flow') - 1], 'one with a last level is paid up to the next level alone'); assert.equal(R.fromSave({...o, study:{...o.study, flow:3}, put:{...o.put, flow:R.studyCost(F, 'flow')}}).put.flow, R.studyCost(F, 'flow') - 1);
  const M = R.fromSave({...o, put:{...o.put, sum:Number.MAX_VALUE}}); assert.equal(M.study.sum, 280); assert.equal(R.fromSave({...o, put:{...o.put, sum:1e15}}).study.sum, 1, 'the very price buys one');
  const p = two('v6-pair.json'), L = R.fromSave({...p, crew:{...p.crew, hush:30}, late:30}); assert.ok(L.crew.hush < 30 && L.late <= L.crew.hush && R.crewHeard(L) >= 0, 'no more are new at the listening roots than stand there');
  // 0.99.0: whoever is sent away was one of the new ones, as with Move all, so those heard before still count
  { const at = (hush, late) => { const T = R.fromSave({...p, crew:{...zeroCrew(p), hush}, free:0, late}); return [T.crew.hush, T.late, R.crewHeard(T)]; }, top = R.crewWork(L); assert.deepEqual([at(top + 4, 2), at(top + 4, 4), at(top + 4, 9), at(top, 3), at(top - 1, 3)], [[top, 0, top], [top, 0, top], [top, 5, top - 5], [top, 3, top - 3], [top - 1, 3, top - 4]]); }
  const h = p.beside[0], H = R.fromSave({...h, crew:{...h.crew, beds:9}}); assert.equal(H.crew.beds, 9, 'at home nobody is sent away');
});
// 0.54.0: the chart of the system
test('a chart under way comes through a save whole and plays on; a game without one is written as before, and one that was in orbit has all of it', () => {
  const o = two('v2-chart.json'), S = R.fromSave(o); assert.ok(o.v === 2 && R.scansDone(S) === 5 && R.scanning(S) && S.told.chart && S.told.anomaly && !R.arrived(S)); assert.deepEqual(bare(S), led(now(o)));
  const T = rt(S); R.advance(S, 36e5); R.advance(T, 36e5); assert.deepEqual(JSON.parse(R.toSave(T)), JSON.parse(R.toSave(S))); assert.ok(R.mapped(S) && R.arrived(S) && S.big); assert.ok(!('scan' in JSON.parse(R.toSave(S))));
  for (const f of fs.readdirSync(path.join(__dirname, 'fixtures')).filter(f => f.endsWith('.json') && f !== 'v2-chart.json')) { const S = R.fromSave(JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', f), 'utf8'))); if (!S) continue; assert.ok(!('scan' in JSON.parse(R.toSave(S))), f); if (S.told.orbit) assert.ok(R.mapped(S) && R.arrived(S), f); }
  for (const x of [undefined, -5, 'a', null, {}, true]) assert.equal(R.fromSave({...o, scan:x}).scan, 0); assert.equal(R.fromSave({...o, scan:1e99}).scan, R.SCAN_ALL);
  const old = {...o}; delete old.scan; assert.ok(R.arrived(R.fromSave(old)) && !R.arrived(R.fromSave({...old, scan:0})), 'in orbit before there was a chart, and not told yet'); { const x = {...old, best:R.ORBIT, life:{...old.life, made:1}}; assert.ok(R.arrived(R.fromSave(x)), 'with exactly enough too'); } old.best = 1e204; const D = R.fromSave(old); assert.equal(D.scan, 0, 'at Tessaly without a chart it begins'); R.pulse(D); assert.ok(D.sec === 10 && D.scan > 0);
});
// 0.60.0: the ground. ground5: a save from 0.60.0 or 0.61.0 as this build writes it, with the two kinds of building that came later, none of them there yet
const ground5 = o => { o = structuredClone(o); Object.assign(o.site.lv, {nursery:0, hall:0}); Object.assign(o.site.left, {nursery:0, hall:0}); o.land.att.push(false, false); return o; };
const looked = (o, n) => { o = structuredClone(o); o.land.looks = n; return o; };   // since 0.97.0 a save knows the looks of the wildlife that were met. One from before gets the first and today's
test('a site under way comes through a save whole and plays on; a game that has never landed is written as before', () => {
  const o = two('v8-ground.json'); o.site.left.store = 40; const S = R.fromSave(o); assert.ok(o.v === 8 && o.land.n === 2 && o.site.y === 2 && o.site.lv.tree > 5 && o.land.stand === 'wall' && o.land.pts > 0 && o.land.core.grow === 1); assert.deepEqual(bare(S), led(looked(cheaper(ground5(o)), 5)));
  const T = rt(S); R.advance(S, 36e5); R.advance(T, 36e5); assert.deepEqual(JSON.parse(R.toSave(T)), JSON.parse(R.toSave(S))); assert.ok(S.site.lv.tree > o.site.lv.tree || S.site.wild > o.site.wild);
  for (const f of fs.readdirSync(path.join(__dirname, 'fixtures')).filter(f => f.endsWith('.json') && !/^v[89]-/.test(f))) { const w = JSON.parse(R.toSave(R.fromSave(JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', f), 'utf8'))))); assert.ok(w.v < 8 && !('land' in w) && !('site' in w), f); }
  const H = R.fromSave(o); H.site = R.newSite(); H.sec = 7; const w = JSON.parse(R.toSave(H)); assert.ok(w.v === 8 && w.land.n === 2); assert.deepEqual(R.fromSave(w).land, H.land, 'also while she is on her way back');
});
test('in a turning the ground is laid away with the normal game, and the save is version 8', () => {
  const S = R.fromSave(two('v8-ground.json')), was = JSON.stringify([S.site, S.land]); assert.ok(R.beginTrial(S, 'roots1')); assert.deepEqual([S.land.n, S.site.y], [0, 0]); R.advance(S, 6e5); assert.equal(S.site.y, 0); const o = JSON.parse(R.toSave(S)); assert.deepEqual([o.v, o.beside[0].v, 'land' in o], [8, 8, false]);
  const T = R.fromSave(o); R.giveUp(T); const [w, l] = JSON.parse(was); assert.deepEqual(T.land, l); assert.deepEqual(T.site.lv, w.lv); assert.equal(T.site.y, 2);
});
test('a site from a build that took two steps a second goes on in half as many, so it takes as long as before', () => {   // 0.100.0
  for (const f of ['v8-ground.json', 'v9-halls.json']) {
    const o = two(f), was = R.fromSave({...o, by:'0.99.0'}), none = R.fromSave(o), now = R.fromSave({...o, by:R.BUILD}); assert.equal(was.site.left.store, Math.ceil(o.site.left.store / 2)); assert.equal(was.site.hit, o.site.hit / 2); assert.equal(now.site.hit, o.site.hit); assert.equal(none.site.hit, o.site.hit);
    for (const k of ['lv', 'forage', 'crystal', 'wood', 'xp', 'wild', 'met', 'y']) assert.deepEqual(was.site[k], now.site[k], k); const again = R.fromSave(JSON.parse(R.signed(was))); assert.deepEqual(again.site, was.site, 'only once');
    const T = R.fromSave({...o, by:'0.99.0'}); assert.ok(R.beginTrial(T, 'roots1')); const t = {...JSON.parse(R.signed(T)), by:'0.98.0'}; assert.equal(R.fromSave(t).beside[0].site.hit, o.site.hit / 4, 'also the site that rests beside a turning');
  }
  assert.deepEqual(['0.60.0', '0.99.0', '0.99.12', '0.100.0', '0.101.0', '1.0.0', undefined, 5, 'x0.99.0'].map(R.twoSteps), [true, true, true, false, false, false, false, false, false]);
});
test('a building under way keeps its time over a reload, also when Quick grain was placed after it was planted', () => {
  const S = R.fromSave(two('v8-ground.json')); S.site.left.home = 0; S.site.forage = S.site.crystal = S.site.wood = 1e9; assert.ok(R.plantSite(S, 1)); const n = S.site.left.home; S.land.core.grow = 5; assert.ok(n > R.buildSecs(S, 1)); assert.equal(R.fromSave(JSON.parse(R.toSave(S))).site.left.home, n);
});
test('a kind of which exactly five stand is attuned after loading, and the clock of the site never runs ahead of the game', () => {
  const o = two('v8-ground.json'), f = (lv, x = {}) => R.fromSave({...o, ...x, land:{...o.land, att:[false, false, false, false, false]}, site:{...o.site, lv, s:1e15}});
  assert.deepEqual(f({tree:5, home:4, store:5, hedge:0, well:6, nursery:9}).land.att, [true, false, true, false, true, false, false], 'no nursery before its year'); const S = f({tree:5}, {ms:o.ms + 500}); assert.equal(S.site.s, Math.floor(S.ms / 1000)); assert.ok(S.ms % 1000 > 0);
});
test('a tampered ground comes back clean and plays on', () => {
  const o = two('v8-ground.json'), f = (land, site) => R.fromSave({...o, land:{...o.land, ...land}, site:{...o.site, ...site}});
  const S = f({place:'moon', stand:{}, pts:-3, best:99, att:'x', core:{grow:1e9, guard:-1, x:5}}, {y:9, lv:{tree:99, home:-2, store:'a', hedge:7.9}, left:{tree:1e9, hedge:1e9}, wild:1e9, met:[5, -1, 'x'], forage:-1, wood:'b', xp:null, s:1e15});
  assert.deepEqual([S.land.place, S.land.stand, S.land.pts, S.land.best, S.land.core.grow, S.land.core.guard, 'x' in S.land.core], ['coast', '', 0, 20, R.CORE_MAX, 0, false]); assert.deepEqual([S.site.y, S.site.lv, S.site.left.tree, S.site.wild, S.site.met, S.site.forage, S.site.wood, S.site.xp], [5, {tree:50, home:0, store:0, hedge:7, well:0, nursery:0, hall:0}, 0, 60, [1, 0, 0], 0, 0, 0]);
  assert.deepEqual(S.land.att, [true, false, false, true, false, false, false], 'what stands five times is attuned'); assert.equal(S.site.left.hedge, R.buildSecs(S, 3, 1)); R.advance(S, 6e5); assert.ok(!R.holes(S).length);
  assert.equal(f({}, {lv:{home:9}, left:{home:4}}).site.lv.home, 0, 'nothing stands without the tree'); assert.equal(f({}, {s:-1}).site.s, Math.floor(o.ms / 1000) - 10);
  for (const x of [null, 5, 'a', []]) for (const k of ['land', 'site']) { const S = R.fromSave({...o, [k]:x}); assert.ok(S && !R.holes(S).length && S.site.y === 0); R.advance(S, 6e4); } assert.equal(R.fromSave({...o, land:{...o.land, n:0}}).site.y, 0); assert.equal(R.fromSave({...o, big:false, v:7, trial:'zz'}).v, R.VERSION);
});
// 0.109.0: rows
test('a row under way comes through a save whole, without a new version; a site without one is written as before, and a tampered row comes back clean', () => {
  const o = two('v9-rows.json'), S = R.fromSave(o); assert.equal(o.v, 9); assert.deepEqual(o.site.row, {tree:0, home:9, store:4, hedge:0, well:0, nursery:0, hall:0}); assert.deepEqual([S.site.row, S.site.left], [o.site.row, o.site.left]); const T = rt(S); R.advance(S, 72e5); R.advance(T, 72e5); assert.deepEqual(JSON.parse(R.toSave(T)), JSON.parse(R.toSave(S))); assert.equal(S.site.lv.store, o.site.lv.store + 5); assert.ok(S.site.lv.home > o.site.lv.home + 1);
  const H = R.fromSave(two('v9-halls.json')); assert.ok(Object.values(H.site.row).every(x => x === 0)); assert.ok(!('row' in JSON.parse(R.toSave(H)).site) && 'row' in H.site, 'left out of the save alone'); assert.ok(R.beginTrial(S, 'roots1')); const B = R.fromSave(JSON.parse(R.toSave(S))); assert.ok(R.giveUp(B)); assert.deepEqual(B.site.row, S.beside[0].site.row || R.newSite().row, 'also beside a turning');
  const f = (row, site = {}, land = {}) => R.fromSave({...o, site:{...o.site, ...site, row}, land:{...o.land, ...land}}).site.row; for (const x of [null, 5, 'a', [], {home:'x'}, {home:-1}, {home:null}]) assert.ok(Object.values(f(x)).every(v => v === 0)); assert.equal(f({home:1e9}).home, 9, 'never more than one tap plants');
  assert.equal(f({home:9}, {lv:{...o.site.lv, home:37}}).home, 2, 'nor than there is room for'); assert.equal(f({home:9}, {left:{...o.site.left, home:0}}).home, 0, 'no row without one under way'); assert.equal(f({hall:3}, {lv:{...o.site.lv, hall:2}, left:{...o.site.left, hall:9}}, {att:[]}).hall, 0, 'nor of a kind that is not attuned');
});
// 0.62.0: years three to five
test('the seeds a row still has to plant come through a save whole, without a new version; without any it is written as before, and tampered ones come back clean (0.118.0)', () => {
  const o = two('v9-wants.json'), S = R.fromSave(o), none = R.newSite().want, old = two('v9-rows.json'); assert.equal(o.v, 9); assert.deepEqual([S.site.want, S.site.left], [o.site.want, o.site.left]); { const w = JSON.parse(R.toSave(S)); assert.equal(w.v, 9); assert.deepEqual(w.site.want, o.site.want); assert.ok(!('row' in w.site)); }
  const T = rt(S); R.advance(S, 72e5); R.advance(T, 72e5); assert.deepEqual(JSON.parse(R.toSave(T)), JSON.parse(R.toSave(S))); assert.ok(S.site.lv.home > o.site.lv.home + 1 && S.site.lv.well > o.site.lv.well, 'rows go on, also the one that waited for crystals');
  { const P = R.fromSave(old), w = JSON.parse(R.toSave(P)); assert.deepEqual(P.site.want, none); assert.ok(!('want' in w.site) && 'want' in P.site, 'left out of the save alone'); assert.deepEqual(w.site.row, old.site.row, 'a row paid for before 0.118.0 stays as it was'); }
  const f = (want, site = {}, land = {}) => R.fromSave({...o, site:{...o.site, ...site, want}, land:{...o.land, ...land}}).site.want; for (const x of [null, 5, 'a', [], {home:'x'}, {home:-1}, {home:null}]) assert.deepEqual(f(x), none); assert.equal(f({home:1e9}).home, 10, 'never more than one tap plants'); assert.equal(f({home:2.7}).home, 2);
  const lv = o.site.lv, left = o.site.left; assert.equal(f({home:10}, {lv:{...lv, home:37}}).home, 2, 'nor than there is room for'); assert.equal(f({home:10}, {lv:{...lv, home:37}, left:{...left, home:0}}).home, 3); assert.equal(f({home:10}, {lv:{...lv, home:35}, row:{...none, home:3}}).home, 1, 'an older row counts'); assert.equal(f({home:10}, {lv:{...lv, home:40}}).home, 0); assert.equal(f({hall:3}, {lv:{...lv, hall:2}}, {att:[]}).hall, 0, 'nor of a kind that is not attuned');
});
test('a site past its second year comes through a save whole, as version 9; a younger one keeps version 8', () => {
  const o = two('v9-halls.json'), S = R.fromSave(o); assert.ok(o.v === 9 && o.site.y === 4 && o.site.lv.hall === 3 && o.site.lv.nursery === 30); assert.deepEqual(bare(S), led(looked(cheaper(o), 17))); const T = rt(S); R.advance(S, 72e5); R.advance(T, 72e5); assert.deepEqual(JSON.parse(R.toSave(T)), JSON.parse(R.toSave(S))); assert.ok(S.site.wild > o.site.wild || S.site.lv.hall > 3 || S.site.lv.tree > o.site.lv.tree);
  const v = f => { const S = R.fromSave(two('v8-ground.json')); f(S); return JSON.parse(R.toSave(S)).v; }; assert.deepEqual([v(() => {}), v(S => { S.land.best = 8; }), v(S => { S.land.best = 9; }), v(S => { S.site.y = 3; }), v(S => { S.land.att[4] = true; }), v(S => { S.land.att[5] = true; }), v(S => { S.land.att[6] = true; })], [8, 8, 9, 9, 8, 9, 9]);
  assert.ok(R.beginTrial(S, 'roots1')); const w = JSON.parse(R.toSave(S)); assert.deepEqual([w.v, w.beside[0].v], [9, 9], 'also while the normal game rests beside a turning'); const B = R.fromSave(w); R.giveUp(B); assert.equal(B.site.lv.hall, S.beside[0].site.lv.hall);
  const old = R.fromSave(two('v8-ground.json')); assert.deepEqual([old.site.lv.nursery, old.site.lv.hall, old.land.att.length], [0, 0, 7]);
});
test('a building under way keeps its time over a reload, also when nurseries have grown since it was planted', () => {
  const S = R.fromSave(two('v9-halls.json')); S.site.left.home = 0; S.site.lv.home = 30; S.site.lv.nursery = 0; S.site.forage = S.site.crystal = S.site.wood = 1e12; assert.ok(R.plantSite(S, 1)); const n = S.site.left.home; S.site.lv.nursery = 30; assert.ok(n > R.buildSecs(S, 1)); assert.equal(R.fromSave(JSON.parse(R.toSave(S))).site.left.home, n);
});
test('the text the screen writes names the version that wrote it, and the mark changes nothing in the game', () => {
  const d = path.join(__dirname, 'fixtures'); let n = 0;
  for (const f of fs.readdirSync(d).filter(f => f.endsWith('.json'))) { const S = R.fromSave(JSON.parse(fs.readFileSync(path.join(d, f), 'utf8'))), {by, ...o} = JSON.parse(R.signed(S)); assert.equal(by, R.BUILD, f); assert.deepEqual(o, JSON.parse(R.toSave(S)), f); assert.equal(R.toSave(R.fromSave(JSON.parse(R.signed(S)))), R.toSave(R.fromSave(JSON.parse(R.toSave(S)))), f); n++; }
  assert.ok(n >= 45); for (const by of [null, 5, {}, '<b>']) { const o = JSON.parse(R.toSave(R.newGame(0))); assert.equal(R.toSave(R.fromSave({...o, by})), R.toSave(R.fromSave(o))); }
  assert.ok(!/toSave\(/.test(fs.readFileSync(path.join(__dirname, '../js/app.js'), 'utf8')), 'the screen writes no save without it');
});
test('the year of each story (0.88.0): only a game that has told one since writes it, older builds and damaged entries take nothing else along', () => {
  const load = f => JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', f), 'utf8')), S = R.fromSave(load('v2-tessaly.json')); assert.ok(!('years' in JSON.parse(R.toSave(S))), 'an old save stays as it was'); assert.deepEqual(S.years, {});
  const N = R.newGame(0); R.tell(N); N.life.b[0] = 1; R.tell(N); assert.deepEqual(JSON.parse(R.toSave(N)).years, {wake:0, root:0}); assert.equal(JSON.parse(R.toSave(N)).v, 2, 'no new version: an older build only drops it'); assert.deepEqual(rt(N).years, N.years);
  const o = load('v2-years.json'), Y = R.fromSave(o), ys = R.logYears(Y); assert.ok(Object.keys(o.years).length > 40); assert.deepEqual(Y.years, o.years); assert.deepEqual(ys, o.log.map(i => 240 + 5 * o.years[i])); assert.deepEqual(rt(Y).years, o.years); assert.equal(ys[o.log.indexOf('storey')], 360);
  const bad = {...o, years:{...o.years, wake:-1, root:1.5, ring:49, galleries:'2', nothing:3, bark:null}}, B = R.fromSave(JSON.parse(JSON.stringify(bad))); for (const k of ['wake', 'root', 'ring', 'galleries', 'nothing', 'bark']) assert.ok(!(k in B.years), k); assert.equal(R.logYears(B).length, o.log.length); assert.ok(R.logYears(B).every(y => y >= 240 && y <= 480 && y % 5 === 0));
  for (const years of [null, 7, 'x', [], [1, 2]]) assert.deepEqual(R.fromSave({...o, years}).years, {});
  { const {years, ...before} = o, P = R.fromSave(before); assert.deepEqual(P.log, Y.log); assert.deepEqual({...P, years:0}, {...Y, years:0}, 'nothing but the years hangs on it'); }
  // a turning has a log and years of its own, and home keeps its own beside it
  { const T = R.fromSave(load('v4-turning.json')), H = {...T.beside[0]}; R.tell(T); const mine = {...T.years}; assert.ok(!T.beside[0].years); T.beside[0] = {...H, years:{wake:0}}; const U = rt(T); assert.deepEqual(U.years, mine); assert.deepEqual(U.beside[0].years, {wake:0}); R.giveUp(U); assert.equal(U.trial, ''); assert.deepEqual(U.years, {wake:0}); }
});
// 0.91.0: planted faults showed that the time left on a hearth tree, a nursery or a hall, and three of the footholds, could get lost on loading without a word
test('every building under way and every foothold comes through a save, each with a number of its own', () => {
  const S = R.fromSave(two('v9-halls.json')); S.site.y = R.GROUND_YEARS; R.BUILDS.forEach((x, i) => { if (S.site.lv[x.id] >= R.buildMax(S)) S.site.lv[x.id]--; S.site.left[x.id] = i + 1; }); R.GROUND.forEach((x, i) => { S.land.core[x.id] = i + 1; });
  const T = rt(S); assert.deepEqual(T.site.left, S.site.left); assert.deepEqual(T.land.core, S.land.core); assert.deepEqual(Object.values(T.site.left), R.BUILDS.map((x, i) => i + 1)); assert.deepEqual(Object.values(T.land.core), R.GROUND.map((x, i) => i + 1));
});
// 0.95.0: two orders. Only a game that uses them has them in the save
test('the order for the Eddy and the switch for buildings come through a save, and a save without them reads as off and on', () => {
  const o = two('v9-halls.json'), S = R.fromSave(o); assert.deepEqual([S.eddyBy, S.autoSite, 'eddyBy' in JSON.parse(R.toSave(S)), 'autoSite' in JSON.parse(R.toSave(S))], [0, true, false, false]);
  S.eddyBy = 6; S.autoSite = false; const w = JSON.parse(R.toSave(S)), T = R.fromSave(w); assert.deepEqual([w.v, T.eddyBy, T.autoSite], [9, 6, false]); for (const x of [1, '6', -3, null, {}]) assert.equal(R.fromSave({...w, eddyBy:x}).eddyBy, 0); for (const x of [0, null, 'no']) assert.equal(R.fromSave({...w, autoSite:x}).autoSite, true);
  assert.ok(R.beginTrial(T, 'roots1')); assert.deepEqual([T.eddyBy, T.autoSite, T.beside[0].eddyBy, T.beside[0].autoSite], [0, true, 6, false]); const B = R.fromSave(JSON.parse(R.toSave(T))); assert.ok(R.giveUp(B)); assert.deepEqual([B.eddyBy, B.autoSite], [6, false], 'they wait at home');
});
// 0.96.0: what WARDEN leans on. In the save only where it differs from K-7s at home and from nothing inside a turning, so all older saves stay as they are
test('what WARDEN leans on comes through a save, and a turning begun before 0.96.0 goes on without', () => {
  const o = two('v4-turning.json'), S = R.fromSave(o); assert.deepEqual([o.lean, S.lean, S.beside[0].lean], [undefined, '', undefined]); const w = JSON.parse(R.toSave(S)); assert.ok(!('lean' in w) && !('lean' in w.beside[0]) && w.v === 7); assert.equal(R.tendSpeed(S), R.tendSpeed({...S, lean:'fire'}));
  assert.ok(R.giveUp(S)); assert.equal(S.lean, 'tend');
  for (const l of ['study', 'tend', 'fire']) { const T = R.fromSave(JSON.parse(R.toSave(S))); assert.ok(R.beginTrial(T, 'bark1', l)); const j = JSON.parse(R.toSave(T)), B = R.fromSave(j); assert.deepEqual([j.lean, j.beside[0].lean, B.lean, B.beside[0].lean || 'tend', j.v], [l, l === 'tend' ? undefined : l, l, l, 7]); assert.ok(R.giveUp(B)); assert.equal(B.lean, l); }
  const home = two('v9-halls.json'); assert.ok(!('lean' in JSON.parse(R.toSave(R.fromSave(home))))); for (const x of [1, '', 'toString', '__proto__', null, {}, ['fire']]) { assert.equal(R.fromSave({...home, lean:x}).lean, 'tend'); assert.equal(R.fromSave({...o, lean:x}).lean, ''); }
});
// 0.97.0: two small entries, the looks met (land.looks) and the moment the site was whole (site.q). Both are written only once there is something to write, and the version stays
test('the looks met and the moment the site was whole come through a save; without them it is written as before, and damaged ones read clean', () => {
  const load = f => JSON.parse(R.toSave(R.fromSave(two(f)))), o = load('v9-halls.json'); assert.deepEqual([o.v, o.land.looks, 'q' in o.site], [9, 17, false]);
  { const S = R.fromSave(two('v8-ground.json')); S.site.wild = 0; S.land.looks = 0; const w = JSON.parse(R.toSave(S)); assert.ok(!('looks' in w.land)); assert.equal(S.land.looks, 0, 'and the game itself is left alone'); assert.equal(R.fromSave(w).land.looks, 0, 'no fight won, no look'); }
  const looks = x => R.fromSave({...o, land:{...o.land, looks:x}}).land.looks; assert.deepEqual([looks(9), looks(31), looks(32), looks(1e9), looks(2.7)], [9, 31, 31, 31, 2]); for (const x of [0, -4, 'a', null, {}, undefined]) assert.equal(looks(x), 17, 'worked out anew: ' + x);
  const W = R.fromSave(two('v9-halls.json')); Object.assign(W.site, {y:R.GROUND_YEARS, wild:60}); for (const b of R.BUILDS) { W.site.lv[b.id] = R.buildMax(W); W.site.left[b.id] = 0; } assert.ok(R.siteDone(W)); R.advance(W, 5000); const q = W.site.q; assert.ok(q > 0 && q <= W.ms);
  const w = JSON.parse(R.toSave(W)), at = (x, site = {}) => R.fromSave({...w, site:{...w.site, ...site, q:x}}).site.q; assert.deepEqual([w.v, w.site.q, at(q), at(1e15)], [9, q, q, W.ms]); for (const x of [0, -1, 'a', null, {}]) assert.equal(at(x), undefined); assert.equal(at(q, {wild:59}), undefined, 'a site that is not whole has none');
});
// 0.103.0 (owner's pick, 2026-12-30): automations bought with sap. What an older game gets of them, for every fixture there was: those whose work it had by itself, at the first level
test('every older save keeps what ran by itself, at the first level, and nothing else', () => {
  const d = path.join(__dirname, 'fixtures'), all = 'grow,roots,mem,ret,bark,mind,crew,eddy,husk', none = '', by = {'v1-first-life-031':none, 'v2-first-life-090':'grow,roots', 'v2-feats':'grow,roots', 'v1-galleries':'grow,roots', 'v2-roots':'grow,roots', 'v1-bark':'grow,roots', 'v1-door':'grow,roots,bark,mind', 'v2-tenth':'grow,roots,bark,mind,crew', 'v2-gardens':'grow,roots,mem,ret,bark,mind,crew', 'v2-eddy':'grow,roots,mem,ret,bark,mind,crew,eddy', 'v2-core':all.replace(',husk', ''), 'v2-tessaly':all, 'v9-halls':all};
  for (const f in by) { const S = R.fromSave(JSON.parse(fs.readFileSync(path.join(d, f + '.json'), 'utf8'))); assert.equal(R.AUTOS.filter(x => S.au[x.id]).map(x => x.id).join(), by[f], f); }
  for (const x of fs.readdirSync(d).filter(x => x.endsWith('.json') && !['v2-autos.json', 'v2-autobuy.json', 'v9-orders.json', 'v9-rows.json', 'v9-wants.json'].includes(x))) { const raw = JSON.parse(fs.readFileSync(path.join(d, x), 'utf8')), S = R.fromSave(raw); assert.ok(!('au' in raw) && R.AUTOS.every(a => S.au[a.id] <= 1) && !S.au.off, x); assert.deepEqual(rt(S).au, S.au, x); }
});
test('a game with automations bought comes through a save whole and plays on; an older build finds a save it can read', () => {
  const o = two('v2-autos.json'), S = R.fromSave(o); assert.ok(o.v === 2 && o.returns > 0 && o.au.grow > 1 && o.autoBark === false && o.au.bark > 0); assert.deepEqual(JSON.parse(R.toSave(S)), Object.fromEntries(Object.entries({...led(o), au:{...o.au, auto:0, core:0}}).filter(([k]) => !['by', 'at', 'sum'].includes(k) || k in JSON.parse(R.toSave(S))))); const T = rt(S); R.advance(S, 6e5); R.advance(T, 6e5); assert.deepEqual(JSON.parse(R.toSave(T)), JSON.parse(R.toSave(S))); assert.ok(S.life.sap !== o.life.sap);
});
// 0.106.0: the two automations sold after the first time through the Eddy, and their switches
test('the automations that buy the others and place core memories come through a save; an older one has neither, and off is written as nothing', () => {
  const o = two('v2-autobuy.json'), S = R.fromSave(o); assert.ok(o.winters > 0 && o.autoAll === true && o.autoCore === true && S.autoAll && S.autoCore && S.au.auto === 1 && S.au.core === 1); assert.deepEqual(rt(S), S); const T = rt(S); R.advance(S, 6e5); R.advance(T, 6e5); assert.equal(R.toSave(T), R.toSave(S));
  for (const k of ['autoAll', 'autoCore']) { const w = {...o}; delete w[k]; assert.equal(R.fromSave(w)[k], false); for (const x of [1, 'true', null, {}]) assert.equal(R.fromSave({...o, [k]:x})[k], false); T[k] = false; assert.ok(!(k in JSON.parse(R.toSave(T)))); }
  const A = R.fromSave(two('v2-autos.json')); assert.deepEqual([A.autoAll, A.autoCore, A.au.auto, A.au.core], [false, false, 0, 0]);
});
