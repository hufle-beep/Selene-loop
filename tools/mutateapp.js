// Plants faults in the part of js/app.js that keeps saves, one at a time in a scratch copy, and runs the browser groups about saves on each: does a check notice? The rules have tools/mutate.js.
// node tools/mutateapp.js [count]            faults spread over that part (default 24, about 15 minutes)
// node tools/mutateapp.js --changed <commit> [count]   only on lines changed since that commit
// Prints the faults no check caught. Each one gets a new check, or a line in tests/README.md saying why it is harmless.
const fs = require('fs'), os = require('os'), path = require('path'), {spawn, execFileSync} = require('child_process');
const FROM = '/* ----- saves ----- */', TO = '/* ----- pop-ups ----- */', TESTS = ['saves', 'files', 'safety', 'tabs', 'survive', 'opened', 'upload', 'noted'];
const OPS = [[/ >= /g, ' > '], [/ > /g, ' >= '], [/ < /g, ' <= '], [/ && /g, ' || '], [/ \|\| /g, ' && '], [/!(?=[a-zA-Z(])/g, ''], [/return false/g, 'return true'], [/ === /g, ' !== '], [/ - 1\b/g, ' - 2'], [/ - /g, ' + ']];
// Every place where a fault can go. lines: only these, or all
const places = (src, lines) => {
  const from = src.indexOf(FROM), to = src.indexOf(TO), all = []; if (from < 0 || to < from) throw Error('js/app.js has lost the headings around the part that keeps saves');
  for (const [a, b] of OPS) for (const m of src.matchAll(a)) { const s = src.lastIndexOf('\n', m.index) + 1, line = src.slice(0, m.index).split('\n').length; if (m.index < from || m.index > to || src.slice(s, m.index).includes('//') || (lines && !lines.has(line)) || all.some(x => x.at === m.index)) continue; all.push({at:m.index, a:m[0], b, line}); }
  return all.sort((x, y) => x.at - y.at);
};
if (require.main !== module) return void (module.exports = {places, TESTS});   // for project.test.js
const root = path.join(__dirname, '..'), file = 'js/app.js', src = fs.readFileSync(path.join(root, file), 'utf8'), args = process.argv.slice(2), c = args.indexOf('--changed'), base = c >= 0 ? args.splice(c, 2)[1] : null, want = +args[0] || 24;
let lines = null; if (base) { lines = new Set(); for (const m of execFileSync('git', ['diff', '-U0', base, '--', file], {cwd:root}).toString().matchAll(/^@@ .* \+(\d+)(?:,(\d+))? @@/gm)) for (let i = 0; i < (m[2] == null ? 1 : +m[2]); i++) lines.add(+m[1] + i); }
const all = places(src, lines), n = Math.min(want, all.length), pick = Array.from({length:n}, (_, i) => all[Math.floor((i + .5) * all.length / n)]), tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'selene-mutateapp-'));
const copy = (name, text) => { const d = path.join(tmp, name); fs.mkdirSync(d); for (const f of ['js', 'tests']) fs.cpSync(path.join(root, f), path.join(d, f), {recursive:true}); for (const f of ['css', 'icons', 'sounds', 'index.html', 'sw.js', 'manifest.webmanifest', 'tools', 'android']) fs.symlinkSync(path.join(root, f), path.join(d, f)); fs.writeFileSync(path.join(d, file), text); return d; };
// What a group says: '' when it passes, or its first failed check. A failed check ends it at once. A halt without one ('halt') proves nothing yet
const group = (d, g) => new Promise(done => {
  let o = '', over = false; const p = spawn(process.execPath, [path.join(d, 'tests/browser.js')], {env:{...process.env, ONLY:g}, detached:true, stdio:['ignore', 'pipe', 'ignore']}), end = x => { if (over) return; over = true; clearTimeout(t); try { process.kill(-p.pid, 'SIGKILL'); } catch (e) {} done(x); }, t = setTimeout(() => end('halt'), 240000);
  p.stdout.on('data', x => { o += x; const m = /^(?:FAIL|ERR) .*\n/m.exec(o); if (m) end(m[0].trim()); }); p.on('close', code => end(code === 0 && /^browser: /m.test(o) ? '' : 'halt'));
});
const test = async d => { for (const g of TESTS) { let x = await group(d, g); if (x === 'halt') x = await group(d, g) && 'halts twice'; if (x) return `${g}: ${x}`; } return ''; };   // a chance halt would count as a fault caught
(async () => {
  if (!n) return console.log('no place to plant a fault');
  const clean = await test(copy('clean', src)); if (clean) { console.log(`the checks fail without any fault: fix them first (${clean})`); process.exitCode = 1; return; }
  const missed = []; let k = 0;
  await Promise.all(Array.from({length:Math.min(4, os.cpus().length)}, async () => { while (k < n) { const i = k++, m = pick[i], d = copy('m' + i, src.slice(0, m.at) + m.b + src.slice(m.at + m.a.length)), x = await test(d); if (!x) missed.push(m); console.error(`${i + 1} of ${n}, line ${m.line}: ${x ? 'caught, ' + x.slice(0, 110) : 'MISSED'}`); fs.rmSync(d, {recursive:true, force:true}); } }));
  console.log(`planted ${n} of ${all.length} possible, caught ${n - missed.length}`);
  missed.sort((x, y) => x.at - y.at).forEach(m => { const s = src.lastIndexOf('\n', m.at) + 1; console.log(`missed: line ${m.line}, column ${m.at - s + 1}, "${m.a.trim()}" to "${m.b.trim()}": ${src.slice(Math.max(s, m.at - 60), m.at + 60).split('\n')[0]}`); });
})().finally(() => fs.rmSync(tmp, {recursive:true, force:true}));
