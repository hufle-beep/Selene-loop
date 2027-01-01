const test = require('node:test'), assert = require('node:assert');
const {R, husksByHand:husks, nextRoot} = require('../tools/bot.js');
// Automations bought with sap (0.103.0). own: every one of them, by default with more levels than there are, so a pulse buys all there is. G: a game that has those of the sections it is in, as games before 0.103.0 had them
const own = (S, n = 99, ids = R.AUTOS.map(x => x.id)) => { ids.forEach(k => S.au[k] = n > 5 ? n : Math.min(n, R.AUTOS.find(x => x.id === k).max)); return S; };
const G = f => { const S = own(R.newGame(0)); f && f(S); for (const x of R.AUTOS) S.au[x.id] = 0; const w = S.winters > 0, ret = w || R.crewAll(S) >= R.RET_AT, h = {grow:w || S.sec > 0, roots:w || S.sec > 0, mem:ret || S.sec > 4, ret, bark:w || S.sec > 2, mind:w || S.sec > 2, crew:w || S.sec > 3, eddy:w || S.sec >= R.WINTER, husk:Math.max(S.coreSec, S.sec) >= R.WATCH}; return own(S, 99, Object.keys(h).filter(k => h[k])); };
const old = S => { const o = JSON.parse(R.toSave(S)); delete o.au; return R.fromSave(o); };   // the same game written by a build before 0.103.0
const EACH = R.GRAFTS.filter(x => !x.orbit).flatMap(x => Array(x.max).fill(x.id)), CREWS = n => '01234'.repeat(200).slice(0, n);   // an order with every root full, and one for n K-7s, one to each post in turn
const turn = (id, f) => { const S = own(begun(id)); f && f(S); return S; };   // a stray turning with every automation bought there
const all = S => JSON.parse(R.toSave(S)), ALL = R.FEATS.map(x => x.id);
const FIVE = ['mdead', 'mgrow', 'mtend', 'mfire', 'msap'];   // the memories of 0.63.0, one with each section of Act II
const ten = S => { S.sec = Math.max(S.sec, 4); S.crew.beds = 10; };   // ten K-7s tended: returns are open

test('ids are unique, and every requirement and unlock exists', () => {
  for (const l of [R.GROWTHS, R.MEMORY, R.GRAFTS, R.BARK, R.STUDIES, R.POSTS, R.SECTIONS, R.STORY, R.GROUNDS, R.HUSKS]) assert.equal(new Set(l.map(x => x.id)).size, l.length);
  const m = new Set(R.MEMORY.map(x => x.id));
  R.MEMORY.forEach(x => x.req && assert.ok(m.has(x.req[0]), x.id)); R.GROWTHS.forEach(x => x.mem && assert.ok(m.has(x.mem), x.id));
});
test('a new game can always start: the first Rootlet is affordable, a second soon', () => {
  const S = G(); assert.ok(R.grow(S, 0)); assert.equal(S.life.sap, 0); R.advance(S, 40000); assert.ok(R.grow(S, 0));
});
test('nothing is made without a growth, and locked growths cannot be bought', () => {
  const S = G(); R.advance(S, 60000); assert.equal(S.life.made, 0); S.life.sap = 1e200; assert.ok(!R.grow(S, 3)); assert.ok(R.grow(S, 2));
});
test('buying many costs the same as buying one at a time and never overspends', () => {
  const a = G(S => S.life.sap = 5e4), b = G(S => S.life.sap = 5e4); let k = 0;
  R.grow(a, 0, 100); while (R.grow(b, 0, 1)) k++;
  assert.equal(a.life.b[0], k); assert.ok(Math.abs(a.life.sap - b.life.sap) < 1e-6); assert.ok(a.life.sap >= 0);
});
test('each growth makes the one before it', () => {
  const S = G(S => { S.life.n[2] = 10; S.life.b[2] = 1; }); R.advance(S, 5000); assert.ok(S.life.n[1] > 0); assert.equal(S.life.n[0] > 0, true);
});
test('rings: each needs more than the last, whatever the memory level', () => {
  for (const lv of [0, 6, 12, 18]) { const S = G(S => S.mem.ring = lv); for (let k = 0; k < 80; k++) assert.ok(R.sapReq(S, k + 1) > R.sapReq(S, k), `level ${lv}, ring ${k}`); }
  for (let k = 0; k < 40; k++) assert.ok(R.pulseReq(k + 1) > R.pulseReq(k));
});
test('returns open with the tenth tended K-7, and the needed rings rise by more and more: +1, +1, +2, +2, +3, +3', () => {
  const S = G(S => { S.sec = 4; S.life.sr = 100; S.crew.beds = 8; S.free = 1; }); assert.ok(!R.retOpen(S) && !R.canReturn(S)); assert.equal(R.doReturn(S), 0); assert.equal(S.returns, 0);
  S.free = 2; assert.ok(R.retOpen(S) && R.canReturn(S)); assert.ok(R.doReturn(S) > 0); assert.equal(S.returns, 1); assert.ok(R.retOpen(S));   // the K-7s stay, and so do returns
  assert.deepEqual(Array.from({length:15}, (_, n) => R.needAt(n)), [60, 61, 62, 64, 66, 69, 72, 76, 80, 85, 90, 96, 102, 109, 116]);
  const T = G(S => { ten(S); S.returns = 40; }); for (let n = 0; n < 6; n++) { assert.deepEqual([T.rise, R.needRings(T)], [n, R.needAt(n)]); T.life.sr = R.needAt(n) - 1; assert.equal(R.doReturn(T), 0); assert.equal(T.rise, n); T.life.sr++; assert.ok(R.doReturn(T) > 0); }
  assert.deepEqual([T.returns, T.rise], [46, 6], 'the count of all returns has no say in it');
});
test('a return keeps what it says it keeps, and clears the rest', () => {
  const S = G(S => { S.sec = 4; S.crew.beds = 11; S.dead = 50; S.wounds = 12; S.mem.sap = 2; S.mem.tier1 = 1; S.bark.resin = 1; S.life.sr = 45; S.life.pr = 23; S.life.n[0] = 9; S.life.b[0] = 9; S.life.sap = 1e9; R.graft(S, 'sapwood'); R.graft(S, 'echo'); });
  const e = R.echoGain(S); assert.ok(e > 0); assert.equal(R.doReturn(S), e); assert.equal(S.echoes, e);
  assert.deepEqual([S.sec, S.dead, S.wounds, S.mem.sap, S.mem.tier1, S.bark.resin, S.crew.beds], [4, 50, 12, 2, 1, 1, 11]);
  assert.deepEqual([R.rings(S), S.life.n[0], S.life.b[0], S.life.graft.sapwood, S.life.sap, S.life.order.length], [0, 0, 0, 0, 10, 0]);
});
test('more rings and more K-7s give more echoes; each K-7 brings the same share', () => {
  const S = G(ten); let p = -1; for (let i = 0; i < 80; i++) { S.life.sr = i; const e = R.echoGain(S); assert.ok(e >= p); p = e; }
  S.life.sr = 60; const one = Math.pow(60, 1.35) * 2; assert.equal(R.echoGain(S), Math.floor(one * 10)); S.free = 5; assert.equal(R.echoGain(S), Math.floor(one * 15 + 1e-9));   // waiting ones count too
});
test('Roots: one point a ring, closed before the Galleries open, all taken back', () => {
  const S = G(S => S.life.sr = 2); assert.ok(!R.graft(S, 'sapwood')); assert.equal(R.graftPts(S), 0); S.sec = 1; assert.ok(!R.graft(S, 'mend'));
  assert.ok(R.graft(S, 'sapwood') && R.graft(S, 'sapwood') && !R.graft(S, 'sapwood')); assert.ok(Math.abs(R.graftV(S, 'sapwood') - Math.pow(120, 2 / 50)) < 1e-9);
  R.clearGrafts(S); assert.equal(R.graftPts(S), 2); assert.equal(R.graftV(S, 'sapwood'), 1);
});
test('0.45.1: one root point taken back at a time, the last placed in that root', () => {
  const S = G(S => { S.sec = 1; S.life.sr = 12; }); for (let i = 0; i < 11; i++) assert.ok(R.graft(S, i % 3 ? 'deep' : 'sapwood')); assert.equal(S.mem.tier1, 1); const was = S.life.order;
  assert.ok(!R.ungraft(S, 'beat'), 'nothing placed there'); assert.ok(!R.ungraft(S, 'toString') && !R.ungraft(S, undefined)); assert.equal(R.graftPts(S), 1);
  assert.ok(R.ungraft(S, 'sapwood')); assert.equal(R.graftPts(S), 2); assert.equal(S.life.graft.sapwood, 3); assert.equal(S.life.graft.deep, 7); assert.equal(S.mem.tier1, 1, 'what it opened stays open');
  assert.deepEqual(S.life.order, was.filter((x, i) => i !== 9), 'the order of the others stays'); assert.equal(was.length, 11, 'in a list of its own');
  const T = R.fromSave(JSON.parse(R.toSave(S))); assert.deepEqual([T.life.graft, T.life.order, R.graftPts(T)], [S.life.graft, S.life.order, 2]);
  for (const n of [2, 1, 0]) { assert.ok(R.ungraft(S, 'sapwood')); assert.equal(S.life.graft.sapwood, n); } assert.ok(!R.ungraft(S, 'sapwood')); assert.equal(S.life.graft.sapwood, 0);
  S.lock = 'roots'; assert.ok(!R.ungraft(S, 'deep'), 'not under ward-lock'); assert.equal(S.life.graft.deep, 7);
  // a plan with nothing more to give is remembered by the list and its length: a point moved from one root to another keeps the length
  const P = G(S => { S.coreSec = 9; S.sec = 2; S.life.sr = 2; S.autoGraft = true; S.plan = ['deep', 'sapwood']; }); R.shareRoots(P); assert.deepEqual(P.life.order, ['deep', 'sapwood']); R.shareRoots(P); assert.equal(R.graftPts(P), 0);
  assert.ok(R.ungraft(P, 'deep') && R.graft(P, 'beat')); P.life.sr = 3; R.shareRoots(P); assert.deepEqual(P.life.order, ['sapwood', 'beat', 'deep']);
});
test('Roots open Boughs, Burls and Crowns at 11, 21 and 40 points placed in one life, for good', () => {
  const S = G(S => { S.sec = 1; S.life.sr = 60; }), open = () => [3, 4, 5].map(i => { S.life.sap = 1e30; return +(R.growPlan(S, i, 1).k > 0); }).join(''), got = [];
  for (let n = 1; n <= 42; n++) { assert.ok(R.graft(S, n % 2 ? 'sapwood' : 'deep')); if (open() !== (got.length ? got[got.length - 1][1] : '000')) got.push([n, open()]); } assert.deepEqual(got, [[11, '100'], [21, '110'], [40, '111']]);
  R.clearGrafts(S); assert.equal(open(), '111');
});
test('each section adds one upgrade to every menu before it: 1, 2, 3, then 4 with returns and 5 with the Ember Crown', () => {
  const at = f => { const S = G(f), n = l => l.length; return [n(R.GRAFTS.filter(x => R.graftOpen(S, x.id))), n(R.BARK.filter(x => R.barkOpen(S, x.id))), R.studyOpen(S) ? n(R.studySort(S)) : 0, n(R.POSTS.filter(x => R.postOpen(S, x.id)))].join(' '); };
  assert.deepEqual([0, 1, 2, 3, 4].map(k => at(S => S.sec = k)).concat(at(ten), at(S => { ten(S); S.sec = 5; })), ['0 0 0 0', '3 0 0 0', '4 4 0 0', '5 5 4 0', '6 6 5 4', '7 7 6 5', '8 8 7 5']);   // the gardens' fifth has no post: every K-7 warms the fire
  { const M = G(S => { S.sec = 4; S.mem.sap = 1; }); assert.ok(!R.memOpen(M, 'warm')); M.sec = 5; assert.ok(R.memOpen(M, 'warm')); }
  const S = G(S => { S.sec = 4; S.dead = 1e9; S.free = 9; S.life.sr = 9; }); assert.ok(!R.graft(S, 'echo') && !R.mendBuy(S, 'marrow') && !R.choose(S, 'recall') && !R.postK7(S, 'hush'));   // what is hidden can't be bought either
  S.free = 10; assert.ok(R.graft(S, 'echo') && R.mendBuy(S, 'marrow') && R.choose(S, 'recall') && R.postK7(S, 'hush'));
});
test('what an old save holds for a hidden upgrade waits for it: points in Root recall, K-7s for the listening roots', () => {
  const S = G(S => { S.sec = 4; S.desk = 'recall'; S.life.pts = 50; S.postPlan = '22'; S.share = true; S.free = 2; }); R.studyFlow(S); R.crewFlow(S); assert.deepEqual([S.life.pts, S.put.recall, S.free, S.crew.hush], [50, 0, 2, 0]);
  S.crew.beds = 8; R.studyFlow(S); R.crewFlow(S); assert.deepEqual([S.life.pts, S.put.recall, S.free, S.crew.hush], [0, 50, 0, 2]);
  const M = G(S => { S.sec = 4; S.desk = 'recall'; S.move = true; S.life.pts = 5; }); R.studyFlow(M); assert.equal(M.desk, 'grain');   // moving on by itself, it takes another
});
test('memory and bark: need their price, stop at the top level', () => {
  const S = G(S => { ten(S); S.sec = 10; S.fire = 10; S.kindled = true; }); assert.ok(!R.remember(S, 'sap')); S.echoes = 1e300; assert.ok(!R.remember(S, 'gain')); for (const i of ['tier1', 'tier2', 'tier3', 'warden']) assert.ok(!R.memOpen(S, i) && !R.remember(S, i), i);   // Roots and the Heartwood open those
  for (const m of R.MEMORY.filter(m => !m.open && !m.orbit)) { let n = 0; while (R.remember(S, m.id) && n < 999) { S.echoes = 1e300; n++; } assert.equal(S.mem[m.id], m.max, m.id); }
  for (const b of R.BARK) { S.dead = 1e300; while (R.mendBuy(S, b.id)) S.dead = 1e300; assert.equal(S.bark[b.id], b.max, b.id); }
});
test('spending echoes: until nothing is affordable, and nothing that is closed', () => {
  const go = (echoes, mem) => { const S = G(S => { S.returns = 1; S.echoes = echoes; Object.assign(S.mem, mem); }), got = R.spendEchoes(S); return [got.join(' '), S.echoes]; };
  assert.deepEqual(go(2, {}), ['', 2]); assert.deepEqual(go(3, {}), ['sap', 0]);          // the exact price is enough
  assert.deepEqual(go(19, {}), ['sap sap store pulse', 0]);   // 3; then a round of 6, 6 (equal prices: the list goes first) and 4
  assert.deepEqual(go(1000, {sap:60, pulse:20, ring:12, gain:20, store:6}), ['', 1000]);   // the Heartwood is closed: nothing of WARDEN's is for sale
  const S = G(S => { S.echoes = 1e300; S.sec = 5; }); R.spendEchoes(S); for (const m of R.MEMORY.filter(m => !m.open)) if (m.orbit) assert.equal(S.mem[m.id], 0); else assert.equal(S.mem[m.id], m.sec > 5 || m.kin ? 0 : m.max, m.id);
});
test('spending echoes goes in rounds: one level of each memory there are echoes for, dearest first by the prices at the round\u2019s start, at the listed price', () => {
  for (const echoes of [40, 95, 400, 2500, 1e5, 1e8]) {
    const mk = () => G(S => { S.sec = 5; S.returns = 3; S.echoes = echoes; S.mem.sap = 2; }), S = mk(), T = mk(), got = R.spendEchoes(S), sale = () => R.MEMORY.filter(m => T.mem[m.id] < m.max && R.memOpen(T, m.id)), can = () => sale().filter(m => R.memCost(T, m.id) <= T.echoes); let n = 0;
    while (can().length) { const cost = {}, was = {...T.mem}; sale().forEach(m => cost[m.id] = R.memCost(T, m.id));   // a round played by hand
      for (const id of Object.keys(cost).sort((a, b) => cost[b] - cost[a])) if (T.echoes >= cost[id]) { assert.equal(got[n++], id, echoes + ': buy ' + n); assert.ok(R.remember(T, id)); }
      for (const m of R.MEMORY) assert.ok(T.mem[m.id] <= was[m.id] + 1); }
    assert.equal(n, got.length); assert.deepEqual([S.mem, S.echoes], [T.mem, T.echoes]); assert.ok(S.echoes >= 0);
  }
  const S = G(S => { S.returns = 1; S.echoes = 1000; Object.assign(S.mem, {sap:2, pulse:1}); }); assert.equal(R.spendEchoes(S).slice(0, 10).join(' '), 'sap pulse gain ring store sap pulse gain store ring');
});
test('the Heartwood\u2019s door needs both the sap and the mended hull', () => {
  const S = G(S => { S.sec = 2; S.life.made = 1e29; S.wounds = 70; }); R.pulse(S); assert.equal(S.sec, 2); S.wounds = R.HULL; R.pulse(S); assert.equal(S.sec, 3); assert.ok(S.done);
});
test('in a turning growths grow by themselves once that is bought there, and each section opens those of the one before it', () => {
  const open = S => [R.autoOpen, R.autoGraftOpen, R.autoMemOpen, R.autoBarkOpen].map(f => +f(S)).join('');
  assert.deepEqual([0, 5, 9].map(k => open(Object.assign(begun('gardens1'), {sec:k}))), ['0000', '0000', '0000'], 'no section switches anything on'); assert.equal(open(turn('gardens1')), '1111');
  const self = f => { const S = turn('gardens1', f); return R.GROWTHS.map((g, i) => +R.growsSelf(S, i)).join(''); };
  assert.deepEqual([[], [1], [1, 1], [3, 2, 1], [0, 0, 1]].map(b => self(S => b.forEach((n, i) => S.life.b[i] = n))), ['1110000', '1110000', '1110000', '1110000', '1110000'], 'every growth that is open, from the first pulse on');
  assert.equal(self(S => { S.sec = 3; for (const x of R.GROWTHS) if (x.mem) S.mem[x.mem] = 1; }), '1111111');
  const S = begun('gardens1'); S.life.sap = 5000; R.pulse(S); assert.deepEqual(S.life.b, [0, 0, 0, 0, 0, 0, 0], 'by hand until it is bought'); S.au.grow = 1; R.pulse(S); assert.deepEqual(S.life.b.slice(0, 4), [1, 1, 1, 0], 'then one of each');
});
test('in a turning grafted memory spends with the pulse after a return, and buys what the button buys', () => {
  const mk = on => turn('gardens1', S => { ten(S); S.sec = 5; S.returns = 4; S.autoMem = on; S.au.mem = 999; S.mem.sap = 2; S.echoes = 100; S.life.sr = 70; });
  const a = mk(true), b = mk(false); for (const S of [a, b]) assert.ok(R.doReturn(S)); assert.equal(b.mem.sap, 2); assert.equal(a.mem.sap, 2, 'at the next pulse, as at home'); R.autoSpend(a);
  R.spendEchoes(b); assert.deepEqual([a.mem, a.echoes], [b.mem, b.echoes]); assert.ok(a.mem.store > 0); assert.equal(b.life.sap, 10);
});
// Automations bought with sap in the normal game (0.103.0, owner's pick "1. Early, echoes and returns first")
const sapped = (S, x = 1e300) => { S.life.sap = x; return S; }, IDS = R.AUTOS.map(x => x.id), FLAG = Object.fromEntries(R.AUTOS.filter(x => x.sw).map(x => [x.id, x.sw])), EARLY = IDS.filter(k => k !== 'auto' && k !== 'core');   // EARLY: those sold before the first time through the Eddy
test('nothing runs by itself before the first return: no growth, root, study, deadwood, K-7, echo or return, wherever she is', () => {
  for (const sec of [0, 1, 2, 3, 4, 5]) { const S = R.newGame(0); Object.assign(S, {sec, dead:1e9, echoes:1e9, free:12, autoGraft:true, autoMem:true, autoBark:true, autoRet:true}); S.life.sr = 70; S.life.sap = 1e4; S.life.b[2] = S.life.n[2] = 1; if (sec > 2) S.life.pts = 1e6;
    const has = () => JSON.stringify([S.life.b, S.life.order, S.bark, S.mem, S.study, S.crew, S.returns, S.au]), was = has(); R.advance(S, 60e3); assert.equal(has(), was, 'section ' + sec); assert.ok(!R.autosOpen(S) && IDS.every(k => !R.autoThere(S, k) && !R.autoBuy(sapped(S), k))); }
});
test('the list opens with the first return and stays through the Eddy; each automation shows once its page has been reached', () => {
  const at = f => { const S = R.newGame(0); f(S); return IDS.filter(k => R.autoThere(S, k)).join(); };
  assert.deepEqual([S => { S.sec = 4; }, S => { S.sec = 4; S.returns = 1; }, S => { S.sec = 7; S.returns = 1; }, S => { S.sec = 9; S.returns = 1; }, S => { S.winters = 1; }, S => { S.winters = 1; S.coreSec = 9; }, S => { S.sec = 10; S.returns = 1; }].map(at),
    ['', 'grow,roots,mem,ret,bark,mind,crew', 'grow,roots,mem,ret,bark,mind,crew,eddy', EARLY.join(), 'grow,mem,ret,auto,core,eddy', IDS.join(), EARLY.filter(k => k !== 'eddy').join()]);
  { const T = begun('gardens1'), there = () => IDS.filter(k => R.autoThere(T, k)).join(); T.sec = 4; assert.deepEqual([R.autosOpen(T), there()], [false, '']); T.returns = 1; assert.deepEqual([R.autosOpen(T), there()], [true, 'grow,roots,mem,ret,bark,mind,crew'], 'and in a turning alike, from its own first return'); }
});
test('the prices as picked: 1e4 to 1e161, 25 powers of ten more for each level, five levels, one for returns and the Eddy', () => {
  assert.deepEqual(R.AUTOS.map(x => [x.id, x.at, x.max]), [['grow', 4, 5], ['roots', 6, 5], ['mem', 8, 5], ['ret', 10, 1], ['auto', 12, 1], ['bark', 14, 5], ['core', 20, 1], ['mind', 29, 5], ['crew', 46, 5], ['eddy', 117, 1], ['husk', 161, 5]]);
  for (const x of R.AUTOS) { const S = R.newGame(0); Object.assign(S, {sec:9, returns:1, winters:EARLY.includes(x.id) ? 0 : 1}); if (x.sw) S[x.sw] = false; for (let l = 0; l < x.max; l++) { const c = 10 ** (x.at + 25 * l); assert.ok(Math.abs(R.autoCost(S, x.id) / c - 1) < 1e-9); assert.ok(!R.autoBuy(sapped(S, c * .99), x.id)); assert.ok(R.autoBuy(sapped(S, c * 1.5), x.id)); assert.ok(Math.abs(S.life.sap / c - .5) < 1e-6, 'the sap is spent'); assert.equal(S.au[x.id], l + 1); }
    assert.ok(!R.autoBuy(sapped(S), x.id), 'no level past the last'); assert.ok(R.autoOn(S, x.id), 'and its switch is on'); }
  const S = R.newGame(0); S.returns = 1; assert.ok(!R.autoBuy(sapped(S), 'nothing') && !R.autoBuy(S, 'husk'));
});
test('in the larger unit the prices are the same sap', () => { const S = orbiter(S => { S.told.orbit = 1; }); R.pulse(S); assert.ok(S.big); S.au.mind = 0; assert.ok(Math.abs(R.autoCost(S, 'mind') * R.sapU(S) / 1e29 - 1) < 1e-9); S.life.sap = 2 * R.autoCost(S, 'mind'); assert.ok(R.autoBuy(S, 'mind')); S.life.sap = 2 * R.autoCost(S, 'mind'); assert.ok(R.autoBuy(S, 'mind') && S.au.mind === 2); assert.ok(R.hiveLoose(S) && !R.autoThere(S, 'husk'), 'once the hive is loose nothing is sold for husks'); });
test('the switch for K-7s can be set while the Gardens are closed after the Eddy, once bought', () => { const S = R.newGame(0); S.winters = 1; assert.ok(!R.shareOut(S)); S.au.crew = 1; S.share = true; assert.ok(R.shareOut(S) && !S.share && R.shareOut(S) && S.share); const T = begun('gardens1'); T.sec = 3; T.share = false; assert.ok(!R.shareOut(T) && !T.share); });
test('a switch turned off stays off when a further level is bought, and off nothing is bought', () => {
  for (const k of IDS.filter(k => R.AUTOS.find(x => x.id === k).max > 1)) { const S = R.newGame(0); Object.assign(S, {sec:9, returns:1}); S.au[k] = 1; if (FLAG[k]) S[FLAG[k]] = false; else S.au.off = true; assert.ok(!R.autoOn(S, k)); assert.ok(R.autoBuy(sapped(S), k)); assert.ok(!R.autoOn(S, k), k); }
  const S = R.newGame(0); S.returns = 1; own(S, 5); S.au.off = true; S.life.sap = 1e6; R.pulse(S); assert.deepEqual(S.life.b, [0, 0, 0, 0, 0, 0, 0]); S.au.off = false; R.pulse(S); assert.ok(S.life.b[2] > 0);
});
test('a pulse buys one of each for each level, the dearest first, while there is enough', () => {
  const home = f => { const S = R.newGame(0); S.returns = 1; f(S); return S; };
  for (const l of [1, 2, 5]) {
    { const S = home(S => { S.au.grow = l; S.life.sap = 1e9; }); R.pulse(S); assert.deepEqual(S.life.b.slice(0, 4), [l, l, l, 0], 'growths'); }
    { const S = home(S => { S.sec = 2; S.au.bark = l; S.autoBark = true; S.dead = 1e12; }); R.pulse(S); assert.deepEqual([S.bark.resin, S.bark.knife], [l, l], 'deadwood'); }
    { const S = home(S => { ten(S); S.au.mem = l; S.autoMem = true; S.echoes = 1e30; }); R.pulse(S); assert.equal(S.mem.sap, l, 'echoes'); R.pulse(S); assert.equal(S.mem.sap, 2 * l, 'and on at the next pulse with as many echoes as there are left'); }
    { const S = home(S => { S.sec = 3; S.au.mind = l; S.move = true; S.life.pts = 1e30; }); R.pulse(S); assert.deepEqual([S.study.flow, S.study.grain], [l, l], 'studies'); assert.ok(S.life.pts > 0); }
    { const S = home(S => { S.sec = 1; S.au.roots = l; S.autoGraft = true; S.plan = Array.from({length:30}, (_, i) => i % 2 ? 'deep' : 'sapwood'); S.life.sr = 60; }); R.pulse(S); assert.deepEqual(S.life.order, S.plan.slice(0, l), 'roots: one point for each level, by the order'); R.pulse(S); assert.deepEqual(S.life.order, S.plan.slice(0, 2 * l)); for (let i = 0; i < 90; i++) R.pulse(S); assert.deepEqual([S.life.order.slice(0, 30), S.life.order.slice(30, 40), R.graftPts(S)], [S.plan, Array(10).fill('beat'), 0], 'and where it ends they go on, the late ones last'); }
    { const S = home(S => { S.sec = 4; S.au.crew = l; S.share = true; S.free = 19; S.crew.beds = 1; S.posted = '1'; S.postPlan = '1140031'; }); R.pulse(S); assert.equal(S.posted, '1' + '140031'.slice(0, l), 'K-7s: one for each level, by the order'); for (let i = 0; i < 30; i++) R.pulse(S); assert.deepEqual([S.posted, S.free], ['1140031', 13], 'and where it ends they wait'); }
    { const S = home(S => { S.sec = 9; S.au.husk = l; S.autoHusk = true; S.fight.husk = 1e6; }); R.pulse(S); assert.deepEqual(['hook', 'plate', 'salve'].map(k => S.fight.up[k]), [l, l, l], 'husks'); }
  }
  const S = home(S => { S.au.grow = 1; S.life.sap = 550; }); R.pulse(S); assert.deepEqual(S.life.b.slice(0, 3), [1, 0, 1], 'the dearest first: 500, then 10, and no Runner for 100');
  const D = home(S => { S.sec = 2; S.au.bark = 1; S.autoBark = true; S.dead = 1e12; }); R.pulse(D, true); assert.equal(D.bark.resin, 0, 'not while automatic buying rests');
});
test('studies: a rest too small for a level goes to the desk, and what would finish one more waits, so no point is lost', () => {
  const S = R.newGame(0); Object.assign(S, {sec:3, returns:1, move:true}); S.au.mind = 1; S.life.pts = 100; R.studyFlow(S, 1); assert.ok(S.desk); assert.deepEqual([S.put[S.desk], S.life.pts], [100, 0]);
  const T = R.newGame(0); Object.assign(T, {sec:3, returns:1, move:true, desk:'grain'}); T.au.mind = 1; T.life.pts = 1e30; R.studyFlow(T); assert.equal(T.study.grain, 0, 'a tap alone finishes nothing'); assert.equal(T.life.pts, 1e30);
});
// 0.106.0 (owner's pick "2. After the Eddy, weak held back", 2026-12-30): the automation that buys the others, and the one that places core memories
test('the automation of the automations buys one level of each at every pulse, the dearest first, after the Eddy only', () => {
  const home = f => { const S = R.newGame(0); Object.assign(S, {winters:1, coreSec:9, autoAll:true}); S.au.auto = 1; f && f(S); return S; }, lv = S => IDS.map(k => S.au[k]).join(' ');
  { const S = sapped(home()); R.pulse(S); assert.equal(lv(S), IDS.map(() => 1).join(' ')); assert.ok(IDS.every(k => R.autoOn(S, k)), 'what it buys is on'); sapped(S); R.pulse(S); assert.equal(lv(S), R.AUTOS.map(x => Math.min(2, x.max)).join(' ')); for (let i = 0; i < 9; i++) { sapped(S); R.pulse(S); } assert.equal(lv(S), R.AUTOS.map(x => x.max).join(' '), 'and none past its last'); }
  { const S = sapped(home(S => { S.au.off = true; }), 1.05e14); R.pulse(S); assert.deepEqual([S.au.bark, S.au.ret, S.au.mem, S.au.roots, S.au.grow, S.au.core], [1, 1, 1, 1, 1, 0], 'from the dearest there is sap for down'); }
  { const S = sapped(home(S => { S.au.off = true; S.au.grow = 5; }), 1.000001e14); R.pulse(S); assert.deepEqual([S.au.bark, S.au.ret, S.au.mem], [1, 0, 1], 'the dearest took what the next would have needed'); }
  { const S = sapped(home(S => { S.au.mem = S.au.grow = 1; S.autoMem = false; S.au.off = true; })); R.pulse(S); assert.deepEqual([S.au.mem, S.autoMem, S.au.grow, S.au.off], [2, false, 2, true], 'one switched off stays off'); }
  for (const f of [S => { S.autoAll = false; }, S => { S.au.auto = 0; }]) { const S = sapped(home(f)), was = lv(S); R.pulse(S); assert.equal(lv(S), was, 'off or not bought'); }
  { const S = sapped(home()), was = lv(S); R.pulse(S, true); assert.equal(lv(S), was, 'not while automatic buying rests'); }
  { const T = turn('gardens1', S => { S.autoAll = true; S.au.auto = 1; }); sapped(T, 1e20); const was = lv(T); R.pulse(T); assert.equal(lv(T), was, 'nothing in a turning'); }
  { const S = R.newGame(0); Object.assign(S, {sec:9, returns:9}); assert.ok(!R.autoBuy(sapped(S), 'auto') && !R.autoBuy(sapped(S), 'core'), 'neither is sold before the Eddy'); }
});
test('core memories go to the lowest place first, at home as in a turning; the late places stay four levels behind; the automation places all there is, and a few at a time stay even', () => {
  const home = f => { const S = R.newGame(0); Object.assign(S, {winters:1, coreSec:9}); f && f(S); return S; }, row = S => R.CORE.map(x => S.core[x.id]).join(' ');
  for (const pts of [5, 40, 66, 300]) { const S = home(S => { S.pts = pts; }), T = begun('gardens1'); Object.assign(T, {coreSec:9, pts}); for (const k in T.core) T.core[k] = 0; R.coreShare(S); R.coreShare(T); assert.equal(row(S), row(T), 'the same in a turning, ' + pts); assert.equal(R.coreSum(S) + S.pts, pts, 'nothing is lost'); assert.ok(!R.coreNext(S)); }
  { const S = home(S => { S.pts = 12; S.core.fire = 5; S.core.sap = 3; }); assert.ok(R.coreShare(S) > 0); assert.deepEqual([S.core.fire, S.core.sap], [5, 3], 'the lowest first'); }
  { const S = home(S => { S.pts = 1e6; for (const x of R.CORE) S.core[x.id] = x.late ? R.CORE_MAX - 2 : R.CORE_MAX; }); assert.equal(R.coreShare(S), 6); assert.equal(R.coreNext(S), null, 'full places are passed over'); }
  const on = f => home(S => { S.au.core = 1; S.autoCore = true; S.pts = 300; f && f(S); });
  { const S = on(), T = home(S => { S.pts = 300; }); R.pulse(S); R.coreShare(T); assert.equal(row(S), row(T), 'as much as the button'); }
  { const S = on(S => { S.pts = 0; for (const x of R.CORE) S.core[x.id] = x.late ? 34 : 38; }), a = R.CORE.filter(x => !x.late).map(x => x.id); for (let i = 0; i < 24; i++) { S.pts += 41; R.pulse(S); } const l = a.map(k => S.core[k]); assert.ok(Math.max(...l) - Math.min(...l) <= 1 && Math.min(...l) > 38, 'a few at a time stay even: ' + row(S)); }
  for (const f of [S => { S.autoCore = false; }, S => { S.au.core = 0; }]) { const S = on(f); R.pulse(S); assert.equal(R.coreSum(S), 0); }
  { const S = on(); R.pulse(S, true); assert.equal(R.coreSum(S), 0, 'not while automatic buying rests'); }
});
test('the switch for Roots turned on lays what is placed by the order at once, new points go with the pulses', () => {
  const S = R.newGame(0); Object.assign(S, {sec:1, returns:1, autoGraft:true, plan:['deep', 'beat', 'deep', 'sapwood', 'beat', 'deep']}); S.au.roots = 1; S.life.sr = 5; S.life.pr = 0; for (const id of ['sapwood', 'beat', 'beat']) assert.ok(R.graft(S, id));
  R.layRoots(S); assert.deepEqual([S.life.order, R.graftPts(S)], [['deep', 'beat', 'deep', 'sapwood', 'beat'], 0], 'as many as were placed go by the order at once, and what a hand had placed past it stays');
});
test('small print of the automations: from which section each is sold, no switch before it is bought, points already paid into a study count, and a last life is followed as fast at every pulse', () => {
  const at = f => { const S = R.newGame(0); S.returns = 1; f(S); return S; };
  assert.deepEqual([0, 1, 2, 3, 4].map(sec => IDS.filter(k => R.autoThere(at(S => { S.sec = sec; }), k)).length), [3, 4, 5, 6, 7]);
  { const S = at(S => { S.sec = 8; }), open = () => [R.autoMindOpen(S), R.autoCrewOpen(S)]; assert.deepEqual(open(), [false, false]); S.au.mind = S.au.crew = 1; assert.deepEqual(open(), [true, true]); assert.ok(R.autoMindOpen(turn('gardens1')) && R.autoCrewOpen(turn('gardens1')) && !R.autoMindOpen(begun('gardens1')) && !R.autoCrewOpen(begun('gardens1')), 'bought there or nowhere'); }
  { const S = at(S => { S.sec = 3; S.au.mind = 1; S.move = true; S.put.grain = 400; S.life.pts = 150; }); R.studyFlow(S, 1); assert.equal(S.study.grain, 1); }
  { const S = at(S => { S.sec = 1; S.au.roots = 3; S.autoGraft = true; S.plan = Array(30).fill('deep'); S.life.sr = 40; S.life.pr = 0; }); for (const k of [1, 2]) { R.shareRoots(S); assert.equal(S.life.graft.deep, k * 3); } }
  { const S = at(S => { S.sec = 5; S.au.eddy = 1; }); assert.ok(!R.homeSelf(S)); S.winters = 1; assert.ok(R.homeSelf(S)); }
});
test('an older game keeps at the first level what ran by itself in it, a young one keeps nothing', () => {
  const has = f => { const S = R.newGame(0); f(S); const T = old(S); assert.ok(IDS.every(k => T.au[k] <= 1)); return IDS.filter(k => T.au[k]).join(); };
  assert.deepEqual([S => {}, S => { S.log = ['auto']; }, S => { S.autoGraft = true; }, S => { S.sec = 1; }, S => { S.sec = 3; }, S => { S.sec = 4; }, ten, S => { S.sec = 5; }, S => { S.winters = 1; }, S => { S.winters = 1; S.coreSec = 9; }].map(has),
    ['', 'grow', 'roots', 'grow,roots', 'grow,roots,bark,mind', 'grow,roots,bark,mind,crew', 'grow,roots,mem,ret,bark,mind,crew', 'grow,roots,mem,bark,mind,crew', EARLY.filter(k => k !== 'husk').join(), EARLY.join()]);
  const S = R.newGame(0); Object.assign(S, {sec:5, returns:4, autoGraft:false, autoBark:true, share:true, move:false}); S.crew.beds = 10; const T = old(S); assert.deepEqual([T.autoGraft, T.autoBark, T.share, T.move], [false, true, true, false], 'the switches stand as they stood');
});
test('what was bought comes through a save, returns and the Eddy; damaged entries come back clean', () => {
  const S = orbiter(S => { S.told.orbit = 1; }); own(S, 3); S.au.off = true; const was = {...S.au}; assert.deepEqual(R.fromSave(all(S)).au, was); S.life.sr = 500; S.crew.beds = 40; assert.ok(R.doReturn(S)); assert.deepEqual(S.au, was); assert.ok(R.doWinter(S) !== undefined); assert.deepEqual(S.au, was);
  const o = all(S); o.au = {off:'x', grow:77, roots:-3, mem:2.6, ret:9, bark:'<b>', mind:null}; const T = R.fromSave(o); assert.deepEqual([T.au.off, T.au.grow, T.au.roots, T.au.mem, T.au.ret, T.au.bark, T.au.mind, T.move, T.share], [false, 5, 0, 2, 1, 0, 0, false, false]);
  for (const x of [null, 5, [], 'a']) { o.au = x; assert.equal(R.fromSave(o).au.grow, 1); }
  { const S = begun('gardens1'); own(S, 2, ['grow', 'mem']); assert.ok('au' in all(S).beside[0]); assert.deepEqual([R.fromSave(all(S)).au.grow, R.fromSave(all(S)).au.mem, R.fromSave(all(S)).au.roots], [2, 2, 0], 'in a turning too'); assert.deepEqual(R.fromSave(all(S)), R.fromSave(all(R.fromSave(all(S))))); }
});
test('every turning begins without automations and sells them anew; what home has bought stays there, and a win brings none along until the first five are won', () => {
  const S = orbiter(S => { S.told.orbit = 1; for (const p of ['roots1', 'bark1', 'mind1', 'grafts1']) S.tries[p] = won(); before(S, 'gardens1'); }); own(S, 3); const was = {...S.au}; S.autoNext = false; assert.ok(R.beginTrial(S, 'gardens1'));
  assert.ok(IDS.every(k => !S.au[k]) && !R.autosOpen(S), 'none of its own, whatever has been won'); S.sec = 4; S.life.sap = 1e300; assert.ok(!R.autoBuy(S, 'grow'), 'none is sold before the first return there'); S.returns = 1;
  assert.ok(R.autoBuy(S, 'grow') && R.autoBuy(S, 'crew')); assert.deepEqual([S.au.grow, S.au.crew, S.share, S.beside[0].au], [1, 1, true, was]); { const T = R.fromSave(all(S)); assert.deepEqual([T.au, T.beside[0].au], [S.au, was]); }
  finish(S); assert.deepEqual([S.trial, S.au], ['', was]); S.autoNext = false; delete S.tries.mind1; assert.ok(R.beginTrial(S, R.nextTurn(S).id)); assert.deepEqual([S.trial, IDS.every(k => !S.au[k])], ['mind1', true], 'and the next one begins without them again');
});
// Owner's pick "A. Earn them once" (0.115.0): the five turnings of the first round are where they are earned by hand
const HAND5 = ['gardens1', 'roots1', 'bark1', 'grafts1', 'mind1'], afterOf = l => { const S = orbiter(S => { S.told.orbit = 1; for (const x of l) S.tries[x] = won(); }); S.autoNext = false; return S; };
test('with the first five won, each of the other 18 turnings begins with every automation that has work there, at its first level and on', () => {
  const LEFT = {roots3:['roots'], bark3:['bark'], mind3:['mind'], grafts3:['mem', 'ret'], gardens3:['crew']}, ids = R.TRIALS.map(x => x.id); let n = 0;
  for (const id of ids) { const S = afterOf(ids.filter(x => x !== id)); own(S, 3); S.autoMem = S.autoEddy = false; const was = {...S.au}; assert.ok(R.beginTrial(S, id), id); const has = IDS.filter(k => S.au[k]), want = HAND5.includes(id) ? [] : IDS.filter(k => !(LEFT[id] || []).includes(k));
    assert.deepEqual([has, IDS.filter(k => S.au[k] > 1), IDS.filter(k => k !== 'grow' && S[FLAG[k]]), S.au.off], [want, [], want.filter(k => k !== 'grow'), false], id); assert.ok(!R.autosOpen(S) && S.life.sap === R.newGame(0).life.sap); n += want.length > 0;
    assert.deepEqual(R.fromSave(all(S)).au, S.au, id + ': through a save'); assert.ok(R.giveUp(S)); assert.deepEqual([S.au, S.autoMem, S.autoEddy], [was, false, false], id + ': home stays as it was'); }
  assert.equal(n, 18);
});
test('until all five are won every turning begins without any, whichever is missing; the fifth won counts at once for the one that begins by itself', () => {
  for (const x of HAND5) { const S = afterOf(HAND5.filter(y => y !== x)), id = HAND5.find(y => y !== x).replace('1', '2'); assert.ok(R.beginTrial(S, id)); assert.ok(IDS.every(k => !S.au[k]), id + ' without ' + x); assert.ok(R.giveUp(S)); }
  const S = afterOf(HAND5.slice(0, 4)); S.autoNext = true; assert.ok(R.beginTrial(S, 'mind1')); assert.ok(IDS.every(k => !S.au[k])); finish(S); assert.deepEqual([S.trial, IDS.every(k => S.au[k] === 1)], ['gardens2', true]);
});
test('what a turning begins with works before the first return, and further levels are for sale after it', () => {
  const S = afterOf(HAND5); assert.ok(R.beginTrial(S, 'gardens2')); S.life.sap = 5000; R.pulse(S); assert.deepEqual(S.life.b.slice(0, 3), [1, 1, 1]); S.life.sap = 1e40; assert.ok(!R.autoBuy(S, 'grow')); S.returns = 1; S.autoAll = false; assert.ok(R.autoBuy(S, 'grow')); assert.equal(S.au.grow, 2);
  S.autoMem = false; const T = R.fromSave(all(S)); assert.deepEqual([T.au.grow, T.autoMem, T.autoRet, T.autoAll], [2, false, true, false], 'the switches come through a save as they stand');
});
test('the first prices: Rootlets 10, Runners 100, Taproots 500', () => assert.deepEqual([0, 1, 2].map(i => R.growCost(G(), i)), [10, 100, 500]));
test('5,000 sap open the Taproot Galleries, 1e13 the Bark', () => {
  const T = G(S => S.life.made = 4999); R.pulse(T); assert.equal(T.sec, 0); T.life.made = 5000; R.pulse(T); assert.deepEqual([T.sec, T.returns], [1, 0]); T.life.made = 0.99e13; R.pulse(T); assert.equal(T.sec, 1); T.life.made = 1e13; R.pulse(T); assert.equal(T.sec, 2);
});
test('deadwood by itself in a turning goes as at home: in rounds, one of each, the dearest first', () => {
  const go = (dead, bark, sec = 3) => { const S = turn('gardens1', S => { S.sec = sec; S.dead = dead; Object.assign(S.bark, bark); S.autoBark = true; }); R.autoSpend(S); return R.BARK.map(b => S.bark[b.id]).concat(S.dead).join(' '); };
  assert.deepEqual([go(5, {}), go(6, {}), go(20, {}), go(63, {}), go(63, {}, 2)], ['0 0 0 0 0 0 0 0 0 0 0 5', '1 0 0 0 0 0 0 0 0 0 0 0', '0 0 1 0 0 0 0 0 0 0 0 5', '0 0 0 0 0 1 0 0 0 0 0 3', '1 1 1 2 0 0 0 0 0 0 0 3']);
  assert.equal(go(1e300, {}).split(' ').slice(0, 9).join(), '60,30,8,15,0,25,0,0,0');   // the hidden ones stay out
  const S = turn('gardens1', S => { S.sec = 3; S.dead = 5.5; S.wp = 29; S.autoBark = true; }), T = turn('gardens1', S => { S.sec = 3; S.dead = 5.5; S.wp = 29; S.autoBark = false; }); R.pulse(S); R.pulse(T); assert.deepEqual([S.bark.resin, S.dead, T.bark.resin, T.dead], [1, 0.5, 0, 6.5]);   // a wound pays, and it is spent
  assert.equal(R.barkNext(G(S => S.dead = 1e9)), null);
});
test('time away equals time played, to the last digit', () => {
  const mk = () => { const S = require('../tools/bot.js').play('open', {maxH:0.7}).state; S.done = false; own(S, 2); S.autoGraft = true; return S; };
  const a = mk(), b = mk(), c = mk(), T = 3 * 3600e3 + 777; assert.ok(R.autoOpen(a) && a.sec === 2, 'automation is running');
  R.advance(a, T); for (let t = 0; t < T;) { const d = Math.min(T - t, 100); R.advance(b, d); t += d; } for (let t = 0, i = 0; t < T; i++) { const d = Math.min(T - t, 37 + i * 7919 % 4000); R.advance(c, d); t += d; }
  assert.deepEqual(all(a), all(b)); assert.deepEqual(all(a), all(c));
});
test('what is kept between pulses follows every change', () => {
  const S = R.newGame(0); R.POSTS.forEach((x, i) => { S.crew[x.id] = 10 ** i; }); S.free = 2; assert.equal(R.crewAll(S), 11113, 'every post counts, and who waits');
  const T = R.newGame(0); T.sec = 5; const all = [R.sapMult(T)]; for (const f of [() => T.core.all++, () => T.mem.keep++, () => T.mem.lasting++, () => T.life.graft.draught++, () => T.bark.ash++, () => T.study.steady++, () => { T.sec = 9; T.free = 9; }]) { f(); all.push(R.sapMult(T)); } for (let i = 1; i < all.length; i++) assert.ok(all[i] > all[i - 1], 'step ' + i);
  const speed = [R.pulseSpeed(T)]; for (const t of ['tier1', 'tier2', 'tier3', 'tier4']) { T.mem[t] = 1; speed.push(R.pulseSpeed(T)); } T.sec++; speed.push(R.pulseSpeed(T)); assert.deepEqual(speed, [...speed].sort((a, b) => a - b)); assert.ok(speed[1] > speed[0] && speed[2] > speed[1] && speed[3] > speed[2]);
  assert.equal(R.sapMult(R.newGame(0)), 1, 'another game does not get the last one\u2019s');
});
test('two days away, the most that counts, stay finite and quick', () => {
  const S = require('../tools/bot.js').play('open').state, t = Date.now(); R.advance(S, R.AWAY_MAX); const ms = Date.now() - t;
  const bad = JSON.stringify(all(S), (k, v) => typeof v === 'number' && !isFinite(v) ? 'BAD' : v); assert.ok(!bad.includes('BAD') && !bad.includes('null')); assert.ok(ms < 40000 * (process.env.GITHUB_ACTIONS ? 2 : 1), ms + ' ms');   // twice as long on GitHub, whose machines differ by more than double (owner, 2026-12-28)
  console.log('away: ' + ms + ' ms, made ' + S.life.made.toExponential(1));
});
test('numbers read well', () => {
  assert.deepEqual([0, 9.96, 12.5, 999.9, 1000, 1e6, 999999, 1.5e15].map(R.fmt).map(x => x.replace('\u00a0', ' ')), ['0', '9.9', '12.5', '999', '1.00 K', '1.00 M', '999 K', '1.50 Qa']);
  R.setNotation('sci'); assert.equal(R.fmt(1e15), '1.00e15'); R.setNotation('names'); assert.equal(R.fmt(1e40), '1.00e40');
});
// a whole game's story: play to the first step after the kindling, then the sections of Act II one by one, each at its own amount of sap
const voyage = (S, seen = () => {}) => { S.plan = [...Array(9).fill('draught'), ...S.plan]; for (const x of R.SECTIONS.filter(x => x.act)) { S.life.made = Math.max(S.life.made, x.at); S.dead = S.echoes = 1e15; S.life.pts += 1e13; S.life.sr = Math.max(S.life.sr, 90); for (let i = 0; i < 3; i++) { R.pulse(S); seen(S); } if (x.id === 'dark') for (let i = 0; i < 3; i++) { S.blaze = S.buds + 8; seen(S); assert.ok(R.doWinter(S)); R.coreShare(S); seen(S); R.pulse(S); seen(S); Object.assign(S, {sec:7, wounds:R.HULL, fire:10, kindled:true, codes:R.CODES_P, dead:1e15, echoes:1e15}); S.crew.beds = 20; S.life.pts = 1e13; S.life.sr = 90; seen(S); } if (x.id === 'boughs') { const n = S.life.n; for (let i = 0; i < 9e4 && !R.hiveLoose(S); i++) { S.life.n = n.map(() => 0); S.life.b = n.map(() => 999); S.ms += 1000; R.pulse(S); husks(S); seen(S); } S.life.n = n; } }   // the whole fight, while no sap is made
  for (let i = 1; i < R.SCANS.length; i++) { S.scan += R.SCANS[i - 1].min * 60000; seen(S); } S.scan = R.SCAN_ALL; S.life.made = R.ORBIT; R.pulse(S); seen(S); return S; };   // and three times through the Eddy in the Long Dark, each rebuilt at once
// back in the pod after Tessaly, before orbit, with every other story told (0.92.0)
function early(f = () => {}){ const S = R.newGame(0); Object.assign(S, {winters:4, buds:12, coreSec:10, high:48}); for (const b of R.STORY) if (b.id !== 'back0') S.told[b.id] = 1; delete S.told.orbit; delete S.told.again; S.log = ['tessaly']; S.trip = R.newTrip(0, 1); S.trips = [{n:3, t:[1, 2, 3, 0, 0]}]; f(S); return S; }
test('going back from Tessaly before orbit has a waking of its own, fresh from the pod alone (0.92.0)', () => {
  const S = early(); assert.deepEqual(R.tell(S).map(b => b.id), ['back0']); assert.deepEqual(R.logYears(S), [480, 240]); assert.equal(R.logYears(R.fromSave(JSON.parse(R.toSave(S)))).at(-1), 240); assert.deepEqual(R.tell(S), []);
  const none = (f, why) => assert.ok(!R.tell(early(f)).some(b => b.id === 'back0'), why);
  none(S => { S.told.orbit = 1; }, 'after orbit the other waking tells of it'); none(S => { S.coreSec = 9; }, 'she has not seen Tessaly'); none(S => { S.sec = 10; }, 'she is there'); none(S => { S.winters = 3; }, 'the third time has its own'); none(S => { S.returns = 1; }, 'a life later'); none(S => { S.ms = 600000; }, 'ten minutes on'); none(S => { S.trip.from = -1; }, 'a game that was thrown back before this was known'); none(S => { S.trial = 'roots1'; }, 'a stray turning'); none(S => { S.trips[0].t[2] = 0; }, 'sent in from the way, before she had come to Tessaly again'); none(S => { S.winters = 5; S.buds = 15; S.told.orbit = 0; S.tries = {}; if (!R.keeps(S, R.KEEP_CREW)) S.trial = 'roots1'; }, 'once the K-7s stay');
});
test('every story stands in one chapter of the log, and the ground has its own years (0.92.0)', () => {
  const of = R.STORY.map(b => [b.id, R.chapterOf(b.id)]), all = c => of.filter(x => x[1] === c).map(x => x[0]); assert.ok(of.every(x => R.CHAPTERS.some(c => c.id === x[1])));
  assert.deepEqual([all('ground').length, all('roots')[0], all('roots').at(-1), all('way')[0]], [16, 'wake', 'kindle', 'blaze1']); assert.ok(R.CHAPTERS.every(c => all(c.id).length && c.t.length <= 18));
  assert.ok(R.STORY.every(b => !/^won_|^in_|^trials$/.test(b.id) || R.chapterOf(b.id) === 'turnings')); assert.ok(['winter', 'winter1', 'again', 'back0', 'called', 'gift60'].every(i => R.chapterOf(i) === 'eddy'));
  for (const id of Object.keys(R.SITE_YEAR)) assert.equal(R.chapterOf(id), 'ground', id);
  assert.deepEqual(R.siteYears(['wake', 'landed', 'tree', 'won_roots1', 'learns', 'year2', 'sum', 'stands2', 'nursery', 'alike1', 'year4', 'alike2', 'year5', 'alike3', 'whole', 'dusk', 'in_bark1', 'gift8', 'ashore']), [0, 1, 1, 0, 1, 2, 0, 3, 3, 3, 4, 4, 5, 5, 5, 5, 0, 0, 1]);
  // "Known to the place" needs no entry in SITE_YEAR (0.99.0): the fifth of a kind stands in the first year, or that year does not end
  assert.ok(!R.SITE_YEAR.attuned); { const S = R.newGame(0, true); S.site.y = 1; for (const x of R.BUILDS) S.site.lv[x.id] = 10; assert.ok(R.siteFull(S)); S.site.lv.store = R.ATTUNE - 1; assert.ok(!R.siteFull(S)); } assert.deepEqual(R.siteYears(['landed', 'tree', 'ashore', 'attuned', 'year2']), [1, 1, 1, 1, 2]);
  assert.deepEqual(R.siteYears(['landed', 'year2', 'stands2', 'ashore', 'alike1', 'year4']), [1, 2, 3, 1, 3, 4], 'cut short by the Eddy, the second site tells a later year\u2019s story in that year');
});
test('story: told once each, in reach of play, and the lore wording holds', () => {
  const r = require('../tools/bot.js'), S = r.play('open', {fire:11}).state, told = [], hear = S => R.tell(S).forEach(b => told.push(b.id)); hear(S); voyage(S, hear); S.blaze = 1; assert.equal(R.doWinter(S), 0); hear(S); for (const x of R.TRIALS) S.tries[x.id] = {n:1, set:1, ms:1, eddy:0, pay:1, last:1}; hear(S); S.lone = R.LONE.map(x => x.id); hear(S); assert.ok(!told.some(i => /^gift(?!20|28)/.test(i))); Object.assign(S, {sec:10, wounds:R.HULL, fire:10, kindled:true}); S.crew.beds = 10; S.fight.g = R.GROUNDS.length; S.winters = R.FREE; S.buds = 3 * R.FREE; S.land.n = 1; hear(S); S.land.n = 0; assert.deepEqual(told.filter(i => /^gift/.test(i)), [20, 28, 36, 14, 45, 8, 9, 60].map(n => 'gift' + n)); { const Y = R.logYears(S), y = i => Y[S.log.indexOf(i)]; assert.deepEqual([y('gift45'), y('gift60')], [480, 480]); } for (const m of R.MEMORY) if (!m.orbit) S.mem[m.id] = R.topLv(S, m); S.echoes = 1e20; S.returns = 9; hear(S); assert.equal(told.at(-1), 'ninth'); S.life.sr = 400; S.free = 12; own(S, 999).autoGraft = true; S.life.sr = 900; S.plan = R.GRAFTS.flatMap(x => Array(x.last ? 5 : x.max).fill(x.id)); R.shareRoots(S); hear(S); assert.equal(told.at(-1), 'plumb'); assert.deepEqual(R.tell(S), []); assert.equal(new Set(told).size, told.length); told.push(...groundTold()); { const o = []; tally(1, b => o.push(b)); tally(R.KEEP_CREW + 1, b => { if (b === 'called') o.push(b); }, S => { S.coreSec = 10; S.trip = R.newTrip(S.ms, 1); }); told.push(...o); }
  { const B = early(); hear(B); }
  const miss = R.STORY.filter(b => !b.rest).map(b => b.id).filter(i => !told.includes(i)); assert.deepEqual(miss, [], 'never told in a full run');
  const txt = ['index.html', 'js/rules.js', 'js/story.js', 'js/app.js'].map(f => require('fs').readFileSync(require('path').join(__dirname, '..', f), 'utf8')).join('\n'); assert.ok(txt.length > 50000);
  for (const w of [/the Selene\b(?!:)/i, /ship days?/i, /Babylon|White Star/i, /\bclones?\b/i, /salvage/i]) assert.ok(!w.test(txt), String(w));
  // 0.14.0, one voice: "she" is Selene alone, WARDEN has one name, one seedling mends before the gardens, and nothing is mended after the hull holds
  for (const w of [/she is: the Hearth/i, /thinking-knot/i, /Your seedlings mend/, /Placeholder texts/, /sound wood out of/, /always more bark to tend/, /\bbuys? the dearest memory/]) assert.ok(!w.test(txt), String(w));
  assert.equal(new Set(R.STORY.map(b => b.t)).size, R.STORY.length, 'two moments share a title'); assert.ok(R.STORY.every(b => !/first root\b/i.test(b.t)));
  assert.ok(/eightieth wound/.test(R.STORY.find(b => b.id === 'hull').x) && /pruning/.test(R.STORY.find(b => b.id === 'hull').x) && R.HULL === 80);   // the story names the number the rules use
  assert.ok(!/Year 120 of 480\./.test(txt) && /entry of year 120 of 480/.test(txt));   // the log is dated to the shower; no text says which year it is now (owner, 2026-12-23)
});
test('the sap ring text follows the memory level; names give way to powers at 1e36', () => {
  const step = (l, k) => { const S = G(S => S.mem.ring = l); return R.sapReq(S, k + 1) / R.sapReq(S, k); };
  for (const l of [0, 1, 5, 12]) for (const k of [0, 11, 25]) assert.ok(Math.abs(parseFloat(R.MEMORY.find(m => m.id === 'ring').eff(l).match(/\u00d7([\d.]+)/)[1]) - 8 * step(l, k) / step(0, k)) < 0.0051, `level ${l}, ring ${k}`);
  assert.equal(R.MEMORY.find(m => m.id === 'ring').eff(12), 'Base step between sap rings \u00d75, \u00d78 without it'); assert.ok(Math.abs(R.sapReq(G(S => S.mem.ring = 12), 1) / 50 / 1.02 - 5) < 1e-9);   // later steps widen by themselves: only the base is the upgrade's
  R.setNotation('sci'); assert.deepEqual([R.fx(1000), R.fx(4e20), R.fx(1.5e20)], ['1e3', '4e20', '1.50e20']); R.setNotation('names'); assert.deepEqual([R.fx(1000), R.fx(1050), R.fx(1000000), R.fx(20500)], ['1\u00a0K', '1.05\u00a0K', '1\u00a0M', '20.5\u00a0K']);
  assert.equal(R.fmt(1e35), '100\u00a0Dc'); assert.equal(R.fmt(1e36), '1.00e36');
});
test('a return is open at exactly the rings it needs; echoes and deadwood prices round down', () => {
  const S = G(S => { ten(S); S.life.sr = 59; }); assert.ok(!R.canReturn(S)); S.life.sr = 60; assert.ok(R.canReturn(S)); S.crew.beds = 11; const e = 22 * Math.pow(60, 1.35);
  assert.ok(e % 1 > 0); assert.equal(R.echoGain(S), Math.floor(e));
  for (const b of R.BARK) { S.bark[b.id] = 1; assert.equal(R.barkCost(S, b.id), Math.floor(b.base * b.g)); S.bark[b.id] = 3; assert.equal(R.barkCost(S, b.id), Math.floor(b.base * Math.pow(b.g, 3))); }
});
test('buying gives no bonus, by hand or by itself; each ring makes every growth 14% stronger', () => {
  const S = G(S => { S.life.n = [10, 10, 10, 10, 10, 10]; S.life.b = [1, 1, 1, 1, 1, 1]; }), all = () => S.life.n.map((x, i) => R.makes(S, i)), a = all();
  S.life.b = [9, 9, 9, 9, 9, 9]; assert.deepEqual(all(), a);
  S.life.sr = 1; S.life.pr = 1; all().forEach((x, i) => assert.ok(Math.abs(x / a[i] - 1.14 * 1.14) < 1e-9, 'growth ' + i));
  const h = G(S => { S.returns = 1; S.sec = 1; }), s = G(S => { S.returns = 1; S.sec = 1; });
  for (let k = 0; k < 1800; k++) { for (;;) { const c = [0, 1, 2, 3, 4, 5].filter(i => R.growPlan(h, i, 1).k).sort((a, b) => R.growCost(h, b) - R.growCost(h, a)); if (!c.length) break; R.grow(h, c[0]); } R.pulse(h); R.pulse(s); }   // by hand first, so nothing is left for it to buy by itself
  assert.ok(s.life.made > 1e4); assert.deepEqual([h.life.made, h.life.n], [s.life.made, s.life.n]);
});
test('Roots that place themselves follow the order: a full or a hidden root is passed by, and without an order or past its end the points go on evenly, Sapwood and Deep last', () => {
  const S = G(S => { S.coreSec = 9; S.sec = 2; S.life.sap = 0; S.life.sr = 5; S.autoGraft = true; }); for (let i = 0; i < 5; i++) R.pulse(S); assert.deepEqual([S.life.order.slice(0, 5), R.graftPts(S)], [['beat', 'mend', 'beat', 'mend', 'beat'], 0], 'without an order evenly');
  R.clearGrafts(S); S.plan = ['deep', 'echo', ...Array(12).fill('beat'), 'sapwood']; S.life.sr = 12; S.life.pr = 0; for (let i = 0; i < 12; i++) R.shareRoots(S); assert.deepEqual(S.life.order, ['deep', ...Array(10).fill('beat'), 'sapwood'], 'the hidden one is passed by, the full one takes no more');
  S.life.sr = 33; for (let i = 0; i < 40; i++) R.shareRoots(S); assert.deepEqual(S.life.order.slice(12), [...Array(20).fill('mend'), 'sapwood'], 'then the lowest, and the late ones after all others'); { const o = S.life.order; R.shareRoots(S); assert.equal(S.life.order, o, 'and then nothing moves'); }
  const m = G(S => { S.sec = 1; S.life.sr = 30; S.plan = Array(5).fill('deep'); }); R.pulse(m); assert.equal(m.life.order.length, 0, 'switched off, nothing is placed');
});
test('each pulse ring fills from 0 and needs its whole amount: 10, 13, 16, 20', () => {
  assert.deepEqual([0, 1, 2, 3, 9].map(R.pulseReq), [10, 13, 16, 20, 75]);
  const S = G(), at = []; for (let n = 1; n <= 60; n++) { const p = S.life.pr; R.pulse(S); if (S.life.pr > p) at.push(n); } assert.deepEqual(at, [10, 23, 39, 59]);
  assert.equal(S.life.pulses - R.PULSE_SUM[S.life.pr], 1);
});
test('the advice to return: on the way to orbit as soon as the button is lit, in orbit once rings are slow, never under ward-lock', () => {
  const S = G(S => { ten(S); S.life.sr = 59; }); assert.ok(!R.goodReturn(S)); S.life.sr = 60; assert.ok(R.goodReturn(S) && !R.slowRings(S), 'while rings are still quick'); S.lock = 'grafts'; assert.ok(!R.goodReturn(S)); S.lock = ''; S.crew.beds = 9; assert.ok(!R.goodReturn(S));
  const O = orbiter(S => { S.rise = 0; S.life.sr = 60; S.life.pr = 0; S.crew.beds = 10; }); assert.ok(R.arrived(O) && R.canReturn(O) && !R.slowRings(O) && !R.goodReturn(O)); O.life.pr = 99; assert.ok(R.slowRings(O) && R.goodReturn(O));
});
test('WARDEN\u2019s moments of the returns come to who returns seldom, once the Ember Crown is open', () => {
  const t = (n, sec) => { const S = G(S => { S.returns = n; S.sec = sec; }); return R.tell(S).map(b => b.id).filter(i => i === 'r10' || i === 'r15').join(); };
  assert.deepEqual([t(4, 4), t(5, 4), t(8, 4), t(1, 5), t(2, 5), t(3, 5)], ['', 'r10', 'r10,r15', '', 'r10', 'r10,r15']);
});
test('the slow-ring hint comes with the first pulse ring over 10 minutes, and only when a return is open', () => {
  const S = G(S => { ten(S); S.life.sr = 60; }), ms = R.pulseMs(S); let k = 0; while (R.pulseReq(k) * ms <= 600e3) k++; S.life.pr = k - 1; assert.ok(!R.slowRings(S)); S.life.pr = k; assert.equal(R.pulseRingMs(S), R.pulseReq(k) * ms); assert.ok(R.slowRings(S));
  S.mem.pulse = 8; assert.ok(!R.slowRings(S)); S.mem.pulse = 0;   // a faster beat puts it off
  S.life.sr = 59 - k; assert.ok(!R.canReturn(S) && !R.slowRings(S)); S.life.sr = 60 - k; assert.ok(R.slowRings(S)); S.crew.beds = 9; assert.ok(!R.slowRings(S));
});
test('growths that grow by themselves: the dearest affordable first, looked at again after each', () => {
  const at = sap => { const S = G(S => { S.sec = 1; S.life.b = [10, 3, 0, 0, 0, 0]; S.life.sap = sap; }); R.autoGrow(S); return S; };   // a Rootlet costs 1,100, a Runner 800, a Taproot 500
  const S = at(1900); assert.deepEqual([0, 1, 2].map(i => Math.round(R.growCost(G(S => S.life.b = [10, 3, 0, 0, 0, 0]), i))), [1100, 800, 500]); assert.deepEqual(S.life.b, [11, 4, 0, 0, 0, 0]); assert.ok(S.life.sap >= 0 && S.life.sap < 1);
  assert.deepEqual(at(1099).life.b, [10, 4, 0, 0, 0, 0]); assert.deepEqual(at(799).life.b, [10, 3, 1, 0, 0, 0]);   // the higher growth has no special place
  assert.equal(at(1e12).life.b[3], 0);   // Boughs are not open
});
const W = f => G(S => { S.sec = 3; f && f(S); });   // WARDEN listens
const H = f => G(S => { ten(S); f && f(S); });          // everything up to returns is open
test('WARDEN comes with the Heartwood, for nothing', () => {
  const S = G(S => { S.sec = 2; S.mem.warden = 1; S.life.sr = 5; }); assert.ok(!R.studyOpen(S) && !R.choose(S, 'flow') && !R.graft(S, 'listen')); for (let i = 0; i < 90; i++) R.pulse(S); assert.deepEqual([S.life.pts, S.sp], [0, 0]);
  S.sec = 3; S.mem.warden = 0; assert.ok(R.studyOpen(S) && R.choose(S, 'flow') && R.graft(S, 'listen')); assert.ok(!R.memOpen(S, 'study')); S.mem.sap = 1; assert.ok(R.memOpen(S, 'study')); S.sec = 2; assert.ok(!R.memOpen(S, 'study'));
});
test('every 30 pulses give points: more with rings, the memory and the graft', () => {
  const S = W(); for (let i = 0; i < 29; i++) R.pulse(S); assert.equal(S.life.pts, 0); const g = R.studyGain(S); R.pulse(S); assert.ok(S.life.pts >= g && g > 0); assert.equal(S.sp, 0);
  const th = Math.pow(1000, 1 / 20), li = Math.pow(10, 2 / 20), T = W(); assert.equal(R.studyGain(T), 1); T.life.sr = 10; assert.equal(R.studyGain(T), 2); T.mem.study = 1; assert.ok(Math.abs(R.studyGain(T) - 2 * th) < 1e-9); T.life.graft.listen = 2; assert.ok(Math.abs(R.studyGain(T) - 2 * th * li) < 1e-9); T.bark.ledger = 3; assert.ok(Math.abs(R.studyGain(T) - 2 * th * li * Math.pow(2, 3 / 15)) < 1e-9);
});
test('points go to the chosen study, the choice stays after a level, and nothing is lost when it is full or resting', () => {
  const S = W(S => { S.life.pts = 100; }); R.studyFlow(S); assert.equal(S.life.pts, 100);   // nothing chosen: they wait
  assert.ok(R.choose(S, 'grain')); assert.deepEqual([S.life.pts, S.put.grain, S.study.grain], [0, 100, 0]);
  S.life.pts = 400; R.studyFlow(S); assert.deepEqual([S.life.pts, S.put.grain, S.study.grain, S.desk], [0, 0, 1, 'grain']);   // exactly the price
  S.life.pts = 1299; R.studyFlow(S); assert.equal(S.study.grain, 1); assert.equal(S.put.grain, 1299); S.life.pts = 2; R.studyFlow(S); assert.deepEqual([S.study.grain, S.put.grain], [2, 1]);
  S.life.pts = 1e9; R.studyFlow(S); assert.equal(S.study.grain, 15); assert.equal(S.put.grain, 0); assert.ok(S.life.pts > 1e8); assert.equal(S.desk, 'grain');
  const left = S.life.pts; R.studyFlow(S); assert.equal(S.life.pts, left); let paid = 0; for (let l = 0; l < 15; l++) paid += Math.floor(500 * Math.pow(2.6, l)); assert.equal(left, 1e9 - (paid - 500 - 1300 - 1));
  assert.ok(R.choose(S, 'flow')); assert.equal(S.study.flow, 13); R.choose(S, 'flow'); assert.equal(S.desk, ''); assert.ok(!R.choose(S, 'constructor')); S.move = true; S.desk = 'form'; R.choose(S, 'form'); assert.deepEqual([S.desk, S.move], ['', false]);
});
test('a return keeps waiting points, levels and the points inside a study; the Eddy takes the points', () => {
  const S = H(S => { S.life.sr = 60; S.life.pts = 77; S.study.flow = 2; S.put.form = 300; S.desk = 'form'; S.move = true; }); assert.ok(R.doReturn(S)); assert.deepEqual([S.life.pts, S.study.flow, S.put.form, S.desk, S.move], [77, 2, 300, 'form', true]);
  const T = H(S => { S.sec = R.WINTER; S.kindled = true; S.blaze = 5; S.life.pts = 77; }); R.doWinter(T); assert.equal(T.life.pts, 0);
});
test('the automation of the studies counts what is paid already, and exactly the price is enough', () => {   // 2026-12-31: two of the faults no test had noticed
  const S = W(S => { S.move = true; S.au.mind = 1; S.put.flow = 1900; S.life.pts = 550; }); assert.deepEqual([R.studyCost(S, 'grain'), R.studyCost(S, 'flow')], [500, 2000]); R.studyFlow(S, 1); assert.deepEqual([S.study.grain, S.study.flow], [1, 0], 'the dearer one is that which still needs more: 500 against 100');
  const E = W(S => { S.move = true; S.au.mind = 1; S.life.pts = 500; }); R.studyFlow(E, 1); assert.deepEqual([E.study.grain, E.life.pts], [1, 0]);
});
test('a game from before the automations keeps the returns by themselves from the Ember Crown on', () => {   // 2026-12-31: another one
  const at = sec => { const S = old(G(S => { S.sec = sec; if (sec > 5) Object.assign(S, {fire:10, kindled:true, wounds:R.HULL}); })); assert.equal(S.sec, sec); assert.ok(!R.retOpen(S) && S.winters === 0); return S.au.ret; }; assert.deepEqual([5, 6, 7].map(at), [0, 1, 1]);
});
test('with the switch for echoes off a pulse spends none, whatever its level', () => {   // 2026-12-31: another one
  const mk = on => H(S => { S.au.mem = 3; S.autoMem = on; S.echoes = 1e6; }), n = S => R.MEMORY.reduce((a, m) => a + S.mem[m.id], 0), a = mk(false), b = mk(true), was = n(a); R.pulse(a); R.pulse(b); assert.deepEqual([n(a), a.echoes], [was, 1e6]); assert.ok(n(b) > was);
});
test('before its automation research stops after every level, and what is left waits (owner\u2019s pick, 2026-12-30)', () => {
  const S = W(); S.au.mind = 0; S.move = false; assert.ok(R.choose(S, 'grain')); S.life.pts = 499; R.studyFlow(S); assert.deepEqual([S.desk, S.put.grain], ['grain', 499]);
  S.life.pts = 2000; R.studyFlow(S); assert.deepEqual([S.desk, S.study.grain, S.put.grain, S.life.pts], ['', 1, 0, 1999]); S.life.pts += 5000; R.studyFlow(S); assert.deepEqual([S.study.grain, S.life.pts], [1, 6999], 'the points wait');
  R.choose(S, 'grain'); assert.deepEqual([S.study.grain, S.life.pts, S.desk], [2, 5699, ''], 'one more level at once');
  const H1 = W(S => { S.desk = 'grain'; S.life.pts = 1800; }); H1.move = false; assert.ok(H1.au.mind); R.studyFlow(H1); assert.deepEqual([H1.study.grain, H1.desk], [2, 'grain'], 'once it is bought, the switch off: as before');
  const t = begun('grafts1'); ten(t); t.move = false; t.desk = 'grain'; t.life.pts = 1800; R.studyFlow(t); assert.deepEqual([t.study.grain, t.desk], [1, ''], 'and alike in a stray turning');
});
test('the button pays for all levels it can, the one that needs the least first, and the cheapest goes on with the rest', () => {
  const S = W(); S.au.mind = 0; S.move = false; const of = () => JSON.stringify([S.study, S.put, S.life.pts, S.desk]); S.put.flow = 1900; S.life.pts = 100 + 500 + 60; const was = of();
  assert.equal(R.studyAll(S, true), 2); assert.equal(of(), was, 'looking changes nothing'); assert.equal(R.studyAll(S), 2); assert.deepEqual([S.study.flow, S.study.grain, S.put.flow, S.life.pts], [1, 1, 0, 0]); const id = R.studySort(S)[0].id; assert.deepEqual([S.desk, S.put[id]], [id, 60]);
  const none = of(); assert.equal(R.studyAll(S), 0); assert.equal(of(), none, 'without enough points nothing changes, the running study stays');
  { const E = W(); E.au.mind = 0; E.move = false; E.life.pts = 500; assert.equal(R.studyAll(E), 1); assert.deepEqual([E.study.grain, E.life.pts], [1, 0], 'exactly the price is enough'); }
  S.life.pts = 1e6; S.move = true; assert.equal(R.studyAll(S), 0); S.move = false; S.lock = 'mind'; assert.equal(R.studyAll(S), 0); S.lock = ''; const sec = S.sec; S.sec = 2; assert.equal(R.studyAll(S), 0); S.sec = sec;
  S.life.pts = 1e15; const n = R.studySort(S).reduce((a, x) => a + R.topLv(S, x) - S.study[x.id], 0); assert.equal(R.studyAll(S), n); assert.equal(R.studySort(S).length, 0); assert.ok(S.life.pts > 0, 'the rest waits');
});
test('the move-on switch takes the cheapest level next; the sorted list leaves out full studies', () => {
  const S = turn('grafts1', S => { ten(S); S.sec = 3; S.sec = 4; }); assert.deepEqual(R.studySort(S).map(x => x.id), ['grain', 'recall', 'tempo', 'nurse', 'form', 'flow']); S.study.grain = 1; assert.deepEqual(R.studySort(S).map(x => x.id), ['recall', 'tempo', 'nurse', 'grain', 'form', 'flow']);   // tempo and nurse cost the same: list order
  S.study.grain = 15; assert.deepEqual(R.studySort(S).map(x => x.id), ['recall', 'tempo', 'nurse', 'form', 'flow']); S.study.grain = 0;
  S.life.pts = 499; S.move = true; R.studyFlow(S, 99); assert.deepEqual([S.study.grain, S.desk, S.put.grain, S.life.pts], [0, 'grain', 499, 0], 'the cheapest is the one points gather in');
  S.desk = 'flow'; S.life.pts = 10; R.studyFlow(S); assert.deepEqual([S.desk, S.put.flow], ['flow', 10]);   // a hand-picked study is finished first
  S.life.pts = 1e12; R.studyFlow(S, 99); for (const x of R.STUDIES) assert.equal(S.study[x.id], x.id === 'hearth' || x.sec > 5 || x.orbit ? 0 : x.max, x.id); assert.ok(S.life.pts > 0); R.studyFlow(S);
});
test('each study does what its text says', () => {
  const val = {flow:S => R.sapMult(S), form:S => R.makes(S, 1), recall:S => R.echoGain(S), grain:S => R.woundYield(S), tempo:S => R.pulseSpeed(S), nurse:S => R.tendSpeed(S), hearth:S => R.fireGain(S), steady:S => R.allV(S)};
  for (const x of R.STUDIES.filter(x => !x.orbit)) { const S = H(S => { S.life.n[1] = 100; S.life.sr = 400; }), a = val[x.id](S); S.study[x.id] = 2; const r = val[x.id](S) / a, said = +x.eff(2).match(/\u00d7([\d.]+)/)[1]; assert.ok(Math.abs(r / said - 1) < 0.005, x.id + ' ' + r + ' ' + said); if (x.id !== 'steady') for (const y of R.STUDIES.filter(y => !y.orbit)) if (val[y.id].toString() !== val[x.id].toString()) assert.equal(val[y.id](S), val[y.id](H(S => { S.life.n[1] = 100; S.life.sr = 400; })), x.id + ' leaves ' + y.id); }
  for (const l of [1, 3]) assert.ok(Math.abs(+R.MEMORY.find(m => m.id === 'study').eff(l).match(/\u00d7([\d.]+)/)[1] - R.studyGain(W(S => S.mem.study = l))) < 0.01);
});
test('the first study prices follow what a level was measured to be worth: 100, 70, 55 and 25 of sap flow; the slow beat costs 60; each level costs 2.6 times the one before', () => { assert.deepEqual(['flow', 'form', 'recall', 'grain', 'tempo'].map(i => R.studyCost(W(), i)), [2000, 1400, 1100, 500, 1200]); assert.equal(R.studyCost(W(S => S.study.grain = 3), 'grain'), Math.floor(500 * Math.pow(2.6, 3))); assert.deepEqual(R.STUDIES.map(x => x.g), [2.6, 2.6, 2.6, 2.6, 2.6, 2.6, 2.4, 2.2, 10]); });
test('studies: time away gives exactly what time played gives', () => {
  const mk = () => W(S => { S.returns = 5; S.move = true; S.autoBark = true; S.life.sr = 20; S.life.n[0] = 50; S.mem.study = 5; }), a = mk(), b = mk(); R.advance(a, 6 * 3600e3); for (let i = 0; i < 6 * 360; i++) R.advance(b, 10e3); assert.deepEqual(all(a), all(b)); assert.ok(R.STUDIES.some(x => a.study[x.id] > 0) && a.bark.resin > 0);
});
test('the Canopy Gardens are found at 1e45 sap in one life, the Ember Crown at 1e75, and nothing past it without the kindling', () => { const S = W(S => { S.life.made = 0.9e45; }); R.pulse(S); assert.equal(S.sec, 3); S.life.made = 1e45; R.pulse(S); assert.equal(S.sec, 4); S.life.made = 0.9e75; R.pulse(S); assert.equal(S.sec, 4); S.life.made = 1e75; R.pulse(S); assert.equal(S.sec, 5); R.pulse(S); assert.equal(S.sec, 5); });
test('a pulse starts at PULSE_MS (2.5 s) and gets shorter with every step forward: sections in growing steps, each remembered growth 1.2', () => {
  const at = f => R.pulseMs(G(f)); assert.deepEqual([0, 1, 2, 3, 4, 5].map(i => at(S => S.sec = i)), [1, 1.25, 1.25 * 1.3, 1.25 * 1.3 * 1.35, 1.25 * 1.3 * 1.35 * 1.4, 1.25 * 1.3 * 1.35 * 1.4].map(x => Math.round(R.PULSE_MS / x))); assert.deepEqual([R.PULSE_MS, R.PULSE_MIN, R.SEEDS_MS], [2500, 50, 300000], 'the tempo the game keeps');
  const q = R.SECTIONS.slice(1, 5).map(x => x.quick); assert.ok(q.every((x, i) => !i || x > q[i - 1]), 'each section speeds pulses up more than the one before');
  for (const m of ['tier1', 'tier2', 'tier3']) { assert.equal(at(S => S.mem[m] = 1), Math.round(R.PULSE_MS / 1.2)); assert.equal(R.GROWTHS.find(g => g.mem === m).quick, 1.2); }
  assert.equal(at(S => S.returns = 9), R.PULSE_MS);   // a return by itself does nothing: progress does
});
test('every pulse upgrade does what its text says, and no pulse is shorter than PULSE_MIN', () => {
  const up = [[R.MEMORY, 'mem', 'pulse'], [R.BARK, 'bark', 'sinew'], [R.STUDIES, 'study', 'tempo']];
  for (const [l, k, id] of up) { const x = l.find(x => x.id === id); for (const n of [0, 1, 5, x.max]) { const v = R.pulseSpeed(G(S => S[k][id] = n)); assert.ok(Math.abs(+x.eff(n).match(/\u00d7([\d.]+)/)[1] / v - 1) < 0.005, id + ' ' + n + ' ' + v); } assert.ok(R.pulseSpeed(G(S => S[k][id] = 1)) > 1.02, id); }
  assert.deepEqual([1, 5, 10].map(n => R.pulseSpeed(G(S => S.life.graft.beat = n))), [1.1, 1.5, 2]);   // equal steps
  assert.equal(R.pulseMs(G(S => { S.sec = 5; S.life.graft.beat = 10; for (const k of ['mem', 'bark', 'study']) for (const i in S[k]) S[k][i] = 20; })), R.PULSE_MIN);
});
const D = f => G(S => { S.sec = 4; f && f(S); });   // the gardens are open
test('seedlings grow by themselves in the open gardens, each after more pulses than the last', () => {
  const S = D(); assert.equal(R.tendReq(S), 4000); for (let i = 0; i < 3999; i++) R.pulse(S); assert.deepEqual([S.free, S.tp], [0, 3999]); R.pulse(S); assert.deepEqual([S.free, S.tp], [1, 0]); assert.equal(R.tendReq(S), 4480);
  assert.equal(R.tendReq(D(S => { S.free = 1; S.crew.beds = 9; })), Math.round(4000 * Math.pow(1.12, 10) / Math.pow(1.08, 9)));   // the nine at the root beds help with the next
  const T = D(S => { S.sec = 3; }); for (let i = 0; i < 4100; i++) R.pulse(T); assert.deepEqual([T.free, T.tp], [0, 0]);   // not before the door is open
  const F = D(S => { S.crew.beds = 99; S.tp = 1e9; }); R.pulse(F); assert.deepEqual([R.crewAll(F), F.tp], [99, 1e9]);   // 99 beds, no more
  const Z = D(S => { S.crew.beds = 98; S.tp = 1e9; }); R.pulse(Z); assert.equal(R.crewAll(Z), 99);
});
test('K-7s go like root points: a hand places each at a post and takes it back, and none is ever lost', () => {
  const S = D(S => { S.free = 4; }), at = () => R.POSTS.map(x => S.crew[x.id]).join(' ') + ' ' + S.free; R.crewFlow(S); assert.equal(at(), '0 0 0 0 0 4', 'without the switch they wait');
  assert.ok(R.postK7(S, 'breach') && R.postK7(S, 'beds') && R.postK7(S, 'breach')); assert.deepEqual([at(), S.posted], ['0 1 0 2 0 1', '313']);
  assert.ok(!R.postK7(S, 'hush') && !R.postK7(S, 'constructor') && !R.postK7(S, 'nope') && !R.unpostK7(S, 'hush') && !R.unpostK7(S, 'constructor'), 'not a post that is closed, or none at all');
  assert.ok(R.unpostK7(S, 'breach')); assert.deepEqual([at(), S.posted, S.back], ['0 1 0 1 0 2', '31', 1], 'the last one placed there comes back'); assert.ok(R.postK7(S, 'desk') && R.postK7(S, 'sapline') && !R.postK7(S, 'beds')); assert.deepEqual([at(), S.posted, S.back], ['1 1 0 1 1 0', '3140', 0], 'nobody is left to place');
  assert.ok(R.clearCrew(S)); assert.deepEqual([at(), S.posted, R.clearCrew(S)], ['0 0 0 0 0 4', '', false]);
  const N = G(S => { S.sec = 3; S.free = 1; }); assert.ok(!R.postK7(N, 'beds')); N.sec = 4; N.lock = 'gardens'; N.crew.beds = 1; N.posted = '1'; assert.ok(!R.postK7(N, 'beds') && !R.unpostK7(N, 'beds') && !R.clearCrew(N), 'nor under ward-lock');
  const Q = D(S => { S.posted = '3'; S.crew.breach = 1; S.postPlan = '34'; S.share = true; S.tp = 1e6; }); R.pulse(Q); assert.deepEqual([Q.crew.desk, Q.free], [1, 0], 'the switch works by itself, by the order'); Q.life.sr = 90; Q.free = 9; assert.ok(R.doReturn(Q)); assert.deepEqual([Q.crew.desk, Q.free, Q.posted], [1, 9, '34'], 'a return takes none');
});
test('K-7s that place themselves: the order of the last time, one at a pulse for each level, a closed post passed by, and past the end they wait', () => {
  const S = D(S => { S.free = 8; S.postPlan = '2243301'; }); S.au.crew = 2; assert.ok(R.shareOut(S) && S.share); assert.equal(S.posted, '', 'they go with the pulses'); R.crewFlow(S); assert.equal(S.posted, '43', 'the listening roots are still closed'); R.crewFlow(S); R.crewFlow(S); assert.equal(S.posted, '43301'); R.crewFlow(S); assert.deepEqual([S.posted, S.free], ['43301', 3], 'the rest waits');
  S.free = 5; R.crewFlow(S); assert.equal(S.posted, '4330122', 'and their places are kept until they open'); R.crewFlow(S); assert.equal(S.free, 3); assert.ok(R.postK7(S, 'sapline')); assert.equal(S.free, 2); R.crewFlow(S); assert.equal(S.free, 2, 'what a hand adds comes on top');
  assert.ok(R.unpostK7(S, 'breach')); R.crewFlow(S); assert.equal(S.posted, '43012203', 'a gap in the order is filled again'); assert.ok(R.shareOut(S) && !S.share); assert.ok(R.unpostK7(S, 'breach')); R.crewFlow(S); assert.equal(S.free, 3, 'switched off, nobody goes'); S.au.crew = 0; assert.ok(!R.shareOut(S), 'and without the automation there is no switch');
});
test('the order of the K-7s goes through the Eddy: what stood is followed, a time without any leaves the one before, and by itself it only grows', () => {
  const go = f => { const S = winters(S => { Object.assign(S, {crew:{sapline:1, beds:1, hush:0, breach:2, desk:0}, posted:'3013', postPlan:'443', autoEddy:false}); f && f(S); }); R.doWinter(S); return S; };
  { const S = go(); assert.deepEqual([S.posted, S.postPlan, Object.values(S.crew).join('')], ['', '3013', '00000']); } assert.equal(go(S => { S.posted = ''; S.crew = {sapline:0, beds:0, hush:0, breach:0, desk:0}; }).postPlan, '443', 'none was placed');
  { const S = go(S => { S.autoEddy = true; }); assert.equal(S.postPlan, '301344', 'where the Eddy comes by itself, what this time did not reach stays behind it'); }
  { const S = go(S => { S.autoEddy = true; S.crew.desk = 999; S.posted = '3013' + '4'.repeat(999); }); assert.equal(S.postPlan.length, 1000, 'no longer than a save holds'); }
});
test('the Cradle root, Cradle beams and Seedling care each grow K-7s faster by what they say', () => {
  const v = f => R.tendSpeed(D(f)), said = (l, id, n) => +l.find(x => x.id === id).eff(n).match(/\u00d7([\d.]+)/)[1]; assert.equal(v(), 1); assert.ok(Math.abs(v(S => S.life.graft.tend = 4) - Math.pow(2, 4 / 20)) < 1e-9);
  assert.ok(Math.abs(v(S => S.bark.cradle = 5) - said(R.BARK, 'cradle', 5)) < 0.006); assert.ok(Math.abs(v(S => S.study.nurse = 5) - said(R.STUDIES, 'nurse', 5)) < 0.006); assert.ok(Math.abs(R.studyGain(D(S => S.bark.ledger = 5)) - said(R.BARK, 'ledger', 5)) < 0.006);
  assert.equal(R.tendReq(D(S => { S.life.graft.tend = 4; S.free = 3; })), Math.round(4000 * Math.pow(1.12, 3) / Math.pow(2, 4 / 20)));
});
test('each post makes its own work stronger by what its text says, and leaves the rest alone', () => {
  const val = {sapline:S => R.sapMult(S), beds:S => R.makes(S, 1), hush:S => R.echoGain(S), breach:S => R.woundYield(S), desk:S => R.studyGain(S)}, mk = f => D(S => { S.free = 10; S.life.n = [100, 100, 0, 0, 0, 0]; S.life.sr = 400; f && f(S); });
  for (const x of R.POSTS) { const a = mk(), b = mk(S => { S.crew[x.id] = 3; S.free = 7; }); for (const y of R.POSTS) { const r = val[y.id](b) / val[y.id](a), want = x === y ? Math.pow(x.per, 3) : 1; assert.ok(Math.abs(r / want - 1) < 0.001, x.id + ' on ' + y.id + ' ' + r); } }
});
test('the gardens: time away gives exactly what time played gives', () => {
  const mk = () => D(S => { S.returns = 5; S.share = true; S.life.sr = 20; S.life.n[0] = 50; }), a = mk(), b = mk(); R.advance(a, 16 * 3600e3); for (let i = 0; i < 16 * 360; i++) R.advance(b, 10e3); assert.deepEqual(all(a), all(b)); assert.ok(R.crewAll(a) >= 5, R.crewAll(a));
});
const C = f => G(S => { S.sec = 5; S.life.sap = 0; f && f(S); });   // the Ember Crown is open
test('the fire grows on every pulse from the Crown on; a step needs 700,000 heat, then 1.8 times as much each, and the rest carries over', () => {
  const N = G(S => { S.sec = 4; }); R.pulse(N); assert.deepEqual([N.fire, N.burn], [0, 0]);
  const S = C(); R.pulse(S); assert.equal(S.burn, 1); S.burn = 699998; R.pulse(S); assert.deepEqual([S.fire, S.burn], [0, 699999]); R.pulse(S); assert.deepEqual([S.fire, S.burn], [1, 0]); R.pulse(S); assert.equal(S.burn, 2);   // the first step already feeds the fire itself
  assert.deepEqual([0, 1, 9].map(n => Math.round(R.fireReq(C(S => S.fire = n)))), [700000, 1260000, Math.round(700000 * Math.pow(1.8, 9))]);
  const T = C(S => { S.burn = 700000 + 1260000 + 7; }); R.pulse(T); assert.deepEqual([T.fire, Math.round(T.burn)], [2, 8]);
  const Z = C(S => { S.fire = 9; S.burn = R.fireReq(S) * 5; }); assert.ok(!R.fireLit(Z)); R.pulse(Z); assert.ok(R.fireLit(Z)); assert.deepEqual([Z.fire, Z.burn], [10, 0]); R.pulse(Z); assert.deepEqual([Z.fire, Z.burn], [10, 0]);   // ten steps, then it waits
});
test('each step makes a pulse count once more, for everything it does: 1 time, then up to 11', () => {
  assert.deepEqual([0, 1, 10].map(n => R.pulseN(C(S => S.fire = n))), [1, 2, 11]);
  const mk = n => C(S => { S.fire = n; S.life.n = [100, 100, 100, 0, 0, 0]; S.crew.beds = 3; S.feats = ALL.slice(); }), a = mk(0), b = mk(4), s0 = R.makes(a, 0);
  const was = R.makes(a, 2); R.pulse(a); R.pulse(b); assert.deepEqual([a.life.pulses, b.life.pulses, a.wp, b.wp, a.sp, b.sp, a.tp, b.tp], [1, 5, 1, 5, 1, 5, 1, 5]);
  assert.ok(Math.abs(a.life.n[1] - 100 - was) < 1e-9 && Math.abs(b.life.n[1] - 100 - 5 * was) < 1e-9); assert.ok(Math.abs(b.life.made - 5 * s0 * b.life.n[0] / 100) < 1e-6 && Math.abs(b.sapAll - b.life.made) < 1e-9); assert.ok(Math.abs(b.burn / a.burn - 5) < 1e-9);
  const R1 = C(S => { S.life.pr = 20; }), one = R.pulseRingMs(R1); R1.fire = 4; assert.equal(R.pulseRingMs(R1), Math.ceil(R.pulseReq(20) / 5) * R.pulseMs(R1)); assert.ok(R.pulseRingMs(R1) < one / 4.9);
});
test('New bark and Nurse logs: there once all the rest of the Bark is done, without a last level a game could reach', () => {
  const full = (f = () => {}) => C(S => { ten(S); for (const b of R.BARK) if (!b.last) S.bark[b.id] = b.max; S.dead = 1e15; f(S); }), open = S => ['newbark', 'log'].map(i => +R.barkOpen(S, i)).join('');
  assert.equal(open(full()), '11'); for (const b of R.BARK.filter(x => !x.last && !(x.sec > 5))) { const S = full(S => { S.bark[b.id]--; }); assert.equal(open(S), '00', b.id); assert.ok(!R.mendBuy(S, 'newbark') && !R.mendBuy(S, 'log')); }
  for (const n of [0, 5]) { const S = full(S => { S.bark.ash = n; S.fire = 10; S.kindled = true; S.sec = 7; }); assert.ok(R.barkOpen(S, 'ash') && open(S) === '11' && R.mendBuy(S, 'newbark'), 'Ash glaze holds up neither (0.45.0)'); }
  assert.equal(open(full(S => S.sec = 4)), '00'); assert.equal(open(full(S => { S.bark.kiln = 3; S.bark.newbark = 2; })), '10', 'one that was made before stays');
  const S = full(); assert.deepEqual([R.barkCost(S, 'newbark'), R.barkCost(S, 'log')], [2e13, 2e13]); assert.ok(R.mendBuy(S, 'newbark') && R.mendBuy(S, 'log')); assert.deepEqual([S.dead, R.barkCost(S, 'newbark'), R.barkCost(S, 'log')], [9.6e14, 5e13, 5e13]);
  const say = (id, l) => +R.BARK.find(x => x.id === id).eff(l).match(/\u00d7([\d.]+)/)[1], a = full(), b = full(S => S.bark.newbark = 3), c = full(S => S.bark.log = 3);
  assert.equal(R.sapMult(b) / R.sapMult(a), 8); assert.equal(say('newbark', 3), 8); assert.ok(Math.abs(R.tendSpeed(c) / R.tendSpeed(a) - 1.331) < 1e-9); assert.ok(Math.abs(say('log', 3) - 1.331) < 0.006);
  assert.equal(R.sapMult(c), R.sapMult(a)); assert.equal(R.tendSpeed(b), R.tendSpeed(a));   // each does its own thing only
  for (const f of [R.fireGain, R.woundYield, R.studyGain, R.pulseMs, R.echoGain]) { assert.equal(f(b), f(a)); assert.equal(f(c), f(a)); }
});
test('the lit tree needs no Kiln, and after the last K-7 no logs: they take no more deadwood', () => {
  const near = f => C(S => { S.autoBark = true; for (const b of R.BARK) if (!b.last) S.bark[b.id] = b.max; S.bark.kiln = 10; S.dead = 1e15; f(S); });
  const cold = near(S => S.fire = 9), lit = near(S => S.fire = 10); assert.deepEqual([R.barkDone(cold, 'kiln'), R.barkFull(cold), R.barkDone(lit, 'kiln'), R.barkFull(lit)], [false, false, true, true]);
  assert.ok(R.mendBuy(cold, 'kiln') && !R.mendBuy(lit, 'kiln')); assert.ok(R.barkOpen(lit, 'newbark') && R.barkOpen(lit, 'kiln'));
  lit.dead = 0; for (let i = 0; i < 200; i++) { lit.dead += 1e13; R.autoSpend(lit); } assert.equal(lit.bark.kiln, 10); assert.ok(lit.bark.newbark > 3 && Math.abs(lit.bark.newbark - lit.bark.log) <= 1, 'spending by itself keeps both level');
  const one = near(S => { S.fire = 10; S.dead = 2e13; }); R.autoSpend(one); assert.deepEqual([one.bark.newbark, one.bark.log, one.dead], [1, 0, 0], 'equal prices go in list order');
  const last = near(S => { S.fire = 10; S.crew.beds = 98; S.bark.log = 2; }); assert.ok(R.mendBuy(last, 'log')); last.free = 1; assert.ok(!R.mendBuy(last, 'log') && R.barkOpen(last, 'log')); R.autoSpend(last); assert.equal(last.bark.log, 3); assert.ok(last.bark.newbark > 2);
  assert.equal(R.barkOpen(near(S => { S.fire = 10; S.crew.beds = 99; }), 'log'), false, 'with every K-7 up and no log made, there is nothing to show');
});
test('bars carry over what a pulse brought past their end, and never more', () => {
  const S = C(S => { S.fire = 10; S.wp = 25; S.sp = 25; S.tp = 3995; S.life.pr = 40; S.life.pulses = R.PULSE_SUM[40]; }), g = R.studyGain(S), y = R.woundYield(S); R.pulse(S); assert.deepEqual([S.wounds, S.wp, S.sp, S.free, S.tp], [1, 6, 6, 1, 6]); assert.equal(S.life.pts, g); assert.equal(S.dead, y);
  const E = C(S => { S.fire = 10; S.wp = 19; S.sp = 19; S.tp = 3989; }); R.pulse(E); assert.deepEqual([E.wounds, E.wp, E.sp, E.free, E.tp], [1, 0, 0, 1, 0]);   // exactly full
  const M = C(S => { S.fire = 10; S.wp = 18; S.sp = 18; S.tp = 3988; }); R.pulse(M); assert.deepEqual([M.wounds, M.wp, M.sp, M.free, M.tp], [0, 29, 29, 0, 3999]);
  // On the lit tree a pulse counts 11 times and the shortest cut takes 10, so one pulse can finish two: none of the work is lost.
  const cut = (fire, wp, n = 1) => { const S = C(S => { S.fire = fire; S.bark.hands = 8; S.wp = wp; S.life.pr = 40; S.life.pulses = R.PULSE_SUM[40]; }), y = R.woundYield(S); for (let i = 0; i < n; i++) R.pulse(S); assert.ok(Math.abs(S.dead - S.wounds * y) < 1e-6 * y); return [S.wounds, S.wp]; };
  assert.equal(R.woundPulses(8), 10); assert.equal(R.FIRE_MAX, 10); assert.deepEqual([cut(10, 8), cut(10, 9), cut(10, 0, 10), cut(9, 9)], [[1, 9], [2, 0], [11, 0], [1, 9]]);
  assert.deepEqual([cut(10, 25), cut(0, 29), cut(9, 29)], [[2, 10], [1, 0], [1, 9]]);   // a bar an upgrade left overfull gives no more than one pulse can
});
test('while a pulse counts once, a bar starts again from 0, also when an upgrade has just made it shorter', () => {
  const S = G(S => { S.sec = 4; S.wp = 29; S.tp = 1e6; S.bark.hands = 8; }); R.pulse(S); assert.deepEqual([S.wounds, S.wp, S.free, S.tp], [1, 0, 1, 0]);
});
// The kindling (0.22.0): WARDEN's codes, the fire that burns on, and one more upgrade for it on every page
const lit = f => C(S => { ten(S); S.sec = 5; S.fire = 10; for (const x of R.STUDIES) S.study[x.id] = x.sec > 5 || x.orbit ? 0 : x.max; f && f(S); }), kindled = f => lit(S => { S.kindled = true; S.codes = R.CODES_P; f && f(S); }), far = f => kindled(S => { S.sec = 10; f && f(S); });   // far: all of Act II is open
test('points no study can take go to the kindling codes, with a study chosen or none, and to nothing while one can still rise', () => {
  assert.equal(R.CODES_P, 8e10); for (const o of [{}, {desk:'flow'}, {move:true}]) { const S = lit(S => { Object.assign(S, o); S.life.pts = 1e9; }); assert.ok(R.codesOpen(S)); R.studyFlow(S); assert.deepEqual([S.codes, S.life.pts], [1e9, 0]); }
  for (const x of R.STUDIES.filter(x => !(x.sec > 5) && !x.orbit)) { const S = lit(S => { S.study[x.id]--; S.life.pts = 1e3; }); R.studyFlow(S); assert.deepEqual([S.codes, S.life.pts, R.codesOpen(S)], [0, 1e3, false], x.id); }   // the last study only has to be chosen
  const T = lit(S => { S.study.flow = 14; S.move = true; S.life.pts = 2e12; }); R.studyFlow(T, 99); assert.deepEqual([T.study.flow, T.codes], [15, 8e10]); assert.ok(Math.abs(T.life.pts - (2e12 - 8e10 - Math.floor(2000 * Math.pow(2.6, 14)))) < 1, 'what is left after the codes stays'); assert.ok(!R.codesOpen(T), 'full codes take no more');
  const N = G(S => { S.sec = 4; S.life.pts = 1e9; for (const x of R.STUDIES) S.study[x.id] = x.max; }); R.studyFlow(N); assert.equal(N.codes, 0, 'not before the Crown');
  const E = lit(S => { S.fire = 3; S.life.pts = 5; }); R.studyFlow(E); assert.equal(E.codes, 5, 'also before the tree is lit');
});
test('the tree kindles by itself: lit and with the codes complete, in either order, and never without both', () => {
  const at = f => { const S = lit(f); R.pulse(S); return S.kindled; };
  assert.deepEqual([at(), at(S => S.codes = 8e10 - 1), at(S => S.codes = 8e10), at(S => { S.codes = 8e10; S.fire = 9; })], [false, false, true, false]);
  assert.ok(at(S => { S.codes = 8e10; S.fire = 9; S.burn = R.fireReq(S); })); const S = lit(S => { S.codes = 8e10 - 1; S.life.pts = 5; }); R.pulse(S); assert.deepEqual([S.kindled, S.codes, S.burn, S.blaze], [true, 8e10, 0, 0]); assert.ok(S.life.pts > 0);
  assert.ok(R.fireRests(lit()) && !R.burning(lit()) && !R.fireRests(kindled()) && R.burning(kindled())); assert.ok(!R.fireRests(C()) && R.burning(C()) && !R.burning(G(S => S.sec = 4)));
});
test('after the kindling every step costs 1.8 times the one before, gives all sap \u00d710, and leaves the pulse as it is', () => {
  const S = kindled(S => S.feats = ALL.slice()), need = 700000 * Math.pow(1.8, 10); assert.ok(Math.abs(R.fireReq(S) / need - 1) < 1e-12); S.burn = R.fireReq(S) * 2.8 + 5; const sap = R.sapMult(S); R.pulse(S); assert.deepEqual([S.fire, S.blaze, R.pulseN(S)], [10, 2, 11]); assert.ok(S.burn >= 5 && S.burn < 20 + 11 * R.fireGain(S));
  assert.ok(Math.abs(R.sapMult(S) / sap / 100 - 1) < 1e-9); assert.equal(R.blazeV(S), 100); for (const f of [R.echoGain, R.studyGain, R.woundYield, R.tendSpeed, R.pulseSpeed, S => R.makes(S, 1)]) assert.equal(f(kindled(S => S.blaze = 5)), f(kindled()));
  const Z = kindled(S => { S.blaze = R.BLAZE_MAX - 1; S.burn = R.fireReq(S) * 9; S.life.n[0] = 1e200; }); R.pulse(Z); assert.deepEqual([Z.blaze, Z.burn, R.burning(Z)], [R.BLAZE_MAX, 0, false]); R.pulse(Z); assert.ok(isFinite(Z.life.sap) && isFinite(Z.life.made) && Z.burn === 0);
});
test('the kindling wakes the Kiln and the Ember root, and brings Fire-keeping, no other upgrade', () => {
  const rich = S => { S.echoes = 1e300; S.dead = 1e300; S.life.sr = 90; S.mem.sap = 1; S.bark.kiln = 3; }, a = lit(rich), b = kindled(rich), buy = S => [R.remember(S, 'keep'), R.graft(S, 'draught'), R.mendBuy(S, 'ash'), R.choose(S, 'steady'), R.mendBuy(S, 'kiln')];
  assert.deepEqual([buy(a), buy(b)], [[false, false, false, false, false], [true, false, false, false, true]]); assert.equal(R.k7Twice(b), false);
  const auto = f => { const S = f(S => { S.life.sr = 5; S.life.pr = 40; S.life.pulses = R.PULSE_SUM[40]; S.autoGraft = true; S.plan = ['coal', 'draught', 'coal']; }); R.pulse(S); return S.life.graft; }; assert.ok(auto(lit).coal === 0 && auto(kindled).coal > 0 && auto(kindled).draught === 0 && auto(far).draught > 0);
  const full = S => { S.dead = 1e14; for (const x of R.BARK) if (!x.last && !(x.sec > 5)) S.bark[x.id] = x.max; }; assert.ok(R.barkOpen(kindled(full), 'newbark'), 'Ash glaze still out of sight holds up neither New bark nor Nurse logs'); assert.ok(R.barkOpen(kindled(S => { full(S); S.sec = 7; }), 'newbark'), 'nor once it is there (0.45.0)');
});
// Act II (0.23.0): five sections along the current, one more upgrade with each
test('Act II: five sections at 1e108, 1e116, 1e140, 1e160 and 1e185 sap in one life, none before the kindling, all in one pulse when there is enough', () => {
  assert.deepEqual(R.SECTIONS.filter(x => x.act).map(x => [x.id, x.at]), [['current', 1e108], ['dark', 1e116], ['turn', 1e140], ['boughs', 1e160], ['tessaly', 1e185]]); assert.ok(R.SECTIONS.every((x, i) => !!x.act === i > 5));
  R.SECTIONS.forEach((x, i) => { if (!x.act) return; const S = kindled(S => { S.sec = i - 1; S.winters = 3; S.fight.g = R.GROUNDS.length; S.life.made = x.at * .99; }); R.pulse(S); assert.equal(S.sec, i - 1, x.id); S.life.made = x.at; R.pulse(S); assert.equal(S.sec, i, x.id); });
  const L = lit(S => { S.winters = 3; S.fight.g = R.GROUNDS.length; S.life.made = 1e185; }); R.pulse(L); assert.equal(L.sec, 5); L.codes = R.CODES_P; R.pulse(L); assert.ok(L.kindled); R.pulse(L); assert.equal(L.sec, 10); R.pulse(L); assert.equal(L.sec, 10); L.life.sr = 90; assert.ok(R.doReturn(L)); assert.equal(L.sec, 10, 'a return closes nothing');
  assert.ok(R.SECTIONS.every(x => !x.act || !x.quick));
});
test('the kindling and each section of Act II bring one upgrade that makes everything stronger: Fire-keeping, Draught root, Ash glaze, Steady burning, every K-7', () => {
  const have = sec => { const S = kindled(S => { S.sec = sec; S.mem.sap = 1; }); return [R.graftOpen(S, 'draught'), R.barkOpen(S, 'ash'), R.studySort(S).some(x => x.id === 'steady'), R.k7Twice(S), R.memOpen(S, 'keep')].map(Number).join(''); };
  assert.deepEqual([5, 6, 7, 8, 9, 10].map(have), ['00001', '10001', '11001', '11101', '11111', '11111']); { const S = kindled(S => { S.early = true; S.mem.sap = 1; }); assert.ok(R.graftOpen(S, 'draught') && R.barkOpen(S, 'ash') && R.studySort(S).some(x => x.id === 'steady') && R.k7Twice(S) && R.memOpen(S, 'keep'), 'a game kindled in 0.22.0 keeps all five'); assert.ok(R.barkOpen(kindled(S => { S.early = true; for (const x of R.BARK) if (!x.last && x.id !== 'ash') S.bark[x.id] = x.max; }), 'newbark')); }
  const S = far(); assert.deepEqual([R.memCost(S, 'keep'), R.barkCost(S, 'ash'), R.studyCost(S, 'steady')], [1e10, 2e13, 3e9]);
  const A = kindled(S => { S.winters = 3; S.fight.g = R.GROUNDS.length; S.life.made = 1e185; S.echoes = 1e14; S.dead = 1e14; S.autoMem = S.autoBark = true; for (const m of R.MEMORY) if (!m.open && !m.kin) S.mem[m.id] = m.max; for (const x of R.BARK) if (!x.last && !(x.sec > 5)) S.bark[x.id] = x.max; S.crew.beds = 99; }), H = R.fromSave(all(A)); H.fight.g = R.GROUNDS.length; R.pulse(A); assert.ok(A.sec === 10 && A.mem.keep > 0 && A.bark.ash > 0, 'what spends itself buys them at once'); R.pulse(H, true); assert.ok(H.sec === 10 && !H.mem.keep && !H.bark.ash, 'but not while buying rests');
});
test('the five upgrades make everything stronger by what they say, each level by more than the one before; levels bought before their section keep working', () => {
  const said = (l, id, n) => +l.find(x => x.id === id).eff(n).match(/\u00d7([\d.]+)/)[1], near = (a, b, t = 1e-9) => assert.ok(Math.abs(a / b - 1) < t, a + ' ' + b), set = (S, id, n) => (id === 'draught' ? S.life.graft : id === 'ash' ? S.bark : id === 'steady' ? S.study : S.mem)[id] = n;
  const all = {sap:R.sapMult, grow:S => R.makes(S, 2), dead:R.woundYield, study:R.studyGain, tend:R.tendSpeed, fire:R.fireGain, echo:R.echoGain}, at = f => far(S => { S.life.sr = 200; S.life.n[2] = 1; f && f(S); }), v = at();
  for (const [id, l] of [['draught', R.GRAFTS], ['ash', R.BARK], ['steady', R.STUDIES], ['keep', R.MEMORY]]) {
    const x = l.find(x => x.id === id), T = x.max * (x.max + 1), step = n => R.lvl(id, n + 1) - R.lvl(id, n); assert.ok(x.esc); for (let n = 0; n <= x.max; n++) near(R.lvl(id, n), 1 + 2 * n * (n + 1) / T); for (let n = 1; n < x.max; n++) assert.ok(step(n) > step(n - 1), id + n); if (x.eff) near(said(l, id, 7), R.lvl(id, 7), .005);
    const S = at(S => set(S, id, 7)); near(R.allV(S) / R.allV(v), R.lvl(id, 7)); for (const k in all) near(all[k](S) / all[k](v), R.lvl(id, 7), 1e-6); assert.equal(R.pulseSpeed(S), R.pulseSpeed(v)); assert.equal(R.pulseN(S), R.pulseN(v)); near(R.allV(kindled(S => set(S, id, 7))), R.lvl(id, 7));
  }
  const K = (n, f) => R.k7All(far(S => { S.crew.beds = n; f && f(S); })); near(K(99), 3); near(K(50), 1 + 2 * 50 * 51 / 9900); assert.ok(K(99) - K(98) > K(2) - K(1)); assert.equal(R.k7All(kindled(S => S.crew.beds = 99)), 1); near(R.k7All(kindled(S => { S.crew.beds = 99; S.early = true; })), 3, 1e-9); near(R.fireK7(far()), Math.pow(1.05, 10));
  const F = at(S => { for (const id of ['draught', 'ash', 'steady', 'keep']) set(S, id, 99); set(S, 'draught', 20); set(S, 'ash', 12); set(S, 'steady', 10); set(S, 'keep', 12); S.crew.beds = 99; S.core.all = 4; }); near(R.allV(F), 243 * 1.2 ** 4);
});
test('by hand no post gets more than 5 K-7s ahead of the emptiest one there is; the order may, and what is further ahead stays', () => {
  assert.equal(R.AHEAD, 5); const S = D(S => { S.free = 7; }); let n = 0; while (R.postK7(S, 'breach')) n++; assert.deepEqual([n, S.crew.breach, S.free], [5, 5, 2]); assert.ok(R.postK7(S, 'sapline') && !R.postK7(S, 'breach'), 'one emptier post holds it');
  assert.ok(R.postK7(S, 'beds')); S.free = 1; S.crew.desk = 1; assert.ok(R.postK7(S, 'breach'), 'the listening roots are still closed and hold nobody up');
  const F = D(S => { S.crew.breach = 40; S.posted = '3'.repeat(40); S.postPlan = '3'.repeat(42); S.share = true; S.free = 4; }); assert.ok(!R.postK7(F, 'breach')); R.crewFlow(F); assert.deepEqual([F.crew.breach, F.free], [42, 2], 'what was placed once is followed as it was');
});
test('the Bark is not full while the Kiln is still to come', () => {
  const T = D(S => { R.BARK.forEach(b => { if (!b.last && b.sec !== 5) S.bark[b.id] = b.max; }); }); assert.ok(T.sec < 5 && !R.barkFull(T));
});
test('K-7s taken to the listening roots bring echoes only from the return after next, so moving them there and back around a return gains nothing', () => {
  const mk = f => D(S => { for (const x of R.POSTS) S.crew[x.id] = 10; S.posted = '01234'.repeat(10); S.life.sr = 90; S.share = false; f && f(S); }), S = mk(), e = R.echoGain(S), v = R.crewV(S, 'hush'), move = (S, a, b, n) => { for (let i = 0; i < n; i++) assert.ok(R.unpostK7(S, a)); for (let i = 0; i < n; i++) assert.ok(R.postK7(S, b)); };
  move(S, 'desk', 'hush', 2); move(S, 'beds', 'hush', 1); assert.deepEqual([S.crew.hush, S.late, S.back, R.crewHeard(S), R.crewV(S, 'hush'), R.echoGain(S)], [13, 3, 0, 10, v, e]);
  const T = R.fromSave(JSON.parse(R.toSave(S))); assert.equal(T.late, 3); assert.equal(R.doReturn(S), e); assert.equal(S.late, 0); S.life.sr = 90; assert.ok(R.echoGain(S) > e, 'one whole life later they count');
  S.free = 1; S.late = 2; const h = R.crewHeard(S); S.crew.sapline = S.crew.beds = S.crew.desk = 20; assert.ok(R.postK7(S, 'hush')); assert.equal(R.crewHeard(S), h + 1, 'a new K-7 counts at once');
  const B = mk(); move(B, 'hush', 'desk', 2); move(B, 'hush', 'beds', 1); assert.ok(R.crewHeard(B) === 7 && B.late === 0 && B.out === 0 && R.echoGain(B) < e); move(B, 'desk', 'hush', 2); move(B, 'beds', 'hush', 2); assert.deepEqual([B.crew.hush, B.late, B.out, R.crewHeard(B)], [11, 4, 0, 7], 'who has worked elsewhere in this life does not count again before the next');
  { const A = mk(); for (let i = 0; i < 3; i++) R.unpostK7(A, 'hush'); assert.ok(R.unpostK7(A, 'desk') && A.out === 3 && A.back === 4); for (const x of ['beds', 'hush', 'hush', 'hush']) assert.ok(R.postK7(A, x)); assert.deepEqual([A.late, A.out, R.crewHeard(A), R.echoGain(A)], [0, 0, 10, e], 'a slip put right costs nothing'); }
  const C = mk(); move(C, 'desk', 'hush', 2); move(C, 'hush', 'desk', 2); assert.ok(C.late === 0 && C.out === 0 && R.crewHeard(C) === C.crew.hush, 'moved away again, nobody waits');
  B.life.sr = 90; assert.ok(R.unpostK7(B, 'hush') && B.back === 1); assert.ok(R.doReturn(B)); assert.deepEqual([B.back, B.out, B.late], [1, 1, 0], 'a return ends it: whoever waits counts there'); assert.ok(R.postK7(B, 'hush') && B.late === 0);
});
test('taking a K-7 back and placing it again hurries no other: the next one keeps its share of the way', () => {
  const S = D(S => { for (const x of R.POSTS) S.crew[x.id] = 6; S.posted = '01234'.repeat(6); }), share = () => S.tp / R.tendReq(S); S.tp = Math.floor(R.tendReq(S) * .6); const was = share(); for (const [a, b] of [['beds', 'sapline'], ['sapline', 'beds'], ['desk', 'beds']]) for (let i = 0; i < 2; i++) { assert.ok(R.unpostK7(S, a)); assert.ok(share() <= was); assert.ok(R.postK7(S, b)); assert.ok(share() <= was && share() > was - .01, share()); }
});
test('taking K-7s back before a return and placing them again after it hurries no other either (cold review of 0.108.0)', () => {
  const go = n => { const S = D(S => { for (const x of R.POSTS) S.crew[x.id] = 6; S.posted = '01234'.repeat(6); S.life.sr = 90; S.share = false; }); S.tp = Math.floor(R.tendReq(S) * .5); for (let i = 0; i < n; i++) assert.ok(R.unpostK7(S, 'sapline') && R.unpostK7(S, 'beds')); assert.ok(R.doReturn(S) && S.back === 2 * n); const T = R.fromSave(JSON.parse(R.toSave(S))); assert.equal(T.back, S.back); for (let i = 0; i < n; i++) assert.ok(R.postK7(T, 'sapline') && R.postK7(T, 'beds')); assert.equal(R.crewAll(T) - T.free, 30); return T.tp / R.tendReq(T); };
  assert.ok(go(4) <= go(0) && go(4) > go(0) - .01, [go(0), go(4)].join());
});
test('a turning that leaves nothing of a page sells no automation for it, and advises the first return all the same, because the others are for sale from then on (cold review of 0.108.0)', () => {
  const list = {roots3:['roots'], bark3:['bark'], mind3:['mind'], grafts3:['mem', 'ret'], gardens3:['crew'], gardens1:[]};
  for (const id in list) { const S = begun(id); Object.assign(S, {sec:7, kindled:true, returns:1, winters:1}); S.life.sap = 1e300; assert.deepEqual(['roots', 'mem', 'ret', 'bark', 'mind', 'crew'].filter(x => R.autoThere(S, x) && !R.autoCan(S, x)), id === 'grafts3' ? ['mem', 'ret'] : list[id], id); S.au.auto = 1; S.autoAll = true; for (let i = 0; i < 9; i++) { S.life.sap = 1e300; R.autoAll(S); } assert.deepEqual(['roots', 'mem', 'ret', 'bark', 'mind', 'crew'].filter(x => !S.au[x]), list[id], id); }
  const G = begun('grafts3'); G.sec = 5; G.crew.beds = 12; G.life.sr = 200; assert.ok(R.canReturn(G) && R.goodReturn(G)); assert.ok(R.doReturn(G)); G.life.sr = 200; assert.ok(R.canReturn(G) && !R.goodReturn(G), 'only the first');
});
test('the order of the K-7s is not cut short by a quick time through when the Eddy comes by order either (cold review of 0.108.0)', () => {
  const at = f => D(S => { for (const x of R.POSTS) S.crew[x.id] = 0; S.crew.beds = 2; S.posted = '11'; S.postPlan = '10101'; f(S); }); assert.equal(R.postOrder(at(() => {})), '11');
  const o = at(S => { Object.assign(S, {sec:10, coreSec:10, winters:4, eddyBy:3}); S.told.orbit = 1; S.log.push('orbit'); }); if (R.orderOn(o)) assert.equal(R.postOrder(o), '11001'); else assert.fail('the order is off');
});
// The Eddy (0.27.0): it throws her back to the start, and the memory core is shielded. The code still calls it winter
const winters = f => kindled(S => { S.sec = 7; S.blaze = 9; f && f(S); });
test('the Eddy opens with the Long Dark, sets 1 core memory for the first kindled step, 2 more for the second and so on', () => {
  for (const sec of [0, 5, 6]) { const S = winters(S => S.sec = sec), was = all(S); assert.deepEqual([R.winterOpen(S), R.winterGain(S), R.doWinter(S)], [false, 0, 0], sec); assert.deepEqual(all(S), was); }
  assert.equal(R.WINTER, R.SECTIONS.findIndex(x => x.id === 'dark')); assert.equal(R.TESSALY, R.SECTIONS.findIndex(x => x.id === 'tessaly')); assert.deepEqual([9, 10].map(n => R.crossed(winters(S => S.sec = n))), [false, true]);
  assert.deepEqual([0, 1, 2, 3, 4, 8, 9].map(b => R.winterGain(winters(S => S.blaze = b))), [0, 1, 3, 6, 10, 36, 45]); const S = winters(); assert.deepEqual([R.doWinter(S), S.pts, S.buds, S.winters, S.blaze, S.sec, S.coreSec], [45, 45, 9, 1, 0, 0, 7]);
  const N = winters(S => S.blaze = 0), was = all(N); assert.equal(R.doWinter(N), 0); assert.deepEqual(all(N), was, 'without a kindled step nothing happens');
});
// Until then any trip was paid whole, and 82 quick ones took sap to 1e543 at orbit in place of 1e230 (0.59.0, owner's pick "Close the Eddy gap alone")
test('until Tessaly is reached only the first time through sets core memories at any step, and later ones at a good time alone', () => {
  const at = (b, f) => winters(S => { S.buds = 9; S.pts = 3; S.winters = 1; S.blaze = b; f && f(S); }), first = winters(S => S.blaze = 2); assert.ok(!R.winterDue(first)); assert.deepEqual([R.doWinter(first), first.buds], [3, 2], 'the first time at any step'); const old = R.fromSave(JSON.parse(require('fs').readFileSync(require('path').join(__dirname, 'fixtures/v2-wintered.json'), 'utf8'))); assert.deepEqual([old.winters, old.buds > 0, R.winterGain(old)], [0, true, 45], 'also in a save from before the Eddy, whose buds are no time through it');
  for (const sec of [7, 8, 9]) for (const [b, g] of [[1, 0], [9, 0], [11, 0], [12, 78], [13, 91]]) { const S = at(b, S => S.sec = sec); assert.equal(R.winterDue(S), g > 0, 'as the page says'); assert.ok(R.winterCan(S)); assert.deepEqual([R.winterGain(S), R.doWinter(S), S.pts, S.buds, S.winters, S.blaze, S.sec], [g, g, 3 + g, g ? b : 9, 2, 0, R.keptSec(S)], sec + ' ' + b); }
  const S = at(11); R.doWinter(S); Object.assign(S, {sec:7, fire:10, kindled:true, blaze:12}); assert.deepEqual([R.winterFrom(S), R.winterDue(S), R.doWinter(S)], [12, true, 78], 'a time that set none leaves the good time where it was');
  const H = at(4, S => { S.sec = 9; S.held = true; }); assert.ok(R.heldBack(H)); assert.deepEqual([R.doWinter(H), H.buds], [10, 9], 'held back from Tessaly, at any step');
  const E = at(20, S => { S.sec = 9; S.held = true; S.winters = 3; }); assert.ok(R.atEdge(E)); assert.equal(R.winterGain(E), 0, 'while only the hive is missing the page names no good time'); E.fight.g = R.GROUNDS.length; assert.ok(!R.atEdge(E)); assert.equal(R.winterGain(E), 210);
  const T = R.newGame(0); Object.assign(T, {sec:10, best:R.ORBIT, told:{orbit:1}, log:['orbit']}); assert.ok(R.beginTrial(T, 'roots1')); Object.assign(T, {sec:7, fire:10, kindled:true, buds:9, winters:1}); T.blaze = 11; assert.equal(R.winterGain(T), 0, 'in a stray turning too'); T.blaze = 12; assert.equal(R.winterGain(T), 78);
});
// The Eddy stays open after Tessaly (0.34.0, owner's pick "Open, paid for new steps")
const orbiter = f => winters(S => { S.sec = 10; S.wounds = R.HULL; S.winters = 3; S.buds = 9; S.blaze = 12; S.best = 2e205; S.fight.g = R.GROUNDS.length; S.scan = R.SCAN_ALL; S.autoHusk = true; f && f(S); });
test('from Tessaly on she can go back as often as the player likes, and only steps past the furthest ever taken into the Eddy set core memories', () => {
  assert.deepEqual([[9, 0], [10, 10], [12, 33], [4, 0], [0, 0]].map(([b, g]) => R.winterGain(orbiter(S => S.blaze = b)) === g), [true, true, true, true, true]);
  const S = orbiter(); assert.equal(R.doWinter(S), 33); assert.deepEqual([S.pts, S.buds, S.winters, S.sec, S.coreSec, R.hasCrossed(S), R.crossed(S), R.winterCan(S)], [33, 12, 4, 3, 10, true, false, false]);
  const back = (b, sec = 7) => { Object.assign(S, {sec, fire:10, kindled:true, blaze:b}); return R.doWinter(S); }; assert.deepEqual([back(12), back(5), back(13), back(13), back(1, 10)], [0, 0, 13, 0, 0], 'on the way back too, and nothing is paid twice'); assert.deepEqual([S.pts, S.buds, S.winters, S.sec], [46, 13, 9, 3], 'she goes all the same');
  const N = orbiter(S => S.blaze = 0), was = all(N); assert.equal(R.doWinter(N), 0); assert.deepEqual(all(N), was, 'never without a kindled step');
  const T = orbiter(); T.autoRet = true; R.advance(T, 3600e3); assert.ok(T.winters === 3 && T.sec === 10, 'and never by herself');
});
test('going back from Tessaly keeps the arrival in orbit and the switch for husks, also through a save; before orbit there is no arrival to keep', () => {
  const S = orbiter(); assert.ok(R.arrived(S)); assert.deepEqual(R.tell(S).map(b => b.id).filter(x => /orbit|astern|again/.test(x)), ['orbit', 'astern']); S.high = 48; R.doWinter(S);
  for (const T of [S, R.fromSave(JSON.parse(R.toSave(S)))]) { assert.ok(R.arrived(T) && R.autoHuskOpen(T) && T.autoHusk && !R.hiveLoose(T) && T.fight.g === 0 && T.coreSec === 10); }
  assert.deepEqual(R.tell(S).map(b => b.id).filter(x => /again|astern|orbit/.test(x)), ['again']); assert.ok(!R.tell(S).length); const ys = R.logYears(S), y = id => ys[S.log.indexOf(id)]; assert.deepEqual([y('orbit'), y('astern'), y('again')], [480, 480, 260]);
  const E = orbiter(S => S.fight.g = 2); R.tell(E); R.doWinter(E); assert.ok(!R.arrived(E) && R.autoHuskOpen(E)); assert.ok(!R.tell(E).some(b => b.id === 'again'), 'the waking tells of an arrival, so it waits for one'); E.sec = 10; E.fight.g = 6; assert.ok(R.arrived(E)); assert.deepEqual(R.tell(E).map(b => b.id).filter(x => /again|astern|orbit/.test(x)), ['orbit', 'astern']);
});
test('a game that reached Tessaly before it asked for three times gets back there without them, and is told of each waking in turn', () => {
  const S = orbiter(S => { S.winters = 0; S.buds = 0; }); R.tell(S); assert.ok(S.told.astern); const ids = []; for (let i = 0; i < 4; i++) { R.doWinter(S); ids.push(R.tell(S).map(b => b.id).filter(x => /^winter.|again/.test(x)).join()); Object.assign(S, {sec:9, wounds:R.HULL, fire:10, kindled:true, blaze:1}); S.fight.g = R.GROUNDS.length; S.life.made = 1e186; if (!i) { assert.ok(!R.heldBack(S)); R.pulse(S); assert.equal(S.sec, 10); } } assert.deepEqual(ids, ['winter1', 'winter2', 'winter3', 'winter4,again']);
});
test('at Tessaly the hint waits for orbit, and then for 3 steps past the furthest; nobody in orbit is told of meeting the Eddy', () => {
  const due = (blaze, f) => R.winterDue(orbiter(S => { S.blaze = blaze; f && f(S); })); assert.deepEqual([due(11), due(12), due(12, S => S.fight.g = 5), due(30, S => S.best = 1e200)], [false, true, false, false]);
  const S = orbiter(); R.tell(S); assert.ok(!S.told.winter); R.doWinter(S); Object.assign(S, {sec:7, fire:10, kindled:true, blaze:14}); assert.ok(!R.winterDue(S)); S.blaze = 15; assert.ok(R.winterDue(S), 'and on the way back as before'); assert.ok(R.tell(S).some(b => b.id === 'winter'));
});
test('core memories are placed one place for each section she has reached; the next level costs one more, nothing is paid twice or taken from below zero', () => {
  assert.deepEqual(R.CORE.map(x => x.sec), [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0]); const S = G(S => { S.pts = 9; }), open = S => R.CORE.filter(x => R.coreOpen(S, x.id)).map(x => x.id).join(' '); assert.equal(open(S), 'sap all'); assert.ok(!R.corePlace(S, 'grow') && !R.corePlace(S, 'constructor') && !R.corePlace(S, 'nothing')); assert.equal(S.pts, 9);
  assert.deepEqual([R.corePlace(S, 'sap'), S.pts, R.corePlace(S, 'sap'), S.pts, R.corePlace(S, 'sap'), S.pts, R.coreCost(S, 'sap'), R.corePlace(S, 'sap'), S.pts, S.core.sap], [true, 8, true, 6, true, 3, 4, false, 3, 3]);
  const D = G(S => { S.coreSec = 7; }); assert.equal(open(D), 'sap grow dead study tend fire pulse echo all', 'what she reached before the Eddy stays open'); D.sec = 9; assert.equal(open(D), R.CORE.map(x => x.id).join(' '));
  const T = turn('gardens1', S => { S.coreSec = 9; S.pts = 40; S.core.sap = 2; }); assert.equal(R.coreShare(T), 21); assert.deepEqual([T.pts, R.CORE.map(x => T.core[x.id]).join(' ')], [0, '3 1 3 0 3 3 3 3 0 2 2'], 'the lowest first, the late places behind'); assert.equal(R.coreShare(T), 0); assert.equal(R.coreNext(T), null);
  const M = G(S => { S.pts = 1e6; S.core.sap = R.CORE_MAX; }); assert.ok(!R.corePlace(M, 'sap')); assert.equal(R.coreNext(M).id, 'all');
  // 0.81.0: the Galleries, the Heartwood and Turnover stay CORE_LATE levels behind the others
  assert.deepEqual(R.CORE.filter(x => x.late).map(x => x.id), ['grow', 'study', 'root']); const at = pts => { const L = turn('gardens1', S => { S.coreSec = 9; S.pts = pts; }); R.coreShare(L); assert.equal(R.coreSum(L) + L.pts, pts, 'nothing is lost'); return R.CORE.map(x => L.core[x.id]).join(' '); };
  assert.equal(at(8 * 10), '4 0 4 0 4 4 4 4 0 4 4'); assert.equal(at(8 * 10 + 8 * 5 + 3), '5 1 5 1 5 5 5 5 1 5 5'); assert.equal(at(8 * 55 + 3 * 21), '10 6 10 6 10 10 10 10 6 10 10');
  const O = turn('gardens1', S => { S.coreSec = 9; S.pts = 60; for (const x of R.CORE) S.core[x.id] = 5; }); R.coreShare(O); assert.deepEqual(['grow', 'study', 'root'].map(k => O.core[k]), [5, 5, 5], 'an older core with all places level fills the others first'); const H = G(S => { S.coreSec = 9; S.pts = 1; }); assert.ok(R.corePlace(H, 'root'), 'by hand any place, at any time');
  const F = G(S => { S.coreSec = 9; S.pts = 1e6; for (const x of R.CORE) S.core[x.id] = x.late ? R.CORE_MAX - 2 : R.CORE_MAX; }); assert.equal(R.coreShare(F), 6, 'full places are passed over while late ones still have room'); assert.equal(R.coreNext(F), null);
});
test('Selene grows back with every core memory placed, whatever the place, and is grown once 235 are', () => {
  assert.deepEqual([[{}, 0], [{sap:3}, 6], [{sap:3, all:2}, 9], [{nerve:14}, 105]].map(([c, n]) => R.coreSum(G(S => Object.assign(S.core, c))) === n), [true, true, true, true]); const v = n => R.grownV(G(S => { S.core.sap = n; })); assert.equal(v(0), 0); assert.ok(v(1) > 0 && v(5) > v(4) && v(21) < 1); assert.equal(v(22), 1); assert.equal(v(99), 1); assert.equal(R.grownV(G(S => { S.core.sap = 15; S.told.bud = 1; })), 1, 'who has heard that her tips have met sees them so'); assert.ok(v(15) > .7 && v(15) < .72, 'what the first time through often brings is not all of it yet');
  const told = n => { const S = G(S => { S.core.sap = n; }); return R.tell(S).map(b => b.id).filter(i => i === 'bigger' || i === 'bud').join(); }; assert.deepEqual([2, 3, 21, 22].map(told), ['', 'bigger', 'bigger', 'bigger,bud']); const S = G(S => { S.pts = 40; for (const x of R.CORE) S.coreSec = 9; }); R.coreShare(S); assert.equal(R.coreSum(S) + S.pts, 40, 'none is lost');
});
test('what each place of the core gives: its own thing, by what it says, and nothing else', () => {
  const near = (x, y, w) => assert.ok(Math.abs(x / y - 1) < 1e-6, w + ' ' + x + ' ' + y), mk = f => far(S => { S.life.sr = 200; S.life.n[2] = 1; S.fight.lv = 3; f && f(S); }), a = mk();
  const of = {sap:R.sapMult, grow:S => R.makes(S, 2), dead:R.woundYield, study:R.studyGain, tend:R.tendSpeed, fire:R.fireGain, pulse:R.pulseSpeed, echo:R.echoGain, root:R.rootPts, nerve:R.pulseN}, per = {sap:10, grow:1.15, dead:2, study:1.5, tend:1.15, fire:1.5, pulse:1.15, echo:2, all:1.2};
  for (const x of R.CORE) { const b = mk(S => S.core[x.id] = 3); for (const k in of) { const v = of[k](b), w = of[k](a); if (x.id === 'root' && k === 'root') assert.equal(v - w, 6); else if (x.id === 'nerve' && k === 'nerve') assert.equal(v - w, 3); else if (k === x.id || (x.id === 'all' && !['pulse', 'root', 'nerve'].includes(k))) near(v / w, per[x.id] ** 3, x.id + ' ' + k); else assert.equal(v, w, x.id + ' leaves ' + k); } for (const k of ['atk', 'hp', 'mend']) near(R.thorn(b, k) / R.thorn(a, k), x.id === 'nerve' ? 1.25 ** 3 : 1, 'the Thorns'); }
  const Z = winters(S => { S.core.sap = S.core.all = S.core.grow = 99; S.blaze = R.BLAZE_MAX; S.life.n = S.life.n.map(() => 1e290); }); for (let i = 0; i < 3; i++) R.pulse(Z); assert.ok(R.sapMult(Z) === 1e300 && isFinite(Z.life.sap) && Z.life.n.every(isFinite) && isFinite(R.studyGain(Z)), 'steps and core memories together never pass what a number holds');
  const P = G(S => { S.sec = 1; S.core.root = 2; }); assert.equal(R.graftPts(P), 4, 'there from the first pulse of a life'); assert.equal(R.graftPts(G(S => S.core.root = 2)), 0, 'once there are Roots');
});
test('Whorls, the growth the Eddy brings: 55 root points open them after the first time through, and the core keeps them with the other late growths', () => {
  const x = R.GROWTHS[6]; assert.deepEqual([R.GROWTHS.length, x.id, x.mem, x.base, x.g, x.makes], [7, 'whorl', 'tier4', 1e25, 4.5, 'Crowns']); const at = (winters, n) => { const S = kindled(S => { S.winters = winters; S.life.sr = 90; for (let i = 0; i < n; i++) { S.life.graft[i % 2 ? 'sapwood' : 'deep']++; S.life.order.push('x'); } }); R.graft(S, 'sapwood'); return S.mem.tier4; };
  assert.deepEqual([at(0, 80), at(1, 53), at(1, 54), at(3, 54)], [0, 0, 1, 1]); const S = kindled(S => { S.mem.tier4 = 1; S.life.sap = 2e25; S.life.n[5] = 0; }); assert.ok(R.grow(S, 6)); R.pulse(S); assert.ok(S.life.n[5] > 0); assert.ok(!R.grow(kindled(S => S.life.sap = 1e30), 6));
  for (const n of [0, 3]) { const E = winters(S => S.winters = n); assert.ok(!E.mem.tier4); R.doWinter(E); assert.deepEqual([E.mem.tier1, E.mem.tier2, E.mem.tier3, E.mem.tier4], [1, 1, 1, 1]); }
});
test('the Eddy starts everything over but for the memory core: a new game with core memories, the log, the counts and the choices', () => {
  const mk = n => winters(S => { for (const [l, k] of [[R.MEMORY, 'mem'], [R.BARK, 'bark'], [R.STUDIES, 'study']]) for (const x of l) S[k][x.id] = 1; S.put.flow = 50; S.echoes = 5e9; S.echoesAll = 6e9; S.sapAll = 1e112; S.dead = 7e9; S.deadAll = 8e9; S.burn = 1234; S.wounds = 900; S.wp = 5; S.sp = 3; S.returns = 12; S.rise = 9; S.best = 1e111; S.tp = 77; S.free = 2; S.crew.desk = 14; S.crew.hush = S.late = 2; S.posted = '4'.repeat(14) + '22'; S.postPlan = '1'; S.winters = n; S.sec = 9; S.at = 5e9; S.ms = 4e8; S.done = true;
    S.autoMem = S.autoBark = S.autoGraft = S.share = S.autoRet = S.move = true; S.desk = 'form'; S.bank = 1e6; S.pace = 2; S.buy = false; S.due = 7; S.run = 9; S.plan = ['deep']; S.log = ['wake', 'dark']; S.told = {wake:1, dark:1}; Object.assign(S.fight, {g:2, st:3, husk:9, lv:4, s:400000}); S.fight.up.hook = 5; S.life.sr = 30; S.life.sap = S.life.made = 1e50; S.life.pts = 8; S.life.n = [5, 5, 5, 5, 5, 5, 5]; S.life.b = [5, 5, 5, 5, 5, 5, 5]; S.core.sap = 3; S.core.root = 1; S.pts = 2; S.life.graft.beat = 1; S.life.order = ['beat']; S.hist = [{n:12, e:1, r:1, ms:1, sap:1}]; S.acc = 40; });
  for (const n of [0, 1, 2, 3, 7]) {
    const S = mk(n), was = all(S), steps = R.yearSteps(S); assert.equal(R.doWinter(S), 45); const now = all(S), want = all(R.newGame(0));
    for (const k of ['at', 'ms', 'sapAll', 'deadAll', 'echoesAll', 'best', 'done', 'log', 'bank', 'pace', 'buy', 'due', 'run', 'auto', 'autoGraft', 'autoMem', 'autoBark', 'autoRet', 'share', 'move', 'desk', 'core', 'won', 'fast', 'au']) want[k] = was[k]; want.trip = R.newTrip(4e8, n + 1);
    Object.assign(want, {plan:['beat', 'deep'], postPlan:'4'.repeat(14) + '22', buds:9, pts:47, coreSec:9, winters:n + 1, high:steps, codes:R.CODES_P, wounds:n >= 2 ? R.HULL : 0, sec:Math.min(n, 3)}); for (const k of ['tier1', 'tier2', 'tier3', 'tier4']) want.mem[k] = 1; if (n >= 2) want.bark = was.bark; if (n >= 3) want.study = was.study;
    assert.deepEqual(now, want, String(n)); assert.deepEqual(S.told, {wake:1, dark:1}); assert.deepEqual([R.year(S), R.retOpen(S), R.needRings(S), R.watchOpen(S), R.studyOpen(S)], [[240, 245, 255, 260][Math.min(n, 3)], false, 60, false, n >= 3]);
  }
  for (const [id, left] of [['flow', 'flow'], ['steady', ''], ['nurse', ''], ['recall', ''], ['', '']]) { const S = winters(S => S.desk = id); R.doWinter(S); assert.equal(S.desk, left, 'points never wait for a study that is hours away: ' + id); }
  const E = winters(S => S.early = true); R.doWinter(E); assert.ok(!E.early && !R.k7Twice(E));
});
test('with the codes kept, the lit tree kindles on the same pulse', () => { const S = kindled(S => { S.kindled = false; S.winters = 1; S.fire = 9; S.burn = R.fireReq(S); S.codes = R.CODES_P; }); R.pulse(S); assert.deepEqual([S.fire, S.kindled], [10, true]); });
test('a return keeps the core memories; a life after the Eddy plays on, and time away gives what time played gives', () => {
  const T = winters(S => { S.buds = 4; S.winters = 1; S.life.sr = 90; }); assert.ok(R.doReturn(T)); assert.deepEqual([T.buds, T.winters, T.blaze], [4, 1, 9]);
  const mk = () => { const S = winters(S => { S.autoMem = S.autoBark = S.autoGraft = S.move = S.share = true; S.wounds = 900; S.crew.beds = 60; S.posted = '1'.repeat(60); S.life.sr = 60; S.life.order = Array.from({length:60}, (_, i) => ['beat', 'deep', 'sapwood'][i % 3]); S.desk = 'flow'; }); R.doWinter(S); return S; }, a = mk(), b = mk(), H = 4 * 3600e3; R.advance(a, H); for (let i = 0, t = 0; t < H; i++) { const d = Math.min(H - t, 37 + i * 7919 % 4000); R.advance(b, d); t += d; } assert.deepEqual(all(a), all(b)); assert.ok(a.life.made > 1e20 && a.study.flow > 0 && a.bark.resin > 0 && a.life.order.length > 20, a.life.made);
});
test('the hint for the Eddy: from kindled step 9 on, then 3 past the furthest she has gone, however often that was; it changes no rule', () => {
  const due = (blaze, buds, n) => R.winterDue(winters(S => { S.blaze = blaze; S.buds = buds; S.winters = n; })); assert.deepEqual([due(8, 0, 0), due(9, 0, 0), due(8, 4, 5), due(9, 4, 5), due(9, 7, 1), due(10, 7, 1), due(20, 18, 3), due(21, 18, 3)], [false, true, false, true, false, true, false, true]);
  const S = winters(S => S.blaze = 12); R.doWinter(S); assert.equal(R.winterFrom(S), 15); Object.assign(S, {kindled:true, sec:7, blaze:2}); R.doWinter(S); assert.equal(R.winterFrom(S), 15, 'a small step does not bring it closer or push it away'); assert.ok(!R.winterDue(winters(S => { S.sec = 6; S.blaze = 50; })));
  assert.equal(R.doWinter(winters(S => S.blaze = 1)), 1, 'one step is enough to go through');
});
test('every entry of the save is marked as staying or starting over at the Eddy, and does so', () => {
  const N = R.newGame(0), k = Object.keys(N).filter(k => k !== 'told').sort(), stays = R.SHIELDED.filter(k => k !== 'told'); assert.deepEqual([...stays, ...R.CLEARED].sort(), k, 'a new entry belongs into SHIELDED or CLEARED in js/rules.js, and into one of them only'); assert.ok(R.SHIELDED.includes('told'));
  const S = winters(), mark = {}; for (const x of R.CLEARED) if (typeof N[x] === 'boolean') { if (x !== 'kindled') S[x] = !N[x]; } S.held = true; S.fixed = ['x']; R.doWinter(S); for (const x of R.CLEARED) if (!['codes', 'wounds', 'mem', 'life', 'trip'].includes(x)) assert.deepEqual(S[x], N[x], x); assert.deepEqual(S.fixed, ['x']);
});
test('Tessaly waits until she has been through the Eddy three times: the sections before it do not, her fire goes on, and the hint shows while she is held', () => {
  const at = (n, sap, f) => { const S = kindled(S => { S.winters = n; S.blaze = 2; S.fight.g = R.GROUNDS.length; S.life.made = sap; f && f(S); }); R.pulse(S); return S; }; assert.equal(R.TIMES, 3, 'the page and the help say three');
  assert.deepEqual([0, 1, 2, 3, 4].map(n => at(n, 1e186).sec), [9, 9, 9, 10, 10]); assert.deepEqual([0, 1, 2, 3].map(n => R.heldBack(at(n, 1e186))), [true, true, true, false]); assert.ok(!R.heldBack(at(1, 1e184)) && !R.heldBack(winters(S => S.life.made = 1e186)), 'held only at the Boughs, with sap enough');
  assert.ok(R.heldBack(winters(S => { S.sec = 9; S.life.made = 1e185; })), 'exactly enough counts'); assert.deepEqual([9.9e184, 1e185].map(sap => { const S = winters(S => { S.life.made = sap; S.life.sr = 200; S.crew.beds = 20; }); assert.ok(R.doReturn(S)); S.sec = 9; return R.heldBack(S); }), [false, true], 'also in a life before this one');
  const H = at(2, 1e186, S => S.buds = 20); assert.ok(R.winterDue(H) && R.winterFrom(H) === 23); assert.ok(!R.winterDue(at(2, 1e184, S => S.buds = 20)), 'without the sap the hint waits for the fire'); H.blaze = 0; assert.ok(!R.winterDue(H), 'never without a kindled step'); H.blaze = 2; const b = H.burn; R.pulse(H); assert.ok(H.burn > b || H.blaze > 2, 'the fire goes on');
  assert.equal(R.doWinter(H), H.pts); assert.equal(H.winters, 3); Object.assign(H, {sec:9, fire:10, kindled:true}); H.fight.g = R.GROUNDS.length; H.life.made = 1e185; R.pulse(H); assert.equal(H.sec, 10, 'after the third time the way is open');
  assert.ok(!R.heldBack(winters(S => { S.sec = 9; S.winters = 3; S.life.made = 1e186; })), 'never after the third time'); { const S = at(2, 1e186, S => { S.buds = 20; S.life.sr = 200; S.crew.beds = 20; }); assert.ok(R.doReturn(S)); assert.ok(S.life.made < 1e185 && R.heldBack(S) && R.winterDue(S), 'a return leaves the hint'); for (let i = 0; i < 25; i++) { S.life.sr = 200; S.rise = 0; assert.ok(R.doReturn(S)); } assert.ok(S.hist.length === 20 && S.hist.every(h => h.sap < 1e185) && R.heldBack(S), 'also after more lives than the list holds'); S.blaze = 2; R.doWinter(S); S.winters = 2; S.sec = 9; assert.ok(!R.heldBack(S), 'the Eddy starts it over'); }
  { const S = at(2, 1e206, S => S.fight.g = R.GROUNDS.length); assert.ok(R.hiveLoose(S) && S.best >= R.ORBIT && !R.arrived(S), 'no orbit before Tessaly, however much sap'); S.winters = 3; S.scan = R.SCAN_ALL; R.pulse(S); assert.ok(R.crossed(S) && R.arrived(S)); }
  const T = at(3, 1e186); T.winters = 0; T.life.made = 0; R.pulse(T); assert.equal(R.fromSave(all(T)).sec, 10, 'who is at Tessaly stays there');
});
test('a return keeps the codes, the kindling and every step after it', () => { const S = kindled(S => { S.life.sr = 90; S.blaze = 7; S.burn = 1234; }); assert.ok(R.doReturn(S)); assert.deepEqual([S.fire, S.kindled, S.codes, S.blaze, S.burn], [10, true, 8e10, 7, 1234]); const L = lit(S => { S.life.sr = 90; S.codes = 5e9; }); assert.ok(R.doReturn(L)); assert.equal(L.codes, 5e9); });
test('through the kindling and on, time away gives exactly what time played gives', () => {
  const mk = () => lit(S => { S.returns = 5; S.share = S.move = S.autoBark = S.autoMem = S.autoGraft = true; S.life.sr = 60; S.life.n[0] = 50; S.codes = 7.99e10; S.crew.beds = 60; S.bark.ledger = 15; S.mem.study = 12; S.mem.warm = S.bark.kiln = 12; S.echoes = 1e15; S.dead = 1e15; }), a = mk(), b = mk(), T = 2 * 3600e3; R.advance(a, T); for (let i = 0, t = 0; t < T; i++) { const d = Math.min(T - t, 37 + i * 7919 % 4000); R.advance(b, d); t += d; } assert.deepEqual(all(a), all(b)); assert.ok(a.kindled && a.blaze >= 2, a.blaze);
});
test('the five upgrades of the Crown make the fire grow by what they say, and nothing else does', () => {
  const v = f => R.fireGain(C(f)), said = (l, id, n) => +l.find(x => x.id === id).eff(n).match(/\u00d7([\d.]+)/)[1], near = (a, b) => assert.ok(Math.abs(a / b - 1) < 0.005, a + ' ' + b); assert.equal(v(), 1);
  near(v(S => S.life.graft.coal = 4), Math.pow(3, 4 / 20)); near(v(S => S.bark.kiln = 5), said(R.BARK, 'kiln', 5)); near(v(S => S.study.hearth = 5), said(R.STUDIES, 'hearth', 5)); near(v(S => S.mem.warm = 5), said(R.MEMORY, 'warm', 5)); near(Math.pow(4, 5 / 12), said(R.BARK, 'kiln', 5)); near(Math.pow(9, 5 / 12), said(R.MEMORY, 'warm', 5));
  for (const p of [...R.POSTS.map(x => x.id), 'free']) near(v(S => { if (p === 'free') S.free = 6; else S.crew[p] = 6; }), Math.pow(1.05, 6));   // wherever they are
  assert.equal(v(S => { S.life.sr = 90; S.returns = 9; S.bark.resin = 9; S.study.flow = 9; S.mem.sap = 9; }), 1);
  assert.deepEqual([R.barkCost(C(), 'kiln'), R.barkCost(C(S => S.bark.kiln = 1), 'kiln'), R.studyCost(C(), 'hearth'), R.memCost(C(), 'warm'), R.memCost(C(S => S.mem.warm = 1), 'warm')], [1e8, 3e8, 200000, 1e10, 3e10]);
});
test('a return leaves the fire burning', () => { const S = C(S => { ten(S); S.sec = 5; S.life.sr = 90; S.fire = 3; S.burn = 1234; }); assert.ok(R.doReturn(S)); assert.deepEqual([S.fire, S.burn], [3, 1234]); });
test('the fire: time away gives exactly what time played gives, over several steps', () => {
  const mk = () => C(S => { ten(S); S.sec = 5; S.returns = 5; S.share = S.move = S.autoBark = S.autoGraft = true; S.plan = Array.from({length:60}, (_, i) => ['coal', 'beat', 'deep'][i % 3]); S.postPlan = '1111111111111111112'; S.life.sr = 60; S.life.n[0] = 50; S.study.hearth = 5; S.bark.kiln = 9; S.burn = 3e5; for (const i in S.mem) S.mem[i] = 6; S.mem.keep = S.mem.lasting = 0; for (const id of FIVE) S.mem[id] = 0; }), a = mk(), b = mk(), T = 2700e3; R.advance(a, T); for (let i = 0, t = 0; t < T; i++) { const d = Math.min(T - t, 37 + i * 7919 % 4000); R.advance(b, d); t += d; } assert.deepEqual(all(a), all(b)); assert.ok(a.fire >= 3 && a.fire < 10, a.fire);
});
test('110 pulses in one life open the Galleries too, so whoever plants one Rootlet and leaves waits 4.5 minutes; no later section opens that way', () => {
  const S = G(); assert.ok(R.grow(S, 0)); R.advance(S, 109 * R.PULSE_MS); assert.deepEqual([S.sec, S.life.pulses], [0, 109]); R.advance(S, R.PULSE_MS); assert.equal(S.sec, 1); assert.ok(S.life.made < 5000);
  S.life.pulses = 1e6; S.life.made = 0; S.life.sap = 0; S.life.n = [0, 0, 0, 0, 0, 0]; R.pulse(S); assert.equal(S.sec, 1);
});
test('once the tree is lit, Roots that place themselves leave the Ember root out and take its points back; by hand it still takes them', () => {
  const S = C(S => { S.life.sr = 5; S.life.pr = 35; S.life.pulses = R.PULSE_SUM[35]; S.autoGraft = true; S.fire = 9; S.plan = Array.from({length:60}, (_, i) => i % 2 ? 'deep' : 'coal'); }); R.pulse(S); assert.ok(S.life.graft.coal >= 5); const n = S.life.order.length;
  S.fire = 10; S.life.sap = 0; R.pulse(S); assert.equal(S.life.graft.coal, 0); assert.ok(S.life.order.length < n + 9 && !S.life.order.includes('coal')); for (let i = 0; i < 99; i++) R.pulse(S); assert.ok(R.graftPts(S) === 0 && !S.life.graft.coal, 'the freed points go to the others');
  S.autoGraft = false; S.life.sr = 60; assert.ok(R.graft(S, 'coal')); assert.equal(S.life.graft.coal, 1);
});
test('the voyage\u2019s year: 240 at the start, 5 more for each step forward, 325 on the lit tree, never past 480, and no entry in the save', () => {
  const S = G(); assert.deepEqual([R.YEAR_0, R.YEAR_STEP, R.VOYAGE], [240, 5, 480]); assert.equal(R.year(S), 240); assert.equal(R.yearSteps(S), 0);
  S.sec = 1; assert.equal(R.year(S), 245); S.sec = 2; S.wounds = R.HULL - 1; assert.equal(R.year(S), 250); S.wounds = R.HULL; assert.equal(R.year(S), 255); S.wounds = 5000; assert.equal(R.year(S), 255);
  S.sec = 4; S.crew.beds = 9; assert.equal(R.year(S), 265); S.crew.beds = 10; assert.equal(R.year(S), 270); S.free = 50; assert.equal(R.year(S), 270);
  S.sec = 5; S.fire = 1; assert.equal(R.year(S), 280); S.fire = R.FIRE_MAX; assert.equal(R.yearSteps(S), 17); assert.equal(R.year(S), 325); S.kindled = true; assert.equal(R.year(S), 330); S.blaze = 40; assert.equal(R.year(S), 330); assert.deepEqual([6, 7, 8, 9, 10].map(n => { S.sec = n; return R.year(S); }), [360, 390, 420, 450, 480]); assert.equal(R.SECTIONS.length, 11); S.sec = 5; S.kindled = false; S.blaze = 0;
  S.returns = 99; S.life.sr = 500; S.ms = 1e12; assert.equal(R.year(S), 325);   // returns, rings and time move nothing
  const E = far(S => { S.wounds = R.HULL; }); assert.equal(R.yearSteps(E), 48); E.sec = 11; assert.equal(R.year(E), 480);   // Tessaly is the voyage's last year, and nothing goes past it
  assert.ok(!/year/i.test(R.toSave(G())));
});
test('the Ship log\u2019s years: each moment at its step, never backwards, never past this year', () => {
  const r = require('../tools/bot.js'), S = r.play('open', {goal:5}).state; R.tell(S); S.fire = 1; R.tell(S); S.fire = 5; R.tell(S); S.fire = 10; R.tell(S); S.life.made = 1e100; S.kindled = true; R.tell(S); S.blaze = 1; R.tell(S); assert.equal(R.year(S), 330); voyage(S, R.tell); const ys = R.logYears(S); assert.equal(R.year(S), 480);
  assert.equal(ys.length, S.log.length); assert.equal(ys[0], 240); assert.equal(ys[ys.length - 1], 480); assert.ok(ys.every((y, i) => !i || y >= ys[i - 1] || ({winter1:240, winter2:245, winter3:255, winter4:260}[S.log[i]] === y)), 'only waking from the Eddy goes back');
  const yr = id => ys[S.log.indexOf(id)]; assert.deepEqual(['galleries', 'bark', 'hull', 'door', 'gardens', 'ready', 'ember', 'fire1', 'fire5', 'lit', 'kindle', 'blaze1', 'current', 'draught', 'dark', 'winter', 'far', 'winter1', 'winter2', 'winter3', 'glaze', 'turn', 'steady', 'stair', 'watch', 'downhill', 'rake', 'clear', 'hive', 'loose', 'tessaly', 'chart', 'anomaly', 'orbit', 'astern', 'homes'].map(yr), [245, 250, 255, 260, 265, 270, 275, 280, 300, 325, 330, 330, 360, 360, 390, 390, 390, 240, 245, 255, 390, 420, 420, 450, 450, 450, 450, 450, 450, 450, 480, 480, 480, 480, 480, 480]);
  for (const b of R.STORY) assert.ok((b.at || 0) >= 0 && (b.at || 0) <= 48, b.id);
  const T = G(S => { S.sec = 5; S.wounds = R.HULL; S.crew.beds = 10; S.log = ['wake', 'ember', 'pods', 'nothing', 'lit']; });   // a return told after the Crown keeps the Crown's year; an entry no build knows takes the one before; the lit tree can't lie past now
  assert.equal(R.year(T), 275); assert.deepEqual(R.logYears(T), [240, 275, 275, 275, 275]);
  assert.deepEqual(R.logYears(G(S => { S.log = ['lit', 'wake']; })), [240, 240]);
  // the Eddy: entries from before keep their years though she is back in 240, also past a fourth time, which no moment tells of before Tessaly
  { const E = far(S => { S.sec = 9; S.blaze = 5; S.wounds = 900; S.crew.beds = 10; S.log = ['wake', 'kindle', 'dark', 'stair']; }), ys0 = R.logYears(E); assert.deepEqual(ys0, [240, 330, 390, 450]); for (let k = 0; k < 4; k++) { assert.ok(R.doWinter(E)); assert.equal(R.year(E), [240, 245, 255, 260][k]); assert.deepEqual(R.logYears(E), ys0); assert.deepEqual(R.logYears(R.fromSave(all(E))), ys0); Object.assign(E, {sec:7, fire:10, kindled:true, blaze:R.winterFrom(E)}); } assert.equal(E.high, 42); }
  { const H = G(S => { S.wounds = R.HULL; }); assert.equal(R.year(H), 240, 'a hull that came through closed moves no year before the Bark is reached'); }
  // told as play goes, every entry keeps the year it was told in (cold review of 0.15.0: Burls come before the Bark)
  const adv = R.advance, seen = {}; R.advance = (S, ms) => { for (const n = S.fire < 10 ? 1 : 60, i = {n}; i.n > 0; i.n--) { adv(S, ms / n); for (const b of R.tell(S)) seen[b.id] = R.year(S); } };   // pulse by pulse from the lit tree on: the Long Current can open on the pulse after the kindling
  let P; try { P = r.play('open', {fire:11}).state; } finally { R.advance = adv; } voyage(P, S => { for (const b of R.tell(S)) seen[b.id] = R.year(S); }); assert.equal(P.log.length, R.STORY.filter(b => !b.rest && !/^(again|dry|pile|unasked|looking|room|won_\w+|in_\w+|gift\d+|named|lain|cause|called|ninth|plumb|seeds|landed|tree|wild|attuned|learns|year2|stands2|ashore|nursery|alike1|year4|alike2|year5|alike3|whole|dusk|back0)$/.test(b.id)).length); R.logYears(P).forEach((y, i, ys) => /^(whorl|bigger|bud|r10|r15)$/.test(P.log[i]) ? assert.ok(y === ys[i - 1] && y <= seen[P.log[i]], P.log[i]) : assert.equal(y, seen[P.log[i]], P.log[i]));   // those three come in whichever year the core and the roots allow, and take the year of the entry before. So do r10 and r15 when the Crown itself brings them: they stand before its entry (since 0.78.0 the bot gets there with fewer returns)
  // a game from before 0.8.0 that returned early: its return moments take the year before them and drag nothing along
  const O = R.fromSave(JSON.parse(require('fs').readFileSync(require('path').join(__dirname, 'fixtures/v2-gardens.json'), 'utf8'))), oy = R.logYears(O), at = id => oy[O.log.indexOf(id)];
  assert.ok(O.log.includes('ret1') && O.log.indexOf('ret1') < O.log.indexOf('gardens')); assert.deepEqual(['wake', 'galleries', 'bark', 'hull', 'door', 'gardens'].map(at), [240, 245, 250, 255, 260, 265]); assert.equal(at('ret1'), oy[O.log.indexOf('ret1') - 1]);
});
test('the year of each story is kept as it is told (0.88.0): steps, wakings, several in one look', () => {
  const st = (S, ...ids) => ids.map(i => S.years[i]), next = (S, f) => { f(S); return R.tell(S).map(b => b.id); };
  // one look after another: each entry has the step it stands at, and nothing told later moves it
  const S = G(); R.tell(S); assert.equal(S.years.wake, 0); next(S, S => { S.sec = 1; S.mem.tier1 = 1; }); next(S, S => { S.sec = 2; }); next(S, S => { S.mem.tier2 = 1; }); assert.deepEqual(st(S, 'galleries', 'boughs', 'bark', 'burls'), [1, 1, 2, 2]);
  next(S, S => { S.sec = 4; S.wounds = R.HULL; S.done = true; S.crew.beds = 3; }); next(S, S => { S.returns = 3; }); assert.deepEqual(st(S, 'hull', 'door', 'gardens', 'tended', 'pods', 'short'), [3, 4, 5, 5, 5, 5]); assert.deepEqual(R.logYears(S), S.log.map(i => 240 + 5 * S.years[i]));
  // a moment without a step of its own: this year when nothing with a later step comes with it, else the year of the entry before
  const T = G(); R.tell(T); T.told.r10 = 1; next(T, S => { S.returns = 2; S.sec = 2; }); assert.deepEqual(st(T, 'ring', 'galleries', 'ret1', 'pods'), [0, 1, 2, 2]);
  { const Q = G(S => { S.sec = 1; for (const b of R.STORY) if (!/^(ring|graft)$/.test(b.id)) S.told[b.id] = 1; S.log = ['galleries']; S.years = {galleries:1}; }); next(Q, S => { S.sec = 2; S.returns = 1; }); assert.deepEqual(st(Q, 'ring', 'graft'), [2, 2], 'one that follows with a step already reached holds nothing back'); }
  { const Q = far(S => { S.wounds = R.HULL; S.sec = 11; for (const b of R.STORY) S.told[b.id] = 1; delete S.told.gift8; S.log = []; }), g = R.STORY.find(b => b.id === 'gift8'), w = g.when; g.when = () => true; try { R.tell(Q); } finally { g.when = w; } assert.equal(Q.years.gift8, 48, 'never past the last year'); }
  // a waking stands in 240, what came before it in the same look in the life before, what follows goes on from there
  const E = far(S => { S.sec = 9; S.blaze = 5; S.wounds = R.HULL; S.crew.beds = 10; for (const b of R.STORY) if (!/^(dark|storey|winter1|named|bigger)$/.test(b.id)) S.told[b.id] = 1; delete S.told.gift45; S.log = ['current']; }); assert.ok(R.doWinter(E)); assert.equal(E.high, 42); E.sec = 4; E.crew.beds = 1; E.wounds = R.HULL; E.told.dark = 0; const was = R.STORY.find(b => b.id === 'dark').when; R.STORY.find(b => b.id === 'dark').when = () => true;
  try { assert.deepEqual(R.tell(E).map(b => b.id).filter(i => i !== 'bigger').sort(), ['dark', 'named', 'winter1']); } finally { R.STORY.find(b => b.id === 'dark').when = was; } assert.deepEqual(st(E, 'dark', 'winter1', 'named'), [30, 0, 5]);
  assert.ok(R.doWinter(Object.assign(E, {sec:7, fire:10, kindled:true, blaze:9}))); assert.deepEqual(st(E, 'dark', 'winter1', 'named'), [30, 0, 5], 'the Eddy leaves them alone');
  // back once after orbit, in orbit again, then turnings won: the core's gifts and the stories of the turnings stand in 480 (they stood in 240)
  const O = R.fromSave(JSON.parse(require('fs').readFileSync(require('path').join(__dirname, 'fixtures/v3-big.json'), 'utf8'))); Object.assign(O, {won:R.GROUNDS.length, winters:5, buds:30, tries:{}, lone:[]}); O.wounds = R.HULL; O.crew.beds = Math.max(10, O.crew.beds); R.tell(O); const old = R.logYears(O), n = O.log.length, o = {sec:O.sec, fire:O.fire, kindled:O.kindled, blaze:O.blaze || 9, wounds:R.HULL, crew:O.crew}; O.blaze = o.blaze; assert.equal(R.year(O), 480);
  assert.ok(R.doWinter(O)); R.tell(O); assert.equal(R.logYears(O)[O.log.indexOf('again')], 270, 'also with K-7s that stayed (0.108.0)'); assert.equal(R.year(O), 270); Object.assign(O, o); O.fight.g = R.GROUNDS.length; R.tell(O); for (const x of R.TRIALS) { O.tries[x.id] = {n:1, set:1, ms:1, eddy:6, pay:1, last:1, news:false}; R.tell(O); }
  assert.equal(R.logYears(O)[O.log.indexOf('gift14')], 270); for (const i of ['gift45', 'gift8', 'gift60', 'won_bark1', 'won_bark2', 'won_all3']) assert.equal(R.logYears(O)[O.log.indexOf(i)], 480, i); assert.deepEqual(R.logYears(O).slice(0, n), old, 'entries from before keep theirs');
  // once the core keeps the fire, waking leads nowhere back
  { const F = G(S => { Object.assign(S, o); S.high = 48; for (const b of R.STORY) S.told[b.id] = 1; delete S.told.again; S.log = ['gift45']; }), a = R.STORY.find(b => b.id === 'again'), w = a.when; a.when = () => true; try { R.tell(F); } finally { a.when = w; } assert.equal(F.years.again, 48); }
});
// Clean final numbers (owner, 2026-12-23): what a full upgrade gives is a whole number, in the rules and on the page.
const ENDS = {sap:4e20, pulse:2, ring:4, gain:2000, store:3e7, study:2000, warm:9, sapwood:120, deep:5, beat:2, echo:2, mend:7, listen:10, tend:2, coal:3, resin:1e7, knife:1000, hands:10, sinew:2, marrow:20, ledger:5, cradle:3, kiln:4, flow:1e12, form:30, recall:200, tempo:2, grain:500, nurse:3, hearth:7, keep:3, draught:3, ash:3, steady:3, mdead:3, mgrow:3, mtend:3, mfire:3, msap:3};
test('every upgrade with a last level ends on a clean number, says so, and climbs all the way', () => {
  const lists = [R.MEMORY, R.GRAFTS, R.BARK, R.STUDIES, R.HUSKS], all = lists.flat().filter(x => !x.open && !x.last && !R.HUSKS.includes(x)); assert.equal(new Set(lists.flat().map(x => x.id)).size, lists.flat().length); assert.deepEqual(all.map(x => x.id).sort(), Object.keys(ENDS).sort());
  for (const x of all) {
    assert.equal(R.lvl(x.id, x.max), ENDS[x.id], x.id); assert.equal(R.lvl(x.id, 0), {ring:8, store:10, hands:30}[x.id] ?? 1, x.id);
    const up = ENDS[x.id] > R.lvl(x.id, 0); for (let l = 0; l < x.max; l++) assert.ok(up ? R.lvl(x.id, l + 1) > R.lvl(x.id, l) : R.lvl(x.id, l + 1) < R.lvl(x.id, l), x.id + ' ' + l);
    if (x.eff) assert.ok(x.eff(x.max).replace(/\u00a0/g, ' ').includes(ENDS[x.id] < 1000 ? ENDS[x.id] + (x.id === 'hands' ? ' pulses' : '') : {sap:'400 Qi', store:'30 M', study:'2 K', gain:'2 K', knife:'1 K', resin:'10 M', flow:'1 T'}[x.id]), x.eff(x.max)); if (x.eff) assert.ok(!/\d\.\d/.test(x.eff(x.max)), x.eff(x.max)); else assert.equal(R.fx(R.lvl(x.id, x.max)), String(ENDS[x.id]));
  }
});
// The last levels of before 0.26.0: every level bought then is worth what it was, and the new ones climb on from there
const MIDS = {ring:[12, 5], gain:[20, 500], study:[20, 1000], resin:[40, 7e5], knife:[20, 200], marrow:[15, 6], ledger:[15, 2], cradle:[15, 2], flow:[10, 1e10], form:[10, 15], recall:[10, 60], grain:[10, 110], nurse:[10, 2]};
test('levels bought before 0.26.0 are worth what they were, and the new ones climb on in equal steps', () => {
  const all = [R.MEMORY, R.BARK, R.STUDIES].flat(); assert.deepEqual(all.filter(x => x.mid).map(x => x.id).sort(), Object.keys(MIDS).sort());
  for (const id in MIDS) { const [m, end] = MIDS[id], x = all.find(x => x.id === id), from = id === 'ring' ? 8 : 1, step = l => Math.abs(Math.log(R.lvl(id, l + 1) / R.lvl(id, l))); for (let l = 0; l <= m; l++) assert.ok(Math.abs(R.lvl(id, l) / (from * Math.pow(end / from, l / m)) - 1) < 1e-12, id + ' ' + l); assert.ok(R.lvl(id, m) / end - 1 < 1e-12 && x.max > m); for (let l = m; l < x.max; l++) assert.ok(Math.abs(step(l) / step(m) - 1) < 1e-9 && step(l) > 0.01, id + ' ' + l); }
});
test('the prices of the pick: what the first level costs and how much dearer each one gets', () => {
  const p = l => l.filter(x => !x.open && x.base).map(x => `${x.id} ${x.base} ${x.g} ${x.max}`);
  assert.deepEqual(p(R.MEMORY), ['sap 3 2.1 60', 'pulse 4 2.6 20', 'ring 8 2.8 18', 'gain 10 2.6 30', 'store 6 4 6', 'study 300 2.6 30', 'warm 10000000000 3 12', 'keep 10000000000 5 12', 'mdead 10000000000 3.5 12', 'mgrow 100000000000 3.5 12', 'mtend 1000000000000 3.5 12', 'mfire 10000000000000 3.5 12', 'msap 100000000000000 3.5 12', 'lasting 100000000000000000 10 280']);
  assert.deepEqual(p(R.BARK.filter(x => !x.last)), ['resin 6 1.75 60', 'knife 8 1.9 30', 'hands 15 2.6 8', 'sinew 10 2.1 15', 'marrow 20000 2.8 25', 'ledger 60 2.4 25', 'cradle 1000 2.6 20', 'kiln 100000000 3 12', 'ash 20000000000000 3 12']);
  assert.deepEqual(R.STUDIES.map(x => x.max), [15, 15, 15, 10, 15, 15, 10, 10, 280]);
});
test('a full upgrade does in the game exactly what its last number says', () => {
  const base = f => G(S => { ten(S); S.sec = 5; S.life.sr = 60; S.life.n[1] = 1; f && f(S); });
  const of = {sap:R.sapMult, resin:R.sapMult, sapwood:R.sapMult, flow:R.sapMult, pulse:R.pulseSpeed, beat:R.pulseSpeed, sinew:R.pulseSpeed, tempo:R.pulseSpeed, gain:R.echoGain, echo:R.echoGain, marrow:R.echoGain, recall:R.echoGain, study:R.studyGain, listen:R.studyGain, ledger:R.studyGain, knife:R.woundYield, mend:R.woundYield, grain:R.woundYield, tend:R.tendSpeed, cradle:R.tendSpeed, nurse:R.tendSpeed, warm:R.fireGain, coal:R.fireGain, kiln:R.fireGain, hearth:R.fireGain, keep:R.fireGain, draught:R.woundYield, ash:R.studyGain, steady:R.sapMult, mdead:R.woundYield, mgrow:S => R.makes(S, 1), mtend:R.tendSpeed, mfire:R.fireGain, msap:R.sapMult, deep:S => R.makes(S, 1), form:S => R.makes(S, 1)};
  for (const id in of) { const v = of[id](base(S => { for (const [l, o] of [[R.MEMORY, S.mem], [R.BARK, S.bark], [R.STUDIES, S.study], [R.GRAFTS, S.life.graft], [R.HUSKS, S.fight.up]]) if (l.some(x => x.id === id)) o[id] = l.find(x => x.id === id).max; })) / of[id](base()); assert.ok(Math.abs(v / ENDS[id] - 1) < 1e-3, id + ' ' + v); }
  assert.deepEqual(Object.keys(ENDS).filter(id => !of[id]).sort(), ['hands', 'ring', 'store']);   // these three have their own tests
});
const {play} = require('../tools/bot.js');   // stored time, 0.20.0
const same = (a, b) => assert.deepEqual(JSON.parse(R.toSave(a)), JSON.parse(R.toSave(b))), twin = S => R.fromSave(JSON.parse(R.toSave(S))), HOUR = 3600e3;
test('stored time: at most 48 hours, the rest is handed back, and nothing below zero goes in', () => {
  const S = R.newGame(0); assert.equal(R.BANK_MAX, 48 * HOUR); assert.equal(R.AWAY_MAX, 48 * HOUR); assert.deepEqual([S.bank, S.pace, S.buy], [0, 1, true]); assert.equal(R.storeTime(S, 30 * HOUR), 0); assert.equal(R.storeTime(S, 26 * HOUR + .4), 8 * HOUR); assert.equal(S.bank, 48 * HOUR); assert.equal(R.storeTime(S, -5), 0); assert.equal(S.bank, 48 * HOUR);
});
test('speeds: 1, 2, 5 and 10 from the start; none faster than 1 without stored time, and 1 can always be chosen', () => {
  const S = R.newGame(0); assert.deepEqual(R.PACES, [1, 2, 5, 10, 20, 50]); assert.ok(!R.setPace(S, 5) && S.pace === 1 && R.setPace(S, 1)); S.bank = 1; for (const p of [2, 5, 10, 1]) { assert.ok(R.setPace(S, p)); assert.equal(S.pace, p); } for (const p of [3, NaN, '5', 20, 50, null, false]) assert.ok(!R.setPace(S, p) && S.pace === 1);
});
test('playing faster gives exactly what the same time played gives, and takes only the extra part from the store', () => {
  for (const p of R.PACES) for (const h of [0, 1.4, 7.2]) {
    const S = play('open', {maxH:h, goal:5}).state; S.bank = 20 * HOUR; S.returns = 1; S.coreSec = 10; if (p > 10) S.winters = 1; S.pace = p; const a = twin(S), b = twin(S); for (let i = 0; i < 600; i++) R.flow(a, 100); R.advance(b, 60000 * p); b.bank -= 60000 * (p - 1); same(a, b);
  }
});
test('20 times comes with the Ember Crown, 50 with the first time through the Eddy, and both stay after it; a save cannot ask for more', () => {
  const at = (sec, winters) => { const S = R.newGame(0); Object.assign(S, {sec, winters, bank:HOUR}); return [20, 50].map(p => { const T = twin(S); const ok = R.setPace(T, p); T.pace = p; assert.equal(twin(T).pace, ok ? p : 1); return ok; }); };
  assert.deepEqual([at(4, 0), at(5, 0), at(8, 0), at(0, 1), at(9, 2)], [[false, false], [true, false], [true, false], [true, true], [true, true]]);
});
test('free speeds: all from the start, exactly the time played, the store untouched, and none left once they are off', () => {   // 0.102.0
  const S = R.newGame(0); try {
    R.freePace(true, S); for (const p of [50, 20, 10, 5, 2, 1, 50]) { assert.ok(R.setPace(S, p)); assert.equal(S.pace, p); } for (const p of [3, 100, NaN, '5', undefined]) assert.ok(!R.setPace(S, p) && S.pace === 50); assert.equal(twin(S).pace, 50, 'kept over a reload');
    for (const p of R.PACES) for (const bank of [0, 5, 3 * HOUR]) { const Q = play('open', {maxH:1.4, goal:5}).state; Object.assign(Q, {bank, pace:p, returns:1, coreSec:10}); const a = twin(Q), b = twin(Q); for (let i = 0; i < 600; i++) R.flow(a, 100); R.advance(b, 60000 * p); same(a, b); assert.deepEqual([a.bank, a.pace], [bank, p]); }
    { const Q = play('open', {maxH:1}).state; Q.pace = 50; Q.bank = 0; const a = twin(Q), b = twin(Q); R.flow(a, 60000, true); R.advance(b, 60000); same(a, b); }   // behind a pop-up at 1
    { const Q = play('open', {goal:3, maxH:9}).state; Q.sec = 2; Q.coreSec = 0; Q.bank = 7; Q.pace = 50; Q.life.made = 1e60; Q.life.sap = 1e60; const see = {}, m = Q.ms, n = Q.sec; R.flow(Q, 60000, false, see); assert.ok(Q.sec > n && see.left > 0, 'a section opens and stops it'); assert.deepEqual([Q.pace, Q.bank], [1, 7]); assert.ok(Q.ms - m >= 60000 - 1 && Q.ms - m < 50 * 60000, 'the time that passed is played, the rest is not'); }
    R.freePace(false, S); assert.equal(S.pace, 1, 'an empty store'); const T = R.newGame(0); T.bank = HOUR; R.freePace(true, T); R.setPace(T, 50); R.freePace(false, T); assert.equal(T.pace, 1, 'not open yet'); R.freePace(true, T); R.setPace(T, 10); assert.equal(JSON.parse(R.signed(T)).pace, 1, 'a save holds no free speed'); R.freePace(false, T); assert.equal(T.pace, 1, 'open and stored: it still rests, and takes nothing unasked'); R.setPace(T, 10); R.freePace(false, T); assert.equal(T.pace, 10, 'a speed from the store goes on'); assert.equal(JSON.parse(R.signed(T)).pace, 10); T.pace = 50; assert.equal(twin(T).pace, 1);
    const off = R.toSave(S); R.freePace(true, S); assert.equal(R.toSave(S), off, 'nothing of it is in the save'); } finally { R.freePace(false); }
});
test('a free speed goes along into a stray turning, on to the next and home; one that takes stored time rests, and so it does in the save', () => {   // 0.111.0
  const home = () => { const S = R.fromSave(JSON.parse(require('node:fs').readFileSync(__dirname + '/fixtures/v7-sum.json'))); S.bank = HOUR; return S; }; try {
    for (const free of [true, false]) for (const p of [20, 1, 0]) { const want = free || p === 0 ? p : 1, S = home(); R.freePace(free, S); assert.ok(R.setPace(S, p)); assert.ok(R.beginTrial(S, 'roots1')); assert.equal(S.pace, want, `in, ${free} ${p}`); assert.equal(S.beside[0].pace, 1, 'the game laid away holds none'); assert.ok(!R.signed(S).includes('"pace":20'), 'nor does the save');
      R.freePace(free, S); R.setPace(S, p); assert.ok(R.giveUp(S)); assert.equal(S.pace, want, `given up, ${free} ${p}`);
      R.beginTrial(S, 'roots1'); R.setPace(S, p); S.autoNext = false; R.trialDone(S); assert.equal(S.trial, ''); assert.equal(S.pace, want, `won, ${free} ${p}`);
      R.beginTrial(S, 'roots1'); R.setPace(S, p); S.beside[0].buy = false; R.trialDone(S); assert.deepEqual([S.buy, S.pace], [false, p ? 1 : 0], 'nothing buys itself at home: the speed rests'); S.buy = true;
      R.beginTrial(S, 'gardens1'); R.setPace(S, p); R.turnNext(S, true); R.trialDone(S); assert.notEqual(S.trial, '', 'on to the next'); assert.equal(S.pace, want, `on to the next, ${free} ${p}`); R.freePace(false, S); }
    for (const p of [20, 0]) for (const at of [true, false]) for (const inside of [true, false]) { const S = home(); R.freePace(true, S); R.beginTrial(S, 'gardens1'); R.setPace(S, p); R.turnNext(S, true); S.beside[0].buy = at; S.buy = inside; R.trialDone(S); assert.notEqual(S.trial, ''); assert.deepEqual([S.buy, S.pace], [inside, !p ? 0 : inside ? p : 1], `home ${at}, inside ${inside}, ${p}`); R.freePace(false, S); }
  } finally { R.freePace(false); }
});
// 0.75.0: every switch turns itself on in the pulse it opens in, the Eddy's since 0.100.0. The one for the next turning does not
const SWITCHES = ['autoGraft', 'autoBark', 'move', 'share', 'autoMem', 'autoRet', 'autoHusk', 'autoEddy'], onOf = S => SWITCHES.filter(k => S[k]).join();
const opening = sec => { const S = begun('gardens1'); S.sec = sec - 1; S.coreSec = Math.max(0, sec - 1); S.life.made = 1e300; S.wounds = R.HULL; if (sec > 5) { S.kindled = true; S.fire = 10; } S.held = true; return S; };
test('in a turning no switch turns itself on: each comes with its automation, and buying one turns it on', () => {
  const S = opening(3); for (const k of SWITCHES) S[k] = false; for (let i = 0; i < 3; i++) { S.life.made = 1e300; R.pulse(S); } assert.ok(S.sec >= 4); assert.equal(onOf(S), ''); S.returns = 1; S.coreSec = S.sec = 9;
  for (const x of R.AUTOS.filter(x => x.sw && R.autoThere(S, x.id))) { S.life.sap = 1e300; assert.ok(R.autoBuy(S, x.id), x.id); assert.equal(S[x.sw], true, x.id); }
});
test('switches that were open already stay as they are: older saves, and a section that opens again after the Eddy', () => {
  const S = play('open', {goal:4, maxH:20}).state; for (const k of SWITCHES) S[k] = false; const T = old(S); assert.ok(T.au.roots === 1); R.advance(T, 60e3); assert.equal(onOf(T), '', 'an older save');
  const W = opening(3); W.winters = 1; W.coreSec = 7; for (let i = 0; i < 3; i++) R.pulse(W); assert.ok(W.sec >= 4); assert.ok(!W.move && !W.share && !W.autoBark, onOf(W));
});
test('echoes spend themselves as if they were asked at every pulse', () => {   // 0.100.0: asked only when something has changed
  for (const f of ['v2-returns', 'v2-kindled', 'v2-eddy', 'v6-self']) {
    const o = JSON.parse(require('fs').readFileSync(require('path').join(__dirname, 'fixtures', f + '.json'), 'utf8')), a = R.fromSave(o), b = R.fromSave(o); a.autoMem = b.autoMem = true;
    for (let i = 0; i < 400; i++) { R.advance(a, 5000); R.advance(b, 5000); if (i % 50 === 0) a.echoes = b.echoes = a.echoes * 3 + 1e4; }   // two games in turn: each is seen as another, so both are asked
    const c = R.fromSave(o); c.autoMem = true; for (let i = 0; i < 400; i++) { R.advance(c, 5000); if (i % 50 === 0) c.echoes = c.echoes * 3 + 1e4; } assert.deepEqual(all(a), all(b)); assert.deepEqual(all(c), all(a), f);
    const n = JSON.stringify(c.mem); R.spendEchoes(c); assert.equal(JSON.stringify(c.mem), n, f + ': nothing is left that could be bought');
  }
});
test('with as many echoes as before, whatever opens a memory has them asked again', () => {   // 0.100.0, cold review: the entries of memAsk that open something today
  const base = f => { const S = G(S => { ten(S); S.sec = 5; S.autoMem = true; f && f(S); }); S.echoes = 1e60; R.autoSpend(S); S.echoes = 1e60; R.autoSpend(S); return S; }, sum = S => R.MEMORY.reduce((a, m) => a + S.mem[m.id], 0);
  const ways = {section:[S => { S.sec = 4; }, S => { S.sec = 5; }], kindled:[S => { S.sec = 6; }, S => { S.kindled = true; }], early:[S => { S.sec = 5; }, S => { S.early = true; }], lock:[S => { S.lock = 'grafts'; }, S => { S.lock = ''; }], orbit:[S => { S.sec = 10; S.kindled = true; }, S => { S.big = true; }], lone:[S => { S.sec = 10; S.kindled = true; S.big = true; }, S => { S.lone.push('grafts'); }], turnings:[S => { S.sec = 10; S.kindled = true; S.big = true; }, S => { S.tries.grafts1 = won(); }]};
  for (const [name, [before, change]] of Object.entries(ways)) { const S = base(before), was = sum(S); S.echoes = 1e60; R.autoSpend(S); assert.equal(sum(S), was, name + ': nothing left before'); S.echoes = 1e60; change(S); const T = {...S, mem:{...S.mem}}; R.autoSpend(S); R.autoSpend(T); assert.ok(sum(T) > was, name + ' opens something'); assert.equal(sum(S), sum(T), name); }
});
test('returns by themselves: at home once they are bought, in a turning alike, and then as soon as the rings are there', () => {
  { const S = H(S => { S.returns = 1; S.life.sr = 70; }); own(S, 0); S.autoRet = false; assert.ok(!R.autoRetOpen(S)); assert.ok(R.autoBuy(sapped(S), 'ret') && S.autoRet); R.advance(S, R.pulseMs(S)); assert.equal(S.returns, 2); }
  assert.deepEqual([4, 5, 6].map(sec => { const S = begun('mind1', () => {}); S.sec = sec; S.crew.beds = 10; return [R.autoRetOpen(S), R.autoMemOpen(S)].join(); }), ['false,false', 'false,false', 'false,false'], 'no section brings them in a turning'); { const T = begun('mind1'); Object.assign(T, {sec:4, returns:1}); T.crew.beds = 10; assert.ok(R.autoBuy(sapped(T), 'ret') && R.autoRetOpen(T) && T.autoRet); } assert.equal(R.newGame(0).autoRet, false);
  const S = own(play('open', {goal:6, button:true, maxH:20}).state, 5); S.autoRet = false; S.life.sr = R.needRings(S) + 5; S.acc = 0; const off = twin(S), on = twin(S), low = twin(S), hand = twin(S); assert.ok(R.canReturn(S)); R.advance(off, 5000); assert.equal(off.returns, S.returns);
  on.autoRet = low.autoRet = true; const one = R.pulseMs(on); R.advance(on, one); assert.equal(on.returns, S.returns + 1); assert.ok(on.echoesAll > S.echoesAll && !R.canReturn(on));
  R.advance(hand, one); hand.autoRet = true; R.doReturn(hand); same(on, hand);   // exactly what a return by hand on that pulse gives
  low.life.sr = low.life.pr = 0; low.life.b.fill(0); const n = low.returns; for (let i = 0; i < 600 && R.rings(low) < R.needRings(low); i++) { assert.equal(low.returns, n); R.pulse(low); }
  const E = own(R.newGame(0)); Object.assign(E, {sec:5, returns:2, autoRet:true}); E.crew.beds = 30; E.life.sr = 500; E.crew.beds = R.RET_AT - 1; R.advance(E, 5000); assert.equal(E.returns, 2, 'not before the tenth K-7, whatever the save says'); E.crew.beds = R.RET_AT; assert.ok(R.canReturn(E)); R.advance(E, 5000); assert.equal(E.returns, 3);
});
test('returns by themselves wait while automatic buying is off, for time away and for stored time, and never set off the Eddy', () => {
  const S = play('open', {goal:7, button:true, maxH:20}).state; S.autoRet = true; S.life.sr = 500; S.bank = 10 * HOUR; const a = twin(S), b = twin(S), c = twin(S);
  R.advance(a, 60000, true); assert.equal(a.returns, S.returns); b.buy = false; R.setPace(b, 10); for (let i = 0; i < 50; i++) R.flow(b, 100); assert.equal(b.returns, S.returns); R.setPace(b, 1); for (let i = 0; i < 50; i++) R.flow(b, 100); assert.ok(b.returns > S.returns);
  R.setPace(c, 10); for (let i = 0; i < 50; i++) R.flow(c, 100); assert.ok(c.returns > S.returns); R.advance(c, 4 * HOUR); assert.equal(c.winters, 0); assert.ok(c.returns > S.returns + 1);
});
test('when the store runs dry in the middle of a step, only what was there is played, and the speed is 1 again', () => {
  const S = play('open', {maxH:1}).state; S.bank = 250; S.pace = 10; const a = twin(S), b = twin(S); R.flow(a, 100); assert.deepEqual([a.bank, a.pace], [0, 1]); R.advance(b, 350); b.bank = 0; b.pace = 1; same(a, b); R.flow(a, 100); R.advance(b, 100); same(a, b);
  S.bank = 900; const c = twin(S); R.flow(c, 100); assert.deepEqual([c.bank, c.pace], [0, 1]); S.bank = 901; const d = twin(S); R.flow(d, 100); assert.deepEqual([d.bank, d.pace], [1, 10]);
});
test('automatic buying off: nothing buys itself while stored time runs, sap and deadwood pile up, and at normal speed all goes on', () => {
  const S = own(play('open', {goal:5, button:true}).state, 5); S.autoGraft = S.autoMem = S.autoBark = true; S.echoes = 1e9; S.dead = 1e9; for (const k in S.bark) S.bark[k] = 0; S.bank = 10 * HOUR; S.pace = 5; S.life.sr += 5; S.fire = 0; S.life.n[0] += 100; S.plan = Array(200).fill('mend').concat(Array(200).fill('sapwood'));   // grown Rootlets, because the bot may stop right after a return
  const has = x => JSON.stringify([x.life.b, x.life.order, x.bark, x.mem]), off = twin(S), on = twin(S); off.buy = false; const was = has(off), dead = off.dead;
  R.flow(off, 60000); assert.equal(has(off), was); assert.ok(off.dead > dead && off.life.sap > S.life.sap); R.flow(on, 60000); assert.notEqual(JSON.stringify(on.life.b), JSON.stringify(S.life.b)); assert.notEqual(JSON.stringify(on.bark), JSON.stringify(S.bark)); assert.ok(on.life.order.length > S.life.order.length);
  off.life.sap = Math.max(off.life.sap, 2 * R.growCost(off, 0)); assert.ok(R.grow(off, 0, 1), 'by hand still works'); R.setPace(off, 1); const b0 = JSON.stringify([off.life.b, off.bark]); R.flow(off, 5000); assert.notEqual(JSON.stringify([off.life.b, off.bark]), b0); assert.equal(off.bank, 10 * HOUR - 4 * 60000);
  const c = twin(S); c.buy = false; R.advance(c, 600e3, true); assert.equal(has(c), was);   // the same for time away used at once
  const d = own(play('open', {goal:3}).state, 5); d.sec = 2; d.autoBark = true; d.dead = 1e9; d.life.made = 1e30; const e = twin(d), kn = JSON.stringify(d.bark); d.wp = e.wp = 0; R.pulse(d, true); assert.ok(d.sec === 3 && JSON.stringify(d.bark) === kn); R.pulse(e); assert.ok(e.sec === 3 && JSON.stringify(e.bark) !== kn);   // also when a section opens
});
test('stored time stops at a section never open before and when returns open for the first time, to the pulse, and none of it is lost (0.70.0)', () => {
  const S = play('open', {goal:4, maxH:20}).state; S.bank = 40 * HOUR; const free = twin(S); while (!R.retOpen(free)) R.advance(free, R.pulseMs(free) - free.acc); free.bank = 40 * HOUR;
  const at = free.ms - S.ms, a = twin(S), see = {}; assert.ok(at > 60000 && at < 30 * HOUR); R.useBank(a, 30 * HOUR); assert.deepEqual([a.bank, a.run], [10 * HOUR, 30 * HOUR]);
  while (a.run > 0 && see.left === undefined) R.runTime(a, 600000, false, see); assert.deepEqual([a.ms - S.ms, a.run, see.sec], [at, 30 * HOUR - at, 0], 'at the tenth K-7');
  assert.equal(R.putBack(a), 30 * HOUR - at); assert.deepEqual([a.bank, a.run], [40 * HOUR - at, 0]); free.bank = a.bank; same(a, free);
  { const u = twin(a), n = {}; u.run = 600000; R.runTime(u, 600000, false, n); assert.equal(n.left, undefined, 'once only'); assert.equal(u.run, 0); }
  // by speed: real time goes on, the extra part returns to the store
  { const f = twin(S); f.pace = 10; let real = 0; while (f.pace > 1) { R.flow(f, 60000); real += 60000; } assert.ok(R.retOpen(f)); assert.equal(f.ms - S.ms + f.bank, 40 * HOUR + real); assert.ok(f.ms - S.ms >= at && f.ms - S.ms < at + 60000, 'at most the real minute runs on'); }
  // a section
  const T = play('open', {goal:2, maxH:20}).state, was = T.sec; T.returns = 1; T.run = 40 * HOUR; const s2 = {}; T.wounds = R.HULL; T.life.made = 1e27; while (T.run > 0 && s2.left === undefined) R.runTime(T, 600000, false, s2); assert.deepEqual([T.sec, s2.sec], [was + 1, was + 1]);
  // not one that was open before the Eddy, not while buying rests, not in time away, not in a turning
  const door = () => { const D = play('open', {goal:2, maxH:20}).state; D.returns = 1; D.wounds = R.HULL; D.life.made = 1e40; D.run = HOUR; return D; }, stops = (D, hold) => { const n = {}; R.runTime(D, HOUR, hold, n); assert.ok(D.sec > 2); return n.left !== undefined; };
  assert.ok(stops(door())); { const D = door(); D.coreSec = 9; assert.ok(!stops(D)); } { const D = door(); D.trial = 'mind1'; assert.ok(!stops(D)); }
  { const D = door(); D.run = 0; D.bank = HOUR; D.pace = 10; D.buy = false; R.flow(D, 60000); assert.deepEqual([D.sec > 2, D.pace, D.bank], [true, 10, HOUR - 540000]); } { const D = door(), m = D.ms; R.advance(D, HOUR); assert.ok(D.sec > 2 && D.ms - m === HOUR); }
  { const D = R.newGame(0); D.bank = 5 * HOUR; R.useBank(D, 1800000); assert.deepEqual([D.bank, D.run], [4.5 * HOUR, 1800000]); R.useBank(D, 99 * HOUR); assert.deepEqual([D.bank, D.run], [0, 5 * HOUR]); D.bank = 60 * HOUR; R.useBank(D, -5); assert.equal(D.bank, 60 * HOUR); D.run = 40 * HOUR; R.putBack(D); assert.deepEqual([D.bank, D.run, twin(D).bank], [100 * HOUR, 0, 100 * HOUR], 'a very full store loses nothing either'); }
  // behind a pop-up nothing comes from the store, and the speed still ends there
  { const D = door(); D.run = 0; D.bank = HOUR; D.pace = 10; const n = {}; R.flow(D, 60000, true, n); assert.deepEqual([D.sec, n.sec, D.pace, D.bank], [3, 3, 1, HOUR]); }
  { const D = door(); D.run = 0; D.bank = HOUR; const n = {}; R.flow(D, 60000, false, n); assert.deepEqual([D.sec, n.left, D.bank], [3, undefined, HOUR], 'at 1x no stored time runs, so none stops'); }
  // a turning won brings the normal game back: nothing there is new
  { const o = JSON.parse(require('fs').readFileSync(require('path').join(__dirname, 'fixtures', 'v4-turning.json'), 'utf8')); Object.assign(o, {sec:10, fire:10, kindled:true, codes:8e10, wounds:80, autoNext:false}); o.fight.g = 6; o.life.made = o.best = 1e205; const D = R.fromSave(o), n = {}; D.scan = 1e12; D.run = HOUR; assert.ok(D.trial); R.runTime(D, HOUR, false, n); assert.deepEqual([D.trial, D.run, n.left], ['', 0, undefined]); }
});
// 0.104.0 (owner's pick, 2026-12-30): Pause stands still, and the time that passes is stored
test('paused, nothing moves and the time that passes is stored, up to 48 hours', () => {
  const S = own(play('open', {goal:5}).state, 5), bare = o => { const x = twin(o); x.bank = 0; return R.toSave(x); }; S.bank = 0; assert.ok(R.setPace(S, 0), 'also with nothing stored'); const was = bare(S), see = {};
  for (const slow of [false, true]) for (const buy of [true, false]) { S.buy = buy; const w = bare(S), b = S.bank; for (let i = 0; i < 100; i++) assert.equal(R.flow(S, 36000, slow, see), 0); assert.equal(bare(S), w); assert.equal(S.bank - b, HOUR); } assert.equal(see.left, undefined); S.buy = true; assert.equal(bare(S), was);
  assert.deepEqual([twin(S).pace, twin(S).bank], [0, 4 * HOUR], 'a save keeps the pause'); R.flow(S, 50 * HOUR); assert.deepEqual([S.bank, S.pace, bare(S)], [48 * HOUR, 0, was], 'what has no room is gone, and she still stands');
  { const T = twin(S); T.bank = 60 * HOUR; R.flow(T, HOUR); assert.equal(T.bank, 60 * HOUR, 'a fuller store of an older game is not cut'); }
  { const T = twin(S), ms = T.ms; assert.ok(R.setPace(T, 5)); R.flow(T, 1000); assert.deepEqual([T.ms - ms, T.bank], [5000, 48 * HOUR - 4000], 'and any speed goes on from there'); }
  { const T = twin(S); T.bank = 0; T.due = 2 * HOUR; R.keepDue(T); assert.deepEqual([T.bank, T.pace], [2 * HOUR, 0], 'an answer to the question about time away does not wake her'); R.useBank(T, HOUR); assert.equal(T.pace, 1, 'stored time used at once does'); }
  { const T = twin(S); T.life.sr = 200; assert.ok(R.doReturn(T)); assert.equal(T.pace, 0, 'a return by hand leaves the pause alone'); }
});
test('the pause holds with free speeds and on the way into a turning and home', () => {
  const S = R.newGame(0); try { R.freePace(true, S); R.setPace(S, 0); R.flow(S, HOUR); assert.deepEqual([S.bank, JSON.parse(R.signed(S)).pace], [HOUR, 0]); R.freePace(false, S); assert.equal(S.pace, 0, 'switched off, she still stands'); } finally { R.freePace(false); }
  for (const pace of [0, 1]) { const T = begun('roots1', S => { S.pace = pace; }); assert.deepEqual([T.trial, T.pace], ['roots1', pace]); assert.ok(R.giveUp(T)); assert.deepEqual([T.trial, T.pace], ['', pace]); }
});
test('a return leaves the stored time, the speed and the buying switch alone', () => { const S = play('open', {goal:5}).state; S.life.sr = 200; S.bank = 5 * HOUR; S.pace = 2; S.buy = false; assert.ok(R.doReturn(S)); assert.deepEqual([S.bank, S.pace, S.buy], [5 * HOUR, 2, false]); });
test('time away waits in the save until it is used or stored: none is lost, none counts twice', () => {
  const S = play('open', {maxH:1}).state; S.bank = 10 * HOUR; S.pace = 5; S.due = 46 * HOUR; const k = twin(S), u = twin(S); assert.equal(k.due, 46 * HOUR);
  assert.equal(R.keepDue(k), 8 * HOUR); assert.deepEqual([k.bank, k.due, k.run, k.pace], [48 * HOUR, 0, 0, 1]); R.useDue(u); assert.deepEqual([u.bank, u.due, u.run, u.pace], [10 * HOUR, 0, 46 * HOUR, 5]);
  R.useBank(u); assert.deepEqual([u.bank, u.run, u.pace], [0, 56 * HOUR, 1]); u.run = 0; R.useTime(u, 200 * HOUR); assert.equal(u.run, 48 * HOUR); R.useTime(u, HOUR); assert.equal(u.run, 49 * HOUR);
  u.run = 1000000; let v = twin(u); const w = twin(u); while (v.run) { R.runTime(v, 300000); v = twin(v); } R.advance(w, 1000000); w.run = 0; same(v, w);   // closed and opened again after every slice
  const h = own(play('open', {maxH:2}).state, 5), b = JSON.stringify(h.life.b); h.run = HOUR; R.runTime(h, HOUR, true); assert.equal(JSON.stringify(h.life.b), b); h.run = HOUR; R.runTime(h, HOUR, false); assert.notEqual(JSON.stringify(h.life.b), b);
});
test('behind a pop-up the store rests, and what was saved up stays saved', () => {
  const S = play('open', {maxH:2}).state; S.bank = HOUR; S.pace = 10; const a = twin(S), b = twin(S); R.flow(a, 60000, true); R.advance(b, 60000); same(a, b); S.buy = false; const g = JSON.stringify(S.life.b); R.flow(S, 60000, true); assert.deepEqual([JSON.stringify(S.life.b), S.bank], [g, HOUR]);
});
test('after a return the next pulse buys, and nothing by itself while stored time runs with automatic buying off', () => {
  const S = own(play('open', {goal:5}).state, 5); S.life.sr = 200; S.autoMem = S.autoBark = true; S.dead = 1e9; S.bank = HOUR; S.buy = false; for (const k in S.bark) S.bark[k] = 0; const buys = (pace, buy) => { const x = twin(S), was = JSON.stringify([x.mem, x.bark]); x.pace = pace; x.buy = buy; assert.ok(R.doReturn(x)); assert.equal(JSON.stringify([x.mem, x.bark]), was, 'not in the return itself'); R.pulse(x, R.resting(x)); return JSON.stringify([x.mem, x.bark]) !== was; };
  assert.deepEqual([buys(5, false), buys(5, true), buys(1, false)], [false, true, true]);
});
// Roots that follow the last life, 0.21.0
const lived = (o = {}) => { const S = own(play('open', {goal:5}).state); S.coreSec = 10; S.autoGraft = false; R.clearGrafts(S); S.rise = 0; S.life.sr = 60; S.life.pr = 5; for (const id of ['deep', 'deep', 'coal', 'beat', 'deep', 'tend', 'sapwood']) assert.ok(R.graft(S, id)); assert.ok(R.doReturn(S)); S.autoGraft = true; return Object.assign(S, o); };
const place = (S, n) => { S.life.sr = n; S.life.pr = 0; R.shareRoots(S); return S.life.order.join(' '); }, FIRST = 'deep deep coal beat deep tend sapwood';
test('following: the points go down one by one in the order of the last life', () => {
  const S = lived({}); assert.deepEqual(S.plan.join(' '), FIRST); assert.equal(R.graftAll(S), 0); for (let n = 1; n <= 7; n++) assert.equal(place(S, n), FIRST.split(' ').slice(0, n).join(' '));
  assert.equal(place(S, 9), FIRST + ' echo mend');   // past its end they go on evenly
  S.life.pr = 5; S.life.sr = 60; R.shareRoots(S); const all = S.life.order.slice(); assert.ok(R.doReturn(S)); assert.deepEqual(S.plan, all); assert.equal(place(S, 9), all.slice(0, 9).join(' '));   // the next life goes on from there
});
test('a root that opens for the first time has all of them laid anew evenly; one that was open before, or one left out by hand, does not', () => {
  const base = (f = () => {}) => { const S = R.newGame(0); Object.assign(S, {sec:4, returns:3, autoGraft:true, plan:[...Array(6).fill('sapwood'), 'beat', 'mend', 'listen', 'tend']}); S.crew.beds = 10; S.plan.push('echo'); own(S, 1); S.life.sr = 20; S.life.pr = 0; f(S); return S; }, laid = S => S.life.order.join(' '), go = (S, n = 40) => { for (let i = 0; i < n; i++) R.shareRoots(S); };
  { const S = base(); go(S); const was = laid(S); assert.ok(was.startsWith('sapwood sapwood sapwood')); S.sec = 5; go(S, 1); assert.equal(laid(S), was, 'not without a point to place'); S.life.sr = 21; go(S, 1); assert.equal(laid(S), 'beat echo mend listen tend coal beat echo mend listen tend coal beat echo mend listen tend coal beat echo mend', 'the Ember root opens'); assert.deepEqual(S.plan, []);
    S.life.sr = 90; assert.ok(R.doReturn(S)); assert.ok(S.plan.join(' ').startsWith('beat echo mend listen tend coal beat'), 'and the order begins again from there'); }
  { const S = base(S => { S.coreSec = 9; }); go(S); S.sec = 5; S.life.sr = 21; const was = laid(S); go(S); assert.ok(laid(S).startsWith(was) && S.plan.length, 'open before, in an earlier time through'); }
  { const S = base(S => { S.plan.push('coal'); }); go(S); S.sec = 5; S.life.sr = 21; const n = S.plan.length; go(S); assert.equal(S.plan.length, n, 'it has a place already'); }
  { const S = base(S => { S.plan = S.plan.filter(x => x !== 'tend'); S.coreSec = 4; }); go(S); S.life.sr = 30; go(S); assert.ok(laid(S).startsWith('sapwood sapwood') && S.plan.length === 10, 'one of an earlier time that the hand left out stays out'); }
  { const S = base(S => { S.plan = S.plan.filter(x => x !== 'echo'); S.coreSec = 3; }); go(S); assert.ok(laid(S).startsWith('beat echo mend'), 'the Echo root is new until the Gardens have been left once'); }
  { const S = base(); go(S); S.sec = 5; const T = twin(S); for (const x of [S, T]) { x.life.sr = 21; go(x); } assert.ok(S.plan.length === 0); assert.deepEqual([T.life.order, T.plan], [S.life.order, S.plan], 'loaded in between it is the same'); }
  { const S = base(); S.sec = 5; go(S); assert.ok(laid(S).startsWith('beat echo mend listen tend coal beat'), 'also when it opened just before a return'); }
  { const S = base(S => { S.life.sr = 4; }); go(S); S.sec = 5; S.life.sr = 5; go(S, 1); assert.ok(S.plan.length, 'fewer points than roots: it waits'); S.life.sr = 6; go(S, 1); assert.deepEqual(S.plan, [], 'until each can have one'); }
  { const S = base(S => { S.au.roots = 0; S.autoGraft = false; S.plan = S.plan.filter(x => x !== 'echo'); }); S.life.sap = 1e300; assert.ok(R.autoBuy(S, 'roots')); go(S); assert.ok(laid(S).startsWith('beat echo mend listen tend beat'), 'the Echo root opened before the automation was bought'); }
  { const S = base(S => { S.plan = []; S.autoGraft = false; for (let i = 0; i < 12; i++) R.graft(S, 'sapwood'); S.autoGraft = true; }); S.life.sr = 13; go(S, 1); assert.ok(!laid(S).includes('sapwood'), 'also placed by hand, with no last life to follow: ' + laid(S)); }
  { const S = base(S => { S.life.order = []; S.sec = 5; }); go(S, 1); assert.ok(!laid(S).includes('sapwood'), 'and at the first pulse of a life'); }
  { const S = base(S => { S.au.roots = 0; S.autoGraft = false; }); S.life.sap = 1e300; R.autoBuy(S, 'roots'); go(S); assert.ok(laid(S).startsWith('sapwood sapwood'), 'with a place for each the order of the hand stays'); }
});
test('K-7s without an order share themselves out: the emptiest post, sap lines and root beds four behind; with an order they follow it and wait past its end', () => {
  const S = R.newGame(0); Object.assign(S, {sec:4, returns:1, share:true, free:23}); S.crew.beds = 10; S.posted = '1'.repeat(10); S.au.crew = 5; for (let i = 0; i < 9; i++) R.pulse(S); assert.equal(S.free, 0); const c = R.POSTS.filter(x => R.postOpen(S, x.id)).map(x => [x.id, S.crew[x.id]]), n = Object.fromEntries(c);
  assert.equal(n.beds, 10); const rest = c.filter(x => x[0] !== 'beds' && x[0] !== 'sapline').map(x => x[1]); assert.ok(Math.max(...rest) - Math.min(...rest) <= 1, JSON.stringify(n)); assert.ok(Math.min(...rest) - n.sapline >= 3, JSON.stringify(n)); assert.equal(S.posted.length, 33, 'and all of it is the next order');
  const T = R.fromSave(JSON.parse(R.toSave(S))); T.postPlan = T.posted; T.free = 2; R.pulse(T); assert.equal(T.free, 2, 'past the end of an order they wait');
  const U = R.fromSave(JSON.parse(R.toSave(S))); U.share = false; U.free = 2; R.pulse(U); assert.equal(U.free, 2, 'switched off nothing moves');
});
test('following skips what is full, what does nothing any more and what this life already has', () => {
  const S = lived({}); S.fire = 10; assert.equal(place(S, 6), 'deep deep beat deep tend sapwood'); assert.ok(!place(S, 40).includes('coal'));
  const T = twin(lived({})); T.plan = Array(12).fill('beat').concat('deep'); place(T, 11); place(T, 11); assert.equal(place(T, 11), Array(10).fill('beat').join(' ') + ' deep');
  const U = lived({autoGraft:false}); U.life.sr = 2; R.graft(U, 'tend'); R.graft(U, 'listen'); U.autoGraft = true; assert.equal(place(U, 4), 'tend listen deep deep'); assert.equal(place(U, 8), 'tend listen deep deep coal beat deep sapwood');
});
test('following with returns by themselves: the order never shrinks, and a root not open yet keeps its places', () => {
  const S = twin(play('open', {goal:6, button:true, maxH:20}).state); Object.assign(S, {coreSec:10, autoRet:true, share:true, autoMem:true}); const n = l => l.reduce((a, id) => (a[id] = (a[id] || 0) + 1, a), {});
  S.plan = Array(20).fill('deep').concat(Array(20).fill('sapwood'), Array(15).fill('mend'), Array(19).fill('tend'), Array(10).fill('echo')); const was = S.plan.join(), back = S.returns; R.clearGrafts(S);
  for (let t = 0; t < 5 * HOUR; t += 1000) R.advance(S, 1000); assert.ok(S.returns >= back + 3); assert.equal(S.plan.join().slice(0, was.length), was, 'the same order after short lives, with what came past its end behind it'); assert.equal(S.life.order.slice(0, 84).join(), S.plan.slice(0, Math.min(84, S.life.order.length)).join());
  const mk = (o = {}) => { const L = lived({autoRet:true}); L.sec = 6; L.mem.tier4 = 0; Object.assign(L, o); return twin(L); }, end = L => { L.life.sr = 300; L.life.pr = 0; assert.ok(R.doReturn(L)); return L.plan.join(' '); };
  { const L = mk(); place(L, 3); assert.equal(end(L), FIRST, 'a short life'); } { const L = mk({autoRet:false}); place(L, 3); assert.equal(end(L), 'deep deep coal', 'with the switch off as before'); }
  { const L = mk(); place(L, 7); place(L, 7); L.life.sr = 8; R.graft(L, 'mend'); assert.equal(end(L), FIRST + ' mend', 'what the player adds counts'); } { const L = mk(); L.life.sr = 1; L.life.pr = 0; R.graft(L, 'echo'); assert.equal(end(L), 'echo ' + FIRST, 'and what the player puts first comes first'); }
  { const L = mk({winters:1, sec:4}); L.life.sr = 4; L.life.pr = 0; R.shareRoots(L); assert.ok(!L.life.order.includes('coal')); assert.equal(end(L), FIRST, 'the Ember root is not open yet'); }
});
test('following past the last life: extra points go on evenly, and the next life follows them and what the player placed', () => {
  const S = lived({}); assert.equal(place(S, 30), FIRST + ' echo mend listen beat' + ' echo mend listen tend coal beat'.repeat(9).slice(0, ' echo mend listen tend coal beat'.length * 3) + ' echo'); assert.equal(R.graftPts(S), 0);
  R.clearGrafts(S); place(S, 7); S.life.sr = 9; for (const id of ['mend', 'mend']) assert.ok(R.graft(S, id)); S.life.sr = 90; assert.ok(R.doReturn(S)); assert.equal(place(S, 9), FIRST + ' mend mend'); assert.equal(place(S, 10), FIRST + ' mend mend echo');
  R.clearGrafts(S); place(S, 3); S.life.sr = 90; assert.ok(R.doReturn(S)); assert.equal(S.plan.join(' '), 'deep deep coal');   // a shorter life is all there is to follow
  const L = lived({}); L.fire = 0; place(L, 7); L.life.sr = 9; assert.ok(R.graft(L, 'mend') && R.graft(L, 'echo')); L.fire = 10; L.life.sr = 8; R.shareRoots(L); assert.equal(L.life.order.join(' '), 'deep deep beat deep tend sapwood mend echo'); assert.equal(R.graftPts(L), 0);   // lit in mid-life: only the Ember root's point is free again
  const T = R.fromSave(JSON.parse(R.toSave(L))); assert.ok(place(T, 50).startsWith('deep deep beat deep tend sapwood mend echo '));
});
test('following: no tap takes back what the player placed past the last life, unless its order needs the points', () => {
  const mk = () => { const S = lived(); place(S, 7); S.life.sr = 12; for (let i = 0; i < 4; i++) assert.ok(R.graft(S, 'mend')); return S; }, all = FIRST + ' mend mend mend mend';
  const S = mk(); R.layRoots(S); assert.equal(S.life.order.join(' '), all); assert.equal(R.graftPts(S), 1);
  const T = mk(); T.life.sr = 9; T.life.pr = 0; R.clearGrafts(T); for (let i = 0; i < 9; i++) assert.ok(R.graft(T, 'mend')); R.layRoots(T); assert.equal(T.life.order.join(' '), FIRST + ' mend mend');
  const Q = mk(); Q.bank = HOUR; Q.pace = 5; Q.buy = false; R.layRoots(Q); assert.equal(Q.life.order.join(' '), all); R.clearGrafts(Q); for (const id of ['deep', 'mend', 'mend']) R.graft(Q, id); R.layRoots(Q); assert.equal(Q.life.order.join(' '), 'deep mend mend');   // while buying rests nothing moves
});
test('following: Ember root points placed by hand in the life that lights the tree are remembered for the kindling', () => {
  const S = lived({}); place(S, 7); S.life.sr = 12; for (let i = 0; i < 3; i++) assert.ok(R.graft(S, 'coal')); S.fire = 10; R.shareRoots(S); assert.equal(S.life.graft.coal, 0); assert.equal(S.plan.filter(x => x === 'coal').length, 4); S.life.sr = 90; assert.ok(R.doReturn(S)); place(S, 40); assert.equal(S.life.graft.coal, 0);
  S.kindled = true; S.life.sr += 4; R.shareRoots(S); assert.equal(S.life.graft.coal, 4, 'the next points go there');
  const T = lived({}); place(T, 7); T.life.sr = 12; for (let i = 0; i < 3; i++) R.graft(T, 'coal'); T.autoGraft = false; T.fire = 10; T.autoGraft = true; R.layRoots(T, true); assert.equal(T.plan.filter(x => x === 'coal').length, 4); assert.equal(T.life.graft.coal, 0);   // lit while the switch was off
});
test('following: a closed root gets its places once it opens, a changed plan is followed, and a week with nothing left to place stays quick', () => {
  const S = lived({}); S.plan = ['deep', 'coal', 'echo']; S.fire = 10; assert.equal(place(S, 2), 'deep echo'); S.fire = 9; assert.equal(place(S, 3), 'deep echo coal'); S.plan = ['deep', 'mend']; assert.equal(place(S, 4), 'deep echo coal mend'); R.clearGrafts(S); assert.equal(place(S, 2), 'deep mend');
  const W = twin(S); W.life.sr = 480; for (const x of R.GRAFTS) if (!x.last && R.graftOpen(W, x.id)) while (R.graft(W, x.id)); assert.ok(R.graftPts(W) > 0); let asked = 0; W.plan = new Proxy(W.plan, {get:(t, k) => { if (k === Symbol.iterator) asked++; return t[k]; }}); R.shareRoots(W); const n = asked; for (let i = 0; i < 50; i++) R.shareRoots(W); assert.ok(n > 0); assert.equal(asked, n);
});
test('without an order the points go down evenly, and with the switch off nothing moves', () => {
  const S = lived({plan:[]}); assert.equal(place(S, 7), 'beat echo mend listen tend coal beat'); R.clearGrafts(S); for (const id of ['mend', 'deep']) assert.ok(R.graft(S, id)); R.layRoots(S); assert.equal(S.life.order.join(' '), 'mend deep'); S.life.sr = 90; assert.ok(R.doReturn(S)); assert.equal(place(S, 2), 'mend deep', 'the first order is the one placed by hand');
  const T = lived({autoGraft:false}); T.life.sr = 7; T.life.pr = 0; R.pulse(T); assert.equal(T.life.order.length, 0); for (let i = 0; i < 4; i++) assert.ok(R.graft(T, 'mend')); R.layRoots(T); assert.equal(T.life.order.join(' '), 'mend mend mend mend'); T.autoGraft = true; T.life.sr = 9; R.layRoots(T); assert.equal(T.life.order.join(' '), 'deep deep coal beat mend mend mend mend', 'four were placed, so four go by the order, and those of the hand stay as far as there are points');
});
test('on every pulse the switch follows too, and growths still open from the points placed', () => { const S = lived({}); S.mem.tier1 = 0; S.life.sr = 20; S.plan = S.plan.concat(Array(20).fill('sapwood')); R.pulse(S); assert.equal(S.life.order.slice(0, 7).join(' '), FIRST); assert.ok(R.graftAll(S) >= 20 && S.mem.tier1 === 1); });
test('following: when the tree is lit in the middle of a life, the Ember root\u2019s points go where they still do something', () => { const S = lived({}); assert.ok(place(S, 7).includes('coal')); S.fire = 10; R.pulse(S); assert.ok(S.life.graft.coal === 0 && S.life.order.join(' ').startsWith('deep deep beat deep tend sapwood')); });
test('a life that ends without roots leaves the setup before it', () => { const S = lived({}); S.life.sr = 90; S.autoGraft = false; assert.ok(R.doReturn(S)); assert.equal(S.plan.join(' '), FIRST); });
test('with every root full, following neither loops nor places more', () => { const S = lived({}); S.au.roots = 999; S.life.sr = 300; S.plan = R.GRAFTS.flatMap(x => Array(x.max + 2).fill(x.id)); R.shareRoots(S); const n = R.graftAll(S); assert.equal(n, R.GRAFTS.reduce((a, x) => a + (x.sec > 5 || x.orbit ? 0 : x.max), 0)); R.shareRoots(S); assert.equal(R.graftAll(S), n); });
test('following through the kindling: the lit tree leaves the Ember root out, and its places in the plan wait for it', () => {
  const S = lived({}); assert.equal(S.plan.join(' '), 'deep deep coal beat deep tend sapwood'); S.fire = 10; assert.ok(!place(S, 40).includes('coal'));
  const mid = S.life.order.slice(); for (let i = 0; i < 2; i++) { S.life.sr = 90; assert.ok(R.doReturn(S)); assert.equal(S.plan.indexOf('coal'), 2, 'return ' + i); assert.equal(S.plan.filter(x => x === 'coal').length, 1); assert.equal(place(S, 6), 'deep deep beat deep tend sapwood'); S.life.order = mid.slice(); S.life.graft = {...S.life.graft}; }
  S.kindled = true; R.pulse(S); S.life.sr = 90; assert.ok(R.doReturn(S)); assert.ok(R.fromSave(all(S))); S.plan = ['deep', 'coal', 'beat']; assert.equal(place(S, 3), 'deep coal beat');
  const N = lived(); N.fire = 10; N.life.sr = 90; N.autoGraft = false; R.clearGrafts(N); assert.ok(R.graft(N, 'coal') && R.graft(N, 'deep')); N.plan = ['coal', 'coal', 'coal']; assert.ok(R.doReturn(N)); assert.deepEqual(N.plan, ['coal', 'deep'], 'placed by hand, it stays as it was placed');
});
// The watch and the arrival in orbit, 0.25.0
const W9 = f => far(S => { S.sec = 9; S.wounds = R.HULL; S.fight.s = 0; f && f(S.fight, S); }), fight = (S, n, auto) => { for (let i = 0; i < n; i++) R.watchTick(S, auto); return S.fight; };
test('the watch opens with the Contested Boughs, begins at that moment, and fights once every whole second', () => {
  const S = far(S => { S.sec = 8; S.ms = 5e6; }); R.pulse(S); assert.ok(!R.watchOpen(S)); assert.deepEqual([S.fight.s, S.fight.kills], [-1, 0]); S.sec = 9; R.pulse(S); assert.deepEqual([S.fight.s, S.fight.eh, S.fight.hp], [5000, 0, 0], 'nothing is fought for the time before');
  S.ms += 999; R.pulse(S); assert.equal(S.fight.eh, 0); S.ms += 1; R.pulse(S); assert.deepEqual([S.fight.eh, S.fight.hp], [190, 199.5]); S.ms += 3000; R.pulse(S); assert.deepEqual([S.fight.eh, S.fight.hp, S.fight.s], [160, 198, 5004]);
});
test('the numbers of the pick: grounds, boarders, the Thorns and what they gain', () => {
  assert.deepEqual([R.GROUNDS.length, R.HIVE, R.WAVES, R.PACK, R.REST, R.WATCH, R.ORBIT, R.FOES.length], [6, 3, 20, 10, 30, 9, 1e205, 120]); const near = (a, b) => assert.ok(Math.abs(a / b - 1) < 1e-9, a + ' ' + b), f = R.FOES;
  assert.deepEqual(f[0], {hp:200, atk:1.5, husk:10, xp:1}); near(f[1].hp, 226); near(f[1].atk, 1.695); near(f[1].husk, 11.55); near(f[1].xp, 1.1); near(f[19].hp / f[18].hp, 1.13 * 3); near(f[19].atk / f[18].atk, 1.13 * 1.5); near(f[19].husk / f[18].husk, 1.155 * 3); near(f[20].hp / f[18].hp, 1.13 ** 2);
  const S = W9(); assert.deepEqual(['atk', 'hp', 'mend'].map(k => R.thorn(S, k)), [10, 200, 1]); S.fight.lv = 2; near(R.thorn(S, 'atk'), 10 * 1.06 ** 2); S.fight.up.hook = 3; near(R.thorn(S, 'atk'), 10 * 1.06 ** 2 * 1.12 ** 3); near(R.thorn(S, 'hp'), 200 * 1.06 ** 2); S.fight.up.plate = 1; S.fight.up.salve = 2; near(R.thorn(S, 'hp'), 224 * 1.06 ** 2); near(R.thorn(S, 'mend'), 1.06 ** 2 * 1.12 ** 2); near(R.thornXp(0), 20); near(R.thornXp(3), 20 * 1.3 ** 3);
  assert.deepEqual(R.HUSKS.map(x => R.huskCost(S, x.id)), [17, 12, 14]);
});
test('a boarder beaten brings husks and experience, ten win a fight, twenty fights a ground, and a won ground stays won', () => {
  const S = W9(W => { W.up.hook = 60; W.up.plate = 60; W.up.salve = 60; }), W = S.fight; fight(S, 1); assert.deepEqual([W.kills, W.k, W.husk, W.all, W.xp, W.eh], [1, 1, 10, 10, 1, 0]); fight(S, 9); assert.deepEqual([W.k, W.st, W.g, W.husk], [0, 1, 0, 100]);
  W.xp = 19.5; fight(S, 1); assert.deepEqual([W.lv, +W.xp.toFixed(9)], [1, .6]); W.st = 19; W.k = 9; W.eh = 1; fight(S, 1); assert.deepEqual([W.g, W.st, W.k], [1, 0, 0]);
  W.st = 7; W.k = 3; W.hp = 1; W.up.plate = 0; W.up.salve = 0; W.up.hook = 0; W.eh = 1e9; const husk = W.husk, lv = W.lv; fight(S, 1); assert.deepEqual([W.g, W.st, W.k, W.hp, W.eh, W.rest, W.falls, W.husk, W.lv], [1, 0, 0, 0, 0, 30, 1, husk, lv], 'they fall, and only this ground begins again');
  fight(S, 30); assert.deepEqual([W.rest, W.hp, W.eh], [0, 0, 0]); fight(S, 1); assert.ok(W.eh > 0 && W.eh < R.FOES[20].hp && W.hp < R.thorn(S, 'hp') && W.hp > 0);
});
test('a boarder strikes in the second it falls too, and one second can bring several levels', () => {
  const S = W9(W => { W.up.hook = 60; W.up.plate = 60; }), W = S.fight; fight(S, 1); assert.ok(Math.abs(R.thorn(S, 'hp') - W.hp - R.FOES[0].atk + R.thorn(S, 'mend')) < 1e-6); assert.equal(W.kills, 1); assert.ok(R.FOES[0].atk > R.thorn(S, 'mend'));
  W.lv = 0; W.xp = R.thornXp(0) - 1; fight(S, 1); assert.deepEqual([W.lv, W.xp], [1, 0], 'exactly enough is enough');
  W.lv = 0; W.xp = R.thornXp(0) + R.thornXp(1); fight(S, 1); assert.deepEqual([W.lv, +W.xp.toFixed(9)], [2, 1]);
});
test('the hive begins with the first fight won behind the Seal, and a save keeps the second it stood at', () => {
  const S = W9(W => { W.g = 3; W.st = 0; }); assert.ok(!R.inHive(S)); S.fight.st = 1; assert.ok(R.inHive(S));
  S.ms = 5000; S.fight.s = 0; assert.equal(R.fromSave(JSON.parse(R.toSave(S))).fight.s, 0);
});
test('mending never lifts the Thorns over their strength', () => { const S = W9(W => { W.up.salve = 80; W.up.hook = 0; }); fight(S, 3); assert.equal(S.fight.hp, 200); });
test('husks: each upgrade at its price, never below zero, never past its last level, and only once its ground is won', () => {
  const S = W9(), W = S.fight, open = () => R.HUSKS.filter(x => R.huskOpen(S, x.id)).map(x => x.id).join(' '); assert.ok(!R.huskBuy(S, 'hook')); W.husk = 21; assert.ok(R.huskBuy(S, 'hook')); assert.deepEqual([W.husk, W.up.hook], [11, 1]); assert.ok(!R.huskBuy(S, 'hook') && !R.huskBuy(S, 'nothing') && !R.huskBuy(S, 'constructor')); assert.equal(W.husk, 11);
  for (const g of [0, 2, 5]) { W.g = g; assert.equal(open(), 'hook plate salve'); } W.g = 6; assert.equal(open(), '', 'the Thorns need no more'); W.husk = 1e12; assert.ok(!R.huskBuy(S, 'hook')); W.g = 0; W.up.hook = 300; assert.ok(!R.huskBuy(S, 'hook')); S.sec = 8; W.up.hook = 0; assert.equal(open(), '');
});
test('new Bark plates bring their strength with them; Thorns that rest or are whole need nothing', () => {
  const S = W9(), W = S.fight; W.husk = 1e6; W.hp = 50; const was = R.thorn(S, 'hp'); assert.ok(R.huskBuy(S, 'plate')); const more = R.thorn(S, 'hp') - was; assert.ok(more > 0); assert.equal(W.hp, 50 + more); R.huskBuy(S, 'hook'); R.huskBuy(S, 'salve'); assert.equal(W.hp, 50 + more, 'the other two add none');
  W.hp = 0; assert.ok(R.huskBuy(S, 'plate')); assert.equal(W.hp, 0); W.hp = R.thorn(S, 'hp'); R.huskBuy(S, 'plate'); assert.ok(Math.abs(W.hp - R.thorn(S, 'hp')) < 1e-9 && W.hp <= R.thorn(S, 'hp') + 1e-9);
});
test('husks buy one of each at a turn, the dearest first; the switch comes with the Watch, stays through the Eddy, and rests while buying rests', () => {
  const go1 = (husk, l = 1, up = {}) => { const S = W9((W, S) => { W.husk = husk; S.autoHusk = true; Object.assign(W.up, up); }); S.au.husk = l; const cost = Object.fromEntries(R.HUSKS.map(x => [x.id, R.huskCost(S, x.id)])); R.autoSpend(S); return {S, cost, up:S.fight.up}; }, by = Object.keys(go1(0).cost).sort((a, b) => go1(0).cost[b] - go1(0).cost[a]);
  { const {up} = go1(1e9); assert.ok(R.HUSKS.every(x => up[x.id] === 1), 'one of each at a turn'); assert.ok(R.HUSKS.every(x => go1(1e9, 3).up[x.id] === 3), 'and as many turns as levels'); } { const c = go1(0).cost, {up, S} = go1(c[by[0]] + 1); assert.ok(up[by[0]] === 1 && S.fight.husk < c[by[0]], 'the dearest first'); }
  const go = (sec, on, hold) => { const S = W9((W, S) => { W.husk = 100; S.sec = sec; S.autoHusk = on; S.ms = 1000; }); R.pulse(S, hold); return S.fight.up.hook > 0; }; assert.deepEqual([go(9, true), go(10, true), go(9, false), go(9, true, true)], [true, true, false, false]); assert.deepEqual([8, 9, 10].map(n => R.autoHuskOpen(W9((W, S) => { S.sec = n; }))), [false, true, true]);
  { const S = W9((W, S) => { S.winters = 1; S.blaze = 5; S.coreSec = 9; }); R.doWinter(S); assert.ok(S.sec < R.WATCH && R.autoHuskOpen(S) && R.autoHuskOpen(R.fromSave(all(S)))); }
  const K = W9((W, S) => { S.sec = 10; W.up.hook = 60; }); fight(K, 1, true); assert.ok(K.fight.husk > 0 && K.fight.up.plate === 0, 'what a boarder leaves waits for the pulse'); K.autoHusk = true; K.fight.husk = 1e9; R.autoSpend(K); assert.ok(K.fight.up.plate > 0);
});
test('the Contested Boughs in the core: each level lets a pulse count once more, and bars still carry over right, also when one pulse fills them more than once', () => {
  const S = W9((W, S) => { S.sec = 10; }), n = l => { S.core.nerve = l; return R.pulseN(S); }; assert.deepEqual([0, 1, 2, 3, 4, 5].map(n), [11, 12, 13, 14, 15, 16]); S.bark.hands = 8; S.wp = 9; const w = S.wounds; R.pulse(S); assert.deepEqual([S.wounds - w, S.wp], [2, 5]); S.sp = 29; S.life.pts = 0; S.codes = R.CODES_P; for (const x of R.STUDIES) S.study[x.id] = x.max; const p = S.life.pulses; R.pulse(S); assert.equal(S.sp, 15); assert.ok(Math.abs(S.life.pts / R.studyGain(S) - 1) < .1); assert.equal(S.life.pulses - p, 16); S.core.nerve = 59; S.sp = 10; S.life.pts = 0; R.pulse(S); assert.equal(S.sp, 20); assert.ok(Math.abs(S.life.pts / (2 * R.studyGain(S)) - 1) < 1e-9, 'filled twice');
});
test('with the last ground won the hive is loose: no more fighting, and husks that are left stay as they are', () => {
  const S = W9(W => { Object.assign(W, {g:5, st:19, k:9, eh:1, husk:50}); }); fight(S, 1); assert.ok(R.hiveLoose(S)); const h = S.fight.husk; assert.equal(h, 50 + R.FOES[119].husk); S.autoHusk = true; R.autoSpend(S); assert.equal(S.fight.husk, h); const was = JSON.stringify(S.fight); S.ms = 5e6; S.fight.s = 0; R.pulse(S); assert.equal(JSON.stringify({...S.fight, s:0}), was);
});
test('the arrival in orbit needs the hive loose, the sap and the finished chart, in any order, and has no entry in the save', () => {
  const S = W9((W, S) => { W.g = 6; S.sec = 10; S.best = 9.9e204; S.scan = R.SCAN_ALL; }); assert.ok(!R.arrived(S)); S.best = 1e205; assert.ok(R.arrived(S)); S.scan--; assert.ok(!R.arrived(S)); S.scan++; S.fight.g = 5; assert.ok(!R.arrived(S)); S.best = 1e161; S.fight.g = 6; assert.ok(!R.arrived(S)); assert.ok(!('orbit' in JSON.parse(R.toSave(S))));
});
// The hive before Tessaly, and the chart of the system (0.54.0, owner's pick of 2026-12-25). Scripts: hive-first/ in the shared folder
test('Tessaly waits for the hive, for who has been there before too; the hint rests meanwhile, and sap made in an earlier life counts', () => {
  const at = f => kindled(S => { S.sec = 9; S.winters = 3; S.buds = 9; S.blaze = 40; S.fight.g = 5; S.life.made = 1e186; f && f(S); }), edge = f => { const S = at(f); R.pulse(S); return [S.sec, R.atEdge(S)]; };
  assert.deepEqual([edge(), edge(S => S.fight.g = 6), edge(S => S.life.made = 1e184), edge(S => S.winters = 2), edge(S => { S.winters = 0; S.told.tessaly = 1; S.coreSec = 10; })], [[9, true], [10, false], [9, false], [9, false], [9, true]]);
  assert.ok(R.atEdge(at(S => S.life.made = 1e185)), 'exactly enough counts'); const S = at(); assert.ok(!R.winterDue(S) && R.winterCan(S), 'she can still go'); S.fight.g = 6; assert.ok(!R.atEdge(S)); assert.ok(R.winterDue(at(S => S.life.made = 1e184)), 'without the sap the hint is as before');
  const L = at(S => { S.life.sr = 200; S.crew.beds = 20; }); assert.ok(R.doReturn(L)); assert.ok(L.life.made < 1e185 && L.held); Object.assign(L, {sec:9}); assert.ok(R.atEdge(L)); L.fight.g = 6; R.pulse(L); assert.equal(L.sec, 10, 'a return in between costs nothing');
  const T = R.fromSave(all(at(S => { S.sec = 10; S.coreSec = 10; }))); R.pulse(T); assert.ok(T.sec === 10 && !R.hiveLoose(T) && R.scanning(T), 'who was at Tessaly before stays, and the chart begins'); { const b = R.STORY.find(b => b.id === 'tessaly'), has = S => /cut it loose/.test(R.storyText(S, b)); assert.ok(!has(T)); T.fight.g = 6; assert.ok(has(T)); T.fight.g = 0; T.sec = 5; assert.ok(has(T), 'back in the Eddy it stays as told'); }
});
test('the chart: eleven scans, 45 minutes in all, by itself from Tessaly on, away as at play, once, and none in a stray turning', () => {
  assert.deepEqual(R.SCANS.map(x => x.min), [3, 3, 4, 7, 4, 4, 4, 4, 3, 4, 5]); assert.ok(R.SCANS.every((x, i) => i === R.SCAN_ODD - 1 || x.min < R.SCANS[R.SCAN_ODD - 1].min), 'WARDEN takes longest over the anomaly'); assert.equal(R.SCAN_ALL, 45 * 60000); assert.equal(new Set(R.SCANS.map(x => x.name)).size, 11);
  const at = f => far(S => { S.sec = 10; S.fight.g = 6; S.winters = 3; f && f(S); }), done = min => R.scansDone({scan:min * 60000}); assert.deepEqual([0, 2.99, 3, 6, 10, 16.99, 17, 21, 25, 29, 33, 36, 39.99, 40, 44.99, 45].map(done), [0, 0, 1, 2, 3, 3, 4, 5, 6, 7, 8, 9, 9, 10, 10, 11]);
  const a = at(), b = at(); R.advance(a, 1200e3); for (let i = 0; i < 1200; i++) R.advance(b, 1000); assert.deepEqual(all(a), all(b)); assert.ok(Math.abs(a.scan - 1200e3) <= 5000, a.scan);
  R.advance(a, 1600e3); assert.equal(a.scan, R.SCAN_ALL); assert.ok(R.mapped(a) && !R.scanning(a)); const N = at(S => S.sec = 9); N.fight.g = 0; R.pulse(N); assert.equal(N.scan, 0, 'not before Tessaly');
  const E = at(S => { S.scan = 9e5; S.blaze = 40; }); R.doWinter(E); assert.equal(E.scan, 9e5, 'the Eddy keeps it'); R.pulse(E); assert.equal(E.scan, 9e5, 'and it waits for Tessaly');
  { const M = at(S => { S.scan = 17 * 60000 - 1; S.ms = 1; }), ids = () => R.tell(M).map(b => b.id).filter(i => i === 'chart' || i === 'anomaly'); assert.equal(R.SCANS[R.SCAN_ODD - 1].name, 'The bent light'); assert.deepEqual(ids(), ['chart']); M.scan++; assert.deepEqual([ids(), ids()], [['anomaly'], []], 'told with the fourth scan'); const away = f => { const A = at(S => { S.life.made = 1e186; f && f(S); }); R.advance(A, 36e5); return R.tell(A).map(b => b.id).filter(i => /^(chart|anomaly|orbit)$/.test(i)).join(); }; assert.deepEqual([away(), away(S => { S.life.made = 1e206; S.best = 1e206; }), away(S => { S.scan = R.SCAN_ALL; S.told.orbit = 1; })], ['chart,anomaly', 'chart,anomaly,orbit', ''], 'also after an absence that finished them all'); }
  const T = at(S => S.trial = 'roots1'); R.pulse(T); assert.ok(T.scan === 0 && R.mapped(T) && !R.scanning(T));
  const O = orbiter(); assert.ok(R.arrived(O)); O.scan = R.SCAN_ALL - 1; O.trip = {...O.trip, from:0, t:[1, 1, 1, 1, 0]}; O.life.made = R.ORBIT; R.markTrip(O); assert.ok(!R.arrived(O) && !R.madeIt(O)); O.scan++; R.markTrip(O); assert.ok(R.arrived(O) && R.madeIt(O), 'the last mark is the arrival');
});
test('a return leaves the fight and what husks made alone; the Eddy starts both over', () => {
  const S = W9((W, S) => { Object.assign(W, {g:3, st:4, k:2, husk:77, lv:30}); W.up.hook = 10; S.life.sr = 200; S.blaze = 12; S.crew.beds = 10; S.autoHusk = true; }), was = JSON.stringify(S.fight); assert.ok(R.doReturn(S)); assert.equal(JSON.stringify(S.fight), was); assert.ok(R.doWinter(S)); assert.deepEqual(S.fight, R.newGame(0).fight); S.sec = 9; S.ms += 5000; R.pulse(S); assert.equal(S.fight.kills, 0, 'nothing is fought for the time before');
});
test('the fight: time away gives exactly what time played gives, spending or not', () => {
  for (const auto of [true, false]) { const mk = () => W9((W, S) => { S.sec = 10; S.autoHusk = auto; W.up.hook = W.up.plate = W.up.salve = 25; S.life.n[0] = 5; }), a = mk(), b = mk(), c = mk(), T = 2 * HOUR + 777; R.advance(a, T); for (let t = 0; t < T;) { const d = Math.min(T - t, 100); R.advance(b, d); t += d; } for (let t = 0, i = 0; t < T; i++) { const d = Math.min(T - t, 37 + i * 7919 % 4000); R.advance(c, d); t += d; } same(a, b); same(a, c); assert.ok(a.fight.kills > 200 && a.fight.s === 7200, a.fight.kills); }
});

// Feats and the even steps (0.33.0)
test('the first hour: Boughs cost 3 million and Burls 10 billion; always open, no more than 8 minutes before the Bark without a section, a growth, a feat or something made', () => {
  assert.deepEqual([3, 4, 5].map(i => R.growCost(G(), i)), [3e6, 1e10, 1e19]); const S = own(G(), 99, ['roots']), seen = () => [S.sec, S.feats.length, S.mem.tier1 + S.mem.tier2, S.life.b.filter(x => x).length].join(); let was = seen(), last = 0, gap = 0, t = 0;
  for (; S.sec < 2 && t < 7200; t++) { R.advance(S, 1000); if (!R.autoOpen(S)) for (let i = 5; i >= 0; i--) while (!R.growsSelf(S, i) && R.grow(S, i, 1)); if (S.sec) for (let x; (x = nextRoot(S)) && R.graftPts(S) >= 1 && R.graft(S, x.id);); if (seen() !== was) { gap = Math.max(gap, t - last); last = t; was = seen(); } }
  assert.equal(S.sec, 2); assert.ok(t < 46 * 60 && gap < 8 * 60, `${t} ${gap}`); assert.ok(S.feats.length >= 13, S.feats.join());
});
const LIVES = {b:(i, n) => S => { S.life.b[i] = n; }, rings:n => S => { S.life.sr = n; }, made:n => S => { S.life.made = n; }, on:(k, n) => S => { S[k] = n; }};
const MEET = {runner:LIVES.b(1, 1), root10:LIVES.b(0, 10), ring5:LIVES.rings(5), ring10:LIVES.rings(10), root25:LIVES.b(0, 25), sap6:LIVES.made(1e6), bough:LIVES.b(3, 1), ring20:LIVES.rings(20), sap9:LIVES.made(1e9), run25:LIVES.b(1, 25), ring25:LIVES.rings(25), root50:LIVES.b(0, 50), sap12:LIVES.made(1e12), burl:LIVES.b(4, 1), wound10:LIVES.on('wounds', 10), wound40:LIVES.on('wounds', 40), wound80:LIVES.on('wounds', 80), ring40:LIVES.rings(40), crown:LIVES.b(5, 1), root100:LIVES.b(0, 100), flow:S => { S.study.flow = 1; }, crew10:S => { S.crew.beds = 9; S.free = 1; }, return:LIVES.on('returns', 1), fire:LIVES.on('fire', 1),
  ring100:LIVES.rings(100), crew30:S => { S.free = 30; }, fire5:LIVES.on('fire', 5), sap100:LIVES.made(1e100), root500:LIVES.b(0, 500), ring120:LIVES.rings(120), fire10:LIVES.on('fire', 10), crew50:S => { S.crew.beds = 49; S.free = 1; }, blaze1:LIVES.on('blaze', 1), blaze4:LIVES.on('blaze', 4), blaze6:LIVES.on('blaze', 6), crew75:S => { S.free = 75; }, eddy1:LIVES.on('winters', 1), whorl:LIVES.b(6, 1), sap150:LIVES.made(1e150), blaze10:LIVES.on('blaze', 10), eddy3:LIVES.on('winters', 3), blaze15:LIVES.on('blaze', 15), beat100:S => { S.fight.kills = 100; }, sap200:LIVES.made(1e200), root1000:LIVES.b(0, 1000), ground1:S => { S.fight.g = 1; }, ground3:S => { S.fight.g = 3; }, ground6:S => { S.fight.g = 6; }};
// the 24 of 0.45.0, from orbit on: a game in the larger unit
const FAR = R.FEATS.filter(x => x.far).map(x => x.id), wins = n => S => { for (const x of R.TRIALS.slice(0, n)) S.tries[x.id] = {n:1, set:1, ms:1, eddy:1, pay:1, last:1, news:false}; }, high = e => S => { S.best = Math.pow(10, e - 200) / (R.SAP_BIG / 1e200) * 1.0001; }, steps = n => S => { S.buds = n; };
const MEET_FAR = {turn1:wins(1), blaze30:steps(30), sap250:high(250), turn3:wins(3), blaze40:steps(40), turn5:wins(5), sap300:high(300), ring200:LIVES.rings(200), root1500:LIVES.b(0, 1500), blaze50:steps(50), turn10:wins(10), group1:S => { for (const id of ['bark1', 'bark2', 'bark3']) S.tries[id] = {n:1, set:1, ms:1, eddy:1, pay:1, last:1, news:false}; }, sap350:high(350), blaze60:steps(60), pass60:S => { S.sec = 10; S.coreSec = 10; S.won = 6; S.winters = 60; S.buds = 180; }, turn15:wins(15), crew105:S => { S.free = 105; }, sap400:high(400), root2000:LIVES.b(0, 2000), blaze75:steps(75), cut10m:LIVES.on('wounds', 1e7), turn20:wins(20), sap450:high(450), turn23:wins(23)};
test('each feat is met at what its goal says, and at no less', () => {
  assert.deepEqual(ALL.slice(0, 48), Object.keys(MEET)); const of = (id, less) => { const S = G(MEET[id]); if (less) for (const o of [S, S.life]) for (const k of ['wounds', 'returns', 'fire', 'free', 'sr', 'blaze', 'winters']) if (o[k]) o[k]--; if (less) { S.life.made *= .999; S.fight.g = Math.max(0, S.fight.g - 1); S.fight.kills = Math.max(0, S.fight.kills - 1); } if (less) { S.life.b = S.life.b.map(x => Math.max(0, x - 1)); S.study.flow = 0; } R.meetFeats(S); return S.feats; };
  for (const x of R.FEATS.filter(x => !x.far)) { assert.ok(of(x.id).includes(x.id), x.id); assert.ok(!of(x.id, true).includes(x.id), x.id + ' too soon'); const n = /\d+/.exec(x.goal.replace(',', '')); if (n && !/^(sap)/.test(x.id)) assert.equal(+n[0], x.at, x.goal); }
  for (const [id, t] of [['sap6', '1\u00a0M'], ['sap9', '1\u00a0B'], ['sap12', '1\u00a0T']]) { const x = R.FEATS.find(x => x.id === id); assert.ok(x.goal.includes(t + ' sap')); assert.equal(R.fx(x.at), t); }
  for (const [id, t] of [['sap100', '1e100'], ['sap150', '1e150'], ['sap200', '1e200']]) { const x = R.FEATS.find(x => x.id === id); assert.equal(x.goal, `Make ${t} sap in one life`); assert.equal(x.at, +t); }
  const S = G(MEET.root100); R.meetFeats(S); R.meetFeats(S); assert.deepEqual(S.feats, ['root10', 'root25', 'root50', 'root100'], 'once each, all that are due at once');
});
test('the feats after orbit: each met at what its goal says and at no less, in the normal game alone and only once she has been in orbit', () => {
  assert.deepEqual(FAR, Object.keys(MEET_FAR)); assert.deepEqual(FAR, ALL.slice(48)); const mk = (id, f = () => {}) => G(S => { S.big = true; MEET_FAR[id](S); f(S); }), met = S => { R.meetFeats(S); return S.feats; };
  const less = S => { S.best *= .999; S.life.sr--; S.life.b[0]--; S.wounds--; S.free--; S.winters--; S.buds--; delete S.tries[Object.keys(S.tries).pop()]; };
  for (const x of R.FEATS.filter(x => x.far)) {
    assert.ok(met(mk(x.id)).includes(x.id), x.id); assert.ok(!met(mk(x.id, less)).includes(x.id), x.id + ' too soon');
    assert.ok(!met(mk(x.id, S => { S.big = false; })).includes(x.id), x.id + ' before orbit'); assert.ok(!met(mk(x.id, S => { S.trial = 'roots1'; })).includes(x.id), x.id + ' in a turning');
    const n = /\d+/.exec(x.goal.replace(',', '')); if (n && !x.unit && x.id !== 'cut10m') assert.equal(+n[0], x.at, x.goal); if (x.unit) { const S = mk(x.id); assert.ok(x.goal.includes(`1e${x.id.slice(3)} sap`)); assert.equal(R.fmtSap(S, x.at), `1.00e${x.id.slice(3)}`); assert.ok(Math.abs(R.logSap(S, x.at) - +x.id.slice(3)) < 1e-9); }
  }
  assert.equal(R.TRIALS.length, 23); assert.ok(!met(mk('pass60', S => { S.won = 5; })).includes('pass60'), 'only where the count holds'); assert.ok(met(mk('blaze30', S => { S.buds = 0; S.blaze = 30; })).includes('blaze30'), 'the step she stands on counts too');
  const next = (f, n = 48) => { const S = G(S => { S.big = true; S.feats = ALL.slice(0, n); f(S); }); return R.featNext(S).map(x => x.id); }; assert.deepEqual(next(() => {}), FAR.filter(x => x !== 'crew105')); assert.deepEqual(next(S => { S.lone = ['gardens']; }), FAR, 'the 105th K-7 once there is room'); assert.deepEqual([next(S => { S.big = false; }), next(S => { S.trial = 'roots1'; })], [[], []]);
  const done = (n, f = () => {}) => R.featsDone(G(S => { S.big = true; S.feats = ALL.slice(0, n); f(S); })); assert.deepEqual([done(48), done(71), done(72), done(48, S => { S.big = false; }), done(47, S => { S.big = false; }), done(48, S => { S.trial = 'roots1'; }), done(47, S => { S.trial = 'roots1'; })], [false, false, true, true, false, true, false]);
  const S = G(S => { S.big = true; wins(1)(S); S.trial = 'roots1'; }); R.meetFeats(S); assert.deepEqual(S.feats, []); S.trial = ''; R.meetFeats(S); assert.deepEqual(S.feats, ['turn1'], 'the same list, once the game it stands in may meet them');
});
test('feats: each makes all sap the same bit stronger and nothing else, 24 of them \u00d710 as in 0.33.0, 48 \u00d7100, all 72 \u00d71,000, and a pulse meets them', () => {
  const at = n => G(S => { S.sec = 4; S.feats = ALL.slice(0, n); S.life.sr = 30; S.life.n[1] = 5; S.wounds = 80; }); assert.equal(R.featV(at(0)), 1); assert.equal(R.featV(at(24)), 10); assert.equal(R.fx(R.featV(at(1))), '1.1');
  assert.equal(ALL.length, 72); assert.equal(R.featV(at(48)), 100); assert.equal(R.featV(at(72)), 1000); for (let n = 1; n <= 72; n++) assert.ok(Math.abs(R.featV(at(n)) / R.featV(at(n - 1)) - Math.pow(10, 1 / 24)) < 1e-12, n); assert.ok(Math.abs(R.sapMult(at(24)) / R.sapMult(at(0)) - 10) < 1e-9);
  for (const f of [R.echoGain, R.studyGain, R.woundYield, R.tendSpeed, R.pulseSpeed, S => R.makes(S, 1)]) assert.equal(f(at(24)), f(at(0)));
  const S = G(S => S.life.b[1] = 1); R.pulse(S); assert.deepEqual(S.feats, ['runner']); const H = G(S => S.life.b[1] = 1); R.pulse(H, true); assert.deepEqual(H.feats, ['runner'], 'also while buying rests');
});
test('no return and no Eddy takes a feat back', () => { const S = winters(S => { S.feats = ALL.slice(3); S.life.sr = 300; }); assert.ok(R.doReturn(S)); assert.deepEqual(S.feats, ALL.slice(3)); R.doWinter(S); assert.deepEqual(S.feats, ALL.slice(3)); });
test('feats still to come: only those whose growth, section or return is open', () => {
  const next = f => R.featNext(G(f)).map(x => x.id); assert.deepEqual(next(), ['root10', 'ring5', 'ring10', 'root25', 'sap6', 'ring20', 'sap9', 'ring25', 'root50', 'sap12', 'ring40', 'root100']);
  const adds = (f, was = () => {}) => { const a = next(was); return next(f).filter(x => !a.includes(x)); }; assert.deepEqual(adds(S => S.life.b[0] = 1), ['runner', 'run25']); const sec = n => S => { S.sec = n; };
  assert.deepEqual([adds(sec(2), sec(1)), adds(sec(3), sec(2)), adds(sec(4), sec(3)), adds(sec(5), sec(4)), adds(ten, sec(4)), adds(S => S.mem.tier1 = 1), adds(S => S.mem.tier2 = 1), adds(S => S.mem.tier3 = 1)], [['wound10', 'wound40', 'wound80'], ['flow'], ['crew10'], ['fire', 'ring100', 'crew30', 'fire5', 'sap100', 'root500', 'ring120', 'fire10', 'crew50', 'crew75'], ['return'], ['bough'], ['burl'], ['crown']]);
  assert.deepEqual(next(S => { S.sec = 5; ten(S); S.mem.tier1 = S.mem.tier2 = S.mem.tier3 = 1; S.feats = ALL.filter(x => x !== 'fire'); }), ['fire']);
  const past = (...f) => next(S => { S.sec = 5; S.feats = ALL.slice(0, 24); f.forEach(g => g(S)); }), first = past(), lit = S => { S.fire = 10; S.kindled = true; }, more = (f, ...g) => { const a = past(...g); return past(...g, f).filter(x => !a.includes(x)); };
  assert.deepEqual(first, ['ring100', 'crew30', 'fire5', 'sap100', 'root500', 'ring120', 'fire10', 'crew50', 'crew75']); assert.deepEqual(next(S => { S.sec = 4; S.feats = ALL.slice(0, 24); }), [], 'nothing of the fire before the Ember Crown');
  assert.deepEqual([more(lit), more(sec(7), lit), more(S => { S.winters = 1; }, lit, sec(7)), more(S => { S.mem.tier4 = 1; }, lit), more(sec(9), lit, sec(8)), more(S => { S.fight.g = 1; }, lit, sec(9)), more(S => { S.fight.g = 3; }, lit, sec(9), S => { S.fight.g = 1; })],
    [['blaze1', 'blaze4', 'blaze6', 'sap150', 'blaze10', 'blaze15', 'sap200', 'root1000'], ['eddy1'], ['eddy3'], ['whorl'], ['beat100', 'ground1'], ['ground3'], ['ground6']]);
});
test('the words of the feats: names that differ, one short line each, and the lore wording', () => {
  assert.equal(new Set(R.FEATS.map(x => x.name)).size, 72); const used = R.STORY.map(b => b.t).concat(R.SECTIONS.map(x => x.name), R.TRIALS.map(x => x.name)); for (const x of R.FEATS) { assert.ok(x.name.length <= 24 && x.txt.length <= 85 && /\.$/.test(x.txt) && !/\.$/.test(x.goal), x.id); assert.ok(!used.includes(x.name), x.name); assert.ok(!/the Selene|\bdays?\b|\u2014|, not |'/i.test(x.name + x.txt + x.goal), x.id); }
});

test('the feats of 0.44.0: goals in sap hold in the larger unit, and a hive the core keeps cut loose counts as beaten', () => {
  const big = made => { const S = R.newGame(0, true); S.life.made = made / R.SAP_BIG; R.meetFeats(S); return S.feats.filter(x => /^sap\d{3}$/.test(x)); }; assert.deepEqual([big(1e120), big(1.0001e200), big(.999e200)], [['sap100'], ['sap100', 'sap150', 'sap200'], ['sap100', 'sap150']]);
  const S = G(S => { S.fight.g = 6; }); assert.equal(S.fight.kills, 0); R.meetFeats(S); assert.deepEqual(S.feats.filter(x => /beat|ground/.test(x)), ['beat100', 'ground1', 'ground3', 'ground6']);
  const T = G(S => { S.fight.g = 1; }); R.meetFeats(T); assert.deepEqual(T.feats.filter(x => /beat|ground/.test(x)), ['beat100', 'ground1']);
  const of = f => { const S = G(f); R.meetFeats(S); return S.feats; }; assert.deepEqual([of(S => { S.buds = 6; }), of(S => { S.won = 3; }), of(S => { S.best = 1e150; })], [['fire5', 'fire10', 'blaze1', 'blaze4', 'blaze6'], ['beat100', 'ground1', 'ground3'], ['sap100', 'sap150']], 'what the Eddy has taken but the save still knows');
});
test('the feats still to come are kept for one game at a time: two games in turn, and a list put in place of another, each meet their own', () => {
  const A = G(S => { S.life.b[1] = 1; }), B = G(S => { S.life.b[0] = 10; }); R.meetFeats(A); R.meetFeats(B); assert.deepEqual([A.feats, B.feats], [['runner'], ['root10']]); A.life.b[0] = 25; R.meetFeats(A); R.meetFeats(B); assert.deepEqual([A.feats, B.feats], [['runner', 'root10', 'root25'], ['root10']]);
  A.feats = ['ring5', 'runner', 'fire']; R.meetFeats(A); assert.deepEqual(A.feats, ['ring5', 'runner', 'fire', 'root10', 'root25']); R.meetFeats(A); assert.equal(A.feats.length, 5); A.feats.pop(); R.meetFeats(A); assert.equal(A.feats[4], 'root25', 'one taken out is met anew');
});
test('the Ember Crown says nothing a finished group makes untrue', () => { const x = R.STORY.find(b => b.id === 'ember').x; assert.ok(!/pulse count once more/.test(x) && /<b>[^<]*every pulse count[^<]*<\/b>/.test(x)); });

// Things left alone (0.35.0, owner's picks "Small" and "B. Story", 2026-12-24). Measurements and scripts: voyages/ in the shared folder
const back = (lock, f) => { const S = orbiter(S => { S.told.orbit = 1; S.won = 6; f && f(S); }); R.doWinter(S); for (const x of R.BARK) S.bark[x.id] = 0; for (const x of R.STUDIES) S.study[x.id] = 0; S.trip.open = true; if (lock) assert.ok(R.wardLock(S, lock)); return S; };   // a time through that began under a build from before 0.38.0
const arrive = S => { Object.assign(S, {sec:10, fire:10, kindled:true, codes:R.CODES_P, wounds:R.HULL}); S.fight.g = R.GROUNDS.length; S.life.made = R.ORBIT; S.ms += 5000; R.pulse(S); return S; };
test('left alone: only in a time through that began after orbit and before the challenges, only with the page unused all the way, and once; the lock then lifts itself', () => {
  for (const x of R.LONE) { const S = back(x.id); S.trip.rooted = x.id !== 'roots'; S.bark.sinew = +(x.id !== 'bark'); S.study.tempo = +(x.id !== 'mind'); S.mem.pulse = +(x.id !== 'grafts'); S.crew.desk = +(x.id !== 'gardens'); arrive(S); assert.deepEqual(S.trip.left, [x.id]); assert.deepEqual([S.lone, S.lock], [[x.id], ''], x.id); assert.ok(!R.wardLock(S, x.id), 'done is done'); R.pulse(S); assert.equal(S.lone.length, 1); }
  const A = arrive(back()); assert.equal(A.lone.length, 5, 'also without a lock'); const B = back(); B.trip.open = false; assert.deepEqual(arrive(B).lone, []);
  const C = back(); C.bark.resin = C.study.flow = C.mem.sap = C.crew.beds = 1; C.trip.rooted = true; const D = arrive(C); assert.deepEqual(D.lone, []); D.bark.resin = D.study.flow = D.mem.sap = D.crew.beds = 0; D.trip.rooted = false; R.pulse(D); assert.deepEqual(D.lone, [], 'what counts is the moment of orbit');
  const first = orbiter(S => S.best = 1); R.doWinter(first); assert.ok(!first.trip.open && !R.loneOpen(first) && !R.wardLock(first, 'bark'), 'nothing before orbit');
  const now = orbiter(S => { S.told.orbit = 1; S.trip.open = true; S.lock = 'bark'; }); R.doWinter(now); assert.ok(!now.trip.open && now.lock === '' && !R.loneOpen(now) && !R.wardLock(now, 'bark'), 'a time through that begins now has none'); assert.deepEqual(arrive(now).lone, []);
});
test('the goals are open only in a time through that began with them, until orbit; in one they can be done or lost until orbit, those not yet done', () => {
  const open = f => R.loneOpen(orbiter(f)); assert.deepEqual([open(), open(S => S.best = 1), open(S => { S.told.orbit = 1; S.sec = 4; }), open(S => { S.sec = 4; S.lone = ['bark']; }), open(S => { S.sec = 4; S.trip.open = true; })], [false, false, false, false, true]);
  const S = back(); assert.ok(R.loneOn(S, 'bark')); S.lone = ['bark']; assert.deepEqual([R.loneOn(S, 'bark'), R.loneOn(S, 'roots')], [false, true]); S.trip.t[4] = 5; assert.ok(!R.loneOn(S, 'roots')); S.trip.t[4] = 0; S.trip.open = false; assert.ok(!R.loneOn(S, 'roots'));
});
test('orbit again needs all three in this time through: Tessaly, the hive cut loose, and the sap in one life, also an earlier one', () => {
  const at = f => { const S = back(); Object.assign(S, {sec:10, fire:10, kindled:true, wounds:R.HULL}); S.fight.g = 6; S.life.made = R.ORBIT; f(S); S.ms += 5000; R.pulse(S); return R.madeIt(S); };
  assert.deepEqual([at(() => {}), at(S => { S.sec = 5; S.kindled = false; S.codes = 0; }), at(S => S.fight.g = 5), at(S => S.life.made = R.ORBIT * .99), at(S => { S.life.made = 0; S.trip.sap = true; })], [true, false, false, false, true]);
});
test('each page is used by its own spending: one root point, one thing made, a study point, one memory; and what the lock leaves open', () => {
  const mk = lock => { const S = back(lock); Object.assign(S, {sec:5, dead:1e9, echoes:1e9, wounds:R.HULL, returns:1}); S.free = 20; S.life.sr = 90; S.life.pts = 100; return S; };
  const use = {roots:S => R.graft(S, 'deep'), bark:S => R.mendBuy(S, 'resin'), mind:S => R.choose(S, 'flow'), grafts:S => R.remember(S, 'sap'), gardens:S => R.postK7(S, 'beds')};
  for (const id in use) { const S = mk(); assert.ok(R.whole(S, id)); assert.ok(use[id](S), id); assert.deepEqual(R.LONE.map(x => R.whole(S, x.id)), R.LONE.map(x => x.id !== id), id);
    const L = mk(id); assert.ok(!use[id](L), id + ' is shut'); assert.ok(R.whole(L, id)); for (const o in use) if (o !== id) assert.ok(use[o](L), o + ' stays open'); }
  const S = mk('roots'); R.graft(S, 'deep'); S.trip.rooted = false; R.wardLock(S, ''); R.graft(S, 'deep'); assert.ok(S.trip.rooted); R.clearGrafts(S); assert.ok(!R.whole(S, 'roots'), 'taking it back does not undo it'); S.lock = 'roots'; S.life.graft.deep = 1; S.life.order = ['deep']; assert.ok(!R.clearGrafts(S)); assert.equal(R.graftPts(S), 0);
});
test('under ward-lock nothing spends itself, and lifting it lets everything go on', () => {
  const mk = lock => { const S = back(lock); Object.assign(S, {sec:6, fire:10, kindled:true, wounds:R.HULL, dead:1e15, echoes:1e15, returns:2, autoGraft:true, autoBark:true, autoMem:true, autoRet:true, move:true, share:true, plan:Array(50).fill('deep'), postPlan:'01'}); S.free = 20; S.life.sr = 90; S.life.pts = 1e6; return S; };
  for (const {id} of R.LONE) { const S = mk(id); R.advance(S, 600e3); assert.ok(R.whole(S, id), id); assert.equal(S.returns > 2, id !== 'grafts', 'returns rest with the echoes'); if (id === 'roots') { R.layRoots(S); assert.ok(R.whole(S, id)); }
    if (id === 'grafts') { S.life.sr = 200; assert.ok(R.canReturn(S) && R.doReturn(S) > 0 && R.whole(S, id), 'she may still return by hand'); } if (id === 'mind') assert.ok(S.life.pts > 1e6 || S.returns > 2, 'points gather'); if (id === 'bark') assert.ok(S.dead > 1e15);
    assert.ok(R.wardLock(S, '')); R.advance(S, 600e3); assert.ok(!R.whole(S, id), id + ' goes on'); }
  const S = mk('bark'); for (const x of ['mind', 'nothing', 'constructor']) assert.ok(!R.wardLock(S, x)); assert.equal(S.lock, 'bark', 'one at a time'); S.lock = ''; assert.ok(!R.wardLock(S, 'constructor'));
});
const FARS = {sap:4e21, gain:3000, study:2500, warm:16, resin:1.5e7, knife:1600, marrow:28, ledger:7, cradle:4, kiln:6, flow:2.5e12, form:35, recall:250, grain:700, nurse:4, hearth:9};
test('the rewards: 3 more levels on the Bark and of memories, 1 of studies, on to clean numbers, only once their page was left alone; a tenth more for every level of a root', () => {
  const far = [R.MEMORY, R.BARK, R.STUDIES, R.GRAFTS].flat().filter(x => x.more); assert.deepEqual(far.map(x => x.id).sort(), Object.keys(FARS).sort());
  for (const x of far) { assert.equal(x.more, x.lone === 'mind' ? 1 : 3); assert.equal(R.lvl(x.id, x.max + x.more), FARS[x.id], x.id); for (let l = x.max; l < x.max + x.more; l++) assert.ok(R.lvl(x.id, l + 1) > R.lvl(x.id, l)); if (x.more === 3) assert.ok(Math.abs(R.lvl(x.id, x.max + 1) / x.end - Math.cbrt(x.far / x.end)) < 1e-9); }
  const top = lone => { const S = G(S => { S.sec = 10; S.kindled = true; S.fire = 10; S.crew.beds = 99; S.wounds = R.HULL; S.returns = 1; S.lone = lone; S.move = true; for (const x of R.BARK) if (x.last) S.bark[x.id] = 1; }); for (let i = 0; i < 80; i++) { S.dead = S.echoes = S.life.pts = 1e60; for (const x of R.BARK) if (!x.last) R.mendBuy(S, x.id); R.spendEchoes(S); R.studyFlow(S, 99); } return S; };
  const none = top([]), all4 = top(['roots', 'bark', 'mind', 'grafts']); for (const [l, k] of [[R.MEMORY, 'mem'], [R.BARK, 'bark'], [R.STUDIES, 'study']]) for (const x of l) if (!x.open && !x.last) { assert.equal(none[k][x.id], x.max, x.id); assert.equal(all4[k][x.id], x.max + (x.more || 0), x.id); }
  assert.ok(R.barkFull(all4)); all4.bark.kiln--; assert.ok(!R.barkFull(all4)); assert.equal(R.barkNext({...none, dead:1e60}).last, true); { const S = top(['bark']); S.bark.resin = 62; S.dead = R.BARK[0].cost[62]; assert.equal(R.barkNext(S).id, 'resin'); }
  const S = G(S => { for (const x of R.GRAFTS) S.life.graft[x.id] = 7; }), D = {...S, lone:['roots']}; for (const x of R.GRAFTS) { const a = R.graftV(S, x.id), b = R.graftV(D, x.id); assert.ok(Math.abs(b - (x.add || x.esc ? 1 + (a - 1) * 1.1 : a ** 1.1)) < 1e-9, x.id); }
  const v = R.allV(S), w = R.allV(D); assert.ok(Math.abs(w / v - R.graftV(D, 'draught') / R.graftV(S, 'draught') * R.graftV(D, 'below') / R.graftV(S, 'below')) < 1e-9 && w > v && R.allV(S) === v, 'and what is kept between two pulses follows');
});
test('practised grounds: what was won once goes 5 times as fast, the first ground never won at one blow a second, away as at play', () => {
  const at = (g, won) => { const S = orbiter(S => { S.fight.g = g; S.won = won; S.autoHusk = false; S.fight.s = Math.floor(S.ms / 1000); S.life.n = S.life.n.map(() => 0); }); S.ms += 1000; return S; };
  const slow = at(1, 1), fast = at(1, 2), five = at(1, 1); R.watch(slow); R.watch(fast); for (let i = 0; i < 5; i++) R.watchTick(five); assert.ok(!R.practised(slow) && R.practised(fast)); assert.deepEqual(fast.fight.eh, five.fight.eh); assert.ok(slow.fight.eh > fast.fight.eh);
  const E = at(1, 2); Object.assign(E.fight, {st:19, k:9, eh:.001, hp:1e30}); R.watch(E); assert.deepEqual([E.fight.g, E.fight.st, E.fight.k, E.fight.eh, E.won], [2, 0, 0, 0, 2], 'the second in which it is won ends there');
  const N = at(2, 2); Object.assign(N.fight, {st:19, k:9, eh:.001}); R.watch(N); assert.equal(N.won, 3, 'the furthest is kept'); R.doWinter(N); assert.equal(N.won, 3); assert.ok(!R.practised(N), 'not before there is a watch');
  const a = back(), b = back(); for (const S of [a, b]) Object.assign(S, {sec:9, kindled:true, fire:10, wounds:R.HULL}); R.advance(a, 600e3); for (let i = 0; i < 600; i++) R.advance(b, 1000); assert.deepEqual(all(a), all(b)); assert.ok(a.fight.kills > 0);
});
test('the tally: each mark once, in ms from the start of the time through, the quickest beside it, the last 20 kept', () => {
  const S = back(), t0 = S.trip.from; assert.equal(t0, S.ms); assert.deepEqual([S.trip.n, S.trip.t, S.trips], [4, [0, 0, 0, 0, 0], []], 'the one before was not timed'); S.sec = 5; S.ms += 7000; R.markTrip(S); S.ms += 1000; R.markTrip(S); assert.deepEqual(S.trip.t, [7000, 0, 0, 0, 0]);
  arrive(S); assert.deepEqual(S.trip.t, [7000, 13000, 13000, 13000, 13000]); assert.deepEqual(S.fast, S.trip.t); S.blaze = 1; R.doWinter(S); assert.deepEqual(S.trips.map(x => [x.n, x.t]), [[4, [7000, 13000, 13000, 13000, 13000]]]); arrive(S); assert.deepEqual([S.trip.n, S.fast], [5, [5000, 5000, 5000, 5000, 5000]]); S.blaze = 1; R.doWinter(S); S.ms += 90000; arrive(S); assert.deepEqual(S.fast, [5000, 5000, 5000, 5000, 5000], 'a slower one changes no best');
  for (let i = 0; i < 25; i++) { Object.assign(S, {sec:7, kindled:true, fire:10, blaze:1}); R.doWinter(S); } assert.deepEqual([S.trips.length, S.trips[0].n], [20, 30]); const N = R.newGame(0); N.sec = 5; R.markTrip(N); assert.deepEqual([N.trip.t, N.fast], [[0, 0, 0, 0, 0], [0, 0, 0, 0, 0]], 'the first building of her is no time through');
});

// K-7s left alone, and what the tally tells besides the marks (0.36.0, owner's picks "1" and "A. Empty posts", 2026-12-24). Scripts: next-finds/ in the shared folder
test('the posts left alone: K-7s grow and wait under ward-lock, count for returns and the fire, and the order stands', () => {
  const S = back('gardens', S => { S.share = true; S.postPlan = '1'.repeat(30); }); Object.assign(S, {sec:9, fire:10, kindled:true, codes:R.CODES_P, wounds:R.HULL}); S.free = 11; S.tp = 1e9; R.pulse(S); assert.deepEqual([S.free, R.crewAll(S), R.whole(S, 'gardens')], [12, 12, true]);
  assert.ok(R.retOpen(S) && R.fireK7(S) > 1.7 && R.k7All(S) > 1); assert.ok(!R.postK7(S, 'beds')); S.life.sr = 200; assert.ok(R.doReturn(S)); assert.equal(S.postPlan, '1'.repeat(30));
  S.share = false; R.wardLock(S, ''); S.tp = 0; R.pulse(S); assert.ok(R.whole(S, 'gardens') && S.free === 12, 'with the switch off they go on waiting'); S.lock = 'gardens'; assert.ok(R.shareOut(S)); R.pulse(S); assert.equal(S.free, 12); R.wardLock(S, ''); S.tp = 0; R.pulse(S); assert.deepEqual([S.free, S.crew.beds, R.whole(S, 'gardens')], [0, 12, false], 'lifted: whoever waits goes to work');
  const F = back('gardens', S => { S.share = true; S.postPlan = '0'.repeat(99); }); F.sec = 9; F.free = 99; F.lock = ''; R.pulse(F); assert.equal(F.free, 0, 'also when no more can grow');
  const M = back('gardens', S => { S.share = true; S.postPlan = '0'.repeat(99); }); M.free = 99; arrive(M); assert.deepEqual([M.lone, M.lock, M.trip.left], [['roots', 'bark', 'mind', 'grafts', 'gardens'], '', ['roots', 'bark', 'mind', 'grafts', 'gardens']]); R.pulse(M); assert.ok(M.free === 0 && M.trip.left.includes('gardens') && !R.whole(M, 'gardens'), 'met: they go to work, and it stays met');
});
test('the reward: 105 K-7s in place of 99, for the warmth, for everything and for Nurse logs', () => {
  const at = (n, lone) => far(S => { S.sec = 9; S.lone = lone; for (const k in S.crew) S.crew[k] = 0; S.free = 0; S.crew.beds = n; S.tp = 1e9; }), grown = (n, lone) => { const S = at(n, lone); R.pulse(S); return R.crewAll(S); };
  assert.deepEqual([R.crewMax(at(0, [])), R.crewMax(at(0, ['bark'])), R.crewMax(at(0, ['gardens']))], [99, 99, 105]); assert.deepEqual([grown(99, []), grown(99, ['gardens']), grown(104, ['gardens']), grown(105, ['gardens'])], [99, 100, 105, 105]);
  assert.equal(R.k7All(at(99, ['gardens'])), 3); assert.ok(Math.abs(R.k7All(at(105, ['gardens'])) - (1 + 2 * 105 * 106 / 9900)) < 1e-9); assert.deepEqual([R.barkDone(at(99, []), 'log'), R.barkDone(at(99, ['gardens']), 'log'), R.barkDone(at(105, ['gardens']), 'log')], [true, false, true]);
});
test('what a time through has come to: how long, returns, the fire, core memories, best sap of its lives, K-7s, falls, what was left alone', () => {
  const S = back(), t0 = S.ms; S.life.made = 5e7; S.ms += 1000; R.markTrip(S); S.life.made = 3e7; R.markTrip(S); assert.equal(S.trip.best, 5e7); assert.ok(!('left' in S.trip) && !('left' in R.tripStats(S)), 'not known before orbit');
  Object.assign(S, {sec:7, fire:10, kindled:true, blaze:14, rise:6}); S.coreSec = 10; S.crew.beds = 40; S.free = 3; S.fight.falls = 2; S.trip.best = 1.23456e150; S.trip.left = ['bark']; S.ms = t0 + 9e6; const b = R.winterGain(S); assert.ok(b > 0); R.doWinter(S);
  assert.deepEqual(S.trips[0], {n:4, t:[1000, 0, 0, 0, 0].map((x, i) => S.trips[0].t[i]), s:{ms:9e6, ret:6, step:14, set:b, best:1.23e150, k7:43, falls:2, left:['bark']}}); assert.deepEqual([S.trip.best, 'left' in S.trip, R.tripStats(S).ms], [0, false, 0]);
  const O = back(); O.trip.open = false; arrive(O); assert.ok(R.madeIt(O) && !('left' in O.trip), 'before the goals nothing could be left alone');
});
test('the list of things left alone and its fifth line are told to nobody any more, and who was told keeps the entries', () => {
  const S = arrive(back()), told = R.tell(S).map(b => b.id); assert.ok(!told.includes('lone') && !told.includes('fifth')); S.log.push('lone', 'fifth'); assert.deepEqual(R.fromSave(all(S)).log.slice(-2), ['lone', 'fifth']);
});
// Sap in a larger unit from orbit on (0.37.0)
const real = S => { const o = all(S), u = R.sapU(S); for (const [x, k] of [[o, 'best'], [o, 'sapAll'], [o.life, 'sap'], [o.life, 'made'], [o.trip, 'best'], ...o.hist.map(h => [h, 'sap'])]) x[k] *= u; delete o.big; delete o.v; delete o.trips; delete o.scan; return o; };
const orbit = f => G(S => { S.sec = 10; S.fire = 10; S.kindled = true; S.winters = 3; S.blaze = 12; S.wounds = 80; S.codes = R.CODES_P; S.won = S.fight.g = R.GROUNDS.length; S.scan = R.SCAN_ALL; S.life.made = S.best = S.sapAll = 1e205; S.life.sap = 1e204; S.life.n[0] = 1e90; S.life.sr = 90; S.trip.best = 1e205; S.told.tessaly = 1; f && f(S); });
test('in orbit, and only then, a game counts its sap in the larger unit, on the pulse that brings her there', () => {
  assert.ok(Math.log2(R.SAP_BIG) % 1 === 0 && R.SAP_BIG >= 1e300, 'a power of two, with room up to 1e600');
  for (const f of [S => S.fight.g--, S => { S.best = S.life.made = 1e204; S.life.n[0] = 0; }, S => { S.sec = 9; S.winters = 0; }]) { const S = orbit(f); R.pulse(S); assert.ok(!S.big && R.sapU(S) === 1 && all(S).v === 2); }
  const S = orbit(), sap = S.life.sap; S.hist = [{n:1, e:1, r:1, ms:1, sap:3e190}]; S.trips = [{n:2, t:[], s:{best:4e180}}, {n:1, t:[]}]; S.life.n[0] = 0; R.pulse(S); assert.ok(S.big && all(S).v === 7);
  const is = (x, y) => assert.ok(Math.abs(x * R.SAP_BIG / y - 1) < 1e-12, x + ' ' + y); is(S.best, 1e205); is(S.sapAll, 1e205); is(S.life.made, 1e205); is(S.trip.best, 1e205); is(S.hist[0].sap, 3e190); is(S.trips[0].s.best, 4e180); assert.ok(S.life.sap > 0 && S.life.sap * R.SAP_BIG <= sap); const best = S.best; R.bigSap(S); assert.equal(S.best, best, 'only once');
});
test('to the last digit the game plays the same in either unit, a new time through the Eddy too', () => {
  const plumb = R.GRAFTS.find(x => x.id === 'below'), sum = R.STUDIES.find(x => x.id === 'sum'); plumb.sec = sum.sec = 99; try {   // the Plumb root and The remainder are there in the larger unit alone, so they stay shut here
  for (const back of [false, true]) {   // the fight has only begun, so neither game changes its unit by itself. All feats are met, because those after orbit wait for the larger unit
    const mk = () => orbit(S => { S.feats = ALL.slice(); S.fight.g = 0; S.autoGraft = S.autoBark = S.autoMem = S.autoRet = S.share = true; S.lone = ['bark', 'gardens']; S.life.sr = 120; S.crew.beds = 12; }), a = mk(), b = mk();
    R.bigSap(b); if (back) for (const S of [a, b]) { S.blaze = 30; R.doWinter(S); R.coreShare(S); } assert.ok(b.big && !a.big, 'the Eddy leaves it'); if (back) assert.equal(b.life.sap * R.SAP_BIG, 10);
    for (let i = 0; i < 3000; i++) { R.pulse(a); R.pulse(b); if (i === 1500) for (const S of [a, b]) R.doReturn(S); if (i % 100 === 0) assert.deepEqual(real(b), real(a), 'pulse ' + i); }
    assert.ok(!a.big && b.life.made > 0 && (back ? a.sec >= 4 : a.returns > 0), 'it got somewhere: ' + a.sec + ' ' + a.returns); assert.equal(R.makes(b, 0) * R.SAP_BIG, R.makes(a, 0)); assert.equal(R.makes(b, 1), R.makes(a, 1));
  }
  } finally { delete plumb.sec; delete sum.sec; }
});
test('prices, rings and the numbers on the screen go on past what a number holds', () => {
  const B = G(S => { S.big = true; }), near = (x, y, w) => assert.ok(Math.abs(x - y) < 1e-7, w + ' ' + x + ' ' + y), L = x => Math.log10(x) + Math.log10(R.SAP_BIG);
  R.GROWTHS.forEach((g, i) => { for (const l of [0, 5, 400, 720]) { B.life.b[i] = l; near(L(R.growCost(B, i)), Math.log10(g.base) + l * Math.log10(g.g), g.id + ' ' + l); } }); B.life.b[0] = 2935; near(L(R.growCost(B, 0)), 1 + 2935 * Math.log10(1.6), 'the last Rootlet there is room for'); B.life.b[0] = 0;
  for (const k of [0, 1, 100, 179, 180, 181, 182, 190, 215]) near(L(R.sapReq(B, k)), Math.log10(50) + k * Math.log10(8) + k * k * Math.log10(1.02), 'sap ring ' + k);
  const S = G(), at = (G, x) => R.fmtSap(G, x), u = x => x / R.SAP_BIG; for (const x of [0, 7, 10, 999, 12345, 5e8, 1e13, 1e36, 1.23e150, 1e200, 9.99e204, 1e205, 1.32e231, 9.996e299]) assert.equal(at(B, u(x)), at(S, x), 'reads the same: ' + x);
  assert.deepEqual([at(B, 1e200), at(B, 1e300)], ['1.33e500', '1.33e600']); assert.equal(at(B, Infinity), '\u221e', 'what one pulse would bring at the very end'); const p = 1e200 / (R.SAP_BIG / 1e300); assert.deepEqual([at(B, p * 1.000001), at(B, p * 9.99), at(B, p * 10.00001)], ['1.00e500', '9.99e500', '1.00e501']);
  for (const x of [0, 10, 1e150, 1e250]) near(R.logSap(B, u(x)), Math.log10(1 + x), 'bar'); near(R.logSap(B, 1e200), 200 + Math.log10(R.SAP_BIG), 'bar');
});
test('sap ends at 1.3e600 in the larger unit, and nothing breaks there', () => {
  const S = orbit(S => { S.told.orbit = 1; S.core.sap = S.core.all = 99; S.core.grow = 99; S.blaze = R.BLAZE_MAX; S.life.n = S.life.n.map(() => 1e290); S.life.b[0] = 2930; S.autoGraft = true; }); own(S, 5); R.advance(S, 60000);
  assert.ok(S.big && S.best === 1e300 && S.life.made === 1e300 && S.sapAll === 1e300 && S.life.b[0] > 2930 && S.life.b[0] < 2940); assert.deepEqual(R.holes(S), []); assert.ok(R.rings(S) > 200); assert.deepEqual(all(R.fromSave(all(S))), all(S), 'a save of it comes back whole'); assert.match(R.fmtSap(S, R.pulseN(S) * R.makes(S, 0)), /^(\u221e|\d\.\d\de\d+)$/);
  { const T = orbit(S => { S.told.orbit = 1; S.trip.from = 0; S.trip.best = 1.239999e210; S.life.n[0] = 0; }); R.pulse(T); const want = R.fmtSap(T, T.trip.best); R.doWinter(T); assert.equal(want, '1.23e210'); assert.equal(R.fmtSap(T, T.trips[0].s.best), want, 'the tally says what the trip said'); }
});
// Challenges played as a fresh game beside the normal one (0.38.0)
const won = (n = 1, set = 10) => ({n, set, ms:5000, eddy:1, pay:set, last:5000, news:false});
const before = (S, id) => { const x = R.TRIALS.find(y => y.id === id); for (const k of x.needs) { before(S, k); S.tries[k] = S.tries[k] || won(); } };   // what has to be won before it, and before that
const begun = (id, f) => { const S = orbiter(S => { S.told.orbit = 1; S.pts = 7; S.core.sap = 9; f && f(S); before(S, id); }); assert.ok(R.beginTrial(S, id)); return S; };
const lateIn = S => Object.assign(S, {sec:9, fire:10, kindled:true, codes:R.CODES_P, wounds:R.HULL, returns:3});
const finish = S => { lateIn(S); S.sec = 10; S.fight.g = R.GROUNDS.length; S.life.made = R.ORBIT; R.advance(S, 5000); return S; };
test('what a won turning pays places itself at home under an order, and waits for the hand without one', () => {   // 0.95.0
  const at = by => { const S = finish(begun('roots1', S => { S.eddyBy = by; })); assert.equal(S.trial, ''); return !!R.coreNext(S); }; assert.deepEqual([at(0), at(10)], [true, false]);
});
test('a challenge is a new game to the last field, and the normal game rests beside it whole', () => {
  for (const x of R.TRIALS) {
    const N = orbiter(S => { S.told.orbit = 1; S.core.sap = 9; S.bank = 5000; S.at = 77; before(S, x.id); }), was = {...all(R.fromSave(all(N))), bank:0}, same = N; assert.ok(R.beginTrial(N, x.id)); assert.equal(N, same);
    const fresh = all(R.newGame(77)), now = all(N); assert.deepEqual([now.trial, now.beside.length, now.v], [x.id, 1, x.page ? x.round > 1 ? 5 : 4 : 6]); for (const k of ['trial', 'beside', 'tries', 'v']) delete now[k]; delete fresh.v; assert.equal(now.lean, 'tend', 'the last answer, K-7s at first'); delete now.lean; fresh.bank = 5000; if (x.id.startsWith('all')) { for (const k of IDS) { fresh.au[k] = 1; if (FLAG[k]) fresh[FLAG[k]] = true; } } assert.deepEqual(now, fresh, x.id);   // nothing comes along but the store of time, which is one for both, and with the first five won the automations
    { const rest = JSON.stringify(N.beside[0]); assert.deepEqual(R.fromSave(N.beside[0], true), R.fromSave(was)); R.advance(N, 3600e3); assert.equal(JSON.stringify(N.beside[0]), rest, 'nothing moves on in it'); }
    assert.equal(R.mainOf(N), N.beside[0]); assert.ok(R.changeGame(N)); assert.equal(N.trial, ''); assert.equal(R.mainOf(N), N, 'the normal game, also with a challenge beside it'); const back = all(N), c = back.beside[0]; delete back.beside; if (!x.needs.length) delete back.tries; assert.deepEqual({...back, v:was.v}, was, 'and it goes on as it was'); assert.deepEqual([c.trial, c.ms], [x.id, 3600e3]);
    assert.ok(R.changeGame(N)); assert.deepEqual([N.trial, N.ms, N.beside.length], [x.id, 3600e3, 1]);
  }
});
const inside = (f, tries = {mind1:won()}) => { const S = own(begun('bark1', S => { S.tries = tries; S.autoHusk = false; })); Object.assign(S, {sec:7, fire:10, kindled:true, blaze:14}); f && f(S); return S; };
test('the Eddy goes by itself inside a turning once that was bought there, not at home once Tessaly was reached, and as the hand would', () => {
  const on = S => { S.autoEddy = true; }, one = S => { R.advance(S, R.pulseMs(S)); return S.winters; };
  assert.deepEqual([inside(on), inside(), inside(on, {}), inside(S => { on(S); S.blaze = 2; })].map(one), [1, 0, 1, 0], 'on, off, nothing won yet, no good time'); assert.equal(one(inside(S => { on(S); S.au.eddy = 0; })), 0, 'not bought there');
  { const S = orbiter(S => { S.tries = {mind1:won()}; S.autoEddy = true; }); assert.ok(R.winterDue(S)); R.advance(S, 3600e3); assert.equal(S.winters, 3, 'at home it stays a choice'); }
  { const S = inside(on); R.advance(S, R.pulseMs(S), true); assert.equal(S.winters, 0, 'not while automation is held'); }
  { const a = inside(on), b = inside(), n = R.winterGain(b); one(a); one(b); assert.equal(R.winterGain(b), n); assert.ok(R.doWinter(b)); R.coreShare(b); b.autoEddy = true; assert.deepEqual(all(a), all(b), 'the same as by hand on that pulse'); assert.equal(R.coreNext(a), null); assert.ok(R.coreSum(a) > 0); }
  { const S = inside(S => { on(S); S.autoRet = true; S.crew.beds = 10; S.life.sr = 200; }); assert.ok(R.canReturn(S)); one(S); assert.deepEqual([S.winters, S.returns], [1, 0], 'before a return'); }
  { const o = all(inside(S => { on(S); S.autoHusk = true; S.life.n[0] = 5; })), a = R.fromSave(o), b = R.fromSave(o), T = 1800e3 + 777; R.advance(a, T); for (let t = 0; t < T;) { const d = Math.min(100, T - t); R.advance(b, d); t += d; } assert.deepEqual(all(a), all(b), 'time away equals time played'); }
});
// 0.57.0, owner's pick "Roots switch and the Eddy" (2026-12-26)
test('Roots place themselves with their automation, at home and in a turning, and only while its switch is on', () => {
  for (const S of [G(S => { S.sec = 1; }), own(begun('bark1'))]) { S.sec = 1; S.autoGraft = false; S.plan = Array(9).fill('deep'); S.life.sr = 6; S.life.pr = 0; const n = Math.floor(R.graftPts(S)); assert.ok(n > 0); R.pulse(S); assert.equal(S.life.order.length, 0, 'switched off'); S.autoGraft = true; R.pulse(S); assert.equal(S.life.order.length, n); S.au.roots = 0; R.clearGrafts(S); R.pulse(S); assert.equal(S.life.order.length, 0, 'not bought'); }
});
test('on the way to Tessaly the Eddy goes by itself in the normal game too, once its switch is on, and never after', () => {
  const at = f => G(S => { Object.assign(S, {sec:7, fire:10, kindled:true, blaze:14, autoEddy:true}); f && f(S); }), one = S => { const n = S.winters; R.advance(S, R.pulseMs(S)); return S.winters - n; };
  assert.deepEqual([at(), at(S => { S.autoEddy = false; }), at(S => { S.blaze = 2; }), at(S => { S.coreSec = 10; })].map(one), [1, 0, 0, 0], 'on, off, no good time, Tessaly reached once');
  { const S = orbiter(S => { S.told.orbit = 1; S.autoEddy = true; S.blaze = 40; }); assert.ok(R.winterDue(S) && R.winterGain(S) > 0 && !R.homeSelf(S) && !R.eddySelf(S)); assert.equal(one(S), 0, 'in orbit neither, though the time is good'); }
  { const S = at(); R.advance(S, R.pulseMs(S), true); assert.equal(S.winters, 0, 'not while automation is held'); }
  { const a = at(), b = at(S => { S.autoEddy = false; }); one(a); one(b); assert.ok(R.doWinter(b)); R.coreShare(b); b.autoEddy = true; assert.deepEqual(all(a), all(b), 'the same as by hand on that pulse'); assert.ok(!R.coreNext(a) && R.coreSum(a) > 0 && a.autoEddy); assert.ok(R.homeSelf(a), 'the switch stays in reach before the Long Dark'); }
  assert.deepEqual([6, 7, 9].map(k => R.homeSelf(at(S => { S.sec = k; }))), [false, true, true]); { const T = R.fromSave(all(at())); assert.ok(T.autoEddy); }
  const T = begun('bark1'); assert.ok(!R.homeSelf(T) && !T.autoEddy); T.autoEddy = true; Object.assign(T, {sec:7, fire:10, kindled:true, blaze:14}); assert.equal(one(T), 0, 'nothing of it in the first turning');
});
test('the story names an automation where it is sold, in a turning as at home, and winter1 tells of the Runner once growths grow by themselves', () => {
  const say = (id, S) => R.storyText(S, R.STORY.find(b => b.id === id)), h = R.newGame(0), t = begun('gardens1'), past = orbiter(), sells = /<b>Grafts<\/b>, <b>Automation<\/b>/;
  for (const S of [h, t]) { assert.match(say('ret1', S), /<b>Automation<\/b>/); for (const k of ['winter', 'watch']) assert.match(say(k, S), sells, k); for (const b of R.STORY) assert.doesNotMatch(R.storyText(S, b), /share themselves out|share out evenly/, b.id); }
  for (const b of R.STORY) if (!/^(again|back0|winter1|winter)$/.test(b.id)) assert.equal(say(b.id, t), say(b.id, h), b.id + ': one text for both games');
  assert.match(say('winter', past), /No turning touches her by itself: when one does is settled on that page\. Then Selene/); assert.match(say('winter1', h), /The bulkhead waits for a hand/); assert.match(say('winter1', t), /The bulkhead waits for a hand/); for (const S of [h, t]) assert.match(say('winter1', own(S, 1)), /A Runner is away/);
});
test('the same pod and turned at the edge: one text while the K-7s start over, another once they stay', () => {
  for (const id of ['again', 'back0']) { const b = R.STORY.find(b => b.id === id), go = R.newGame(0), stay = nearly(R.KEEP_CREW); R.doWinter(stay); assert.ok(R.keeps(stay, R.KEEP_CREW) && !R.keeps(go, R.KEEP_CREW)); assert.equal(R.storyText(go, b), b.x); assert.equal(R.storyText(stay, b), b.kept); assert.notEqual(b.x, b.kept); }
});
test('at home, with both automations of the Grafts page: away or played, she returns and spends the echoes', () => {
  const S = own(R.newGame(0), 1); S.sec = 4; S.returns = 1; S.rise = 1; S.crew.beds = R.RET_AT; S.life.sr = 61; S.life.n[0] = 5; S.echoes = 1e3; S.autoMem = S.autoRet = true;
  const o = all(S), a = R.fromSave(o), b = R.fromSave(o), T = 900e3 + 333; R.advance(a, T); for (let t = 0; t < T;) { const d = Math.min(100, T - t); R.advance(b, d); t += d; } assert.ok(a.returns > 1 && Object.values(a.mem).some(n => n > 0)); assert.deepEqual(all(a), all(b));
  for (const b of R.STORY) { assert.ok(R.storyText(R.newGame(0), b).startsWith(b.not && b.not(R.newGame(0)) ? b.x.replace(b.cut, b.put || '') : b.x)); assert.ok(!b.cut || b.x.includes(b.cut), b.id); }
});
test('Bark plates and Resin salve each make the strike 4% stronger a level, and nothing else of the Thorns changes', () => {
  const at = up => { const S = R.newGame(0); S.sec = 9; Object.assign(S.fight.up, up); return ['atk', 'hp', 'mend'].map(k => R.thorn(S, k)); }, near = (a, b) => a.forEach((x, i) => assert.ok(Math.abs(x / b[i] - 1) < 1e-9, a + ' ' + b)), n = at({});
  near(at({plate:5}), [n[0] * 1.04 ** 5, n[1] * 1.12 ** 5, n[2]]); near(at({salve:7}), [n[0] * 1.04 ** 7, n[1], n[2] * 1.12 ** 7]); near(at({hook:4, plate:2, salve:3}), [n[0] * 1.12 ** 4 * 1.04 ** 5, n[1] * 1.12 ** 2, n[2] * 1.12 ** 3]);
  assert.ok(at({hook:300, plate:300, salve:300}).every(isFinite));
});
test('Pod reserve and the K-7s at the sap lines, the root beds and the listening roots make K-7s grow faster, the root beds twice as much, those at the other posts do not', () => {
  const v = f => R.tendSpeed(D(f)), n = v(), is = (f, x) => assert.ok(Math.abs(v(f) / n / x - 1) < 1e-9, String(f)); is(S => { S.mem.store = 1; }, 1.05); is(S => { S.mem.store = 6; }, 1.05 ** 6);
  is(S => { S.crew.sapline = 3; }, 1.04 ** 3); is(S => { S.crew.beds = 4; }, 1.08 ** 4); is(S => { Object.assign(S.crew, {sapline:3, beds:4}); S.mem.store = 2; }, 1.04 ** 3 * 1.08 ** 4 * 1.05 ** 2); is(S => { S.crew.hush = 5; }, 1.04 ** 5); is(S => { S.crew.hush = 5; S.late = 5; }, 1.04 ** 5); is(S => { Object.assign(S.crew, {breach:5, desk:5}); S.free = 3; }, 1); assert.equal(R.POSTS.filter(x => x.tends).map(x => x.id).join(), 'sapline,beds,hush', 'the pages name these three');
});
test('the husk upgrade the report names carries the Thorns furthest, and asking changes nothing', () => {
  const at = o => { const S = R.newGame(0); S.sec = 9; Object.assign(S.fight, {s:0, ...o, up:{...S.fight.up, ...o.up}}); return S; };
  const far = (S, id) => { const T = JSON.parse(JSON.stringify(S)); Object.assign(T.fight, {st:0, k:0, hp:0, eh:0, rest:0}); if (T.fight.husk < Math.min(...R.HUSKS.map(h => R.huskCost(S, h.id)))) T.fight.husk = Math.max(...R.HUSKS.map(h => R.huskCost(S, h.id))); if (!R.huskBuy(T, id)) return -1; while (R.huskBuy(T, id)); const was = {...T.fight}; let n = 0; while (T.fight.falls === was.falls && n++ < 20000 && T.fight.g < 6) R.watchTick(T, false); return T.fight.kills - was.kills; };
  const seen = new Set(); for (const o of [{lv:0}, {lv:8, up:{hook:3, plate:3, salve:3}}, {lv:8, st:9, k:4, hp:3, eh:2, rest:0, up:{salve:30}}, {lv:8, rest:12, up:{plate:30, salve:30}}, {lv:15, g:1, up:{hook:25, salve:25}}, {lv:2, husk:1000, up:{hook:8, plate:20}}, {lv:2, husk:50, up:{hook:8, plate:20}}, {lv:2, husk:12, up:{hook:8, plate:20}}]) {
    const S = at(o), was = JSON.stringify(S), b = R.huskBest(S), k = R.HUSKS.map(h => far(S, h.id)); assert.equal(JSON.stringify(S), was); assert.equal(far(S, b.id), Math.max(...k), JSON.stringify(o) + k); if (k.filter(x => x === Math.max(...k)).length === 1) seen.add(b.id);
  }
  { const S = at({lv:2, husk:1000, up:{hook:8, plate:20}}); assert.equal(R.huskBest(S).id, 'salve', 'the husks are spent, so the cheap one wins'); } assert.deepEqual([0, 5].map(lv => R.huskBest(at({g:1, lv, up:{hook:3, plate:3, salve:3}})).id), ['plate', 'plate'], 'where no boarder falls, whoever hurts the first one most'); assert.equal(R.huskBest(at({g:2, lv:0, up:{hook:3, plate:3, salve:3}})).id, 'hook', 'also where that is the hook'); assert.ok(seen.size >= 2, 'more than one answer: ' + [...seen]);
  assert.equal(R.huskBest(at({g:6})), null, 'nothing once the hive is loose'); { const S = at({}); S.sec = 8; assert.equal(R.huskBest(S), null, 'nor before the Contested Boughs'); }
  { const S = at({lv:8, up:{salve:300}}); assert.notEqual(R.huskBest(S).id, 'salve', 'a full one is not named'); } assert.equal(R.huskBest(at({up:{hook:300, plate:300, salve:300}})), null);
});
test('the core goes on into the next turning by itself, and what it won is told at home', () => {
  const at = (id, tries, f) => begun(id, S => { S.tries = tries; S.autoNext = true; f && f(S); }), T = (...l) => Object.fromEntries(l.map(k => [k, won()]));
  { const S = at('roots1', T('bark1'), S => { S.bank = 1000; S.autoEddy = true; }); assert.equal(S.autoNext, true); S.bank = 500; finish(S); const M = R.mainOf(S); assert.deepEqual([S.trial, S.beside.length, S.autoNext, S.autoEddy, M.trial, S.bank, M.bank, M.autoNext], ['gardens1', 1, true, false, undefined, 500, 0, true]); assert.deepEqual([M.tries.roots1.news, S.tries.roots1.news, M.tries.roots1.n], [true, false, 1]); assert.equal(M.pts, 7 + M.tries.roots1.pay); assert.deepEqual(all(R.fromSave(all(S))), all(S)); }
  { const S = at('roots1', {}, S => { S.autoNext = false; }); R.turnNext(S, true); finish(S); assert.deepEqual([S.trial, S.autoNext], ['', false], 'nothing is shared before the first win'); }
  { const S = begun('roots1', S => { S.tries = T('bark1'); }); assert.equal(S.autoNext, false); finish(S); assert.deepEqual([S.trial, S.beside.length], ['', 0], 'off: home'); }
  { const S = at('bark1', T('bark1', 'roots1')); finish(S); assert.equal(S.trial, 'gardens1', 'after one done again too'); }
  { const rest = R.TRIALS.map(x => x.id).filter(x => x !== 'all3'), S = at('all3', T(...rest)); finish(S); assert.deepEqual([S.trial, S.beside.length, R.nextTurn(S)], ['', 0, undefined], 'all won: she stays home'); }
  { const S = orbiter(S => { S.tries = {}; }), order = []; for (let x; x = R.nextTurn(S);) { assert.ok(R.roundOpen(S, x.id)); order.push(x.id); S.tries[x.id] = won(); } assert.deepEqual(order.slice(0, 15), [1, 2, 3].flatMap(r => ['gardens', 'roots', 'bark', 'grafts', 'mind'].map(p => p + r)), 'the Gardens first in each round, WARDEN last'); assert.deepEqual(order.slice(15), R.TRIALS.map(x => x.id).slice(15), 'then the order of the list'); assert.equal(order.length, R.TRIALS.length); }
  { const S = at('roots1', T('bark1')); R.giveUp(S); assert.deepEqual([S.trial, S.beside.length], ['', 0], 'given up: home'); R.advance(S, 60e3); assert.equal(S.trial, '', 'and nothing begins there'); }
  { const mk = () => { const S = at('roots1', T('bark1')); lateIn(S); S.sec = 10; S.fight.g = R.GROUNDS.length; S.life.made = R.ORBIT; return S; }, a = mk(), b = mk(), h = a.beside[0].ms; R.advance(a, 600e3); for (let i = 0; i < 600; i++) R.advance(b, 1000); assert.equal(a.trial, 'gardens1'); assert.deepEqual(all(a), all(b), 'in one go as in many'); assert.equal(a.beside[0].ms, h, 'home rests'); assert.equal(a.ms + a.beside[0].tries.roots1.ms, 600e3, 'no time is lost'); }
  { const S = at('roots1', T('bark1')); lateIn(S); S.sec = 10; S.fight.g = R.GROUNDS.length; S.life.made = R.ORBIT; R.advance(S, 5000, true); assert.equal(S.trial, 'gardens1', 'also while automatic buying rests'); }
  { const S = at('roots1', T('bark1')); S.buy = false; finish(S); assert.deepEqual([S.trial, S.buy, S.beside[0].buy], ['gardens1', false, true], 'and the switch for it holds on'); }
  { const S = at('roots1', T('bark1')); lateIn(S); S.blaze = 9; assert.ok(R.doWinter(S)); assert.equal(S.autoNext, true); const H = orbiter(S => { S.autoNext = true; }); assert.ok(R.doWinter(H)); assert.equal(H.autoNext, true, 'the Eddy leaves it, inside and at home'); }
});
test('challenges open with orbit and stay open; one at a time, none inside one, and no other name begins one', () => {
  const open = f => R.trialOpen(orbiter(f)); assert.deepEqual([open(), open(S => { S.best = 1; }), open(S => { S.told.orbit = 1; S.sec = 0; }), open(S => { S.best = 1; S.lone = ['bark']; }), open(S => { S.best = 1; S.tries.bark1 = won(); }), R.trialOpen(R.newGame(0))], [true, false, true, true, true, false]);
  const S = orbiter(); for (const x of ['', 'bark', 'constructor', undefined]) assert.ok(!R.beginTrial(S, x)); assert.ok(!R.changeGame(S) && !R.giveUp(S)); assert.ok(R.beginTrial(S, 'bark1')); assert.ok(!R.trialOpen(S) && !R.beginTrial(S, 'mind1')); R.changeGame(S); assert.ok(R.trialOpen(S) && !R.beginTrial(S, 'mind1'), 'one rests already'); assert.ok(!R.beginTrial(orbiter(S => { S.best = 1; }), 'bark1'));
});
test('of what has been won, only the rewards of the other pages count in a challenge', () => {
  const S = begun('bark1', S => { S.lone = ['bark', 'mind']; S.tries = {bark1:won(), roots1:won(), gardens1:won(2)}; }); assert.deepEqual([S.lone, Object.keys(S.tries).sort()], [['mind'], ['gardens1', 'roots1']]);
  assert.deepEqual(['roots', 'bark', 'mind', 'grafts', 'gardens'].map(p => R.thirds(S, p)), [1, 0, 3, 0, 1]); assert.equal(R.crewMax(S), 101); R.changeGame(S); assert.deepEqual(['roots', 'bark', 'mind', 'grafts', 'gardens'].map(p => R.thirds(S, p)), [1, 3, 3, 0, 1]);
});
test('a page at half: every second ring, half the levels, 49 at posts, and only on the page it is about', () => {
  const T = p => begun(p + '1'), N = orbiter(), tops = S => [...R.BARK, ...R.STUDIES, ...R.MEMORY].map(x => R.topLv(S, x)), full = tops(N);
  for (const x of R.TRIALS.filter(x => x.page)) { const S = begun(x.id), part = x.round < 3 ? 1 / 2 ** x.round : 0, left = p => p === x.page ? part : ({bark3:{roots:.75}, grafts3:{mind:.5}, mind3:{grafts:.5}}[x.id] || {})[p] || 1; assert.deepEqual(R.LONE.map(l => R.shareOf(S, l.id)), R.LONE.map(l => left(l.id))); tops(S).forEach((m, i) => { const it = [...R.BARK, ...R.STUDIES, ...R.MEMORY][i]; assert.equal(m, it.lone && !it.open ? Math.floor(full[i] * left(it.lone)) : full[i], x.id + ' ' + it.id); }); }
  const S = T('roots'); S.sec = 2; for (const [r, p] of [[0, 0], [1, 0], [2, 1], [41, 20], [42, 21]]) { S.life.sr = r; S.life.pr = 0; S.life.order = []; for (const k in S.life.graft) S.life.graft[k] = 0; assert.equal(R.graftPts(S), p, r + ' rings'); }
  S.life.pulses = 0; S.life.sr = 10; R.pulse(S); assert.equal(S.mem.tier1, 0); S.life.sr = 11; R.pulse(S); assert.equal(S.mem.tier1, 1, 'Boughs by eleven rings, five points of them'); const O = G(S => { S.sec = 2; S.life.sr = 11; }); R.pulse(O); assert.equal(O.mem.tier1, 0, 'elsewhere by the points placed');
});
test('the switches stop at half by themselves and go on elsewhere', () => {
  const rich = S => { own(S); Object.assign(S, {plan:EACH, postPlan:CREWS(99), dead:1e30, echoes:1e30, autoGraft:true, autoBark:true, autoMem:true, move:true, share:true}); lateIn(S); S.life.sr = 90; S.life.pts = 1e30; for (let i = 0; i < 90; i++) { S.dead = S.echoes = S.life.pts = 1e30; R.pulse(S); } return S; };
  for (const x of R.TRIALS.filter(x => ['bark', 'mind', 'grafts'].includes(x.page))) { const S = rich(begun(x.id)), its = x.page === 'bark' ? [R.BARK, S.bark] : x.page === 'mind' ? [R.STUDIES, S.study] : [R.MEMORY, S.mem]; let at = 0; for (const it of its[0]) { if (it.open) continue; assert.ok(its[1][it.id] <= R.topLv(S, it), it.id); at += its[1][it.id] === R.topLv(S, it); } assert.ok(at > 0, x.id + ' reaches the line'); if (x.share === 0) assert.ok(its[0].every(it => it.open || its[1][it.id] === 0), 'nothing at all is made'); }
  const S = rich(begun('roots1')); assert.ok(R.graftAll(S) <= Math.floor(R.rings(S) / 2) && R.graftAll(S) >= 45);
  const C = begun('gardens1', S => { S.share = true; }); lateIn(C); own(C); C.postPlan = CREWS(99); C.share = true; C.free = 60; C.tp = 1e9; R.pulse(C); const at = R.crewAll(C) - C.free; assert.deepEqual([at, R.crewWork(C)], [49, 49]); for (const p of R.POSTS) assert.ok(!R.postK7(C, p.id)); assert.equal(R.crewAll(C) - C.free, 49); assert.ok(R.crewAll(C) >= 60); R.shareOut(C); assert.equal(R.crewAll(C) - C.free, 49); C.life.sr = 200; assert.ok(R.doReturn(C) >= 0); R.pulse(C); assert.equal(R.crewAll(C) - C.free, 49);
});
test('orbit ends a challenge: home at once, with its core memories and a third of the reward; a repeat pays only what goes beyond', () => {
  const S = begun('mind1', S => { S.bank = 1000; }), step = S => R.coreSum(S) + S.pts + R.winterGain(S); S.pts = 30; S.core.grow = 4; S.ms = 9e6; S.winters = 2; S.bank = 500; const base = S.beside[0].pts, set = step(S); finish(S);
  assert.deepEqual([S.trial, S.beside, S.pts, S.bank], ['', [], base + set, 500]); assert.deepEqual([S.tries.mind1.n, S.tries.mind1.set, S.tries.mind1.eddy, S.tries.mind1.pay], [1, set, 2, set]); assert.ok(S.tries.mind1.ms >= 9e6 && S.tries.mind1.ms <= 9e6 + 5000 && S.tries.mind1.last === S.tries.mind1.ms); assert.equal(R.thirds(S, 'mind'), 1); assert.deepEqual(S.lone, []);
  const again = (pts, ms) => { assert.ok(R.beginTrial(S, 'mind1')); assert.equal(R.thirds(S, 'mind'), 0); S.pts = pts; S.ms = ms; finish(S); return S.tries.mind1; }, best = S.tries.mind1.ms;
  const p = S.pts, a = {...again(5, 5e6)}; assert.deepEqual([a.n, a.set, a.pay, S.pts], [2, set, 0, p]); assert.ok(a.ms < best && a.last === a.ms); const b = again(set + 12, 20e6); assert.deepEqual([b.n, b.set, b.pay, S.pts], [3, set + 12, 12, p + 12]); assert.ok(b.ms === a.ms && b.last > 19e6, 'the best time stays');
});
test('one store of stored time goes along into a turning, through the next one by itself, and home', () => {
  const H = 3600e3, S = begun('roots1', S => { S.bank = 40 * H; S.autoNext = true; S.tries = {bark1:won()}; }); assert.deepEqual([S.bank, S.beside[0].bank], [40 * H, 0]); assert.equal(R.storeTime(S, 9 * H), H, 'full at 48, wherever she is'); finish(S); assert.deepEqual([S.trial, S.bank, S.beside[0].bank], ['gardens1', 48 * H, 0]); assert.ok(R.giveUp(S)); assert.equal(S.bank, 48 * H);
  const T = begun('roots1', S => { S.bank = 90 * H; }); assert.equal(T.bank, 90 * H, 'more than fits today is not cut'); finish(T); assert.deepEqual([T.trial, T.bank], ['', 90 * H]);
});
test('the wait for the way down can be counted: ten minutes from orbit, none before it, in a turning, or once it is open', () => {
  const at = f => orbiter(S => { S.big = true; S.best = 1; S.scan = R.SCAN_ALL; S.told.orbit = S.told.homes = 1; S.trip = {...R.newTrip(0, 3), t:[1, 1, 1, 1, 5]}; S.ms = 5; f && f(S); }), left = f => R.seedsLeft(at(f)); assert.equal(left(), R.SEEDS_MS); assert.equal(left(S => { S.ms = 5 + R.SEEDS_MS - 1; }), 1); assert.equal(left(S => { S.ms = 5 + R.SEEDS_MS; }), 0); assert.equal(left(S => { S.ms = 9e9; }), 0);
  for (const f of [S => { S.told.seeds = 1; }, S => { S.sec = 9; }, S => { S.trip.t[4] = 0; }, S => { S.trip.from = -1; }, S => { S.trial = 'roots1'; }, S => { delete S.told.orbit; S.best = 0; }]) assert.equal(left(f), 0, String(f));
  assert.ok(!R.STORY.find(b => b.id === 'seeds').when(at(S => { S.trip.t = [1, 1, 1, 1, 0]; S.ms = 9 * R.SEEDS_MS; })), 'orbit not reached this time through: nothing to wait from');
  for (const ms of [5, 6e4, 5 + R.SEEDS_MS]) { const S = at(S => { S.ms = ms; }); assert.equal(R.seedsLeft(S) === 0, R.STORY.find(b => b.id === 'seeds').when(S), 'it ends when the story comes'); }
});
test('what the last steps of the fire would have set counts at orbit too', () => { const S = begun('bark1'); S.blaze = 6; S.coreSec = 10; const g = R.winterGain(lateIn(S)); S.sec = 10; assert.ok(g > 0); const p = S.beside[0].pts; finish(S); assert.equal(S.pts, p + g); });
test('time that runs past orbit goes to the normal game, in one go as in many', () => {
  const at = () => { const S = begun('grafts1'); lateIn(S); S.sec = 10; S.fight.g = R.GROUNDS.length; S.life.made = R.ORBIT; S.life.pulses = 5; return S; }, a = at(), b = at(), t = a.beside[0].ms; R.advance(a, 600e3); for (let i = 0; i < 600; i++) R.advance(b, 1000);
  assert.equal(a.trial, ''); assert.deepEqual(all(a), all(b)); assert.ok(a.ms > t + 590e3 && a.ms + a.tries.grafts1.ms - t <= 600e3 + 1, a.ms - t);
});
test('given up: nothing is added, the rest stays, and time stored in it is kept', () => {
  { const S = begun('roots1', S => { S.tries.roots1 = won(); }); S.pts = 90; S.bank = 400; assert.ok(R.giveUp(S)); assert.deepEqual([S.trial, S.beside, S.pts, S.bank, S.tries], ['', [], 7, 400, {roots1:won()}]); assert.ok(!R.giveUp(S)); assert.ok(R.beginTrial(S, 'roots1')); assert.equal(S.ms, 0); }
});
test('the rewards come in thirds: a thirtieth a level, 1 of 3 levels, 2 of 6 K-7s, and a study level by its part', () => {
  const at = t => G(S => { S.sec = 9; for (const x of R.TRIALS) if (t !== 4 && x.page && x.round <= t) S.tries[x.id] = won(); if (t === 4) S.lone = R.LONE.map(x => x.id); }), [a, b, m, c, w] = [0, 1, 2, 3, 4].map(at);
  for (const l of R.LONE) assert.deepEqual([a, b, m, c, w].map(S => R.thirds(S, l.id)), [0, 1, 2, 3, 3], l.id); assert.equal(R.crewMax(m), 103); for (const x of [...R.BARK, ...R.MEMORY].filter(x => x.more)) assert.equal(R.topLv(m, x) - x.max, 2, x.id);
  for (const x of R.STUDIES.filter(x => x.more)) { const v = [b, m, c, w].map(S => { S.study[x.id] = R.topLv(S, x); return R.studyV(S, x.id); }); assert.ok(v[0] < v[1] && v[1] < v[2] && v[2] === v[3], x.id + ' ' + v); }
  assert.deepEqual([a, b, c].map(R.crewMax), [99, 101, 105]); for (const x of [...R.BARK, ...R.MEMORY].filter(x => x.more)) assert.deepEqual([a, b, c].map(S => R.topLv(S, x) - x.max), [0, 1, 3], x.id);
  for (const x of R.STUDIES.filter(x => x.more)) { assert.deepEqual([a, b, c].map(S => R.topLv(S, x) - x.max), [0, 1, 1], x.id); const v = [a, b, c].map(S => { S.study[x.id] = R.topLv(S, x); return R.studyV(S, x.id); }); assert.ok(v[0] < v[1] && v[1] < v[2], x.id + ' ' + v); assert.equal(v[2], FARS[x.id]); assert.notEqual(x.eff(x.max + 1, 1), x.eff(x.max + 1, 3)); }
  const deep = S => { S.life.graft.deep = 10; return R.graftAt('deep', 10, R.thirds(S, 'roots')); }, v = [a, b, c].map(deep); assert.ok(v[0] < v[1] && v[1] < v[2]); assert.equal(R.graftAt('deep', 10, 0), R.graftAt('deep', 10)); 
});
test('each challenge and each reward is told once, at home only, and a page whose reward was whole tells no new one', () => {
  const S = begun('mind1', S => { S.log = ['wake']; }); S.lone = ['roots', 'bark', 'grafts', 'gardens']; S.log = []; assert.ok(!R.tell(S).some(b => /^(trials|dry|pile|unasked|looking|room)$/.test(b.id)), 'older rewards are told at home alone'); finish(S); assert.equal(S.tries.mind1.news, true, 'the screen has it to tell, also after a new start'); assert.equal(R.fromSave(all(S)).tries.mind1.news, true); const ids = R.tell(S).map(b => b.id); assert.ok(ids.includes('trials') && ids.includes('won_mind1') && !ids.includes('won_bark1')); assert.ok(!R.tell(S).some(b => /^(trials|won_)/.test(b.id)));
  const W = orbiter(S => { S.lone = ['mind']; S.tries.mind1 = won(); }); assert.ok(!R.tell(W).some(b => b.id === 'won_mind1')); assert.equal(R.TRIALS.length, 23); for (const x of R.TRIALS) assert.ok(R.STORY.some(b => b.id === 'won_' + x.id));
});
// Every round won makes everything 5% stronger (0.40.0)
test('each round won makes everything 5% stronger, once: at home for all, in a challenge for those of the other pages, and never for a page won whole before', () => {
  const at = (ids, f) => G(S => { S.sec = 9; for (const id of ids) S.tries[id] = won(); f && f(S); }), ids = R.TRIALS.map(x => x.id), v = S => R.allV(S), near = (a, b, t) => assert.ok(Math.abs(a / b - 1) < 1e-9, `${t}: ${a} ${b}`);
  assert.equal(v(at([])), 1); for (const n of [1, 2, 5, 15]) near(v(at(ids.slice(0, n))) / 1.05 ** n, 1, n + ' rounds'); assert.equal(R.roundV(15).toFixed(2), '2.08'); assert.equal(v(at([], S => { S.lone = R.LONE.map(x => x.id); })), 1);
  { const S = at(['bark1']); S.tries.bark1.n = 9; near(v(S), 1.05, 'a repeat'); S.tries.mind1 = won(); near(v(S), 1.05 ** 2, 'counted at once'); delete S.tries.mind1; near(v(S), 1.05, 'and no longer than it stands'); near(v(R.fromSave(all(S))), 1.05, 'after loading'); }
  const S = begun('bark2', S => { S.tries = {roots1:won(), roots2:won(), mind1:won()}; }); near(v(S), 1.05 ** 3, 'inside'); const a = R.sapMult(S); S.tries = {}; near(a / R.sapMult(S), 1.05 ** 3, 'all sap'); S.tries = {roots1:won(), roots2:won(), mind1:won()}; finish(S); assert.equal(R.roundsWon(S), 5); near(R.roundV(R.roundsWon(S)), 1.05 ** 5, 'home');
  for (const f of ['sapMult', 'tendSpeed', 'fireGain', 'studyGain', 'woundYield']) near(R[f](at(['gardens1'])) / R[f](at([])), 1.05, f);
  { const m = ids => R.makes(at(ids, S => { S.life.n[1] = 10; }), 1), e = ids => R.echoGain(at(ids, S => { S.crew.beds = 90; S.life.sr = 200; S.returns = 50; })); near(m(['gardens1']) / m([]), 1.05, 'growths made by growths'); assert.ok(e([]) > 1e5 && Math.abs(e(['gardens1']) / e([]) - 1.05) < 1e-4, 'echoes'); }
});
// Several parts struck at once (0.41.0, owner's pick "A. Five pairs at a third")
const PAIRS = R.TRIALS.filter(x => !x.page && !x.round), ALLS = R.TRIALS.filter(x => !x.page && x.round), PAGES = R.LONE.map(x => x.id), all15 = () => Object.fromEntries(R.TRIALS.filter(x => x.page).map(x => [x.id, won()]));
test('five pairs, each part in two of them, open by the last rounds of both parts; those with all five parts by every pair and then by each other', () => {
  assert.deepEqual([PAIRS.length, ALLS.length], [5, 3]); for (const p of PAGES) assert.equal(PAIRS.filter(x => x.pages.includes(p)).length, 2, p); for (const x of ALLS) assert.deepEqual(x.pages, PAGES);
  const S = orbiter(S => { S.told.orbit = 1; S.lone = PAGES; }), can = () => R.TRIALS.filter(x => !x.page && R.roundOpen(S, x.id)).map(x => x.id).join(); assert.equal(can(), '', 'a reward that was whole before opens none');
  Object.assign(S.tries, {grafts1:won(), grafts2:won(), grafts3:won(), gardens1:won(), gardens2:won()}); assert.equal(can(), ''); assert.ok(!R.beginTrial(S, 'graftsgardens')); S.tries.gardens3 = won(); assert.equal(can(), 'graftsgardens'); S.tries = all15(); assert.equal(can(), PAIRS.map(x => x.id).join());
  for (const x of PAIRS) { assert.ok(!R.roundOpen(S, 'all1')); S.tries[x.id] = won(); } assert.ok(can().endsWith(',all1')); assert.ok(!R.beginTrial(S, 'all2')); S.tries.all1 = won(); assert.ok(R.roundOpen(S, 'all2') && !R.roundOpen(S, 'all3')); S.tries.all2 = won(); assert.ok(R.beginTrial(S, 'all3'));
});
test('a quarter down to a twentieth of two parts, and 45, 43 and 40% of all five, to the last level', () => {
  const lists = S => [...R.BARK, ...R.STUDIES, ...R.MEMORY].filter(x => !x.open && !x.last).map(x => [x, R.topLv(S, x)]);
  for (const x of [...PAIRS, ...ALLS]) { const S = begun(x.id), [a, b] = {graftsgardens:[1, 4], mindgardens:[1, 6], rootsgrafts:[1, 10], rootsbark:[1, 20], barkmind:[1, 10], all1:[9, 20], all2:[43, 100], all3:[2, 5]}[x.id], N = S.beside[0], cut = (n, p) => x.pages.includes(p) ? Math.floor(n * a / b) : n;   // in whole numbers, so nothing is lost to rounding
    const home = new Map(lists(R.fromSave(N)).map(([y, m]) => [y.id, m])); for (const [y, m] of lists(S)) assert.equal(m, cut(home.get(y.id), y.lone), x.id + ' ' + y.id); assert.equal(R.crewWork(S), cut(R.crewMax(S), 'gardens'), x.id);
    for (let r = 0; r <= 120; r++) { S.life.sr = r; assert.equal(R.rootMay(S), cut(r, 'roots'), x.id + ' ' + r); } }
  assert.deepEqual([[110, .7], [20, .45], [99, 1 / 3], [105, .2], [0, .5]].map(x => R.partOf(...x)), [77, 9, 33, 21, 0]);
  const S = begun('rootsbark'); S.sec = 2; S.life.sr = 11; R.pulse(S); assert.equal(S.mem.tier1, 1, 'Boughs by the rings'); const C = begun('all1'); lateIn(C); own(C); C.postPlan = CREWS(99); C.free = 80; C.share = true; R.pulse(C); assert.equal(R.crewAll(C) - C.free, Math.floor(R.crewMax(C) * 9 / 20)); assert.ok(R.crewAll(C) >= 80, 'the others wait');
});
test('what a turning with several parts struck says of its share is its share', () => {
  const WORD = {graftsgardens:'quarter', mindgardens:'sixth', rootsgrafts:'tenth', rootsbark:'twentieth', barkmind:'tenth', all1:'45%', all2:'43%', all3:'40%'}, OF = {quarter:1 / 4, sixth:1 / 6, tenth:1 / 10, twentieth:1 / 20, '45%':.45, '43%':.43, '40%':.4}, other = /\b(half|third|quarter|fifth|sixth|seventh|eighth|tenth|twentieth)\b|\d+%/g;
  for (const x of [...PAIRS, ...ALLS]) { const w = WORD[x.id]; assert.equal(x.share, OF[w], x.id); for (const k of ['cut', 'rule']) { const m = x[k].match(other); assert.ok(m && m.every(y => y === w), `${x.id} ${k}: ${m}`); } }
  const app = require('fs').readFileSync(require('path').join(__dirname, '../js/app.js'), 'utf8'); assert.ok(app.includes('Each K-7 at the root beds makes the next ones grow 8% faster, and each at the '), 'the help'); assert.ok(app.includes('between a quarter and a twentieth of each left') && app.includes('where 45%, then 43%, then 40% of every part'));
});
test('a pair brings half of both page rewards once more, and two make it whole once more; all five parts bring the 5% alone', () => {
  const at = ids => G(S => { S.sec = 9; Object.assign(S.tries, all15()); for (const id of ids) S.tries[id] = won(); }), top = {sap:4e22, gain:4500, study:3100, warm:28, resin:2.2e7, knife:2500, marrow:40, ledger:10, cradle:5, kiln:9, flow:6e12, form:41, recall:310, grain:1000, nurse:5, hearth:11.5};
  const none = at([]), full = at(PAIRS.map(x => x.id)), over = at(R.TRIALS.map(x => x.id)); assert.deepEqual(PAGES.map(p => R.gift(none, p)), [3, 3, 3, 3, 3]); assert.deepEqual(PAGES.map(p => R.gift(full, p)), [5, 5, 5, 5, 5]); assert.deepEqual(PAGES.map(p => R.gift(over, p)), [5, 5, 5, 5, 5]);
  for (const x of PAIRS) assert.deepEqual(PAGES.map(p => R.gift(at([x.id]), p)), PAGES.map(p => x.pages.includes(p) ? 4 : 3), x.id); const one = p => at([PAIRS.find(x => x.pages.includes(p)).id]); assert.deepEqual([none, one('gardens'), full].map(R.crewMax), [105, 108, 111]);
  const ups = [...R.BARK, ...R.MEMORY, ...R.STUDIES].filter(x => x.more), val = (S, x) => { const o = x.lone === 'bark' ? S.bark : x.lone === 'mind' ? S.study : S.mem; o[x.id] = R.topLv(S, x); return x.lone === 'mind' ? R.studyV(S, x.id) : R.lvl(x.id, o[x.id]); }; assert.deepEqual(ups.map(x => x.id).sort(), Object.keys(top).sort());
  for (const x of ups) { const v = [none, one(x.lone), full].map(S => val(S, x)); assert.ok(v[0] < v[1] && v[1] < v[2], x.id + ' ' + v); assert.deepEqual([v[0], v[2]], [FARS[x.id], top[x.id]], x.id); assert.deepEqual([none, one(x.lone), full].map(S => R.topLv(S, x) - x.max), x.more === 1 ? [1, 1, 1] : [3, 5, 6], x.id); }
  for (const x of R.BARK.filter(x => x.more)) { const S = at(PAIRS.map(x => x.id)); S.bark[x.id] = x.max + 5; assert.ok(R.barkCost(S, x.id) > 0, 'the last level has a price: ' + x.id); }
  const deep = S => { S.life.graft.deep = 10; return R.graftV(S, 'deep'); }, d = [none, one('roots'), full].map(deep), b = R.lvl('deep', 10); [1.1, 1.15, 1.2].forEach((e, i) => assert.ok(Math.abs(d[i] / b ** e - 1) < 1e-9)); assert.ok(Math.abs(R.roundV(R.roundsWon(over)) / 1.05 ** 23 - 1) < 1e-9); assert.equal(R.roundV(23).toFixed(2), '3.07');
});
test('inside, everything won before counts, also on the struck parts, but for what this very turning brought; a single round leaves its own page\u2019s pairs without weight', () => {
  const S = begun('graftsgardens', S => { S.lone = ['bark']; Object.assign(S.tries, all15(), {rootsgrafts:won(), graftsgardens:won()}); }); assert.deepEqual(S.lone, ['bark']); assert.equal(R.roundsWon(S), 16); assert.ok(!S.tries.graftsgardens && S.tries.rootsgrafts); assert.deepEqual(PAGES.map(p => R.gift(S, p)), [4, 3, 3, 4, 3]);
  { const T = R.fromSave({...all(S), tries:{...all(S).tries, graftsgardens:won()}}); assert.deepEqual(Object.keys(T.tries).sort(), Object.keys(S.tries).sort(), 'nor after loading'); const L = R.fromSave(all(S)); assert.deepEqual(all(R.fromSave(all(L))), all(L)); assert.deepEqual(all(L).tries, all(S).tries); }
  finish(S); assert.deepEqual([S.trial, S.tries.graftsgardens.n, R.roundsWon(S)], ['', 2, 17]); const T = begun('gardens2', S => { S.tries = {...all15(), graftsgardens:won()}; }); assert.deepEqual([R.gift(T, 'gardens'), R.gift(T, 'grafts'), R.crewMax(T), R.roundsWon(T)], [0, 4, 99, 13]);
  const A = begun('all1'); const set = R.coreSum(A) + A.pts + R.winterGain(lateIn(A)), p = A.beside[0].pts; finish(A); assert.ok(A.tries.all1 && A.pts >= p + set); assert.deepEqual(PAGES.map(g => R.gift(A, g)), [5, 5, 5, 5, 5]); assert.ok(R.tell(A).some(b => b.id === 'won_all1'));
});
// Rounds two and three (0.39.0)
test('a round opens only once the one before it on the same page is won; a reward that was whole before opens none', () => {
  const S = orbiter(S => { S.told.orbit = 1; S.lone = ['bark']; }), can = () => R.TRIALS.filter(x => R.roundOpen(S, x.id)).map(x => x.id).join(); assert.equal(can(), 'roots1,bark1,mind1,grafts1,gardens1'); for (const id of ['bark2', 'bark3', 'roots2']) assert.ok(!R.beginTrial(S, id), id);
  S.tries.bark1 = won(); assert.equal(can(), 'roots1,bark1,mind1,grafts1,gardens1,bark2'); assert.ok(!R.beginTrial(S, 'bark3') && !R.beginTrial(S, 'roots2')); S.tries.bark2 = won(); assert.ok(R.roundOpen(S, 'bark3') && R.beginTrial(S, 'bark3')); assert.deepEqual([S.trial, S.tries, S.lone], ['bark3', {}, []], 'and no reward of its own page counts inside');
  finish(S); assert.deepEqual([S.trial, S.tries.bark3.n, S.tries.bark1.n], ['', 1, 1]); const T = begun('roots2'); finish(T); assert.equal(R.thirds(T, 'roots'), 2); assert.ok(R.tell(T).some(b => b.id === 'won_roots2'));
});
test('a quarter and nothing: root points, posts, and a trunk that takes no deadwood', () => {
  for (const [id, at] of [['roots2', [0, 0, 1, 10]], ['roots3', [0, 0, 0, 0]]]) { const S = begun(id); S.sec = 2; [0, 3, 4, 41].forEach((r, i) => { S.life.sr = r; assert.equal(R.graftPts(S), at[i], id + ' ' + r); }); S.life.sr = 11; own(S).autoGraft = true; S.plan = EACH; R.pulse(S); assert.equal(S.mem.tier1, 1, 'Boughs by the rings'); assert.equal(R.graftAll(S), id === 'roots2' ? 2 : 0); }
  for (const [id, k] of [['gardens2', 24], ['gardens3', 0]]) { const C = begun(id); lateIn(C); own(C); C.postPlan = CREWS(99); C.free = 60; C.share = true; R.pulse(C); assert.equal(R.crewAll(C) - C.free, k, id); for (const p of R.POSTS) assert.ok(!R.postK7(C, p.id)); assert.equal(R.crewAll(C) - C.free, k); assert.ok(R.crewAll(C) >= 60); if (!k) { C.life.sr = 200; const e = R.echoGain(C); assert.ok(e > 0); R.doReturn(C); assert.ok(R.crewAll(C) >= 60 && R.fireK7(C) > 1, 'they count for returns and the fire'); } }
  const B = begun('bark3'); lateIn(B); B.dead = 1e60; assert.ok(R.BARK.every(x => R.barkDone(B, x.id) && !R.mendBuy(B, x.id))); assert.ok(!R.barkOpen(B, 'newbark') && !R.barkOpen(B, 'log'), 'New bark and Nurse logs too'); const w = B.wounds; R.advance(B, 36e5); assert.ok(B.wounds > w && Object.values(B.bark).every(l => l === 0));
});
test('the last round of WARDEN and of Grafts leaves nothing: no study, then the codes; no memory, and returns still bring echoes (a tenth stayed until 0.80.0)', () => {
  const S = own(begun('mind3')); lateIn(S); S.sec = 3; S.free = 20; S.codes = 0; S.kindled = false; S.move = true; S.life.pts = 1e6; for (let i = 0; i < 9; i++) R.pulse(S); assert.ok(S.codes === 0 && S.life.pts >= 1e6, 'before the Ember Crown points wait');
  S.sec = 5; for (let i = 0; i < 40; i++) { S.life.pts += 1e6; R.pulse(S); } for (const x of R.STUDIES) { assert.equal(S.study[x.id], 0, x.id); assert.equal(R.studyV(S, x.id), 1, x.id); } assert.ok(S.codes >= 4e7 && S.life.pts === 0);
  const M = begun('grafts3'); lateIn(M); M.echoes = 1e40; assert.deepEqual(R.spendEchoes(M), []); assert.equal(R.memNext ? R.memNext(M) : null, null); for (const x of R.MEMORY) if (!x.open) { assert.equal(R.topLv(M, x), 0, x.id); assert.ok(!R.remember(M, x.id)); } M.crew.beds = 12; M.life.sr = 200; const e = M.echoes; assert.ok(R.canReturn(M)); R.doReturn(M); assert.ok(M.returns >= 1 && M.echoesAll > 0, e);
  // and returns don't come by themselves there, nor are they advised: each would only cost time
  const Q = id => { const S = own(begun(id)); lateIn(S); S.autoRet = true; S.crew.beds = 12; S.life.sr = 200; return S; }, q = Q('grafts3'), z = Q('grafts2'); assert.deepEqual([q, z].map(S => [R.canReturn(S), R.goodReturn(S)]), [[true, false], [true, true]]); for (const S of [q, z]) R.advance(S, 3 * R.pulseMs(S)); assert.deepEqual([q.returns, z.returns > 3], [3, true]); assert.ok(q.autoRet, 'the switch stays as it was'); R.doReturn(q); assert.equal(q.returns, 4, 'by hand it still works');
  // a turning under way since before loses the levels it had, and nothing else of the save goes
  for (const [id, k, l] of [['mind3', 'study', 'flow'], ['grafts3', 'mem', 'sap']]) { const O = begun(id); lateIn(O); O[k][l] = 1; O.put.form = id === 'mind3' ? 50 : 0; O.dead = 777; const N = R.fromSave(JSON.parse(R.toSave(O))); assert.deepEqual([N.trial, N[k][l], N.put.form, N.dead], [id, 0, 0, 777]); }
});
// 0.90.0: the last three of the third turnings hold a second part back as well
test('Bare trunk leaves 75% of the root points, No memory half of each study, No studies half of each memory; rewards and what counts inside stay', () => {
  const B = begun('bark3'); B.sec = 2; [[0, 0], [1, 0], [2, 1], [3, 2], [4, 3], [41, 30]].forEach(([r, p]) => { B.life.sr = r; assert.equal(R.graftPts(B), p, r + ' rings'); }); B.life.sr = 11; own(B).autoGraft = true; B.plan = EACH; R.pulse(B); assert.deepEqual([B.mem.tier1, R.graftAll(B)], [1, 8], 'Boughs by the rings');
  const rich = id => { const S = own(begun(id)); Object.assign(S, {autoMem:true, move:true}); lateIn(S); S.crew.beds = 12; for (let i = 0; i < 90; i++) { S.echoes = S.life.pts = 1e30; R.pulse(S); } R.spendEchoes(S); return S; }, M = rich('grafts3'), W = rich('mind3');
  for (const x of R.STUDIES) if (!x.orbit) assert.equal(M.study[x.id], Math.floor(x.max / 2), x.id); for (const x of R.MEMORY) if (!x.open && R.added(W, x)) assert.equal(W.mem[x.id], Math.floor(x.max / 2), x.id); assert.ok(W.mem.sap === 30 && W.mem.warm === 6);
  // the second part's own reward counts there, and winning pays for the turning's own part alone
  const T = begun('bark3', S => { for (const k of ['roots1', 'roots2', 'roots3']) S.tries[k] = won(); }); assert.deepEqual([R.thirds(T, 'roots'), R.thirds(T, 'bark')], [3, 0]); const N = begun('mind3'); finish(N); assert.ok(R.thirds(N, 'mind') === 3 && R.thirds(N, 'grafts') === 0);
  // under way since before: what goes past the second share is cut on loading, and the rest of the save stays
  for (const [id, k, l, max] of [['grafts3', 'study', 'flow', 15], ['mind3', 'mem', 'sap', 60]]) { const O = begun(id); lateIn(O); O[k][l] = max; O.dead = 777; const Z = R.fromSave(JSON.parse(R.toSave(O))); assert.deepEqual([Z.trial, Z[k][l], Z.dead], [id, Math.floor(max / 2), 777]); }
  const O = begun('bark3'); O.sec = 2; O.life.sr = 40; O.life.order = Array(40).fill('sapwood'); O.life.graft.sapwood = 40; const Z = R.fromSave(JSON.parse(R.toSave(O))); assert.deepEqual([Z.life.order.length, Z.life.graft.sapwood, R.graftPts(Z)], [30, 30, 0]);
});
// 0.42.0: seven more gifts, with which she outgrows the Eddy. A game about to go through for the time that makes n of them count
const nearly = (n, f) => orbiter(S => { S.told.orbit = 1; S.won = R.GROUNDS.length; S.winters = n - 1; S.buds = 3 * n; S.blaze = 3 * n + 1; for (const x of R.MEMORY) if (!x.open && !x.orbit) S.mem[x.id] = 2; for (const x of R.BARK) S.bark[x.id] = 2; for (const x of R.STUDIES) if (!x.orbit) S.study[x.id] = 2; S.crew.beds = 30; S.crew.hush = 12; S.free = 3; S.echoes = 77; S.dead = 88; f && f(S); });
const PAGE_AT = {growths:R.KEEP_GROWTHS, roots:R.KEEP_ROOTS, bark:R.KEEP_BARK, mind:R.KEEP_MIND, crew:R.KEEP_CREW, mem:R.KEEP_MEM, fire:R.KEEP_FIRE, hive:R.KEEP_HIVE, site:R.KEEP_SITE};
const kept = S => ({growths:R.GROWTHS.every(x => !x.mem || S.mem[x.mem] === 1), roots:S.sec >= 1, bark:S.sec >= 2 && S.wounds === R.HULL && R.BARK.every(x => S.bark[x.id] === 2), mind:S.sec >= 3 && R.STUDIES.every(x => x.orbit || S.study[x.id] === 2), crew:S.sec >= 4 && S.crew.beds === 30 && S.crew.hush === 12 && S.free === 3,
  mem:R.MEMORY.filter(x => !x.open && !x.orbit).every(x => S.mem[x.id] === 2), fire:S.fire === R.FIRE_MAX && S.kindled && S.sec >= 8, hive:S.sec === 10 && R.hiveLoose(S), site:S.site.y === 3});
const lost = S => ({growths:R.GROWTHS.every(x => !x.mem || !S.mem[x.mem]), roots:S.sec === 0, bark:S.sec < 2 && !S.wounds && R.BARK.every(x => !S.bark[x.id]), mind:S.sec < 3 && R.STUDIES.every(x => !S.study[x.id]), crew:S.sec < 4 && R.crewAll(S) === 0, mem:R.MEMORY.filter(x => !x.open).every(x => !S.mem[x.id]), fire:S.fire === 0 && !S.kindled && S.sec < 5, hive:S.sec < 9 && S.fight.g === 0, site:S.site.y === 0});
const BACK = [240, 245, 255, 260, 270, 270, 420, 480, 480];
test('one page each time: the core keeps the pages in the order they first open, each from its time on and none before; what is loose still goes', () => {
  assert.deepEqual([...Object.values(PAGE_AT), R.FREE], [1, 2, 3, 4, 5, 6, 7, 8, 9, 60]);
  for (const n of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 60]) { const S = nearly(n, S => { S.big = true; S.site = R.newSite(3); S.site.lv.tree = 7; S.land.n = 1; S.land.place = 'coast'; S.land.att[0] = true; }), said = R.wakeNext(S); assert.ok(R.doWinter(S) > 0); assert.equal(R.passes(S), n); const a = kept(S), b = lost(S);
    for (const k in PAGE_AT) assert.deepEqual([a[k], b[k]], [n >= PAGE_AT[k], n < PAGE_AT[k]], `${k} after ${n}`);
    assert.deepEqual([S.echoes, S.dead, S.sp, S.blaze, S.returns, S.life.made], [0, 0, 0, 0, 0, 0], 'loose things after ' + n); assert.equal(S.codes, R.CODES_P, 'the codes from the first time on'); assert.equal(R.year(S), BACK[Math.min(n, 9) - 1], 'year after ' + n); assert.equal(said, R.year(S), 'the question names the same year'); assert.equal(R.YEAR_0 + R.YEAR_STEP * R.wakeSteps(S), R.year(S)); own(S, 5); S.posted = R.orderFrom('', S.crew); assert.deepEqual(all(R.fromSave(all(S))), all(S)); }
  // a game not yet at Tessaly, one whose hive still holds and one inside a turning keep the first four pages and no more
  const four = S => { const a = kept(S); assert.deepEqual(Object.keys(a).filter(k => a[k]), ['growths', 'roots', 'bark', 'mind']); assert.equal(S.sec, 3); };
  for (const f of [S => { S.sec = S.coreSec = 9; S.best = 1e190; S.told = {}; S.log = []; }, S => { S.won = 0; S.fight.g = 0; }]) { const S = nearly(60, f); assert.ok(!R.keeps(S, 1)); R.doWinter(S); four(S); }
  const T = begun('gardens1', S => { S.won = R.GROUNDS.length; S.winters = 70; S.buds = 210; }); assert.ok(!R.outgrows(T) && R.passes(T.beside[0]) >= 60); lateIn(T); T.blaze = 5; T.mem.sap = 3; T.winters = 0; assert.ok(R.doWinter(T)); assert.deepEqual([T.mem.tier4, T.mem.sap, T.fire, T.sec, T.codes, T.fight.g], [1, 0, 0, 0, R.CODES_P, 0], 'a turning counts its own times');
});
test('the Eddy never throws her forward: from an early section she wakes there at most, and the question says so', () => {
  for (const [n, sec, y] of [[7, 7, 390], [8, 7, 390], [9, 8, 420], [9, 9, 450], [9, 10, 480]]) { const S = nearly(n, S => { S.sec = sec; S.coreSec = 10; }), said = R.wakeNext(S); R.doWinter(S); assert.deepEqual([S.sec, R.year(S), said], [Math.min(sec, n === 7 ? 8 : 10), y, y], `${n} from ${sec}`); }
  const S = nearly(8); S.buds = 21; S.blaze = 24; assert.equal(R.wakeNext(S), 480, 'the steps kindled this time count for the time it asks about'); S.blaze = 21; assert.equal(R.wakeNext(S), 420);
});
test('the kept site on Tessaly goes on where it stood, and no step of it is paid twice', () => {
  const S = nearly(9, S => { S.site = R.newSite(3, S.ms / 1000); S.land.n = 1; S.land.place = 'coast'; }), steps = R.siteSteps(S), pay = steps * (steps + 1) / 2; assert.ok(steps >= 8); assert.ok(R.doWinter(S) > 0); assert.deepEqual([S.land.pts, S.land.best, S.land.n, R.siteSteps(S)], [pay, steps, 1, steps]); assert.equal(R.groundGain(S), 0);
  const was = S.site.forage; R.advance(S, 60e3); assert.ok(S.site.y === 3 && S.site.forage !== was && S.land.n === 1, 'it works on, and she does not land again'); S.winters++; S.buds += 3; Object.assign(S, {blaze:S.buds + 1}); R.doWinter(S); assert.equal(S.land.pts, pay + R.groundGain(S));
});
test('which times through count: one for every three steps of the furthest fire, six for each try of a turning', () => {
  const c = (w, b, tries = {}) => R.passes(orbiter(S => { S.winters = w; S.buds = b; S.tries = tries; }));
  assert.deepEqual([c(5, 9), c(3, 9), c(2, 9), c(50, 11), c(50, 12), c(0, 90)], [3, 3, 2, 3, 4, 0]);
  const t = (n, eddy) => ({...won(n), eddy}); assert.deepEqual([c(0, 0, {roots1:t(1, 6)}), c(0, 0, {roots1:t(1, 7)}), c(0, 0, {roots1:t(2, 13)}), c(4, 12, {roots1:t(1, 2), bark1:t(1, 9)})], [6, 6, 12, 12]);
  // short trips tapped together bring nothing more
  const S = orbiter(S => { S.winters = 3; S.buds = 9; S.blaze = 1; }); for (let i = 0; i < 40; i++) { assert.equal(R.doWinter(S), 0); Object.assign(S, {sec:10, kindled:true, fire:10, blaze:1}); } assert.deepEqual([S.winters, R.passes(S)], [43, 3]);
});
test('with the hive kept loose, the fighting is over as soon as the Contested Boughs open, and not one count sooner', () => {
  for (const n of [7, 8]) { const S = nearly(n); R.doWinter(S); Object.assign(S, {sec:R.WATCH - 1, returns:9}); S.fight.g = 0; S.life.made = R.SECTIONS[R.WATCH].at / R.sapU(S); R.pulse(S); assert.equal(S.sec, R.WATCH); assert.equal(R.hiveLoose(S), n === 8, 'after ' + n); }
  // a fight that is going on when the count is reached goes on; the gift comes with the next opening
  const F = orbiter(S => { S.coreSec = 10; S.won = R.GROUNDS.length; S.winters = 8; S.buds = 24; S.fight.g = 1; S.sec = 9; }); R.pulse(F); assert.ok(F.fight.g < R.GROUNDS.length);
  // ... and Tessaly waits for the end of that fight, also with sap enough
  F.life.made = Math.max(F.life.made, R.SECTIONS[10].at / R.sapU(F)); R.pulse(F); assert.deepEqual([F.sec, F.fight.g < R.GROUNDS.length, R.keeps(F, R.KEEP_HIVE)], [9, true, true]); F.fight.g = R.GROUNDS.length; R.pulse(F); assert.equal(F.sec, 10);
});
test('outgrown: new steps set their core memories at once, and they place themselves', () => {
  const at = (n, f) => orbiter(S => { S.told.orbit = 1; S.won = R.GROUNDS.length; S.winters = n; S.buds = S.blaze = 180; f && f(S); }), step = S => { S.burn = R.fireReq(S); R.pulse(S); };
  const sum = S => R.coreSum(S) + S.pts;
  for (const n of [59, 60]) { const S = at(n), was = sum(S); step(S); assert.equal(S.blaze, 181); assert.deepEqual([S.buds, sum(S) - was], n === 60 ? [181, 181] : [180, 0], 'a step after ' + n); if (n === 60) { assert.equal(R.winterGain(S), 0); assert.ok(R.CORE.every(x => R.coreCost(S, x.id) > S.pts)); const b = sum(S); assert.equal(R.doWinter(S), 0); assert.equal(sum(S), b, 'going back sets nothing twice'); assert.equal(S.sec, 10); } }
  // a game that was there before 0.42.0: at its first moment played, away or watched
  for (const n of [59, 60]) { const S = at(n, S => { S.pts = 50; S.blaze = 183; }), was = sum(S), L = R.fromSave(all(S)); assert.equal(L.pts, 50, 'loading alone changes nothing'); R.advance(L, 1); assert.equal(sum(L) - was, n === 60 ? 181 + 182 + 183 : 0); assert.equal(L.pts === 50, n === 59); }
  // the core memories of a turning place themselves too, and the times through in it can be the last ones missing
  const T = begun('gardens1', S => { S.won = R.GROUNDS.length; S.winters = 58; S.buds = S.blaze = 180; S.pts = 0; }); T.winters = 3; T.blaze = 20; finish(T); assert.equal(T.trial, ''); assert.ok(R.keeps(T, R.FREE)); assert.ok(R.CORE.every(x => R.coreCost(T, x.id) > T.pts) && R.coreSum(T) > 0);
  // two days away give what two days played give
  const A = at(60, S => { S.buds = S.blaze = 12; S.burn = R.fireReq(S) * (1 - 1e-6); for (const x of R.TRIALS) S.tries[x.id] = {...won(), eddy:6}; }); own(A, 5); A.posted = R.orderFrom('', A.crew); const B = R.fromSave(all(A)); R.advance(A, 4 * 36e5); for (let i = 0; i < 48; i++) R.advance(B, 3e5); assert.deepEqual(all(A), all(B)); assert.ok(A.buds > 12 && A.buds === A.blaze);
});
test('kept K-7s and studies take their posts, their order and their desk along', () => {
  const go = (n, f) => { const S = nearly(n, f); R.doWinter(S); return S; }, mine = S => { S.posted = R.orderFrom('4402', S.crew); };
  { const was = nearly(5, mine).posted, a = go(4, mine), b = go(5, mine); assert.deepEqual([a.posted, a.postPlan, b.posted, b.postPlan], ['', was, was, was], 'gone, its order is followed; kept, both are the same'); }
  const late = R.STUDIES.find(x => x.sec > 5).id; assert.deepEqual([go(6, S => { S.desk = late; }).desk, go(8, S => { S.desk = late; }).desk], ['', late]);
  // cold review: K-7s waiting under an old ward-lock stay waiting; before the Gardens are open again there is no post to go to
  const W = go(5, S => { S.crew = {sapline:0, beds:0, hush:0, breach:0, desk:0}; S.free = 40; S.lock = 'gardens'; S.share = true; S.postPlan = CREWS(99); }); assert.deepEqual([W.sec, W.lock, W.free], [4, '', 40]); W.sec = 3; R.pulse(W); assert.ok(W.free >= 40); W.sec = 4; R.pulse(W); assert.equal(W.free, 0); assert.ok(R.crewAll(W) >= 40);
  const S = go(5); assert.ok(R.retOpen(S)); assert.equal(R.year(S), 270); S.sec = 3; assert.equal(R.year(S), 260, 'K-7s move no year before the Gardens are open');
});
// 0.43.0: every finished group of turnings makes a pulse count once more, multiplied with the fire
test('eleven groups: each counts once all its turnings are won, in any order, and a page won whole before finishes none', () => {
  assert.equal(R.GROUPS.length, 11); assert.deepEqual(R.GROUPS.flat().sort(), R.TRIALS.map(x => x.id).sort()); for (const g of R.GROUPS) assert.ok(g.length === 1 ? PAIRS.some(x => x.id === g[0]) : g.length === 3 && new Set(g.map(id => R.TRIALS.find(x => x.id === id).page)).size === 1, g.join());
  const at = (ids, f) => orbiter(S => { S.core.nerve = 4; for (const id of ids) S.tries[id] = won(3); f && f(S); }), n = (ids, f) => R.groupsWon(at(ids, f)); assert.equal(n([]), 0); assert.equal(n([], S => { S.lone = PAGES; }), 0); assert.equal(n(['roots1', 'roots2'], S => { S.lone = PAGES; }), 0);
  for (const g of R.GROUPS) { assert.equal(n(g), 1, g.join()); assert.equal(n(g.slice().reverse()), 1); for (const id of g) assert.equal(n(g.filter(x => x !== id)), 0, 'without ' + id); }
  R.GROUPS.forEach((_, i) => { const S = at(R.GROUPS.slice(0, i + 1).flat()); assert.deepEqual([R.groupsWon(S), R.pulseN(S), R.pulseN(R.fromSave(all(S)))], [i + 1, 15 * (i + 2), 15 * (i + 2)]); S.core.nerve = 0; assert.equal(R.pulseN(S), 11 * (i + 2)); S.fire = 0; assert.equal(R.pulseN(S), i + 2); });
});
test('inside, only the groups count whose turnings all count there; the moment a group is finished it counts at home', () => {
  const inside = (id, have) => { const S = begun(id, S => { for (const k of have) S.tries[k] = won(); }); return [R.groupsWon(S), R.pulseN(S)]; }, every = R.TRIALS.map(x => x.id);
  assert.deepEqual(inside('roots1', []), [0, 1]); assert.deepEqual(inside('roots2', every), [10, 11], 'its own part\u2019s group rests'); assert.deepEqual(inside('barkmind', []), [2, 3]); assert.deepEqual(inside('barkmind', every), [10, 11], 'done again'); assert.deepEqual(inside('all1', []), [10, 11]); assert.deepEqual(inside('all1', every), [10, 11]); assert.deepEqual(inside('all3', []), [10, 11]);
  for (const [id, a] of [['roots1', 0], ['roots2', 0], ['roots3', 1], ['barkmind', 3], ['all2', 10], ['all3', 11]]) { const S = begun(id); finish(S); assert.equal(R.groupsWon(S), a, id); const k = R.pulseN(S); assert.ok(R.beginTrial(S, id)); finish(S); assert.equal(R.pulseN(S), k, 'again: ' + id); }
});
test('a pulse that counts six times before the fire makes six times as much of everything it makes', () => {
  const at = ids => { const S = G(S => { S.sec = 4; S.life.n[1] = 100; S.wp = 1; for (const id of ids) S.tries[id] = won(); S.life.n[0] = 1000; }); const w = [R.makes(S, 0), R.makes(S, 1)]; R.pulse(S, true); return [S.life.made / w[0] / (S.life.n[0] / 1000), (S.life.n[0] - 1000) / w[1], S.life.pulses, S.wp - 1, S.sp, S.tp]; };
  const a = at([]), b = at(PAIRS.map(x => x.id)); a.forEach((v, i) => assert.ok(Math.abs(v - 1) < 1e-9, i + ' ' + v)); b.forEach((v, i) => assert.ok(Math.abs(v - 6) < 1e-9, i + ' ' + v));
});
test('with all eleven groups, at home and inside: time away gives what time played gives, and nothing breaks', () => {
  for (const mk of [() => orbiter(S => { S.told.orbit = 1; S.won = R.GROUNDS.length; S.core.nerve = 20; S.life.sr = 90; for (const x of R.TRIALS) S.tries[x.id] = won(); }), () => begun('all3')]) {
    const a = R.fromSave(all(mk())), b = R.fromSave(all(a)); for (const S of [a, b]) { own(S, 5); S.plan = EACH; S.postPlan = CREWS(99); S.autoGraft = S.autoMem = S.autoBark = S.share = S.move = true; } R.advance(a, 6 * 36e5); for (let i = 0; i < 360; i++) R.advance(b, 6e4);
    assert.deepEqual(all(a), all(b)); assert.deepEqual(R.holes(a), []); assert.deepEqual(all(R.fromSave(all(a))), all(a)); assert.ok(R.pulseN(a) >= 12 || a.trial === 'all3' && R.pulseN(a) >= 11, R.pulseN(a));
  }
});
// 0.63.0: five more memories, one with each section of Act II
test('the five memories of Act II open one with each section, after Sweeter sap, and stay open once she has been there', () => {
  const at = (sec, f) => C(S => { S.sec = sec; S.mem.sap = 1; f && f(S); }), open = S => FIVE.filter(id => R.memOpen(S, id));
  for (let i = 0; i <= 5; i++) assert.deepEqual(open(at(5 + i)), FIVE.slice(0, i), 'section ' + (5 + i)); assert.deepEqual(open(at(10, S => { S.mem.sap = 0; })), []); assert.deepEqual(open(at(2, S => { S.early = true; })), FIVE);
  const S = at(5, S => { S.echoes = 1e30; S.returns = 5; }); for (const id of FIVE) assert.ok(!R.remember(S, id)); S.sec = 6; S.echoes = 1e10 - 1e3; assert.ok(!R.remember(S, 'mdead')); S.echoes = 1e10; assert.ok(R.remember(S, 'mdead')); assert.deepEqual([S.echoes, S.mem.mdead, R.memCost(S, 'mdead')], [0, 1, 3.5e10]);
});
test('each of the five strengthens one thing, three times over when full, and nothing else', () => {
  const does = {mdead:R.woundYield, mgrow:S => R.makes(S, 2), mtend:R.tendSpeed, mfire:R.fireGain, msap:R.sapMult}, mk = f => C(S => { S.sec = 10; S.mem.sap = 1; S.life.sr = 200; S.life.n[2] = 1; f && f(S); });
  for (const id of FIVE) { const a = mk(), b = mk(S => { S.mem[id] = 12; }), c = mk(S => { S.mem[id] = 6; }); for (const k of FIVE) { assert.ok(Math.abs(does[k](b) / does[k](a) - (k === id ? 3 : 1)) < 1e-9, id + ' on ' + k); assert.ok(Math.abs(does[k](c) / does[k](a) - (k === id ? Math.sqrt(3) : 1)) < 1e-9, id + ' half on ' + k); } assert.equal(R.echoGain(a), R.echoGain(b)); assert.equal(R.studyGain(a), R.studyGain(b)); assert.equal(R.pulseSpeed(a), R.pulseSpeed(b)); }
});
test('the second storey is told of once, when the first of the five can be paid or has been, after a return', () => {
  const mk = f => C(S => { S.sec = 6; S.kindled = true; S.returns = 3; S.mem.sap = 1; f(S); }), says = f => R.tell(mk(f)).some(b => b.id === 'storey');
  assert.deepEqual([says(S => { S.echoes = 1e10 - 1e3; }), says(S => { S.echoes = 1e10; }), says(S => { S.mem.mdead = 1; }), says(S => { S.echoes = 1e10; S.returns = 0; }), says(S => { S.echoes = 1e10; S.sec = 5; })], [false, true, true, false, false]);
  const S = mk(S => { S.echoes = 1e10; }); R.tell(S); assert.ok(!R.tell(S).some(b => b.id === 'storey') && !R.tell(R.fromSave(all(S))).some(b => b.id === 'storey'), 'once');
});
test('the second storey is told of at home alone, so that nobody hears it twice', () => {
  const S = C(S => { S.sec = 6; S.kindled = true; S.returns = 3; S.mem.sap = 1; S.echoes = 1e10; }); S.trial = 'bark1'; assert.ok(!R.tell(S).some(b => b.id === 'storey'), 'inside a turning'); S.trial = ''; assert.ok(R.tell(S).some(b => b.id === 'storey'), 'at home');
});
// 0.64.0: every text on the rewards for Grafts names the memories that get the levels, all of them and no other
test('the rewards for Grafts name exactly the memories that get more levels', () => {
  const more = R.MEMORY.filter(m => m.more).map(m => m.name), rest = R.MEMORY.filter(m => m.name && !m.more).map(m => m.name), gifts = [...R.LONE, ...R.TRIALS].filter(x => x.id === 'grafts' || x.page === 'grafts' || (x.pages || []).includes('grafts') && !x.round);
  assert.equal(more.length, 4); assert.deepEqual(gifts.map(x => x.id), ['grafts', 'grafts1', 'grafts2', 'grafts3', 'graftsgardens', 'rootsgrafts']);
  const told = R.STORY.filter(b => ['looking', ...gifts.slice(1).map(x => 'won_' + x.id)].includes(b.id)).map(b => b.x); assert.equal(told.length, 6);
  for (const t of [...gifts.map(x => x.gift), ...told]) { for (const n of more) assert.ok(t.includes(n), n + ' in: ' + t); for (const n of rest) assert.ok(!t.includes(n), n + ' in: ' + t); assert.ok(!/memories of sap/.test(t)); }
});
test('the five go with the other memories: a return keeps them, the Eddy takes them until the core keeps grafted memory', () => {
  const keep = n => { const S = settled(S => { S.tries = {}; S.winters = n - 1; S.buds = 3 * n; S.blaze = 3 * n + 1; for (const id of FIVE) S.mem[id] = 5; }); assert.ok(R.doWinter(S) > 0); return FIVE.map(id => S.mem[id]).join(); }; assert.deepEqual([keep(R.KEEP_MEM - 1), keep(R.KEEP_MEM)], ['0,0,0,0,0', '5,5,5,5,5']);
  const S = settled(S => { for (const id of FIVE) S.mem[id] = 5; S.life.sr = 900; }); assert.ok(R.doReturn(S)); assert.deepEqual(FIVE.map(id => S.mem[id]), [5, 5, 5, 5, 5]);
});
// 0.50.0: the memory after orbit. A game long in orbit, with every other memory full
const settled = f => { const S = R.fromSave(JSON.parse(require('fs').readFileSync(require('path').join(__dirname, 'fixtures', 'v6-outgrown.json'), 'utf8'))); S.autoMem = S.autoRet = false; for (const m of R.MEMORY) if (!m.open && !m.orbit) S.mem[m.id] = R.topLv(S, m); S.mem.lasting = 0; S.echoes = 0; own(S, 999); f && f(S); return S; };
test('the memory after orbit opens at home from orbit on alone: never before, never in a turning', () => {
  const open = S => R.memOpen(S, 'lasting'), A = settled(); assert.ok(A.big && A.trial === '' && open(A)); A.big = false; assert.ok(!open(A)); A.big = true; A.mem.sap = 0; assert.ok(!open(A), 'after Sweeter sap, like the others');
  const B = settled(S => { S.big = false; S.echoes = 1e30; }); assert.ok(!R.remember(B, 'lasting')); R.spendEchoes(B); assert.deepEqual([B.mem.lasting, B.echoes], [0, 1e30]);
  const T = settled(S => { S.mem.lasting = 9; before(S, 'bark1'); delete S.tries.bark1; }); assert.ok(R.beginTrial(T, 'bark1')); T.mem.sap = 5; T.echoes = 1e40; assert.ok(!open(T) && T.mem.lasting === 0); R.spendEchoes(T); assert.equal(T.mem.lasting, 0); assert.equal(R.mainOf(T).mem.lasting, 9, 'at home it rests as it was');
});
test('the memory after orbit: 1e17 echoes first, each level ten times dearer and everything 10% stronger, without a last one in reach', () => {
  const S = settled(S => { S.echoes = 1e17 - 1e3; }); assert.ok(!R.remember(S, 'lasting')); S.echoes = 1e17; assert.ok(R.remember(S, 'lasting')); assert.deepEqual([S.echoes, S.mem.lasting, R.memCost(S, 'lasting')], [0, 1, 1e18]);
  S.echoes = 1.5e21; assert.deepEqual(R.spendEchoes(S), Array(4).fill('lasting')); assert.equal(S.mem.lasting, 5); assert.ok(Math.abs(S.echoes / 3.89e20 - 1) < 1e-9, 'spent until the next level is too dear: ' + S.echoes);
  const a = settled(), b = settled(S => { S.mem.lasting = 7; }), near = (x, y) => assert.ok(Math.abs(x / y - 1) < 1e-6, x + ' ' + y), w = Math.pow(1.1, 7); near(R.allV(b) / R.allV(a), w); for (const f of [S => R.makes(S, 2), R.woundYield, R.studyGain, R.tendSpeed, R.fireGain, R.echoGain, R.sapMult]) near(f(b) / f(a), w); assert.equal(R.pulseSpeed(a), R.pulseSpeed(b));
  const m = R.MEMORY.find(x => x.id === 'lasting'); assert.equal(m.eff(7), 'Everything \u00d7' + R.fx(w)); const E = settled(S => { S.mem.lasting = 279; S.echoes = 1e300; }); assert.ok(Number.isFinite(R.memCost(E, 'lasting')) && Number.isFinite(R.allV(E)));
});
test('the memory after orbit goes with the others: a return keeps it, the Eddy takes it until the core keeps grafted memory', () => {
  const keep = n => { const S = settled(S => { S.tries = {}; S.winters = n - 1; S.buds = 3 * n; S.blaze = 3 * n + 1; S.mem.lasting = 5; }); assert.ok(R.doWinter(S) > 0); return S.mem.lasting; }; assert.deepEqual([keep(R.KEEP_MEM - 1), keep(R.KEEP_MEM)], [0, 5]);
  const S = settled(S => { S.mem.lasting = 5; S.life.sr = 900; }); assert.ok(R.doReturn(S)); assert.equal(S.mem.lasting, 5);
});
test('the ninth pod is told of once every other is full and its first level can be paid, or has been', () => {
  const says = f => R.tell(settled(f)).some(b => b.id === 'ninth'), m = R.memCost(settled(), 'lasting');
  assert.deepEqual([says(S => { S.echoes = m - 1e5; }), says(S => { S.echoes = m; }), says(S => { S.mem.lasting = 1; }), says(S => { S.echoes = m; S.mem.sap--; }), says(S => { S.echoes = m; S.big = false; }), says(S => { S.echoes = m; S.returns = 0; })], [false, true, true, false, false, false]);
  const S = settled(S => { S.echoes = m; }); R.tell(S); assert.ok(!R.tell(S).length && R.fromSave(all(S)).told.ninth, 'once');
});
// 0.51.0: the root after orbit. The same game, with n rings in all to place points for
const rooted = (n, f) => settled(S => { S.autoGraft = false; S.plan = []; S.au.roots = 999; S.life.sr = n; S.life.pr = 0; S.core.root = 0; R.clearGrafts(S); f && f(S); }), NINE = R.GRAFTS.filter(x => !x.orbit), FULL = NINE.reduce((a, x) => a + x.max, 0);
test('the root after orbit opens at home from orbit on alone: never before, never in a turning', () => {
  const A = rooted(300); assert.ok(A.big && A.trial === '' && R.graftOpen(A, 'below') && R.graft(A, 'below')); assert.equal(A.life.graft.below, 1); A.big = false; assert.ok(!R.graftOpen(A, 'below') && !R.graft(A, 'below'));
  const B = rooted(300, S => { S.big = false; S.autoGraft = true; S.plan = [...EACH, ...Array(50).fill('below')]; }); R.shareRoots(B); assert.deepEqual([B.life.graft.below, R.graftAll(B)], [0, FULL], 'before orbit the nine fill and the rest waits');
  const T = rooted(300, S => { before(S, 'bark1'); delete S.tries.bark1; S.autoGraft = true; S.plan = [...EACH, ...Array(50).fill('below')]; R.shareRoots(S); }), n = T.life.graft.below; assert.ok(n > 0 && R.beginTrial(T, 'bark1')); T.sec = 10; T.life.sr = 300; assert.ok(!R.graftOpen(T, 'below') && !R.graft(T, 'below')); R.shareRoots(T); assert.equal(T.life.graft.below, 0); assert.equal(R.mainOf(T).life.graft.below, n, 'at home it rests as it was');
});
test('the root after orbit: every point makes everything 1% stronger, the reward of Roots counts for it, and no last one is in reach', () => {
  const a = rooted(900), b = rooted(900, S => { for (let i = 0; i < 70; i++) assert.ok(R.graft(S, 'below')); }), near = (x, y) => assert.ok(Math.abs(x / y - 1) < 1e-6, x + ' ' + y), w = Math.pow(1.01, 70); near(R.graftV(a, 'below'), 1);
  for (const S of [a, b]) { S.tries = {}; S.lone = []; } near(R.allV(b) / R.allV(a), w); for (const f of [S => R.makes(S, 2), R.woundYield, R.studyGain, R.tendSpeed, R.fireGain, R.echoGain, R.sapMult]) near(f(b) / f(a), w); assert.equal(R.pulseSpeed(a), R.pulseSpeed(b));
  for (const S of [a, b]) S.lone = ['roots']; near(R.graftV(b, 'below'), Math.pow(w, 1.1)); near(R.allV(b) / R.allV(a), Math.pow(w, 1.1));
  const x = R.GRAFTS.at(-1); assert.deepEqual([x.id, x.per, x.max + FULL], ['below', 1.01, R.ORDER_MAX], 'a save holds every point there can be'); b.life.graft.below = x.max; assert.ok(Number.isFinite(R.allV(b)));
});
test('the root after orbit goes by the order too, but behind every other place of it, and a return empties it', () => {
  const plan = ['below', 'below', ...EACH, ...Array(200).fill('below')]; for (const n of [50, 150, FULL]) { const S = rooted(n, S => { S.plan = plan; }); R.shareRoots(S); assert.deepEqual([S.life.order, S.life.graft.below], [EACH.slice(0, n), 0], 'the nine first: ' + n); }
  const S = rooted(FULL + 137, S => { S.autoGraft = true; S.plan = plan; }); R.shareRoots(S); assert.deepEqual([S.life.graft.below, R.graftPts(S), NINE.every(x => S.life.graft[x.id] === x.max)], [137, 0, true]); const order = S.life.order; R.shareRoots(S); assert.equal(S.life.order, order, 'nothing is laid out anew once it stands');
  assert.ok(R.ungraft(S, 'below') && S.life.graft.below === 136 && R.graftPts(S) === 1); assert.ok(R.graft(S, 'below'));
  const was = S.life.order.slice(); S.autoRet = false; assert.ok(R.doReturn(S)); assert.equal(S.life.graft.below, 0); assert.deepEqual(S.plan, was); S.life.sr = FULL + 200; S.life.pr = 0; R.shareRoots(S); assert.deepEqual([S.life.order, R.graftPts(S)], [was.concat(Array(63).fill('below')), 0], 'past the last life they go on there');
});
test('following the last life: once the nine are full what is left goes into the root after orbit, which comes behind every other place', () => {
  const nine = NINE.flatMap(x => Array(x.max).fill(x.id)), mk = (n, plan, f) => rooted(n, S => { S.autoGraft = true; S.plan = plan; f && f(S); R.shareRoots(S); }), got = S => [S.life.graft.below, R.graftPts(S)];
  assert.deepEqual(got(mk(FULL + 41, nine)), [41, 0], 'also without a place in the order'); assert.deepEqual(got(mk(FULL + 41, nine.slice(1).concat(['below']))), [41, 0]); assert.deepEqual(got(mk(FULL + 41, nine.concat(['below']), S => { S.big = false; })), [0, 41]);
  const H = mk(FULL + 41, nine, S => { S.lock = 'roots'; }); assert.equal(H.life.graft.below, 0);
  // the second look at 0.51.0: the root after orbit comes behind every other place of the order, and waits for those of a root still shut
  const beat = nine.filter(x => x !== 'beat').concat(Array(20).fill('below'), Array(10).fill('beat')), B = mk(FULL + 4, beat); assert.deepEqual([B.life.graft.beat, ...got(B)], [10, 4, 0]);
  const D = mk(FULL + 4, nine.concat(Array(9).fill('below')), S => { S.sec = 5; }); assert.ok(!R.graftOpen(D, 'draught')); assert.deepEqual(got(D), [0, 24], 'the Draught root is shut: its points wait'); D.sec = 10; R.shareRoots(D); assert.deepEqual([D.life.graft.draught, ...got(D)], [20, 4, 0]);
  const below = R.GRAFTS.find(x => x.id === 'below'), draught = R.GRAFTS.find(x => x.id === 'draught');
  { const M = mk(FULL + 900, nine); R.shareRoots(M); assert.deepEqual(got(M), [below.max, 900 - below.max], 'full at its own end'); assert.equal(R.planNext(M), null); M.life.graft.below--; assert.equal(R.planNext(M).id, 'below'); M.big = false; assert.equal(R.planNext(M), null, 'and only from orbit on'); }
  { const W = mk(FULL + 4, ['below'].concat(nine), S => { S.sec = 5; }); assert.equal(R.planNext(W, true), null, 'the order alone waits for a root still shut, too'); W.sec = 10; W.life.graft.draught = draught.max; assert.equal(R.planNext(W, true).id, 'below'); }
  const E = mk(100, ['below', 'below', 'deep']); assert.deepEqual([E.life.graft.deep, ...got(E)], [1, 0, 0], 'the order is over: the others are filled first');
});
test('the plumb root is told of once the nine are full and a point is left over, or has gone into it', () => {
  const says = (n, f) => R.tell(rooted(n, S => { for (const x of NINE) for (let i = 0; i < x.max; i++) R.graft(S, x.id); f && f(S); })).some(b => b.id === 'plumb');
  assert.deepEqual([says(FULL), says(FULL + 1), says(FULL + 1, S => R.graft(S, 'below')), says(FULL + 1, S => R.ungraft(S, 'echo')), says(FULL + 1, S => { S.big = false; })], [false, true, true, false, false]);
  const S = rooted(FULL + 5, S => { S.autoGraft = true; S.plan = EACH; R.shareRoots(S); }); assert.ok(R.tell(S).some(b => b.id === 'plumb')); assert.ok(!R.tell(S).length && R.fromSave(all(S)).told.plumb, 'once');
});
// 0.52.0: the study after orbit. The same game, with every other study finished
const read9 = f => settled(S => { for (const x of R.STUDIES) S.study[x.id] = x.orbit ? 0 : R.topLv(S, x); S.put.sum = 0; S.life.pts = 0; S.desk = ''; S.move = false; S.lock = ''; f && f(S); }), takes = S => R.studySort(S).map(x => x.id);
test('the study after orbit is there at home from orbit on alone: never before, never in a turning', () => {
  const A = read9(); assert.ok(A.big && A.trial === ''); assert.deepEqual(takes(A), ['sum']); assert.ok(R.choose(A, 'sum') && A.desk === 'sum'); A.big = false; assert.deepEqual(takes(A), []); assert.ok(!R.choose(A, 'sum'));
  const B = read9(S => { S.big = false; S.move = true; S.life.pts = 1e30; }); R.studyFlow(B); assert.deepEqual([B.study.sum, B.life.pts], [0, 1e30]);
  const T = read9(S => { S.study.sum = 9; S.desk = 'sum'; before(S, 'bark1'); delete S.tries.bark1; }); assert.ok(R.beginTrial(T, 'bark1')); T.sec = 10; T.kindled = true; for (const x of R.STUDIES) if (!x.orbit) T.study[x.id] = R.topLv(T, x); T.move = true; T.life.pts = 1e40; assert.deepEqual(takes(T), []); R.studyFlow(T); assert.equal(T.study.sum, 0); assert.equal(R.mainOf(T).study.sum, 9, 'at home it rests as it was');
});
test('the study after orbit: 1e15 points first, each level ten times dearer and everything 10% stronger, without a last one in reach', () => {
  const S = read9(S => { S.desk = 'sum'; S.life.pts = 1e15 - 1; }); R.studyFlow(S); assert.deepEqual([S.study.sum, S.life.pts], [0, 0]); S.life.pts = 1; R.studyFlow(S); assert.deepEqual([S.study.sum, R.studyCost(S, 'sum')], [1, 1e16]); assert.ok(S.put.sum + S.life.pts < 1, 'paid in full, but for the last digits');
  S.life.pts = 1.5e19; R.studyFlow(S); assert.equal(S.study.sum, 5); assert.equal(S.life.pts, 0); assert.ok(Math.abs(S.put.sum / 3.89e18 - 1) < 1e-9, 'the rest is in the next level: ' + S.put.sum);
  const a = read9(), b = read9(S => { S.study.sum = 7; }), near = (x, y) => assert.ok(Math.abs(x / y - 1) < 1e-6, x + ' ' + y), w = Math.pow(1.1, 7); near(R.allV(b) / R.allV(a), w); for (const f of [S => R.makes(S, 2), R.woundYield, R.studyGain, R.tendSpeed, R.fireGain, R.echoGain, R.sapMult]) near(f(b) / f(a), w); assert.equal(R.pulseSpeed(a), R.pulseSpeed(b));
  const x = R.STUDIES.at(-1); assert.deepEqual([x.id, x.eff(7)], ['sum', 'Everything \u00d7' + R.fx(w)]); const E = read9(S => { S.study.sum = 279; }); assert.ok(Number.isFinite(R.studyCost(E, 'sum')) && Number.isFinite(R.allV(E)));
});
test('the study after orbit comes behind every other one: with the move-on switch a study that can rise again goes first, chosen by hand it holds', () => {
  for (const move of [true, false]) { const S = read9(S => { S.desk = 'sum'; S.move = move; S.study.flow--; S.study.tempo--; S.life.pts = 1e14; }); R.studyFlow(S, 99); assert.deepEqual([S.study.flow === R.topLv(S, R.STUDIES[0]), S.study.tempo === 10, S.desk, S.life.pts], [move, move, 'sum', 0]); assert.ok(S.put.sum > (move ? 9e13 : 9.99e13) && (move ? S.put.sum < 1e14 : S.put.sum === 1e14)); }
  const M = read9(S => { S.desk = 'flow'; S.move = true; S.study.flow--; S.life.pts = 5; }); R.studyFlow(M); assert.deepEqual([M.desk, M.put.flow], ['flow', 5], 'another one chosen by hand is still finished first');
  assert.ok(R.studyLast(M, 'sum') && !R.studyLast(M, 'flow') && !R.choose(M, 'sum')); assert.deepEqual([M.desk, M.move], ['flow', true], 'chosen too early it leaves the desk alone'); M.move = false; assert.ok(!R.studyLast(M, 'sum') && R.choose(M, 'sum') && M.desk === 'sum'); const F = read9(S => { S.move = true; }); assert.ok(R.choose(F, 'sum') && F.desk === 'sum' && F.move, 'nothing else can rise');
});
test('the study after orbit goes with the others: a return keeps it, the Eddy takes it until the core keeps studies, and points don\u2019t wait for it then', () => {
  const go = (n, move) => { const S = read9(S => { S.tries = {}; S.winters = n - 1; S.buds = 3 * n; S.blaze = 3 * n + 1; S.study.sum = 5; S.put.sum = 7; S.desk = 'sum'; S.move = move; }); assert.ok(R.doWinter(S) > 0); return [S.study.sum, S.put.sum, S.desk]; };
  for (const move of [true, false]) assert.deepEqual([go(R.KEEP_MIND - 1, move), go(R.KEEP_MIND, move)], [[0, 0, ''], [5, 0, 'sum']]);
  const S = read9(S => { S.study.sum = 5; S.put.sum = 7; S.life.sr = 900; }); assert.ok(R.doReturn(S)); assert.deepEqual([S.study.sum, S.put.sum], [5, 7]);
});
test('the study after orbit is told of once the other eight are finished', () => {
  const says = f => R.tell(read9(f)).some(b => b.id === 'sum'); assert.deepEqual([says(), says(S => { S.study.steady--; }), says(S => { S.big = false; }), says(S => { S.sec = 2; })], [true, false, false, false]);
  const S = read9(); R.tell(S); assert.ok(!R.tell(S).length && R.fromSave(all(S)).told.sum, 'once');
});
// It also holds the prices of All hands and The remainder in check: at three times a level in place of ten, tried for 0.77.0, this game stood at the ceiling within an hour
test('with the ceiling at 1.3e600 a game goes on past the old one of 1.5e500: more sap, more sap rings', () => {
  const S = settled(S => { S.autoMem = S.autoRet = S.autoGraft = S.share = S.move = true; for (const x of R.TRIALS) S.tries[x.id] = {n:1, set:600, ms:36e6, eddy:4, pay:600, last:36e6, news:false}; S.pts += 14000; }); R.advance(S, 2 * 36e5);
  assert.match(R.fmtSap(S, S.best), /^\d\.\d\de5[3-7]\d$/); assert.ok(S.life.sr > 209 && S.life.b[0] > 2445, S.life.sr + ' ' + S.life.b[0]); assert.deepEqual(R.holes(S), []); own(S, 5); assert.deepEqual(all(R.fromSave(all(S))), all(S));
});
// 0.55.0: how Act II ends, and the quiet stretch of the Long Dark (owner, 2026-12-26)
test('the building stock is told in the Long Dark from the fifth step on, also after an absence past Turnover, and never late', () => {
  const b = R.STORY.find(x => x.id === 'far'), at = (sec, blaze, told = {}) => { const S = R.newGame(0); Object.assign(S, {sec, blaze, told, kindled:true, fire:R.FIRE_MAX, wounds:R.HULL}); S.crew.beds = 10; return S; };
  assert.deepEqual([at(6, 9), at(7, 4), at(7, 5), at(8, 5), at(9, 20), at(8, 4), at(8, 9, {turn:1}), at(9, 9, {turn:1}), at(7, 9, {turn:1}), at(10, 40)].map(S => !!b.when(S)), [false, false, true, true, true, false, false, false, true, false]);
  const S = at(8, 6), ids = R.tell(S).map(x => x.id); assert.ok(ids.indexOf('far') >= 0 && ids.indexOf('far') < ids.indexOf('turn'), 'in its place before Turnover: ' + ids); assert.ok(!R.tell(S).some(x => x.id === 'far'));
});
test('Act II ends with houses that grow, a site still to pick, and sleepers who sleep until everything stands', () => {
  const x = id => R.STORY.find(b => b.id === id).x, S = orbiter(), ids = R.tell(S).map(b => b.id); assert.deepEqual(ids.filter(i => /^(orbit|astern|homes)$/.test(i)), ['orbit', 'astern', 'homes']);
  assert.deepEqual(R.STORY.filter(b => /Here Act II ends/.test(b.x + (b.y || ''))).map(b => b.id), ['homes']); assert.match(x('homes'), /The place is still to be picked/); assert.match(x('homes'), /Nothing is chosen, and nobody has gone down/); assert.match(x('homes'), /When everything stands/); assert.match(x('orbit'), /waking deferred until the homes stand/);
  for (const b of R.STORY) assert.ok(!/long waking|waking on schedule|lights? begins? to quicken/.test(b.x + (b.y || '')), b.id + ' has the sleepers waking');
  const O = orbiter(S => { S.told = {orbit:1, astern:1}; S.log = ['orbit', 'astern']; }); assert.ok(R.tell(O).some(b => b.id === 'homes'), 'who was in orbit before 0.55.0 hears of it too');
  const E = orbiter(S => { S.sec = 7; S.told = {orbit:1, astern:1}; }); assert.ok(!R.tell(E).some(b => b.id === 'homes'), 'not while she is back in the Eddy');
  assert.match(x('tessaly'), /enough sap and WARDEN has looked over/);
});
// 0.53.0: the long brake, a story beat alone: told once while the first boarders are fought, and nowhere else
test('the long brake is told during the Watch, before Tessaly, and changes no rule', () => {
  const b = R.STORY.find(x => x.id === 'downhill'), at = (sec, kills, g = 0) => { const S = R.newGame(0); S.sec = sec; S.kindled = true; S.fire = R.FIRE_MAX; S.wounds = R.HULL; S.crew.beds = 10; S.fight.kills = kills; S.fight.g = g; return S; };
  assert.deepEqual([at(8, 10), at(9, 0), at(9, 9), at(9, 10), at(9, 5000, 3), at(9, 5000, R.GROUNDS.length), at(10, 5000)].map(S => !!b.when(S)), [false, false, false, true, true, false, false]);
  const S = at(9, 9); R.tell(S); assert.ok(S.log.includes('watch') && !S.log.includes('downhill')); S.fight.kills = 10; assert.deepEqual(R.tell(S).map(x => x.id), ['downhill']); assert.deepEqual(R.tell(S), []); assert.equal(R.logYears(S).at(-1), R.YEAR_0 + R.YEAR_STEP * R.yearSteps(S));
  // it begins at Turnover, never pauses, and is over at the edge of the Tessaly system (owner, 2026-12-25)
  const x = id => R.STORY.find(b => b.id === id).x; assert.match(x('turn'), /close to the speed of light/); assert.match(x('downhill'), /at every pulse since/); for (const id of ['turn', 'downhill']) assert.match(x(id), /the edge of the Tessaly system/); assert.match(x('tessaly'), /the edge of the system slow enough to stay, and the long brake is over/); assert.ok(!/still braking/.test(x('tessaly')));
});
// 0.60.0: the ground, the first two years of the site on Tessaly
const ground = f => orbiter(S => { S.big = true; S.best = 1; S.scan = R.SCAN_ALL; S.told.orbit = S.told.homes = S.told.seeds = 1; f && f(S); });
const ashore = f => ground(S => { assert.ok(R.land(S, 'river')); f && f(S); });
const rich = S => Object.assign(S.site, {forage:1e9, crystal:1e9, wood:1e9});
const secs = (S, n) => { for (let i = 0; i < n; i++) R.siteTick(S, true); };
const settle = S => { S.land.att = R.BUILDS.map(() => true); for (let i = 0; i < 2e5 && !R.siteDone(S); i++) { rich(S); S.site.hit = 1e15; R.BUILDS.forEach((x, k) => R.plantRow(S, k)); R.siteTick(S, true); } };
test('the way to the ground opens at home in orbit, she lands once and where the player says, and nowhere else', () => {
  assert.ok(!R.groundOpen(R.newGame(0)) && !R.canLand(R.newGame(0))); const S = ground(); assert.ok(R.groundOpen(S) && R.canLand(S) && !R.landed(S)); assert.ok(!R.groundOpen(ground(S => { delete S.told.seeds; })), 'not before the houses are seeds'); assert.ok(!R.groundOpen(ground(S => { S.trial = 'roots1'; })), 'not in a turning');
  for (const x of ['', 'moon', undefined, 'constructor']) assert.ok(!R.land(S, x)); assert.equal(S.land.n, 0); R.advance(S, 6e4); assert.ok(!R.landed(S), 'never by herself the first time');
  assert.ok(R.land(S, 'height')); assert.deepEqual([S.land.place, S.land.n, S.site.y, S.site.forage, S.site.wood, S.site.crystal, S.site.s], ['height', 1, 1, 60, 40, 0, Math.floor(S.ms / 1000)]); assert.ok(!R.land(S, 'coast')); assert.equal(S.land.place, 'height');
  for (const f of [S => { S.sec = 9; }, S => { S.fight.g = 5; }, S => { S.land.n = 1; S.life.made = 0; }, S => { S.big = false; }]) assert.ok(!R.canLand(ground(f)));
});
test('the hearth tree comes first: nothing else is planted before it stands, and each level strengthens what is gathered and the guard', () => {
  const S = ashore(rich); assert.equal(R.BUILDS[0].id, 'tree'); for (let i = 1; i < 5; i++) assert.ok(!R.buildOpen(S, i) && !R.plantSite(S, i)); assert.ok(R.plantSite(S, 0) && !R.plantSite(S, 0), 'one at a time');
  const q = S.site.left.tree; assert.equal(q, R.buildSecs(S, 0)); secs(S, q - 1); assert.deepEqual([S.site.lv.tree, S.site.left.tree], [0, 1]); secs(S, 1); assert.deepEqual([S.site.lv.tree, S.site.left.tree], [1, 0]); for (let i = 1; i < 4; i++) assert.ok(R.buildOpen(S, i)); assert.ok(!R.buildOpen(S, 4), 'wells come in the second year');
  const T = ashore(), a = R.siteRates(T), g = R.guardPow(T); T.site.lv.tree = 7; const b = R.siteRates(T), k = R.SITE_TREE ** 7; assert.ok(Math.abs(b[0] / a[0] - k) < 1e-9 && Math.abs(b[2] / a[2] - k) < 1e-9 && Math.abs(R.guardPow(T) / g - k) < 1e-9); assert.equal(a[1], 0, 'no crystals in the first year');
});
test('a building costs forage, crystals and wood, each next one more, and takes nothing it cannot pay in full', () => {
  const S = ashore(S => { S.site.lv.tree = 1; }); assert.deepEqual(R.buildCost(S, 1), [30, 0, 20]); assert.deepEqual(R.buildCost(S, 2), [20, 0, 10]); assert.deepEqual(R.buildCost(S, 3), [10, 0, 20]); Object.assign(S.site, {forage:30, wood:19.9}); assert.ok(!R.plantSite(S, 1)); assert.deepEqual([S.site.forage, S.site.wood], [30, 19.9]); S.site.wood = 20; assert.ok(R.plantSite(S, 1)); assert.deepEqual([S.site.forage, S.site.wood], [0, 0]);
  S.site.lv.store = 3; assert.ok(Math.abs(R.buildCost(S, 2)[0] - 20 * 1.28 ** 3) < 1e-9); S.site.y = 2; assert.deepEqual(R.buildCost(S, 1), [30, 10, 20]); S.site.lv.well = 0; assert.deepEqual(R.buildCost(S, 4), [10, 20, 0]); rich(S); S.site.crystal = 19; assert.ok(!R.plantSite(S, 4)); S.site.crystal = 20; assert.ok(R.plantSite(S, 4)); assert.equal(S.site.crystal, 0);
  for (const i of [-1, 5, 6, 7, 'x', undefined]) assert.ok(!R.plantSite(S, i)); S.site.y = 1; S.site.lv.home = R.ROOM; S.site.left.home = 0; rich(S); assert.ok(!R.plantSite(S, 1), 'no room this year'); S.site.y = 2; assert.ok(R.plantSite(S, 1)); assert.ok(R.buildSecs(S, 2) < R.buildSecs(ashore(S => { S.site.lv.store = 3; }), 2), 'more hands in the second year');
});
test('stores, wells and hedges strengthen what they say, and homes the one thing of their row', () => {
  const r = f => { const S = ashore(S => { S.site.y = 2; f && f(S.site.lv); }); return [...R.siteRates(S), R.guardPow(S)]; }, z = r(), up = f => r(f).map((x, i) => +(x / z[i]).toFixed(6)), h = +Math.sqrt(1.13).toFixed(6);
  assert.deepEqual(up(l => { l.home = 5; }), [+(1.02 ** 5).toFixed(6), 1, 1, 1]); assert.deepEqual(up(l => { l.store = 1; }), [1.13, 1, h, 1]); assert.deepEqual(up(l => { l.well = 1; }), [1, 1.13, h, 1]); assert.deepEqual(up(l => { l.hedge = 1; }), [1, 1, 1, 1.13]);
});
test('nothing plants itself until the site has been whole once, attuned or not, in any year; then every kind does, the dearest first, with a switch that is on', () => {
  const at = (y, f) => { const S = ashore(S => { S.site.y = y; for (const x of R.BUILDS) if (x.from <= y) S.site.lv[x.id] = 10 * (y - 1) || 6; S.land.att = R.BUILDS.map(() => true); f && f(S); }); rich(S); return S; }, busy = S => { secs(S, 1); return R.BUILDS.filter(x => S.site.left[x.id] > 0).length; };
  assert.deepEqual([1, 2, 3, 4, 5].map(y => busy(at(y))), [0, 0, 0, 0, 0], 'by hand alone, in every year'); assert.equal(busy(at(1, S => { S.land.best = R.STEPS * R.GROUND_YEARS; })), 0, 'every building paid for by the Eddy, but not every fight won (cold review)');
  { const f = S => { S.told.whole = 1; }; assert.deepEqual([1, 2, 3, 4, 5].map(y => busy(at(y, f))), [4, 5, 6, 7, 7], 'the Ship log knows it'); assert.equal(busy(at(3, S => { f(S); S.autoSite = false; })), 0, 'the switch holds attuned kinds too'); }
  const once = S => { S.told.whole = 1; S.land.att = S.land.att.map(() => false); };
  {   // the dearest first (0.108.0, owner): with material for one alone it goes to the dearest kind, though cheaper ones could have been had
    const S = at(2, once), sum = i => R.buildCost(S, i).reduce((a, x) => a + x, 0), can = R.BUILDS.map((x, i) => i).filter(i => R.buildOpen(S, i) && S.site.lv[R.BUILDS[i].id] < R.buildMax(S)), top = can.reduce((a, i) => sum(i) > sum(a) ? i : a); assert.ok(can.length >= 4);
    const [f, c, w] = R.buildCost(S, top); Object.assign(S.site, {forage:f, crystal:c, wood:w}); R.siteTick(S, true); assert.deepEqual(can.filter(i => S.site.left[R.BUILDS[i].id] > 0), [top]);
  }
  { const S = at(2, once); R.siteTick(S, false); assert.ok(R.BUILDS.every(x => S.site.left[x.id] === 0), 'with automatic buying off it waits'); }
  { const S = at(2, S => { once(S); S.site.lv.tree = 0; }); secs(S, 1); assert.ok(S.site.left.tree > 0 && S.site.left.home === 0, 'the tree first'); }
  // built whole, and taken by the Eddy
  const W = ashore(S => { S.site.y = 5; for (const x of R.BUILDS) S.site.lv[x.id] = 50; S.site.wild = 60; S.land.att = R.BUILDS.map(() => true); }); assert.ok(R.siteDone(W) && R.siteAutoOpen(W) && !W.told.whole, 'the moment it is whole'); W.site.wild = 59; assert.ok(!R.siteAutoOpen(W), 'one fight is missing'); W.site.wild = 60;
  { const F = R.fromSave(JSON.parse(R.toSave(W))); F.site.wild = 48; F.winters = 9; F.blaze = 12; R.doWinter(F); assert.ok(F.land.best === 20 && !F.told.whole && !F.log.includes('whole') && !R.siteAutoOpen(F), 'fights left when the Eddy came'); }
  W.winters = 9; W.blaze = 12; R.doWinter(W); assert.equal(W.land.best, 20); assert.ok(R.siteAutoOpen(W) && !R.landed(W)); assert.deepEqual(W.log.filter(x => x === 'whole'), ['whole'], 'in the log though nobody had told it yet'); assert.equal(R.logYears(W).length, W.log.length); assert.ok(R.siteAutoOpen(R.fromSave(JSON.parse(R.toSave(W)))), 'and the save knows it'); assert.ok(!R.siteAutoOpen(R.newGame(0))); { const N = R.newGame(0); N.told.whole = 1; assert.ok(!R.siteAutoOpen(N), 'never without a landing'); }
});
test('ten homes a year stand in a row of their own, each home making one thing 2% stronger: forage, crystals, wood, the guard, the growing (0.118.0, owner)', () => {
  const at = home => { const S = ashore(S => { S.site.y = 5; S.site.lv.home = home; S.land.core.grow = 0; }); return [...R.siteRates(S), R.guardPow(S), 1 / R.buildSecs({...S, site:{...S.site, lv:{...S.site.lv, home}}}, 6, R.homeV(S, 'grow') / 1e4)]; }, z = at(0), up = n => at(n).map((x, i) => +(x / z[i]).toFixed(3)), full = +(1.02 ** 10).toFixed(3);
  assert.deepEqual(R.HOME_ROWS.map(x => x.on), ['forage', 'crystal', 'wood', 'guard', 'grow']); assert.deepEqual([1, 10, 11, 20, 30, 40, 50].map(up), [[1.02, 1, 1, 1, 1], [full, 1, 1, 1, 1], [full, 1.02, 1, 1, 1], [full, full, 1, 1, 1], [full, full, full, 1, 1], [full, full, full, full, 1], [full, full, full, full, full]]);
  const S = ashore(S => { S.site.y = 5; S.site.lv.home = 47; S.site.lv.hall = 40; }); assert.deepEqual([0, 1, 2, 3, 4].map(k => R.homesIn(S, k)), [10, 10, 10, 10, 7]); const n = R.buildSecs(S, 6); S.site.lv.home = 40; assert.ok(n < R.buildSecs(S, 6), 'the last row is felt without being asked for');
});
test('five of a kind attune it, for good, and one tap begins a row of up to ten, each paid for when its turn comes (0.118.0, owner)', () => {
  const S = ashore(S => { S.site.lv.tree = 1; S.site.lv.store = 3; S.site.y = 2; }), i = 2, now = () => [S.site.lv.store, S.site.want.store, S.site.left.store]; for (let k = 0; k < 2; k++) { rich(S); assert.ok(!R.attuned(S, i)); assert.equal(R.plantRow(S, i), 1, 'one at a time before'); assert.equal(S.site.want.store, 0); assert.equal(R.plantRow(S, i), 0); secs(S, S.site.left.store); } assert.ok(R.attuned(S, i)); assert.equal(S.site.left.store, 0, 'and then it waits for a hand');
  rich(S); const c = R.buildCost(S, i); assert.equal(R.rowOf(S, i), R.ROW); assert.equal(R.plantRow(S, i), 10); ['forage', 'crystal', 'wood'].forEach((k, n) => assert.ok(Math.abs(1e9 - S.site[k] - c[n]) < 1e-3, 'the first alone is paid for: ' + k)); assert.deepEqual(now(), [5, 9, R.buildSecs(S, i)]); assert.ok(!R.plantRow(S, i) && !R.plantSite(S, i), 'nothing more while the row has seeds');
  for (let l = 5; l < 15; l++) { assert.deepEqual(now(), [l, 14 - l, R.buildSecs(S, i)]); for (let n = S.site.left.store; n > 0; n--) { rich(S); R.siteTick(S, false); } } assert.deepEqual(now(), [15, 0, 0], 'all ten, also with automatic buying off'); assert.deepEqual([S.site.lv.home, S.site.lv.hedge], [0, 0]);
  {   // with nothing to pay with a row can be begun, waits, and goes on by itself; it never takes what it can't pay in full
    const T = ashore(S => { S.site.lv.tree = 1; S.site.lv.store = 5; S.land.att[2] = true; S.site.forage = S.site.wood = 0; }), W = T.site, c = R.buildCost(T, 2); assert.equal(R.plantRow(T, 2), 5, 'no more than there is room for'); assert.deepEqual([W.want.store, W.left.store], [5, 0]); W.forage = c[0]; R.siteTick(T, false); assert.ok(W.left.store === 0 && W.want.store === 5 && W.forage >= c[0], 'wood is missing'); W.wood = c[2]; R.siteTick(T, false); assert.ok(W.left.store > 0 && W.want.store === 4 && W.forage < c[0]); for (let k = 0; k < 40000; k++) R.siteTick(T, false); assert.deepEqual([W.lv.store, W.want.store, W.left.store], [10, 0, 0]); assert.equal(R.plantRow(T, 2), 0, 'and the year is full');
  }
  {   // the last seed of a row still grows: the next row can be begun, and counts it
    rich(S); S.site.y = 3; assert.equal(R.plantRow(S, i), 10); S.site.want.store = 0; assert.equal(R.rowOf(S, i), 10); S.site.lv.store = 24; assert.equal(R.rowOf(S, i), 5); S.site.lv.store = 29; assert.equal(R.rowOf(S, i), 0); S.site.lv.store = 24; const left = S.site.left.store; assert.equal(R.plantRow(S, i), 5); assert.deepEqual([S.site.left.store, S.site.want.store], [left, 5], 'nothing is planted over the one that grows'); for (let k = 0; k < 4000; k++) { rich(S); R.siteTick(S, false); } assert.deepEqual(now(), [30, 0, 0]);
    Object.assign(S.site, {y:4}); S.site.left.store = 7; S.site.row.store = 3; assert.equal(R.rowOf(S, i), 6, 'a row from before 0.118.0 counts too'); S.site.want.store = 2; for (let k = 0; k < 4000; k++) { rich(S); R.siteTick(S, false); } assert.deepEqual([...now(), S.site.row.store], [36, 0, 0, 0], 'the paid ones first, then the others');
  }
  {   // where every kind plants itself a button asks for a tap only with enough for one; a row begun there by hand never goes past the room (cold review)
    const T = ashore(S => { S.site.lv.tree = 1; S.land.att = R.BUILDS.map(() => true); S.told.whole = 1; S.site.forage = S.site.wood = 0; }), W = T.site, c = R.buildCost(T, 2), most = () => R.BUILDS.every(x => W.lv[x.id] + (W.left[x.id] > 0) + W.want[x.id] <= R.buildMax(T)); assert.equal(R.rowOf(T, 2), 0, 'nothing to pay with'); W.forage = c[0]; W.wood = c[2]; assert.equal(R.rowOf(T, 2), 10); W.lv.store = 7; rich(T); assert.equal(R.rowOf(T, 2), 3, 'the room counts there too'); W.lv.store = 10; assert.equal(R.rowOf(T, 2), 0); W.lv.store = 0; W.forage = c[0]; W.wood = c[2]; W.left.store = 3; assert.equal(R.rowOf(T, 2), 0, 'one grows'); W.left.store = 0; T.autoSite = false; W.forage = 0; assert.equal(R.rowOf(T, 2), 10, 'with the switch off by hand, as before'); T.autoSite = true; W.wild = -1e9;
    W.forage = c[0]; assert.equal(R.plantRow(T, 2), 10); for (let k = 0; k < 3000; k++) { rich(T); R.siteTick(T, true); assert.ok(most()); } assert.deepEqual([W.lv.store, W.want.store, W.lv.home, W.lv.hedge], [10, 0, 10, 10]);
  }
  { const T = ashore(S => { S.site.lv.tree = 1; }), c = R.buildCost(T, 1); Object.assign(T.site, {forage:c[0], wood:c[2] - 1e-6}); assert.equal(R.plantRow(T, 1), 0, 'one that is not attuned has to be paid for at once'); T.site.wood = c[2]; assert.equal(R.plantRow(T, 1), 1); assert.deepEqual([T.site.forage, T.site.wood], [0, 0]); }
  for (const x of [-1, 7, 'x', undefined]) assert.equal(R.plantRow(S, x), 0); const E = ashore(S => { rich(S); S.land.att = R.BUILDS.map(() => true); }); assert.equal(R.plantRow(E, 1), 0, 'the hearth tree first'); assert.equal(R.plantRow(E, 0), 10);
});
test('a row grows in time away as in time played, ends with the Eddy, and stays where the core keeps the site', () => {
  const start = () => ashore(S => { S.site.y = 2; S.site.lv = {tree:10, home:10, store:10, hedge:10, well:5, nursery:0, hall:0}; S.land.att = [true, true, true, true, true, false, false]; rich(S); for (let i = 0; i < 5; i++) assert.ok(R.plantRow(S, i) > 9); }), a = start(), b = start(); R.advance(a, 18e5); for (let t = 0; t < 18e5;) { const d = Math.min(18e5 - t, 700 + t % 9973); R.advance(b, d); t += d; } assert.deepEqual(a.site, b.site); assert.ok(a.site.lv.well > 10);
  const S = start(); S.winters = 9; S.blaze = 12; R.doWinter(S); assert.ok([...Object.values(S.site.row), ...Object.values(S.site.want)].every(x => x === 0));
  const K = start(); K.winters = 99; K.won = R.GROUNDS.length; K.buds = 180; K.blaze = 200; K.site.want.home = 7; assert.ok(R.keeps(K, R.KEEP_SITE)); R.doWinter(K); assert.equal(K.site.want.home, 7);
});
test('in orbit the Eddy goes by an order alone, as many steps past the furthest paid as it says, and sets everything in its place', () => {
  const at = (by, blaze, f) => orbiter(S => { S.told.orbit = 1; S.buds = 18; S.winters = 3; Object.assign(S, {blaze, eddyBy:by}); f && f(S); }), one = S => { const n = S.winters; R.advance(S, R.pulseMs(S)); return S.winters - n; };
  assert.deepEqual([[0, 40], [3, 20], [3, 21], [6, 23], [6, 24], [10, 27], [10, 28]].map(x => one(at(...x))), [0, 0, 1, 0, 1, 0, 1]);
  assert.deepEqual([S => { S.autoEddy = true; S.eddyBy = 0; }, S => { delete S.told.orbit; S.scan = 0; }, S => { S.won = R.GROUNDS.length; S.buds = 180; S.winters = 99; S.blaze = 200; }].map(f => one(at(3, 40, f))), [0, 0, 0], 'the switch of the way is no order, not before orbit, and nothing once core memories set themselves');
  { const S = at(3, 30); R.advance(S, R.pulseMs(S), true); assert.equal(S.winters, 3, 'not while automation is held'); }
  { const S = at(3, 30, S => { S.land = {...R.newLand(), n:1, place:'coast', pts:9}; }); one(S); assert.ok(S.winters === 4 && S.eddyBy === 3 && S.buds === 30 && !R.coreNext(S) && S.land.pts < 1 + Math.min(...Object.values(S.land.core))); }
  const S = at(0, 5, S => { S.pts = 50; }); for (const x of [1, -3, '3', NaN]) assert.ok(!R.setOrder(S, x)); assert.ok(R.setOrder(S, 6) && S.eddyBy === 6 && !R.coreNext(S), 'what was waiting is placed'); assert.ok(R.setOrder(S, 0) && !R.orderOn(S)); assert.ok(!R.setOrder(R.newGame(0), 3)); { const T = begun('bark1', S => { S.eddyBy = 0; }); T.told.orbit = 1; T.winters = 3; T.scan = R.SCAN_ALL; T.sec = 10; assert.ok(!R.orderOpen(T) && !R.setOrder(T, 3), 'not in a turning, however far it is'); }
  { const far = at(3, 200, S => { S.won = R.GROUNDS.length; S.buds = 180; S.winters = 99; }); assert.ok(!R.orderOpen(far) && !R.orderOn(far), 'closed once core memories set themselves'); }
  { const S = at(3, 30, S => { S.autoSite = false; }); R.doWinter(S); assert.ok(S.autoSite === false && S.eddyBy === 3, 'both stay through the Eddy as they were set'); }
});
test('the wildlife comes twelve times a year, each time stronger; every fight ends won, nothing is lost, and what is learned of a way fades', () => {
  const S = ashore(); assert.equal(R.wildLeft(S), 12); const hp = R.wildHp(S); S.site.hit = hp; R.siteTick(S, true); assert.deepEqual([S.site.wild, S.site.hit, S.site.xp], [1, 0, 1.1]); assert.ok(Math.abs(R.wildHp(S) / hp - 1.16) < 1e-9);
  S.site.wild = 11; S.site.hit = 1e9; secs(S, 1); assert.equal(R.wildLeft(S), 0); const m = S.site.met.slice(); secs(S, 50); assert.deepEqual([S.site.wild, S.site.met], [12, m], 'none after the twelfth');
  const met = (st, n) => { const S = ashore(S => { S.site.wild = -1e9; }); assert.ok(R.setStand(S, st)); secs(S, n); return S; }, e = met('', 9000), w = met('wall', 9000); for (const x of e.site.met) assert.ok(Math.abs(x - 1 / 3) < .01); assert.ok(w.site.met[1] > .99 && w.site.met[0] === 0 && w.site.met[2] === 0); assert.ok(Math.abs(R.guardV(w) - (1 - R.LEARN)) < .01 && Math.abs(R.guardV(e) - (1 - R.LEARN / 3)) < .01, 'evenly keeps most of the strength');
  R.setStand(w, 'reach'); assert.equal(R.guardV(w), 1); secs(w, 900); assert.ok(Math.abs(w.site.met[1] - Math.exp(-1)) < .01); assert.ok(!R.setStand(w, 'x') && w.land.stand === 'reach');
});
test('a year ends once everything stands and every fight is won; after the fifth the site is done and rests', () => {
  const S = ashore(S => { S.site.lv = {tree:10, home:10, store:10, hedge:10, well:0, nursery:0, hall:0}; S.site.wild = 11; }); assert.ok(R.siteFull(S)); secs(S, 1); assert.equal(S.site.y, 1); S.site.hit = 1e9; secs(S, 1); assert.equal(S.site.y, 2); assert.ok(!R.siteFull(S)); assert.equal(R.wildLeft(S), 12); assert.equal(R.buildMax(S), 20);
  const T = ashore(S => { S.site.lv = {tree:10, home:10, store:10, hedge:9, well:0, nursery:0, hall:0}; S.site.wild = 12; }); secs(T, 5); assert.equal(T.site.y, 1, 'one hedge is missing');
  settle(S); assert.ok(R.siteDone(S)); assert.deepEqual([S.site.y, ...Object.values(S.site.lv)], [5, 50, 50, 50, 50, 50, 50, 50]); assert.equal(S.site.wild, 60); const still = () => JSON.stringify({...S.site, s:0, q:0}), was = still(); R.advance(S, 36e5); assert.equal(still(), was); const q = S.site.q; assert.ok(q > 0 && q <= S.ms - 36e5 + 5000, 'the moment it was whole is kept'); R.advance(S, 36e5); assert.equal(S.site.q, q, 'and stays');
});
test('time away gives the site exactly what time played gives, in pieces of any size, and none in a turning', () => {
  const start = () => ashore(S => { S.land.att = R.BUILDS.map(() => true); S.told.whole = 1; }), a = start(), b = start(); R.advance(a, 72e5); for (let t = 0; t < 72e5;) { const d = Math.min(72e5 - t, 700 + t % 9973); R.advance(b, d); t += d; } assert.deepEqual(a.site, b.site); assert.deepEqual(a.land, b.land); assert.ok(a.land.looks > 1); assert.ok(a.site.lv.home > 5 && a.site.wild > 5);
  const c = start(); R.advance(c, 72e5, true); assert.equal(c.site.lv.tree, 0, 'nothing plants itself while automatic buying is off'); assert.ok(c.site.forage > 100);
});
test('the Eddy takes the site and pays only for steps past her furthest; attuned kinds and what was placed stay', () => {
  const S = ashore(S => { S.site.lv = {tree:10, home:10, store:0, hedge:0, well:0}; S.land.att = [true, false, true, false, false]; S.land.stand = 'snare'; }); assert.equal(R.siteSteps(S), 2); assert.equal(R.groundGain(S), 3); S.winters = 9; S.blaze = 12; assert.ok(R.winterCan(S)); R.doWinter(S);
  assert.deepEqual([S.land.pts, S.land.best, S.land.n, S.land.place, S.land.stand, S.land.att], [3, 2, 1, 'river', 'snare', [true, false, true, false, false]]); assert.deepEqual(S.site, R.newSite()); assert.ok(!R.landed(S) && R.groundOpen(S)); assert.equal(R.siteSteps(S), 0); assert.equal(R.groundGain(S), 0);
  const step = (y, lv) => R.siteSteps(ashore(S => { S.site.y = y; Object.assign(S.site.lv, lv); })); assert.deepEqual([step(1, {}), step(1, {tree:9}), step(1, {tree:10}), step(1, {tree:10, home:10, store:10, hedge:10}), step(2, {tree:10, home:10, store:10, hedge:10}), step(2, {tree:20, home:20, store:20, hedge:20, well:20}), step(2, {tree:10, home:10, store:10, hedge:10, well:14}), step(2, {tree:10, home:10, store:10, hedge:10, well:15}), step(2, {tree:20, home:20, store:20, hedge:20, well:19})], [0, 0, 1, 4, 4, 8, 4, 5, 7], 'a quarter of all that grows in a year, the first ten wells too');
  const T = ashore(S => { S.site.y = 2; for (const k in S.site.lv) S.site.lv[k] = 20; S.land.best = 2; }); assert.equal(R.groundGain(T), 36 - 3); T.land.best = 8; assert.equal(R.groundGain(T), 0);
});
test('she never lands by herself, after the Eddy neither, and until she has landed nothing down there runs (0.112.0, owner)', () => {
  const S = ground(S => { S.land = {...R.newLand(), n:1, place:'coast', att:[true, false, false, false, false]}; S.told.whole = 1; S.log.push('whole'); S.life.made = 0; }); R.advance(S, 2e4); assert.ok(!R.landed(S)); assert.ok(!R.canLand(S)); S.life.made = R.ORBIT / R.sapU(S); assert.ok(R.canLand(S), 'at exactly enough'); S.life.made = 1; assert.ok(R.canLand(S), 'once she could reach orbit again'); { const x = R.fromSave(JSON.parse(R.toSave(S))); R.advance(x, 2e4); x.life.made = 0; assert.ok(x.life.made === 0 && R.canLand(x) && R.canLand(R.fromSave(JSON.parse(R.toSave(x)))), 'a return leaves the way down open'); x.winters = 9; x.blaze = 12; R.doWinter(x); assert.ok(!R.canLand(x), 'the Eddy closes it'); }
  for (const x of [S, R.fromSave(JSON.parse(R.toSave(S)))]) { R.advance(x, 12 * 36e5); assert.ok(!R.landed(x) && R.canLand(x) && x.autoSite && R.siteAutoOpen(x), 'half a day away, with the site whole once and its switch on'); assert.deepEqual([x.land.n, x.site], [1, R.newSite()], 'no gathering, no fight'); }
  const t = S.ms; assert.ok(R.land(S, 'coast')); assert.deepEqual([S.site.s, S.site.wild, S.site.forage, S.site.wood], [Math.floor(t / 1000), 0, 60, 40], 'the first year begins with the landing'); R.advance(S, 2e4); assert.deepEqual([S.land.n, S.land.place, S.site.y], [2, 'coast', 1]); assert.ok(S.site.left.tree > 0 || S.site.lv.tree > 0, 'once the site was whole the tree plants itself');
});
test('the points go into five places, each level 30% stronger and one point dearer, and share themselves out evenly', () => {
  const S = ashore(S => { S.land.pts = 3; }), v = () => [...R.siteRates(S), R.guardPow(S), R.buildSecs(S, 0)]; S.site.y = 2; const z = v(); assert.ok(!R.groundPlace(S, 'x')); assert.ok(R.groundPlace(S, 'forage')); assert.deepEqual([S.land.pts, R.groundCost(S, 'forage')], [2, 2]); assert.ok(R.groundPlace(S, 'forage')); assert.ok(!R.groundPlace(S, 'forage') && !R.groundPlace(S, 'wood')); assert.ok(Math.abs(v()[0] / z[0] - 1.69) < 1e-9);
  S.land.core = {grow:0, forage:0, crystal:0, wood:0, guard:0}; S.land.pts = 20; assert.ok(R.groundShare(S) > 0); assert.deepEqual([Object.values(S.land.core), S.land.pts], [[3, 2, 2, 2, 2], 2]); const n = v(); assert.ok(Math.abs(n[1] / z[1] - 1.69) < 1e-9 && Math.abs(n[2] / z[2] - 1.69) < 1e-9 && Math.abs(n[3] / z[3] - 1.69) < 1e-9 && n[4] < z[4]);
  S.land.core.wood = R.CORE_MAX; S.land.pts = 1e6; assert.ok(!R.groundPlace(S, 'wood'));
});
const groundTold = () => {   // all five years by hand, then the Eddy, and what is told on the way, in order
  const S = ground(S => { delete S.told.seeds; S.trip = {...R.newTrip(0, 3), t:[1, 1, 1, 1, 5]}; S.ms = 5 + R.SEEDS_MS - 1; }), out = [], hear = () => R.tell(S).forEach(b => { if (GROUND_SAYS.includes(b.id)) out.push(b.id); }); hear(); assert.deepEqual(out, [], 'the seeds wait a while after orbit'); assert.ok(!R.groundOpen(S)); S.ms++; hear(); assert.deepEqual(out, ['seeds']); assert.ok(R.groundOpen(S) && R.canLand(S));
  assert.ok(R.land(S, 'coast')); hear(); const by = R.storyText(S, R.STORY.find(b => b.id === 'landed')); assert.ok(by.endsWith(R.STORY.find(b => b.id === 'landed').by.coast));
  for (let i = 0; i < 2e5 && !R.siteDone(S); i++) { rich(S); if (i % 40 === 0) S.site.hit = 1e9; for (let k = 0; k < R.BUILDS.length; k++) R.plantSite(S, k); R.siteTick(S, true); hear(); } hear(); R.advance(S, 5000); R.advance(S, R.DUSK_MS); hear(); S.winters = 9; S.blaze = 12; R.doWinter(S); hear(); S.sec = 10; S.fight.g = R.GROUNDS.length; S.scan = R.SCAN_ALL; S.life.made = 1; R.advance(S, 1e4); assert.ok(R.land(S, 'coast')); hear(); return out;
}, GROUND_SAYS = ['seeds', 'landed', 'tree', 'wild', 'attuned', 'learns', 'year2', 'stands2', 'nursery', 'alike1', 'year4', 'alike2', 'year5', 'alike3', 'whole', 'dusk', 'ashore'], ALIKE = ['alike1', 'alike2', 'alike3', 'whole'];   // ALIKE: where the likeness to the boarders is spoken of, and nowhere before
test('the numbers of the ground as picked: who gathers, what a second brings, what the guard is worth, and one step a second', () => {   // from the planted faults of 0.60.0
  const near = (a, b, w) => assert.ok(Math.abs(a / b - 1) < 1e-9, `${w}: ${a} ${b}`), S = ashore(S => { S.best = 1e30; S.site.lv = {tree:3, home:0, store:2, hedge:4, well:0, nursery:0, hall:0}; S.land.core = {grow:0, forage:1, crystal:2, wood:3, guard:2}; S.site.xp = 9; S.site.met = [.5, .2, .2]; });
  const logS = R.logSap(S, S.best); assert.equal(R.siteWork(S), 12); let r = R.siteRates(S); near(r[0], 1.03 ** 3 * 1.3 * 12 / 2 * .24 * 1.13 ** 2, 'forage'); assert.equal(r[1], 0); near(r[2], 1.03 ** 3 * 1.3 ** 3 * .7 * logS / 234 * 1.13, 'wood');
  near(R.guardPow(S), 1.3 ** 2 * 1.03 ** 3 * 1.13 ** 4 * 10 ** (2 * Math.log(1.08)) * (1 - .8 * .3), 'the guard'); S.site.y = 2; S.site.lv.well = 2; assert.equal(R.siteWork(S), 16); r = R.siteRates(S); near(r[0], 1.03 ** 3 * 1.3 * 16 / 3 * .24 * 1.13 ** 2, 'forage in year two'); near(r[1], 1.03 ** 3 * 1.3 ** 2 * 16 / 3 * .1 * 1.13 ** 2, 'crystals'); near(r[2], 1.03 ** 3 * 1.3 ** 3 * .7 * logS / 234 * 1.13 ** 2, 'wood with wells');
  const T = ashore(), a = T.site.forage, f = R.siteRates(T)[0], t = T.site.s; R.advance(T, 100000); const n = T.site.s - t; assert.ok(n >= 95 && n <= 100, n); near(T.site.forage - a, f * n, 'one step for every second that has passed');
});
// 0.62.0: years three to five
test('nurseries come in the third year and halls in the fourth; each makes the others a little quicker or richer', () => {
  const S = ashore(S => { rich(S); S.site.lv.tree = 1; }), open = y => { S.site.y = y; return R.BUILDS.filter((x, i) => R.buildOpen(S, i)).map(x => x.id).slice(4); }; assert.deepEqual([2, 3, 4, 5].map(open), [['well'], ['well', 'nursery'], ['well', 'nursery', 'hall'], ['well', 'nursery', 'hall']]); assert.equal(R.buildMax(S), 50);
  const v = f => { const S = ashore(S => { S.site.y = 4; S.site.lv.home = 30; f && f(S.site.lv); }); return [...R.siteRates(S), R.guardPow(S), R.buildSecs(S, 1)]; }, z = v(), n = v(l => { l.nursery = 10; }), h = v(l => { l.hall = 10; }), near = (a, b) => Math.abs(a / b - 1) < 1e-9;
  assert.deepEqual(n.slice(0, 4), z.slice(0, 4)); assert.equal(n[4], Math.ceil(30 / 1.02 ** 10 * 1.1 ** 30 / Math.sqrt(5))); assert.ok(n[4] < z[4]); assert.ok([0, 1, 2].every(i => near(h[i] / z[i], 1.02 ** 10)) && h[3] === z[3] && h[4] === z[4]);
});
test('past the second year prices and fights grow at a pace of their own, without a jump, and the first two years cost what they did', () => {
  const S = ashore(S => { S.site.y = 5; }), at = (id, l) => { S.site.lv[id] = l; return R.buildCost(S, R.BUILDS.findIndex(x => x.id === id))[0]; }, near = (a, b, w) => assert.ok(Math.abs(a / b - 1) < 1e-9, w + ': ' + a + ' ' + b);
  near(at('store', 19), 20 * 1.28 ** 19, 'the twentieth'); near(at('store', 20), 20 * 1.28 ** 20, 'the next'); near(at('store', 21), 20 * 1.28 ** 20 * 1.16, 'and slower from there'); near(at('store', 49), 20 * 1.28 ** 20 * 1.16 ** 29, 'the last');
  near(at('nursery', 0), 400, 'the first nursery'); near(at('nursery', 25), 400 * 1.16 ** 25, 'a later one'); near(at('hall', 3), 800 * 1.16 ** 3, 'halls');
  const hp = w => { S.site.wild = w; return R.wildHp(S); }; near(hp(23), 400 * 1.16 ** 23, 'the last fight of year two'); near(hp(24), 400 * 1.16 ** 24, 'the first of year three'); near(hp(25), 400 * 1.16 ** 24 * 1.2, 'the second'); near(hp(59), 400 * 1.16 ** 24 * 1.2 ** 35, 'the last of all');
});
test('a site that 0.61.0 had finished goes on where it stands, and 210 footholds are there in all', () => {
  const S = ashore(S => { S.site.y = 2; for (const x of ['tree', 'home', 'store', 'hedge', 'well']) S.site.lv[x] = 20; S.site.wild = 24; S.told.stands2 = 1; }); assert.ok(!R.siteDone(S)); secs(S, 1); assert.equal(S.site.y, 3); assert.equal(R.siteSteps(S), 8); assert.ok(!R.tell(S).some(b => b.id === 'stands2')); assert.equal(R.groundGain(S), 36);
  settle(S); assert.equal(R.siteSteps(S), 20); assert.equal(R.groundGain(S), 210); S.land.best = 8; assert.equal(R.groundGain(S), 174);
});
test('each story of the later years waits for its year or its fight', () => {
  const S = ashore(S => { S.site.y = 2; S.site.wild = 24; }), hears = (id, f) => { const T = R.fromSave(JSON.parse(R.toSave(S))); delete T.told[id]; f(T); return R.tell(T).some(b => b.id === id); };
  for (const [id, y] of [['stands2', 3], ['year4', 4], ['year5', 5]]) assert.deepEqual([y - 1, y].map(v => hears(id, T => { T.site.y = v; })), [false, true], id);
  for (const [id, n] of [['alike1', 30], ['alike2', 42], ['alike3', 54]]) assert.deepEqual([n - 1, n].map(v => hears(id, T => { T.site.y = 5; T.site.wild = v; })), [false, true], id);
});
test('no way down while one thing is missing: orbit, the seeds, Tessaly, the hive, or a site that stands', () => {
  assert.ok(R.canLand(ground())); for (const [w, f] of [['the seeds', S => { delete S.told.seeds; }], ['the arrival', S => { delete S.told.orbit; S.scan = 0; S.big = false; }], ['Tessaly', S => { S.sec = 9; }], ['the hive', S => { S.fight.g = 5; }], ['a turning', S => { S.trial = 'roots1'; }]]) assert.ok(!R.canLand(ground(f)), w);
  assert.ok(!R.canLand(ashore()), 'she stands there already'); for (const f of [S => { S.sec = 9; }, S => { S.fight.g = 5; }, S => { S.life.made = 0; }]) assert.ok(!R.canLand(ground(S => { S.land.n = 1; S.land.place = 'coast'; S.life.made = 1; f(S); })));
});
test('the story of the ground is told in its order, once each, and holds to the words of the ship', () => {
  assert.deepEqual([...groundTold()].sort(), [...GROUND_SAYS].sort()); const o = groundTold(), at = i => o.indexOf(i); for (const [a, b] of [['seeds', 'landed'], ['landed', 'tree'], ['tree', 'attuned'], ['wild', 'learns'], ['learns', 'year2'], ['year2', 'stands2'], ['stands2', 'nursery'], ['nursery', 'alike1'], ['alike1', 'year4'], ['year4', 'alike2'], ['alike2', 'year5'], ['year5', 'alike3'], ['alike3', 'whole'], ['whole', 'ashore']]) assert.ok(at(a) < at(b), a + ' before ' + b);
  for (const id of GROUND_SAYS) { const b = R.STORY.find(x => x.id === id), x = [b.t, b.x, ...Object.values(b.by || {})].join(' '); assert.ok(!/\u2014|\bdays?\b/i.test(x) && (ALIKE.includes(id) || !/boarder|\bhive/i.test(x)), id); } assert.ok(ground(S => { delete S.told.seeds; S.trip.from = -1; }).told.homes);
  for (const b of [...GROUND_SAYS, 'kindle'].map(id => R.STORY.find(x => x.id === id))) assert.ok(!/\b(you|your|yours|yourself|player)\b/i.test([b.t, b.x, ...Object.values(b.by || {})].join(' ')), b.id + ' speaks to nobody (owner, 2026-12-26)'); assert.ok(!/\byou|player/i.test(JSON.stringify([R.BUILDS, R.PLACES, R.STANDS, R.GROUND])));
  const old = ground(S => { delete S.told.seeds; S.trip.from = -1; }); assert.ok(R.tell(old).some(b => b.id === 'seeds'), 'a game that nobody timed hears of it at once'); assert.deepEqual(Object.keys(R.STORY.find(b => b.id === 'landed').by), R.PLACES.map(x => x.id));
});

// 0.61.0: nobody is spoken to, and Tally remembers. tally: one return after another in a turning, with the first K-7 up; says what it hears
function tally(winters, hear, f = () => {}){ const S = R.newGame(0); Object.assign(S, {winters, buds:3 * winters, won:R.GROUNDS.length}); for (const b of R.STORY) if (!/^(named|lain|cause|called|gift36)$/.test(b.id)) S.told[b.id] = 1; f(S); const say = () => R.tell(S).forEach(b => hear(b.id)); say(); S.crew.beds = Math.max(S.crew.beds, 1); say(); S.crew.beds = Math.max(S.crew.beds, 10); say(); S.returns = 1; say(); S.returns = 2; say(); S.life.ms = 3e5; say(); return S; }
test('no text speaks to a "you": story, lists, help, pages and pop-ups', () => {
  const you = /\b(you|your|yours|yourself)\b/i, left = [], walk = (v, p) => { if (typeof v === 'string') { if (you.test(v)) left.push(p); } else if (v && typeof v === 'object') for (const k of Object.keys(v)) walk(v[k], p + '.' + (v[k] && v[k].id || k)); };
  const lists = Object.keys(R).filter(k => R[k] && typeof R[k] === 'object'); for (const k of ['STORY', 'LONE', 'TRIALS', 'SEVERAL', 'POSTS', 'CORE', 'FEATS', 'STUDIES', 'SCANS']) assert.ok(lists.includes(k), k); for (const k of lists) walk(R[k], k); assert.deepEqual(left, []);
  for (const f of ['index.html', 'js/app.js', 'js/fault.js', 'android/app/src/main/java/io/github/hufle/seleneloop/MainActivity.java']) require('fs').readFileSync(require('path').join(__dirname, '..', f), 'utf8').replace(/\\u([0-9a-f]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16))).split('\n').forEach((l, i) => assert.ok(!you.test(l), `${f}:${i + 1}`));
});
test('Tally\u2019s four moments: each in its place, at home only', () => {
  const heard = (n, f) => { const o = []; tally(n, b => o.push(b), f); return o; };
  assert.deepEqual(heard(0), [], 'before the first turning nothing is remembered'); assert.deepEqual(heard(1), ['named', 'lain', 'cause']);
  const free = S => { S.coreSec = 10; S.trip = R.newTrip(S.ms, 1); }, n = R.KEEP_CREW; assert.deepEqual(heard(n, S => { free(S); S.fight.g = 0; }).slice(0, 2), ['gift36', 'called'], 'K-7s who stayed through a turning know the name');
  assert.ok(!heard(n, free).includes('named')); assert.ok(!heard(n, S => { free(S); S.ms += 600000; }).includes('called'), 'long after the pod it is too late'); assert.ok(!heard(n, S => { free(S); S.trip.from = -1; }).includes('called'), 'nor in a turning nobody timed');
  assert.deepEqual(heard(1, S => { delete S.told.r10; }).filter(x => x === 'cause'), [], 'an entry never opened is not closed'); assert.deepEqual(heard(1, S => { S.trial = 'roots1'; }), []); assert.ok(!heard(1, S => { S.sec = 10; }).includes('named'), 'not at Tessaly'); assert.ok(!heard(1, S => { S.crew.beds = 10; }).includes('named'), 'ten are up: no longer the first');
  assert.ok(!heard(1, S => { S.life.ms = 3e5; }).includes('lain'), 'an old life has no fresh return'); { const S = tally(1, () => {}, S => { delete S.told.r10; delete S.told.r15; }), next = n => { S.returns = n; return R.tell(S).map(b => b.id); }; S.told.gift36 = 0; assert.deepEqual([5, 6, 7, 8, 8].map(next), [['r10'], [], [], ['r15', 'cause'], []], 'an entry opened late stays open for a while'); }
  { const S = tally(1, () => {}, S => { delete S.told.r10; delete S.told.r15; S.sec = 7; S.returns = 0; S.told.named = 1; }); S.told.gift36 = 0; assert.ok(S.told.r10 && !S.told.r15 && !S.told.cause); const next = n => { S.returns = n; return R.tell(S).map(b => b.id).join(); }; assert.deepEqual([3, 4, 5].map(next), ['r15', '', 'cause'], 'opened at the second return it closes at the fifth'); }
  assert.ok(!heard(1, S => { S.told.cause = 1; }).includes('lain'), 'the lying down never comes after the cause');
  { const at = f => { const S = R.newGame(0); for (const b of R.STORY) if (!/^(r10|cause)$/.test(b.id)) S.told[b.id] = 1; Object.assign(S, {winters:1, buds:3, returns:1, log:['r10', 'winter1']}); S.told.r10 = 1; S.life.ms = 3e5; f(S); return R.tell(S).map(b => b.id).join(); };
    assert.deepEqual([at(() => {}), at(S => { S.told.lain = 0; }), at(S => { S.life.ms--; }), at(S => { S.returns = 0; }), at(S => { S.log = ['winter1', 'r10']; }), at(S => { S.winters = 0; })], ['cause', 'cause', '', '', '', ''], 'one return is enough, also for who missed the lying down (0.65.0)');
    assert.equal(at(S => { S.log = ['winter1']; delete S.told.r10; S.returns = 8; }), 'r10', 'an entry never opens and closes in one look'); }
  assert.equal(R.logYears(tally(1, () => {}, S => { S.log = ['winter1']; }))[1], R.YEAR_0, 'told in the year it is');
  { const S = R.newGame(0); S.high = 48; S.log = ['orbit', 'gift36', 'called', 'whole']; assert.deepEqual(R.logYears(S), [480, 480, 240, 480], 'Said first is told in the pod of a new turning, whatever stood before it (0.62.0)'); S.log = ['orbit', 'gift36', 'gift45', 'called', 'whole']; assert.deepEqual(R.logYears(S), [480, 480, 480, 480, 480], 'but once the core keeps the fire as well, no turning leads back to 240'); }
});
// 0.96.0: what WARDEN leans on
test('WARDEN leans on one of three in a stray turning, each strengthens its own alone, and at home nothing', () => {
  const does = {study:R.studyGain, tend:R.tendSpeed, fire:R.fireGain}, other = [R.sapMult, R.echoGain, R.woundYield, R.pulseSpeed, S => R.makes(S, 1)], by = {study:2, tend:1.5, fire:1.5}; assert.deepEqual(R.LEANS.map(x => [x.id, x.v]), Object.entries(by));
  const put = (S, lean) => { S.lean = lean; S.sec = 10; S.crew.desk = S.crew.beds = 9; S.life.sr = 50; S.life.n[2] = 9; return S; };
  for (const T of [begun('roots1'), begun('rootsbark'), begun('all2')]) { const base = {}; put(T, ''); for (const k in does) base[k] = does[k](T); const rest = other.map(f => f(T)); for (const l in by) { put(T, l); for (const k in does) assert.ok(Math.abs(does[k](T) / base[k] - (k === l ? by[l] : 1)) < 1e-9, l + k); assert.deepEqual(other.map(f => f(T)), rest); } }
  const H = orbiter(), base = Object.values(does).map(f => f(H)); for (const l of Object.keys(by)) { H.lean = l; assert.deepEqual(Object.values(does).map(f => f(H)), base, 'at home'); }
});
test('the answer holds for the whole turning, is remembered at home, and goes along into turnings that begin by themselves', () => {
  const at = f => orbiter(S => { S.told.orbit = 1; f && f(S); });
  assert.equal(R.newGame(0).lean, 'tend'); for (const x of ['', 'sap', 'toString', null, 3]) { const S = at(); assert.equal(R.beginTrial(S, 'roots1', x), false); assert.deepEqual([S.trial, S.lean, S.beside.length], ['', 'tend', 0], 'refused, and nothing changed'); }
  const S = at(); assert.ok(R.beginTrial(S, 'roots1', 'fire')); assert.deepEqual([S.lean, S.beside[0].lean], ['fire', 'fire']); Object.assign(S, {sec:7, fire:10, kindled:true, blaze:3}); R.doWinter(S); assert.deepEqual([S.winters, S.lean], [1, 'fire'], 'through the Eddy in there too');
  assert.ok(R.giveUp(S)); assert.deepEqual([S.trial, S.lean], ['', 'fire'], 'given up, the answer stays'); { const T = R.fromSave(JSON.parse(R.toSave(S))); assert.ok(R.beginTrial(T, 'bark1')); assert.equal(T.lean, 'fire'); }
  { const T = at(); assert.ok(!R.beginTrial(T, 'roots2', 'fire')); assert.equal(T.lean, 'tend', 'a turning that is not open yet leaves the answer'); }
  const N = at(S => { S.autoNext = true; }); assert.ok(R.beginTrial(N, 'gardens1', 'study')); Object.assign(N, {sec:10, fire:10, kindled:true, codes:R.CODES_P, wounds:R.HULL}); N.fight.g = R.GROUNDS.length; N.life.made = R.ORBIT; R.advance(N, 10000);
  assert.ok(N.tries.gardens1 || N.beside[0].tries.gardens1); assert.deepEqual([N.trial, N.lean, N.beside[0].lean], ['roots1', 'study', 'study'], 'the next one by itself');
});
// 0.97.0: a story in every stray turning, the forest again, and the looks of the wildlife that were met
test('every stray turning tells one story at its kindling, once: the normal game keeps it, given up or won', () => {
  for (const x of R.TRIALS) { const b = R.STORY.find(b => b.id === 'in_' + x.id); assert.ok(b && b.in === x.id && b.pop, x.id); } assert.equal(R.STORY.filter(b => b.in).length, 33);
  const says = S => R.tell(S).map(b => b.id).filter(i => /^in_[a-z]+\d?$/.test(i)), has = (S, i) => S.log.filter(x => x === i).length;
  const S = begun('bark1'), home = S.beside[0].log.slice(); assert.deepEqual(says(S), [], 'before the kindling nothing'); assert.ok(S.log.includes('wake')); assert.deepEqual(S.beside[0].log, home, 'what else is told in there stays in there'); S.kindled = true; assert.deepEqual(says(S), ['in_bark1']); assert.deepEqual([has(S, 'in_bark1'), has(S.beside[0], 'in_bark1')], [1, 1]); assert.deepEqual(says(S), []);
  const L = R.fromSave(all(S)); assert.deepEqual([has(L, 'in_bark1'), has(L.beside[0], 'in_bark1')], [1, 1]); L.kindled = true; assert.deepEqual(says(L), [], 'also after loading');
  assert.ok(R.giveUp(S)); assert.deepEqual(says(S), []); assert.equal(has(S, 'in_bark1'), 1, 'given up, it stays at home'); assert.ok(R.beginTrial(S, 'bark1')); S.kindled = true; assert.deepEqual(says(S), [], 'the second try tells nothing twice');
  finish(S); assert.equal(S.trial, ''); assert.deepEqual(says(S), []); assert.equal(has(S, 'in_bark1'), 1, 'won, it stays too');
  const W = orbiter(S => { S.told.orbit = 1; S.tries.mind1 = won(); }); assert.deepEqual(says(W), ['in_mind1'], 'won before it had one: told at home'); assert.deepEqual(says(W), []); assert.ok(R.beginTrial(W, 'mind1')); W.kindled = true; assert.deepEqual(says(W), []);
  const O = begun('roots1'); O.kindled = true; O.tries.gardens1 = won(); assert.deepEqual(says(O), ['in_roots1'], 'inside, no other turning speaks');
});
test('the first five turnings tell two more stories on the way, each at its moment and once (0.117.0, owner)', () => {
  const first = R.TRIALS.filter(x => x.page && x.round === 1).map(x => x.id), ids = R.STORY.filter(b => /_(mind|ret)$/.test(b.id)).map(b => b.id), says = S => R.tell(S).map(b => b.id).filter(i => /^in_/.test(i)); assert.deepEqual(ids, first.flatMap(i => ['in_' + i + '_mind', 'in_' + i + '_ret']));
  for (const i of first) {
    const S = begun(i), home = S.beside[0]; S.sec = 2; assert.deepEqual(says(S), []); S.sec = 3; assert.deepEqual(says(S), ['in_' + i + '_mind']); assert.deepEqual(says(S), []);
    S.sec = 4; assert.deepEqual(says(S), []); S.returns = 1; assert.deepEqual(says(S), ['in_' + i + '_ret']); S.returns = 2; S.kindled = true; assert.deepEqual(says(S), ['in_' + i]);
    const l = S.log.filter(x => /^in_/.test(x)); assert.deepEqual(l, ['in_' + i + '_mind', 'in_' + i + '_ret', 'in_' + i]); assert.deepEqual(home.log.filter(x => /^in_/.test(x)), l, 'the normal game keeps them');
    const L = R.fromSave(all(S)); assert.deepEqual(L.beside[0].log.filter(x => /^in_/.test(x)), l, 'also in the save'); assert.deepEqual(says(L), []);
    assert.ok(R.giveUp(S)); assert.ok(R.beginTrial(S, i)); S.sec = 3; S.returns = 1; assert.deepEqual(says(S), [], 'the second try tells nothing twice');
  }
  // a turning under way when they came: what is no longer true in there waits for the win, and comes at home
  const S = begun('roots1'); S.sec = 4; S.returns = 1; S.kindled = true; assert.deepEqual(says(S), ['in_roots1']); finish(S); assert.equal(S.trial, ''); assert.deepEqual(says(S), ['in_roots1_mind', 'in_roots1_ret']);
  const W = orbiter(S => { S.told.orbit = 1; S.tries.bark1 = won(); S.sec = 3; S.returns = 1; }); assert.deepEqual(says(W), ['in_bark1_mind', 'in_bark1_ret', 'in_bark1'], 'won before: at home, in order, and for no other turning');
  for (const b of R.STORY.filter(b => b.in)) assert.ok(!/\b(you|your|Tally)\b|\u2014/i.test(b.x), b.id);
});
test('the forest comes again once the site has been whole for two hours at normal speed, at home alone', () => {
  assert.equal(R.DUSK_MS, 36e5); const whole = f => ashore(S => { settle(S); S.ms = 9e6; S.site.q = 9e6 - R.DUSK_MS; S.told.whole = 1; f && f(S); }), hears = f => R.tell(whole(f)).some(b => b.id === 'dusk');
  assert.ok(hears()); assert.ok(!hears(S => { S.site.q++; }), 'a moment sooner'); assert.ok(!hears(S => { delete S.site.q; }), 'the moment is not known yet'); assert.ok(!hears(S => { delete S.told.whole; S.site.lv.home = 49; }), 'the site is not whole'); assert.ok(!hears(S => { S.trial = 'roots1'; }), 'a stray turning');
});
test('the looks of the wildlife are kept as they are met, and stay when the Eddy takes the site', () => {
  assert.deepEqual(R.LOOK_IDS, ['none', 'reach', 'wall', 'snare', 'all'], 'the bits in a save go by this order'); const at = (y, met, wild = 30) => R.lookOf(ashore(S => { Object.assign(S.site, {y, met, wild}); }));
  assert.deepEqual([at(1, [0, 0, 0]), at(1, [.04, 0, 0]), at(1, [.05, 0, 0], 6), at(1, [.05, 0, 0], 5), at(1, [.5, .2, .2]), at(1, [.2, .5, .2]), at(1, [.2, .2, .5]), at(2, [.5, .45, .45]), at(3, [.5, .45, .45]), at(3, [.5, .39, .5]), at(1, [.1, 0, 0], 5)], ['none', 'none', 'reach', 'none', 'reach', 'wall', 'snare', 'reach', 'all', 'reach', 'reach']);
  const S = ashore(S => { S.site.lv.tree = 1; }); S.ms += 1000; R.siteRun(S, true); assert.deepEqual([S.site.wild, S.land.looks], [0, 0], 'nothing met yet'); const fight = () => { S.site.hit = 1e15; S.ms += 1000; R.siteRun(S, true); }; fight(); assert.deepEqual([S.site.wild, S.land.looks], [1, 1]);
  S.site.met = [0, .9, 0]; fight(); assert.equal(S.land.looks, 5); S.site.met = [0, 0, .9]; fight(); assert.equal(S.land.looks, 13); S.winters = 9; S.blaze = 12; assert.ok(R.doWinter(S) !== false); assert.deepEqual([S.site.y, S.land.looks], [0, 13]);
});
// 0.113.0, owner's pick E1: before the first return nothing for sale lays roots, so the pulse in which another opens lays the placed points anew evenly, the two late ones last
test('first life: another root opens, and the points placed so far are laid anew evenly, once', () => {
  const HEART = R.SECTIONS[3], bark = (f = () => {}) => { const S = R.newGame(0); S.sec = S.coreSec = 1; S.life.sr = 12; S.life.pr = 0; f(S); return S; }, open = S => { S.life.made = R.SECTIONS[2].at; }, order = S => S.life.order.join(' ');
  { const S = bark(); for (let i = 0; i < 5; i++) assert.ok(R.graft(S, 'sapwood')); assert.ok(R.graft(S, 'deep')); R.pulse(S); assert.equal(order(S), Array(5).fill('sapwood').concat('deep').join(' '), 'nothing opened, nothing moves');
    open(S); R.pulse(S); assert.equal(S.sec, 2); assert.equal(order(S), 'beat mend beat mend beat mend', 'as many as were placed'); assert.equal(R.graftAll ? R.graftAll(S) : S.life.order.length, 6); assert.ok(R.graftPts(S) > 0, 'the others wait for a hand'); assert.equal(S.plan.length, 0);
    assert.ok(R.ungraft(S, 'mend') && R.graft(S, 'sapwood')); const was = order(S); for (let i = 0; i < 20; i++) R.pulse(S); assert.equal(order(S), was, 'moved by hand after that, they stay'); }
  { const S = bark(); open(S); R.pulse(S); assert.equal(order(S), '', 'with nothing placed nothing is'); }
  for (const [what, f] of [['a return', S => { S.returns = 1; }], ['the Eddy', S => { S.winters = 1; }]]) { const S = bark(f); R.graft(S, 'sapwood'); open(S); R.pulse(S); assert.equal(S.sec, 2); assert.equal(order(S), 'sapwood', 'left to the automation after ' + what); }
  { const S = bark(S => { S.sec = S.coreSec = 4; S.life.sr = 12; S.crew.beds = 8; S.free = 1; S.tp = 1e9; }); for (let i = 0; i < 4; i++) R.graft(S, 'deep'); assert.ok(!R.graftOpen(S, 'echo')); R.pulse(S); assert.ok(R.graftOpen(S, 'echo')); assert.ok(order(S).split(' ').includes('echo') && !order(S).includes('deep'), 'the Echo root, with the tenth K-7: ' + order(S)); }
  { const S = begun('bark1'); S.returns = S.winters = 0; S.sec = 1; S.life.sr = 12; S.life.graft = Object.fromEntries(R.GRAFTS.map(x => [x.id, 0])); S.life.order = []; R.graft(S, 'sapwood'); S.life.made = R.SECTIONS[2].at; S.life.pulses = 0; const n = order(S); R.pulse(S); assert.equal(order(S), n, 'nor in a stray turning'); }
});
