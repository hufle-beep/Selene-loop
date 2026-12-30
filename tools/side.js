// Runs the quick tests one by one on several processes side by side: whoever is free takes the next one, so all end at about the same time (owner's pick, 2026-12-30).
// node tools/side.js [file ...]   all of tests/*.test.js, or only these (rules saves). tools/check.sh calls it, and tools/mutate.js uses run and Worker below.
// The test files stay as they are: node --test tests/rules.test.js still runs one alone.
const fs = require('fs'), os = require('os'), path = require('path'), {fork} = require('child_process');
const AT_ONCE = Math.min(4, os.cpus().length), HANG = 600000;   // a test that takes ten minutes is stuck

// ----- the process that runs tests: told the file and the number of a test, answers whether it passed -----
if (require.main === module && process.argv[2] === '--worker') {
  const Module = require('module'), root = process.argv[3], load = Module._load, read = fs.readFileSync, files = {};
  let made = null, sawRules = false, places = null, src = '', insp = null;
  // Only test(name, function) is known here. Anything else node:test can do would be passed over in silence, so it is refused
  const stub = new Proxy((...a) => { if (a.length !== 2 || typeof a[0] !== 'string' || typeof a[1] !== 'function' || a[1].length) throw Error('tools/side.js knows only test(name, () => ...)'); made.push({name:a[0], fn:a[1]}); }, {get(t, k){ throw Error(`tools/side.js does not know test.${String(k)}`); }});
  Module._load = function(r, ...a){ return r === 'node:test' ? stub : load.call(this, r, ...a); };
  fs.readFileSync = function(f, ...a){ if (/rules\.js$/.test(String(f))) sawRules = true; return read.call(this, f, ...a); };
  const ask = (m, p) => { let out; insp.post(m, p, (e, r) => { if (e) throw e; out = r; }); return out; };
  // Which places of js/rules.js have run since the last look: the innermost piece of code around a place counts. callCount has to be on, without it pieces go missing after the first look
  const at = {}, start = id => { if (!(id in at)) at[id] = ask('Debugger.getScriptSource', {scriptId:id}).scriptSource.indexOf(src); return at[id]; };
  const reached = () => { const hit = new Set(); for (const s of ask('Profiler.takePreciseCoverage').result) { if (start(s.scriptId) < 0) continue; const all = s.functions.flatMap(f => f.ranges); places.forEach((p, i) => { const q = p + at[s.scriptId]; let best = null; for (const r of all) if (r.startOffset <= q && q < r.endOffset && (!best || r.endOffset - r.startOffset < best.endOffset - best.startOffset || (r.endOffset - r.startOffset === best.endOffset - best.startOffset && r.count))) best = r; if (best && best.count) hit.add(i); }); } return [...hit]; };
  // Each file gets rules of its own, as it does in a process of its own, and finds the same ones again when a test asks for them later
  const cache = o => { for (const c of Object.keys(require.cache)) delete require.cache[c]; Object.assign(require.cache, o); };
  const get = (f, map) => { const k = f + (map ? ' mapped' : ''); if (files[k]) cache(files[k].cache); else { cache({}); made = []; require(path.join(root, 'tests', f + '.test.js')); files[k] = {tests:made, load:map ? reached() : null, cache:{...require.cache}}; } return files[k]; };
  process.on('message', async m => {
    if (m.places) { places = m.places; src = m.src; return; }
    if (m.list) { try { process.send({list:m.list.map(f => get(f).tests.map(t => t.name))}); } catch (e) { process.send({broke:String(e && e.stack || e)}); } return; }
    const from = Date.now(), out = {file:m.file, i:m.i, name:'the file itself'};
    try {
      if (m.map && !insp) { insp = new (require('inspector').Session)(); insp.connect(); ask('Debugger.enable'); ask('Profiler.enable'); ask('Profiler.startPreciseCoverage', {callCount:true, detailed:true}); }
      const F = get(m.file, m.map); out.name = F.tests[m.i].name; if (m.map) reached(); sawRules = false; await F.tests[m.i].fn();
      if (m.map) { out.places = [...new Set([...F.load, ...reached()])]; out.all = sawRules; }   // a test that reads the rules as text sees every place
    } catch (e) { out.error = String(e && e.stack || e); }
    out.ms = Date.now() - from; process.send(out);
  });
  return;
}

// One such process. ask(message, limit) answers with its message, or with {broke} when it ended or took too long
class Worker {
  constructor(root, loud){ this.p = fork(__filename, ['--worker', root], {cwd:root, stdio:['ignore', loud ? 'inherit' : 'ignore', loud ? 'inherit' : 'ignore', 'ipc']}); this.end = null; this.p.on('message', m => this.done(m)); this.p.on('exit', () => { this.gone = true; this.done({broke:'the process ended'}); }); this.p.on('error', e => this.done({broke:String(e)})); }
  done(m){ const f = this.end; this.end = null; if (f) f(m); }
  tell(m){ this.p.send(m); }
  ask(m, limit = HANG){ return new Promise(done => { if (this.gone) return done({broke:'the process ended'}); const t = setTimeout(() => { this.stop(); this.done({broke:`stuck: no end after ${Math.round(limit / 1000)} s`, stuck:true}); }, limit); this.end = x => { clearTimeout(t); done(x); }; this.p.send(m, e => { if (e) this.done({broke:String(e)}); }); }); }
  stop(){ this.p.kill('SIGKILL'); }
}

// All tests of these files. Red when one fails, gets stuck or takes its process with it, when a file can't be read, and when fewer tests came back than there are.
// skip(key, name): left out. loud: what the tests print is shown. first: stop at the first failure. limit(key): how long one may take. map: {files, places, src}: also tells which of the places each test of these files reaches
const run = async (root, files, {skip = () => false, first = false, limit = () => HANG, map = null, loud = false} = {}) => {
  const team = Array.from({length:AT_ONCE}, () => new Worker(root, loud)), failed = [], done = [];
  try {
    if (map) team.forEach(w => w.tell({places:map.places, src:map.src}));
    const lists = await Promise.all(team.map(w => w.ask({list:files}))), bad = lists.find(l => l.broke); if (bad) return {total:0, done, failed:[{file:files.join(), name:'reading the tests', error:bad.broke}]};
    if (new Set(lists.map(l => JSON.stringify(l.list))).size > 1) return {total:0, done, failed:[{file:files.join(), name:'reading the tests', error:'the files name other tests each time they are read'}]};
    const all = files.flatMap((file, f) => lists[0].list[f].map((name, i) => ({file, i, name}))).filter(t => !skip(t.file + ':' + t.i, t.name)), wait = all.slice();
    await Promise.all(team.map(async (w, k) => { while (wait.length && !(first && failed.length)) { const t = wait.shift(), r = await w.ask({file:t.file, i:t.i, map:!!map && map.files.includes(t.file)}, limit(t.file + ':' + t.i)); if (r.broke) { failed.push({...t, error:r.broke, stuck:r.stuck}); w.stop(); w = team[k] = new Worker(root, loud); if (map) w.tell({places:map.places, src:map.src}); } else if (r.error) failed.push(r); done.push(r.broke ? t : r); } }));
    if (!first && done.length !== all.length) failed.push({file:'', name:'the count', error:`${done.length} of ${all.length} tests came back`});
    return {total:all.length, done, failed};
  } finally { team.forEach(w => w.stop()); }
};
module.exports = {run, Worker, AT_ONCE};

if (require.main === module) (async () => {
  const root = path.join(__dirname, '..'), there = fs.readdirSync(path.join(root, 'tests')).filter(f => f.endsWith('.test.js')).map(f => f.slice(0, -8)), want = process.argv.slice(2);
  const files = (want.length ? want : there).sort((a, b) => (b === 'pacing') - (a === 'pacing'));   // the bot runs take longest, so they go first and none is left running alone at the end
  const r = await run(root, files, {loud:true}); r.failed.forEach(t => console.log(`not ok ${t.file}: ${t.name}\n  error: ${t.error}`));
  console.log(`# pass ${r.done.length - r.failed.filter(t => r.done.some(d => d.file === t.file && d.i === t.i)).length}\n# fail ${r.failed.length}`); process.exitCode = r.failed.length || !r.total ? 1 : 0;
})();
