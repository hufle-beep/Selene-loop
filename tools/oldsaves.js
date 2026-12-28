// Plays every test save on under two sets of rules, hands off with its own switches, and lists each one that comes out different: does a change in the rules reach the games it should, and no others?
// node tools/oldsaves.js <commit> [hours] [part/parts]   the rules of that commit against those here (default 8 hours, about 6 minutes; 2/4 plays the second of four parts, as GitHub does side by side)
// A difference is no fault: it is looked at, and explained in the changelog. It ends with an error only when a save that loaded before no longer does, or when the rules fail on one.
const fs = require('fs'), path = require('path'), {execFileSync} = require('child_process');
const part = (list, k, K) => list.filter((x, i) => i % K === k - 1);
// The memories bought differently: echoes spent a few seconds sooner can buy others, and that alone can put a save behind (0.90.0)
const memories = (list, a, b) => list.filter(m => (a[m.id] || 0) !== (b[m.id] || 0)).map(m => `${m.name || m.id} ${a[m.id] || 0} to ${b[m.id] || 0}`).join(', ');
if (require.main !== module) return void (module.exports = {part, memories});   // for project.test.js
const root = path.join(__dirname, '..'), F = path.join(root, 'tests/fixtures'), [commit, h, which = '1/1'] = process.argv.slice(2), H = +h || 8, [k, K] = which.split('/').map(Number);
if (!commit) { console.error('Which commit? node tools/oldsaves.js <commit> [hours] [part/parts]'); process.exit(2); }
if (!(Number.isInteger(k) && Number.isInteger(K) && k >= 1 && k <= K)) { console.error(`No such part: ${which}`); process.exit(2); }
const load = read => new Function(['js/rules.js', 'js/story.js'].map(read).join('\n') + ';return {fromSave, toSave, advance, logSap, BUILD, MEMORY}')();
const A = load(f => execFileSync('git', ['show', `${commit}:${f}`], {cwd:root, maxBuffer:1e8}).toString()), B = load(f => fs.readFileSync(path.join(root, f), 'utf8'));
const run = (R, text) => { let S; try { S = R.fromSave(JSON.parse(text)); if (!S) return {bad:'does not load'}; const from = R.logSap(S, S.best || 1); R.advance(S, H * 36e5); return {t:R.toSave(S), from, sap:R.logSap(S, S.best || 1), S}; } catch (e) { return {bad:e.message}; } };
const plain = S => JSON.parse(JSON.stringify(S)), rows = []; let same = 0, bad = 0;
for (const f of part(fs.readdirSync(F).filter(x => x.endsWith('.json')).sort(), k, K)) {
  const text = fs.readFileSync(path.join(F, f), 'utf8'), a = run(A, text), b = run(B, text), name = f.replace('.json', '');
  if (b.bad) { if (a.bad) same++; else { bad++; rows.push(`${name}: BROKEN, ${b.bad}`); } continue; }
  if (a.bad) { rows.push(`${name}: loads now, and did not before`); continue; }
  const x = plain(a.S), y = plain(b.S), mem = memories(B.MEMORY, x.mem, y.mem), keys = [...new Set([...Object.keys(x), ...Object.keys(y)])].filter(k => JSON.stringify(x[k]) !== JSON.stringify(y[k]));
  if (!keys.length) { same++; continue; }
  rows.push(`${name}: best life 1e${a.sap.toFixed(1)} to 1e${b.sap.toFixed(1)}${b.sap < a.sap - .05 ? ' (BEHIND)' : ''}, section ${a.S.sec} to ${b.S.sec}, differs in ${keys.slice(0, 6).join(', ')}${keys.length > 6 ? ` and ${keys.length - 6} more` : ''}${mem ? `; memories: ${mem}` : ''}`);
}
console.log(`${A.BUILD} against ${B.BUILD}, ${H} hours each${K > 1 ? `, part ${k} of ${K}` : ''}: ${same} test saves the same, ${rows.length} different${bad ? `, ${bad} BROKEN` : ''}`); rows.forEach(r => console.log('- ' + r));
process.exit(bad ? 1 : 0);
