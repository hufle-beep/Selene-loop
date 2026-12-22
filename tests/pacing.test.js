// Pinned bot times. Change them only with a deliberate balance change, and say so in the notes.
const test = require('node:test'), assert = require('node:assert');
const {play} = require('../tools/bot.js');
const near = (v, w, tol, what) => assert.ok(Math.abs(v - w) <= tol, `${what}: ${v} (expected ${w} \u00b1 ${tol})`);
const o = play('open'), c = play('check');
test('always open: the core loop takes 2.20 h', () => { assert.ok(o.done); near(o.hours, 2.20, 0.02, 'hours'); near(o.at.galleries, 0.36, 0.02, 'galleries'); near(o.at.bark, 1.09, 0.02, 'bark'); near(o.firstReturnMin, 4.8, 0.2, 'first return'); });
test('always open: never more than 11 min without something new', () => assert.ok(o.longestWaitMin <= 11, o.longestWaitMin));
test('a look every 3 hours: 4.5 h, no dead end', () => { assert.ok(c.done); near(c.hours, 4.53, 0.05, 'hours'); });
test('the Spend echoes button also reaches the door, always open', () => { const b = play('open', {button:true, maxH:10}); assert.ok(b.done); });
test('a player who returns only when the hint says so reaches the door in 3 h, not 40', () => { const h = play('open', {hint:true, maxH:10}); assert.ok(h.done); near(h.hours, 2.99, 0.05, 'hours'); });
test('never returning does not finish: returns matter', () => { const {R} = require('../tools/bot.js'), S = R.newGame(0); for (let t = 0; t < 12 * 3600; t += 5) { R.advance(S, 5000); for (let i = 2; i >= 0; i--) R.grow(S, i, 100); } assert.ok(!S.done); });
test('looks of 3 minutes instead of 10 take 7.1 h', () => { const s = play('check', {look:180e3}); assert.ok(s.done); near(s.hours, 7.08, 0.05, 'hours'); });
