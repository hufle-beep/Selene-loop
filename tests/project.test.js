// The project's own files: what ships, versions, ids, the app's key, and docs kept in step.
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path'), {execSync} = require('child_process');
const {R} = require('../tools/bot.js'), root = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(root, f), 'utf8');
const walk = d => fs.readdirSync(path.join(root, d), {withFileTypes:true}).flatMap(e => e.isDirectory() ? walk(d + '/' + e.name) : [d + '/' + e.name]);
const build = read('js/rules.js').match(/BUILD = '([^']+)'/)[1];
test('the offline list names every shipped file, and nothing else', () => {
  const list = [...read('sw.js').matchAll(/^  '.*$/gm)].flatMap(m => [...m[0].matchAll(/'([^']+)'/g)].map(x => x[1])).sort();
  assert.deepEqual(list, ['index.html', 'manifest.webmanifest', ...['css', 'js', 'icons'].flatMap(walk).filter(f => !/OFL/.test(f))].sort());
  for (const [, f] of read('index.html').matchAll(/(?:src|href)="([^"]+)"/g)) assert.ok(list.includes(f), f);
});
test('the version is the same everywhere', () => {
  assert.ok(read('sw.js').includes(`VERSION = 'selene-loop-${build}'`), 'sw.js');
  for (const f of ['changelog', 'handover', 'roadmap', 'restore-points']) assert.ok(read(`project/${f}.md`).includes(build), f);
});
test('ids and storage keys never change: new ones may be added, none may go', () => {
  for (const l of read('tests/fixtures/ids.txt').trim().split('\n')) { const [k, ...ids] = l.split(' '), now = R[k].map(x => x.id); for (const i of ids) assert.ok(now.includes(i), k + ' ' + i); }
  const app = read('js/app.js'); for (const k of ['seleneloop.slot.', 'seleneloop.bak.', 'seleneloop.damaged.', 'seleneloop.cur', 'seleneloop.set']) assert.ok(app.includes(`'${k}'`), k);
});
test('the app keeps its id and its key, or installed copies could never update', () => {
  assert.match(read('android/app/build.gradle'), /applicationId 'io\.github\.hufle\.seleneloop'/);
  assert.equal(require('crypto').createHash('sha256').update(fs.readFileSync(path.join(root, 'android/seleneloop.keystore'))).digest('hex'), 'bcfc501059f5459359c498ad2138123d2ef1a257fd72ddebdc74a17665bc07d0');
});
test('no tokens or private keys in the repository (the app key is the one exception)', () => {
  const files = execSync('git ls-files -co --exclude-standard', {cwd:root}).toString().trim().split('\n').filter(f => fs.existsSync(path.join(root, f)));
  for (const f of files) { assert.ok(!/\.(pem|p12|jks|env)$|secrets?\.json$/.test(f) && (!/\.keystore$/.test(f) || f === 'android/seleneloop.keystore'), f); if (!/\.(png|woff2|keystore)$/.test(f)) assert.ok(!/gh[pousr]_[A-Za-z0-9]{30}|github_pat_[A-Za-z0-9_]{30}|sk-[A-Za-z0-9-]{30}|BEGIN [A-Z ]*PRIVATE KEY/.test(read(f)), f); }
});
test('the docs every push changes stay small', () => { for (const [f, max] of [['handover', 35000], ['roadmap', 20000], ['changelog', 20000], ['restore-points', 20000]]) assert.ok(read(`project/${f}.md`).length < max, f); });
