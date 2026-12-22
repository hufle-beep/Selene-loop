// Pinned bot times. Change them only with a deliberate balance change, and say so in the notes.
const test = require('node:test'), assert = require('node:assert');
const {play, R} = require('../tools/bot.js');
const near = (v, w, tol, what) => assert.ok(Math.abs(v - w) <= tol, `${what}: ${v} (expected ${w} \u00b1 ${tol})`);
const o = play('open', {goal:5, maxH:20}), c = play('check', {goal:5, maxH:40});
test('always open: the Bark after 1.1 h, the Heartwood 2.1, the gardens 4.2, returns 5.3, the Ember Crown 6.8', () => { assert.equal(o.state.sec, 5); near(o.at.galleries, 0.05, 0.01, 'galleries'); near(o.at.bark, 1.06, 0.02, 'bark'); near(o.at.heartwood, 2.14, 0.02, 'heartwood'); near(o.at.gardens, 4.16, 0.05, 'gardens'); near(o.at.returns, 5.32, 0.05, 'returns'); near(o.hours, 6.75, 0.05, 'crown'); });
test('always open: never more than 45 min without something new', () => assert.ok(o.longestWaitMin <= 45, o.longestWaitMin));
test('looks of 10 minutes every 3 hours: the Heartwood after 4.5 h, the gardens 7.2, the Ember Crown 9.8', () => { assert.equal(c.state.sec, 5); near(c.at.heartwood, 4.45, 0.05, 'heartwood'); near(c.at.gardens, 7.2, 0.1, 'gardens'); near(c.hours, 9.77, 0.1, 'crown'); });
test('looks of 3 minutes: the Heartwood after 6.3 h, the Ember Crown 22.5 (it just misses the evening)', () => { const s = play('check', {look:180e3, goal:5, maxH:40}); near(s.at.heartwood, 6.25, 0.05, 'heartwood'); near(s.hours, 22.52, 0.1, 'crown'); });
test('placing Roots by hand is no faster than the switch: with a favourite, or taken back and placed anew each time something opens', () => { for (const x of [{favour:true, byHand:true}, {again:-1, byHand:true}]) { const f = play('open', {...x, goal:5, maxH:20}); assert.ok(f.hours >= o.hours, JSON.stringify(x) + ' ' + f.hours); } });
test('a player who returns only when the hint says so gets to the Ember Crown too, after 6.7 h', () => { const h = play('open', {hint:true, goal:5, maxH:20}); near(h.hours, 6.66, 0.05, 'hours'); assert.ok(h.returns >= 1); });
test('returns matter: without one the Ember Crown is still closed after 12 h', () => { const S = play('open', {goal:4, maxH:20}).state; R.advance(S, 7.8 * 3600e3); assert.ok(R.retOpen(S)); assert.equal(S.sec, 4); });
test('pulses keep getting shorter all the way: each new section finds them at least a quarter shorter than the one before', () => { const p = []; for (const g of [1, 2, 3, 4]) p.push(R.pulseMs(play('open', {goal:g, maxH:20}).state)); p.reduce((a, b) => { assert.ok(b <= a * 0.75, p.join(' ')); return b; }, 5000); });
