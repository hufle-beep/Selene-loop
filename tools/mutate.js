// Plants faults in js/rules.js, one at a time in a scratch copy, and runs the node tests on each: does a test notice?
// node tools/mutate.js [count]            faults spread over the whole file (default 32, about a minute)
// node tools/mutate.js --changed <commit> [count]   only on lines changed since that commit
// Prints the faults no test caught. Each one gets a new test, or a line in tests/README.md saying why it is harmless.
const fs = require('fs'), os = require('os'), path = require('path'), {spawn, execFileSync} = require('child_process');
const root = path.join(__dirname, '..'), file = 'js/rules.js', src = fs.readFileSync(path.join(root, file), 'utf8');
const args = process.argv.slice(2), c = args.indexOf('--changed'), base = c >= 0 ? args.splice(c, 2)[1] : null, want = +args[0] || 32;
const OPS = [[/ >= /g, ' > '], [/ > /g, ' >= '], [/ < /g, ' <= '], [/ \+ 1\b/g, ' + 2'], [/ - /g, ' + '], [/ \* /g, ' / '], [/ && /g, ' || '], [/Math\.floor/g, 'Math.ceil'], [/!S\./g, 'S.']];
let lines = null;
if (base) { lines = new Set(); for (const m of execFileSync('git', ['diff', '-U0', base, '--', file], {cwd:root}).toString().matchAll(/^@@ .* \+(\d+)(?:,(\d+))? @@/gm)) for (let i = 0; i < (m[2] == null ? 1 : +m[2]); i++) lines.add(+m[1] + i); }
const all = [];
for (const [a, b] of OPS) for (const m of src.matchAll(a)) {
  const s = src.lastIndexOf('\n', m.index) + 1, before = src.slice(s, m.index), line = src.slice(0, m.index).split('\n').length;
  if (before.includes('//') || /^\s*(\/\*|\*)/.test(before) || (lines && !lines.has(line))) continue;
  all.push({at:m.index, a:m[0], b, line});
}
all.sort((x, y) => x.at - y.at);
const n = Math.min(want, all.length), pick = Array.from({length:n}, (_, i) => all[Math.floor((i + .5) * all.length / n)]);
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'selene-mutate-'));
// The run of two days away is left out: it takes most of the time, and a run cut off by the timeout would count as a fault caught.
const run = (dir, files) => new Promise(done => { const p = spawn('node', ['--test', '--test-skip-pattern=two days away', ...files], {cwd:dir, stdio:'ignore', timeout:400000}); p.on('close', c => done(c !== 0)); });   // true when a test fails
const test = async dir => await run(dir, ['tests/rules.test.js', 'tests/saves.test.js']) || run(dir, ['tests/pacing.test.js']);   // the bot runs take longest, so only for faults the quick tests let pass
const copy = (name, text) => { const d = path.join(tmp, name); for (const f of ['js', 'tests', 'tools', 'android', 'index.html']) fs.cpSync(path.join(root, f), path.join(d, f), {recursive:true}); fs.writeFileSync(path.join(d, file), text); return d; };
(async () => {
  if (!n) return console.log('no place to plant a fault');
  if (await test(copy('clean', src))) { console.log('the tests fail without any fault: fix them first'); process.exitCode = 1; return; }   // on a red build every fault would count as caught
  const missed = []; let k = 0;
  await Promise.all(Array.from({length:Math.min(4, os.cpus().length)}, async () => { while (k < n) { const i = k++, m = pick[i], d = copy('m' + i, src.slice(0, m.at) + m.b + src.slice(m.at + m.a.length)); if (!await test(d)) missed.push(m); fs.rmSync(d, {recursive:true, force:true}); } }));
  console.log(`planted ${n} of ${all.length} possible, caught ${n - missed.length}`);
  missed.sort((x, y) => x.line - y.line).forEach(m => console.log(`missed: line ${m.line}, "${m.a.trim()}" to "${m.b.trim()}": ${src.split('\n')[m.line - 1].trim().slice(0, 140)}`));
})().finally(() => fs.rmSync(tmp, {recursive:true, force:true}));
