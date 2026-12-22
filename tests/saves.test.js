const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path');
const {R, play} = require('../tools/bot.js');
const rt = S => R.fromSave(JSON.parse(R.toSave(S)));
test('a save loads back exactly, at every stage', () => {
  for (const h of [0, 0.05, 0.5, 1.4, 9]) { const S = play('open', {maxH:h}).state; R.tell(S); assert.deepEqual(JSON.parse(R.toSave(rt(S))), JSON.parse(R.toSave(S)), h + ' h'); }
});
test('a loaded save plays on exactly like the one that was never saved', () => {
  const a = play('open', {maxH:1.4}).state, b = rt(a); R.advance(a, 3600e3); R.advance(b, 3600e3); assert.deepEqual(JSON.parse(R.toSave(b)), JSON.parse(R.toSave(a)));
});
test('old saves still load (add a fixture with every new save version)', () => {
  const d = path.join(__dirname, 'fixtures'), f = fs.readdirSync(d).filter(x => x.endsWith('.json')); assert.ok(f.length >= 2);
  for (const x of f) { const o = JSON.parse(fs.readFileSync(path.join(d, x), 'utf8')), S = R.fromSave(o); assert.ok(S, x); for (const k of ['returns', 'echoes', 'wounds', 'sec', 'mem', 'bark']) assert.deepEqual(S[k], o[k], x + ' ' + k); }
});
test('things that are not saves are refused', () => { for (const x of [null, 1, 'x', [], {}, {v:1}, {v:99, life:{}, mem:{}}, {v:0, life:{}, mem:{}}]) assert.equal(R.fromSave(x), null); });
test('a tampered save comes back clean', () => {
  const o = JSON.parse(R.toSave(play('open', {maxH:1}).state)); Object.assign(o, {echoes:-5, dead:'<b>', sec:77, log:['wake', {}, '<img>'], hist:[{n:'<x>'}, null], plan:['nope', 'sapwood']}); o.life.n = [null, 'a', NaN]; o.life.order = Array(400).fill('beat'); o.life.sap = 1e999;
  const S = R.fromSave(o); assert.equal(S.echoes, 0); assert.equal(S.dead, 0); assert.equal(S.sec, 3); assert.deepEqual(S.plan, ['sapwood']); assert.equal(S.hist[0].n, 0); assert.ok(S.life.graft.beat <= 10); assert.ok(R.graftPts(S) >= 0);
  R.advance(S, 600e3); assert.ok(isFinite(S.life.sap));
});
test('broken counts are rounded down, never up', () => { const o = JSON.parse(R.toSave(R.newGame(0))); o.returns = 2.7; o.mem.sap = 1.9; const S = R.fromSave(o); assert.equal(S.returns, 2); assert.equal(S.mem.sap, 1); });
test('every save version there has been has a fixture', () => {
  const d = path.join(__dirname, 'fixtures'), v = new Set(fs.readdirSync(d).filter(x => x.endsWith('.json')).map(x => JSON.parse(fs.readFileSync(path.join(d, x), 'utf8')).v)); for (let i = 1; i <= JSON.parse(R.toSave(R.newGame(0))).v; i++) assert.ok(v.has(i), 'version ' + i);
});
