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
  const S = G(); assert.ok(R.grow(S, 0)); assert.equal(S.life.sap, 0); R.advance(S, 30000); assert.ok(R.grow(S, 0));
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
  const S = G(S => { S.life.n[2] = 10; S.life.b[2] = 1; }); R.advance(S, 2000); assert.ok(S.life.n[1] > 0); assert.equal(S.life.n[0] > 0, true);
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
  const S = G(S => { S.sec = 2; }); assert.ok(!R.remember(S, 'sap')); S.echoes = 1e300; assert.ok(!R.remember(S, 'tier2'));
  for (const m of R.MEMORY) { let n = 0; while (R.remember(S, m.id) && n < 999) { S.echoes = 1e300; n++; } assert.equal(S.mem[m.id], m.max, m.id); }
  for (const b of R.BARK) { S.dead = 1e300; while (R.mendBuy(S, b.id)) S.dead = 1e300; assert.equal(S.bark[b.id], b.max, b.id); }
});
test('spending echoes: dearest first, looked at again after each level, until nothing is affordable', () => {
  const go = (echoes, mem) => { const S = G(S => { S.returns = 1; S.echoes = echoes; Object.assign(S.mem, mem); }), got = R.spendEchoes(S); return [got.join(' '), S.echoes]; };
  assert.deepEqual(go(2, {}), ['', 2]); assert.deepEqual(go(3, {}), ['sap', 0]);          // the exact price is enough
  assert.deepEqual(go(19, {}), ['sap sap gain', 0]);   // 3; then 6 (Pod reserve costs 6 too, the list goes first); that opens Louder echoes at 10
  assert.deepEqual(go(15, {sap:2}), ['tier1', 0]); assert.deepEqual(go(135, {sap:2, tier1:1}), ['tier2 sap', 2]);   // new growths have no special place
  assert.deepEqual(go(1000, {sap:60, pulse:20, ring:12, gain:20, store:6, tier1:1, tier2:1, tier3:1}), ['', 1000]);
  const S = G(S => { S.echoes = 1e300; }); R.spendEchoes(S); for (const m of R.MEMORY) assert.equal(S.mem[m.id], m.max, m.id);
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
test('automation: every switch starts off; they open with the first Runner, for good', () => {
  const n = G(); assert.ok(!n.autoGraft && R.GROWTHS.every(g => n.auto[g.id] === false));
  const mk = f => G(S => { S.sec = 1; S.auto.rootlet = true; S.autoGraft = true; S.plan = ['deep', 'sapwood']; S.life.sr = 2; f(S); });
  const a = mk(S => S.life.b[0] = 0), b = mk(S => { S.life.sap = 310; assert.ok(!R.autoOpen(S)); R.grow(S, 1); assert.ok(R.autoOpen(S)); }), c = mk(S => S.returns = 1), d = mk(S => { S.returns = 1; S.auto.rootlet = false; S.autoGraft = false; });
  for (const S of [a, b, c, d]) R.pulse(S);
  assert.deepEqual([a, b, c, d].map(S => S.life.b[0]), [0, 1, 1, 0]); assert.deepEqual([a, b, c, d].map(S => S.life.order.length), [0, 2, 2, 0]);
  assert.deepEqual([b.life.b[2], b.auto.runner], [0, false]);   // only what was switched on
  Object.assign(b.life, {sr:9}); R.doReturn(b); assert.ok(b.life.b[1] === 0 && R.autoOpen(b) && b.auto.rootlet && !b.auto.runner);   // a return keeps the choice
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
  const r = require('../tools/bot.js'), S = r.play('open').state; const told = R.tell(S).map(b => b.id); assert.deepEqual(R.tell(S), []);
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
  const h = G(S => S.returns = 1), s = G(S => S.returns = 1); R.GROWTHS.forEach(g => s.auto[g.id] = true);
  for (let k = 0; k < 1800; k++) { for (let i = 5; i >= 0; i--) R.grow(h, i, 100); R.pulse(h); R.pulse(s); }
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
  const S = G(S => S.life.pr = 15); assert.equal(R.pulseRingMs(S), 285 * 2000); assert.ok(!R.slowRings(S));
  S.life.pr = 16; assert.equal(R.pulseRingMs(S), 356 * 2000); assert.ok(R.slowRings(S));
  S.mem.pulse = 2; assert.equal(R.pulseRingMs(S), 356 * R.pulseMs(S)); assert.ok(!R.slowRings(S));   // a faster beat puts it off
  S.mem.pulse = 0; S.returns = 20; assert.ok(!R.canReturn(S) && !R.slowRings(S)); S.life.sr = 6; assert.ok(R.canReturn(S) && R.slowRings(S));
});
