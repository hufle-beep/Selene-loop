// Browser checks: node tests/browser.js [shots-folder]. Needs Playwright (npm i -g playwright) and Chrome or Chromium.
const path = require('path'), fs = require('fs'), {execSync} = require('child_process');
let pw; try { pw = require('playwright'); } catch (e) { pw = require(path.join(execSync('npm root -g').toString().trim(), 'playwright')); }
const url = 'file://' + path.resolve(process.env.F || path.join(__dirname, '../index.html')), out = process.argv[2];
const fix = n => fs.readFileSync(path.join(__dirname, 'fixtures', n + '.json'), 'utf8');
const errs = []; let n = 0; const ok = (c, what) => { n++; if (!c) { errs.push(what); console.log('FAIL', what); } };
const TABS = ['grow', 'roots', 'ship', 'log', 'more'];
(async () => {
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
    await p.click('[data-tab=roots]'); await layout(p, 'roots, new'); await shot(p, 'new-roots'); await p.click('#ret'); ok(await p.isVisible('#dlg'), 'a return asks first'); await p.click('#dlg [data-dlg="1"]'); ok(await p.evaluate(() => K7.S.returns) === 0, 'keep growing keeps growing');
    await p.click('#ret'); await p.click('#dlg [data-dlg="0"]'); ok(await p.evaluate(() => K7.S.returns) === 1, 'the return goes through'); await clear(p);
    await p.click('#mem-sap'); ok(await p.evaluate(() => K7.S.mem.sap) === 1, 'echoes buy memory'); await p.context().close();
  };
  const sizes = async (w, h, size) => {   // every tab at every stage
    for (const f of ['v1-galleries', 'v1-bark', 'v1-door']) { const p = await page(w, h, fix(f), {size, story:'log'}); await clear(p); for (const t of TABS) { if (t === 'grow' && w >= 900) continue; await p.click(`[data-tab=${t}]`); await p.waitForTimeout(120); await layout(p, `${w}px ${size} ${f} ${t}`); if (size === 'm') await shot(p, `${w}-${f}-${t}`); } await p.context().close(); }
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
  await Promise.all([fresh(), sizes(390, 844, 'm'), sizes(1280, 860, 'm')]); await Promise.all([sizes(360, 700, 'l'), options(), saves()]);
  await b.close(); console.log(`browser: ${n} checks, ${errs.length} failed`); process.exit(errs.length ? 1 : 0);
})().catch(e => { console.log('FAIL', e.message); process.exit(1); });
