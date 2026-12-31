// Saves from the last ten builds before this one (LAST; owner, 2026-12-31: older ones need no look any more): each build plays its own test saves on by its own rules and saves, and those saves are read by two sets of rules, those of a commit and those here.
// node tools/pastsaves.js <commit> [minutes]   (default 60 minutes each). Part of tools/check.sh and of the checks on GitHub whenever the rules changed; the commit is the last push.
// A difference is no fault: it is what the change does to old saves, and is looked at. It ends with an error when a save does not load, holds a broken number or makes the rules fail, or when a build could not be played.
// It needs the whole git history (git fetch --unshallow).
const fs = require('fs'), path = require('path'), os = require('os'), {execFileSync, spawn} = require('child_process');
const flat = (o, at = '', out = {}) => { for (const k of Object.keys(o)) { const v = o[k], p = at ? at + '.' + k : k; if (v && typeof v === 'object') flat(v, p, out); else out[p] = v; } return out; };
// The entries in which two saves differ, places in a list as #: {name: [before, after]} with the first example of each
const differs = (a, b) => { const x = flat(a), y = flat(b), out = {}; for (const k of new Set([...Object.keys(x), ...Object.keys(y)])) if (x[k] !== y[k]) out[k.replace(/\.\d+(?=\.|$)/g, '.#')] ??= [x[k], y[k]]; return out; };
// One line for each build: the first commit that carries its number, the oldest build first. log: [[commit, build], ...] from the oldest on
const firsts = log => log.filter(([, b], i) => b && log.findIndex(x => x[1] === b) === i);
// The last n of them, without the build that is being made
const LAST = 10, recent = (builds, now, n = LAST) => builds.filter(x => x[1] !== now).slice(-n);
if (require.main !== module) return void (module.exports = {differs, firsts, recent});   // for project.test.js
const root = path.join(__dirname, '..'), git = (...a) => execFileSync('git', a, {cwd:root, maxBuffer:1e8, stdio:['ignore', 'pipe', 'ignore']}).toString(), [commit, min, job] = process.argv.slice(2), M = +min || 60;
if (!commit) { console.error('Which commit? node tools/pastsaves.js <commit> [minutes]'); process.exit(2); }
const make = read => new Function(['js/rules.js', 'js/story.js'].map(read).join('\n') + ';return {fromSave, toSave, advance, newGame, BUILD, holes:typeof holes === "undefined" ? null : holes, tell:typeof tell === "undefined" ? () => [] : tell}')();
const at = c => make(f => { try { return git('show', `${c}:${f}`); } catch (e) { if (f === 'js/rules.js') throw e; return ''; } });   // the first builds had no story file
if (job) {   // a worker: the builds it is given, one line of JSON for each
  const A = at(commit), B = make(f => fs.readFileSync(path.join(root, f), 'utf8'));
  for (const [c, b] of JSON.parse(job)) {
    const r = {b, n:0, bad:[], dif:{}}; try {
      const O = at(c), list = [['new', () => O.newGame(0)]]; for (const f of git('ls-tree', '--name-only', c, 'tests/fixtures/').split('\n').filter(x => x.endsWith('.json'))) list.push([path.basename(f, '.json'), () => O.fromSave(JSON.parse(git('show', `${c}:${f}`)))]);
      for (const [name, get] of list) {
        const S = get(); if (!S) throw Error(`its own test save ${name} did not load`); O.tell(S); O.advance(S, M * 6e4); O.tell(S); const t = O.toSave(S); r.n++;
        const read = R => { try { const T = R.fromSave(JSON.parse(t)); if (!T) return 'does not load'; if (R.holes && R.holes(T).length) return 'broken numbers: ' + R.holes(T).slice(0, 3); return JSON.parse(R.toSave(T)); } catch (e) { return e.message; } }, x = read(A), y = read(B);
        if (typeof y === 'string') { r.bad.push(`${name}: ${y}${typeof x === 'string' ? ' (before too)' : ''}`); continue; } if (typeof x === 'string') continue;
        const d = differs(x, y); for (const k in d) { r.dif[k] ??= [0, name, ...d[k].map(v => v === undefined ? 'none' : v)]; r.dif[k][0]++; }
      }
    } catch (e) { r.bad.push(e.message.split('\n')[0]); }
    console.log(JSON.stringify(r));
  }
} else (async () => {
  if (git('rev-parse', '--is-shallow-repository').trim() === 'true') { console.error('Only part of the git history is here: git fetch --unshallow origin'); process.exit(2); }
  const log = git('log', '--first-parent', '--reverse', '--format=%h', '--', 'js/rules.js').trim().split('\n').map(c => { try { return [c, (/\bBUILD = '([\d.]+)'/.exec(git('show', `${c}:js/rules.js`)) || [])[1]]; } catch (e) { return [c]; } });
  const builds = recent(firsts(log), make(f => fs.readFileSync(path.join(root, f), 'utf8')).BUILD), K = Math.min(4, os.cpus().length, builds.length), out = []; let died = 0;
  await Promise.all(Array.from({length:K}, (_, k) => new Promise(done => { let o = ''; const p = spawn(process.execPath, [__filename, commit, String(M), JSON.stringify(builds.filter((x, i) => i % K === k))], {stdio:['ignore', 'pipe', 'inherit']}); p.stdout.on('data', x => { o += x; }); p.on('close', c => { if (c) died++; out.push(...o.trim().split('\n').filter(Boolean).map(l => JSON.parse(l))); done(); }); })));
  const place = r => builds.findIndex(x => x[1] === r.b), bad = out.sort((a, b) => place(a) - place(b)).flatMap(r => r.bad.map(x => `${r.b}, ${x}`)), missing = builds.length - out.length, D = {};
  for (const r of out) for (const k in r.dif) { const e = D[k] ??= {n:0, from:r.b, x:r.dif[k]}; e.n += r.dif[k][0]; e.to = r.b; }
  console.log(`${out.reduce((n, r) => n + r.n, 0)} saves from ${out.length} of ${builds.length} builds (${builds[0][1]} to ${builds.at(-1)[1]}), ${M} minutes each: ${bad.length} do not load or break, ${Object.keys(D).length} entries come out different from ${commit}`);
  bad.forEach(x => console.log('BROKEN: ' + x)); for (const k in D) { const e = D[k]; console.log(`- ${k}: ${e.n} times, builds ${e.from} to ${e.to}, first in ${e.x[1]}: ${e.x[2]} to ${e.x[3]}`); }
  if (missing || died) console.log(`FAILED: ${missing} builds were not played`); process.exit(bad.length || missing || died ? 1 : 0);
})();
