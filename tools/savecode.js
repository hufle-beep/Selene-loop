// The part of js/app.js that keeps saves, run in plain Node: the real code, with a made-up storage, clock, locks between tabs and pop-ups. No browser, a few milliseconds a game (0.100.0).
// world() for the code as it is, world(src) for another text of js/app.js (tools/mutateapp.js plants its faults that way). What is right stands in tests/savecases.js.
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(root, f), 'utf8'), APP = read('js/app.js'), FROM = '/* ----- saves ----- */', TO = '/* ----- pop-ups ----- */';
const RULES = new vm.Script(read('js/rules.js') + '\n' + read('js/story.js'), {filename:'rules'}), T0 = 1.8e12;   // T0: the moment every world begins
// What the rest of the screen does for this part, as little of it as it asks for. gone: time away is taken as played at once, and saved
const REST = `const dlgEl = {open:false, close(){ this.open = false; }}, $ = () => dlgEl, dlgQ = []; let dlgAct = null, spending = false, key = {}, useNext = 0, trialWas = '', chap = '', logPage = '', pin = '', updTxt = OUT.updTxt; const APP = OUT.app;
  const say = d => { dlgEl.open = true; OUT.said.push(d); }, go = (...a) => OUT.did.push('go ' + a.join(' ')), toast = t => OUT.did.push('toast ' + t), draw = () => {}, gone = ms => { OUT.did.push('away ' + ms); S.at = Date.now(); save(); };
  const told0 = new Set(), featSeen = {}, usedUp = () => {}, readTales = () => {}, readOff = () => {}, faqLook = () => {}, readSeen = fresh => { if (fresh) OUT.did.push('new game'); }, ACT = {updget(){ OUT.did.push('update'); }};`;
const GIVE = ['read', 'copies', 'readSlot', 'save', 'sameGame', 'played', 'keepBefore', 'swap', 'open', 'ago', 'names', 'stop', 'guard', 'part', 'listCopies', 'lookAt', 'load', 'sure', 'answered', 'written', 'elsewhere', 'signed'];
const one = (src, start) => { const l = src.split('\n').find(l => l.startsWith(start)); if (!l) throw Error('js/app.js has lost the line ' + start); return l; }, made = new Map();
function code(src){
  if (made.has(src)) return made.get(src); const a = src.indexOf('const esc ='), b = src.indexOf('/* ----- settings'), from = src.indexOf(FROM), to = src.indexOf(TO); if (a < 0 || b < a || from < b || to < from) throw Error('js/app.js has lost the headings around the part that keeps saves');
  const s = new vm.Script(`{ ${src.slice(a, b)}\n${REST}\n${one(src, 'const hrs =')}\n${src.slice(from, to)}\n;OUT.game = {${GIVE}, get S(){ return S; }, set S(x){ S = x; }, get slot(){ return slot; }, get halted(){ return halted; }, get late(){ return late; }, get asking(){ return !!asking; }, get waits(){ return !!tapped; }, get known(){ return known; }, get feats(){ return {n:featSeen.n, home:featSeen.home}; }, set tapped(f){ tapped = f; }, set spending(x){ spending = x; }, set last(x){ last = x; }, dlg:dlgEl}; }`, {filename:'saves'});
  if (made.size > 1) made.clear(); made.set(src, s); return s;
}
// o: {app: inside the app, locks: false for an older browser, 'refused' for one that gives none, updTxt, store: {key: text}, noRead, noWrite: patterns of keys that fail}
function world(src = APP, o = {}){
  let now = T0; const timers = [], w = {store:new Map(Object.entries(o.store || {})), said:[], did:[], bars:[], reports:[], texts:[], noRead:o.noRead || null, noWrite:o.noWrite || null, updTxt:o.updTxt || '', app:!!o.app, locks:null, refuse:false};
  class Clock extends Date { constructor(...a){ super(...(a.length ? a : [now])); } static now(){ return now; } }
  let id = 0; const math = Object.create(Math); for (const k of Object.getOwnPropertyNames(Math)) math[k] = Math[k]; math.random = () => (++id) / 1000;   // the names of the locks
  // me: this page, as the browser names it. rob: another page takes a lock, and this one hears of it, or not yet
  const held = [], L = w.locks = {held, wait:null, fail:o.locks === 'refused', request(name, opt, f){ if (L.fail) return Promise.reject(Object.assign(Error('refused'), {name:'SecurityError'})); if (typeof opt === 'function') f = opt; else for (let i = held.length; i--;) if (held[i].name === name) held.splice(i, 1); let no; const p = new Promise((a, b) => { no = b; }); held.push({name, clientId:'me', no}); f(); return p; },
    query(){ if (L.fail) return Promise.reject(Error('no answer')); const say = () => ({held:held.slice()}); return L.wait ? new Promise(r => L.wait.push(() => r(say()))) : Promise.resolve(say()); },
    rob(key, hears, why = 'AbortError'){ const i = held.findIndex(x => x.name === key), was = held.splice(i, 1)[0]; held.push({name:key, clientId:'other'}); if (hears) was.no(Object.assign(Error('stolen'), {name:why})); return was; }};
  const c = w.c = vm.createContext({OUT:w, Date:Clock, Math:math, performance:{now:() => now - T0}, navigator:o.locks === false ? {} : {locks:L}, location:{reload(){ w.did.push('reload'); }}, console:{log(){}, error(){}}, setTimeout(f, ms){ timers.push([now + ms, f]); },
    localStorage:{getItem(k){ if (w.noRead && w.noRead.test(k)) throw Error('unreadable'); return w.store.has(k) ? w.store.get(k) : null; }, setItem(k, v){ if (w.noWrite && w.noWrite.test(k)) throw Error('full'); w.store.set(k, String(v)); }, removeItem(k){ w.store.delete(k); }},
    FAULT:{slot:0, show(what, text, b){ w.bars.push({what, text, b}); }, hide(what){ w.bars = w.bars.filter(x => x.what !== what); }, report(m, more){ w.reports.push([m, more]); }, copy(t, done){ w.texts.push(t); done(!w.refuse); }}});
  RULES.runInContext(c); code(src).runInContext(c);
  w.tick = ms => { now += ms; for (const t of timers.splice(0).sort((a, b) => a[0] - b[0])) if (t[0] <= now) t[1](); else timers.push(t); };
  w.settle = () => new Promise(r => setImmediate(r));   // every answer that is under way arrives
  w.run = t => vm.runInContext(t, c);
  Object.defineProperties(w, {now:{get:() => now}, dlg:{get:() => { const d = w.said.at(-1); return d && {h:d.h, x:typeof d.x === 'function' ? d.x() : d.x, b:(d.b || []).map(b => b[0]), raw:d}; }}});
  w.press = t => { const d = w.said.at(-1), b = (d.b || []).find(b => b[0].startsWith(t)); if (!b) throw Error(`no button ${t} on ${d.h}: ${(d.b || []).map(b => b[0])}`); w.game.dlg.open = false; if (b[1]) b[1](); };
  return w;
}
const game = (name, f) => { const d = JSON.parse(read(`tests/fixtures/${name}.json`)); d.at = T0 - 1000; if (f) f(d); return JSON.stringify(d); };   // a fixture, last played a second ago
module.exports = {world, game, T0, APP};
