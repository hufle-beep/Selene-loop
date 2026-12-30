// The balance in four tables, for before and after a balance change (owner's pick, 2026-12-29). Nothing here changes the game.
// node tools/balance.js [fights|firsts|sources|without]   one table, or all four (about 3 minutes on 4 cores; without alone takes nearly all of it). JS=<folder> measures other rules
// fights: every way to share husks among the three upgrades, through all grounds. firsts: when each thing is first there, for four ways of playing.
// sources: what share of the sap comes from where, with a check that the shares add up. without: the way to orbit with one thing, or a whole system, left out.
const fs = require('fs'), os = require('os'), path = require('path'), {fork} = require('child_process'), {R, play} = require('./bot.js');
const H = 36e5, h2 = x => (x / H).toFixed(2), pad = (x, n) => String(x).padEnd(n), num = (x, n) => String(x).padStart(n);

/* ----- fights ----- */
const NERVES = [0, 3, 6], FIGHT_MAX = 3 * 86400;   // levels of the core's place that strengthens the Thorns; seconds until a layout counts as stuck
// All ways to share husks in steps of a tenth
const layouts = () => { const l = []; for (let a = 10; a >= 0; a--) for (let b = 10 - a; b >= 0; b--) l.push([a, b, 10 - a - b]); return l; };
// One fight from the first ground to the last. w: the share of husks for each upgrade, or null for the game's own switch. each: seconds for each ground won
function fight(nerve, w){
  const S = R.newGame(0); S.sec = S.coreSec = R.WATCH; S.core.nerve = nerve; S.autoHusk = !w; S.au.husk = 5; const spent = R.HUSKS.map(() => 0), each = []; let t = 0, from = 0;
  const buy = () => { for (;;) { const all = spent.reduce((a, x) => a + x, 0); let i = -1, most = -Infinity; w.forEach((x, k) => { const d = x / 10 - (all ? spent[k] / all : 0); if (x && d > most) { most = d; i = k; } }); const id = R.HUSKS[i].id, c = R.huskCost(S, id); if (!R.huskBuy(S, id)) return; spent[i] += c; } };   // the upgrade furthest behind its share comes next, and is waited for
  while (!R.hiveLoose(S) && t < FIGHT_MAX) { const g = S.fight.g; R.watchTick(S); if (w) buy(); else R.autoSpend(S); t++; if (S.fight.g > g) { each.push(t - from); from = t; } }
  return {t:R.hiveLoose(S) ? t : Infinity, falls:S.fight.falls, each};
}
function fights(){
  const out = [`FIGHTS: ${layouts().length} layouts (${R.HUSKS.map(x => x.name).join(' / ')}, in tenths), seconds through all ${R.GROUNDS.length} grounds`], say = (n, r) => `  ${pad(n, 22)} ${num(r.t === Infinity ? 'stuck' : r.t + ' s', 9)}, falls ${num(r.falls, 3)}, each ground ${r.each.join(' ')}`;
  for (const n of NERVES) {
    const all = layouts().map(w => ({w, ...fight(n, w)})).sort((a, b) => a.t - b.t), best = all[0].t, stuck = all.filter(x => x.t === Infinity).length;
    out.push(`core level ${n}: ${all.filter(x => x.t <= best * 1.05).length} layouts within 5% of the best, ${stuck} stuck after ${FIGHT_MAX / 86400} days, the middle one ${all[all.length >> 1].t} s`, say('the switch', fight(n, null)), ...all.slice(0, 5).map(x => say(x.w.join(' / '), x)));
  }
  return out;
}

/* ----- first times ----- */
const WAYS = {open:['always open', 8], hand:['no switch for returns, Eddy', 8], look:['visits from 8:00', 8], late:['visits from 22:00', 22]};   // visits: 10 minutes every 3 hours, from 8:00 to 23:00
const how = way => ({orbit:true, button:true, winter:true, ...(way === 'hand' ? {} : {ret:true, eddy:true}), start:WAYS[way][1], maxH:120});
// What is there now, by name. big: sections, growths, returns and the Eddy
function there(S){
  const l = [], add = (k, big) => l.push([k, !!big]); add('section ' + R.SECTIONS[S.sec].name, true);
  for (const [list, kind, on] of [[R.MEMORY.filter(x => !x.open), 'memory', R.retOpen(S) || S.returns > 0], [R.GRAFTS, 'root', S.sec >= 1], [R.BARK, 'bark', S.sec >= 2], [R.STUDIES, 'study', S.sec >= 3]]) if (on) for (const x of list) if (!x.orbit && R.added(S, x)) add(`${kind} ${x.name}`);
  R.GROWTHS.forEach((g, i) => { if (S.life.b[i] > 0) add('growth ' + g.name, true); });
  if (R.retOpen(S)) add('returns open', true); if (S.returns) add('first return', true); if (S.fire) add(`fire, step ${S.fire}`); if (S.kindled) add('kindled', true); if (S.winters) add(`Eddy, time ${S.winters}`, true); if (S.fight.g) add('ground ' + R.GROUNDS[S.fight.g - 1].name); if (R.arrived(S)) add('orbit', true);
  for (const [k, f] of [['Roots', R.autoGraftOpen], ['Bark', R.autoBarkOpen], ['echoes', R.autoMemOpen], ['returns', R.autoRetOpen], ['husks', R.autoHuskOpen], ['the Eddy', R.homeSelf]]) if (f(S)) add('switch for ' + k);
  S.feats.forEach(f => add('feat ' + f)); return l;
}
// Plays with look called after every stretch of at most d ms of the test game, in which time so far stands
function watchPlay(style, o, look, d = 1e4){
  const S = R.newGame(0), adv = R.advance; let ms = 0; if (o.head) adv(S, o.head);
  R.advance = (T, t, hold) => { if (T !== S) return adv(T, t, hold); let n = 0; while (t > 0) { const x = Math.min(t, d); n += adv(S, x, hold); ms += x; t -= x; look(S, ms); } return n; };
  try { play(style, {...o, state:S}); } finally { R.advance = adv; } return {S, ms, orbit:R.arrived(S) ? ms : null};
}
function first(way){
  const seen = new Set(), ev = [], r = watchPlay(way === 'open' || way === 'hand' ? 'open' : 'check', how(way), (S, ms) => { for (const [k, big] of there(S)) if (!seen.has(k)) { seen.add(k); ev.push([k, ms, big]); } });
  return {way, orbit:r.orbit, ev};
}
const gap = l => { let b = [0, '', '']; for (let i = 1; i < l.length; i++) if (l[i][1] - l[i - 1][1] > b[0]) b = [l[i][1] - l[i - 1][1], l[i - 1][0], l[i][0]]; return b; };
function firstsTable(all){
  const names = [...new Map(all.flatMap(r => r.ev).map(e => [e[0], 1])).keys()], at = all.map(r => new Map(r.ev.map(e => [e[0], e[1]])));
  const out = ['FIRST TIMES, hours at the speed of the build', `  ${pad('', 34)}${all.map(r => num(r.way, 9)).join('')}`]; for (const n of names) if (!n.startsWith('feat ')) out.push(`  ${pad(n, 34)}${at.map(m => num(m.has(n) ? h2(m.get(n)) : '-', 9)).join('')}`);
  for (const r of all) { const a = gap(r.ev), b = gap(r.ev.filter(e => e[2])); out.push(`${r.way} (${WAYS[r.way][0]}): orbit ${r.orbit == null ? 'not reached' : h2(r.orbit) + ' h'}; longest with nothing new ${h2(a[0])} h, from "${a[1]}" to "${a[2]}"; between sections, growths, returns and the Eddy ${h2(b[0])} h; feats ${r.ev.filter(e => e[0].startsWith('feat ')).length}`); }
  return out;
}

/* ----- sources ----- */
// Every factor of sapMult by name, those of allV each on its own. A new factor there needs a line here: the check tells
const factors = S => ({
  'feats':R.featV(S), 'core, sap':R.coreV(S, 'sap'), 'core, everything':R.coreV(S, 'all'), ...Object.fromEntries([['sap', 'msap', 'keep', 'lasting'].map(k => ['memory', R.MEMORY, k, R.memV]), ['resin', 'newbark', 'ash'].map(k => ['bark', R.BARK, k, R.barkV]), ['sapwood', 'draught', 'below'].map(k => ['root', R.GRAFTS, k, R.graftV]), ['flow', 'steady', 'sum'].map(k => ['study', R.STUDIES, k, R.studyV])].flat().map(([kind, list, k, f]) => [`${kind} ${list.find(x => x.id === k).name}`, f(S, k)])),
  'post Sap lines':R.crewV(S, 'sapline'), 'steps of the lit fire':R.blazeV(S), 'K-7s, everything':R.k7All(S), 'turnings won':R.roundV(R.roundsWon(S))});
// {all: powers of ten together, off: how far the shares are from the rules, list: [name, powers of ten], the largest first}. Past what a number holds the rules stop, so there nothing is compared
function sources(S){
  const list = Object.entries(factors(S)).map(([k, v]) => [k, Math.log10(v)]).sort((a, b) => b[1] - a[1]), all = list.reduce((a, x) => a + x[1], 0), rule = Math.log10(R.sapMult(S)) + Math.log10(R.sapU(S));
  return {all, off:R.sapMult(S) >= 1e300 ? 0 : Math.abs(all - rule), list};
}
const FIX = path.join(__dirname, '../tests/fixtures'), saves = () => fs.readdirSync(FIX).filter(f => f.endsWith('.json')).sort().map(f => [f.slice(0, -5), R.fromSave(JSON.parse(fs.readFileSync(path.join(FIX, f), 'utf8')))]);
function sourcesTable(){
  const out = ['SOURCES of sap, share of the powers of ten, on the way to orbit (always open), as each section opens'], sec = new Set(), line = (n, S) => { const r = sources(S); out.push(`  ${pad(n, 22)} 10^${pad(r.all.toFixed(1), 6)} ${r.list.filter(x => x[1] / r.all >= .02).map(x => `${x[0]} ${Math.round(100 * x[1] / r.all)}%`).join(', ')}${r.off > 1e-6 ? '   OFF by ' + r.off : ''}`); };
  const r = watchPlay('open', how('open'), S => { if (!sec.has(S.sec)) { sec.add(S.sec); if (S.sec) line(R.SECTIONS[S.sec].name, S); } }, 1000); line('orbit', r.S);
  const bad = saves().filter(([, S]) => sources(S).off > 1e-6); out.push(bad.length ? `THE SHARES DO NOT ADD UP in ${bad.length} test saves: ${bad.map(x => x[0]).join(', ')}` : `the shares add up in all ${saves().length} test saves`); return out;
}

/* ----- without each thing in turn ----- */
const LISTS = {memories:R.MEMORY.filter(x => !x.open), roots:R.GRAFTS, bark:R.BARK, studies:R.STUDIES, husks:R.HUSKS, core:R.CORE, posts:R.POSTS};
const things = () => Object.entries(LISTS).flatMap(([k, l]) => l.map(x => `${k}.${x.id}`));
// Takes these out of the loaded rules: they can never be bought, placed or manned. Only in a process of its own, there is no way back
function leaveOut(ids){
  for (const one of ids) {
    const [kind, id] = one.split('.'), x = (LISTS[kind] || []).find(x => x.id === id); if (!x) throw Error('nothing is called ' + one);
    if (kind === 'core' || kind === 'posts') { x.sec = 99; continue; }
    for (let i = 0; i <= x.max; i++) R.lvl(x.id, i);   // what its levels give is worked out from its last one, so before that goes
    x.max = 0; delete x.more; for (const m of R.MEMORY) if (m.req && m.req[0] === id) m.req = null;   // memories that hang on it open without it
  }
}
const TICKS = [0, 2000, 4000];   // three head starts, a few ms apart: how far they differ is the noise
function without(ids, heads){ leaveOut(ids); const posts = ids.length === R.POSTS.length && ids.every(x => x.startsWith('posts.')); return heads.map(head => watchPlay('open', {...how('open'), head}, S => { if (posts) S.lock = 'gardens'; }, 1000).orbit); }   // without any post K-7s have nowhere to go, so they wait, as under the old ward-lock
const mean = l => l.some(x => x == null) ? Infinity : l.reduce((a, x) => a + x, 0) / l.length;
function withoutTable(rows){   // rows: [name, orbit of each run]
  const base = mean(rows[0][1]), l = rows.slice(1).map(([n, t]) => [n, mean(t), t]).sort((a, b) => a[1] - b[1]);
  return [`WITHOUT each in turn: hours to orbit, always open. With everything ${h2(base)} (${rows[0][1].map(h2).join(' ')})`, ...l.map(([n, m, t]) => `  ${pad(n, 24)} ${m === Infinity ? 'not within 120 h' : `${num(h2(m), 6)}  ${num((m >= base ? '+' : '') + ((m - base) / 6e4).toFixed(0), 5)} min   ${t.length > 1 ? t.map(h2).join(' ') : 'one run'}`}`)];
}

/* ----- side by side ----- */
const JOBS = {fights, sourcesTable, first, without};
function pool(jobs){   // [name, arguments ...], each in a process of its own, as many at once as there are cores, at most four
  const res = []; let k = 0;
  return Promise.all(Array.from({length:Math.min(4, os.cpus().length, jobs.length)}, async () => { while (k < jobs.length) { const i = k++; res[i] = await new Promise((ok, no) => { let got = false; const p = fork(__filename, ['job', JSON.stringify(jobs[i])]); p.on('message', x => { got = true; ok(x.r); }); p.on('close', c => { if (!got) no(Error(`${JSON.stringify(jobs[i])} broke off (${c})`)); }); }); } })).then(() => res);
}
async function main(which){
  const t0 = Date.now(), all = Object.keys(TABLES), l = which ? [which] : all; if (l.some(x => !TABLES[x])) { console.error(`Which table? ${all.join(', ')}, or none for all four`); process.exitCode = 2; return; }
  console.log(`Balance of ${R.BUILD}`); for (const x of l) { const t = Date.now(); (await TABLES[x]()).forEach(s => console.log(s)); console.log(`(${((Date.now() - t) / 1000).toFixed(0)} s)\n`); }
  if (l.length > 1) console.log(`all together ${((Date.now() - t0) / 1000).toFixed(0)} s`);
}
const TABLES = {
  fights:async () => (await pool([['fights']]))[0],
  firsts:async () => firstsTable(await pool(Object.keys(WAYS).map(w => ['first', w]))),
  sources:async () => (await pool([['sourcesTable']]))[0],
  without:async () => {   // the whole systems first: they take longest
    const jobs = [['with everything', [], TICKS], ...Object.entries(LISTS).map(([k, l]) => ['ALL ' + k, l.map(x => `${k}.${x.id}`), [0]]), ...things().map(x => [x, [x], TICKS])], r = await pool(jobs.map(j => ['without', j[1], j[2]]));
    return withoutTable(jobs.map((j, i) => [j[0], r[i]]));
  },
};
module.exports = {layouts, fight, first, gap, there, watchPlay, how, factors, sources, saves, things, leaveOut, without, withoutTable, LISTS, TABLES};
if (require.main === module) { if (process.argv[2] === 'job') { const [f, ...a] = JSON.parse(process.argv[3]); process.send({r:JOBS[f](...a)}, () => process.exit(0)); } else main(process.argv[2]).catch(e => { console.error(e.message); process.exitCode = 1; }); }
