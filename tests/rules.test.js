const test = require('node:test'), assert = require('node:assert');
const {R} = require('../tools/bot.js');
const G = f => { const S = R.newGame(0); f && f(S); return S; };
const all = S => JSON.parse(R.toSave(S));

test('ids are unique, and every requirement and unlock exists', () => {
  for (const l of [R.GROWTHS, R.MEMORY, R.GRAFTS, R.BARK, R.SECTIONS, R.STORY]) assert.equal(new Set(l.map(x => x.id)).size, l.length);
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
  for (const lv of [0, 6, 12]) { const S = G(S => S.mem.ring = lv); for (let k = 0; k < 80; k++) assert.ok(R.sapReq(S, k + 1) > R.sapReq(S, k), `level ${lv}, ring ${k}`); }
  for (let k = 0; k < 40; k++) assert.ok(R.pulseReq(k + 1) > R.pulseReq(k));
});
test('returns: refused too early; the needed rings rise 3, 3, 4, 5', () => {
  const S = G(); assert.equal(R.doReturn(S), 0); assert.equal(S.returns, 0);
  assert.deepEqual([0, 1, 2, 3].map(n => { S.returns = n; return R.needRings(S); }), [3, 3, 4, 5]);
});
test('a return keeps what it says it keeps, and clears the rest', () => {
  const S = G(S => { S.sec = 2; S.dead = 50; S.wounds = 12; S.mem.sap = 2; S.bark.resin = 1; S.life.sr = 5; S.life.pr = 3; S.life.n[0] = 9; S.life.b[0] = 9; S.life.sap = 1e9; R.graft(S, 'sapwood'); R.graft(S, 'echo'); });
  const e = R.echoGain(S); assert.equal(R.doReturn(S), e); assert.equal(S.echoes, e);
  assert.deepEqual([S.sec, S.dead, S.wounds, S.mem.sap, S.bark.resin], [2, 50, 12, 2, 1]);
  assert.deepEqual([R.rings(S), S.life.n[0], S.life.b[0], S.life.graft.sapwood, S.life.sap], [0, 0, 0, 0, 10]); assert.deepEqual(S.plan, ['sapwood', 'echo']);
});
test('more rings never give fewer echoes', () => { const S = G(); let p = -1; for (let i = 0; i < 80; i++) { S.life.sr = i; const e = R.echoGain(S); assert.ok(e >= p); p = e; } });
test('grafts: one a ring, closed before the galleries open, all taken back', () => {
  const S = G(S => S.life.sr = 2); assert.ok(!R.graft(S, 'sapwood')); S.sec = 1; assert.ok(!R.graft(S, 'mend'));
  assert.ok(R.graft(S, 'sapwood') && R.graft(S, 'sapwood') && !R.graft(S, 'sapwood')); assert.equal(R.graftV(S, 'sapwood'), 2);
  R.clearGrafts(S); assert.equal(R.graftPts(S), 2);
});
test('memory and bark: need their price, stop at the top level', () => {
  const S = G(S => { S.sec = 3; }); assert.ok(!R.remember(S, 'sap')); S.echoes = 1e300; assert.ok(!R.remember(S, 'tier2'));
  for (const m of R.MEMORY) { let n = 0; while (R.remember(S, m.id) && n < 999) { S.echoes = 1e300; n++; } assert.equal(S.mem[m.id], m.max, m.id); }
  for (const b of R.BARK) { S.dead = 1e300; while (R.mendBuy(S, b.id)) S.dead = 1e300; assert.equal(S.bark[b.id], b.max, b.id); }
});
test('spending echoes: dearest first, looked at again after each level, until nothing is affordable', () => {
  const go = (echoes, mem) => { const S = G(S => { S.returns = 1; S.echoes = echoes; Object.assign(S.mem, mem); }), got = R.spendEchoes(S); return [got.join(' '), S.echoes]; };
  assert.deepEqual(go(2, {}), ['', 2]); assert.deepEqual(go(3, {}), ['sap', 0]);          // the exact price is enough
  assert.deepEqual(go(19, {}), ['sap sap gain', 0]);   // 3; then 6 (Pod reserve costs 6 too, the list goes first); that opens Louder echoes at 10
  assert.deepEqual(go(15, {sap:2}), ['tier1', 0]); assert.deepEqual(go(135, {sap:2, tier1:1}), ['tier2 sap', 2]);   // new growths have no special place
  assert.deepEqual(go(1000, {sap:60, pulse:20, ring:12, gain:20, store:6, tier1:1, tier2:1, tier3:1}), ['', 1000]);   // the Heartwood is closed: nothing of WARDEN's is for sale
  const S = G(S => { S.echoes = 1e300; S.sec = 3; }); R.spendEchoes(S); for (const m of R.MEMORY) assert.equal(S.mem[m.id], m.max, m.id);
});
test('spending echoes buys at the listed price, always the dearest, and leaves only what buys nothing', () => {
  for (const echoes of [40, 95, 400, 2500, 1e5]) {
    const S = G(S => { S.returns = 3; S.echoes = echoes; S.mem.sap = 2; }), T = G(S => { S.returns = 3; S.echoes = echoes; S.mem.sap = 2; }), can = () => R.MEMORY.filter(m => T.mem[m.id] < m.max && R.memOpen(T, m.id) && R.memCost(T, m.id) <= T.echoes).map(m => R.memCost(T, m.id));
    for (const id of R.spendEchoes(S)) { assert.equal(R.memCost(T, id), Math.max(...can())); assert.ok(R.remember(T, id)); }
    assert.deepEqual([S.mem, S.echoes], [T.mem, T.echoes]); assert.deepEqual(can(), []); assert.ok(S.echoes >= 0);
  }
});
test('the Heartwood\u2019s door needs both the sap and the mended hull', () => {
  const S = G(S => { S.sec = 2; S.life.made = 1e29; S.wounds = 70; }); R.pulse(S); assert.equal(S.sec, 2); S.wounds = R.HULL; R.pulse(S); assert.equal(S.sec, 3); assert.ok(S.done);
});
test('automation: every switch starts off, and each section opens those of the one before it', () => {
  const n = G(); assert.ok(!n.autoGraft && !n.autoMem && !n.autoBark && R.GROWTHS.every(g => n.auto[g.id] === false));
  const open = S => [R.autoOpen, R.autoGraftOpen, R.autoMemOpen, R.autoBarkOpen].map(f => +f(S)).join('');
  assert.deepEqual([0, 1, 2, 3, 4].map(k => open(G(S => { S.sec = k; S.life.b[1] = 5; }))), ['0000', '1000', '1110', '1111', '1111']);   // Runners open nothing any more
  const mk = f => G(S => { S.sec = 1; S.auto.rootlet = true; S.life.sap = 10; f(S); });
  const a = mk(S => S.sec = 0), b = mk(() => {}), c = mk(S => S.auto.rootlet = false); for (const S of [a, b, c]) R.pulse(S);
  assert.deepEqual([a, b, c].map(S => S.life.b[0]), [0, 1, 0]); assert.equal(b.life.b[1], 0);   // only what was switched on
  Object.assign(b.life, {sr:9}); R.doReturn(b); assert.ok(b.auto.rootlet && !b.auto.runner);   // a return keeps the choice
});
test('the first return opens the Taproot Galleries; so does the sap, and later returns open nothing', () => {
  const S = G(S => S.life.sr = 3); assert.ok(R.doReturn(S)); assert.equal(S.sec, 1); S.life.sr = 9; assert.ok(R.doReturn(S)); assert.equal(S.sec, 1);
  const T = G(S => S.life.made = 0.99e6); R.pulse(T); assert.equal(T.sec, 0); T.life.made = 1e6; R.pulse(T); assert.deepEqual([T.sec, T.returns], [1, 0]);
  const B = G(S => { S.sec = 2; S.life.sr = 9; }); R.doReturn(B); assert.equal(B.sec, 2);
});
test('switches from before 0.5.0 stay: growths in a first life, grafts before the Bark until they are switched off', () => {
  const S = G(S => { S.told.auto = 1; S.auto.rootlet = true; S.life.sap = 10; }); assert.ok(R.autoOpen(S)); R.pulse(S); assert.equal(S.life.b[0], 1);
  const T = G(S => { S.sec = 1; S.returns = 1; S.life.sr = 2; S.plan = ['deep']; S.autoGraft = true; }); assert.ok(R.autoGraftOpen(T)); R.pulse(T); assert.equal(T.life.graft.deep, 2); T.autoGraft = false; assert.ok(!R.autoGraftOpen(T));
});
test('root memory by itself: spends at the return like the button, from the Bark on, and Pod reserve counts for the next life', () => {
  const mk = (sec, on) => G(S => { S.sec = sec; S.returns = 4; S.autoMem = on; S.mem.sap = 2; S.echoes = 100; S.life.sr = 20; });
  const a = mk(2, true), b = mk(2, false), c = mk(1, true); for (const S of [a, b, c]) assert.ok(R.doReturn(S)); assert.deepEqual(b.mem, c.mem); assert.equal(b.mem.sap, 2); assert.equal(c.echoes, b.echoes);
  R.spendEchoes(b); assert.deepEqual([a.mem, a.echoes], [b.mem, b.echoes]); assert.ok(a.mem.store > 0); assert.equal(a.life.sap, 10 * Math.pow(12, a.mem.store));
  const d = G(S => { S.sec = 2; S.returns = 9; S.autoMem = true; S.wounds = R.HULL; S.life.made = 1e29; Object.assign(S.mem, {sap:60, pulse:20, ring:12, gain:20, store:6, tier1:1, tier2:1, tier3:1}); S.echoes = 600; }); R.pulse(d); assert.deepEqual([d.sec, d.mem.warden, d.echoes], [3, 1, 100]);   // what a new section puts up for sale is bought at once
});
test('deadwood by itself: the dearest that can be made, looked at again after each, from the Heartwood on', () => {
  const go = (dead, bark, sec = 3) => { const S = G(S => { S.sec = sec; S.dead = dead; Object.assign(S.bark, bark); S.autoBark = true; }); R.autoSpend(S); return R.BARK.map(b => S.bark[b.id]).concat(S.dead).join(' '); };
  assert.deepEqual([go(5, {}), go(6, {}), go(20, {}), go(43, {}), go(43, {}, 2)], ['0 0 0 0 0 5', '1 0 0 0 0 0', '0 0 0 0 1 0', '0 1 1 0 1 0', '0 0 0 0 0 43']);
  assert.equal(go(1e300, {}).split(' ').slice(0, 5).join(), R.BARK.map(b => b.max).join());
  const S = G(S => { S.sec = 3; S.dead = 5.5; S.wp = 29; S.autoBark = true; }), T = G(S => { S.sec = 3; S.dead = 5.5; S.wp = 29; }); R.pulse(S); R.pulse(T); assert.deepEqual([S.bark.resin, S.dead, T.bark.resin, T.dead], [1, 0.5, 0, 6.5]);   // a wound pays, and it is spent
  assert.equal(R.barkNext(G(S => S.dead = 1e9)), null);
});
test('time away equals time played, to the last digit', () => {
  const mk = () => { const S = require('../tools/bot.js').play('open', {maxH:1.4}).state; S.done = false; S.autoGraft = true; return S; };
  const a = mk(), b = mk(), c = mk(), T = 3 * 3600e3 + 777; assert.ok(a.returns >= 1 && a.auto.rootlet && a.plan.length, 'automation is running');
  R.advance(a, T); for (let t = 0; t < T;) { const d = Math.min(T - t, 100); R.advance(b, d); t += d; } for (let t = 0, i = 0; t < T; i++) { const d = Math.min(T - t, 37 + i * 7919 % 4000); R.advance(c, d); t += d; }
  assert.deepEqual(all(a), all(b)); assert.deepEqual(all(a), all(c));
});
test('a week away stays finite and quick', () => {
  const S = require('../tools/bot.js').play('open').state, t = Date.now(); R.advance(S, R.AWAY_MAX); const ms = Date.now() - t;
  const bad = JSON.stringify(all(S), (k, v) => typeof v === 'number' && !isFinite(v) ? 'BAD' : v); assert.ok(!bad.includes('BAD') && !bad.includes('null')); assert.ok(ms < 20000, ms + ' ms'); console.log('week away: ' + ms + ' ms, made ' + S.life.made.toExponential(1));
});
test('numbers read well', () => {
  assert.deepEqual([0, 9.96, 12.5, 999.9, 1000, 1e6, 999999, 1.5e15].map(R.fmt).map(x => x.replace('\u00a0', ' ')), ['0', '9.9', '12.5', '999', '1.00 K', '1.00 M', '999 K', '1.50 Qa']);
  R.setNotation('sci'); assert.equal(R.fmt(1e15), '1.00e15'); R.setNotation('names'); assert.equal(R.fmt(1e40), '1.00e40');
});
test('story: told once each, in reach of play, and the lore wording holds', () => {
  const r = require('../tools/bot.js'), S = r.play('open', {goal:5}).state; const told = R.tell(S).map(b => b.id); assert.deepEqual(R.tell(S), []);
  const miss = R.STORY.map(b => b.id).filter(i => !told.includes(i)); assert.deepEqual(miss, [], 'never told in a full run');
  const txt = ['index.html', 'js/rules.js', 'js/story.js', 'js/app.js'].map(f => require('fs').readFileSync(require('path').join(__dirname, '..', f), 'utf8')).join('\n'); assert.ok(txt.length > 50000);
  for (const w of [/the Selene\b(?!:)/i, /ship days?/i, /Babylon|White Star/i, /\bclones?\b/i, /salvage/i]) assert.ok(!w.test(txt), String(w));
});
test('the sap ring text follows the memory level; names give way to powers at 1e36', () => {
  const step = (l, k) => { const S = G(S => S.mem.ring = l); return R.sapReq(S, k + 1) / R.sapReq(S, k); };
  for (const l of [0, 1, 5, 12]) for (const k of [0, 11, 25]) assert.ok(Math.abs(parseFloat(R.MEMORY.find(m => m.id === 'ring').eff(l).match(/\u00d7([\d.]+)/)[1]) - step(l, k) / step(0, k)) < 0.0051, `level ${l}, ring ${k}`);
  assert.equal(R.fmt(1e35), '100\u00a0Dc'); assert.equal(R.fmt(1e36), '1.00e36');
});
test('a return is open at exactly the rings it needs; echoes and deadwood prices round down', () => {
  const S = G(S => S.life.sr = 2); assert.ok(!R.canReturn(S)); S.life.sr = 3; assert.ok(R.canReturn(S));
  assert.equal(R.echoGain(S), Math.floor(Math.pow(3, 1.35))); assert.equal(Math.pow(3, 1.35) % 1 > 0, true);
  for (const b of R.BARK) { S.bark[b.id] = 1; assert.equal(R.barkCost(S, b.id), Math.floor(b.base * b.g)); S.bark[b.id] = 3; assert.equal(R.barkCost(S, b.id), Math.floor(b.base * Math.pow(b.g, 3))); }
});
test('buying gives no bonus, by hand or by itself; each ring makes every growth 14% stronger', () => {
  const S = G(S => { S.life.n = [10, 10, 10, 10, 10, 10]; S.life.b = [1, 1, 1, 1, 1, 1]; }), all = () => S.life.n.map((x, i) => R.makes(S, i)), a = all();
  S.life.b = [9, 9, 9, 9, 9, 9]; assert.deepEqual(all(), a);
  S.life.sr = 1; S.life.pr = 1; all().forEach((x, i) => assert.ok(Math.abs(x / a[i] - 1.14 * 1.14) < 1e-9, 'growth ' + i));
  const h = G(S => { S.returns = 1; S.sec = 1; }), s = G(S => { S.returns = 1; S.sec = 1; }); R.GROWTHS.forEach(g => s.auto[g.id] = true);
  for (let k = 0; k < 1800; k++) { for (;;) { const c = [0, 1, 2, 3, 4, 5].filter(i => R.growPlan(h, i, 1).k).sort((a, b) => R.growCost(h, b) - R.growCost(h, a)); if (!c.length) break; R.grow(h, c[0]); } R.pulse(h); R.pulse(s); }
  assert.ok(s.life.made > 1e4); assert.deepEqual([h.life.made, h.life.n], [s.life.made, s.life.n]);
});
test('automatic grafts start the order over at its end, pass by full ones, and stop when all are full', () => {
  const S = G(S => { S.returns = 1; S.sec = 1; S.life.sr = 5; S.plan = ['deep', 'echo']; S.autoGraft = true; }); R.pulse(S); assert.deepEqual(S.life.order, ['deep', 'echo', 'deep', 'echo', 'deep']);
  S.life.sr = 200; S.life.pr = 0; R.pulse(S); assert.deepEqual([S.life.graft.deep, S.life.graft.echo, S.life.graft.sapwood], [50, 10, 0]); assert.equal(R.graftPts(S) > 0, true);
  const e = G(S => { S.returns = 1; S.sec = 1; S.life.sr = 5; S.autoGraft = true; }); R.pulse(e); assert.equal(e.life.order.length, 0); assert.ok(R.graft(e, 'deep')); R.pulse(e); assert.deepEqual(e.life.order, ['deep']);   // no order to follow yet
});
test('automatic grafts share evenly once some in the order are full', () => {
  const S = G(S => { S.returns = 1; S.sec = 1; S.life.sr = 45; S.autoGraft = true; S.plan = ['beat', 'beat', 'beat', 'echo', 'echo', 'echo', 'deep', 'sapwood']; }); R.pulse(S);
  const g = S.life.graft; assert.deepEqual([g.beat, g.echo, g.deep + g.sapwood], [10, 10, R.rings(S) - 20]); assert.ok(Math.abs(g.deep - g.sapwood) <= 1, JSON.stringify(g));
});
test('each pulse ring fills from 0 and needs its whole amount: 10, 13, 16, 20', () => {
  assert.deepEqual([0, 1, 2, 3, 9].map(R.pulseReq), [10, 13, 16, 20, 75]);
  const S = G(), at = []; for (let n = 1; n <= 60; n++) { const p = S.life.pr; R.pulse(S); if (S.life.pr > p) at.push(n); } assert.deepEqual(at, [10, 23, 39, 59]);
  assert.equal(S.life.pulses - R.PULSE_SUM[S.life.pr], 1);
});
test('the slow-ring hint comes with the first pulse ring over 10 minutes, and only when a return is open', () => {
  const S = G(S => S.life.pr = 11); assert.equal(R.pulseRingMs(S), 117 * 5000); assert.ok(!R.slowRings(S));
  S.life.pr = 12; assert.equal(R.pulseRingMs(S), 146 * 5000); assert.ok(R.slowRings(S));
  S.mem.pulse = 8; assert.equal(R.pulseRingMs(S), 146 * R.pulseMs(S)); assert.ok(!R.slowRings(S));   // a faster beat puts it off
  S.mem.pulse = 0; S.returns = 20; S.life.pr = 15; assert.ok(!R.canReturn(S) && !R.slowRings(S)); S.life.sr = 7; assert.ok(R.canReturn(S) && R.slowRings(S));
});
test('growths that grow by themselves: the dearest affordable first, looked at again after each', () => {
  const S = G(S => { S.life.b = [10, 1, 0, 0, 0, 0]; S.life.sap = 1700; R.GROWTHS.forEach(g => S.auto[g.id] = true); });   // a Rootlet costs 1,100, a Runner 600
  assert.equal(Math.round(R.growCost(S, 0)), 1100); assert.equal(R.growCost(S, 1), 600); R.autoGrow(S); assert.deepEqual(S.life.b, [11, 1, 0, 0, 0, 0].map((x, i) => x + (i === 1 ? 1 : 0))); assert.ok(S.life.sap >= 0 && S.life.sap < 1);
  const T = G(S => { S.life.b = [10, 1, 0, 0, 0, 0]; S.life.sap = 1200; R.GROWTHS.forEach(g => S.auto[g.id] = true); }); R.autoGrow(T); assert.deepEqual(T.life.b.slice(0, 2), [11, 1]);   // the higher growth has no special place
  T.life.sap = 1e6; T.auto.taproot = false; T.auto.rootlet = false; R.autoGrow(T); assert.equal(T.life.b[2], 0); assert.equal(T.life.b[0], 11); assert.ok(T.life.b[1] > 1);
  T.life.sap = 1e12; R.GROWTHS.forEach(g => T.auto[g.id] = true); R.autoGrow(T); assert.equal(T.life.b[3], 0);   // Boughs are not remembered
});
const W = f => G(S => { S.sec = 3; S.mem.tier2 = 1; S.mem.warden = 1; f && f(S); });   // WARDEN listens
test('studies are gated: the Heartwood first, then 500 echoes and Burls', () => {
  const S = G(S => { S.echoes = 499; S.mem.tier2 = 1; S.sec = 2; }); assert.ok(!R.memOpen(S, 'warden')); S.sec = 3; assert.ok(!R.remember(S, 'warden')); S.echoes = 500; S.mem.tier2 = 0; assert.ok(!R.remember(S, 'warden'));
  assert.ok(!R.choose(S, 'flow')); for (let i = 0; i < 90; i++) R.pulse(S); assert.equal(S.life.pts, 0); assert.equal(S.sp, 0); assert.ok(!R.memOpen(S, 'study')); S.life.sr = 5; assert.ok(!R.graft(S, 'listen'));
  S.mem.tier2 = 1; assert.ok(R.remember(S, 'warden')); assert.equal(S.echoes, 0); assert.ok(R.studyOpen(S) && R.memOpen(S, 'study') && R.choose(S, 'flow') && R.graft(S, 'listen'));
});
test('every 30 pulses give points: more with rings, the memory and the graft', () => {
  const S = W(); for (let i = 0; i < 29; i++) R.pulse(S); assert.equal(S.life.pts, 0); const g = R.studyGain(S); R.pulse(S); assert.ok(S.life.pts >= g && g > 0); assert.equal(S.sp, 0);
  const T = W(); assert.equal(R.studyGain(T), 1); T.life.sr = 10; assert.equal(R.studyGain(T), 2); T.mem.study = 1; assert.ok(Math.abs(R.studyGain(T) - 2.8) < 1e-9); T.life.graft.listen = 2; assert.ok(Math.abs(R.studyGain(T) - 4.2) < 1e-9);
});
test('points go to the chosen study, the choice stays after a level, and nothing is lost when it is full or resting', () => {
  const S = W(S => { S.life.pts = 100; }); R.studyFlow(S); assert.equal(S.life.pts, 100);   // nothing chosen: they wait
  assert.ok(R.choose(S, 'grain')); assert.deepEqual([S.life.pts, S.put.grain, S.study.grain], [0, 100, 0]);
  S.life.pts = 400; R.studyFlow(S); assert.deepEqual([S.life.pts, S.put.grain, S.study.grain, S.desk], [0, 0, 1, 'grain']);   // exactly the price
  S.life.pts = 1099; R.studyFlow(S); assert.equal(S.study.grain, 1); assert.equal(S.put.grain, 1099); S.life.pts = 2; R.studyFlow(S); assert.deepEqual([S.study.grain, S.put.grain], [2, 1]);
  S.life.pts = 1e9; R.studyFlow(S); assert.equal(S.study.grain, 10); assert.equal(S.put.grain, 0); assert.ok(S.life.pts > 1e8); assert.equal(S.desk, 'grain');
  const left = S.life.pts; R.studyFlow(S); assert.equal(S.life.pts, left); let paid = 0; for (let l = 0; l < 10; l++) paid += Math.floor(500 * Math.pow(2.2, l)); assert.equal(left, 1e9 - (paid - 500 - 1100 - 1));
  assert.ok(R.choose(S, 'flow')); assert.equal(S.study.flow, 10); R.choose(S, 'flow'); assert.equal(S.desk, ''); assert.ok(!R.choose(S, 'constructor')); S.move = true; S.desk = 'form'; R.choose(S, 'form'); assert.deepEqual([S.desk, S.move], ['', false]);
});
test('a return clears waiting points and keeps levels and the points inside a study', () => {
  const S = W(S => { S.life.sr = 40; S.life.pts = 77; S.study.flow = 2; S.put.form = 300; S.desk = 'form'; S.move = true; }); assert.ok(R.doReturn(S)); assert.deepEqual([S.life.pts, S.study.flow, S.put.form, S.desk, S.move], [0, 2, 300, 'form', true]);
});
test('the move-on switch takes the cheapest level next; the sorted list leaves out full studies', () => {
  const S = W(); assert.deepEqual(R.studySort(S).map(x => x.id), ['grain', 'recall', 'tempo', 'form', 'flow']); S.study.grain = 1; assert.deepEqual(R.studySort(S).map(x => x.id), ['recall', 'grain', 'tempo', 'form', 'flow']);   // 1,100 each: list order
  S.study.grain = 10; assert.deepEqual(R.studySort(S).map(x => x.id), ['recall', 'tempo', 'form', 'flow']); S.study.grain = 0;
  S.life.pts = 500 + 1100; S.move = true; R.studyFlow(S); assert.deepEqual([S.study.grain, S.study.recall, S.desk, S.life.pts], [1, 1, 'grain', 0]);
  S.desk = 'flow'; S.life.pts = 10; R.studyFlow(S); assert.deepEqual([S.desk, S.put.flow], ['flow', 10]);   // a hand-picked study is finished first
  S.life.pts = 1e12; R.studyFlow(S); for (const x of R.STUDIES) assert.equal(S.study[x.id], x.max); assert.ok(S.life.pts > 0); R.studyFlow(S);
});
test('each study does what its text says', () => {
  const val = {flow:S => R.sapMult(S), form:S => R.makes(S, 1), recall:S => R.echoGain(S), grain:S => R.woundYield(S), tempo:S => R.pulseSpeed(S)};
  for (const x of R.STUDIES) { const S = W(S => { S.life.n[1] = 100; S.life.sr = 400; }), a = val[x.id](S); S.study[x.id] = 2; const r = val[x.id](S) / a, said = +x.eff(2).match(/\u00d7([\d.]+)/)[1]; assert.ok(Math.abs(r / said - 1) < 0.005, x.id + ' ' + r + ' ' + said); for (const y of R.STUDIES) if (y !== x) assert.equal(val[y.id](S), val[y.id](W(S => { S.life.n[1] = 100; S.life.sr = 400; })), x.id + ' leaves ' + y.id); }
  for (const l of [1, 3]) assert.ok(Math.abs(+R.MEMORY.find(m => m.id === 'study').eff(l).match(/\u00d7([\d.]+)/)[1] - R.studyGain(W(S => S.mem.study = l))) < 0.01);
});
test('study prices follow what a level was measured to be worth: 100, 70, 55 and 25 of sap flow; the slow beat costs 60', () => { assert.deepEqual(['flow', 'form', 'recall', 'grain', 'tempo'].map(i => R.studyCost(W(), i)), [2000, 1400, 1100, 500, 1200]); assert.equal(R.studyCost(W(S => S.study.grain = 3), 'grain'), Math.floor(500 * Math.pow(2.2, 3))); });
test('studies: time away gives exactly what time played gives', () => {
  const mk = () => W(S => { S.returns = 5; S.move = true; S.autoBark = true; S.life.sr = 20; S.life.n[0] = 50; S.mem.study = 5; }), a = mk(), b = mk(); R.advance(a, 6 * 3600e3); for (let i = 0; i < 6 * 360; i++) R.advance(b, 10e3); assert.deepEqual(all(a), all(b)); assert.ok(R.STUDIES.some(x => a.study[x.id] > 0) && a.bark.resin > 0);
});
test('the Canopy Gardens are found at 1e45 sap in one life, the Ember Crown at 1e75, and nothing lies past it yet', () => { const S = W(S => { S.life.made = 0.9e45; }); R.pulse(S); assert.equal(S.sec, 3); S.life.made = 1e45; R.pulse(S); assert.equal(S.sec, 4); S.life.made = 0.9e75; R.pulse(S); assert.equal(S.sec, 4); S.life.made = 1e75; R.pulse(S); assert.equal(S.sec, 5); R.pulse(S); assert.equal(S.sec, 5); });
test('a pulse starts at 5 s and gets shorter with every step forward: sections in growing steps, each remembered growth 1.4', () => {
  const at = f => R.pulseMs(G(f)); assert.deepEqual([0, 1, 2, 3, 4, 5].map(i => at(S => S.sec = i)), [1, 1.4, 1.4 * 1.45, 1.4 * 1.45 * 1.5, 1.4 * 1.45 * 1.5 * 1.55, 1.4 * 1.45 * 1.5 * 1.55].map(x => Math.round(5000 / x)));
  const q = R.SECTIONS.slice(1, 5).map(x => x.quick); assert.ok(q.every((x, i) => !i || x > q[i - 1]), 'each section speeds pulses up more than the one before');
  for (const m of ['tier1', 'tier2', 'tier3']) { assert.equal(at(S => S.mem[m] = 1), Math.round(5000 / 1.4)); assert.match(R.MEMORY.find(x => x.id === m).eff(0), new RegExp('\u00d7' + R.GROWTHS.find(g => g.mem === m).quick + ' ')); }
  assert.equal(at(S => S.returns = 9), 5000);   // a return by itself does nothing: progress does
  const S = G(S => { S.life.sr = 3; }); assert.ok(R.doReturn(S)); assert.equal(R.pulseMs(S), 3571);   // the first one opens the Galleries
});
test('every pulse upgrade does what its text says, and no pulse is shorter than 0.1 s', () => {
  const up = [[R.MEMORY, 'mem', 'pulse'], [R.BARK, 'bark', 'sinew'], [R.STUDIES, 'study', 'tempo']];
  for (const [l, k, id] of up) { const x = l.find(x => x.id === id); for (const n of [0, 1, 5, x.max]) { const v = R.pulseSpeed(G(S => S[k][id] = n)); assert.ok(Math.abs(+x.eff(n).match(/\u00d7([\d.]+)/)[1] / v - 1) < 0.005, id + ' ' + n + ' ' + v); } assert.ok(R.pulseSpeed(G(S => S[k][id] = 1)) > 1.02, id); }
  assert.ok(Math.abs(R.pulseSpeed(G(S => S.life.graft.beat = 10)) - 1.3) < 1e-9);
  assert.equal(R.pulseMs(G(S => { S.sec = 5; for (const k of ['mem', 'bark', 'study']) for (const i in S[k]) S[k][i] = 20; })), 100);
});
const D = f => G(S => { S.sec = 4; f && f(S); });   // the gardens are open
test('seedlings grow by themselves in the open gardens, each after more pulses than the last', () => {
  const S = D(); assert.equal(R.tendReq(S), 1500); for (let i = 0; i < 1499; i++) R.pulse(S); assert.deepEqual([S.free, S.tp], [0, 1499]); R.pulse(S); assert.deepEqual([S.free, S.tp], [1, 0]); assert.equal(R.tendReq(S), 1680);
  assert.equal(R.tendReq(D(S => { S.free = 1; S.crew.beds = 9; })), Math.round(1500 * Math.pow(1.12, 10)));
  const T = D(S => { S.sec = 3; }); for (let i = 0; i < 1600; i++) R.pulse(T); assert.deepEqual([T.free, T.tp], [0, 0]);   // not before the door is open
  const F = D(S => { S.crew.beds = 99; S.tp = 1e9; }); R.pulse(F); assert.deepEqual([R.crewAll(F), F.tp], [99, 1e9]);   // 99 beds, no more
  const Z = D(S => { S.crew.beds = 98; S.tp = 1e9; }); R.pulse(Z); assert.equal(R.crewAll(Z), 99);
});
test('new seedlings go to the chosen post, share out evenly, or wait; none is ever lost or moved', () => {
  const S = D(S => { S.free = 2; S.mem.warden = 1; }), at = () => R.POSTS.map(x => S.crew[x.id]).join(' ') + ' ' + S.free; R.crewFlow(S); assert.equal(at(), '0 0 0 0 0 2');
  assert.ok(R.sendTo(S, 'hush')); assert.equal(at(), '0 0 2 0 0 0'); S.free = 1; R.sendTo(S, 'beds'); assert.equal(at(), '0 1 2 0 0 0'); assert.equal(S.post, 'beds');
  assert.ok(R.shareOut(S)); assert.deepEqual([S.share, S.post], [true, '']); S.free = 4; R.crewFlow(S); assert.equal(at(), '2 1 2 1 1 0'); R.sendTo(S, 'desk'); assert.deepEqual([S.share, S.post], [false, 'desk']);
  R.sendTo(S, 'desk'); assert.equal(S.post, ''); S.free = 3; R.crewFlow(S); assert.equal(at(), '2 1 2 1 1 3');   // a second tap: they wait
  R.shareOut(S); R.shareOut(S); assert.equal(S.share, false); assert.ok(!R.sendTo(S, 'constructor') && !R.sendTo(S, 'nope'));
  const N = G(S => { S.sec = 3; S.free = 1; }); assert.ok(!R.sendTo(N, 'beds') && !R.shareOut(N) && N.post === '' && !N.share);
  const Q = D(S => { S.post = 'breach'; S.tp = 1499; }); R.pulse(Q); assert.deepEqual([Q.crew.breach, Q.free], [1, 0]);   // the standing choice works by itself
  Q.life.sr = 90; assert.ok(R.doReturn(Q)); assert.deepEqual([Q.crew.breach, Q.post], [1, 'breach']);   // a return takes none
});
test('WARDEN\u2019s desk takes nobody before WARDEN is remembered; sharing fills it up after', () => {
  const S = D(S => S.free = 8), at = () => R.POSTS.map(x => S.crew[x.id]).join(' '); assert.ok(!R.sendTo(S, 'desk') && S.post === ''); R.shareOut(S); assert.equal(at(), '2 2 2 2 0'); S.mem.warden = 1; S.free = 2; R.crewFlow(S); assert.equal(at(), '2 2 2 2 2');
});
test('each post makes its own work stronger by what its text says, and leaves the rest alone', () => {
  const val = {sapline:S => R.sapMult(S), beds:S => R.makes(S, 1), hush:S => R.echoGain(S), breach:S => R.woundYield(S), desk:S => R.studyGain(S)}, mk = f => D(S => { S.life.n = [100, 100, 0, 0, 0, 0]; S.life.sr = 400; f && f(S); });
  for (const x of R.POSTS) { const a = mk(), b = mk(S => S.crew[x.id] = 3); for (const y of R.POSTS) { const r = val[y.id](b) / val[y.id](a), want = x === y ? Math.pow(x.per, 3) : 1; assert.ok(Math.abs(r / want - 1) < 0.001, x.id + ' on ' + y.id + ' ' + r); } }
});
test('the gardens: time away gives exactly what time played gives', () => {
  const mk = () => D(S => { S.returns = 5; S.share = true; S.life.sr = 20; S.life.n[0] = 50; }), a = mk(), b = mk(); R.advance(a, 8 * 3600e3); for (let i = 0; i < 8 * 360; i++) R.advance(b, 10e3); assert.deepEqual(all(a), all(b)); assert.ok(R.crewAll(a) >= 5, R.crewAll(a));
});
