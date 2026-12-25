// Pinned bot times. Change them only with a deliberate balance change, and say so in the notes.
const test = require('node:test'), assert = require('node:assert');
const {play, R} = require('../tools/bot.js');
const near = (v, w, tol, what) => assert.ok(Math.abs(v - w) <= tol, `${what}: ${v} (expected ${w} \u00b1 ${tol})`);
const o = play('open', {goal:5, maxH:20}), c = play('check', {goal:5, maxH:40});
// Changed with the owner's pick of 0.33.0, even steps and feats: everything up to the kindling comes sooner
test('always open: the Galleries after 9 min, the Bark 0.75 h, the Heartwood 1.8, the gardens 3.8, returns 5.1, the Ember Crown 6.6', () => { assert.equal(o.state.sec, 5); near(o.at.galleries, 0.15, 0.01, 'galleries'); near(o.at.bark, 0.74, 0.02, 'bark'); near(o.at.heartwood, 1.8, 0.02, 'heartwood'); near(o.at.gardens, 3.82, 0.05, 'gardens'); near(o.at.returns, 5.08, 0.05, 'returns'); near(o.hours, 6.61, 0.05, 'crown'); });
test('always open: never more than 45 min without something new', () => assert.ok(o.longestWaitMin <= 45, o.longestWaitMin));
test('looks of 10 minutes every 3 hours: the Heartwood after 4 h, the gardens 7.1, the Ember Crown 11.5', () => { assert.equal(c.state.sec, 5); near(c.at.heartwood, 4, 0.05, 'heartwood'); near(c.at.gardens, 7.08, 0.1, 'gardens'); near(c.hours, 11.47, 0.1, 'crown'); });
test('looks of 3 minutes: the Heartwood after 4.8 h, the Ember Crown 12.4', () => { const s = play('check', {look:180e3, goal:5, maxH:40}); near(s.at.heartwood, 4.75, 0.05, 'heartwood'); near(s.hours, 12.38, 0.1, 'crown'); });
// 0.02 h of slack since 0.26.0: placed anew by hand, the Crown opens a few pulses apart
test('placing Roots by hand is no faster than the switch: with a favourite, or taken back and placed anew each time something opens', () => { for (const x of [{favour:true, byHand:true}, {again:-1, byHand:true}]) { const f = play('open', {...x, goal:5, maxH:20}); assert.ok(f.hours >= o.hours - 0.02, JSON.stringify(x) + ' ' + f.hours); } });
test('a player who returns only when the hint says so gets to the Ember Crown too, after 6.9 h', () => { const h = play('open', {hint:true, goal:5, maxH:20}); near(h.hours, 6.93, 0.05, 'hours'); assert.ok(h.returns >= 1); });
test('returns matter: without one the Ember Crown is still closed after 12 h', () => { const S = play('open', {goal:4, maxH:20}).state; R.advance(S, 7.8 * 3600e3); assert.ok(R.retOpen(S)); assert.equal(S.sec, 4); });
test('pulses keep getting shorter all the way: each new section finds them at least a quarter shorter than the one before', () => { const p = []; for (const g of [1, 2, 3, 4]) p.push(R.pulseMs(play('open', {goal:g, maxH:20}).state)); p.reduce((a, b) => { assert.ok(b <= a * 0.75, p.join(' ')); return b; }, 5000); });
// The Ember Crown's fire, from the runs above on
test('always open: the fire\u2019s first step 0.55 h after the Crown, the tenth after 2.3 h, never more than 40 min apart', () => { const f = play('open', {state:R.fromSave(JSON.parse(R.toSave(o.state))), fire:10, maxH:8}), t = Array.from({length:10}, (_, i) => f.at['fire' + (i + 1)]); assert.equal(f.state.fire, 10); near(t[0], 0.55, 0.03, 'first'); near(f.hours, 2.28, 0.05, 'tenth'); [0, ...t].reduce((a, b) => { assert.ok(b - a <= 0.67, t.join(' ')); return b; }); });
test('looks of 10 minutes: the tenth step 3 to 5 h after the Crown', () => { const f = play('check', {state:R.fromSave(JSON.parse(R.toSave(c.state))), start:8 + c.hours, fire:10, maxH:20}); assert.equal(f.state.fire, 10); assert.ok(f.hours >= 2 && f.hours <= 5, f.hours); });
// Since 0.29.3 echoes buy one of each memory per round (owner's pick), which moved the times from here on.
// Changed with the owner's pick of 0.26.0: the lit tree is further along by then, so the Long Current opens together with the kindling
test('always open: the kindling 2.7 h after the Crown, 0.4 h after the lit tree, and the Long Current with it', () => { const f = play('open', {state:R.fromSave(JSON.parse(R.toSave(o.state))), goal:6, maxH:12}), k = f.at.kindled; assert.ok(f.state.kindled && f.state.sec === 6 && f.state.blaze === 0, f.state.blaze); near(k, 2.71, 0.05, 'kindled'); near(k - f.at.fire10, 0.43, 0.05, 'after the lit tree'); near(f.hours, k, 0.01, 'the Long Current'); });
test('looks of 10 minutes: the kindling 2.5 to 5 h after the Crown, the Long Dark within 2 h of it', () => { const f = play('check', {state:R.fromSave(JSON.parse(R.toSave(c.state))), start:8 + c.hours, goal:7, maxH:20}); assert.ok(f.state.kindled && f.hours - f.at.kindled < 2, f.hours); assert.ok(f.at.kindled >= 2.5 && f.at.kindled <= 5, f.at.kindled); });
// The Eddy as a return with points (0.29.0), with the later hint of 0.29.1, as measured for the owner's pick: 11.7 h (18.9 before; 9.2 since 0.29.3) from the kindling to orbit, always open, going through whenever the hint shows, core memories shared out evenly.
// Until then these numbers held some idle hours: after the Eddy the bot waited far too long before its first return
test('always open: orbit 9.1 h after the kindling, and every time she is back in the Long Dark sooner than the time before', () => {
  const adv = R.advance, win = R.doWinter, dark = []; let t = 0, from = 0, seen = -1; R.advance = (S, ms, ...a) => { t += ms; const n = adv(S, ms, ...a); if (S.sec >= R.WINTER && seen < S.winters) { seen = S.winters; dark.push((t - from) / 3600e3); } return n; }; R.doWinter = S => { from = t; return win(S); };
  let f; try { f = play('open', {button:true, orbit:true, maxH:60, winter:true}); } finally { R.advance = adv; R.doWinter = win; }
  const a = f.at; near(a.dark === undefined ? 0 : dark[0], 9.38, 0.1, 'the Long Dark'); [2.02, 0.3, 0.19].forEach((h, i) => near(dark[i + 1], h, 0.1, 'back there, time ' + (i + 1))); assert.equal(dark.length, 4); dark.reduce((x, y) => { assert.ok(y < x, dark.join(' ')); return y; });
  assert.equal(f.state.winters, 3); near(a.tessaly, 16.79, 0.3, 'Tessaly'); near(a.ground3 - a.boughs, 0.6, 0.05, 'Selene clear'); near(a.ground6 - a.boughs, 1.61, 0.1, 'the hive loose'); near(a.orbit - a.kindled, 9.1, 0.3, 'orbit'); assert.ok(f.longestWaitMin <= 45, f.longestWaitMin); assert.ok(R.arrived(f.state) && R.grownV(f.state) === 1);
});
// Tessaly waits for three times through the Eddy (0.29.2): short visits used to be carried past it overnight, after once. Always open went four times then, and three since 0.33.0.
// 23.0 and 26.6 h on average over 7 start times (23.5 and 26.2 before 0.33.0, whose feats bring the kindling sooner); these two start at 8:00
for (const [min, h] of [[10, 20.45], [3, 30.07]]) test(`looks of ${min} minutes: three times through the Eddy, then orbit ${h} h after the kindling`, () => { const f = play('check', {button:true, orbit:true, winter:true, look:min * 60e3, maxH:80}); assert.ok(R.arrived(f.state)); assert.equal(f.state.winters, 3); near(f.at.orbit - f.at.kindled, h, 0.3, 'orbit'); });
// Returns by themselves (0.30.0), switched on at the Long Current: up to there nothing moves
test('returns by themselves, always open: the kindling as before, orbit 7.4 h after it in place of 9.1', () => { const f = play('open', {button:true, orbit:true, winter:true, ret:true, maxH:60}); assert.ok(R.arrived(f.state)); near(f.at.kindled, 9.16, 0.05, 'kindled'); near(f.at.orbit - f.at.kindled, 7.36, 0.3, 'orbit'); assert.ok(f.longestWaitMin <= 45, f.longestWaitMin); });
for (const [min, h] of [[10, 12.14], [3, 11.97]]) test(`returns by themselves, looks of ${min} minutes: orbit ${h} h after the kindling`, () => { const f = play('check', {button:true, orbit:true, winter:true, ret:true, look:min * 60e3, maxH:80}); assert.ok(R.arrived(f.state)); assert.equal(f.state.winters, 3); near(f.at.orbit - f.at.kindled, h, 0.3, 'orbit'); });
// The rings a return needs and the slower bonuses (0.26.0), as measured for the owner's pick
test('returning whenever the button lights: 16 returns to the kindling, each one buys something, and the bonuses fill hours after the first', () => {
  const S = R.newGame(0), at = {}; let t = 0, idle = 0, first = 0; const lv = () => R.MEMORY.reduce((a, m) => a + (m.open ? 0 : S.mem[m.id]), 0);
  for (; !S.kindled && t < 14 * 3600e3; t += 1000) {
    R.advance(S, 1000); if (!R.autoOpen(S)) for (let i = 5; i >= 0; i--) while (!R.growsSelf(S, i) && R.grow(S, i, 1)); if (R.autoGraftOpen(S)) S.autoGraft = true; else R.shareRoots(S); if (S.sec >= 3) S.move = S.autoBark = true; if (S.sec >= 4 && !S.share) R.shareOut(S);
    if (S.sec === 2) while (R.barkNext(S) && R.mendBuy(S, R.barkNext(S).id)); if (R.canReturn(S)) { first = first || t; const a = lv(); assert.ok(R.doReturn(S)); R.spendEchoes(S); if (lv() === a) idle++; }
    if (first && !at.study && R.STUDIES.every(x => x.sec > 4 || S.study[x.id] === x.max)) at.study = t - first; if (first && !at.loud && S.mem.gain === 30) at.loud = t - first;
  }
  assert.ok(S.kindled); assert.ok(S.returns >= 12 && S.returns <= 18, S.returns); assert.equal(idle, 0); assert.ok(at.study > 2.5 * 3600e3, at.study); assert.ok(!at.loud || at.loud > 3.5 * 3600e3, at.loud); assert.ok(S.mem.study < 30 && S.bark.resin < 60);
});
test('skipping the Eddy never pays: without it orbit is still out of reach when a player who uses it has long arrived', () => { const f = play('open', {button:true, orbit:true, maxH:36}); assert.ok(!R.arrived(f.state) && f.state.winters === 0 && f.state.sec < R.TESSALY, f.state.sec); });
// The Eddy after Tessaly (0.34.0): paid in full, trips at every chance took sap to 1e300 within 5 minutes of orbit. Only new steps count now, so they gain nothing over waiting for one
test('after orbit, going back at every chance for 3 hours fills no core and reaches no limit, and Tessaly is there again within minutes', () => {
  const S = play('open', {button:true, orbit:true, winter:true, ret:true, maxH:40}).state, was = [R.coreSum(S) + S.pts, S.buds, S.winters], paid = b => b * (b + 1) / 2; let at = S.ms, back = 0;
  play('open', {state:S, button:true, ret:true, goal:99, maxH:3, winter:T => { if (T.sec < 10) return false; if (T.winters > was[2]) back = Math.max(back, T.ms - at); at = T.ms; return true; }});
  assert.ok(S.winters > was[2] + 5, S.winters); assert.equal(R.coreSum(S) + S.pts, was[0] + paid(S.buds) - paid(was[1])); assert.ok(S.buds < 32 && S.best < 1e260, S.buds + ' ' + S.best); assert.ok(back < 20 * 60e3, back);
});
// Challenges (0.38.0): new games beside the normal one, in the order the owner's plan puts them. Each comes to orbit by the switches she has earned in it, and nothing moves on at home
test('challenges, always open and with no reward won before: few hands in 18 h, then faint memory in 22, sparse roots in 29, fewer hands in 23 and no hands in 41', () => {
  const S = R.fromSave(JSON.parse(require('fs').readFileSync(require('path').join(__dirname, 'fixtures/v2-posts.json'), 'utf8'))); S.lone = []; S.lock = ''; R.pulse(S);
  for (const [id, h] of [['gardens1', 17.98], ['grafts1', 22.05], ['roots1', 28.85], ['gardens2', 22.64], ['gardens3', 41.37]]) { const at = S.ms, pts = S.pts; assert.ok(R.beginTrial(S, id)); play('open', {state:S, button:true, ret:true, goal:99, maxH:60, step:2000, orbit:true, winter:T => T.trial !== '' && R.winterDue(T) && R.winterGain(T) > 0}); const t = S.tries[id]; assert.ok(t && S.trial === '', id); near(t.ms / 3600e3, h, 0.3, id); assert.ok(S.ms - at < 3000 && t.eddy >= 2 && t.pay > 300 && S.pts === pts + t.pay, JSON.stringify(t)); }
});
// Several parts struck (0.41.0): the first pair and the first with all five parts, with everything before them won. 26.49 and 15.25 until 0.42.0; changed with the owner's pick of 0.43.0, each finished group makes a pulse count once more
test('two parts at a third take 5.5 h always open, and all five at 70% 2.5 h', () => {
  for (const [id, h] of [['graftsgardens', 5.47], ['all1', 2.5]]) { const S = R.newGame(0); Object.assign(S, {sec:10, best:R.ORBIT, told:{orbit:1}, log:['orbit']}); for (const x of R.TRIALS) { if (x.id === id) break; S.tries[x.id] = {n:1, set:1, ms:1, eddy:1, pay:1, last:1, news:false}; } assert.ok(R.beginTrial(S, id)); play('open', {state:S, button:true, ret:true, goal:99, maxH:60, step:2000, orbit:true, winter:T => T.trial !== '' && R.winterDue(T) && R.winterGain(T) > 0}); const t = S.tries[id]; assert.ok(t && S.trial === '', id); near(t.ms / 3600e3, h, 0.3, id); assert.ok(t.eddy >= 3 && S.pts === t.pay, JSON.stringify(t)); }
});
