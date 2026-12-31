// The project's own files: what ships, versions, ids, the app's key, and docs kept in step.
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path'), {execSync} = require('child_process');
const {R} = require('../tools/bot.js'), root = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(root, f), 'utf8');
const walk = d => fs.readdirSync(path.join(root, d), {withFileTypes:true}).flatMap(e => e.isDirectory() ? walk(d + '/' + e.name) : [d + '/' + e.name]);
const build = read('js/rules.js').match(/BUILD = '([^']+)'/)[1];
test('the offline list names every shipped file, and nothing else', () => {
  const list = [...read('sw.js').matchAll(/^  '.*$/gm)].flatMap(m => [...m[0].matchAll(/'([^']+)'/g)].map(x => x[1])).sort();
  assert.deepEqual(list, ['index.html', 'manifest.webmanifest', ...['css', 'js', 'icons', 'sounds'].flatMap(walk).filter(f => !/OFL|sounds\/(leaves|current|dark|watch|morning|build|wild)\.mp3/.test(f))].sort());
  for (const [, f] of read('index.html').matchAll(/(?:src|href)="([^"]+)"/g)) assert.ok(list.includes(f), f);
});
test('the version is the same everywhere', () => {
  assert.ok(read('sw.js').includes(`VERSION = 'selene-loop-${build}'`), 'sw.js');
  for (const f of ['changelog', 'handover', 'roadmap', 'restore-points']) assert.ok(read(`project/${f}.md`).includes(build), f);
});
test('ids and storage keys never change: new ones may be added, none may go', () => {
  for (const l of read('tests/fixtures/ids.txt').trim().split('\n')) { const [k, ...ids] = l.split(' '), now = R[k].concat(k === 'HUSKS' ? R.OLD_HUSKS : []).map(x => x.id); for (const i of ids) assert.ok(now.includes(i), k + ' ' + i); }
  const app = read('js/app.js'); for (const k of ['seleneloop.slot.', 'seleneloop.bak.', 'seleneloop.damaged.', 'seleneloop.cur', 'seleneloop.set', 'seleneloop.copy.', 'seleneloop.before.', 'seleneloop.damaged2.', 'seleneloop.tales.', 'seleneloop.seen.', 'seleneloop.faq', 'seleneloop.tune', 'seleneloop.off.', 'seleneloop.pin.']) assert.ok(app.includes(`'${k}'`), k);
});
test('the app keeps its id and its key, or installed copies could never update', () => {
  assert.match(read('android/app/build.gradle'), /applicationId 'io\.github\.hufle\.seleneloop'/);
  assert.equal(require('crypto').createHash('sha256').update(fs.readFileSync(path.join(root, 'android/seleneloop.keystore'))).digest('hex'), 'bcfc501059f5459359c498ad2138123d2ef1a257fd72ddebdc74a17665bc07d0');
});
test('no tokens or private keys in the repository (the app key is the one exception)', () => {
  const files = execSync('git ls-files -co --exclude-standard', {cwd:root}).toString().trim().split('\n').filter(f => fs.existsSync(path.join(root, f)));
  for (const f of files) { assert.ok(!/\.(pem|p12|jks|env)$|secrets?\.json$/.test(f) && (!/\.keystore$/.test(f) || f === 'android/seleneloop.keystore'), f); if (!/\.(png|webp|woff2|mp3|keystore)$/.test(f)) assert.ok(!/gh[pousr]_[A-Za-z0-9]{30}|github_pat_[A-Za-z0-9_]{30}|sk-[A-Za-z0-9-]{30}|BEGIN [A-Z ]*PRIVATE KEY/.test(read(f)), f); }
});
test('the docs every push changes stay small', () => { for (const [f, max] of [['handover', 35000], ['roadmap', 20000], ['changelog', 20000], ['restore-points', 20000]]) assert.ok(read(`project/${f}.md`).length < max, f); });
test('every find from other games has exactly one place on the roadmap', () => {   // 2026-12-27: loose items had been lost sight of
  const span = (k, a, b) => Array.from({length:b - a + 1}, (_, i) => k + (a + i)), rows = read('project/roadmap.md').split('## The 169 finds')[1].split('\n## ')[0].split('\n').filter(l => /^\| (Built|Step \d+|Ideas|Closed)/.test(l));   // a row without a step no longer counts, so its finds would be missing (2026-12-28)
  const got = rows.flatMap(l => l.split('|')[2].trim().split(', ')).flatMap(x => { const m = /^([QNWVU])(\d+)(?:-\1(\d+))?$/.exec(x); assert.ok(m, x); return span(m[1], +m[2], +(m[3] || m[2])); });
  const all = [...span('Q', 2, 12), ...span('Q', 14, 41), ...span('N', 4, 72), ...span('W', 1, 41), ...span('V', 1, 12), ...span('U', 1, 8)];   // Q1, Q13 and N1 to N3 went in with 0.35.0, before the list
  assert.equal(all.length, 169); assert.deepEqual(got.sort(), all.sort());
  // 2026-12-29: a find is also named in the text of its step, or among the ideas with what it waits for
  const md = read('project/roadmap.md').split('## The 169 finds')[0], named = t => [...t.matchAll(/\b([QNWVU])(\d+)(?:-\1(\d+))?\b/g)].flatMap(m => span(m[1], +m[2], +(m[3] || m[2])));
  for (const l of rows) { const [, k, list] = l.split('|').map(x => x.trim()), n = /^Step (\d+)$/.exec(k); if (!n && k !== 'Ideas') continue; const t = named(md.split(n ? `\n### ${n[1]}. ` : '\n## Ideas')[1].split(/\n##/)[0]); for (const x of named(list)) assert.ok(t.includes(x), `${k}: ${x}`); }
});
test('no e-mail addresses in the repository', () => {
  for (const f of execSync('git ls-files -co --exclude-standard', {cwd:root}).toString().trim().split('\n').filter(f => fs.existsSync(path.join(root, f)) && !/\.(png|webp|woff2|mp3|keystore)$|OFL-/.test(f))) for (const [m] of read(f).matchAll(/[\w.+-]+@[\w-]+\.(?:com|org|net|hu|io|dev|me)\b/g)) assert.equal(m, 'noreply' + '@anthropic.com', f);
});
test('the game talks to GitHub only; a new outside address needs a pick', () => {
  const ok = ['api.github.com', 'github.com', 'appassets.androidplatform.net', 'schemas.android.com', 'www.w3.org'];
  for (const f of ['index.html', 'sw.js', 'manifest.webmanifest', ...['js', 'css', 'icons', 'sounds', 'android/app/src'].flatMap(walk)].filter(f => !/\.(png|webp|woff2|mp3)$|OFL-/.test(f))) for (const [, h] of read(f).matchAll(/(?:https?|wss?):\/\/([\w.-]+)/g)) assert.ok(ok.includes(h), `${f}: ${h}`);
  assert.deepEqual([...read('android/app/src/main/AndroidManifest.xml').matchAll(/uses-permission android:name="android\.permission\.(\w+)"/g)].map(m => m[1]).sort(), ['INTERNET', 'REQUEST_INSTALL_PACKAGES']);
});
test('the page for a game that cannot start gets the same app file as the game', () => { const repo = /REPO = '([^']+)'/.exec(read('js/app.js'))[1], apk = /APK = `([^`]+)`/.exec(read('js/app.js'))[1].replace('${REPO}', repo); assert.equal(/APK = '([^']+)'/.exec(read('js/fault.js'))[1], apk); });
test('the history rule for GitHub covers main and the fallback branches', () => { const r = JSON.parse(read('.github/rulesets/protect-history.json')); assert.equal(r.enforcement, 'active'); assert.deepEqual(r.rules.map(x => x.type).sort(), ['deletion', 'non_fast_forward']); assert.deepEqual(r.conditions.ref_name.include, ['~DEFAULT_BRANCH', 'refs/heads/fallback/**/*']); assert.equal(r.bypass_actors.length, 0); });
test('the tests run for every pull request, under the name the rule for GitHub waits for', () => {   // 0.76.0
  const r = JSON.parse(read('.github/rulesets/tests-before-merge.json')), y = read('.github/workflows/tests.yml'), [on] = /^on:\n(?:  .*\n)+/m.exec(y); assert.equal(r.enforcement, 'active'); assert.deepEqual(r.conditions.ref_name.include, ['~DEFAULT_BRANCH']); assert.deepEqual(r.rules.map(x => x.type), ['required_status_checks']); assert.equal(r.bypass_actors.length, 0);
  const [{context}, ...more] = r.rules[0].parameters.required_status_checks; assert.equal(more.length, 0); assert.ok(y.includes(`\n  ${context}:\n    runs-on`), context); assert.ok(/ {2}pull_request:\n {4}branches: \[main\]\n/.test(on) && !/paths/.test(on), on); assert.match(y, /run: bash tools\/check\.sh quick\n/); assert.match(y, /node tools\/pastsaves\.js "\$BASE" \|/); assert.match(read('tools/check.sh'), /node tools\/pastsaves\.js "\$base" >/);
  // 0.84.0: side by side. The job the rule waits for comes last, runs always (a skipped one would count as passed), waits for every other job and asks each for its result
  const jobs = y.split('\njobs:\n')[1].split(/^(?=  \w+:$)/m).map(j => [/^  (\w+):/.exec(j)[1], j]), last = jobs.find(j => j[0] === context)[1], others = jobs.filter(j => j[0] !== context); assert.deepEqual(others.map(j => j[0]), ['quick', 'saves', 'app', 'browser']);
  assert.ok(last.includes('needs: [quick, saves, app, browser]\n    if: always()\n'), last); assert.ok(last.includes('QUICK: ${{ needs.quick.result }}') && last.includes('SAVES: ${{ needs.saves.result }}') && last.includes('APP: ${{ needs.app.result }}') && last.includes('BROWSER: ${{ needs.browser.result }}')); assert.ok(!/^    if:/m.test(others.map(j => j[1]).join('')) && !/continue-on-error/.test(y));
});
test('the last job on GitHub is green only when every other one is', () => {   // 0.84.0: its own lines, run with every result GitHub can give
  const run = read('.github/workflows/tests.yml').split('\n  tests:\n')[1].split('run: |\n')[1].replace(/^ {10}/gm, ''), go = (QUICK, SAVES, APP, BROWSER) => require('child_process').spawnSync('bash', ['-e', '-c', run], {env:{...process.env, QUICK, SAVES, APP, BROWSER}}).status;
  const ok = 'success'; assert.equal(go(ok, ok, ok, ok), 0); for (const x of ['failure', 'cancelled', 'skipped', '']) for (let i = 0; i < 4; i++) assert.notEqual(go(...[ok, ok, ok, ok].with(i, x)), 0, i + x);
});
test('the old saves in four parts are all of them, each once', () => {   // 0.84.0
  const {part} = require('../tools/oldsaves.js'), all = fs.readdirSync(path.join(root, 'tests/fixtures')).filter(f => f.endsWith('.json')).sort(), got = [1, 2, 3, 4].map(k => part(all, k, 4)); assert.deepEqual(got.flat().sort(), all); assert.ok(got.every(x => x.length >= 11)); assert.deepEqual(part(all, 1, 1), all);
});
test('the comparison of old saves names the memories bought differently, and none that are the same', () => {   // after 0.90.0
  const {memories} = require('../tools/oldsaves.js'), a = R.fromSave(JSON.parse(read('tests/fixtures/v2-full-bark.json'))).mem;
  assert.equal(memories(R.MEMORY, a, {...a}), ''); assert.equal(memories(R.MEMORY, {...a, mdead:3, mgrow:2}, {...a, mdead:4, mgrow:1}), 'Clean cuts 3 to 4, Close planting 2 to 1'); const {mdead, ...old} = a; assert.equal(memories(R.MEMORY, old, {...a, mdead:2}), 'Clean cuts 0 to 2');
});
test('the full check runs every group of browser checks', () => {   // 0.84.0: each runs by its name in GROUPS, so one that is missing there would never run
  const s = read('tests/browser.js'), list = new Function(/const GROUPS = \[[\s\S]*?\];/.exec(s)[0] + 'return GROUPS')(), tools = ['page', 'beat', 'clear', 'shot', 'layout', 'BOWLS', 'flawed', 'cardOf', 'go', 'speed'];   // tools: what the groups share, no group itself
  const made = [...s.matchAll(/^  (?:const|let) (\w+) = async\b|^  (?:async )?function (\w+)/gm)].map(m => m[1] || m[2]).filter(x => !tools.includes(x)); assert.ok(made.length > 50, made.length);
  assert.deepEqual([...new Set(list.map(g => g.split('(')[0]))].sort(), made.sort()); assert.equal(new Set(list).size, list.length); assert.equal(list.filter(g => g.startsWith('sizes(')).length, 2, 'the narrow phone and the wide screen'); assert.deepEqual(list.filter(g => g.startsWith('turning')).sort(), ['turning(1)', 'turning(2)'], 'both halves');
});

test('GitHub runs every group of browser checks, each on one of its machines', () => {   // 0.100.0
  const s = read('tests/browser.js'), y = read('.github/workflows/tests.yml').split('\n  browser:\n')[1].split(/\n  \w+:\n/)[0], list = new Function(/const GROUPS = \[[\s\S]*?\];/.exec(s)[0] + 'return GROUPS')(), partOf = new Function(/^const partOf = .*;$/m.exec(s)[0] + 'return partOf')();
  const parts = JSON.parse(/part: (\[.*\])/.exec(y)[1]), n = +/PART: \$\{\{ matrix\.part \}\}\/(\d+)/.exec(y)[1]; assert.deepEqual(parts, Array.from({length:n}, (_, i) => i + 1)); assert.match(y, /run: node tests\/browser\.js\n/);
  const got = parts.map(k => partOf(list, `${k}/${n}`)); assert.deepEqual(got.flat().sort(), list.slice().sort()); assert.ok(got.every(l => l.length >= Math.floor(list.length / n) - 1)); assert.deepEqual(partOf(list), list); assert.throws(() => partOf(list, '4/3'));
});

test('What is new names this build first, then the four before it, in short lines', () => {   // 0.66.0
  const gate = () => () => true, N = new Function('OPEN', 'TOLD', 'return ' + /const NEWS = (\[[\s\S]*?\n\]);/.exec(read('js/app.js'))[1])(gate, gate), log = read('project/changelog.md') + read('project/changelog-2.md');
  assert.equal(N[0].v, build, 'a push that raises BUILD puts its lines at the top of NEWS in app.js'); assert.equal(N.length, 5);
  const all = [...log.matchAll(/^## (\d+\.\d+\.\d+) /gm)].map(m => m[1]); assert.deepEqual(N.map(b => b.v), all.slice(0, 5), 'no build left out');
  for (const b of N) { assert.ok(b.x.length >= 1 && b.x.length <= 3, b.v); for (const [t, sec, on] of b.x) { assert.ok(on === undefined || typeof on === 'function', t); assert.ok(t.length <= 90 && /\.$/.test(t) && !/[\u2014]/.test(t), t); assert.ok(sec === undefined || sec > 0 && sec <= 11, t); if (/The remainder|All hands/.test(t)) assert.equal(sec, 11, t + ' waits for orbit'); R.SECTIONS.forEach((x, i) => { if (i && t.includes(x.name.replace(/^The /, ''))) assert.ok(sec >= i, `${t} names ${x.name} too early`); }); } }
});

// 0.56.0: her four tips grow into the ring (owner, 2026-12-26)
test('fully grown, her four loose tips end in one spot of a ring that is whole', () => {
  const M = new Function(read('js/ship-mesh.js') + ';return SHIP_MESH')(), b = Buffer.from(M.d, 'base64'), g = Buffer.from(M.grown, 'base64'), n = M.v, u = 1.8 / 2047; let o = 0;
  const run = m => { let a = 0; return Array.from({length:m}, () => { a += b.readInt16LE(o); o += 2; return a; }); };
  const P = [run(n), run(n), run(n)], F = [run(M.f), run(M.f), run(M.f)], rest = i => P.map(p => p[i] * u), full = i => P.map((p, k) => (p[i] + g.readInt16LE((k * n + i) * 2)) * u), far = (a, c) => Math.hypot(...a.map((x, k) => x - c[k]));
  const all = Array.from({length:n}, (_, i) => i), near = t => all.reduce((a, i) => far(rest(i), t) < far(rest(a), t) ? i : a, 0), spot = [-1.68, .12, 0];
  for (const t of [[-1.45, -.46, .34], [-1.45, -.46, -.34], [-1.3, .5, .56], [-1.3, .5, -.56]]) assert.ok(far(full(near(t)), spot) < .08, 'the tip at ' + t + ' ends at ' + full(near(t)).map(x => x.toFixed(2)));   // 0.55.0: .19 to .25 away
  let seam = 0, worst = 0; for (let i = 0; i < M.f; i++) { const f = F.map(x => x[i]); if (!f.every(j => { const r = rest(j); return r[0] < -1.5 && r[1] > -.05 && r[1] < .27 && Math.abs(r[2]) < .2; })) continue; seam++; for (const [a, c] of [[0, 1], [1, 2], [2, 0]]) worst = Math.max(worst, far(full(f[a]), full(f[c])) - far(rest(f[a]), rest(f[c]))); }
  assert.ok(seam > 50 && worst < .05, `${seam} faces where the arms meet, none torn: ${worst.toFixed(3)}`);   // 0.55.0: torn by the arms crossing
});
test('the wood where her arms meet is taken from further back only once no wound there is open', () => {
  const M = new Function(read('js/ship-mesh.js') + ';return SHIP_MESH')(), from = +/s\.w - (\d+)\) \/ 3/.exec(read('js/ship.js'))[1];
  M.w.forEach(([x, , z], i) => { if (x < -1.4 && Math.abs(z) < .32) assert.ok(i < from, 'wound ' + i); });
});

// 0.58.0
test('the app gets every folder the offline list names, or it would miss files', () => {
  const y = read('.github/workflows/android.yml'), dirs = [...new Set([...read('sw.js').matchAll(/'(\w+)\/[^']+'/g)].map(m => m[1]))].sort(); assert.ok(dirs.includes('sounds'));
  assert.deepEqual(/cp -r ([\w ]+) "\$A\/"/.exec(y)[1].split(' ').sort(), dirs); assert.deepEqual(/\(\?:([\w|]+)\)/.exec(y)[1].split('|').sort(), dirs); for (const d of dirs) assert.ok(y.includes(`- '${d}/**'`), d);
});
test('the seven sounds and the seven tunes are the ones the game names, and small', () => { const f = [...read('js/app.js').matchAll(/'(sounds\/[^']+)'/g)].map(m => m[1]).sort(), size = x => fs.statSync(path.join(root, x)).size; assert.deepEqual(f, walk('sounds').sort()); const m = f.filter(x => size(x) > 1e6), s = f.filter(x => !m.includes(x)); assert.deepEqual(m, ['build', 'current', 'dark', 'leaves', 'morning', 'watch', 'wild'].map(x => `sounds/${x}.mp3`)); assert.ok(m.every(x => size(x) < 1700000 && !read('sw.js').includes(`'${x}'`)), 'the music is there, and not in the offline list'); assert.ok(m.every(x => !/ID3|ComfyUI|prompt/.test(fs.readFileSync(path.join(root, x)).subarray(0, 4000).toString('latin1').slice(3))), 'and says nothing of how it was made'); assert.ok(s.length === 7 && s.reduce((a, x) => a + size(x), 0) < 110000); });

// 0.80.0
test('an uploaded save can be read again, and no job on GitHub runs for the branch it goes to', () => {
  const f = path.join(fs.mkdtempSync(path.join(require('os').tmpdir(), 'sl-')), 'x.txt'), raw = read('tests/fixtures/v9-halls.json').trim(), get = t => { fs.writeFileSync(f, t); return execSync(`node tools/unpack.js "${f}"`, {cwd:root}).toString().trim(); };
  assert.equal(get('SEL1:' + require('zlib').gzipSync(raw).toString('base64') + '\n'), raw); assert.equal(get(raw), raw); assert.throws(() => execSync(`node tools/unpack.js "${f}"`, {cwd:root, stdio:'pipe', input:''}) && get('hello'));
  assert.ok(read('js/app.js').includes("const PACKED = 'SEL1:'") && read('js/app.js').includes('/new/saves?filename='));
  for (const y of fs.readdirSync(path.join(root, '.github/workflows'))) { const on = /^on:\n([\s\S]*?)\n(?=\w)/m.exec(read('.github/workflows/' + y))[1]; assert.ok(/branches: \[main\]/.test(on) && !/saves/.test(on) || on.trim() === 'workflow_dispatch:', y); }
});
test('a length that goes by the window is divided by the display size, or zoom would shrink it twice', () => {
  for (const f of ['css/style.css', 'css/art.css']) for (const [m] of read(f).matchAll(/(?:[\d.]+d?v[wh]\b|env\([^)]*\))(?!\/var\(--z,1\)).{0,20}/g)) assert.fail(`${f}: ${m}`);
  assert.equal([...read('js/app.js').matchAll(/scrollY/g)].length, 1, 'only scrolledBy reads scrollY');
});
test('no name of the rules is taken again on the screen: it would hide the one the screen means', () => {   // 0.80.0: a second PACK named the boarders of a ground "6 of SEL1:"
  const flat = x => { let d = 0, q = '', o = ''; for (let i = 0; i < x.length; i++) { const c = x[i]; if (q) { if (c === '\\') i++; else if (c === q) q = ''; } else if (/['"`]/.test(c)) q = c; else if (/[([{]/.test(c)) d++; else if (/[)\]}]/.test(c)) d--; else if (c === ';' && !d) break; else if (!d) o += c; } return o; };   // what stands outside brackets, up to the end of the statement
  const names = f => [...read(f).matchAll(/^(?:async )?(const|let|var|function)\*? ([^\n]*)/gm)].flatMap(([, k, x]) => k === 'function' ? [/^\w+/.exec(x)[0]] : [...flat(x).matchAll(/(?:^|, )(\w+)(?= =|,|$)/g)].map(m => m[1])), mine = new Set(names('js/app.js'));
  assert.ok(mine.size > 200 && mine.has('PACKED'), mine.size); assert.deepEqual(['js/rules.js', 'js/story.js', 'js/ship-mesh.js'].flatMap(names).filter(n => mine.has(n)), []);
});

// 0.87.0
test('the app opens saves from the phone\u2019s files, in one window, and nothing else', () => {
  const m = read('android/app/src/main/AndroidManifest.xml').replace(/<!--[\s\S]*?-->/g, ''), act = /<activity[\s\S]*?<\/activity>/.exec(m)[0], f = [...act.matchAll(/<intent-filter>[\s\S]*?<\/intent-filter>/g)].map(x => [...x[0].matchAll(/android:(?:name|scheme|mimeType)="(?:android\.intent\.)?([^"]+)"/g)].map(y => y[1]));
  assert.match(act, /android:launchMode="singleTask"/, 'two windows could play one slot');
  assert.deepEqual(f, [['action.MAIN', 'category.LAUNCHER'], ['action.VIEW', 'category.DEFAULT', 'content', 'application/json', 'application/octet-stream'], ['action.SEND', 'category.DEFAULT', 'application/json', 'application/octet-stream']]);   // text/plain would offer the game for every text file
});
test('the app and the page name each other\u2019s calls alike', () => {
  const j = read('android/app/src/main/java/io/github/hufle/seleneloop/MainActivity.java'), a = read('js/app.js') + read('js/fault.js');
  for (const n of new Set([...j.matchAll(/window\.(on\w+)/g)].map(x => x[1]))) assert.ok(a.includes(`window.${n} = `), n + ' is asked for by the app');
  for (const n of new Set([...a.matchAll(/(?:APP|AndroidBridge)\.(\w+)\(/g)].map(x => x[1]))) assert.match(j, new RegExp(`@JavascriptInterface\\s+public \\w+ ${n}\\(`), n + ' is asked for by the page');
  assert.equal(+/OPEN_MAX = (\d+)/.exec(j)[1], +/FILE_MAX = ([\de]+)/.exec(a)[1]); assert.match(read('android/app/build.gradle'), /targetSdk 3[45]\n/, 'from 36 on Android no longer calls onBackPressed');
});

// 0.91.0
test('a browser group gets a second try only when it halted with no check failed', () => {
  const s = read('tests/browser.js'), halt = new Function(/^const halt = .*;$/m.exec(s)[0] + 'return halt')(), end = 'browser: 12 checks, ';
  assert.ok(halt('') && halt('BROKE page.click: Timeout\n    at x')); for (const o of [end + '0 failed\n', 'FAIL a\n' + end + '1 failed\n', 'FAIL a\nBROKE page.click: Timeout\n', 'ERR x is not defined\n']) assert.ok(!halt(o), o);
  assert.match(s, /catch\(async e => \{ console\.log\('BROKE'/); assert.match(read('tools/check.sh'), /\^\(FAIL\|SEEN\|HALT\|AGAIN\|/, 'the report names each');
});
test('on GitHub alone a failed browser group runs once more, and red twice is red', () => {   // 0.100.0: the runner itself, with made-up groups in place of the browser
  const os = require('os'), dir = fs.mkdtempSync(path.join(os.tmpdir(), 'twice-')), f = path.join(dir, 'b.js'), head = read('tests/browser.js').split('\nlet pw;')[0];
  fs.writeFileSync(f, head.replace(/const GROUPS = \[[^\]]*\];/, "const GROUPS = process.env.G.split(',');") + `
    const g = process.env.ONLY, seen = __dirname + '/' + process.env.RUN + g, second = fs.existsSync(seen); fs.writeFileSync(seen, ''); const bad = g === 'red' || g === 'once' && !second;
    if (g === 'halts' && !second) process.exit(1); if (bad) console.log('FAIL a check'); console.log('browser: 5 checks, ' + (bad ? 1 : 0) + ' failed'); process.exitCode = bad ? 1 : 0;`);
  let run = 0; const go = (G, TWICE) => { const {PART, ONLY, ...env} = process.env, r = require('child_process').spawnSync(process.execPath, [f], {env:{...env, G, TWICE, RUN:'r' + run++}, encoding:'utf8'}); return [r.status, r.stdout]; };
  try {
    assert.equal(go('good', '')[0], 0); assert.equal(go('good,once', '')[0], 1, 'here one failure counts'); assert.equal(go('good,halts', '')[0], 0);
    const [code, said] = go('good,once,halts', '1'); assert.equal(code, 0, said); assert.match(said, /^RED ONCE in once: 1 failed.*\nFAIL a check$/m); assert.match(said, /^::warning::AGAIN once/m); assert.match(said, /15 checks in 3 of 3 groups, 0 failed, 2 run twice/);
    const [c2, s2] = go('good,red', '1'); assert.equal(c2, 1); assert.match(s2, /^FAIL in red, the second time too$/m);
  } finally { fs.rmSync(dir, {recursive:true}); }
  assert.match(read('.github/workflows/tests.yml'), /\n {10}TWICE: 1\n/); assert.doesNotMatch(read('tools/check.sh'), /TWICE/);
});
test('the saves of the last ten builds: each build once, without the one being made, and what differs is named', () => {
  const {differs, firsts, recent} = require('../tools/pastsaves.js'); assert.deepEqual(firsts([['a', undefined], ['b', '0.2.0'], ['c', '0.3.0'], ['d', '0.3.0'], ['e', '0.2.0']]), [['b', '0.2.0'], ['c', '0.3.0']]);
  const all = Array.from({length:14}, (_, i) => ['c' + i, '0.' + i]); assert.deepEqual(recent(all, '0.13').map(x => x[1]), ['0.3', '0.4', '0.5', '0.6', '0.7', '0.8', '0.9', '0.10', '0.11', '0.12']); assert.equal(recent(all, '0.14').at(-1)[1], '0.13'); assert.equal(recent(all.slice(0, 3), '0.9').length, 3);   // owner, 2026-12-31
  assert.deepEqual(differs({a:1, b:{c:2}, h:[{s:1}, {s:2}]}, {a:1, b:{c:3, d:0}, h:[{s:1}, {s:5}]}), {'b.c':[2, 3], 'b.d':[undefined, 0], 'h.#.s':[2, 5]}); assert.deepEqual(differs({a:{}}, {a:{}}), {});
});
// 2026-12-30: the quick tests side by side (tools/side.js) and the quicker planted faults (tools/mutate.js), both on a small made-up project
const toy = async (tests, f, rules = 'const a = (x, y) => x > y;\nconst b = x => x - 1;\nconst c = x => x > 5;\nconst d = [1, 2].filter(x => x > 1);') => {
  const dir = fs.mkdtempSync(path.join(require('os').tmpdir(), 'toy-')); for (const d of ['js', 'tests', 'tools', 'android']) fs.mkdirSync(path.join(dir, d)); fs.writeFileSync(path.join(dir, 'index.html'), ''); fs.writeFileSync(path.join(dir, 'js/rules.js'), rules);
  for (const k in tests) fs.writeFileSync(path.join(dir, 'tests', k + '.test.js'), `const test = require('node:test'), assert = require('assert'); const R = new Function(require('fs').readFileSync(__dirname + '/../js/rules.js', 'utf8') + '; return {a, b, c, d}')();\n` + tests[k]);
  try { return await f(dir); } finally { fs.rmSync(dir, {recursive:true, force:true}); }
};
test('the quick tests side by side: every one runs, and one that fails, gets stuck or ends its process is red', async () => {
  const {run} = require('../tools/side.js'), good = "for (let i = 0; i < 9; i++) test('t' + i, () => {});";
  await toy({one:good, two:"test('fails', () => assert.ok(false, 'here')); test('later', async () => { throw Error('late'); }); test('ends', () => process.exit(0)); test('hangs', () => { for (;;); }); test('fine', () => {});"}, async d => {
    const g = await run(d, ['one']); assert.deepEqual([g.total, g.done.length, g.failed.length], [9, 9, 0]); assert.equal(new Set(g.done.map(t => t.i)).size, 9);
    const r = await run(d, ['one', 'two'], {limit:k => k === 'two:3' ? 1000 : 60000}); assert.deepEqual([r.total, r.done.length], [14, 14]); assert.deepEqual(r.failed.map(t => t.name).sort(), ['ends', 'fails', 'hangs', 'later']); assert.ok(r.failed.find(t => t.name === 'hangs').stuck);
  });
  for (const bad of ["test.skip('x', () => {});", "test('x', {skip:true}, () => {});", "test('x', t => {});", 'nothing();', "test('t' + Math.random(), () => {});"]) await toy({one:good, two:bad}, async d => { const r = await run(d, ['one', 'two']); assert.ok(r.failed.length === 1 && r.total === 0, bad); });   // what it does not know, or can't read, is never passed over
  assert.match(read('tools/check.sh'), /\nnode tools\/side\.js > "\$W\/tests" 2>&1 \|\| fail=1\n/);
});
test('planted faults: what the nearest tests let pass meets every other one, and a red build plants none', async () => {
  const {places, spread, hunt} = require('../tools/mutate.js'), src = read('js/rules.js'), all = places(src); assert.ok(all.length > 1000, all.length); assert.ok(all.every(x => src.slice(x.at, x.at + x.a.length) === x.a)); assert.ok(places(src, new Set([all[0].line])).every(x => x.line === all[0].line)); assert.equal(spread(all, 40).length, 40); assert.equal(spread(all.slice(0, 3), 40).length, 3);
  // a: noticed at once; b: only by the file that is not mapped; c: by none; d: worked out while the file loads
  const tests = {near:"test('a', () => assert.ok(!R.a(1, 1))); test('b', () => assert.ok(R.b(1) !== 9)); test('c', () => assert.ok(R.c(7))); test('d', () => assert.equal(R.d.length, 1));", far:"test('b too', () => assert.equal(R.b(1), 0));"};
  const go = (t, o) => toy(t, async d => { const s = fs.readFileSync(path.join(d, 'js/rules.js'), 'utf8'); return hunt(d, s, places(s), {files:['far', 'near'], mapped:['near'], ...o}); });
  const said = [], r = await go(tests, {say:t => said.push(t)}); assert.equal(r.caught, 3); assert.deepEqual(r.missed.map(m => m.line), [3]); assert.equal(r.stuck.length, 0); assert.match(said[1], /^2 caught by a test that reaches them, 2 go/);
  const red = await go({...tests, far:"test('no', () => assert.ok(false));"}); assert.equal(red.red.length, 1);
});
test('faults for the part of the screen that keeps saves go there alone, and only groups that exist look for them', () => {
  const {places, TESTS} = require('../tools/mutateapp.js'), src = read('js/app.js'), all = places(src); assert.ok(all.length > 150, all.length); assert.ok(all.every(x => src.slice(x.at, x.at + x.a.length) === x.a && x.at > src.indexOf('/* ----- saves ----- */') && x.at < src.indexOf('/* ----- pop-ups ----- */')));
  assert.equal(places(src, new Set([all[0].line])).every(x => x.line === all[0].line), true); assert.equal(places(src, new Set()).length, 0); for (const g of TESTS) assert.ok(read('tests/browser.js').includes(`'${g}'`), g);
});
// 0.94.0: the tables of tools/balance.js and the prices of tools/price.js (owner's pick "The tables, and two repairs")
test('the shares of every source of sap add up to what the rules say, in every test save', () => {
  const B = require('../tools/balance.js'), all = B.saves(); assert.ok(all.length >= 47); for (const [n, S] of all) { const r = B.sources(S); assert.ok(r.off < 1e-6, `${n}: off by ${r.off}. A new factor in sapMult or allV needs a line in factors`); assert.ok(r.list.every(x => Number.isFinite(x[1])), n); }
  const S = R.fromSave(JSON.parse(read('tests/fixtures/v2-tessaly.json'))), was = B.sources(S).all; S.mem.sap--; assert.ok(B.sources(S).all < was);
  const mult = read('js/rules.js').match(/^const sapMult = .*$/m)[0], every = B.factors(S); assert.equal(Object.keys(every).length, new Set(Object.keys(every)).size); assert.ok(mult.includes('featV(S)') && Object.keys(every).length === 20);
});
test('the table of fights: every way to share husks, the switch as in the game, and no ground quicker than a boarder a second', () => {
  const {layouts, fight} = require('../tools/balance.js'), l = layouts(); assert.equal(l.length, 66); assert.equal(new Set(l.map(String)).size, 66); assert.ok(l.every(w => w.reduce((a, b) => a + b) === 10 && w.every(x => x >= 0)));
  const own = fight(3, null), S = R.newGame(0); S.sec = S.coreSec = R.WATCH; S.core.nerve = 3; S.autoHusk = true; S.au.husk = 5; let t = 0; while (!R.hiveLoose(S)) { R.watchTick(S); R.autoSpend(S); t++; } assert.equal(own.t, t); assert.equal(own.falls, S.fight.falls);
  for (const r of [own, fight(3, [6, 2, 2])]) { assert.equal(r.each.length, R.GROUNDS.length); assert.equal(r.each.reduce((a, b) => a + b), r.t); assert.ok(r.each.every(x => x >= R.WAVES * R.PACK)); } assert.ok(fight(3, [0, 10, 0]).t > own.t);
});
test('first times: what is there is named once, and the longest time with nothing new is found', () => {
  const {there, gap} = require('../tools/balance.js'), S = R.fromSave(JSON.parse(read('tests/fixtures/v2-tessaly.json'))); for (const x of [R.newGame(0), S]) { const n = there(x).map(x => x[0]); assert.equal(new Set(n).size, n.length); }
  assert.deepEqual(there(R.newGame(0)), [['section Seedling Vaults', true]]); assert.ok(there(S).some(x => x[0] === 'section Tessaly') && there(S).some(x => x[0] === 'memory Level decks')); assert.deepEqual(gap([['a', 0], ['b', 5], ['c', 30], ['d', 31]]), [25, 'b', 'c']);
});
test('one thing left out: never bought, placed or manned, whole systems too, and the table sorts by the hour', () => {
  const B = require('../tools/balance.js'), run = ids => JSON.parse(require('child_process').execFileSync(process.execPath, ['-e', `const B = require('./tools/balance.js'), {R, play} = require('./tools/bot.js'); B.leaveOut(${JSON.stringify(ids)}); const S = R.newGame(0), posts = ${JSON.stringify(ids)}.length > 1, adv = R.advance; R.advance = (T, d, h) => { if (posts) T.lock = 'gardens'; return adv(T, d, h); }; play('open', {state:S, fire:1, button:true, maxH:3}); console.log(JSON.stringify({bark:S.bark, mem:S.mem, crew:S.crew, root:S.life.graft, sec:S.sec}))`], {cwd:root}).toString());
  const a = run(['bark.resin']), p = run(B.LISTS.posts.map(x => 'posts.' + x.id)); assert.equal(a.bark.resin, 0); assert.ok(a.bark.knife > 0 && a.sec >= 3, JSON.stringify(a)); assert.ok(Object.values(p.crew).every(x => x === 0) && p.sec >= 4, JSON.stringify(p));
  assert.throws(() => B.leaveOut(['bark.nothing']), /nothing is called/); const t = B.things(); assert.equal(new Set(t).size, t.length); assert.ok(t.length >= 63 && t.includes('core.all') && t.includes('posts.desk'));
  const rows = B.withoutTable([['with everything', [36e5]], ['x', [108e5]], ['y', [72e5, 72e5]], ['z', [null]]]); assert.match(rows[1], /y .*2\.00 .*\+60 min/); assert.match(rows[2], /x .*3\.00/); assert.match(rows[3], /z .*not within/);
});
test('a price worked back from an hour: near to the minute, and the rules stay as they are', () => {
  const {price} = require('../tools/price.js'), x = R.SECTIONS[2], was = R.SECTIONS.map(x => x.at), r = price(2, .5); assert.ok(r.near && Math.abs(r.got - .5) <= 1 / 60 && r.now < .5 && r.exp > Math.log10(x.at), JSON.stringify(r)); assert.deepEqual(R.SECTIONS.map(x => x.at), was);
  const far = price(2, 3); assert.ok(far.near && far.exp > 2 * Math.log10(x.at), 'also far past twice the power of ten of today: ' + JSON.stringify(far));
  assert.equal(price(2, .01).near, false); assert.throws(() => price(0, 1)); assert.throws(() => price(2, 0)); assert.deepEqual(R.SECTIONS.map(x => x.at), was);
});

// 2026-12-31
test('the button on GitHub deletes finished work branches alone, and only when somebody presses it', () => {
  const y = read('.github/workflows/tidy-branches.yml'), run = require('child_process'), dir = fs.mkdtempSync(path.join(require('os').tmpdir(), 'tidy-')), far = path.join(dir, 'far.git'), near = path.join(dir, 'near'), bin = path.join(dir, 'bin');
  assert.match(y, /\non:\n {2}workflow_dispatch:\n\n/); assert.match(y, /\n {8}run: bash tools\/tidy-branches\.sh\n/);
  const env = {...process.env, PATH:bin + ':' + process.env.PATH, GITHUB_REPOSITORY:'a/b', GIT_AUTHOR_NAME:'t', GIT_AUTHOR_EMAIL:'t', GIT_COMMITTER_NAME:'t', GIT_COMMITTER_EMAIL:'t'}, git = (...a) => run.execFileSync('git', a, {cwd:near, env, stdio:'pipe'}).toString().trim(), tidy = (...a) => run.spawnSync('bash', [path.join(root, 'tools/tidy-branches.sh'), ...a], {cwd:near, env, encoding:'utf8'});
  const left = () => git('ls-remote', '--heads', 'origin').split('\n').map(l => l.split('refs/heads/')[1]).sort().join(), gh = t => fs.writeFileSync(path.join(bin, 'gh'), '#!/bin/bash\n' + t, {mode:0o755});
  try {
    fs.mkdirSync(bin); fs.mkdirSync(near); run.execFileSync('git', ['init', '-q', '--bare', far]); git('init', '-q', '-b', 'main'); git('remote', 'add', 'origin', far); const add = m => git('commit', '-q', '--allow-empty', '-m', m);
    add('one'); for (const b of ['claude/done', 'claude/asked', 'fallback/old', 'saves']) git('branch', b); add('two'); git('branch', 'claude/last'); git('checkout', '-q', '-b', 'claude/new'); add('three'); git('push', '-q', '--all', 'origin'); const all = left();
    gh('exit 1'); assert.notEqual(tidy().status, 0); assert.equal(left(), all, 'without word of the open pull requests nothing goes');
    gh('echo claude/asked'); assert.match(tidy('look').stdout, /finished branches: 2, staying: 2/); assert.equal(left(), all, 'looking deletes nothing');
    const r = tidy(); assert.equal(r.status, 0, r.stderr); assert.equal(left(), 'claude/asked,claude/new,fallback/old,main,saves', r.stdout);
  } finally { fs.rmSync(dir, {recursive:true}); }
});
test('GitHub\u2019s jobs use one version of each building tool, and Gradle\u2019s open store', () => {
  const all = fs.readdirSync(path.join(root, '.github/workflows')).map(f => read('.github/workflows/' + f)).join('\n'), used = [...new Set([...all.matchAll(/uses: (\S+)/g)].map(m => m[1]))].sort();
  assert.deepEqual(used, ['actions/checkout@v7', 'actions/setup-java@v6', 'actions/setup-node@v7', 'gradle/actions/setup-gradle@v6']); assert.equal(all.split('setup-gradle@').length, all.split('cache-provider: basic').length);
});
