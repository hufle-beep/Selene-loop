// Plants faults in the part of js/app.js that keeps saves, one at a time: does a check notice? The rules have tools/mutate.js.
// First the quick cases of tests/savecases.js, in plain Node: every place in well under a minute (0.100.0; before, only the browser: 2.3 hours).
// node tools/mutateapp.js [count]            faults spread over that part (default: all of them)
// node tools/mutateapp.js --changed <commit> [count]   only on lines changed since that commit
// --browser: those the quick cases let pass go through the browser groups about saves too, in a scratch copy, about 5 minutes each, four at once
// Prints the faults no check caught. Each one gets a new case, or a line in tests/README.md saying why it is harmless.
const fs = require('fs'), os = require('os'), path = require('path'), {spawn, fork, execFileSync} = require('child_process');
const FROM = '/* ----- saves ----- */', TO = '/* ----- pop-ups ----- */', TESTS = ['saves', 'files', 'safety', 'tabs', 'survive', 'opened', 'upload', 'noted'];
const OPS = [[/ >= /g, ' > '], [/ > /g, ' >= '], [/ < /g, ' <= '], [/ && /g, ' || '], [/ \|\| /g, ' && '], [/!(?=[a-zA-Z(])/g, ''], [/return false/g, 'return true'], [/ === /g, ' !== '], [/ - 1\b/g, ' - 2'], [/ - /g, ' + ']];
// Every place where a fault can go. lines: only these, or all
const places = (src, lines) => {
  const from = src.indexOf(FROM), to = src.indexOf(TO), all = []; if (from < 0 || to < from) throw Error('js/app.js has lost the headings around the part that keeps saves');
  for (const [a, b] of OPS) for (const m of src.matchAll(a)) { const s = src.lastIndexOf('\n', m.index) + 1, line = src.slice(0, m.index).split('\n').length; if (m.index < from || m.index > to || src.slice(s, m.index).includes('//') || (lines && !lines.has(line)) || all.some(x => x.at === m.index)) continue; all.push({at:m.index, a:m[0], b, line}); }
  return all.sort((x, y) => x.at - y.at);
};
if (require.main !== module) return void (module.exports = {places, TESTS});   // for project.test.js
const root = path.join(__dirname, '..'), file = 'js/app.js', src = fs.readFileSync(path.join(root, file), 'utf8'), planted = m => m ? src.slice(0, m.at) + m.b + src.slice(m.at + m.a.length) : src;
// A helper process: tries the places it is sent, one after the other, and answers with the first case that notices ('' for none)
if (process.argv[2] === '--helper') {
  const {world} = require('./savecode.js'), CASES = require('../tests/savecases.js'); let lost = null; process.on('unhandledRejection', e => { lost = e; });
  return void process.on('message', async m => { const text = planted(m.place); let by = ''; for (const [name, f] of CASES) { lost = null; try { await f(o => world(text, o)); await new Promise(r => setImmediate(r)); if (lost) throw lost; } catch (e) { by = name; break; } } process.send(by); });
}
const args = process.argv.slice(2), b = args.indexOf('--browser'), browser = b >= 0 && !!args.splice(b, 1), c = args.indexOf('--changed'), base = c >= 0 ? args.splice(c, 2)[1] : null;
let lines = null; if (base) { lines = new Set(); for (const m of execFileSync('git', ['diff', '-U0', base, '--', file], {cwd:root}).toString().matchAll(/^@@ .* \+(\d+)(?:,(\d+))? @@/gm)) for (let i = 0; i < (m[2] == null ? 1 : +m[2]); i++) lines.add(+m[1] + i); }
const all = places(src, lines), n = Math.min(+args[0] || Infinity, all.length), pick = Array.from({length:n}, (_, i) => all[Math.floor((i + .5) * all.length / n)]), tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'selene-mutateapp-'));
const copy = (name, text) => { const d = path.join(tmp, name); fs.mkdirSync(d); for (const f of ['js', 'tests']) fs.cpSync(path.join(root, f), path.join(d, f), {recursive:true}); for (const f of ['css', 'icons', 'sounds', 'index.html', 'sw.js', 'manifest.webmanifest', 'tools', 'android']) fs.symlinkSync(path.join(root, f), path.join(d, f)); fs.writeFileSync(path.join(d, file), text); return d; };
// What a group says: '' when it passes, or its first failed check. A failed check ends it at once. A halt without one ('halt') proves nothing yet
const group = (d, g) => new Promise(done => {
  let o = '', over = false; const p = spawn(process.execPath, [path.join(d, 'tests/browser.js')], {env:{...process.env, ONLY:g}, detached:true, stdio:['ignore', 'pipe', 'ignore']}), end = x => { if (over) return; over = true; clearTimeout(t); try { process.kill(-p.pid, 'SIGKILL'); } catch (e) {} done(x); }, t = setTimeout(() => end('halt'), 240000);
  p.stdout.on('data', x => { o += x; const m = /^(?:FAIL|ERR) .*\n/m.exec(o); if (m) end(m[0].trim()); }); p.on('close', code => end(code === 0 && /^browser: /m.test(o) ? '' : 'halt'));
});
const test = async d => { for (const g of TESTS) { let x = await group(d, g); if (x === 'halt') x = await group(d, g) && 'halts twice'; if (x) return `${g}: ${x}`; } return ''; };   // a chance halt would count as a fault caught
const helper = () => fork(__filename, ['--helper'], {stdio:'ignore'}), HUNG = 20000;   // HUNG: a fault that makes the code go round for ever counts as noticed
const quick = (h, place) => new Promise(done => { const end = x => { clearTimeout(t); h.p.removeAllListeners(); done(x); }, again = x => { h.p.removeAllListeners(); h.p.on('error', () => {}); h.p.kill('SIGKILL'); end(x); h.p = helper(); }, t = setTimeout(() => again('it never ends'), HUNG); h.p.once('message', end); h.p.once('exit', () => again('it breaks off')); h.p.send({place}); });
const share = async (list, f) => { let k = 0; await Promise.all(Array.from({length:Math.min(4, os.cpus().length)}, async () => { const h = {p:null}; while (k < list.length) await f(list[k++], h); if (h.p) { h.p.removeAllListeners(); h.p.kill(); } })); };
(async () => {
  if (!n) return console.log('no place to plant a fault');
  const h = {p:helper()}, clean = await quick(h, null); h.p.kill(); if (clean) { console.log(`the cases fail without any fault: fix them first (${clean})`); process.exitCode = 1; return; }
  let missed = []; const by = {};
  await share(pick, async (m, h) => { h.p = h.p || helper(); const x = await quick(h, m); if (x) by[x] = (by[x] || 0) + 1; else missed.push(m); });
  console.log(`planted ${n} of ${all.length} possible, noticed ${n - missed.length} by ${Object.keys(by).length} quick cases`);
  if (browser && missed.length) {
    const x = await test(copy('clean', src)); if (x) { console.log(`the browser checks fail without any fault: fix them first (${x})`); process.exitCode = 1; return; }
    const left = []; await share(missed, async m => { const d = copy('m' + m.at, planted(m)), x = await test(d); if (!x) left.push(m); console.error(`line ${m.line}: ${x ? 'caught, ' + x.slice(0, 110) : 'MISSED'}`); fs.rmSync(d, {recursive:true, force:true}); }); console.log(`the browser checks caught ${missed.length - left.length} of the other ${missed.length}`); missed = left;
  }
  missed.sort((x, y) => x.at - y.at).forEach(m => { const s = src.lastIndexOf('\n', m.at) + 1; console.log(`missed: line ${m.line}, column ${m.at - s + 1}, "${m.a.trim()}" to "${m.b.trim()}": ${src.slice(Math.max(s, m.at - 60), m.at + 60).split('\n')[0]}`); });
})().finally(() => fs.rmSync(tmp, {recursive:true, force:true}));
