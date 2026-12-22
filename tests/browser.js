// Browser checks: node tests/browser.js [shots-folder]. Needs Playwright (npm i -g playwright) and Chrome or Chromium.
const path = require('path'), fs = require('fs'), {execSync} = require('child_process');
let pw; try { pw = require('playwright'); } catch (e) { pw = require(path.join(execSync('npm root -g').toString().trim(), 'playwright')); }
// Served over http like the real page: a file:// page can lose its storage on a reload in Chrome.
const ROOT = path.join(__dirname, '..'), TYPE = {html:'text/html', js:'text/javascript', css:'text/css', svg:'image/svg+xml', png:'image/png', woff2:'font/woff2', webmanifest:'application/manifest+json'};
const server = require('http').createServer((q, a) => { const f = path.join(ROOT, path.normalize(q.url.split('?')[0]).replace(/\/$/, '/index.html')); fs.readFile(f, (e, d) => { a.writeHead(e ? 404 : 200, {'content-type':TYPE[f.split('.').pop()] || 'text/plain'}); a.end(e ? '' : d); }); });
let url = ''; const out = process.argv[2];
const fix = n => fs.readFileSync(path.join(__dirname, 'fixtures', n + '.json'), 'utf8');
const errs = []; let n = 0; const ok = (c, what) => { n++; if (!c) { errs.push(what); console.log('FAIL', what); } };
const TABS = ['grow', 'roots', 'ship', 'log', 'more'];
(async () => {
  await new Promise(r => server.listen(0, '127.0.0.1', r)); url = `http://127.0.0.1:${server.address().port}/`;
  const b = await pw.chromium.launch({executablePath:['/usr/bin/google-chrome', '/usr/bin/chromium'].find(fs.existsSync), args:['--no-sandbox']});
  const page = async (w, h, save, set) => {
    const c = await b.newContext({viewport:{width:w, height:h}, deviceScaleFactor:out ? 2 : 1}), p = await c.newPage(); p.on('pageerror', e => { errs.push(`${w}px: ${e.message}`); console.log('ERR', e.message); });
    await p.addInitScript(([s, o]) => { if (sessionStorage.x) return; sessionStorage.x = 1; if (s) { const d = JSON.parse(s); d.at = Date.now() - 1000; localStorage.setItem('seleneloop.slot.1', JSON.stringify(d)); } if (o) localStorage.setItem('seleneloop.set', JSON.stringify(o)); }, [save, set]);
    await p.goto(url); await p.waitForTimeout(250); return p;
  };
  const clear = async p => { for (let i = 0; i < 12 && await p.evaluate(() => document.getElementById('dlg').open); i++) await p.click('#dlg [data-dlg="0"]'); };
  const shot = async (p, name) => { if (out) await p.screenshot({path:path.join(out, name + '.png')}); };
  const layout = (p, what) => p.evaluate(() => { const w = innerWidth, bad = []; if (document.documentElement.scrollWidth > w) bad.push('page wider than the screen'); document.querySelectorAll('button,.row,small,h2,h3,p').forEach(e => { const r = e.getBoundingClientRect(); if (r.width && (r.right > w + 1 || r.left < -1)) bad.push('off screen: ' + e.textContent.slice(0, 30)); if (e.tagName === 'BUTTON' && r.width && (r.height < 43.5 || r.width < 43.5)) bad.push('small target: ' + e.textContent.slice(0, 30)); if (e.classList.contains('buy') && e.scrollWidth > e.clientWidth + 1) bad.push('clipped: ' + e.textContent); }); if (/NaN|undefined|Infinity|null/.test(document.body.innerText)) bad.push('broken text'); return [...new Set(bad)]; }).then(x => ok(!x.length, `${what}: ${x.join('; ')}`));

  const fresh = async () => {   // a new game, played with real taps
    const p = await page(390, 844); ok(await p.isVisible('#dlg'), 'the story opens'); await shot(p, 'new-story'); await clear(p);
    await p.click('#grow-0'); ok(await p.evaluate(() => K7.S.life.b[0]) === 1, 'tapping grows a Rootlet'); await p.waitForTimeout(2300); ok(await p.evaluate(() => K7.S.life.made) > 0, 'sap comes in on a pulse'); await layout(p, 'new game'); await shot(p, 'new-grow');
    await p.evaluate(() => { K7.S.life.sap = 1e4; }); await p.keyboard.press('2'); ok(await p.evaluate(() => K7.S.life.b[1]) === 1, 'key 2 grows a Runner');
    await p.evaluate(() => { K7.S.life.made = 3e4; K7.S.life.pulses = 60; }); await p.waitForTimeout(2300); ok(await p.isVisible('#dlg'), 'the first return is announced'); await clear(p);
    await p.click('[data-tab=roots]'); await layout(p, 'roots, new'); await shot(p, 'new-roots'); { const [a, b] = (await p.innerText('#rp')).match(/\d+/g).map(Number), w = await p.evaluate(() => K7.S.life.pr); ok(w === 4 && b === 25 && a < 25, 'the fifth pulse ring counts from 0: ' + a + ' of ' + b); } await p.click('#ret'); ok(await p.isVisible('#dlg'), 'a return asks first'); await p.click('#dlg [data-dlg="1"]'); ok(await p.evaluate(() => K7.S.returns) === 0, 'keep growing keeps growing');
    await p.click('#ret'); await p.click('#dlg [data-dlg="0"]'); ok(await p.evaluate(() => K7.S.returns) === 1, 'the return goes through'); await clear(p);
    await p.evaluate(() => { K7.S.life.sap = 50; }); await p.waitForTimeout(2300); ok(await p.evaluate(() => K7.S.life.b[0]) > 0, 'growths grow by themselves after the first return'); await p.click('[data-tab=grow]'); const g = await p.innerText('#v-grow'); ok(/Each ring makes every growth 14% stronger/.test(g) && !/yourself/.test(g), 'the page names the ring bonus and no bonus for growing by hand'); await layout(p, 'grow, automatic'); await shot(p, 'auto-grow'); await p.click('[data-tab=roots]');
    await p.click('#mem-sap'); ok(await p.evaluate(() => K7.S.mem.sap) === 1, 'echoes buy memory'); ok(await p.isVisible('#mem-panel'), 'the panel stays open'); await p.click('#node-pulse'); ok(/Quicker/.test(await p.innerText('#mem-panel')), 'tapping a hexagon opens its panel'); await p.click('#node-tier3'); ok(/Locked. Needs Remember the Burls/.test(await p.innerText('#mem-panel')), 'a locked hexagon names what it needs'); await p.context().close();
  };
  const sizes = async (w, h, size) => {   // every tab at every stage
    for (const f of ['v1-galleries', 'v1-bark', 'v1-door']) { const p = await page(w, h, fix(f), {size, story:'log'}); await clear(p); for (const t of TABS) { if (t === 'grow' && w >= 900) continue; await p.click(`[data-tab=${t}]`); await p.waitForTimeout(120); await layout(p, `${w}px ${size} ${f} ${t}`); if (size === 'm') await shot(p, `${w}-${f}-${t}`); } await p.context().close(); }
  };
  const roots = async () => {   // cost colours, the honeycomb and the tree at the smallest size
    const p = await page(360, 640, fix('v1-galleries'), {story:'log', size:'l'}); await clear(p); await p.click('[data-tab=roots]');
    const set = e => p.evaluate(e => { K7.S.echoes = e; K7.draw(); return document.getElementById('node-sap').className; }, e), c = await p.evaluate(() => Math.floor(3 * Math.pow(2.1, K7.S.mem.sap)));
    ok(await set(c - 1) === 'hx r', 'too expensive is red'); ok(await set(c) === 'hx y', 'just affordable is yellow'); ok(await set(c * 3) === 'hx g', 'cheap is green');
    await p.evaluate(() => { K7.S.autoGraft = false; K7.S.life.sr += 3; K7.draw(); }); const b = await p.evaluate(() => K7.S.life.graft.echo); await p.click('#comb-echo'); await p.waitForTimeout(500); ok(await p.evaluate(() => { const r = document.getElementById('graft-panel').getBoundingClientRect(); return r.top >= 0 && r.bottom <= document.querySelector('nav').getBoundingClientRect().top; }), 'the panel comes into view');
    await p.click('#graft-echo'); ok(await p.evaluate(() => K7.S.life.graft.echo) === b + 1, 'a graft is placed'); await p.click('[data-act=clear]'); ok(await p.evaluate(() => K7.S.life.order.length) === 0, 'grafts come back');
    ok(await p.evaluate(() => { const S = K7.S; S.autoGraft = true; K7.draw(); return S.life.order.length; }) === 0, 'nothing placed yet'); await p.click('#comb-echo'); await p.click('#graft-echo'); await p.click('[data-act=clear]'); ok(await p.evaluate(() => !K7.S.autoGraft && K7.S.life.order.length === 0), 'taking grafts back also stops them placing themselves');
    await p.evaluate(() => { K7.S.autoGraft = true; K7.S.plan = []; K7.draw(); }); await p.click('#graft-echo'); await p.click('[data-act=clear]'); ok(await p.evaluate(() => K7.S.autoGraft && K7.S.life.order.length === 0), 'without an order to follow the switch stays on');
    ok(await p.evaluate(() => { const r = [...document.querySelectorAll('[data-act=node]')].map(e => e.getBoundingClientRect()); return r.every((a, i) => r.every((b, j) => i === j || a.right <= b.left + 1 || b.right <= a.left + 1 || a.bottom <= b.top + 1 || b.bottom <= a.top + 1)); }), 'hexagons never overlap');
    ok(await p.evaluate(() => [...document.querySelectorAll('.hx b')].every(e => e.scrollWidth <= e.parentNode.clientWidth)), 'names fit their hexagons'); await p.context().close();
  };
  const app = async () => {   // inside the Android app, with a stand-in for its bridge
    const c = await b.newContext({viewport:{width:390, height:844}}), p = await c.newPage(); p.on('pageerror', e => errs.push('app: ' + e.message)); await p.route('https://api.github.com/**', r => r.fulfill({json:{name:'Selene Loop for Android (build 7)'}, headers:{'access-control-allow-origin':'*'}}));
    await p.addInitScript(() => { window.calls = []; window.AndroidBridge = {versionCode:() => 3, shareFile:(n, t) => calls.push(['share', n, t]), downloadUpdate:u => calls.push(['get', u])}; }); await p.goto(url); await p.waitForTimeout(400); await clear(p); await p.click('[data-tab=more]');
    ok(/Build 7 is ready/.test(await p.innerText('#updtxt')), 'the app finds a newer build'); await p.click('[data-act=share]'); await p.click('[data-act=updget]'); const k = await p.evaluate(() => calls); ok(k[0][0] === 'share' && JSON.parse(k[0][2]).v === 1, 'the app shares a real save'); ok(/Selene-loop\/releases\/download\/android-latest\/SeleneLoop.apk$/.test(k[1][1]), 'the app downloads the fixed link');
    await p.evaluate(() => { K7.S.dead = 5; dispatchEvent(new Event('pagehide')); }); ok(await p.evaluate(() => JSON.parse(localStorage.getItem('seleneloop.slot.1')).dead) === 5, 'the app saves when it goes to the background'); await layout(p, 'app, more'); await c.close();
  };
  const options = async () => {
    const p = await page(390, 844, fix('v1-bark'), {story:'log'}); await clear(p); await p.click('[data-tab=more]');
    for (const [k, v] of [['num', 'sci'], ['size', 'l'], ['away', 'all'], ['story', 'pop']]) { await p.click(`[data-id=${k}][data-v=${v}]`); ok(await p.evaluate(([k, v]) => K7.SET[k] === v && JSON.parse(localStorage.getItem('seleneloop.set'))[k] === v, [k, v]), `option ${k} is kept`); ok(await p.getAttribute(`[data-id=${k}][data-v=${v}]`, 'aria-pressed') === 'true', `option ${k} shows`); }
    ok(/e\d/.test(await p.innerText('#sapn')), 'powers of ten show'); await p.click('[data-id=ask]'); await p.click('[data-tab=roots]'); await p.evaluate(() => { K7.S.life.sr = 90; }); await p.waitForTimeout(150); const r = await p.evaluate(() => K7.S.returns); await p.click('#ret'); ok(await p.evaluate(() => K7.S.returns) === r + 1, 'no question when it is turned off'); await p.context().close();
  };
  const saves = async () => {
    const p = await page(390, 844, fix('v1-bark'), {story:'log'}); await clear(p); const r = await p.evaluate(() => { K7.save(); return K7.S.returns; }); await p.reload(); await p.waitForTimeout(250); await clear(p); ok(await p.evaluate(() => K7.S.returns) === r, 'a reload keeps the game');
    await p.evaluate(() => { K7.halted = true; const o = JSON.parse(localStorage.getItem('seleneloop.slot.1')); o.at = Date.now() - 2 * 3600e3; localStorage.setItem('seleneloop.slot.1', JSON.stringify(o)); }); await p.reload(); await p.waitForFunction(() => document.getElementById('dlg').open, null, {timeout:8000}).catch(() => {}); ok(/away/.test(await p.innerText('#dlg')), 'time away is reported'); await shot(p, 'away'); await clear(p);
    await p.evaluate(() => { K7.halted = true; localStorage.setItem('seleneloop.slot.1', '{broken'); }); await p.reload(); await p.waitForTimeout(400); ok(/damaged/.test(await p.innerText('#dlg')), 'a damaged save says so'); await clear(p); ok(await p.evaluate(() => K7.S.returns) === r, 'the backup is loaded'); ok(await p.evaluate(() => localStorage.getItem('seleneloop.damaged.1')) === '{broken', 'the damaged copy is kept');
    await p.click('[data-tab=more]'); await p.click('[data-act=slot][data-id="2"]'); await clear(p); ok(await p.evaluate(() => K7.S.returns) === 0, 'slot 2 is new'); await p.click('[data-tab=more]'); await p.click('[data-act=paste]'); await p.fill('#in', 'hello'); await p.click('#dlg [data-dlg="0"]'); ok(/isn/.test(await p.innerText('#dlg')), 'nonsense is refused'); await clear(p);
    await p.click('[data-act=paste]'); await p.fill('#in', fix('v1-door')); await p.click('#dlg [data-dlg="0"]'); await p.waitForTimeout(400); await clear(p); ok(await p.evaluate(() => K7.S.returns) === JSON.parse(fix('v1-door')).returns, 'a pasted save loads');
    await p.click('[data-tab=more]'); await p.click('[data-act=wipe]'); await p.click('#dlg [data-dlg="0"]'); ok(await p.evaluate(() => K7.S.returns) > 0, 'the safe answer erases nothing'); await p.click('[data-act=wipe]'); await p.click('#dlg [data-dlg="1"]'); await clear(p); ok(await p.evaluate(() => K7.S.returns) === 0, 'start over works');
    await p.click('[data-tab=more]'); await p.click('[data-act=slot][data-id="1"]'); await p.waitForTimeout(200); await clear(p); ok(await p.evaluate(() => K7.S.returns) === r, 'slot 1 is untouched');
    const q = await p.context().newPage(); await q.goto(url); await q.waitForTimeout(500); ok(/another tab/.test(await p.innerText('#dlg')), 'a second tab stops the first'); await p.context().close();
  };
  const offline = async () => {   // the web version keeps working without a connection, on the same save
    const p = await page(390, 844, fix('v1-bark'), {story:'log'}); await clear(p); await p.evaluate(async () => { const r = await navigator.serviceWorker.ready; if (!navigator.serviceWorker.controller) await new Promise(f => navigator.serviceWorker.addEventListener('controllerchange', f)); return r.active.state; });
    const n0 = await p.evaluate(() => K7.S.returns); await p.context().setOffline(true); await p.reload(); await p.waitForTimeout(400); await clear(p);
    ok(await p.evaluate(() => K7.S.returns) === n0, 'plays offline on the same save'); ok(await p.evaluate(() => document.fonts.load('600 16px "Selene Display"').then(f => f.length === 1)), 'the fonts are there offline'); await p.context().close();
  };
  await Promise.all([fresh(), sizes(390, 844, 'm'), sizes(1280, 860, 'm'), app()]); await Promise.all([sizes(360, 700, 'l'), options(), saves(), roots(), offline()]);
  await b.close(); server.close(); console.log(`browser: ${n} checks, ${errs.length} failed`); process.exit(errs.length ? 1 : 0);
})().catch(e => { console.log('FAIL', e.message); process.exit(1); });
