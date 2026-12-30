// Plants faults in js/rules.js, one at a time in a scratch copy, and runs the quick tests on each: does a test notice?
// node tools/mutate.js [count]            faults spread over the whole file (default 32, about five minutes)
// node tools/mutate.js --changed <commit> [count]   only on lines changed since that commit
// Prints the faults no test caught. Each one gets a new test, or a line in tests/README.md saying why it is harmless.
// Since 2026-12-30 (owner's pick) a fault meets the quickest test that reaches its place first, and the first failure ends it. The order only saves time: what gets past those tests meets every other one as well, so a mistake in it can hide nothing.
const fs = require('fs'), os = require('os'), path = require('path'), {execFileSync} = require('child_process'), {run, Worker, AT_ONCE} = require('./side.js');
const file = 'js/rules.js', FILES = ['pacing', 'rules', 'saves'], MAPPED = ['rules', 'saves'];   // the bot runs take longest and reach nearly everything: only for what the others let pass
const OPS = [[/ >= /g, ' > '], [/ > /g, ' >= '], [/ < /g, ' <= '], [/ \+ 1\b/g, ' + 2'], [/ - /g, ' + '], [/ \* /g, ' / '], [/ && /g, ' || '], [/Math\.floor/g, 'Math.ceil'], [/!S\./g, 'S.']];
const skip = (key, name) => /two days away/.test(name);   // left out: it takes long, and on a slow machine its time limit would count as a fault caught
const places = (src, lines) => {   // every place a fault can go: code alone, no comments
  const all = [];
  for (const [a, b] of OPS) for (const m of src.matchAll(a)) {
    const s = src.lastIndexOf('\n', m.index) + 1, before = src.slice(s, m.index), line = src.slice(0, m.index).split('\n').length;
    if (before.includes('//') || /^\s*(\/\*|\*)/.test(before) || (lines && !lines.has(line))) continue;
    all.push({at:m.index, a:m[0], b, line});
  }
  return all.sort((x, y) => x.at - y.at);
};
const spread = (all, want) => { const n = Math.min(want, all.length); return Array.from({length:n}, (_, i) => all[Math.floor((i + .5) * all.length / n)]); };
const copy = (root, tmp, name, text) => { const d = path.join(tmp, name); for (const f of ['js', 'tests', 'tools', 'android', 'index.html']) fs.cpSync(path.join(root, f), path.join(d, f), {recursive:true}); fs.writeFileSync(path.join(d, file), text); return d; };

// Which of these faults does a test notice? {red: failures without any fault} or {caught, stuck, missed}
const hunt = async (root, src, pick, {files = FILES, mapped = MAPPED, say = () => {}} = {}) => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'selene-mutate-')), key = t => t.file + ':' + t.i;
  try {
    const clean = await run(copy(root, tmp, 'clean', src), files, {skip, map:{files:mapped, places:pick.map(m => m.at), src}}); if (clean.failed.length || !clean.total) return {red:clean.failed};   // on a red build every fault would count as caught
    const took = Object.fromEntries(clean.done.map(t => [key(t), t.ms])), limit = k => 20000 + 10 * (took[k] || 0);   // a fault can make a loop endless: a test that takes that much longer than without it is stuck, and has noticed
    const near = pick.map((_, i) => clean.done.filter(t => t.places && (t.all || t.places.includes(i))).sort((a, b) => a.ms - b.ms));
    say(`green without a fault, ${clean.total} tests`);
    const past = [], stuck = []; let caught = 0, k = 0;
    await Promise.all(Array.from({length:AT_ONCE}, async () => { while (k < pick.length) {
      const i = k++, m = pick[i], d = copy(root, tmp, 'm' + i, src.slice(0, m.at) + m.b + src.slice(m.at + m.a.length)), w = new Worker(d); let bad = null;
      for (const t of near[i]) { const r = await w.ask({file:t.file, i:t.i}, limit(key(t))); if (r.broke || r.error) { bad = r; break; } }
      w.stop(); if (bad) { caught++; if (bad.stuck) stuck.push(m); fs.rmSync(d, {recursive:true, force:true}); } else past.push({m, d, met:new Set(near[i].map(key))});
    } }));
    say(`${caught} caught by a test that reaches them, ${past.length} go through all the others`);
    const missed = [];
    for (const {m, d, met} of past) { const r = await run(d, files, {skip:(k, name) => skip(k, name) || met.has(k), first:true, limit}); if (r.failed.length) { caught++; if (r.failed[0].stuck) stuck.push(m); } else missed.push(m); fs.rmSync(d, {recursive:true, force:true}); }
    const byLine = l => l.sort((x, y) => x.at - y.at); return {caught, stuck:byLine(stuck), missed:byLine(missed)};
  } finally { fs.rmSync(tmp, {recursive:true, force:true}); }
};
module.exports = {places, spread, hunt};

if (require.main === module) (async () => {
  const root = path.join(__dirname, '..'), src = fs.readFileSync(path.join(root, file), 'utf8'), args = process.argv.slice(2), c = args.indexOf('--changed'), base = c >= 0 ? args.splice(c, 2)[1] : null, from = Date.now();
  let lines = null;
  if (base) { lines = new Set(); for (const m of execFileSync('git', ['diff', '-U0', base, '--', file], {cwd:root}).toString().matchAll(/^@@ .* \+(\d+)(?:,(\d+))? @@/gm)) for (let i = 0; i < (m[2] == null ? 1 : +m[2]); i++) lines.add(+m[1] + i); }
  const all = places(src, lines), pick = spread(all, +args[0] || 32), show = m => `line ${m.line}, "${m.a.trim()}" to "${m.b.trim()}": ${src.split('\n')[m.line - 1].trim().slice(0, 140)}`;
  if (!pick.length) return console.log('no place to plant a fault');
  const r = await hunt(root, src, pick, {say:t => console.log(`${Math.round((Date.now() - from) / 1000)} s: ${t}`)});
  if (r.red) { console.log('the tests fail without any fault: fix them first'); r.red.forEach(t => console.log(`${t.file}: ${t.name}: ${t.error.split('\n')[0]}`)); process.exitCode = 1; return; }
  console.log(`planted ${pick.length} of ${all.length} possible, caught ${r.caught}, ${Math.round((Date.now() - from) / 1000)} s`);
  r.stuck.forEach(m => console.log(`caught because a test got stuck: ${show(m)}`)); r.missed.forEach(m => console.log(`missed: ${show(m)}`));
})();
