// Pinned bot times. Change them only with a deliberate balance change, and say so in the notes.
const test = require('node:test'), assert = require('node:assert');
const {play} = require('../tools/bot.js');
const near = (v, w, tol, what) => assert.ok(Math.abs(v - w) <= tol, `${what}: ${v} (expected ${w} \u00b1 ${tol})`);
const o = play('open'), c = play('check');
test('always open: the core loop takes 2.68 h, 2.23 h with root memory bought by hand', () => { assert.ok(o.done); near(o.hours, 2.68, 0.02, 'hours'); near(play('open', {handMem:true}).hours, 2.23, 0.02, 'by hand'); near(o.at.galleries, 0.05, 0.01, 'galleries'); near(o.at.bark, 1.09, 0.02, 'bark'); near(o.firstReturnMin, 2.9, 0.2, 'first return'); });
test('always open: never more than 11 min without something new', () => assert.ok(o.longestWaitMin <= 11, o.longestWaitMin));
test('a look every 3 hours: 5.0 h, no dead end', () => { assert.ok(c.done); near(c.hours, 5.03, 0.05, 'hours'); });
test('the Spend echoes button also reaches the door, always open', () => { const b = play('open', {button:true, maxH:10}); assert.ok(b.done); });
test('a player who returns only when the hint says so reaches the door in 4.3 h, not 80', () => { const h = play('open', {hint:true, maxH:10}); assert.ok(h.done); near(h.hours, 4.33, 0.05, 'hours'); });
test('with WARDEN\u2019s studies the Canopy Gardens take 4.5 h always open, 13.6 h with looks', () => { const a = play('open', {goal:4, maxH:20}), b = play('check', {goal:4, maxH:40}); assert.equal(a.state.sec, 4); near(a.hours, 4.53, 0.05, 'open'); assert.ok(a.longestWaitMin <= 11, a.longestWaitMin); assert.equal(b.state.sec, 4); near(b.hours, 13.60, 0.1, 'looks'); });
test('never returning does not finish: returns matter', () => { const {R} = require('../tools/bot.js'), S = R.newGame(0); for (let t = 0; t < 12 * 3600; t += 5) { R.advance(S, 5000); for (let i = 2; i >= 0; i--) R.grow(S, i, 100); } assert.ok(!S.done); });
test('looks of 3 minutes instead of 10 take 5.7 h', () => { const s = play('check', {look:180e3}); assert.ok(s.done); near(s.hours, 5.68, 0.05, 'hours'); });
