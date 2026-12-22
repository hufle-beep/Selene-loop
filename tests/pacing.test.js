// Pinned bot times. Change them only with a deliberate balance change, and say so in the notes.
const test = require('node:test'), assert = require('node:assert');
const {play} = require('../tools/bot.js');
const near = (v, w, tol, what) => assert.ok(Math.abs(v - w) <= tol, `${what}: ${v} (expected ${w} \u00b1 ${tol})`);
const o = play('open'), c = play('check');
test('always open: the core loop takes 2.38 h, 2.37 h with root memory bought by hand', () => { assert.ok(o.done); near(o.hours, 2.38, 0.02, 'hours'); near(play('open', {handMem:true}).hours, 2.37, 0.02, 'by hand'); near(o.at.galleries, 0.05, 0.01, 'galleries'); near(o.at.bark, 1.67, 0.02, 'bark'); near(o.firstReturnMin, 2.9, 0.2, 'first return'); });
test('always open: never more than 11 min without something new', () => assert.ok(o.longestWaitMin <= 11, o.longestWaitMin));
test('a look every 3 hours: 4.5 h, no dead end', () => { assert.ok(c.done); near(c.hours, 4.48, 0.05, 'hours'); });
test('the Spend echoes button also reaches the door, always open', () => { const b = play('open', {button:true, maxH:10}); assert.ok(b.done); });
test('a player who returns only when the hint says so reaches the door in 3.1 h, not 80', () => { const h = play('open', {hint:true, maxH:10}); assert.ok(h.done); near(h.hours, 3.12, 0.05, 'hours'); });
test('the Canopy Gardens take 4.6 h always open and 7.3 h with looks, the Ember Crown 7.0 and 11.7 h', () => { const a = play('open', {goal:5, maxH:20}), b = play('check', {goal:5, maxH:40}); assert.equal(a.state.sec, 5); near(a.at.gardens, 4.61, 0.05, 'open'); near(a.hours, 6.97, 0.05, 'open, crown'); assert.ok(a.longestWaitMin <= 11, a.longestWaitMin); assert.equal(b.state.sec, 5); near(b.at.gardens, 7.28, 0.1, 'looks'); near(b.hours, 11.65, 0.1, 'looks, crown'); });
test('pulses keep getting shorter all the way: each new section finds them at least a quarter shorter than the one before', () => { const {R} = require('../tools/bot.js'), p = []; for (const g of [1, 2, 3, 4]) p.push(R.pulseMs(play('open', {goal:g, maxH:20}).state)); p.reduce((a, b) => { assert.ok(b <= a * 0.75, p.join(' ')); return b; }, 5000); });
test('never returning does not finish: returns matter', () => { const {R} = require('../tools/bot.js'), S = R.newGame(0); for (let t = 0; t < 12 * 3600; t += 5) { R.advance(S, 5000); for (let i = 2; i >= 0; i--) R.grow(S, i, 100); } assert.ok(!S.done); });
test('looks of 3 minutes instead of 10 take 7.4 h', () => { const s = play('check', {look:180e3}); assert.ok(s.done); near(s.hours, 7.43, 0.05, 'hours'); });
