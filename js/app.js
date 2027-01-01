/* Screen, input and saving. The rules live in the logic script; this one only calls them. */
'use strict';
{
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const K = {slot:i => 'seleneloop.slot.' + i, bak:i => 'seleneloop.bak.' + i, bad:i => 'seleneloop.damaged.' + i, cur:'seleneloop.cur', set:'seleneloop.set',
  copy:(i, n) => 'seleneloop.copy.' + i + '.' + n, before:(i, n) => 'seleneloop.before.' + i + '.' + n, bad2:i => 'seleneloop.damaged2.' + i,   // since 0.31.0
  tales:i => 'seleneloop.tales.' + i,   // since 0.65.0: the stories of a slot that nobody has read yet
  seen:i => 'seleneloop.seen.' + i,   // since 0.86.0: what a slot has ever had, and what of it nobody has looked at yet
  faq:'seleneloop.faq',   // since 0.85.0: which questions of the FAQ this device knows, and which of them nobody has opened yet
  off:i => 'seleneloop.off.' + i,   // since 0.116.0: when a slot was last copied off this device
  pin:i => 'seleneloop.pin.' + i,   // since 0.116.0: the feat a slot keeps in sight at the top
  tune:'seleneloop.tune'};   // since 0.114.0: which tune of the music played last, and at which place
let storeOk = true, unread = false;   // unread: a read has failed since this was last set to false, which is something else than nothing being there
const get = k => { try { return localStorage.getItem(k); } catch (e) { storeOk = false; unread = true; return null; } };
const write = (k, v) => { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }, put = (k, v) => { const ok = write(k, v); if (!ok) storeOk = false; return ok; };
const drop = k => { try { localStorage.removeItem(k); } catch (e) { storeOk = false; } };
const parse = t => { try { return JSON.parse(t); } catch (e) { return null; } };

/* ----- settings (this device, all slots) ----- */
const VOLS = Array.from({length:10}, (_, i) => String(i * 10 + 10));   // how loud, in percent: svol for the sounds, mvol for the music. Off is the switch
const OPT = {num:['names', 'sci'], amt:['1', '10', 'max'], story:['pop', 'log'], away:['no', 'five', 'all'], size:['s', 'm', 'l'], view:['100', '90', '80', '70', '60'], motion:['on', 'off'], gone:['ask', 'keep', 'now'], ask:['on', 'off'], upd:['on', 'off'], sound:['on', 'off'], sstory:['on', 'off'], sfeat:['on', 'off'], music:['on', 'off'], svol:VOLS, mvol:VOLS, hid:['on', 'off'], fast:['on', 'off']};   // hid: the hidden switch shows, fast: it is on (0.102.0)
const SET = {num:'names', amt:'1', story:'pop', away:'five', size:'m', view:'100', motion:'on', gone:'ask', ask:'on', upd:'on', sound:'off', sstory:'on', sfeat:'on', music:'off', svol:'100', mvol:'50', hid:'off', fast:'off'};
{ const o = parse(get(K.set)) || {}; for (const k in OPT) if (OPT[k].includes(o[k])) SET[k] = o[k]; if (/^\d+(\.\d+){1,2}$/.test(o.news)) SET.news = o.news; }   // news: the build whose news this device has seen (0.66.0)
// How large everything shows, pictures too (0.80.0). --z is for the few lengths in the style sheets that go by the window, which zoom would shrink a second time
const ZOOMS = CSS.supports('zoom', '0.6'), scale = () => ZOOMS ? SET.view / 100 : 1, scrolledBy = () => scrollY / scale();   // an old browser that can't gets no choice. scrolledBy: in the lengths of the page, like its styles
function showSize(){ const e = document.documentElement.style, z = scale(); if (z === 1) { e.zoom = ''; e.removeProperty('--z'); } else { e.zoom = z; e.setProperty('--z', z); } }
function resized(v){ const at = () => { const b = document.querySelector(`[data-act=set][data-id=view][data-v="${v}"]`); return b ? b.getBoundingClientRect().top : 0; }, was = at(); return () => { draw(); scrollBy(0, at() - was); }; }   // the button just tapped stays under the finger
function applySet(){ NOTATION = SET.num; freePace(SET.hid === 'on' && SET.fast === 'on', S); document.documentElement.dataset.size = SET.size; document.documentElement.dataset.motion = SET.motion; showSize(); }

/* ----- what is new (0.66.0): the newest five builds under More, What is new, and a dot at More until that page has been opened ----- */
// Newest first, one to three short lines each, for whoever plays. A line about something that may still be closed names the section it comes with, and is shown only once that has been reached. A build with no line to show is left out; and the dot comes only with a line to show
const OPEN = (...ids) => m => ids.every(id => roundOpen({tries:m.tries || {}}, id)), TOLD = id => m => m.log.includes(id);   // what a line waits for beyond its section: all these turnings open, or a story told
const NEWS = [
  {v:'0.118.0', x:[['On Tessaly a row can be begun at any time. Each seed is paid for when its turn comes.', 11], ['Homes stand in five rows, one for each year.', 11], ['Each finished home helps the one thing of its row.', 11]]},
  {v:'0.117.0', x:[['Each of the first five stray turnings tells two more stories on the way.', 11], ['When WARDEN\u2019s page opens and at the first return.', 11], ['Those already won have theirs in the Log.', 11]]},
  {v:'0.116.0', x:[['A feat can be pinned under Growths. It then stands at the top with its progress.'], ['After 7 days without a copy of the save, More has a dot and the Saves page says so.']]},
  {v:'0.115.0', x:[['Automations are earned by hand in the five stray turnings with half of a part left.', 11], ['Once all five are won, each later turning begins with them at their first level.', 11], ['Further levels are still bought in there with sap, from the first return on.', 11]]},
  {v:'0.114.0', x:[['The music has a tune for each part of the way, and they take turns.']]}
];
const laterThan = (a, b) => { const x = a.split('.'), y = b.split('.'); for (let i = 0; i < 3; i++) if ((+x[i] || 0) !== (+y[i] || 0)) return (+x[i] || 0) > (+y[i] || 0); return false; };
let newsFrom = BUILD;   // what is later than this is marked New for as long as the page stays open
// Asked once at the start, before the game is opened and saved again. A device that has not kept a mark yet goes by the build that wrote its save (none before 0.62.1); with no game at all there is nothing to compare with
function newsStart(){
  const raw = SET.news ? '' : get(K.slot(slot)), by = raw && (parse(raw) || {}).by;
  newsFrom = SET.news || (raw ? /^\d+(\.\d+){1,2}$/.test(by) ? by : '0' : BUILD);
  if (!SET.news && !unread) { SET.news = newsFrom; put(K.set, JSON.stringify(SET)); }
}
const newsLines = b => { const m = mainOf(S), far = coreSeen(m) + (m.log.includes('orbit') ? 1 : 0); return b.x.filter(l => !(l[1] > far) && (!l[2] || l[2](m))); };   // a line on something not reached yet waits, one numbered 11 for orbit (the log, because a game laid away has no `told`), and one with a third entry until that holds (0.99.0)
const newsSince = v => NEWS.some(b => laterThan(b.v, v) && newsLines(b).length), newsDot = () => newsSince(SET.news || BUILD);   // no dot for a list that would show nothing new (0.74.0)
function newsSeen(){ if (laterThan(BUILD, SET.news || BUILD)) { SET.news = BUILD; put(K.set, JSON.stringify(SET)); } }
function newsHtml(){
  const late = b => laterThan(b.v, newsFrom);
  return `<div id="news">${NEWS.map(b => [b, newsLines(b)]).filter(([, x]) => x.length).map(([b, x]) => `<h3>Build ${b.v}${late(b) ? ' <i>New</i>' : ''}</h3><ul>${x.map(l => `<li>${l[0]}</li>`).join('')}</ul>`).join('')}</div>`;
}

/* ----- sounds (0.58.0): a return made by hand, a story moment that stops the game, a feat. Since 0.67.0 also a time through the Eddy, a won ground of the Watch, every tenth step of the fire, and a ring once it has been quiet for long ----- */
// Off until switched on, and nothing is fetched before that. Web Audio leaves the music of other apps alone, and it rests between two sounds, for the battery
const SOUND = {feat:'sounds/feat.mp3', story:'sounds/story.mp3', ret:'sounds/return.mp3', eddy:'sounds/eddy.mp3', ground:'sounds/ground.mp3', fire:'sounds/fire.mp3', ring:'sounds/ring.mp3'}, RANK = ['ring', 'feat', 'fire', 'ground', 'eddy', 'story', 'ret'], SOUND_LATE = 1000, QUIET = 600000;
let AC = null, heard = {}, loading = null, playing = null, till = 0, wish = '', quiet = 0;   // quiet: since when nothing has sounded
// Fetches them all and makes them ready. Called at a tap, because a browser lets a page make sounds only after one
function soundReady(){
  if (SET.sound !== 'on' || AC || !window.AudioContext) return;
  try { AC = new AudioContext(); } catch (e) { return; }
  loading = Promise.all(Object.keys(SOUND).map(k => fetch(SOUND[k]).then(r => r.arrayBuffer()).then(b => AC.decodeAudioData(b)).then(b => { heard[k] = b; }).catch(() => {}))).then(hush);   // no sound is no fault: the game goes on without
}
const LOUD_STEP = 2.4, steps = n => Math.pow(10, n / 10 * LOUD_STEP / 20), soundVol = () => steps(SET.svol - 100), musicVol = () => steps(SET.mvol - 50);   // dB for each step of a slider, the same for all, so that each is heard alike (0.101.0). Before it was the square: as loud at 100 and at 50, but nearly silent at 10. The sounds are as loud as their files at 100, the music as loud as it was made for at 50
const sounding = () => performance.now() < till, hush = () => { if (!sounding() && !wish) AC.suspend().catch(() => {}); };
// Never two at once: of those asked for together the highest in RANK is heard, and one asked for while another sounds is left out
function sound(k){
  if (SET.sound !== 'on' || k === 'feat' && SET.sfeat === 'off' || k === 'story' && SET.sstory === 'off' || document.hidden || !AC || sounding()) return;
  const first = !wish, t = performance.now(); if (RANK.indexOf(k) > RANK.indexOf(wish)) wish = k;
  if (first) Promise.all([loading, AC.resume()]).then(() => {
    const b = heard[wish]; wish = ''; if (!b || SET.sound !== 'on' || document.hidden || performance.now() - t > SOUND_LATE) return hush();   // the browser has waited for a tap: too late for this one
    if (playing) playing.disconnect();   // a call has cut it short
    const n = playing = AC.createBufferSource(); n.buffer = b; const g = AC.createGain(); g.gain.value = soundVol(); n.connect(g).connect(AC.destination); n.onended = () => { if (playing === n) till = 0; hush(); }; quiet = till = performance.now() + b.duration * 1000; n.start();   // the end can come a little before till
  }).catch(() => { wish = ''; });
}
/* ----- music (0.68.0): one loop of 2 min 14, two rounds of it, then five quiet minutes. Since 0.114.0 a loop for each place on the way ----- */
// Off until switched on, and not fetched before that, so the offline list leaves it out. It has a sound part of its own: that one rests in the pauses and while the page is hidden, and is given back when the music is switched off
// Owner's pick of 0.114.0: a new place begins with its own tune, and after that the tunes of its act take turns. In a new place for `stay`, the tune of the old one fades out and that of the new one begins, also in a pause; so the Eddy, which carries her through several places in seconds, changes nothing
const MUSIC = {f:{leaves:'sounds/leaves.mp3', current:'sounds/current.mp3', dark:'sounds/dark.mp3', watch:'sounds/watch.mp3', morning:'sounds/morning.mp3', build:'sounds/build.mp3', wild:'sounds/wild.mp3'},
  acts:[['leaves'], ['current', 'dark', 'watch'], ['morning', 'build', 'wild']], rounds:2, rest:300000, loud:.2, fade:4, stay:60000};
let MC = null, vol = null, tune = null, tuneName = '', air = null, airAt = 0, missed = -1e9;   // tune: the loop, ready to play, and tuneName: which one; only one is held at a time (47 MB). air: what plays now. airAt: when the pause ends. missed: when a file last did not come
let tuneComes = false, airFades = false, tunePlace = '', tuneSince = 0;   // tuneComes: a file is on its way. airFades: what plays is on its way out. tunePlace: the place she is in, by its tune, and since when
let tunePlayed = parse(get(K.tune)); if (!tunePlayed || typeof tunePlayed !== 'object') tunePlayed = {};   // at: the last place whose tune has had its turn; last: the tune that played last
// The tune that belongs to where she is. In orbit before the landing the Long Current, on a site that is whole the first morning
const tuneOf = S => !S || S.sec <= ACT1 ? 'leaves' : S.sec < TESSALY ? S.sec === ACT1 + 1 ? 'current' : S.sec < WATCH ? 'dark' : 'watch' : !landed(S) ? 'current' : S.site.y === 1 || siteDone(S) ? 'morning' : S.site.y < 4 ? 'build' : 'wild';
function tuneNext(at){ const a = MUSIC.acts.find(x => x.includes(at)), i = a.indexOf(tunePlayed.last); return tunePlayed.at !== at || i < 0 ? at : a[(i + 1) % a.length]; }
function tuneKeep(at, last){ if (tunePlayed.at === at && tunePlayed.last === last) return; tunePlayed = {at, last}; put(K.tune, JSON.stringify(tunePlayed)); }
function musicReady(){   // at a tap, like soundReady; a tap also wakes music that a call has stopped
  if (SET.music !== 'on') return musicOff(); if (MC) return void musicStep(); if (!window.AudioContext || performance.now() - missed < 60000) return;
  let c; try { c = MC = new AudioContext(); } catch (e) { return; }
  vol = c.createGain(); vol.gain.value = musicVol(); vol.connect(c.destination);
  airAt = 0; musicStep();
}
function musicLoad(k){
  const c = MC; tune = null; tuneName = k; tuneComes = true;
  fetch(MUSIC.f[k]).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(b => c.decodeAudioData(b)).then(b => { if (MC === c) { tune = b; tuneComes = false; musicStep(); } }).catch(() => { if (MC === c) { musicOff(); missed = performance.now(); } });   // no music is no fault
}
function musicOff(){ if (!MC) return; const c = MC; MC = vol = tune = air = null; tuneName = tunePlace = ''; tuneComes = airFades = false; c.close().catch(() => {}); }
// Looks every second whether it should play, change or rest. A hidden page stops its clock, and it goes on from there
function musicStep(){
  if (!MC) return; const c = MC, now = performance.now(), at = tuneOf(S);
  if (document.hidden) { if (c.state === 'running') c.suspend().catch(() => {}); return; }
  if (at !== tunePlace) { tunePlace = at; tuneSince = now; }
  const moved = tunePlayed.at !== at && now - tuneSince >= MUSIC.stay;
  if (air) {
    if (c.state !== 'running') c.resume().catch(() => {}); if (!moved || airFades) return;
    if (tunePlayed.last === at) return tuneKeep(at, at);   // it plays already, in its turn
    const v = air.out.gain, t = c.currentTime; airFades = true; v.cancelScheduledValues(t); v.setValueAtTime(v.value, t); v.linearRampToValueAtTime(0, t + MUSIC.fade); air.stop(t + MUSIC.fade); return;
  }
  if (now < airAt && !(moved && tunePlayed.last !== at)) { if (c.state === 'running') c.suspend().catch(() => {}); return; }
  if (tuneComes) return; if (!tune || tuneName !== tuneNext(at)) return musicLoad(tuneNext(at));
  if (c.state !== 'running') c.resume().catch(() => {});
  const n = c.createBufferSource(), g = c.createGain(), t = c.currentTime + .05, end = t + MUSIC.rounds * tune.duration, v = g.gain;
  v.setValueAtTime(0, t); v.linearRampToValueAtTime(MUSIC.loud, t + MUSIC.fade); v.setValueAtTime(MUSIC.loud, end - MUSIC.fade); v.linearRampToValueAtTime(0, end);
  n.buffer = tune; n.loop = true; n.out = g; n.connect(g).connect(vol); n.onended = () => { if (air === n) { g.disconnect(); air = null; airFades = false; airAt = performance.now() + MUSIC.rest; musicStep(); } }; air = n; n.start(t); n.stop(end);
  tuneKeep(at, tuneName);
}
function setVol(k, v){   // while the slider is drawn: the page stays as it is, or the slider would be gone from under the finger
  SET[k] = OPT[k].includes(v) ? v : SET[k]; put(K.set, JSON.stringify(SET)); if (k === 'mvol' && vol) vol.gain.setTargetAtTime(musicVol(), MC.currentTime, .05);
  const e = $(k), t = `${SET[k]}%`; if (e) { e.setAttribute('aria-valuetext', t); $(k + 't').textContent = t; }
}
// The line under the switch: what is still closed stays unnamed
function soundText(){
  const far = coreSeen(mainOf(S)), l = [...(SET.sstory === 'on' ? ['a story pop-up'] : []), ...(SET.sfeat === 'on' ? ['a feat'] : []), ...(retOpen(S) || S.returns ? ['a return made by hand'] : []), ...(far >= 5 ? ['every tenth step of the fire'] : []), ...(far >= WINTER ? ['a time through the Eddy'] : []), ...(far >= WATCH ? ['a ground won on the Watch'] : [])];
  return `${l.length ? `Soft sounds for ${l.join(', ').replace(/, ([^,]*)$/, ' and $1')}. After ten quiet minutes also for a ring that closes.` : 'A soft sound for a ring that closes, after ten quiet minutes.'}${autoRetOpen(S) ? ' Returns she makes by herself stay silent.' : ''}`;
}
// What has happened since the last look and has a sound of its own (0.67.0). After time away, or with another game open, it only takes note: the report tells of that time
let heard0 = null;
function heed(){
  const w = heard0, n = heard0 = {S, trial:S.trial, eddy:S.winters, ground:S.fight.g, fire:Math.floor((S.fire + S.blaze) / 10), ring:rings(S)};
  if (!w || w.S !== S || w.trial !== S.trial) { quiet = Math.max(quiet, performance.now()); return; }
  for (const k of ['eddy', 'ground', 'fire']) if (n[k] > w[k]) sound(k);
  if (n.ring > w.ring && performance.now() - quiet >= QUIET) sound('ring');
}

/* ----- saves ----- */
let selR = {};   // the tab chosen on a card of stray turnings (0.82.0); without one a card shows the first not won yet
let slot = Math.min(3, Math.max(1, +get(K.cur) || 1)), S, last = Date.now(), halted = false, busy = false, kept = [], copyOk = true, late = false, blind = unread, known = null;   // known: the slot's text as this page last read or wrote it. blind: which slot was played last could not be read either
const BEFORE = [0, 1, 2];   // how many replaced games a slot keeps
// Every text a slot has, besides the game itself, the newest first: {name, raw, s (the game in it, or null), bad (broken numbers), newer, at}
// err: the rules themselves failed on it, which says nothing against the text
function read(raw, name){ const o = parse(raw); let s = null, err = null; try { s = fromSave(o); } catch (e) { err = e; } return {name, raw, s, err, bad:s ? holes(o) : [], newer:newerSave(o), v:o && o.v, at:s ? s.at : newerSave(o) && o.at > 0 ? +o.at : 0}; }
function copies(i){
  const list = [...BEFORE.map(n => [K.before(i, n), 'Before a change of game']), ...COPY_AGE.map((x, n) => [K.copy(i, n), '']), [K.bak(i), 'When the slot was last opened']], seen = new Set(), out = [];
  for (const [k, name] of list) { const raw = get(k); if (raw && !seen.has(raw)) { seen.add(raw); out.push(read(raw, name)); } }
  return out.sort((a, b) => b.at - a.at);
}
const aside = i => [K.bad(i), K.bad2(i)].map(get).filter(Boolean).map(raw => { const r = read(raw, 'Damaged save, set aside'); if (r.newer) r.name = 'Set aside'; return r; });
function setAside(i, raw){ unread = false; const was = get(K.bad(i)); if (unread) return false; if (was && was !== raw) put(K.bad2(i), was); return put(K.bad(i), raw); }   // the last two are kept
function readSlot(i, anyway){   // {S, how}: how = ok, copy (the save was damaged or gone, a safety copy took its place), holes (no copy either, so broken numbers are 0), damaged (nothing usable), newer (from a later version), full (damaged, and no room to set it aside), fault (the rules fail on it, so it is left as it is), unread (the browser didn't hand it over), empty
  unread = blind && !anyway; const raw = get(K.slot(i)), r = raw && read(raw); if (r && r.newer) return {S:null, how:'newer', v:r.v}; if (r && r.err) return {S:null, how:'fault', err:r.err, raw};
  if (r && r.s && !r.bad.length) { late = blind = false; return {S:r.s, how:'ok', raw}; }
  const all = unread ? [] : copies(i); late = unread && !!anyway; if (unread && !anyway) return {S:null, how:'unread'}; blind = false;   // also when only the copies can't be read: they may be all there is
  const c = all.find(x => x.newer || x.s && !x.bad.length), bad = r ? r.bad : []; if (c && c.newer) return {S:null, how:'newer', v:c.v, raw:c.raw}; const f = !c && all.find(x => x.err); if (f) return {S:null, how:'fault', err:f.err, raw:f.raw};
  const safe = raw ? setAside(i, raw) : false; if (raw && !safe && !anyway) return {S:null, how:'full', raw};   // a damaged save is kept aside, never thrown away
  return c ? {S:c.s, how:'copy', at:c.at, bad, safe} : r && r.s ? {S:r.s, how:'holes', bad, safe} : {S:null, how:raw ? 'damaged' : 'empty', safe};
}
const names = bad => `${bad.slice(0, 3).join(', ')}${bad.length > 3 ? ` and ${bad.length - 3} more` : ''}`;
// at is the moment played up to, also while the page is hidden; what a catch-up still has to play is in the save too (S.run). Says whether the game is saved.
function save(){
  if (halted || !S || !sure()) return false; if (!late) { unread = false; const now = get(K.slot(slot)); if (unread) { noRoom(); return false; } if (now && now !== known) { written(); return false; } }   // another page has played this slot on, and its message never came: the newer game stays
  S.at = last; const bad = holes(S); if (bad.length) { stop(bad); return false; }
  let found = null; if (late) { unread = false; const w = get(K.slot(slot)); copies(slot); if (unread || w && !keepBefore(w)) { noRoom(); return false; } late = false; found = w; }   // begun without the save: nothing is written until it can be read again, and kept
  const t = spending && S.run ? asStored() : signed(S); storeOk = true; if (!put(K.slot(slot), t)) { noRoom(); return false; } known = t;
  FAULT.hide('store'); put(K.cur, String(slot)); keepCopy(t); if (found) lookAt(read(found, 'Before a change of game'), null); return true;
}
// While stored time is used at once, the save holds what is left of it as stored: closed in between, the rest waits there. Taken for time away, it would run on without a stop
function asStored(){ const r = S.run, b = S.bank; S.bank += r; S.run = 0; try { return signed(S); } finally { S.run = r; S.bank = b; } }
function noRoom(){ FAULT.show('store', 'The game can\u2019t save on this device right now. Copy the save and keep the text before closing the game.', [['Copy the save', () => signed(S)]]); }
// The safety copies, one after the other from the oldest, so that a write that fails loses nothing.
// A copy written by a later version of the game can't be judged here, and going back to an older build pushed it out within about two hours. So the newest such copy goes to the last place and stays there, and the timed copies go on in the others (0.113.0).
// Once that version is back it is a copy like any other again. The games replaced by hand are never touched for it
function keepCopy(t){
  const end = COPY_AGE.length - 1; let n = copyShift(S.at, kept), far = -1; if (!n) return; copyOk = true; unread = false;
  const list = COPY_AGE.map((x, j) => get(K.copy(slot, j))), at = list.map(x => { const o = parse(x); return newerSave(o) ? +o.at || 0 : -1; }); if (unread) { copyOk = false; return; }
  at.forEach((x, j) => { if (x >= 0 && (far < 0 || x >= at[far])) far = j; });
  if (far >= 0) { if (far < end) { if (!write(K.copy(slot, end), list[far])) { copyOk = false; return; } kept[end] = at[far]; } n = Math.min(n, end); }
  for (let j = n - 1; j >= 0; j--) { const x = j ? list[j - 1] : t; if (!x) continue; if (!write(K.copy(slot, j), x)) { copyOk = false; return; } kept[j] = j ? kept[j - 1] : S.at; }
}
// Two states of one game share a return they both remember
const sameGame = (x, y) => { const a = mainOf(x), b = mainOf(y); return a.hist.some(x => b.hist.some(y => x.ms === y.ms && x.sap * (sapU(a) / SAP_BIG) === y.sap * (sapU(b) / SAP_BIG) && x.n === y.n)); };
// Time played in a game and in its challenges, the one under way too: a game that rests stands still, and yet the challenge beside it grows
const played = s => { const m = mainOf(s), c = s.trial ? s : s.beside[0], t = m.tries || {}; return m.ms + (c ? c.ms : 0) + Object.keys(t).reduce((n, k) => n + t[k].n * t[k].ms, 0); };
// A game that is about to be replaced. With every place taken, an earlier state of a game that is kept further on makes room, or else the one that has grown for the
// least time, so neither a row of short games nor one long game again and again can push out another
function keepBefore(t){
  unread = false; const all = BEFORE.map(n => get(K.before(slot, n))); if (unread) return false; if (all.includes(t)) return true;
  const g = all.map(x => x && read(x)), me = read(t).s, age = played, over = (s, j) => (me && age(s) <= age(me) && sameGame(s, me)) || g.some((o, i) => i !== j && o && o.s && (age(s) < age(o.s) || age(s) === age(o.s) && j < i) && sameGame(s, o.s));
  const worth = g.map((r, j) => !r ? -2 : r.newer || r.err ? Infinity : !r.s || over(r.s, j) ? -1 : age(r.s)); const least = Math.min(...worth); return least < Infinity && write(K.before(slot, worth.indexOf(least)), t);   // three games this version can't judge: none of them goes
}
// Everything that puts another game into this slot goes through here: a text, a safety copy, or none for a new game. The game that was there is kept first, or nothing happens.
function swap(text){
  const was = halted; if (!was && !save()) { if (!halted) noSwap(); return false; }   // a broken number has stopped the game: its last good save is what stays
  unread = false; const now = get(K.slot(slot)); if (unread || (now ? !keepBefore(now) : !was)) { noSwap(); return false; }
  if (text == null) { drop(K.tales(slot)); drop(K.seen(slot)); drop(K.off(slot)); drop(K.pin(slot)); open(slot, true); return true; }
  if (!put(K.slot(slot), text)) { noSwap(); return false; }
  { const x = read(text).s; if (!(x && S && sameGame(x, S))) { drop(K.tales(slot)); drop(K.seen(slot)); drop(K.off(slot)); drop(K.pin(slot)); } }   // they belong to the game that was here, and stay for an earlier state of it
  S = null; return open(slot);   // from here on the old game must not be saved over the new one
}
function noSwap(){ say({h:'Nothing was changed', x:'<p>A copy of the game in this slot couldn\u2019t be kept on this device, so it was left as it is.</p>', b:halted ? [['Back', stopped]] : null}); }   // a game that has stopped still needs its way on
let stopped = null;   // shows again why the game stands still
function open(i, fresh, anyway){   // false when the slot can't be opened by this version
  const r = fresh ? {S:null, how:'empty'} : readSlot(i, anyway);
  if (r.how === 'newer' || r.how === 'full' || r.how === 'unread' || r.how === 'fault') { if (!S) { slot = i; S = newGame(Date.now()); halted = true; } wait(i, r); return false; }   // nothing is written: the save waits for the right version
  slot = FAULT.slot = i; halted = false; selR = {}; chap = logPage = ''; told0.clear(); known = r.raw && r.how === 'ok' ? r.raw : get(K.slot(i)); kept = COPY_AGE.map((x, n) => { const o = parse(get(K.copy(i, n))); return o ? o.at : NaN; });
  hold(i); S = r.S || newGame(Date.now()); last = Date.now();
  featSeen.S = S; featSeen.n = r.S && Object.hasOwn(parse(r.raw) || r.S, 'feats') ? S.feats.length : 0; featSeen.home = (mainOf(S).feats || []).length;   // before anything is played, so what a short absence met is told too; a game from before feats is told of all it has
  const lost = r.safe ? ' The damaged one is set aside, under Safety copies.' : '', broke = r.bad && r.bad.length ? ` Broken: ${names(r.bad)}.` : '';
  const note = {copy:`This slot\u2019s save was damaged or missing. The newest good copy was loaded. It was made ${ago(r.at)}.${broke}${lost}`, holes:`Some numbers in this slot\u2019s save were broken, and there was no good copy, so they start from 0.${broke}${lost}`, damaged:`This slot\u2019s save was damaged and there was no copy, so a new game was started.${lost}`}[r.how];
  if (r.S) put(K.bak(i), r.raw || signed(r.S));   // as it was read, before this build changes anything in it
  const away = r.S && S.at ? Math.max(0, Date.now() - S.at) : 0;
  if (!r.S && !late) drop(K.bak(i));
  key = {}; busy = false; usedUp(); useNext = 0; dlgAct = null; dlgQ.length = 0; trialWas = S.trial; if ($('dlg').open) $('dlg').close(); readTales(); readOff(); pin = get(K.pin(i)) || '';
  part(faqLook, true); part(readSeen, !r.S);
  if (note) say({h:'About this save', x:`<p>${esc(note)}</p>`});
  if (away > 0 || S.due || S.run) gone(away); else { S.at = Date.now(); save(); }
  return true;
}
const ago = at => { const ms = Date.now() - at; return !(at > 0) ? 'at an unknown time' : ms < 60000 ? 'just now' : `${hrs(ms)} ago`; };

/* ----- when the game stops to keep a save, and the safety copies ----- */
function alone(d){ dlgQ.length = 0; dlgAct = null; if ($('dlg').open) $('dlg').close(); say(d); }   // this pop-up in place of any other
const copied = (t, d) => FAULT.copy(t, ok => say(ok ? {...d, get x(){ return d.x + '<p class="dim" role="status">Copied.</p>'; }} : {h:'Copy this text', x:`<p>Copy all of this and keep it somewhere safe.</p><textarea id="out" readonly>${esc(t)}</textarea>`, b:[['Done', () => say(d)]]}));   // back to the pop-up d afterwards
function stop(bad, e){   // a broken number is never saved, and neither is a game in which the rules failed halfway (e): it stands still, and the time counts as time away once it goes on
  halted = true; const r = (unread = false, get(K.slot(slot))), lost = unread, c = r && read(r), why = e ? `${e && e.stack || e}` : `Broken numbers: ${bad.join(', ')}`;
  let t = `Selene Loop ${BUILD}\n${new Date().toISOString()}\n${why}\n`; try { t += signed(S); } catch (x) {}
  const d = {upd:true, col:true, h:'The game has stopped', get x(){ return `<p>${e ? 'The game made a mistake it can\u2019t get past. The save was not touched.' : `A number in the game broke (${esc(names(bad))}). Nothing broken was saved.`}</p><p>${c && c.s ? `The last good save was made ${ago(c.at)}.` : lost ? 'The last save can\u2019t be read right now.' : c && c.err ? 'This version of the game can\u2019t open the last save. It was left as it is.' : 'There is no earlier save in this slot.'}</p>${APP && updTxt ? `<p>${esc(updTxt)}</p>` : ''}`; },
    b:[[c || lost ? 'Go on from the last good save' : 'Start again', () => { if (open(slot)) go('grow'); }], ...(e ? newer(() => d) : []), ['Choose a safety copy', () => listCopies(stopped)], ...(c ? [['Copy the last good save', () => copied(r, d)]] : []), ['Copy the details', () => copied(t, d)], ...others(slot)]};
  stopped = () => say(d); alone(d);
}
const newer = d => APP ? [['Get the update', () => { ACT.updget(); say(d()); }]] : [['Look for a newer version', () => location.reload()]];
// Everything the player or the clock sets off runs through here. An error in the rules stops the game before the half-done state can be saved; errors while drawing never get this far (part)
function guard(f, ...a){ try { return f(...a); } catch (e) { broke(e); } }
function broke(e){ if (halted) { FAULT.report(e && e.message || e, e && e.stack); if (!$('dlg').open && stopped) part(stopped); return; }   // something in the way on failed too: back to where it began
  console.error(e); busy = false; if (!S) S = newGame(Date.now()); stop([], e); draw(); }
const part = (f, ...a) => { try { f(...a); } catch (e) { FAULT.report(e && e.message || e, e && e.stack); } };   // one thing on the screen: if it fails, the others and the game go on
// Two tabs on one slot. A tab that stood still (put to sleep by the browser, or on a computer with too much to do) can wake up and still read the old save, before it hears that another tab has played on, and
// would write over the newer game. So the tab that opens a slot takes a lock on it, and one that has stood still asks the browser whose the lock is before it plays or saves anything.
// Without locks (an older browser) it waits for the messages that are on their way. The app has only one page and never asks.
const STILL = 3000, WAIT = 1500, NO_ANSWER = 5000, LOCKS = navigator.locks && navigator.locks.query ? navigator.locks : null;
let beat = Date.now(), asking = 0, claim = null, mineAt = 0, rival = null;   // mineAt: when this page took the slot. rival: the claim that is asking about another page's save. beat: when this page last ran. asking: the number of the question that is open, 0 without one. claim: {base, own}, the names of the locks this page took
function hold(i){   // a question still open was about the slot as it was, so it ends here
  beat = mineAt = Date.now(); asking = 0; rival = null; tapped = null; if (APP || !LOCKS) return; if (claim) claim.free(); const c = claim = {base:K.slot(i), own:`${K.slot(i)}.${Math.random()}`}, till = new Promise(f => { c.free = f; });
  LOCKS.request(c.own, () => till).catch(() => {}); LOCKS.request(c.base, {steal:true}, () => till).catch(e => { if (claim === c && !halted && e && e.name === 'AbortError') elsewhere(); });   // own tells which of the lock holders this page is
}
function stood(){ const now = Date.now(), gap = Math.abs(now - beat); beat = now; return gap >= STILL; }   // whether this page has stood still since it last asked itself
function sure(){   // false while it is not known whose the slot is: nothing is played or saved then
  if (APP || halted) return true; if (stood()) ask(); return !asking;
}
let asked = 0, tapped = null;   // tapped: the last tap or key while the question was open. It counts once the answer is there (0.76.0)
function answered(){ if (asking || !tapped || !sure()) return; const f = tapped; tapped = null; f(); }
function ask(){   // whoever stands still again meanwhile asks anew, and the older answer no longer counts: see sure
  const n = asking = ++asked, c = claim, on = () => { if (asking === n) asking = 0; }, done = () => { on(); answered(); }, later = () => setTimeout(done, WAIT);
  if (!LOCKS || !c) { later(); return; }
  setTimeout(done, NO_ANSWER);   // no answer: it goes on as a browser without locks would
  LOCKS.query().then(q => { if (asking !== n) return; const me = q.held.find(x => x.name === c.own), b = q.held.find(x => x.name === c.base); if (!me) { later(); return; } on(); if (!halted && !(b && b.clientId === me.clientId)) elsewhere(); answered(); }, later);
}
// Another page has written this slot. With both opened in the same moment, that can be the last save of the one that has just lost the slot, and until 0.93.0 both stopped then. So a page that took the slot less than
// JUST ago asks whose it is: its own, and it opens the slot once more, with what the other one saved. Later on it stops at once, as ever: by then it has played on, and the other save could be the older one
const JUST = 5000;
function written(){
  const c = claim; if (APP || !LOCKS || !c || late || Math.abs(Date.now() - mineAt) >= JUST) return elsewhere(); if (rival === c) return; rival = c;
  const end = mine => { if (halted || claim !== c) return; rival = null; const t = get(K.slot(slot)); if (mine && t === known) return; const r = mine && t && Math.abs(Date.now() - mineAt) < JUST && read(t); if (r && r.s && !r.newer && !r.bad.length) guard(open, slot); else elsewhere(); };   // an answer that comes late, a slot that is empty now, or a save this build can't play on as it is: it stops
  LOCKS.query().then(q => { const me = q.held.find(x => x.name === c.own), b = q.held.find(x => x.name === c.base); end(!!me && !!b && b.clientId === me.clientId); }, () => end(false));
}
function elsewhere(){ halted = true; stopped = elsewhere; alone({h:'Open somewhere else', x:'<p>This slot is being played in another tab, so this one has stopped to keep the save safe.</p>', b:[['Play here instead', () => location.reload()]]}); }
const others = i => [1, 2, 3].filter(n => n !== i).map(n => [`${get(K.slot(n)) ? 'Play' : 'New game in'} slot ${n}`, () => { if (open(n)) go('grow'); }]);
function older(i, r){ if (slot !== i || !halted) { slot = FAULT.slot = i; S = newGame(Date.now()); halted = true; } stopped = () => wait(i, r); if (r.how === 'newer' && !setAside(i, r.raw)) return noSwap(); listCopies(stopped); }   // the newer one is set aside first, or loading another could push it out; no game that can be loaded makes room for it. The safety copies of a slot that can't be opened as it is
function wait(i, r){   // at the start the game waits here; from the Saves page the slot that is being played goes on
  const rest = [['Copy the save', () => copied(r.raw || get(K.slot(i)), d)], ...(halted ? others(i) : [[`Stay in slot ${slot}`]])];
  if (halted) stopped = () => wait(i, r);
  if (r.how === 'unread') return alone({col:true, h:'The save can\u2019t be read right now', x:`<p>${APP ? 'The phone' : 'The browser'} didn\u2019t hand over the save in slot ${i}. Nothing was changed.</p>`, b:[['Try again', () => location.reload()], ...(halted ? [] : [[`Stay in slot ${slot}`]]), ['Play a new game for now', () => { if (open(i, false, true)) go('grow'); }, 'warn']]});
  const d = r.how === 'fault' ? {upd:true, col:true, h:'This save can\u2019t be opened', get x(){ return `<p>This version of the game can\u2019t open the save in slot ${i}. The save was left as it is.</p>${APP && updTxt ? `<p>${esc(updTxt)}</p>` : ''}`; }, b:[...newer(() => d), ['Choose a safety copy', () => older(i, r)], ...rest, ['Copy the details', () => copied(`Selene Loop ${BUILD}\n${new Date().toISOString()}\n${r.err && r.err.stack || r.err}\n${r.raw}`, d)]]}
    : r.how === 'full' ? {col:true, h:'This save is damaged', x:`<p>The save in slot ${i} can\u2019t be read as it is, and there is no room on this device to set it aside. Nothing was changed. To keep it, copy it first.</p>`, b:[...rest, ['Go on without it', () => { if (open(i, false, true)) go('grow'); }, 'warn']]}
    : {upd:true, col:true, h:'This save needs a newer version', get x(){ return `<p>The save in slot ${i} was written by a later version of the game (save format ${esc(r.v)}, this one reads up to ${VERSION}). It is whole, and nothing was changed.</p>${APP && updTxt ? `<p>${esc(updTxt)}</p>` : ''}`; },
    b:[...(APP ? [['Get the update', () => { ACT.updget(); say(d); }]] : [['Look for the newer version', () => location.reload()]]), ...(r.raw && copies(i).some(c => c.s) ? [['Choose a safety copy', () => older(i, r)]] : []), ...rest]};   // r.raw: it is a copy that is newer, and the slot itself is damaged or gone
  alone(d);
}
const place = x => { try { const s = mainOf(x); return `seedling ${s.returns + 1}, ${SECTIONS[s.sec].name}${inside(x)}`; } catch (e) { return 'can\u2019t be opened right now'; } };
const inside = s => { const t = s.trial || (s.beside.length ? s.beside[0].trial : ''); return t ? `, ${s.trial ? 'in' : 'beside'} the stray turning \u201c${TI[t].name}\u201d` : ''; };
function listCopies(back){
  const list = [...copies(slot), ...aside(slot)], d = {col:true, h:`Safety copies of slot ${slot}`, x:list.length ? '<p>Choose one to see what is in it. Nothing is loaded yet.</p>' : '<p>There are none yet. The first one is made during play.</p>',
    b:[...list.map(c => [`${c.name ? c.name + (c.at ? `, ${ago(c.at)}` : '') + ': ' : ''}${c.s ? (c.name ? '' : ago(c.at) + ': ') + place(c.s) : c.newer ? 'from a newer version' : c.err ? 'can\u2019t be opened right now' : 'can\u2019t be read'}`, () => lookAt(c, () => say(d)), 'left']), ['Close', back]]};
  if (!back) d.b[d.b.length - 1].length = 1; say(d);
}
function lookAt(c, back){
  const again = {h:c.name || `Copy made ${ago(c.at)}`, x:c.s ? versus(c, 'The copy') : `<p>${c.newer ? 'This save was written by a later version of the game. This one can\u2019t open it.' : c.err ? 'This version of the game can\u2019t open this save.' : 'This text can\u2019t be read as a saved game.'} It can still be copied and kept.</p>`};
  again.b = [...(c.s ? [['Load this copy', () => load(c)]] : []), ['Copy its text', () => copied(c.raw, again)], back ? ['Back', back] : ['Keep this game']]; say(again);
}
// The game in this slot beside the one that would take its place
function versus(c, name){
  const r = halted ? get(K.slot(slot)) : '', a0 = halted ? r && read(r).s : S, a = a0 && mainOf(a0), b = mainOf(c.s), col = f => `<td class="num">${a ? f(a) : '\u2013'}</td><td class="num">${f(b)}</td>`, row = (t, f) => `<tr><td>${t}</td>${col(f)}</tr>`;
  return `<table class="vs"><tr><th></th><th>Slot ${slot} now</th><th>${name}</th></tr>${row('Section', s => SECTIONS[s.sec].name)}${row('Seedling', s => s.returns + 1)}${a && a.winters || b.winters ? row('Through the Eddy', s => s.winters) : ''}${row('Most sap in a life', s => fmtSap(s, s.best))}${row('Echoes, all in all', s => fmt(s.echoesAll))}${row('Time grown', s => hrs(s.ms))}${a0 && inside(a0) || inside(c.s) ? row('Stray turning', s => { const t = inside(s === a ? a0 : c.s); const x = s === a ? a0 : c.s; return t ? `${t.replace(/^.*\u201c(.*)\u201d$/, '$1')}, ${hrs((x.trial ? x : x.beside[0]).ms)}` : 'none'; }) : ''}${row('Saved', s => s === a && a0 === S ? 'now' : ago((s === a ? a0 : c.s).at))}</table>
    ${c.bad.length ? `<p class="bad">Some numbers in it are broken and start from 0: ${esc(names(c.bad))}.</p>` : ''}${a && played(a0) > played(c.s) ? `<p class="bad">The game in slot ${slot} has grown for longer.</p>` : ''}${a ? `<p>The game in slot ${slot} now is kept under Safety copies.</p>` : ''}`;
}
function load(c){ const s = c.s; s.at = s.at || Date.now(); if (swap(signed(s))) { go('grow'); toast('Save loaded'); } }

/* ----- pop-ups ----- */
const dlgQ = [], HOLD = 400; let dlgAct = null, shown = 0;   // shown: when the open pop-up came up. For HOLD ms it takes no answer, or the second of two quick taps would answer what nobody has read
function say(d){ dlgQ.push(d); nextDlg(); }
const btns = d => typeof d.b === 'function' ? d.b() : d.b;   // the buttons of a pop-up; a function where they change while it is open
function nextDlg(){
  const g = $('dlg'); if (g.open || !dlgQ.length) return;
  dlgAct = dlgQ.shift(); fillDlg(); g.showModal(); g.scrollTop = 0; shown = performance.now();
}
function fillDlg(){   // h and x may be functions: worked out when the pop-up shows. way: there are buttons in its text, so Enter goes to the one below it
  const d = dlgAct, now = v => typeof v === 'function' ? v() : v; if (d.live) d.was = d.live();
  $('dlg').classList.toggle('eddy', !!d.eddy);   // a question about the Eddy wears its colours
  $('dlg').innerHTML = `<h2 id="dlg-h">${esc(now(d.h))}</h2><div>${now(d.x)}</div><div class="btns${d.col ? ' col' : ''}">${(btns(d) || [['Continue']]).map((b, i) => `<button class="btn${b[2] ? ' ' + b[2] : i === 0 ? ' pri' : ''}" data-dlg="${i}"${(d.col || d.way) && !i ? ' autofocus' : ''}>${esc(b[0])}</button>`).join('')}</div>`;
}
// The same lines with new numbers: only the words change, and which of some buttons is the chosen one, so a button among them stays where it is under a finger. false: the lines are others now
function renew(e, html){
  const n = document.createElement('div'), all = x => { const w = document.createTreeWalker(x, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT), l = []; while (w.nextNode()) l.push(w.currentNode); return l; }; n.innerHTML = html;
  const a = all(e), b = all(n); if (a.length !== b.length || a.some((x, i) => x.nodeName !== b[i].nodeName)) return false;
  a.forEach((x, i) => { const y = b[i]; if (x.nodeType === 3) { if (x.data !== y.data) x.data = y.data; } else if (y.hasAttribute('aria-pressed')) x.setAttribute('aria-pressed', y.getAttribute('aria-pressed')); }); return true;
}
// New numbers in an open pop-up. The buttons stay as they are unless their words change, or a tap that lands meanwhile would find its button gone
function refresh(){
  const d = dlgAct, g = $('dlg'), now = v => typeof v === 'function' ? v() : v, e = g.querySelectorAll('.btns [data-dlg]'), l = btns(d) || [['Continue']];
  if (e.length === l.length && l.every((b, i) => e[i].textContent === b[0])) { d.was = d.live(); g.children[0].textContent = now(d.h); if (!d.still || !renew(g.children[1], d.was)) g.children[1].innerHTML = now(d.x); return; }
  const f = document.activeElement && document.activeElement.dataset.dlg; fillDlg(); const b = f != null && g.querySelector(`[data-dlg="${f}"]`); if (b) b.focus();
}
function closeDlg(i){ const d = dlgAct, b = d && i != null && (btns(d) || [])[i]; dlgAct = null; $('dlg').close(); if (d && d.tale) heard1(d.tale); if (d && d.pile && i === 1) putOff(d.was.split(',')); if (b && b[1]) { b[1](); changed(''); } nextDlg(); }

/* ----- stories nobody has read yet (0.65.0, owner's pick) ----- */
// tales: id -> 1 (its pop-up is still to come) or 0 (put off with Later: only marked in the Ship log). Kept beside the save, so a pop-up that was waiting when the app closed comes again
const PILE = 3; let tales = {}, taleX = {};   // PILE: from so many on, one pop-up lists them all. taleX: their texts as they were when they were told
const toCome = () => Object.keys(tales).filter(id => tales[id] === 1);
const inLogs = id => S.log.includes(id) || mainOf(S).log.includes(id), told0 = new Set(), isNew = id => id in tales || told0.has(id), newHere = () => S.log.some(isNew);   // told0: told into the log alone since it was last left (0.92.0). They stand open there like the others nobody has read
function keepTales(){ if (late) return; if (Object.keys(tales).length) write(K.tales(slot), JSON.stringify(tales)); else if (get(K.tales(slot)) !== null) drop(K.tales(slot)); }
function readTales(){   // of the slot that has just been opened. A save older than the list has not told all of them: those will be told again
  const o = parse(get(K.tales(slot))) || {}; tales = {}; taleX = {}; for (const id of Object.keys(o)) if (STORY.some(b => b.id === id) && inLogs(id)) tales[id] = o[id] === 1 ? 1 : 0;
}
function heard1(id){ if (!(id in tales)) return; delete tales[id]; delete taleX[id]; delete key['v-log']; keepTales(); }
function putOff(l){ l.forEach(id => { if (id in tales) tales[id] = 0; }); keepTales(); }   // l: those the list has shown
const taleText = b => `${roomPic(b.id)}<p>${storyText(S, b)}</p>${had(b)}`;
// row: opened from the list, so its buttons lead on to the next one or back
function tale(id, row){
  const b = STORY.find(x => x.id === id), more = () => toCome().filter(x => x !== id).length;
  return {tale:id, row, h:b.t, x:() => taleX[id] || taleText(b), b:row ? () => more() ? [[`Next (${more()} more)`, nextTale], ['Back to the list', () => dlgQ.unshift(pile())]] : null : null};
}
function nextTale(){ const id = toCome()[0]; if (id) dlgQ.unshift(tale(id, true)); }
const pile = () => ({pile:true, col:true, live:() => toCome().join(), h:() => `${toCome().length} ${toCome().length === 1 ? 'story' : 'stories'} to read`, x:() => `<p>The oldest is on top. Those left for later are marked as new in the Ship log.</p><div class="tales">${toCome().map(id => `<button class="btn" data-act="tale" data-id="${id}">${STORY.find(b => b.id === id).t}</button>`).join('')}</div>`, b:[['Read them in order', nextTale], ['Later']]});
function offer(){   // the pop-ups for stories that are still to come and stand in no row yet
  const w = toCome(), one = d => d && (d.pile || d.row); if (!w.length) return; if (SET.story !== 'pop') return putOff(w);   // from now on they are for the log alone
  if (busy || S.due || S.run || one(dlgAct) || dlgQ.some(one)) return;
  const rest = w.filter(id => !(dlgAct && dlgAct.tale === id));
  if (rest.length >= PILE) { for (let i = dlgQ.length; i--;) if (dlgQ[i].tale) dlgQ.splice(i, 1); say(pile()); }
  else rest.forEach(id => { if (!dlgQ.some(d => d.tale === id)) say(tale(id)); });
}
// In the Ship log a story counts as read once its end has come to rest on the screen. Its mark stays until the page is opened again
function seenTales(){
  if (tab !== 'log' || $('dlg').open || document.hidden || !Object.keys(tales).length) return;
  const top = document.querySelector('header').getBoundingClientRect().bottom, bar = document.querySelector('nav').getBoundingClientRect().top, low = bar > innerHeight / 2 ? bar : innerHeight; let n = 0;
  document.querySelectorAll('#v-log .beat.new').forEach(e => { const y = e.getBoundingClientRect().bottom; if (e.dataset.id in tales && y > top && y <= low) { delete tales[e.dataset.id]; n++; } }); if (n) keepTales();
}
let toastT; function toast(t){ $('toast').textContent = t; $('toast').hidden = false; clearTimeout(toastT); toastT = setTimeout(() => $('toast').hidden = true, 2600); }

/* ----- time ----- */
const dur = ms => { const s = Math.floor(ms / 1000), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60); return h >= 48 ? `${Math.floor(h / 24)} d ${h % 24} h` : h ? `${h} h ${m} min` : m ? `${m} min ${s % 60} s` : `${s} s`; };

const atMin = () => pulseMs(S) === PULSE_MIN ? '. Pulses are at their shortest already' : '';   // pulse upgrades do nothing more then
const atLit = () => fireRests(S) ? '. The fire waits for WARDEN\u2019s codes' : '';   // and nothing makes it grow until they are there
const LAST = {pulse:atMin, beat:atMin, sinew:atMin, tempo:atMin, warm:atLit, mfire:atLit, coal:atLit, kiln:atLit, hearth:atLit, log:() => crewAll(S) >= crewMax(S) ? '. All the K-7s are up' : ''}, spent = id => LAST[id] ? LAST[id]() : '';
const levels = S => STUDIES.reduce((a, x) => a + (S.study[x.id] || 0), 0);   // also of a game laid away, which leaves out a study after orbit at 0
const hrs = ms => { const m = Math.floor(ms / 60000); return m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : m ? `${m} min` : `${Math.ceil(ms / 1000)} s`; };
/* ----- time away: used at once, or stored (at most 48 hours) and used by playing faster ----- */
const ASK_MIN = 300000;
function gone(ms){
  last = Date.now();
  if (!S.pace) { const lost = storeTime(S, ms); if (ms >= ASK_MIN) toast(`${hrs(ms - lost)} stored${lost ? '. The store is full' : ''}`); }   // paused: no question, whatever the setting says
  else if (S.due || (SET.gone === 'ask' && ms >= ASK_MIN)) S.due += ms;   // away again with the question still open: it is about both now
  else if (SET.gone === 'keep' && ms > 5000) { const lost = storeTime(S, ms); if (ms >= ASK_MIN) toast(`${hrs(ms - lost)} stored${lost ? '. The store is full' : ''}`); }
  else { const lg = S.run > 0 || ms >= ASK_MIN; useTime(S, ms); return catchUp(lg, '', ms > AWAY_MAX); }   // a short absence counts as playing
  if (!save() && halted) return; if (S.run) catchUp(true); else draw();   // S.run: the game was closed in the middle of a catch-up
  if (S.due) askDue();
}
function askDue(){
  if (dlgAct && dlgAct.away) return fillDlg();
  if (dlgQ.some(d => d.away)) return;
  const full = BANK_MAX / 3600000, room = () => Math.max(0, BANK_MAX - S.bank);
  say({away:true, col:true, h:() => `Away for ${dur(S.due)}`, x:() => `<p>${S.bank ? `Stored already: ${hrs(S.bank)} of ${full} h. ` : ''}${S.due > room() ? `The store has room for ${hrs(room())} of this; the other ${hrs(S.due - room())} would be lost.` : 'Kept in the store, it stays until it is used.'}${S.pace > 1 ? ' The speed goes back to 1\u00d7 then.' : ''}</p>${S.due > AWAY_MAX ? `<p>If Selene grows now, ${AWAY_MAX / 3600000} hours count.</p>` : ''}<div class="tr"><p>Automatic buying<small>While time away or stored time is used</small></p>${togg('buying', S.buy, 'Automatic buying')}</div>`,
    b:[['Keep it stored', () => { keepDue(S); save(); draw(); }], ['Let Selene grow for it now', () => { const over = S.due > AWAY_MAX; useDue(S); catchUp(true, '', over); }]]});
}
let awOpen = false;
function foldAw(){ const f = $('aw').querySelector('.ps [data-act=pace]:focus'); awOpen = false; drawAw(); if (f) $('awc').focus({preventScroll:true}); }
let using = false, spending = false, useNext = 0, pausing = false;   // stored time is being used at once; Pause was tapped (data-act hold, taken while busy)
const paused = () => !!S && !S.pace && !busy;   // paused
function drawAw(){   // over her picture: Pause always, the speeds as long as time is stored
  restMark(); if (using) return; const e = $('aw'), on = S.bank > 0 || PACE_FREE; if (e.hidden) e.hidden = false; if (!on) awOpen = false; e.classList.toggle('bare', !on);
  const open = PACES.filter(p => paceOpen(S, p)); if (e.dataset.n !== String(open.length)) { e.dataset.n = open.length; cache.delete('awt'); cache.delete('awc'); e.innerHTML = `<button class="chip" id="awc" data-act="speeds" aria-expanded="false"></button><button class="st" data-act="useall" aria-label="Use stored time at once"><span>Use stored</span><b id="awt"></b></button><div class="ps" role="group" aria-label="Speed">${open.map(p => `<button data-act="pace" data-id="${p}">${p}\u00d7</button>`).join('')}<button id="awp" data-act="hold"></button></div>`; }
  e.classList.add('small'); e.classList.toggle('open', awOpen); $('awc').classList.toggle('on', S.pace > 1);   // folded away, the speed of now stands beside Pause; a tap unfolds all of them to the side, in the same line (0.105.0)
  { const b = $('awp'), l = S.pace ? 'Pause' : 'Go on'; T('awp', S.pace ? '\u275a\u275a' : '\u25b6\ufe0e'); b.classList.toggle('on', !S.pace); if (b.getAttribute('aria-label') !== l) b.setAttribute('aria-label', l); }
  { const b = e.querySelector('.st'), h = !(S.bank > 0); if (b.hidden !== h) b.hidden = h; }   // free speeds with an empty store: nothing to use at once
  T('awt', hrs(S.bank)); T('awc', `\u2039 ${S.pace}\u00d7`);
  { const b = e.querySelector('.ps [data-id="1"]'), l = PACE_FREE ? 'Speed 1' : '1\u00d7, stored time rests'; if (b.getAttribute('aria-label') !== l) b.setAttribute('aria-label', l); }
  const s = S.pace ? `Speed ${S.pace}` : 'Paused', t = PACE_FREE ? `${s}. Choose a speed` : `${s}, ${hrs(S.bank)} stored. Choose a speed`; if ((PACE_FREE || S.bank >= 60000) && $('awc').getAttribute('aria-label') !== t) $('awc').setAttribute('aria-label', t);
  e.querySelectorAll('.ps [data-act=pace]').forEach(b => { const v = String(+b.dataset.id === S.pace); if (b.getAttribute('aria-pressed') !== v) b.setAttribute('aria-pressed', v); });
}
const beside = matchMedia('(min-width:900px),(min-width:640px) and (max-height:500px)');   // where she sits beside the numbers, as in style.css
let long = false;   // the buying switch counts for long absences and stored time; a short absence is played as if the game had been open
// The report after time away: mark is where a game stood before it, grew the rows of what has changed since
const mark = g => ({sap:g.sapAll, u:sapU(g), r:rings(g), w:g.wounds, d:g.deadAll, l:levels(g), c:crewAll(g), f:g.fire + g.blaze, k:g.codes, e:g.echoesAll, t:g.returns, h:g.fight.all, v:waveOf(g), n:g.fight.kills, o:g.fight.falls, q:g.fight, m:g.feats.length, a:AUTOS.reduce((a, x) => a + (g.au ? g.au[x.id] || 0 : 0), 0), x:g.winters, y:coreSum(g) + g.pts, z:scansDone(g), ms:g.ms, g:g.land && g.site ? {b:BUILDS.reduce((a, x) => a + g.site.lv[x.id], 0), w:g.site.wild} : null});
// Falls of the Thorns since then. The Eddy starts a new fight: the one of then (b.q) keeps its last count, and the times through begun since are in the list of trips
const fallsSince = b => S.winters > b.x ? b.q.falls - b.o + S.trips.reduce((a, x) => a + (x.n > b.x && x.s ? x.s.falls : 0), S.fight.falls) : S.fight.falls - b.o;
function grew(b){
  const rows = [['Sap made', fmtSap(S, S.sapAll - b.sap * (b.u / sapU(S)))]], thru = S.winters - b.x;
  if (thru > 0) { rows.push(['Times through the Eddy', thru]); if (S.echoesAll > b.e) rows.push(['Echoes', fmt(S.echoesAll - b.e)]); rows.push(['Deadwood', fmt(S.deadAll - b.d)]); if (fallsSince(b) > 0) rows.push(['Times the Thorns fell', fallsSince(b)]); }   // gone by itself: everything else has started over
  else {
    if (S.returns > b.t) rows.push(['Returns', S.returns - b.t], ['Echoes', fmt(S.echoesAll - b.e)]); else rows.push(['Rings closed', rings(S) - b.r]);   // after a return the rings have started over
    if (S.sec >= 2) rows.push([b.w >= HULL ? 'Cuts pruned' : 'Wounds mended', S.wounds - b.w], ['Deadwood', fmt(S.deadAll - b.d)]);
    if (studyOpen(S)) rows.push(['Study levels', levels(S) - b.l]);
    if (S.sec >= 4) rows.push(['K-7s tended', crewAll(S) - b.c]);
    if (S.sec >= 5 && (b.f < FIRE_MAX || S.fire + S.blaze > b.f)) rows.push(['Steps of the fire', S.fire + S.blaze - b.f]);
    if (S.fight.kills > b.n) rows.push(['Boarders beaten', fmt(S.fight.kills - b.n)], ['Husks', fmt(S.fight.all - b.h)]);
    if (scansDone(S) > b.z) rows.push(['Scans finished', scansDone(S) - b.z]);
    if (b.g && landed(S)) { const now = mark(S).g, was = b.g; if (now.b > was.b) rows.push(['Grown on Tessaly', now.b - was.b]); if (now.w > was.w) rows.push(['Fights won on Tessaly', now.w - was.w]); }
    if (S.fight.g > Math.floor(b.v / WAVES)) rows.push(['Grounds won', S.fight.g - Math.floor(b.v / WAVES)]);
    if (fallsSince(b) > 0) rows.push(['Times the Thorns fell', fallsSince(b)]);
    if (S.codes > b.k) rows.push(['Points for WARDEN\u2019s codes', fmt(S.codes - b.k)]);
  }
  { const now = mark(S).a; if (now > b.a) rows.push(['Automations bought', now - b.a]); }
  if (S.feats.length > b.m) rows.push(['Feats met', S.feats.length - b.m]); return rows;
}
const tableOf = rows => `<table>${rows.map(r => `<tr><td>${r[0]}</td><td class="num">${r[1]}</td></tr>`).join('')}</table>`;
// Why the Thorns stand where they stand, once they have fallen: whether husks lie unspent, and which upgrade would carry them furthest. Not while husks spend themselves
function fell(b, hit){
  if (hit !== S.trial + S.fight.g || S.winters > b.x || S.fight.falls <= b.o || !huskOpen(S) || S.autoHusk && autoHuskOpen(S)) return ''; const x = huskBest(S); if (!x) return '';
  return `<p id="fell">${GROUNDS[S.fight.g].name} is not won yet, and every fall sends the Thorns back to where it begins. ${S.fight.husk >= huskCost(S, x.id) ? `${fmt(S.fight.husk)} husks lie unspent, and ${x.name} would carry the Thorns furthest.` : `Keep the next husks for ${x.name}, to carry them furthest. Every boarder beaten leaves more.`}</p>`;
}
// After a turning won: what it brought home, and what has grown since where the core is now. The next turning began with the win, so all of it counts, also what an earlier page played of it.
// Without a start (home, won before this page opened) the table counts from now on: b
const since = (done, from, b, hit) => { const t = mainOf(S).tries, set = done.reduce((a, x) => a + t[x.id].pay, 0), ms = from ? S.ms - from.ms : 0; return `${set ? tableOf([['Core memories carried home', fmt(set)]]) : ''}${ms >= 60000 ? `<p>${S.trial ? `Since then the core has spent ${dur(ms)} in ${esc(TI[S.trial].name)}, and this grew there:` : `Since then Selene has grown at home for ${dur(ms)}:`}</p>${tableOf(grew(from))}${fell(from, hit)}` : from ? '' : tableOf(grew(b)) + fell(b, hit)}`; };
// Stored time used at once: what is left and a pause button stand where the speeds are
function drawUsing(left){
  const e = $('aw'); if (!using) { using = true; e.hidden = false; e.classList.remove('bare'); e.dataset.n = ''; e.classList.remove('open'); e.innerHTML = '<p>Still to use<b id="awl"></b></p><button class="chip stop on" data-act="hold">\u275a\u275a Pause</button>'; }
  e.classList.toggle('small', beside.matches || (!SHIP.dead && scrolledBy() > 40)); T('awl', hrs(left));
}
const stands = () => S.pace ? '' : ` Selene stands still now${S.bank < BANK_MAX ? ', and the time that passes is stored' : ''}.`;
const usedUp = () => { spending = false; if (using) { using = false; cache.delete('awl'); } };
const whatStopped = n => n ? `${esc(SECTIONS[n].name)} opened` : 'returns opened';   // n: the section, 0 for returns
// How much of the store is used at once: half hours, and all of it as the last step
const firstRet = () => S.sec >= 4 || S.winters ? ', and when returns open for the first time' : '';   // nothing names returns before the gardens
const HALF = 1800000; let useN = 0;
const useMax = () => Math.max(1, Math.ceil(S.bank / HALF)), useMs = () => Math.min(S.bank, useN * HALF);
function drawUse(){ const e = $('usen'); if (!e) return; useN = Math.max(1, Math.min(useMax(), useN)); e.value = useN; const t = `${hrs(useMs())}${useN === useMax() ? ', all of it' : ''}`; e.setAttribute('aria-valuetext', t); $('useh').textContent = t; }
function useStored(ms){ if (busy) { useNext = ms; return; } if (!S.pace) tick(); useBank(S, ms); catchUp(true, 'Stored time used'); }
function catchUp(lg, title, over){   // plays S.run. last stays where it is, so what passes meanwhile counts afterwards
  long = lg || (busy && long); if (busy) return;   // one is running already: it takes the added time with it
  const g = S; let total = S.run, was = total; const early = []; const q = S.trial, b = mark(S), home = q ? mark(mainOf(S)) : null; let see = title ? {} : null, may = title || total >= ASK_MIN && S.bank < BANK_MAX, put = 0, full = false, hit = ''; const rests = resting(S); pausing = false; spending = !!title;   // hit: the ground the Thorns last fell on, and whose. put: what Pause has stored of time away. full: the store had no room for all of it, so the rest is played
  busy = true; save();
  (function slice(){ guard(() => {   // in slices, so a long absence never freezes the page
    if (S !== g || halted) return;   // another game was opened, or this one has stopped
    const t0 = Date.now(); if (S.run > was) total += S.run - was;
    while (S.run > 0 && Date.now() - t0 < 40 && !pausing && !(see && see.left !== undefined)) { const W = S.fight, f = W.falls, at = S.trial + W.g; { const hold = long && !S.buy || rests || resting(S); runTime(S, NOTE_MS, hold, hold ? null : see); } early.push(...note()); if (S.fight === W && W.falls > f) hit = S.trial + W.g === at ? at : ''; }
    if (pausing && !title) { pausing = false; if (may && S.run > 0) { const more = storeTime(S, S.run); put = S.run - more; total -= put; S.run = more; full = more > 0; may = false; if (using) $('aw').querySelector('.stop').hidden = true; } }   // time away was never stored, so the limit of the store holds for it
    const cut = put ? 'pause' : S.run > 0 && (see && see.left !== undefined ? 'new' : pausing ? 'pause' : ''), rest = cut && !put ? putBack(S) : 0;   // stopped at something new, or paused: what is left is stored again
    const left = was = S.run; if (left > 0) { if (may || using) drawUsing(left); else drawAw(); $('goalname').textContent = title ? `Using ${dur(total)} of stored time` : `Catching up on ${dur(total)} away`; $('goalpct').textContent = Math.floor((1 - left / total) * 100) + '%'; $('goalbar').style.transform = `scaleX(${1 - left / total})`; $('goalwhen').textContent = ''; return void setTimeout(slice, 0); }
    busy = false; usedUp(); if (!save() && halted) return; total -= rest;
    const cutP = cut ? `<p>${cut === 'new' ? `It stopped when <b>${whatStopped(see.sec)}</b>.` : full ? 'It was paused. The store is full now, and Selene grew for the time it had no room for.' : 'It was paused.'} Still stored: ${hrs(S.bank)}.${stands()}</p>` : '', head = cut === 'new' ? title ? 'Stored time stopped' : 'Time away stopped' : cut ? title ? 'Stored time paused' : 'Time away paused' : title;
    const done = news(), names = done.map(x => esc(x.name)).join(', ').replace(/, ([^,]*)$/, ' and $1'), told = !!cut || SET.away === 'all' && total > 10000 || SET.away === 'five' && total >= 300000;
    if (done.length) say({h:head || 'In the time away', x:(S.trial ? `<p>${names} reached orbit in that time (${dur(total)} in all). The core did not wait in between: it is in ${esc(TI[S.trial].name)} now, and Selene at home has rested.</p>` : `<p>${names} reached orbit in that time (${dur(total)} in all), and the rest of the time went to Selene at home.</p>`) + cutP + (told ? since(done, S.trial ? mark(newGame(0)) : home, b, hit) : '')}), feats(true);
    else if (told) { const r = grew(b); feats(true); say({way:true, h:head || 'In the time away', x:`<p>Selene ${title ? 'grew' : 'kept growing'} for ${dur(total)}${over ? ', the longest that counts' : ''}.${cut ? '' : stands()}</p>${cutP}${tableOf(r)}${fell(b, hit)}${goal() ? `<h3>Next</h3><p><b id="wayn"></b><br><span id="wayt"></span></p>${wayLists()}` : ''}`, ...(cut ? {b:[['Stay here'], [`Go on for ${hrs(Math.min(rest + put, S.bank))}`, () => useStored(rest + put)]]} : {})}); }
    else if (S.winters > b.x) byItself(b.y);   // too short for a report
    heard0 = null; stay(); beats(early); draw(true); if (useNext) { const n = useNext; useNext = 0; useStored(n); }   // asked for while time away was being played
  }); })();
}
// A game kindled in 0.22.0 has had these sections' upgrades since then, so their story moments say so.
const had = b => S.early && ['current', 'dark', 'turn', 'stair', 'tessaly'].includes(b.id) ? '<p><small>In this game it has been open since the kindling.</small></p>' : '';
// Feats met since the last look. They wait while a pop-up is open or another word is still showing, so none hides what a return or a tap has said
const featSeen = {S:null, n:0, home:0};   // home: how many the normal game had while a challenge was open, so that those met right after coming home are told too
function feats(quiet){
  if (featSeen.S !== S) { featSeen.S = S; featSeen.n = S.feats.length; }
  if (S.trial) featSeen.home = mainOf(S).feats.length;
  const now = S.feats.slice(featSeen.n); if (!quiet && now.length && ($('dlg').open || !$('toast').hidden)) return;
  featSeen.n = S.feats.length;
  if (now.length && !quiet) toast(now.length === 1 ? `Feat: ${FEATS.find(x => x.id === now[0]).name}. All sap \u00d7${fx(FEAT_V[1])}` : `${now.length} feats met`), sound('feat');
}
// A challenge that has come to orbit and has not been told of. The save keeps the mark, so the news also survives a page that closes at the wrong moment
// It stands in the normal game's list, which is asked also while the core is in the next turning already
const news = () => { const t = mainOf(S).tries || {}; return TRIALS.filter(x => t[x.id] && t[x.id].news); };
// The challenge that was open when the screen last looked
let trialWas = '';
function turned(){   // another game is open now, in the same slot
  trialWas = S.trial; key = {}; featSeen.S = S; featSeen.n = S.feats.length; selT = -1; for (const k in fresh) delete fresh[k];
  const gone = id => !inLogs(id); for (const id in tales) if (gone(id)) { delete tales[id]; delete taleX[id]; } keepTales();   // told in a turning that is gone, read or not (0.91.0)
  for (let i = dlgQ.length; i--;) if (dlgQ[i].live || dlgQ[i].over || dlgQ[i].tale && gone(dlgQ[i].tale)) dlgQ.splice(i, 1); if (dlgAct && (dlgAct.live || dlgAct.over)) closeDlg();   // a question about the game that has closed
}
function homeAgain(){
  const l = news(); if (!l.length && trialWas === S.trial) return; const H = mainOf(S), was = trialWas ? featSeen.home : featSeen.n; turned(); if (l.length && !S.trial) featSeen.n = Math.min(was, S.feats.length);
  // M: the normal game as it stood with this win, before those told after it, so that each says only what it brought itself
  l.forEach((x, i) => { const t = H.tries[x.id], later = l.slice(i + 1).filter(y => H.tries[y.id].n === 1).map(y => y.id), M = {...H, tries:Object.fromEntries(Object.entries(H.tries).filter(([k]) => !later.includes(k)))}; t.news = false; const f = v => v.replace('{name}', esc(x.name)).replace('{time}', took(t.last)).replace('{memories}', `<b>${memories(t.pay)}</b>`), whole = !!x.page && M.lone.includes(x.page), next = t.n > 1 ? [] : TRIALS.filter(y => y.needs.includes(x.id) && roundOpen(M, y.id)), same = next.find(y => y.page), more = next.filter(y => !y.page).map(y => y.name);
    say({h:'The core comes home', x:`<p>${f(!t.pay ? '{name} reached orbit again in {time}: nothing was set beyond the best so far, so nothing is added, and the best time is kept.' : t.n > 1 ? '{name} reached orbit again in {time}: beyond the best so far, {memories} are added here.' : whole ? '{name} reached orbit in {time}: the core memories set there, {memories}, are added here. This page\u2019s reward was hers already.' : '{name} reached orbit in {time}: the core memories set there, {memories}, are added here' + (gives(x) ? ', and the reward is hers for good.' : '.'))}${t.n === 1 ? ` Winning it also makes everything 5% stronger, for good: \u00d7${roundsX(M)} in all now.${groupOf(x).every(id => M.tries[id]) ? ` It also finishes its group: every pulse now counts ${pulseM(M)} times as often as before any group was finished, for good.` : ''}` : ''}</p>${same ? `<p>WARDEN has charted a further turning on the same part, struck harder still: ${same.name}.</p>` : ''}${more.length ? `<p>WARDEN has charted ${more.length > 1 ? '' : 'a '}further turning${more.length > 1 ? 's' : ''} that lead${more.length > 1 ? '' : 's'} astray: ${more.join(', ')}.</p>` : ''}${t.n === 1 && roundsWon(M) === 1 ? '<p>The core has kept the way through. From now on it can steer on into the next turning by itself, once allowed to: the switch is under Grafts, Automation.</p>' : ''}${S.trial && i === l.length - 1 ? `<p>The core did not wait: it is in ${esc(TI[S.trial].name)} already, and Selene at home rests until it is back.</p>` : ''}`}); });
  save(); if (l.length) go(S.trial ? 'grow' : 'eddy');
}
// Story moments that are due are told and marked as still to be read. While time away is played this is asked every NOTE_MS (owner's pick, 2026-12-28), so none passes unheard; the pop-ups wait for its end
const NOTE_MS = 10000;   // in a late game 240 years can pass within one minute, so a minute would still mix up some entries (measured)
function note(){
  let due = []; part(() => { due = tell(S); });
  const old = b => !b.in && S.trial && mainOf(S).log.includes(b.id), late = b => b.in && !S.trial; const pop = due.filter(b => b.pop && SET.story === 'pop' && !old(b) && !late(b)); due.filter(late).forEach(b => { tales[b.id] = 0; });   // late: from a turning won before 0.97.0, for the log alone
  pop.forEach(b => { tales[b.id] = 1; taleX[b.id] = taleText(b); }); for (const b of due) if (!pop.includes(b) && !old(b)) told0.add(b.id);
  if (pop.length || due.some(late)) keepTales();   // before the save: closed in between, they are told again, and never lost
  return due;
}
function beats(early = []){   // early: told while time away was played. What belongs to a turning that is gone by now goes with it
  homeAgain(); feats(); heed();
  const due = early.filter(b => inLogs(b.id)).concat(note()); for (const b of early) if (!inLogs(b.id) && b.id in tales) { delete tales[b.id]; delete taleX[b.id]; keepTales(); }
  if (!due.length) return offer();
  if (tab !== 'log') fresh.log = true;
  if (due.some(b => tales[b.id] === 1)) sound('story');
  offer(); save();
}
const stay = () => { if (!tabOpen[tab]()) go('grow'); };   // the Eddy has gone by itself, and the open page starts over with everything else
const byItself = m => toast(`${S.trial ? 'The core found the Eddy by itself and' : 'The Eddy took her by itself. The core'} has set ${memories(coreSum(S) + S.pts - m)}`);   // m: the core memories before
function tick(){
  if (halted || !S || !sure() || busy) return;
  const now = Date.now(); let dt = now - last;
  if (dt < 0) { last = now; return; }   // the device's clock was set back
  if (dt > 5000) { gone(dt); return; }
  last = now; const q = S.trial, w = S.winters, m = eddyOn() ? coreSum(S) + S.pts : 0, see = {}; flow(S, dt, $('dlg').open, see);   // behind a pop-up the store rests
  if (S.trial === q && S.winters > w) { stay(); byItself(m); save(); }
  if (see.left !== undefined && (S.bank > 0 || PACE_FREE)) { toast(`${whatStopped(see.sec).replace(/^r/, 'R')}. ${PACE_FREE ? 'The speed is 1\u00d7 again' : 'Stored time rests'}`); save(); }
  beats(); askLand(); draw(); if (dlgAct && dlgAct.over && dlgAct.over()) closeDlg(); else if (dlgAct && dlgAct.live && dlgAct.live() !== dlgAct.was) refresh();
}

/* ----- views: built when their shape changes, then only numbers are written ----- */
let tab = 'grow', key = {}; const fresh = {};
const wide = matchMedia('(min-width:900px)');
const cache = new Map();
function T(id, v){ v = String(v); const e = $(id); if (e && (cache.get(id) !== v || e.textContent !== v)) { e.textContent = v; cache.set(id, v); } }
function X(id, f){ const e = $(id); if (e) { const v = `scaleX(${Math.max(0, Math.min(1, f)).toFixed(3)})`; if (e.style.transform !== v) e.style.transform = v; } }
// Three columns from 1,200 px on (0.87.0): a page in parts, with BREAK or WHOLE between them, has two of its own beside the growths. The parts fill them row by row, and one begun with WHOLE takes both. On a narrower screen they show one below the other, as if there were none
const BREAK = '<!--next-->', WHOLE = '<!--whole-->';
const inParts = h => { const a = h.split(/<!--(next|whole)-->/); return a.length < 2 ? h : a.reduce((o, x, i) => i % 2 ? o : o + `<div class="co${i && a[i - 1] === 'whole' ? ' all' : ''}">${x}</div>`, ''); };
// What is folded open stays open: a page can be rebuilt while it is read, when a return comes by itself
function build(id, k, html){ if (key[id] === k) return false; key[id] = k; const f = document.activeElement && $(id).contains(document.activeElement) && document.activeElement.id, a0 = document.activeElement, same = !f && $(id).contains(a0) && a0.dataset.act ? e => ['act', 'id', 'v'].every(k => e.dataset[k] === a0.dataset[k]) : null, row = d => d.dataset.id || d.dataset.q || d.querySelector('summary').textContent, was = new Map([...$(id).querySelectorAll('details')].map(d => [row(d), d.open])), line = a0 && a0.tagName === 'SUMMARY' && $(id).contains(a0) ? row(a0.parentNode) : ''; $(id).innerHTML = inParts(html()); $(id).classList.toggle('cols', !!$(id).querySelector(':scope>.co')); $(id).querySelectorAll('details').forEach(d => { const k = row(d); if (was.has(k)) d.open = was.get(k); if (line && k === line) d.querySelector('summary').focus({preventScroll:true}); }); if (f && $(f)) $(f).focus({preventScroll:true}); else if (same) { const e = [...$(id).querySelectorAll('[data-act]')].find(same); if (e) e.focus({preventScroll:true}); } return true; }   // same: a button without an id is found again by what it does (0.92.0)
const buyBtn = (act, id, label) => `<button class="buy" id="${act}-${id}" data-act="${act}" data-id="${id}"><i id="${act}f-${id}"></i><b id="${act}l-${id}">${label}</b><span id="${act}c-${id}"></span></button>`;
const SHUT = 'Rests under ward-lock';
const PAUSED = () => `Paused: automatic buying is off ${PACE_FREE ? 'at this speed' : 'while stored time runs'}`;   // a free speed uses no stored time (0.111.0)
const togg = (act, on, label) => `<button class="tog" data-act="${act}" aria-pressed="${!!on}" aria-label="${esc(label)}"></button>`;
const seg = (k, opts) => `<div class="seg" role="group">${opts.map(([v, t]) => `<button data-act="set" data-id="${k}" data-v="${v}" aria-pressed="${SET[k] === v}">${t}</button>`).join('')}</div>`;
function btnState(act, id, ok, max, frac, label, cost){
  const e = $(`${act}-${id}`); if (!e) return;
  const c = 'buy' + (max ? ' max' : ok ? ' ok' : ''); if (e.className !== c) e.className = c;
  const d = String(!ok); if (e.getAttribute('aria-disabled') !== d) e.setAttribute('aria-disabled', d);
  T(`${act}l-${id}`, label); T(`${act}c-${id}`, cost); X(`${act}f-${id}`, max ? 0 : frac);
}
const amtN = () => SET.amt === 'max' ? 100 : +SET.amt;

const grown = () => GROWTHS.map((g, i) => i).filter(i => metGrowth(S, i));
// One feat of the player's choice stays at the top with its progress (0.116.0, owner's pick), kept beside the save. A turning counts its own feats, so there the line shows how far this turning is, and rests where the feat is met or can't be met; at home a feat that is met lets go
let pin = '';
const setPin = id => { pin = id; if (!late) { if (id) write(K.pin(slot), id); else drop(K.pin(slot)); } };
function pinned(){ if (!Object.hasOwn(FI, pin)) return null; if (S.feats.includes(pin)) { if (!S.trial) setPin(''); return null; } return featNext(S).find(x => x.id === pin) || null; }
const featFar = x => { const h = Math.min(x.have(S), x.at), f = x.unit ? v => fmtSap(S, v) : fmt; return `${f(h)} of ${f(x.at)}`; };
const pinBtn = x => `<button class="btn pinb" id="pin-${x.id}" data-act="pin" data-id="${x.id}" aria-label="${x.id === pin ? 'Unpin' : 'Pin'}: ${x.name}">${x.id === pin ? 'Unpin' : 'Pin'}</button>`;
const pinHtml = () => { const x = pinned(); return x ? `<h3>Pinned feat</h3><div class="fe"><p><b>${x.name}</b><br><small>${x.goal}</small></p>${pinBtn(x)}</div>` : ''; };
const FEATS_NEXT = 3;   // so many feats still to come are named at once
function vGrow(){
  const vis = grown(), auto = autoOpen(S), self = vis.map(i => growsSelf(S, i)), rest = resting(S), all = featNext(S), next = all.slice(0, FEATS_NEXT), more = all.slice(FEATS_NEXT);   // the buying switch is off and stored time runs
  build('v-grow', [vis.join(), SET.amt, auto, self.join(), rest, S.feats.length, all.map(x => x.id).join(), pin].join('|'), () => `
    <div class="head"><h2>Growths</h2></div>${seg('amt', [['1', 'Grow 1'], ['10', 'Up to 10'], ['max', 'Max']])}
    ${vis.map(i => { const g = GROWTHS[i]; return `<div class="gr"><button class="buy gb" id="grow-${i}" data-act="grow" data-id="${i}"><i id="growf-${i}"></i><span class="gi"><img src="css/art/${g.id}.webp" alt="" width="60" height="60"></span><span class="gt"><strong>${g.name}</strong> <em id="gn-${i}"></em><small id="gm-${i}"></small></span><span class="gc"><b id="growl-${i}">Grow</b><span id="growc-${i}"></span></span></button>${self[i] ? `<div class="ga"><small>${rest ? 'Waits: automatic buying is off' : 'Grows by itself when there is sap for it'}</small></div>` : ''}</div>`; }).join('')}
    <small>Each ring makes every growth ${Math.round(RING_GROW * 100 - 100)}% stronger for this life.</small>
    <div class="head"><h2>Feats</h2><b class="num" id="fe-v">All sap \u00d7${fx(featV(S))}</b></div>
    ${next.length ? `<div class="panel" id="fe-next">${next.map(x => `<div class="fe"><div class="prog"><p><span><b>${x.name}</b><br><small>${x.goal}</small></span><span class="num" id="fe-n-${x.id}"></span></p><div class="bar"><i id="fe-b-${x.id}"></i></div></div>${pinBtn(x)}</div>`).join('')}</div>` : ''}
    ${more.length ? `<details id="fe-more"><summary>More feats to come</summary>${more.map(x => `<div class="fe"><p><b>${x.name}</b><br><small>${x.goal}</small></p>${pinBtn(x)}</div>`).join('')}</details>` : ''}
    <small>${featsDone(S) ? S.trial ? 'Every feat of a turning is met.' : farOpen(S) ? 'Every feat is met.' : 'Every feat up to orbit is met.' : `Each feat makes all sap \u00d7${fx(FEAT_V[1])}, once and for good.`}</small>
    ${S.feats.length ? `<details id="fe-done"><summary>Feats met</summary>${FEATS.filter(x => S.feats.includes(x.id)).map(x => `<p class="feat"><b>${x.name}</b><small>${x.goal}</small>${x.txt}</p>`).join('')}</details>` : ''}`);
  next.forEach(x => { const h = Math.min(x.have(S), x.at); T('fe-n-' + x.id, featFar(x)); X('fe-b-' + x.id, x.unit ? logSap(S, h) / logSap(S, x.at) : x.at >= 1e6 ? Math.log10(1 + h) / Math.log10(x.at) : h / x.at); });
  vis.forEach(i => {
    const p = growPlan(S, i, amtN()), c = growCost(S, i);
    T('gn-' + i, fmt(S.life.n[i])); T('gm-' + i, S.life.n[i] ? `${i ? fmt(pulseN(S) * makes(S, i)) : fmtSap(S, pulseN(S) * makes(S, i))} ${GROWTHS[i].makes} a pulse` : `Makes ${GROWTHS[i].makes}`);
    setG($('grow-' + i), S.life.b[i] / GLOW_GROW); btnState('grow', i, p.k > 0, false, S.life.sap / c, p.k > 1 ? `Grow ${p.k}` : 'Grow', `${fmtSap(S, p.k ? p.cost : c)} sap`);
  });
}
/* The menus as pictures: a bowl for each upgrade in a painting of its own, as on the Bark. Tap one, then buy it in the panel.
   SPOT: centre and half the width and height of each bowl in css/art/menu-*.webp, in units of a picture 390 wide, h its height; another picture has to keep them
   (tests/browser.js looks). VEIN: the painted roots that lead to each bowl, for the light that runs in them. */
const SPOT = {
  roots:{h:412, p:{beat:[57, 149, 30, 36], sapwood:[146, 172, 30, 36], deep:[245, 172, 30, 36], mend:[332, 149, 30, 36], listen:[57, 280, 30, 36], echo:[140, 327, 30, 36], coal:[249, 331, 30, 36], tend:[331, 281, 30, 36], draught:[195.5, 252, 30, 35]}},
  grafts:{h:412, p:{sap:[195.5, 308, 32, 40], store:[62, 319, 31, 38], gain:[327, 319, 31, 38], study:[58, 204, 31, 38], warm:[329, 204, 31, 38], pulse:[197, 150, 31, 38], ring:[74, 89, 31, 38], keep:[313, 90, 31, 38]}},
  eddy:{h:416, p:Object.fromEntries(['all', 'sap', 'grow', 'dead', 'study', 'tend', 'fire', 'pulse', 'echo', 'root', 'nerve'].map((id, i) => [id, [195 + 148 * Math.sin(i * Math.PI * 2 / 11), 212 - 160 * Math.cos(i * Math.PI * 2 / 11), 33, 33]]))},   // the ring of the memory core, everything at the top and the sections clockwise
  gardens:{h:272, p:{sapline:[56.5, 124, 33, 37], beds:[124, 131, 33, 37], hush:[194, 143, 33, 37], breach:[264, 131, 33, 37], desk:[331, 124, 33, 37]}},
};
// From the Long Current on the tree of the Grafts page has a second storey of five bowls (menu-bough.webp), and from orbit on a last one at the very top (menu-crown.webp), both by tools/art/storey.py.
// higher() moves the places of the eight down by as much as the picture is higher; those of NEW_UP are counted from the top of the old one, so they lie above 0
const NEW_UP = {mdead:[66, -12, 31, 38], mgrow:[131, -48, 31, 38], mtend:[260, -48, 31, 38], mfire:[325, -12, 31, 38], msap:[195.5, 45, 31, 38], lasting:[195.5, -130, 34, 42]};
const higher = (up, ids) => ({h:SPOT.grafts.h + up, p:Object.fromEntries(Object.entries({...SPOT.grafts.p, ...Object.fromEntries(ids.map(id => [id, NEW_UP[id]]))}).map(([k, [x, y, a, b]]) => [k, [x, y + up, a, b]]))});
SPOT.bough = higher(146, ['mdead', 'mgrow', 'mtend', 'mfire', 'msap']); SPOT.crown = higher(196, Object.keys(NEW_UP));
// And a tenth root hangs below the nine, in a picture that is as much taller (menu-taproot.webp, tools/art/tenth.py), so every other place stays
SPOT.taproot = {h:SPOT.roots.h + 100, p:{...SPOT.roots.p, below:[195.5, 440.7, 34.2, 39.9]}};
const VEIN = {
  roots:{beat:[[155, 101], [120, 109], [89, 86], [70, 88], [62, 104]], mend:[[238, 101], [270, 109], [301, 86], [320, 88], [329, 104]], sapwood:[[185, 92], [173, 108], [152, 118], [147, 132]], deep:[[207, 92], [217, 110], [238, 118], [243, 132]], draught:[[196, 60], [204, 100], [190, 145], [201, 180], [196, 210]],
    listen:[[88, 196], [68, 212], [61, 234]], tend:[[303, 196], [322, 212], [328, 234]], echo:[[176, 84], [118, 125], [95, 178], [107, 238], [132, 262], [138, 284]], coal:[[214, 84], [272, 125], [295, 178], [283, 238], [258, 262], [250, 286]]},
  grafts:{sap:[[195, 408], [193, 380], [195, 354]], pulse:[[194, 262], [192, 236], [195, 196]], ring:[[184, 246], [150, 212], [129, 165], [112, 145], [92, 136]], keep:[[206, 246], [243, 212], [257, 168], [278, 138], [298, 132]], study:[[186, 246], [160, 228], [125, 221], [94, 223]], warm:[[214, 254], [248, 234], [276, 231], [297, 222]],
    store:[[186, 250], [150, 232], [124, 236], [100, 256], [72, 276]], gain:[[214, 252], [255, 242], [290, 258], [316, 276]]},
};
// The way of the light to the second storey: up the branch on its side, then along the new stem. The bowl in the middle and the one at the top hang between both, so their light has two ways up (a list of ways)
const flip = P => P.map(([x, y]) => [391 - x, y]), STEM = [[184, 246], [150, 212], [131, 168], [129, 140], [127, 105], [126, 78]], WAY_UP = {
  mdead:[...STEM, [114, 58], [100, 46], [86, 34], [78, 26]], mgrow:[...STEM, [125, 60], [127, 34], [130, 0], [130, -8]],
  msap:[[...STEM, [138, 48], [150, 44], [164, 46]]], lasting:[[...STEM, [128, 40], [144, 22], [160, 0], [169, -30], [172, -58], [182, -92]]]};
WAY_UP.mfire = flip(WAY_UP.mdead); WAY_UP.mtend = flip(WAY_UP.mgrow); for (const k of ['msap', 'lasting']) WAY_UP[k].push(flip(WAY_UP[k][0]));
for (const page of ['bough', 'crown']) { const up = SPOT[page].h - SPOT.grafts.h, low = P => Array.isArray(P[0][0]) ? P.map(low) : P.map(([x, y]) => [x, y + up]); VEIN[page] = Object.fromEntries(Object.entries({...VEIN.grafts, ...WAY_UP}).filter(([k]) => SPOT[page].p[k]).map(([k, P]) => [k, low(P)])); }
VEIN.taproot = {...VEIN.roots, below:[[194, 296], [192, 313], [199, 338], [199, 363], [196, 388]]};
const curve = P => Array.isArray(P[0][0]) ? P.map(curve).join('') : 'M' + P[0].map(v => v.toFixed(1)).join(' ') + P.slice(1).map((c, i) => { const b = P[i], a = P[i - 1] || b, d = P[i + 2] || c, q = (u, v, w, s) => (v + s * (w - u) / 6).toFixed(1); return `C${q(a[0], b[0], c[0], 1)} ${q(a[1], b[1], c[1], 1)} ${q(b[0], c[0], d[0], -1)} ${q(b[1], c[1], d[1], -1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; }).join('');
/* The glow says how far an upgrade is: dark at 0, brightest when full. An amber drop marks what can be bought now, or where points and new K-7s go. */
const GLOW_GROW = 100, GLOW_POST = 20, GLOW_LAST = 20, GLOW_CORE = 10, GLOW_ROOT = 100;   // what has no last level shines fully at this many: growths bought this life, K-7s at a post, New bark, Nurse logs, All hands and The remainder, a place in the memory core, points in the Plumb root
const glow = f => (f > 0 ? .1 + .9 * Math.pow(Math.min(1, f), 1.25) : 0).toFixed(2);
const setG = (e, f) => { const v = glow(f); if (e && e.style.getPropertyValue('--g') !== v) e.style.setProperty('--g', v); };
const spots = (page, act, list, sel, mid = '') => { const m = SPOT[page], h = m.h; return `<div class="stage s-${page}" style="aspect-ratio:390/${h}">${VEIN[page] ? `<svg viewBox="0 0 390 ${h}" aria-hidden="true">${list.map(x => { const d = curve(VEIN[page][x.id]); return `<g id="${act}v-${x.id}"><path d="${d}"/><path d="${d}"/><path d="${d}"/></g>`; }).join('')}</svg>` : ''}${mid}
    ${list.map(x => { const [a, b, rx, ry] = m.p[x.id]; return `<button class="sp" id="${act}-${x.id}" data-act="${act}" data-id="${x.id}" aria-pressed="${x.id === sel}" style="left:${(a / 3.9).toFixed(2)}%;top:${(b / h * 100).toFixed(2)}%;width:${(rx / 1.95).toFixed(2)}%;aspect-ratio:${rx}/${ry}"><i></i><b>${x.name.replace(/ root$/, '').replace(/^The (?!slow)(.)/, (_, c) => c.toUpperCase())}</b><span id="${act}s-${x.id}"></span></button>`; }).join('')}</div>`; };
function spotSet(act, x, f, txt, full, can, say){
  const e = $(`${act}-${x.id}`), c = 'sp' + (full ? ' full' : '') + (can ? ' can' : ''), l = `${x.name}, ${txt}, ${say}`;
  if (e.className !== c) e.className = c; if (e.getAttribute('aria-label') !== l) e.setAttribute('aria-label', l); setG(e, f); setG($(`${act}v-${x.id}`), f); T(`${act}s-${x.id}`, txt);
}
const BUY = (full, can) => full ? 'complete' : can ? 'affordable' : 'too expensive';
// A page and what is left alone there (LONE in rules.js): under ward-lock it says so, and while its goal is still whole it warns
const loneKey = id => `${S.lock === id}${loneOn(S, id) && whole(S, id)}${shareOf(S, id)}`;
const POSTS_SAY = {   // the Gardens are used by sending a K-7, where the other pages are used by spending (texts A, owner's pick)
  shut:'No K-7 can be sent to a post here, and none goes by itself. New ones still grow, and they wait.', whole:'The first K-7 sent to a post lets it go for this time through.', lost:'a K-7 was sent to a post', lock:'The posts are shut, and no K-7 goes to one by itself.'};
const noLv = x => topLv(S, x) === 0, part1 = (l, x) => noLv(x) ? 0 : l / topLv(S, x), endless = x => !!x.last && topLv(S, x) === x.max, outOf = (l, x) => noLv(x) ? '\u2013' : endless(x) ? String(l) : `${l}/${topLv(S, x)}`;   // a turning can leave an upgrade without a single level, or give one a last level that has none elsewhere (endless)
const loneNote = id => { const x = LI[id], g = id === 'gardens' && POSTS_SAY; return shareOf(S, id) < 1 ? `<div class="panel lone" id="tn-${id}"><p>${TI[S.trial].page === id && TI[S.trial].note || SEVERAL[id].replace('{share}', shareSay(shareOf(S, id)))}</p></div>` : S.lock === id ? `<div class="panel lone" id="ln-${id}"><p>\u201c${x.page}: under ward-lock,\u201d says WARDEN. \u201cAs requested.\u201d ${g ? g.shut : 'Nothing can be spent here, and nothing spends itself.'} The lock is lifted on the Eddy\u2019s page.</p></div>` : loneOn(S, id) && whole(S, id) ? `<div class="panel lone" id="ln-${id}"><p>\u201c${x.name}\u201d is still whole. ${g ? g.whole : 'The first thing spent here lets it go for this time through.'}</p></div>` : ''; };
let selM = 'sap', selG = 'sapwood', selP = 'sapline';
const panel = (act, id, h, txt, btn, more = '') => `<div class="pick" id="${act}-panel"><div><h3>${h}</h3><small>${txt}</small><span class="num" id="${act}-now"></span><span class="num nx" id="${act}-next"></span></div>${more ? `<span class="two">${buyBtn(act, id, btn)}${more}</span>` : buyBtn(act, id, btn)}</div>`;
// What a ring gives in this game, on the page and in the help: the points of the core are held to the same share
const SHARES = {4:'a quarter', 6:'a sixth', 10:'a tenth', 20:'a twentieth'}, shareSay = n => SHARES[1 / n] || `${Math.round(n * 100)}%`;
const ringsGive = () => ({.75:'Every four rings give three points to place', .45:'Every twenty rings give nine points to place', .43:'Every hundred rings give 43 points to place', .4:'Every five rings give two points to place', .1:'Every tenth ring gives one point to place', .05:'Every twentieth ring gives one point to place', 0:'No ring gives a point here', .25:'Every fourth ring gives one point to place', .5:'Every second ring gives one point to place', 1:'Each ring gives one point to place'})[shareOf(S, 'roots')];
const coreRoots = (a, b = '') => !S.core.root || shareOf(S, 'roots') === 0 ? '' : shareOf(S, 'roots') < 1 ? `, and the ${coreV(S, 'root')} points of Turnover in the memory core count like rings` : `, and Turnover in the memory core${a}${coreV(S, 'root')}${b} in every life`;
const LAID_SAY = 'When another root opens, the points placed so far are laid anew evenly, the Sapwood and Deep roots last. Moved by hand after that, they stay.';   // before the first return (0.113.0)
const HOLD_SAY = 'Held down, Place and Take 1 back go on by themselves, faster after a moment.', HELD = ' ' + HOLD_SAY;
function vRoots(){
  const L = S.life, page = farOpen(S) ? 'taproot' : 'roots';
  build('v-roots', [page, loneKey('roots'), dug(S), GRAFTS.map(x => +graftOpen(S, x.id)).join(''), selG, autoGraftOpen(S), S.autoGraft, L.order.length > 0, firstLife(S)].join('|'), () => {
    if (!graftOpen(S, selG)) selG = 'sapwood';
    const x = GB[selG];
    return `${loneNote('roots')}${spots(page, 'comb', GRAFTS.filter(g => graftOpen(S, g.id)), selG, '<canvas id="trunk" role="img" aria-label="Cross-section of the living wood, one line for each ring closed this life"></canvas><p class="hub"><b id="gp"></b><small>to place</small></p>')}${BREAK}
    ${panel('graft', x.id, x.name, x.txt, 'Place', `<button class="btn" id="untake" data-act="untake" data-id="${x.id}" aria-label="Take 1 back: ${x.name}">Take 1 back</button>`)}
    <h2>Roots</h2>
    <div class="con"><div><b id="rf"></b><small>rings this life</small></div><div class="cr"><b id="lt"></b><small>time this life</small></div>
      <div class="prog"><p><span id="ks"></span><span class="num" id="rs"></span></p><div class="bar"><i id="rsf"></i></div><p><span id="kp"></span><span class="num" id="rp"></span></p><div class="bar c"><i id="rpf"></i></div></div>
      <small id="gnx"></small></div>
    <small>${ringsGive()}${coreRoots(' ')}.${retOpen(S) && rootMay(S) ? ' A return clears them.' : ''}${firstLife(S) ? ' ' + LAID_SAY : ''}${HELD}</small>
    <div class="tr"><button class="btn" data-act="clear" style="white-space:nowrap" ${L.order.length && S.lock !== 'roots' ? '' : 'disabled'}>Take all back</button></div>
    ${autoGraftOpen(S) ? hop('roots', S.autoGraft, 'Roots place themselves') : ''}`; });

  const r = rings(S), q = pulseReq(L.pr), sq = sapReq(S, L.sr), pn = L.pulses - PULSE_SUM[L.pr], next = GROWTHS.find((g, i) => g.roots && !isOpen(S, i) && (!g.eddy || S.winters > 0));
  T('ks', `Sap ring ${L.sr + 1}`); T('kp', `Pulse ring ${L.pr + 1}`); T('rf', r); T('lt', dur(L.ms));
  T('rs', `${fmtSap(S, L.made)} of ${fmtSap(S, sq)} sap`); X('rsf', logSap(S, L.made) / logSap(S, sq)); T('rp', `${fmt(pn)} of ${fmt(q)} pulses`); X('rpf', pn / q);
  T('gnx', !next ? '' : shareOf(S, 'roots') < 1 ? `A new growth opens at ${next.roots} rings${S.core.root ? `, the core\u2019s ${coreV(S, 'root')} points counted in` : ''}: ${rootPts(S)} so far.` : `A new growth opens at ${next.roots} points placed: ${graftAll(S)} so far.`);
  const p = graftPts(S), l = L.graft[selG], mx = l >= GB[selG].max; T('gp', p);
  GRAFTS.forEach(g => { if (!graftOpen(S, g.id)) return; const n = L.graft[g.id], full = n >= g.max, can = !full && p > 0; spotSet('comb', g, g.last ? n / GLOW_ROOT : n / g.max, g.last ? String(n) : `${n}/${g.max}`, full, can, full ? 'complete' : S.lock === 'roots' ? 'under ward-lock' : can ? 'a point can go here' : shareOf(S, 'roots') === 0 ? 'no points here' : 'close a ring for a point'); });
  T('graft-now', `Now: ${GB[selG].what} \u00d7${fx(graftV(S, selG))}${spent(selG)}`); T('graft-next', mx ? '' : `Next: \u00d7${fx(graftAt(selG, l + 1, dug(S)))}`);
  $('untake').disabled = !l || S.lock === 'roots';
  btnState('graft', selG, p > 0 && !mx, mx, 0, mx ? 'Full' : 'Place', mx ? '' : S.lock === 'roots' ? 'ward-lock' : p > 0 ? '1 point' : shareOf(S, 'roots') === 0 ? 'no points here' : 'close a ring');
}
/* Grafts: the whole reset. A K-7's life ends, and what it learned is grafted into Selene. */
/* The automations (0.103.0): the second half of Grafts, from the first return on, and since 0.106.0 (owner's pick) the one place for every switch of something that runs by itself, in stray turnings too, where each is bought anew (0.108.0) until the first round is won (0.115.0).
   AUTO_SAY: what it does, and what so many levels take at each pulse */
const COUNT = ['none', 'one', 'two', 'three', 'four', 'five'], AUTO_ACT = {grow:'autogrow', roots:'autograft', mem:'automem', ret:'autoret', auto:'autobuy', bark:'autobark', core:'autocore', mind:'move', crew:'autocrew', eddy:'autoeddy', husk:'autohusk'};
const AUTO_SAY = {
  grow:['Grows what there is sap for.', n => `${n} of each growth`], roots:['Places root points in the order of the last life.', n => `${n} point${n === 'one' ? '' : 's'}`],
  mem:['Spends echoes on grafted memory.', n => `${n} level${n === 'one' ? '' : 's'} of each memory`], ret:['Returns as soon as enough rings are closed.'],
  auto:['Buys every other automation and its levels, the dearest first. What it buys starts switched on.'],
  bark:['Spends deadwood on the Bark.', n => `${n} of each thing to make`], core:[`Places core memories, the lowest place first. The Galleries, the Heartwood and Turnover stay ${CORE_LATE} levels behind.`], mind:['Spends study points and moves on to the next study.', n => `${n} level${n === 'one' ? '' : 's'} of each study`],
  get crew(){ return [`Sends K-7s to their posts in the order ${eddyKnown() ? 'of the last time through the Eddy' : 'they were placed in before'}.`, n => `${n} K-7${n === 'one' ? '' : 's'}`]; }, eddy:['Sends her into the Eddy once the time is good and places core memories, until she first reaches Tessaly.'],
  husk:['Spends husks on the Thorns.', n => `${n} level${n === 'one' ? '' : 's'} of each upgrade`]};
const eachPulse = id => { const t = AUTO_SAY[id][1](COUNT[S.au[id]]); return t[0].toUpperCase() + t.slice(1); };
let selH = 'mem'; const autoList = () => AUTOS.filter(x => autoHas(S, x.id) && (!autosOpen(S) || S.trial && !(x.id === 'husk' && hiveLoose(S))) || autoThere(S, x.id) && (autoHas(S, x.id) || autoUse(S, x.id)));   // before the first return a game from before 0.103.0 has what it was given, and nothing is for sale yet. A turning shows all it has from the start, also what has no work yet
const retShown = () => retOpen(S) || S.returns > 0, eddyKnown = () => winterOpen(S) || S.winters > 0;   // thrown back by the Eddy, she finds the automations there before returns are
const autoPage = () => autosOpen(S) || autoList().length > 0 || turnWon(S), autosShown = () => autoPage() && (selH === 'auto' || !retShown());
const swOn = id => id === 'grow' ? !S.au.off : S[AU[id].sw];
const graftTabs = () => !autoPage() || !retShown() ? '' : `<div class="seg gtabs" role="group" aria-label="What Selene has learned">${[['mem', 'Returns'], ['auto', 'Automation']].map(([v, t]) => `<button data-act="gtab" data-id="${v}" aria-pressed="${selH === v}">${t}${v === 'auto' && autoList().some(x => autoCan(S, x.id)) ? '<i class="can" aria-label=", one can be bought"></i>' : ''}</button>`).join('')}</div>`;
// On the page whose work runs by itself: how its switch stands, and the way to it
const hop = (id, on, h) => `<div class="way hop"><button class="btn" id="to-${id}" data-act="toward" data-id="grafts:auto:${id}"><b>${h}: ${on ? 'on' : 'off'}</b><span>Automation</span></button></div>`;
const AUTO_LOCK = {roots:'roots', mem:'grafts', ret:'grafts', bark:'bark', mind:'mind', crew:'gardens'};   // the page whose ward-lock rests it
// What an automation does now, where that is more than its first line says
const autoMore = id => S.lock && AUTO_LOCK[id] === S.lock ? SHUT + '. ' : (resting(S) && id !== 'mind' && id !== 'crew' ? PAUSED() + '. ' : '') + (
  id === 'roots' ? `${S.plan.length ? 'Where that order ends, points go on evenly.' : 'There is no order yet, so points go down evenly.'} When a root opens for the first time, all are laid anew.${fireRests(S) ? ' None for the Ember root on the lit tree.' : ''}`
  : id === 'ret' ? (echoRest(S) ? 'Rests in this turning, no memory takes echoes.' : ((winterOpen(S) || S.winters) && !eddyOn() ? 'The Eddy still waits for its button.' : '') + (S.autoMem || !autoMemOpen(S) ? '' : ' Echoes wait to be spent by hand. The automation for echoes belongs with it.'))
  : id === 'mind' ? `What is left goes to the cheapest.${farOpen(S) ? ' The remainder comes after all others.' : ''}${S.move || arrived(S) || shareOf(S, 'mind') === 0 ? '' : ' <b>While this is off, the way to orbit takes many hours longer.</b>'}`
  : id === 'crew' ? (shareOf(S, 'gardens') === 0 ? 'No post is left to send them to.' : S.postPlan ? 'Where that order ends, new ones wait for a post by hand.' : 'There is no order yet, so they are shared out evenly' + (eddyKnown() ? ', until the Eddy next touches her.' : '.'))
  : '');
// Two of them follow an order: how much of it goes where
const ORDER_OF = {roots:() => GRAFTS.filter(x => graftOpen(S, x.id)).map(x => [x.name.replace(' root', ''), S.plan.filter(y => y === x.id).length]), crew:() => POSTS.map((x, i) => [x.name.replace(/^The /, '').replace(/^./, c => c.toUpperCase()), S.postPlan.split(String(i)).length - 1])};
const orderAt = id => (id === 'roots' ? S.plan : S.postPlan).length > 0;
const autoWays = id => { const l = ORDER_OF[id] ? ORDER_OF[id]().filter(x => x[1]) : []; return l.length ? `<small class="ord">In that order stand: ${l.map(x => x.join(' ')).join(', ')}.</small>` : ''; };
const WHY_OF = {bark:'bark', mind:'mind', crew:'gardens', mem:'grafts'}, whyAt = id => WHY_OF[id] ? `<small class="why" id="why-${WHY_OF[id]}"></small>` : '';
const swBtn = (id, h) => togg(`${AUTO_ACT[id]}" id="${AUTO_ACT[id]}`, swOn(id), h);
function autoRow(x){
  const l = S.au[x.id], full = l >= x.max || !autoThere(S, x.id) || !autoUse(S, x.id), more = l || ORDER_OF[x.id] && !orderAt(x.id) ? autoMore(x.id) : '', ways = l ? autoWays(x.id) : '';
  return full ? `<div class="panel au" id="au-${x.id}"><div class="tr"><p>${x.name}${x.max > 1 ? ` <span class="lv">level ${l} of ${x.max}</span>` : ''}<small>${AUTO_SAY[x.id][0]} <span id="aul-${x.id}"></span> ${more}</small>${whyAt(x.id)}</p>${swBtn(x.id, x.name + ' by themselves')}</div>${ways}</div>`
    : `<div class="row plain hk au" id="au-${x.id}"><div><h3>${x.name}${l ? ` <span class="lv">level ${l} of ${x.max}</span>` : ''}</h3><small>${AUTO_SAY[x.id][0]} ${more}</small>${l ? whyAt(x.id) : ''}<span class="num" id="aul-${x.id}"></span><span class="num nx" id="aux-${x.id}"></span></div>${buyBtn('auto', x.id, 'Buy')}${l ? `<div class="tr"><p><small>${autoOn(S, x.id) ? 'Switched on' : 'Switched off'}</small></p>${swBtn(x.id, x.name + ' by themselves')}</div>` : ''}${ways}</div>`;
}
// Everything else that runs by itself: buildings, the way back into the Eddy, and what goes on in stray turnings
const siteRow = () => `<div class="panel au" id="au-site"><div class="tr"><p>Buildings plant themselves<small>${resting(S) ? PAUSED() : 'On Tessaly, every kind, the dearest first, once there is room and material, also in time away. Off, they wait for a hand'}.</small></p>${togg('autosite" id="autosite', S.autoSite, 'Plant buildings automatically')}</div></div>`;
const autoKey = () => [PACE_FREE, S.trial, S.lock, S.buy, resting(S), eddyKnown(), S.winters > 0, S.plan.join(), GRAFTS.filter(x => graftOpen(S, x.id)).length, S.postPlan, farOpen(S), fireRests(S), arrived(S), eddyOn(), S.autoMem, S.autoRet, S.autoEddy, S.autoHusk, S.autoNext, S.autoSite, siteAutoOpen(S) && landed(S) && !siteDone(S), turnWon(S), orderOpen(S), S.eddyBy, orderOpen(S) ? S.eddyBy ? S.buds : S.blaze - S.buds : 0, keepsNext(KEEP_SITE), echoRest(S), shareOf(S, 'mind'), shareOf(S, 'gardens')].join('|');
const halves = l => l.map((x, i) => (i === Math.floor(l.length * .4) ? BREAK : '') + x).join('');   // a wide screen has two columns, and the first one holds the head of the page too
function vAutos(){
  const home = S.trial === '', list = autoList(), site = home && siteAutoOpen(S) && landed(S) && !siteDone(S), from = document.activeElement, at = from && $('v-grafts').contains(from) && from.closest('.au');
  build('v-grafts', ['auto', retShown(), list.map(x => x.id + S.au[x.id] + autoOn(S, x.id)).join(), list.some(x => autoCan(S, x.id)), autosOpen(S), autoKey()].join('|'), () => `${graftTabs()}<div class="head"><h2>Automation</h2><div class="stat"><div><b id="ausap"></b><small>sap</small></div></div></div>
    <small>Each is bought once with sap and stays through every return${eddyKnown() ? ' and through the Eddy' : ''}.${home ? '' : ' ' + (autosKept(S, S.trial) && AUTOS.some(x => autoHas(S, x.id)) ? 'The five turnings with half of a part left are won, so all later ones begin with the first level of each.' : 'This stray turning begins without any, and they are earned in it anew.')} ${autosOpen(S) ? 'At every pulse it takes one of each thing there is enough for, from the dearest to the cheapest, and one step of an order. Further levels take more.' : list.length ? 'Further levels are for sale from the first return on.' : 'They are for sale from the first return on.'}</small>
    <div class="panel au" id="au-buying"><div class="tr"><p>Automatic buying<small>While time away or stored time is used${PACE_FREE ? ', or a speed above 1\u00d7' : ''}. Off, Selene saves up what she makes${autoRetOpen(S) && retOpen(S) ? ' and waits with returns' : ''}.${resting(S) ? ` ${PAUSED()}. Studies and K-7s go on.` : ''}</small></p>${togg('buying', S.buy, 'Automatic buying')}</div></div>
    ${halves(list.map(autoRow))}
    ${site ? siteRow() : ''}${home && orderOpen(S) ? `<div class="panel au" id="order">${orderRow()}</div>` : ''}
    ${turnWon(S) ? `<h2>${home ? 'In stray turnings' : 'The core'}</h2><div class="panel au" id="self">${nextRow()}</div>` : ''}`);
  if (at && !$('v-grafts').contains(document.activeElement) && $(at.id)) ($(at.id).querySelector('.tog') || $(at.id).querySelector('button')).focus({preventScroll:true});   // the button pressed went with the last level
  T('ausap', fmtSap(S, S.life.sap));
  ['bark', 'mind', 'gardens', 'grafts'].forEach(id => { if ($('why-' + id)) why(id); });
  list.forEach(x => { const l = S.au[x.id], mx = l >= x.max || !autoThere(S, x.id) || !autoUse(S, x.id), c = autoCost(S, x.id), say = AUTO_SAY[x.id][1];
    T('aul-' + x.id, l && say ? `Each pulse: ${say(COUNT[l])}${mx ? '.' : ''}` : ''); if (mx) return; setG($('au-' + x.id), l / x.max);
    T('aux-' + x.id, !say ? '' : `${l ? 'Next' : 'Each pulse'}: ${say(COUNT[l + 1])}`); btnState('auto', x.id, autoCan(S, x.id), false, S.life.sap / c, l ? 'Raise' : 'Buy', `${fmtSap(S, c)} sap`); });
}
function vGrafts(){
  if (autosShown()) return vAutos();
  const L = S.life, on = retOpen(S);
  const page = farOpen(S) ? 'crown' : coreSeen(S) > ACT1 || S.early ? 'bough' : 'grafts';
  build('v-grafts', [page, autoPage(), autoList().some(x => autoCan(S, x.id)), loneKey('grafts'), on, S.returns, S.sec, selM, MEMORY.map(m => +memOpen(S, m.id)).join(''), autoMemOpen(S), S.autoMem, autoRetOpen(S) && on, S.autoRet, resting(S), eddyOn()].join('|'), () => { if (!memOpen(S, selM)) selM = 'sap'; const m = MB[selM]; return `${graftTabs()}${loneNote('grafts')}${S.returns ? `${spots(page, 'node', MEMORY.filter(x => memOpen(S, x.id)), selM, '<p class="purse"><b id="ech"></b><small>echoes to spend</small></p>')}${BREAK}
    ${panel('mem', m.id, m.name, m.txt, 'Graft')}` : ''}<h2>Grafts</h2>
    <div class="con"><button class="btn pri" id="ret" data-act="ret"></button><div class="cr">${aboutBtn('echoes', 'nxe', 'echoes on return')}</div>
      <p id="slow" hidden></p>
      <div><b id="nr"></b><small>rings this life</small></div><div class="cr"><b id="nk"></b><small>K-7s tended</small></div>
      <small id="rethint"></small></div>
    ${S.returns ? `<div class="tr"><p>Spend what is left<small>One of each memory, dearest first, until nothing more can be bought</small></p><button class="btn" id="spend" data-act="spend" style="white-space:nowrap;flex:none">Spend echoes</button></div>` : ''}
    ${autoRetOpen(S) && on ? hop('ret', S.autoRet, 'Return by itself') : ''}${autoMemOpen(S) ? hop('mem', S.autoMem, 'Echoes spend themselves') : ''}
    ${S.returns ? `<details><summary>Past seedlings</summary><table><tr><th>Seedling</th><th>Lived</th><th>Rings</th><th>Echoes</th></tr>${S.hist.map(h => `<tr><td>${h.n}</td><td>${dur(h.ms)}</td><td class="num">${h.r}</td><td class="num">${fmt(h.e)}</td></tr>`).join('')}</table></details>` : ''}`; });
  const r = rings(S), n = needRings(S), can = canReturn(S);
  T('nr', `${r} of ${n}`); T('nk', on ? crewAll(S) : `${crewAll(S)} of ${RET_AT}`); T('nxe', on ? fmt(echoGain(S)) : '0');
  T('ret', can ? 'Return to Selene' : !on ? `Needs ${RET_AT} K-7s` : `Return in ${n - r} ring${n - r === 1 ? '' : 's'}`); if ($('ret').disabled === can) $('ret').disabled = !can;
  T('rethint', !on ? `Returns open once ${RET_AT} K-7s are tended in the Canopy Gardens. Memory and echoes stay.`
    : can ? `More rings and more tended K-7s bring more echoes. After this return, the next needs ${needAt(S.rise + 1)} rings.`
    : 'A return ends this seedling\u2019s life. Growths, roots and sap start over; everything learned stays.');
  const slow = goodReturn(S); if ($('slow').hidden === slow) $('slow').hidden = !slow;
  T('slow', !slow ? '' : !arrived(S) ? `Now is a good time: the way to orbit is shortest when every return comes as soon as it can.${autoRetOpen(S) && !S.autoRet ? ' With the switch for returns on, that also happens in time away.' : ''}` : `Pulse rings are slow now: ring ${L.pr + 1} takes ${dur(pulseRingMs(S))} in all. A return now brings ${fmt(echoGain(S))} echoes.`);
  if (S.returns) {
    T('ech', fmt(S.echoes)); const none = !memNext(S); if ($('spend').disabled !== none) $('spend').disabled = none;
    MEMORY.forEach(m => { if (!memOpen(S, m.id)) return; const l = S.mem[m.id], top = topLv(S, m), full = l >= top, can = !full && S.lock !== 'grafts' && S.echoes >= memCost(S, m.id); spotSet('node', m, m.last ? l / GLOW_LAST : part1(l, m), outOf(l, m), full && !noLv(m), can, noLv(m) ? 'shut in this turning' : BUY(full, can)); });
    const m = MB[selM], l = S.mem[selM], mx = l >= topLv(S, m), c = memCost(S, selM);
    const more = l => m.id === 'store' && tabOpen.gardens() && crewAll(S) < crewMax(S) ? `, K-7s \u00d7${fx(podV(l))}` : '';   // only while there are K-7s to grow
    T('mem-now', `Now: ${m.eff(l)}${more(l)}${spent(m.id)}`); T('mem-next', mx ? '' : `Next: ${m.eff(l + 1)}${more(l + 1)}`);
    btnState('mem', selM, !mx && S.lock !== 'grafts' && S.echoes >= c, mx, S.echoes / c, noLv(m) ? 'Shut' : mx ? 'Known' : 'Graft', mx ? '' : `${fmt(c)} echo${c === 1 ? '' : 'es'}`);
  }
}
/* The Eddy: a return with points of its own, and a page of its own look, the one place aboard that is no wood. It throws Selene back to year 240; the shielded memory
   core keeps what this page shows. Core memories are placed in the ring, one place for each section. From Tessaly on she can still go back (0.34.0), and only new steps set core memories. */
const memories = n => `${fmt(n)} core ${n === 1 ? 'memory' : 'memories'}`;
const KEPT = () => [['WARDEN\u2019s codes', 1], [S.winters ? 'Boughs, Burls, Crowns and Whorls' : 'Boughs, Burls and Crowns', KEEP_GROWTHS], ['The Galleries, open', KEEP_ROOTS], ['The Bark, closed, with its makings', KEEP_BARK], ['WARDEN, with its studies', KEEP_MIND]];   // what the core keeps, one page each time, by S.winters. Whorls have no name before the Eddy
const GIFTS = [['The K-7s at their posts', KEEP_CREW], ['Grafted memory', KEEP_MEM], ['The kindled fire', KEEP_FIRE], ['The hive cut loose', KEEP_HIVE], ['The site on Tessaly', KEEP_SITE], ['Core memories set themselves', FREE]];   // the other pages, by the times that count; with the last she outgrows the Eddy
const PASS_SAY = 'Every time through the Eddy in the normal game counts, but at most one for every three steps of the furthest fire she has taken into it. The times through inside a stray turning that reached orbit count as well, at most six for each try, also from turnings already won. Inside a stray turning only the first four pages are kept, each from its time on in there.';
const giftsHtml = () => { if (!outgrows(S)) return ''; const n = passes(S), next = GIFTS.find(x => x[1] > n);
  return `<p id="pass">${next ? `Times that count so far: ${n}. The next page is kept at ${next[1]}.` : `Times that count: ${n}. The core keeps every page.`}</p><table id="gifts">${GIFTS.map(([t, k]) => `<tr><td>${t}</td><td class="num">${n >= k ? 'kept' : `after ${k} times`}</td></tr>`).join('')}</table><small>${PASS_SAY}</small>`; };
const keepsNext = n => outgrows(S) && passes({...S, winters:S.winters + 1, buds:Math.max(S.buds, S.blaze)}) >= n;   // will the core keep it this time? The time through it asks about counts already
const backTo = () => keepsNext(KEEP_HIVE) ? 'she comes out where she went in' : `she is thrown back to year ${wakeNext(S)}`;   // what the next time through does with her
const coreSays = (id, l) => id === 'root' ? `${coreAt(id, l)} more root points in every life` : id === 'nerve' ? `Each pulse counts ${coreAt(id, l) * pulseM()} more, the Thorns \u00d7${fx(Math.pow(CB.nerve.thorn, l))}` : `${{all:'Everything', sap:'All sap', grow:'Growths made by growths', dead:'Deadwood', study:'Study points', tend:'K-7s grow', fire:'The fire grows', pulse:'Pulses', echo:'Echoes'}[id]} \u00d7${fx(coreAt(id, l))}${/tend|fire|pulse/.test(id) ? ' as fast' : ''}`;
const onlyNew = () => hasCrossed(S) && S.buds > 0;   // a game that reached Tessaly before 0.29.2 may never have been through: then every step is new
const newOnly = () => `Her furthest step into the Eddy that set core memories is step ${S.buds}. New ones come only for steps past it. She may go back sooner, and then the core sets none.`;
const goodOnly = 'Until she has reached Tessaly, only her first time through sets core memories at any step. After that the core sets them only at a good time, and going in sooner sets none.';
let selC = 'sap';
// What can be left alone, and the times (0.35.0). A goal is met, lost for this time through, or open; one page can be under ward-lock.
const loneSay = x => { if (S.lone.includes(x.id)) return 'Done, and kept. The core holds it for good.'; const lost = loneOn(S, x.id) && !whole(S, x.id), gone = lost ? `Let go this time through: ${x.id === 'gardens' ? POSTS_SAY.lost : `something was spent under ${x.page}`}.` : '';
  return S.lock !== x.id ? gone : `Under ward-lock. ${x.id === 'gardens' ? POSTS_SAY.lock : `${x.page} is shut, and nothing there spends itself.`} ${gone}`.trim(); };   // a lock set too late must not look as if this time through counted
const loneHtml = () => `<h2>Things left alone</h2><small>These end with this time through the Eddy, and what is still whole can be met one last time: orbit, with sap enough in one life and the hive cut loose, and one thing left alone. After that the stray turnings take their place.</small>
    ${LONE.map(x => { const done = S.lone.includes(x.id), on = S.lock === x.id, t = loneSay(x); return `<div class="panel lone${done ? ' done' : ''}" id="lone-${x.id}"><h3>${x.name}</h3><p>${x.what}</p><small>${x.txt}</small><p class="gift">${x.gift}</p>${t ? `<p class="now">${t}</p>` : ''}${done ? '' : `<button class="btn" id="wl-${x.id}" data-act="wardlock" data-id="${x.id}" aria-label="${on ? 'Lift' : 'Set'} ward-lock: ${x.page}" ${S.lock && !on ? 'disabled' : ''}>${on ? 'Lift' : 'Set'} ward-lock</button>`}</div>`; }).join('')}
    <small>WARDEN keeps one ward-lock at a time, and lifts it whenever it is asked.</small>`;
// The challenges, in the normal game. Once in one, the way out is orbit or giving it up (owner's pick, 2026-12-27)
const times = n => n === 1 ? 'once' : n + ' times';
const trialSay = x => { const t = S.tries[x.id], w = !!x.page && S.lone.includes(x.page);
  return [t ? `Won ${times(t.n)}. Quickest: ${took(t.ms)}. Most core memories: ${fmt(t.set)}. Repeated, only what goes beyond that is added.` : '', w ? t ? 'All of this page\u2019s reward is hers already. The core memories still count.' : 'All of this page\u2019s reward is hers already. The core memories and this turning\u2019s 5% still count.' : t && gives(x) ? x.page ? 'The reward is hers.' : 'The reward of both parts is hers.' : '', x.page && x.round === 3 && t ? 'All three turnings of this part are won.' : ''].filter(Boolean).join(' '); };
// What is listed: one card for each part with a tab for each of its turnings, then the pairs, then one card for all five parts. A later one is named only once the one before it is won
const gives = x => !!x.page || !x.round;   // does it bring a reward of a page? Those with all five parts struck bring core memories and the 5% alone
const LEFT = {.5:'Half', .25:'Quarter', 0:'None'}, leftOf = x => x.page ? LEFT[x.share] : Math.round(x.share * 100) + '%';   // what a turning leaves of its part, as its tab says it. The word "round" stood beside how often one was won, and the two were taken for the same (owner, 0.82.0)
const roundsX = (g = S) => fx(roundV(roundsWon(g)));
// The groups: finishing one makes every pulse count once more (0.43.0). groupOf: the one a turning belongs to; closes: would winning this one now finish it?
const groupOf = x => GROUPS.find(g => g.includes(x.id)), closes = x => !S.tries[x.id] && groupOf(x).every(id => id === x.id || S.tries[id]), pulseM = (g = S) => 1 + groupsWon(g);
const groupCard = x => x.page ? 'It is the last of this part\u2019s three: winning it finishes the group, and every pulse counts once more, for good.' : x.round ? 'It is the last of the three with all five parts struck: winning it finishes their group, and every pulse counts once more, for good.' : 'This turning is a group of its own: winning it makes every pulse count once more, for good.';
const groupIn = x => !GROUPS.some(g => g !== groupOf(x) && g.every(id => S.tries[id])) ? '' : x.page ? ' Every finished group but this part\u2019s own makes each pulse count once more in there too.' : S.tries[x.id] ? ' Every finished group but this turning\u2019s own makes each pulse count once more in there too.' : ' Every finished group makes each pulse count once more in there too.';
const trialList = () => LONE.flatMap(l => l.rounds.map(id => TI[id])).concat(TRIALS.filter(x => !x.page)).filter(x => roundOpen(S, x.id));
const eddyOn = () => S.autoEddy && eddySelf(S) || orderOn(S);
const siteGoes = () => keepsNext(KEEP_SITE) ? 'The site on Tessaly stays, once she has landed.' : 'Each time the site on Tessaly is gone, all buildings, material and fights won. It is built anew once a landing is confirmed.';
const orderSay = () => S.eddyBy ? `At step ${S.buds + S.eddyBy}, ${S.eddyBy} steps past the furthest paid for, WARDEN steers her in, also in time away. Core memories and footholds place themselves. ${siteGoes()}` : 'Only the button sends her in. With a number, WARDEN does it once the fire is that many steps past the furthest paid for. ' + siteGoes() + ' ' + (S.blaze > S.buds ? `The fire stands ${S.blaze - S.buds} past it now.` : 'The fire is not past it yet.');
const orderRow = () => `<div class="fld"><p>The Eddy by order<small>${orderSay()}${orderOn(S) && resting(S) ? ' ' + PAUSED() + '.' : ''}</small></p><div class="seg" role="group" aria-label="The Eddy by order">${EDDY_BY.map(n => `<button data-act="order" data-id="${n}" aria-pressed="${S.eddyBy === n}"${n ? ` aria-label="${n} steps"` : ''}>${n || 'Never'}</button>`).join('')}</div></div>`;
const nextRow = () => `<div class="tr"><p>The core goes on by itself<small>A turning won, the core steers on into the next one that is open and not won yet, those with half of a part left first, then the harder ones, also in time away. ${roundOne(S) ? 'In there the first level of each automation works from the start.' : 'In there every growth and every automation waits for a hand again, until all five with half of a part left are won.'} At home Selene rests until it is back.</small></p>${togg('autonext" id="autonext', S.autoNext, 'The core goes on by itself')}</div>`;
const selfHtml = () => !turnWon(S) ? '' : `<div class="panel" id="knows"><h3>The core knows the way</h3><small>The core came home from its first stray turning with the way through still in it. It can now steer on into the next turning by itself.</small>${hop('next', S.autoNext, 'Goes on by itself')}</div>`;
// A turning won is grey, with a check mark, and can still be steered into (owner's pick, 0.83.0): its reward is hers, and only core memories past the most it set can come
const trialBody = x => { const t = trialSay(x), won = !!S.tries[x.id]; return `<p>${x.rule}</p>${won ? '' : `<small>${x.txt}</small>`}<p class="gift">${won ? '<b>\u2713 Reward earned.</b> ' : ''}${x.gift}${gives(x) ? ' Each turning won also makes everything 5% stronger, for good.' : ''}${closes(x) ? ' ' + groupCard(x) : ''}</p>${t ? `<p class="now">${t}</p>` : ''}<div class="btns"><button class="btn" id="tb-${x.id}" data-act="begin" data-id="${x.id}" aria-label="${won ? 'Steer in again' : 'Steer into it'}: ${x.name}">${won ? 'Steer in again' : 'Steer into it'}</button></div>`; };
const trialCards = () => {
  const open = trialList(), done = x => S.tries[x.id] ? ' done' : '', alone = x => `<div class="panel lone${done(x)}" id="tl-${x.id}"><h3>${x.name} <small>Two parts${done(x) && ', \u2713 won'}</small></h3>${trialBody(x)}</div>`;
  const three = (id, name, l) => { const can = l.filter(x => open.includes(x)); if (!can.length) return ''; const x = can.find(x => x.id === selR[id]) || can.find(x => !S.tries[x.id]) || can[can.length - 1];
    return `<div class="panel lone" id="ts-${id}"><h3>${name} <small>${l.filter(done).length} of 3 won</small></h3><div class="rnd" role="group" aria-label="${name}">${l.map(y => `<button id="rd-${y.id}" data-act="rnd" data-id="${id}" data-v="${y.id}" aria-pressed="${y === x}"${S.tries[y.id] ? ' class="won"' : ''}${can.includes(y) ? '' : ' disabled'}>${leftOf(y)}<small>${S.tries[y.id] ? '\u2713 won' : can.includes(y) ? 'open' : 'not yet'}</small></button>`).join('')}</div><div class="lone${done(x)}" id="tl-${x.id}"><h4>${x.name}</h4>${trialBody(x)}</div></div>`; };
  return LONE.map(l => three(l.id, l.page, l.rounds.map(id => TI[id]))).join('') + open.filter(x => !x.page && !x.round).map(alone).join('') + three('all', 'All five parts', TRIALS.filter(x => !x.page && x.round));
};
const trialsHtml = () => `<h2 id="tr-h">Stray turnings</h2><small>Some turnings of the Eddy lead astray. Each of these sets the memory core into a Selene the shower struck harder: in one part, in two at once, or in all five. There it is year 240, and the core arrives shut. Bring her to orbit with what the shower left her, and the core comes home stronger. Each part has three, each struck harder than the one before; the third of Bark, of Grafts and of WARDEN holds a second part back as well. After them come the turnings with two parts struck, and last those with all five. Here she waits, exactly as she was. The turnings fall into eleven groups: the three of each part, each turning with two parts struck as a group of its own, and the three with all five parts struck. Once every turning of a group has reached orbit, every pulse counts once more, for good.</small>
    <p id="tr-won"><b>Turnings won: ${roundsWon(S)} of ${TRIALS.length}. ${roundsWon(S) ? `Everything \u00d7${roundsX()}, for good.` : 'Each one makes everything 5% stronger, for good.'}</b></p>
    <p id="tr-gr"><b>Groups finished: ${groupsWon(S)} of ${GROUPS.length}. ${groupsWon(S) ? `Every pulse counts ${pulseM()} times as often, for good.` : 'Each one makes every pulse count once more, for good.'}</b></p>
    ${selfHtml()}${trialCards()}`;
const took = ms => { if (!ms) return '\u2013'; const m = Math.max(1, Math.round(ms / 60000)); return m < 60 ? `${m} min` : m < 6000 ? `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')} h` : `${Math.floor(m / 1440)} d`; };   // short enough for five columns on a phone
// A tap on a line of the tally opens what else that time through came to. The one under way moves, so its numbers are filled in by tripNow and the page is not built anew for them
let selT = -1;
const tripRows = () => (S.trip.from >= 0 ? [{n:S.trip.n, t:S.trip.t, now:true}] : []).concat(S.trips);
const TRIP_SAY = [['ms', 'Lasted'], ['ret', 'Returns'], ['step', 'Furthest fire step'], ['set', 'Core memories set'], ['best', 'Best sap'], ['k7', 'K-7s'], ['falls', 'Falls of the Thorns'], ['left', 'Left alone']];
const tripVal = (s, k) => k === 'ms' ? took(s.ms) : k === 'left' ? (s.left ? s.left.map(id => LI[id].page).join(', ') || 'nothing' : '\u2013') : k === 'best' ? fmtSap(S, s.best) : fmt(s[k]);
const tallyRow = (n, t, x) => `<tr${x ? ' class="tap"' : ''}><td>${x ? `<button data-act="trip" data-id="${x.n}" id="tr-${x.n}" aria-expanded="${selT === x.n}" aria-label="Time through ${x.n}">${n}</button>` : n}</td>${t.map(x => `<td class="num">${took(x)}</td>`).join('')}</tr>`;
const tallyMore = x => selT !== x.n ? '' : `<tr class="more"><td colspan="6">${x.now || x.s ? `${x.now ? '<small>under way</small>' : ''}<dl>${TRIP_SAY.map(([k, t]) => `<div><dt>${t}</dt><dd class="num" id="tw-${k}">${x.now ? '' : k === 'set' && !x.s.set && keeps(S, FREE) ? '\u2013' : tripVal(x.s, k)}</dd></div>`).join('')}</dl>` : '<small>The core wrote down only the times then. Nothing more is known of this one.</small>'}</td></tr>`;
const tripNow = () => { if (S.trip.from < 0 || selT !== S.trip.n || !$('tw-ms')) return; const s = tripStats(S); TRIP_SAY.forEach(([k]) => T('tw-' + k, k === 'set' ? '\u2013' : tripVal(s, k))); };
const tallyHtml = () => { const rows = tripRows(); return `<h2>The core\u2019s tally</h2><small>Every time through the Eddy, and how long she took to each mark. The quickest stands beside it.</small>
    ${rows.length ? `<div class="panel"><small>Tap a time through to see more of it.</small><table class="tally"><tr><th>No.</th><th>Crown</th><th>Kindled</th><th>Tessaly</th><th>Hive</th><th>Orbit</th></tr>${tallyRow('Quickest', S.fast)}${rows.map(x => tallyRow(x.n, x.t, x) + tallyMore(x)).join('')}</table><small>\u2013 not yet. The last ${TRIPS} are kept.</small></div>` : '<div class="panel"><p>Nothing entered yet. The core writes its first line the next time she goes in.</p></div>'}`; };
function vEddy(){
  if (!footTab()) selE = 'core'; if (selE === 'foot') return void vFoot();
  const open = winterOpen(S), past = crossed(S), been = hasCrossed(S), list = CORE.filter(x => coreOpen(S, x.id));
  build('v-eddy', [JSON.stringify(selR), open, past, been, S.winters, year(S), list.length, selC, loneOpen(S), S.lock, S.lone.join(), trialOpen(S), JSON.stringify(S.tries), S.beside.length, LONE.map(x => +whole(S, x.id)).join(''), S.trip.t.join(), selT, outgrows(S), passes(S), keepsNext(KEEP_HIVE), keepsNext(KEEP_SITE), wakeNext(S), turnWon(S), S.autoEddy, S.autoHusk, S.autoNext, S.autoCore, S.au.core, orderOpen(S), S.eddyBy, orderOpen(S) ? S.eddyBy ? S.buds : S.blaze - S.buds : 0, resting(S), footTab(), coreOpen(S, 'root')].join('|'), () => { if (!coreOpen(S, selC)) selC = 'sap'; const x = CB[selC]; return `<h2 class="edh">The Eddy</h2><p class="edy"><small>${past ? 'crossed in' : 'she is in'}</small><b>year ${year(S)}</b><small>${S.winters ? `turned back ${S.winters === 1 ? 'once' : S.winters + ' times'}` : 'never turned back'}</small></p>${eddyTabs()}
    <div class="edw"><i class="ed1"></i><i class="ed2"></i>${spots('eddy', 'core8', list, selC, '<p class="purse"><b id="cpt"></b><small>core memories<br>to place</small></p>')}</div>${BREAK}
    ${past ? '' : '<small>Every core memory placed makes Selene grow back bigger and sturdier, and a bigger ship drinks more: that is why the sections ahead need more sap.</small>'}
    ${panel('core', x.id, x.name, x.txt, 'Place')}
    <div class="tr"><p>Place what is left<small>Always to the lowest place, with the Galleries${coreOpen(S, 'root') ? ', the Heartwood and Turnover' : ' and the Heartwood'} ${CORE_LATE} levels behind</small></p><button class="btn" id="coreall" data-act="coreall">Share out</button></div>${autoHas(S, 'core') && autoThere(S, 'core') ? hop('core', S.autoCore, 'Core memories place themselves') : ''}
    ${keeps(S, FREE) ? '<div class="panel"><p id="wfar">The Eddy lies astern and goes on turning, and Selene has outgrown it. New steps of the fire set their core memories at once, and all core memories place themselves, also in time away. She never has to go back. The way stays open, and going back sets no new core memories.</p></div>' : past ? `<div class="panel"><p id="wfar">The Eddy lies astern, and it leaves Selene alone. The way back is hers, and it stays open. There she goes in again${keepsNext(KEEP_HIVE) ? ' and comes out where she went in' : `: year ${wakeNext(S)}, and every page earned once more but for those the core keeps`}. Orbit, once reached, stays reached.</p></div>` : ''}
    ${open ? `<div class="con"><button class="btn pri" id="win" data-act="win"></button><div class="cr"><b id="wg"></b><small>core memories</small></div>
      <p id="wdue" hidden></p><small id="wnext"></small></div>` : keeps(S, FREE) ? '' : `<div class="panel"><p id="wfar">The Eddy lies ahead, across the way to Tessaly. Once Selene is back in the Long Dark, it can touch her again.</p></div>`}
    ${eddySelf(S) ? hop('eddy', S.autoEddy, 'The Eddy takes her by itself') : orderOpen(S) ? hop('order', orderOn(S), 'The Eddy by order') : ''}
    ${been || S.winters >= TIMES ? '' : '<small id="wneed">Tessaly opens once Selene has the sap for it, has been through the Eddy three times and has cut the hive loose. She needs more fire than one building gives her.</small>'}
    ${loneOpen(S) || trialOpen(S) ? WHOLE : ''}${loneOpen(S) ? loneHtml() : ''}${trialOpen(S) ? trialsHtml() : ''}
    ${S.winters > 0 ? BREAK + tallyHtml() : ''}${BREAK}
    <h2>The memory core</h2><div class="panel"><table>${KEPT().map(([t, n]) => `<tr><td>${t}</td><td class="num">${S.winters >= n ? 'kept' : `after ${['the first time', 'the second', 'the third', 'the fourth'][n - 1]}`}</td></tr>`).join('')}</table>${giftsHtml()}</div>
    ${past || keeps(S, FREE) ? '' : keeps(S, KEEP_HIVE) ? `<small>The Eddy ${orderOn(S) ? 'takes her by the order above' : 'never touches her by itself'}${open ? ': the button on this page sends her in' : ''}. Then she comes out where she went in. The core also keeps the Ship log, the feats, all that Selene has learned to do by herself, and the core memories.</small>` : `<small>The Eddy lies across the way to Tessaly, and where one of its turnings touches Selene, time runs back.${eddySelf(S) ? S.autoEddy ? ' WARDEN steers her in once the time is good, also in time away.' : (open ? ' The button on this page sends her in.' : ' It does not touch her by itself.') + ' The switch leaves that to WARDEN.' : eddyOn() ? '' : ` It never touches her by itself${open ? ': the button on this page sends her in' : ''}.`} Then ${backTo()} and has to be rebuilt from the first Rootlet. Every page is earned again but for those the memory core keeps: it is shielded, and each time it keeps one page more. It also keeps the Ship log, the feats, all that Selene has learned to do by herself, and the core memories.<br><br>Something lives in here and hunts what the Eddy holds. It is turned back as she is, and it starts over when she does.<br><br>${orderOn(S) ? 'At Tessaly the Eddy is crossed. WARDEN takes her back into it by the order given.' : 'At Tessaly the Eddy is crossed, and it never comes for her. The way back to it stays open.'}</small>`}`; });
  tripNow(); T('cpt', fmt(S.pts));
  list.forEach(x => { const l = S.core[x.id], full = l >= CORE_MAX, can = !full && S.pts >= coreCost(S, x.id); spotSet('core8', x, l / GLOW_CORE, String(l), full, can, BUY(full, can)); });
  const l = S.core[selC], mx = l >= CORE_MAX, c = coreCost(S, selC), none = !coreNext(S);
  T('core-now', `Now: ${coreSays(selC, l)}`); T('core-next', mx ? '' : `Next: ${coreSays(selC, l + 1)}`); btnState('core', selC, !mx && S.pts >= c, mx, S.pts / c, mx ? 'Full' : 'Place', mx ? '' : `for ${c}`); if ($('coreall').disabled !== none) $('coreall').disabled = none;
  if (!open) return;
  const b = winterGain(S), can = winterCan(S), due = winterDue(S); if ($('win').disabled === can) $('win').disabled = !can; if ($('wdue').hidden === due) $('wdue').hidden = !due;
  T('win', can ? 'Let it touch her' : 'Needs a kindled step'); T('wg', `+${fmt(b)}`); T('wdue', !due ? '' : heldBack(S) ? 'There is sap enough for Tessaly, and the Eddy still holds her. A good time to let it touch her.' : 'A good time to let it touch her.');
  if (keeps(S, FREE)) T('wnext', `The kindled fire stands at step ${S.blaze}.`); else T('wnext', `The kindled fire stands at step ${S.blaze}. ${onlyNew() ? newOnly() : !winterPays(S) ? 'Going in now sets no core memories.' : `Its next step adds ${memories(S.blaze + 1)}.`}${due ? '' : atEdge(S) ? ' Only the hive keeps her from Tessaly now, and in the Eddy the fight would start over.' : ` A good time comes ${been && !arrived(S) ? 'once she is in orbit, ' : ''}from step ${winterFrom(S)} on.`}`);
}
/* WARDEN's studies (CIFI's Research) as a library since 0.105.0: a card for each study that can still rise, a thin row for each finished one. The desk holds the one the points go to. */
const studyList = () => STUDIES.filter(x => added(S, x));
const codesShow = () => !S.kindled && S.codes < CODES_P && (codesOpen(S) || S.codes > 0);   // every study is full, or was: the points go to the codes
const SEAL = {flow:'M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11', form:'M12 21V8M12 13l-6-5M12 11l6-5M12 17l5-3', recall:'M12 12c0-2 3-2 3 .5 0 3-6 3-6-1 0-5 9-5 9 1 0 7-13 7-13-1', tempo:'M3 12h4l3-7 4 14 3-7h4', grain:'M5 5c5 4 9 4 14 0M5 11c5 4 9 4 14 0M5 17c5 4 9 4 14 0',
  nurse:'M12 21v-9M12 14c-5 0-6-3-6-6 4 0 6 2 6 6M12 12c0-4 2-6 6-6 0 4-2 6-6 6', hearth:'M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-3 3-4 6-11M12 20c-2 0-3-2-2-4l2-3 2 3c1 2 0 4-2 4', steady:'M4 20h16M7 17h10M12 14c-3 0-4-2-3-5l3-5 3 5c1 3 0 5-3 5', sum:'M12 4v16M4 12h16'};   // a new study needs its drawing here
const seal = x => `<span class="seal" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="${SEAL[x.id]}"/></svg></span>`, SHOWN = 3;   // SHOWN: how many levels a card lists: the last one reached, the next, and those after it
const volume = x => `<div class="tome" id="lens-${x.id}" role="group" aria-label="${x.name}">${x.last ? '' : `<span class="beads" aria-hidden="true">${'<i></i>'.repeat(topLv(S, x))}</span>`}${seal(x)}<h3>${x.name}<span class="num" id="lenss-${x.id}"></span></h3><small>${x.txt}</small>
    <ul class="lvs" id="lv-${x.id}">${'<li><b></b><span></span></li>'.repeat(Math.min(SHOWN, topLv(S, x)))}</ul><small class="why" id="se-${x.id}"></small>
    <div class="foot"><div><span class="num" id="sc-${x.id}"></span><div class="bar c"><i id="sb-${x.id}"></i></div></div><button class="btn" id="desk-${x.id}" data-act="desk" data-id="${x.id}"></button></div></div>`;
const spine = x => `<div class="spine${noLv(x) ? '' : ' full'}" id="lens-${x.id}" role="group" aria-label="${x.name}, ${noLv(x) ? 'shut in this turning' : 'finished'}">${seal(x)}<div><h3>${x.name}</h3><small>${noLv(x) ? 'Shut in this turning' : x.eff(S.study[x.id], gift(S, 'mind'))}</small><small class="why" id="se-${x.id}"></small></div><span class="num" id="lenss-${x.id}">${outOf(S.study[x.id], x)}</span></div>`;
const shelf = (h, l) => l.length ? `<h2>${h}</h2><div class="shelf">${l.map(spine).join('')}</div>` : '';
function studyHtml(){
  const all = studyList(), open = all.filter(x => !studyFull(S, x.id)), done = shelf('Finished', all.filter(x => studyFull(S, x.id) && !noLv(x))) + shelf('Shut', all.filter(noLv)), half = done || autoMindOpen(S) || codesShow() ? 0 : Math.ceil(open.length / 2);   // half: with nothing else on the page the volumes fill both columns of a wide screen
  return `<div class="pic p-mind lib"><div><h2>WARDEN\u2019s library</h2><small id="sy"></small><small id="sw"></small></div><div class="sum">${aboutBtn('study', 'sp', 'points waiting')}</div><div class="bar c"><i id="sf"></i></div></div>${loneNote('mind')}
    ${open.length && !S.move ? '<button class="btn all" id="studyall" data-act="studyall"><span>Study all that can be paid</span><small id="sa"></small></button>' : ''}${open.map((x, i) => (half && i === half ? BREAK : '') + volume(x)).join('')}${open.length && !half ? BREAK : ''}${done}${open.length || !autoMindOpen(S) && !codesShow() ? '' : BREAK}
    ${autoMindOpen(S) ? hop('mind', S.move, 'Studies move on by themselves') : ''}${!codesShow() ? '' : '<div class="panel"><div class="prog"><p><span>WARDEN\u2019s kindling codes</span><span class="num" id="kc"></span></p><div class="bar c"><i id="kcf"></i></div></div></div>'}`;
}
// what shines fully at GLOW_LAST levels, as far as its page is open: after the Eddy these pages are closed again
const glowLast = () => [...(tabOpen.bark() && barkFull(S) && shareOf(S, 'bark') > 0 && endless(BB.newbark) ? ['New bark', 'Nurse logs'] : []), ...(farOpen(S) && retShown() ? ['All hands'] : []), ...(farOpen(S) && tabOpen.mind() ? ['The remainder'] : [])];
const SEC_ROOM = {vaults:'vault', galleries:'roots', heartwood:'mind', gardens:'gardens', current:'current', dark:'dark', turn:'turn', boughs:'boughs', tessaly:'tessaly', bark:'wound', ember:'crown'};   // the picture of each section; the Bark's is healed while the hull holds
const placeHtml = (name, sub, room) => room ? `<div class="pic room sec p-${room}">${roomIn(room, S.fire)}<div><h3>${name}</h3><small>${sub}</small></div></div>` : `<div class="row plain"><div><h3>${name}</h3><small>${sub}</small></div></div>`;
const sectionsHtml = () => `<div class="head"><h2>Selene</h2></div>${SECTIONS.map((x, i) => i > S.sec ? '' : placeHtml(x.name, x.sub, x.id === 'bark' && hullOk(S) ? 'healed' : SEC_ROOM[x.id])).join('')}${tabOpen.grafts() ? placeHtml('Grafts', 'Memory \u00b7 where Selene keeps what a seedling learned', 'grafts') : ''}`;
/* The Bark as a living trunk: a bowl in the wood for each upgrade, round the wound being mended. The buttons lie on the bowls in css/art/trunk.webp, whose
   centres are KNOT in 390 x 500 units, so another picture has to keep them (tests/browser.js looks). Tap one, then make it in the panel. */
const KNOT = {resin:[66, 62], knife:[199, 62], hands:[326, 62], sinew:[60, 190], ledger:[329, 192], cradle:[58, 320], marrow:[330, 318], newbark:[58, 436], kiln:[148, 438], ash:[237.5, 436], log:[326, 436]};
let selB = 'resin'; const lev = (x, l) => noLv(x) ? 'shut in this turning' : endless(x) ? `level ${l}` : `level ${l} of ${topLv(S, x)}`;   // the last two have no limit to show; their ring fills towards the next level
// Why a switch that is on does nothing now (0.93.0). '' while it has work, rests or is off. What a turning has shut is told at the top of its page
const WHY = {
  bark:() => { if (!S.autoBark || !autoBarkOpen(S)) return ''; const l = BARK.filter(x => barkOpen(S, x.id) && !noLv(x)), a = l.filter(x => !barkDone(S, x.id)); if (!l.length) return ''; if (!a.length) return 'Rests, everything on the Bark is made';
    const x = a.reduce((a, b) => barkCost(S, b.id) < barkCost(S, a.id) ? b : a), c = barkCost(S, x.id); return S.dead >= c ? '' : `Waits for ${fmt(c)} deadwood, for ${x.name}. Made as soon as there is enough`; },
  mind:() => { if (!S.move || shareOf(S, 'mind') === 0) return ''; const a = studySort(S); return !a.length ? 'Rests, every study is finished' : a.every(x => x.last) ? 'Every study with a last level is finished. The points go to The remainder' : ''; },
  gardens:() => S.share && !S.free && crewAll(S) >= crewMax(S) ? `Rests, all ${crewMax(S)} K-7s are up and no new one comes` : '',
  grafts:() => { if (!S.autoMem || echoRest(S) || !retOpen(S)) return ''; const l = MEMORY.filter(m => memOpen(S, m.id) && !noLv(m)), a = l.filter(m => S.mem[m.id] < topLv(S, m)); if (!l.length) return ''; if (!a.length) return 'Rests, every memory is full';
    const m = a.reduce((a, b) => memCost(S, b.id) < memCost(S, a.id) ? b : a), c = memCost(S, m.id), have = S.echoes + echoGain(S); return have >= c ? '' : `A return now leaves ${fmt(have)} echoes. ${m.name}, the cheapest, takes ${fmt(c)}`; }};
const why = id => T('why-' + id, S.lock === id || resting(S) ? '' : WHY[id]());
function vBark(){
  const list = BARK.filter(x => barkOpen(S, x.id)); if (!list.some(x => x.id === selB)) selB = 'resin';
  const b = BB[selB];
  build('v-bark', [loneKey('bark'), list.map(x => x.id).join(), selB, hullOk(S), autoBarkOpen(S), S.autoBark, resting(S)].join('|'), () => `${loneNote('bark')}<div class="trunk${hullOk(S) ? ' whole' : ''}">
      ${list.map(x => `<button class="kn" id="knot-${x.id}" data-act="knot" data-id="${x.id}" aria-pressed="${x.id === selB}" style="left:${(KNOT[x.id][0] / 3.9).toFixed(2)}%;top:${(KNOT[x.id][1] / 5).toFixed(2)}%"><b>${x.name}</b><span id="knots-${x.id}"></span></button>`).join('')}<p class="wound" aria-hidden="true"><small id="wl"></small><b id="wk"></b></p></div>${BREAK}
    <div class="head"><h2>The Shattered Bark</h2><div class="stat"><div class="w">${aboutBtn('dead', 'dw', 'deadwood')}</div></div></div>
    ${panel('bark', b.id, b.name, b.txt, 'Make')}
    <div class="panel"><div class="prog"><p><span id="wn"></span><span class="num" id="wy"></span></p><div class="bar g"><i id="wf"></i></div>${hullOk(S) ? '' : `<p><span>Hull mended</span><span class="num" id="hu"></span></p><div class="bar"><i id="huf"></i></div>`}</div>
      ${autoBarkOpen(S) ? hop('bark', S.autoBark, 'Deadwood spends itself') : ''}</div>`);
  T('dw', fmt(S.dead)); T('wl', hullOk(S) ? 'cut' : 'wound'); T('wk', fmt(S.wounds + 1)); T('wn', hullOk(S) ? `Pruning old bark, cut ${fmt(S.wounds + 1)}` : `Mending wound ${S.wounds + 1} of ${HULL}`); T('wy', `+${fmt(woundYield(S))} deadwood`); X('wf', S.wp / woundPulses(S.bark.hands)); T('hu', `${Math.min(HULL, S.wounds)} of ${HULL} wounds`); X('huf', S.wounds / HULL);
  list.forEach(x => {
    const e = $('knot-' + x.id), l = S.bark[x.id], mx = barkDone(S, x.id) && !noLv(x), ok = !mx && !noLv(x) && S.lock !== 'bark' && S.dead >= barkCost(S, x.id), c = 'kn' + (mx ? ' full' : ok ? ' can' : ''), f = (x.last && mx ? 1 : endless(x) ? Math.min(1, S.dead / barkCost(S, x.id)) : part1(l, x)).toFixed(2), say = `${x.name}, ${lev(x, l)}, ${noLv(x) ? 'nothing can be made' : mx ? 'complete' : ok ? 'affordable' : 'too expensive'}`;
    if (e.className !== c) e.className = c; if (e.style.getPropertyValue('--l') !== f) e.style.setProperty('--l', f); setG(e, x.last && mx ? 1 : endless(x) ? l / GLOW_LAST : part1(l, x)); if (e.getAttribute('aria-label') !== say) e.setAttribute('aria-label', say); T('knots-' + x.id, outOf(l, x));
  });
  const l = S.bark[b.id], mx = barkDone(S, b.id), c = barkCost(S, b.id), v = lev(b, l);
  T('bark-now', `${v[0].toUpperCase() + v.slice(1)}. ${b.eff(l)}${spent(b.id)}`); T('bark-next', mx ? '' : 'Next: ' + b.eff(l + 1));
  btnState('bark', b.id, !mx && S.lock !== 'bark' && S.dead >= c, mx, S.dead / c, noLv(b) ? 'Shut' : mx ? 'Done' : 'Make', mx ? '' : `${fmt(c)} deadwood`);
}
// The chart of the Tessaly system, from the outside in: what is not scanned yet is a faint line, and only finished scans have a name.
const chartShow = S => S.trial === '' && (S.scan > 0 || crossed(S));
// From the outside in, like SCANS: how far out each orbit lies in the picture (0: it has none of its own), and what stands on it, turned along the orbit so that the worlds don't stand in a row
const CHART_X = [370, 340, 308, 0, 238, 194, 156, 128, 62, 0, 98], CHART_A = [0, .12, -.03, 0, .1, -.2, 0, .5, -.6, 0, .05], CHART_SUN = 22, CHART_Y = 100;
const chartAt = i => { const r = CHART_X[i] - CHART_SUN; return [CHART_SUN + r * Math.cos(CHART_A[i]), CHART_Y + r * 1.1 * Math.sin(CHART_A[i])].map(v => v.toFixed(1)).join(' '); };
const chartArc = (i, c) => { const r = CHART_X[i] - CHART_SUN, X = (CHART_SUN + r * Math.cos(.9)).toFixed(1), y = r * 1.1 * Math.sin(.9); return `<path class="${c}" d="M${X} ${(CHART_Y - y).toFixed(1)}A${r} ${(r * 1.1).toFixed(1)} 0 0 1 ${X} ${(CHART_Y + y).toFixed(1)}"/>`; };
const chDots = (c, l) => l.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="${p[2]}" fill="${c}"/>`).join('');
const CHART_PIC = [
  chDots('#bfe3ee', [[362, 48, 1.8], [372, 70, 1.4], [366, 88, 2.3], [376, 108, 1.6], [368, 126, 2], [360, 150, 1.5], [375, 143, 1.2], [354, 30, 1.6], [358, 174, 1.8]]),
  '<ellipse rx="3" ry="16" fill="none" stroke="#a9dfee" stroke-width="1.1" opacity=".7"/><circle r="9" fill="url(#ch-b)"/>',
  '<circle r="8.500" fill="url(#ch-g)"/><path d="M-7-2q7 3 14 0" stroke="#e4fbe9" stroke-width="1.200" fill="none" opacity=".5"/>',
  chDots('#fff', [[250, 26, .9], [293, 30, .8], [247, 56, .7], [295, 60, 1]]) + '<path d="M259 34a16 16 0 0 1 10-8M277 26.500a16 16 0 0 1 9 9M286 49a16 16 0 0 1-9 9M267 57.500a16 16 0 0 1-9-10M264 39a9 9 0 0 1 6-5M280 45a9 9 0 0 1-6 5" stroke="#dfe9ff" stroke-width="1.300" fill="none" stroke-linecap="round" opacity=".9"/>',
  '<circle r="13" fill="url(#ch-r)"/><path d="M-12-4q12 4 24 0M-12.500 2q12.500 4 25 0" stroke="#8a6a35" stroke-width="1.300" fill="none" opacity=".55"/><path d="M-12.500-3C-29 3-24 10 0 5.500S29-9 12.500-6" stroke="#f0d9a6" stroke-width="2.500" fill="none"/>',
  '<circle r="17" fill="url(#ch-j)"/><path d="M-15-7q15 4 30 0M-17-1q17 5 34 0M-16 6q16 5 32 0" stroke="#7a3f2c" stroke-width="2" fill="none" opacity=".5"/><ellipse cx="6" cy="5" rx="4.500" ry="2.600" fill="#c8553a"/>',
  chDots('#c2ab7e', [[138, 18, 1.8], [147, 34, 1.3], [152, 50, 2], [153, 66, 1.2], [158, 80, 1.6], [154, 95, 2.1], [158, 110, 1.3], [153, 124, 1.8], [154, 140, 1.4], [147, 156, 1.9], [141, 172, 1.4]]),
  '<circle r="6.500" fill="url(#ch-m)"/><path d="M-4-4.500q4 2 8 0" stroke="#ffe3cf" stroke-width="1.300" fill="none" opacity=".7"/>',
  '<circle r="4.500" fill="url(#ch-e)"/>',
  '<circle cx="116" cy="84" r="4" fill="#b9b4aa"/><circle cx="114.700" cy="83" r="1.100" fill="#8b867d"/>',
  '<circle r="10.500" fill="url(#ch-t)"/><path d="M-7 4q4-6 8-3t5 5q-6 4-13-2z" fill="#9a6a3c"/><path d="M-8.500-4.500q8-4 16 0M-5.500-7.500q5-2 9-1" stroke="#fff" stroke-width="1.700" fill="none" opacity=".85" stroke-linecap="round"/>'];
const ball = (id, a, b) => `<radialGradient id="ch-${id}" cx=".3" cy=".4"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
const chartNow = () => { if (S.scan >= SCAN_ALL) return; const n = scansDone(S), was = SCANS.slice(0, n).reduce((a, x) => a + x.min * 60000, 0), f = (S.scan - was) / (SCANS[n].min * 60000); T('ch-p', scanning(S) ? `${Math.floor(f * 100)}%` : 'waits for the edge of the system'); X('ch-f', f); };
const chartHtml = () => { const n = scansDone(S), end = n >= SCANS.length;
  return `<div class="head"><h2 id="ch-h">Chart of the system</h2></div><div class="panel chart"><svg viewBox="0 0 390 200" role="img" aria-label="${end ? 'The whole system is on the chart' : `${n} of ${SCANS.length} parts are on the chart`}"><defs><radialGradient id="ch-s"><stop offset="0" stop-color="#fff3cf"/><stop offset=".35" stop-color="#ffc861"/><stop offset="1" stop-color="#f0a03c00"/></radialGradient>${ball('b', '#c9f4f8', '#2f6f9c')}${ball('g', '#dcfae0', '#4f9a80')}${ball('r', '#fbf0c9', '#b08a4c')}${ball('j', '#f3d3ae', '#9a5138')}${ball('m', '#f0a079', '#93381f')}${ball('e', '#d9b9a0', '#4a332b')}${ball('t', '#bfe9ff', '#2269a8')}</defs>
      <circle cx="${CHART_SUN}" cy="${CHART_Y}" r="40" fill="url(#ch-s)"/>${SCANS.map((x, i) => CHART_X[i] ? chartArc(i, i < n ? 'on' : i === n ? 'now' : '') : '').join('')}${CHART_PIC.map((x, i) => i < n ? `<g${CHART_X[i] && CHART_A[i] ? ` transform="translate(${chartAt(i)})"` : ''}>${x}</g>` : '').join('')}</svg>
    ${end ? '' : `<div class="prog"><p><span>Scan ${n + 1} of ${SCANS.length}</span><span class="num" id="ch-p"></span></p><div class="bar c"><i id="ch-f"></i></div></div>`}
    ${n ? `<ul>${SCANS.slice(0, n).map(x => `<li><b>${x.name}</b><small>${x.txt}</small></li>`).reverse().join('')}</ul>` : '<small>WARDEN scans the system by itself, from the outside in, also in time away.</small>'}</div>`; };
function vMind(){
  const list = studyList(), t = gift(S, 'mind');
  const at = document.activeElement, held = at && at.dataset.act && $('v-mind').contains(at);
  build('v-mind', [farOpen(S), loneKey('mind'), t, S.move, S.au.mind, list.map(x => x.id + (studyFull(S, x.id) ? S.study[x.id] : '')).join(), codesShow()].join('|'), studyHtml); if (held && !$('v-mind').contains(document.activeElement)) $('v-mind').querySelector('button').focus({preventScroll:true});   // the button pressed went with its study
  if (codesShow()) { T('kc', `${fmt(S.codes)} of ${fmt(CODES_P)} points`); X('kcf', S.codes / CODES_P); }
  T('sp', fmt(S.life.pts)); T('sy', `+${fmt(studyGain(S))} points every ${STUDY_P} pulses`); X('sf', S.sp / STUDY_P);
  const shut = S.lock === 'mind', now = !shut && studyTakes(S, S.desk) ? S.desk : '', left = list.filter(x => !studyFull(S, x.id));
  T('sw', shut ? SHUT : now ? `Studying ${SB[now].name}` : codesOpen(S) ? 'Points go to the codes' : left.length ? 'Resting. The points wait' : 'The points wait');
  if ($('studyall')) { const n = studyAll(S, true), b = $('studyall'), d = String(!n); T('sa', n ? `${n} level${n === 1 ? '' : 's'}` : 'none yet'); b.classList.toggle('pri', n > 0); if (b.getAttribute('aria-disabled') !== d) b.setAttribute('aria-disabled', d); }
  list.forEach(x => { const l = S.study[x.id], e = $('lens-' + x.id), full = studyFull(S, x.id), c = studyCost(S, x.id), put = S.put[x.id], on = now === x.id;
    setG(e, noLv(x) ? 0 : (l + (full ? 0 : Math.min(1, put / c))) / (x.last ? GLOW_LAST : topLv(S, x))); if (!noLv(x)) T('se-' + x.id, spent(x.id).replace(/^\. /, '')); if (full) return;
    e.classList.toggle('can', on); T('lenss-' + x.id, outOf(l, x)); T('sc-' + x.id, `${put ? fmt(put) + ' of ' : ''}${fmt(c)} points`); X('sb-' + x.id, put / c);
    const b = $('desk-' + x.id), wait = studyLast(S, x.id), off = String(shut || wait), say = `${on ? 'Stop' : 'Start'}: ${x.name}`; T('desk-' + x.id, on ? 'Stop' : wait && !shut ? 'Others first' : 'Start');
    b.classList.toggle('stop', on); b.classList.toggle('pri', !on && off === 'false' && S.life.pts >= c - put); if (b.getAttribute('aria-disabled') !== off) b.setAttribute('aria-disabled', off); if (b.getAttribute('aria-label') !== say) b.setAttribute('aria-label', say);
    if (cache.get('lv-' + x.id) === `${l}|${t}` && $('lv-' + x.id).dataset.l === String(l)) return; cache.set('lv-' + x.id, `${l}|${t}`); $('lv-' + x.id).dataset.l = l;   // the levels change only with a level
    const li = $('lv-' + x.id).children, from = Math.max(1, Math.min(l, topLv(S, x) - li.length + 1)); [...li].forEach((r, i) => { const n = from + i; r.className = n <= l ? '' : n === l + 1 ? 'next' : 'far'; r.firstChild.textContent = `Lv ${n}`; r.lastChild.textContent = x.eff(n, t); });
    if (!x.last) [...e.querySelector('.beads').children].forEach((d, i) => d.classList.toggle('on', i < l)); });
}
/* The Canopy Gardens (CIFI's crew): K-7s are placed at posts like points into roots. */
const postsFull = S => S.free > 0 && crewAll(S) - S.free >= crewWork(S);
function vGardens(){
  if (!postOpen(S, selP)) selP = 'sapline';
  build('v-gardens', [ABOUT.k7s.on(), loneKey('gardens'), selP, S.share, S.au.crew, retOpen(S), S.sec, S.posted.length > 0].join('|'), () => { const x = PB[selP]; return `${loneNote('gardens')}${spots('gardens', 'pod', POSTS.filter(x => postOpen(S, x.id)), selP)}${BREAK}
    ${panel('post', x.id, x.name, x.txt, 'Place', `<button class="btn" id="unpost" data-act="unpost" data-id="${x.id}" aria-label="Take 1 back: ${x.name}">Take 1 back</button>`)}
    <div class="head"><h2>The Canopy Gardens</h2><div class="stat"><div class="c">${aboutBtn('k7s', 'ca', 'K-7s')}</div></div></div>
    <div class="panel"><div class="prog"><p><span id="cw"></span><span class="num" id="cr"></span></p><div class="bar g"><i id="cf"></i></div></div>
      ${autoCrewOpen(S) ? hop('crew', S.share, 'K-7s go to their posts') : ''}</div>
    <div class="tr"><button class="btn" id="clearcrew" data-act="clearcrew" style="white-space:nowrap" ${S.posted && S.lock !== 'gardens' ? '' : 'disabled'}>Take all back</button></div>${BREAK}
    <small id="cn"></small>${S.sec >= 5 ? '<small id="cx"></small>' : ''}`; });
  const n = crewAll(S), full = n >= crewMax(S), q = tendReq(S);
  T('ca', n); T('cw', full ? 'Every bed is empty' : `K-7 number ${n + 1} is growing`); T('cr', full ? '' : `${fmt(S.tp)} of ${fmt(q)} pulses`); X('cf', full ? 1 : S.tp / q);
  T('cn', S.lock === 'gardens' ? `${S.free} waiting, under ward-lock.` : postsFull(S) ? `${n - S.free} at work, as many as have a place here, and ${S.free} waiting along the beds.` : `${S.free ? `${S.free} waiting for a post. ` : ''}By hand, a post takes K-7s until it is ${AHEAD} ahead of the emptiest one.${HELD}`); T('cx', `Wherever they work, all of them warm the Hearth Tree\u2019s fire: it grows \u00d7${fx(fireK7(S))} as fast, each one \u00d7${FIRE_K7}${atLit()}.${k7Twice(S) ? ` All together they make everything \u00d7${fx(k7All(S))} stronger, each one by more than the one before.` : ''}`);
  POSTS.filter(x => postOpen(S, x.id)).forEach(x => { const k = S.crew[x.id], on = crewRoom(S) && postRoom(S, x.id); spotSet('pod', x, k / GLOW_POST, String(k), false, on, `K-7s here${on ? ', one more can go here' : ''}`); });
  const may = crewRoom(S), room = postRoom(S, selP), shut = shareOf(S, 'gardens') === 0; $('unpost').disabled = !S.crew[selP] || S.lock === 'gardens';
  btnState('post', selP, may && room, false, 0, 'Place', shut ? 'no place here' : S.lock === 'gardens' ? 'ward-lock' : !S.free ? 'none waiting' : postsFull(S) ? 'posts are full' : room ? '1 K-7' : `${AHEAD} ahead`);
  T('post-now', `${S.crew[selP]} here. ${PB[selP].what} \u00d7${fx(crewV(S, selP))}${selP === 'hush' && S.late ? `, without ${S.late} moved here in this life. They bring echoes from the return after next` : ''}`); T('post-next', `Each one \u00d7${PB[selP].per}${PB[selP].tends && crewAll(S) < crewMax(S) ? `, and K-7s grow ${selP === 'beds' ? 8 : 4}% faster` : ''}`);
}
/* The Ember Crown: the Hearth Tree, one branch for each step of its fire. It burns by itself; the page shows how far it is and what feeds it. */
const TIPS = [[24, 45], [78, 50], [11, 48], [86, 35], [19, 31], [72, 34], [36, 37], [66, 24], [30, 23], [50, 27]];   // where each branch burns on the picture, in percent; lit from the lowest up
const allFrom = () => S.core.all || (!S.mem.keep && roundsWon(S) && tabOpen.eddy()) ? 'eddy' : 'grafts';   // the page that tells of it: rounds won stand on the Eddy's
const feeds = () => [['Ember root', 'roots', 'Roots', graftV(S, 'coal'), S.life.graft.coal / GB.coal.max, 'coal'], ['Kiln', 'bark', 'the Bark', barkV(S, 'kiln'), part1(S.bark.kiln, BB.kiln), 'kiln'], ['Hearthfire', 'mind', 'WARDEN', studyV(S, 'hearth'), part1(S.study.hearth, SB.hearth), 'hearth'], ['K-7s', 'gardens', 'the Gardens', fireK7(S), crewAll(S) / crewMax(S), '']]
  .concat(S.returns && memOpen(S, 'warm') ? [['Warm hands', 'grafts', 'Grafts', memV(S, 'warm'), part1(S.mem.warm, MB.warm), 'warm']] : [])   // name, page, what the page is called, what it does, how far it is, the upgrade
  .concat(S.returns && memOpen(S, 'mfire') ? [['Guarded coals', 'grafts', 'Grafts', memV(S, 'mfire'), part1(S.mem.mfire, MB.mfire), 'mfire']] : [])
  .concat(leanV(S, 'fire') > 1 ? [['WARDEN leans in', 'lean', 'what is said of this turning', leanV(S, 'fire'), 1, '']] : [])
  .concat(S.core.fire ? [['The core', 'eddy', 'the Eddy', coreV(S, 'fire'), S.core.fire / GLOW_CORE, 'fire']] : [])
  .concat(allV(S) > 1 && tabOpen[allFrom()]() ? [['Everything', allFrom(), allFrom() === 'eddy' ? 'the Eddy' : 'Grafts', allV(S), Math.log(allV(S) / roundV(roundsWon(S)) / memV(S, 'lasting') / graftV(S, 'below') / studyV(S, 'sum')) / Math.log(243), allFrom() === 'eddy' ? 'all' : 'keep']] : []);   // what makes everything stronger, the fire too: 243 is all five of its upgrades full, without the rounds won and what has no last level: a memory, a root and a study
const codesLeft = () => { const g = studyGain(S) / STUDY_P * pulseN(S); return Math.ceil((CODES_P - S.codes) / g) * pulseMs(S); };   // how long at the pace of now
function vEmber(){
  const n = S.fire, lit = fireLit(S), rests = fireRests(S), f = feeds(), full = S.blaze >= BLAZE_MAX, none = codesOpen(S) && studyList().every(noLv);
  build('v-ember', [n, pulseM(), f.map(x => x[0]), allFrom(), S.kindled, full, codesOpen(S), none, winterOpen(S), hasCrossed(S)].join('|'), () => `<div class="head pic p-ember"><h2>The Ember Crown</h2><div class="stat"><div><b id="fs"></b><small>${S.kindled ? 'kindled steps' : 'steps of the fire'}</small></div></div>
      <div class="hearth" role="img" aria-label="The Hearth Tree, ${S.kindled ? 'kindled' : `${n} of ${FIRE_MAX} branches burning`}"><i class="on coal" style="left:50.8%;top:91%;--n:0"></i>${TIPS.slice(0, n).map(([x, y], i) => `<i class="on" style="left:${x}%;top:${y}%;--n:${i + 1}"></i>`).join('')}</div></div>${BREAK}
    <div class="panel">
      <p id="fk"></p>${S.kindled ? '<p id="fb"></p>' : ''}${rests ? '<div class="prog"><p><span>WARDEN\u2019s kindling codes</span><span class="num" id="fr"></span></p><div class="bar c"><i id="ff"></i></div><p><span id="fg"></span><span class="num" id="ft"></span></p></div>' : full ? '' : '<div class="prog"><p><span id="fn"></span><span class="num" id="fr"></span></p><div class="bar"><i id="ff"></i></div><p><span id="fg"></span><span class="num" id="ft"></span></p></div>'}</div>
    <small>${rests ? `The whole tree is lit. WARDEN releases the codes for ${fmt(CODES_P)} study points, and then the tree kindles by itself. ${none ? 'No study can take a level in this turning, so all points go there.' : codesOpen(S) ? 'Every study is finished, so all points go there.' : 'Points go there once every study is finished.'} A return keeps what is already there.`
      : S.kindled ? `The fire has no last step now. Each one makes all sap \u00d7${BLAZE}. A return leaves it burning${winterOpen(S) ? `; ${keeps(S, FREE) ? 'each new step sets core memories at once' : `the Eddy takes ${keepsNext(KEEP_FIRE) ? 'every step since the kindling' : 'the whole fire'} and sets core memories for ${hasCrossed(S) ? 'its new steps' : S.winters ? 'it at a good time' : 'it'}`}` : ''}.`
      : `The fire grows on every pulse, by itself. Each step makes every pulse count ${pulseM() > 1 ? pulseM() : 'once'} more: for sap, growths, rings, the Bark, studies, K-7s and the fire itself. A return leaves it burning.`}</small>
    ${rests ? '' : `<h2>What feeds it</h2><div class="coals${f.length > 5 ? ' two' : ''}">${f.map((x, i) => `<button class="coal" id="coal-${i}" data-act="visit" data-id="${x[1]}" data-v="${x[5]}"><i></i><b>${x[0]}</b><span id="fv-${i}"></span></button>`).join('')}</div>`}`);
  T('fs', S.kindled ? S.blaze : `${n} of ${FIRE_MAX}`); T('fk', pulseN(S) === 1 ? 'Every pulse counts once.' : `Every pulse counts ${pulseN(S)} times.`); if (S.kindled) T('fb', `The kindled fire makes all sap \u00d7${fx(blazeV(S))}.`);
  if (rests) {
    const on = codesOpen(S); T('fr', `${fmt(S.codes)} of ${fmt(CODES_P)} points`); X('ff', S.codes / CODES_P); T('fg', on ? `+${fmt(studyGain(S))} every ${STUDY_P} pulses` : 'Studies come first'); T('ft', on ? `${dur(codesLeft())} left` : ''); return;
  }
  const g = pulseN(S) * fireGain(S), q = fireReq(S);
  if (!full) { T('fn', `Step ${n + S.blaze + 1 - (S.kindled ? FIRE_MAX : 0)}`); T('fr', `${fmt(S.burn)} of ${fmt(q)} heat`); X('ff', S.burn / q); T('fg', `+${fmt(g)} a pulse`); T('ft', `${dur(Math.ceil((q - S.burn) / g) * pulseMs(S))} left`); }
  f.forEach((x, i) => { const e = $('coal-' + i), v = `\u00d7${fx(x[3])}`, l = `${x[0]}, ${v}, opens ${x[2]}`; T('fv-' + i, v); setG(e, x[4]); e.classList.toggle('full', x[4] >= 1); if (e.getAttribute('aria-label') !== l) e.setAttribute('aria-label', l); });
}
/* The Watch (CIFI's hunters): the Thorns fight by themselves. The page shows the ground they stand on and both sides, and husks are spent here. */
const GROUND_PIC = ['watch', 'watch', 'watch', 'hive', 'hive', 'kernel'], GLOW_THORN = 100;
const huskList = () => HUSKS.filter(() => huskOpen(S));
function vWatch(){
  const W = S.fight, over = hiveLoose(S), G = GROUNDS[W.g], list = huskList(), clear = W.g >= HIVE;
  build('v-watch', [W.g, list.map(x => x.id).join(), autoHuskOpen(S), S.autoHusk, resting(S), practised(S)].join('|'), () => `<div class="head pic ground p-${over ? 'watch' : GROUND_PIC[W.g]}"><h2>${over ? 'The Watch' : G.name}</h2><div class="stat"><div><b id="wst"></b><small>${over ? 'grounds won' : `of ${WAVES} fights won`}</small></div></div></div>
    <div><div class="marks" aria-hidden="true">${GROUNDS.map((x, i) => `<div class="bar${x.hive ? ' c' : ''}"><i id="wm-${i}"></i></div>`).join('')}</div><p class="sides"><small>Selene${clear ? ', clear' : ''}</small><small>The hive${over ? ', cut loose' : ''}</small></p></div>
    <div class="panel">${over ? '' : `<div class="side"><img src="css/art/thorn.webp" alt="" width="48" height="48"><div class="prog"><p><span id="wtn"></span><span class="num" id="wth"></span></p><div class="bar g"><i id="wtf"></i></div></div></div>
      <div class="side"><img src="css/art/boarder.webp" alt="" width="48" height="48"><div class="prog"><p><span id="wbn"></span><span class="num" id="wbh"></span></p><div class="bar c"><i id="wbf"></i></div></div></div>`}
      <p id="wsay"></p>${practised(S) ? `<p id="wprac">The core remembers this ground: the Thorns have won it once, and take it ${PRACTISED} times as fast.</p>` : ''}${over ? '' : '<small>They fight by themselves, also in time away. When they fall they rest, then begin this ground again. A ground that is won stays won.</small>'}</div>
    ${over ? '' : `${BREAK}<div class="head"><h2>Husks</h2><div class="stat"><div><b id="hkn"></b><small id="hkr"></small></div></div></div>`}
    ${autoHuskOpen(S) && !over ? hop('husk', S.autoHusk, 'Husks spend themselves') : ''}
    ${list.map(x => `<div class="row plain hk" id="hk-${x.id}"><div><h3>${x.name}</h3><small>${x.txt}</small><span class="num" id="hkl-${x.id}"></span><span class="num nx" id="hkx-${x.id}"></span></div>${buyBtn('husk', x.id, 'Make')}</div>`).join('')}`);
  T('wst', over ? GROUNDS.length : W.st); GROUNDS.forEach((x, i) => X('wm-' + i, i < W.g ? 1 : i > W.g ? 0 : (W.st + W.k / PACK) / WAVES));
  if (!over) {
    const hp = thorn(S, 'hp'), f = foeNow(S), rest = W.rest > 0, h = rest ? 0 : W.hp || hp, e = W.eh || f.hp, last = W.st === WAVES - 1;
    T('wtn', `The Thorns, level ${W.lv}`); T('wth', `${fmt(h)} of ${fmt(hp)}`); X('wtf', h / hp); T('wbn', `${last ? 'Strong boarder' : 'Boarder'} ${W.k + 1} of ${PACK}`); T('wbh', `${fmt(e)} of ${fmt(f.hp)}`); X('wbf', e / f.hp);
    T('wsay', rest ? `The Thorns fell and are resting. They begin this ground again in ${Math.ceil(W.rest / (practised(S) ? PRACTISED : 1))} s.` : clear ? 'The Thorns are fighting inside the hive.' : 'The Thorns are fighting the boarders inside Selene.'); T('hkr', `+${fmt(f.husk)} a boarder`);
  } else { T('wsay', 'The hive is cut loose. The fight is over, and the Thorns keep watch.'); return; }
  T('hkn', fmt(W.husk));
  list.forEach(x => {
    const l = W.up[x.id], mx = l >= x.max, c = huskCost(S, x.id), ok = !mx && W.husk >= c; setG($('hk-' + x.id), l / GLOW_THORN);
    T('hkl-' + x.id, `Level ${l}. ${x.eff(l)}`); T('hkx-' + x.id, mx ? '' : `Next: ${x.eff(l + 1)}`); btnState('husk', x.id, ok, mx, W.husk / c, mx ? 'Done' : 'Make', mx ? '' : `${fmt(c)} husk${c === 1 ? '' : 's'}`);
  });
}
/* The ground (0.60.0): the site on Tessaly, with a menu of its own. Site: what is planted. Guard: how the Thorns stand. Every number comes from the rules; the page only plants and chooses */
const onGround = () => (tab === 'site' && groundOpen(S)) || tab === 'guard', placeIs = () => PLACES.find(x => x.id === S.land.place) || PLACES[0], YEARS = ['', 'The first year', 'The second year', 'The third year', 'The fourth year', 'The fifth year'];
let aboard = 'grow', before = 'grow', selE = 'core';   // the page to go back to on Selene; the one More or the Log was opened from; which of the Eddy's two tabs is open
const kindsNow = () => BUILDS.map((x, i) => i).filter(i => BUILDS[i].from <= S.site.y);
const grownNow = () => kindsNow().reduce((a, i) => a + S.site.lv[BUILDS[i].id], 0), roomNow = () => kindsNow().length * buildMax(S), foughtNow = () => WILD - wildLeft(S);   // of this year's room, and of this year's fights
const some = n => n < 100 ? fmt(Math.floor(n)) : fmt(n), rate = n => n < 10 ? n.toFixed(2) : fmt(n);
const MAT = ['forage', 'crystal', 'wood'], MAT_SAY = ['forage', 'crystals', 'wood'];
const costSay = c => c.map((n, k) => n > 0 ? `${fmt(Math.ceil(n))} ${MAT_SAY[k]}` : '').filter(Boolean).join(', ');
const buildDoes = (id, l) => id === 'tree' ? `Forage, crystals, wood and the guard \u00d7${fx(treeV(l))}` : id === 'store' ? `Forage \u00d7${fx(upV(l))}, wood \u00d7${fx(upHalf(l))}` : id === 'well' ? `Crystals \u00d7${fx(upV(l))}, wood \u00d7${fx(upHalf(l))}` : id === 'hedge' ? `The guard \u00d7${fx(upV(l))}` : id === 'nursery' ? `Buildings grow \u00d7${fx(moreV(l))} as fast` : id === 'hall' ? `Forage, crystals and wood \u00d7${fx(moreV(l))}` : '';
// The homes by rows: what each row helps, how many of it stand, and what they do (0.118.0)
const ROW_SAY = {forage:'Forage', crystal:'Crystals', wood:'Wood', guard:'The guard'}, homeDoes = (on, v) => on === 'grow' ? `Buildings grow \u00d7${fx(v)} as fast` : `${ROW_SAY[on]} \u00d7${fx(v)}`, homeRow = on => HOME_ROWS.find(x => x.on === on).name;
const homesHtml = () => `<div class="homes">${HOME_ROWS.slice(0, S.site.y).map((x, k) => `<div><b>${x.name}</b><span class="num" id="hn-${k}"></span><small>${x.txt}</small><span class="num wide" id="hd-${k}"></span></div>`).join('')}</div>`;
const hereHead = (h, a, b) => `<div class="head pic ground p-${S.land.place || 'tessaly'}"><h2>${h}</h2><div class="stat"><div><b id="${a}"></b><small>${b}</small></div></div></div>`;
// Before she has landed (0.112.0, owner's pick): a pop-up asks each time, once for each time through the Eddy. After Not yet the button on this page, the bar at the top, the dot and the list of what waits for a tap stay. The first time the pop-up leads to the three places, later she lands where she did before
const downOpen = S => groundOpen(S) && canLand(S);
let landAsks = true, askedLand = null;   // landAsks: off in browser checks that are about something else. askedLand: {S, at}: the game that was asked, and at which time through and landing. A question asked anew is another one, so an old one still waiting in the row closes. Nothing of it is in the save: an opened game asks again
const awayOpen = () => busy || S.due > 0 || S.run > 0;   // time away that is not played or stored yet passed before the landing, so it must not run on the new site
function landNow(id){ if (awayOpen()) { askedLand = null; return; } if (!land(S, id)) return; beats(); save(); selD = 'site'; go('site'); }
function askLand(){
  if (!landAsks || !downOpen(S) || awayOpen()) { askedLand = null; return; } const at = S.winters + '|' + S.land.n; if (askedLand && askedLand.S === S && askedLand.at === at) return; const me = askedLand = {S, at}, over = () => askedLand !== me || S !== me.S || awayOpen() || !downOpen(S);
  if (S.land.n) say({over, h:'Land on Tessaly?', x:'<p>Selene is over Tessaly again, and the pods are ready. Once they go down, the K-7s gather, the forest comes and the first year begins. Until then everything down there waits, also in time away.</p>', b:[['Land', () => landNow(S.land.place)], ['Not yet']]});
  else say({over, h:'The way down is open', x:'<p>There are three places to land. The first year on Tessaly begins once one is picked and confirmed.</p>', b:[['See the places', () => ACT.toward('site')], ['Not yet']]});
}
const backSay = () => !crossed(S) ? 'Selene is on her way back to Tessaly.' : !hiveLoose(S) ? 'The hive still holds Selene. Once it is cut loose she can go on.' : `One life still has to make enough sap for orbit: ${fmtSap(S, S.life.made)} of ${fmt(ORBIT)}.`;
const landHtml = () => S.land.n ? `${hereHead(placeIs().name, 'gy', 'landings')}<div class="panel"><p>Nothing stands here now. The Eddy took the site, and it has to be built anew.</p>${canLand(S) ? `<p>The pods are ready. Until they go down everything here waits, also in time away.</p><button class="btn pri" id="land-${placeIs().id}" data-act="land" data-id="${placeIs().id}">Land</button>` : '<p id="gback"></p>'}<small>${canLand(S) ? '' : 'Once she can land again, a pop-up asks. '}${plantsSelf(S) ? 'Every kind plants itself again, the hearth tree first.' : 'The K-7s plant it by hand again, the hearth tree first. What is attuned goes in by the row.'}</small></div>`
  : `<div class="head"><h2 id="land-h">A place to land</h2></div><p>${canLand(S) ? 'Pick the place where Selene sets down. No place is stronger than another, and she comes back to the same one every time.' : '<span id="gback"></span>'}</p>${PLACES.map(x => `<div class="pic room sec p-${x.id}"><div><h3>${x.name}</h3><small>${x.txt}</small></div></div>${canLand(S) ? `<button class="btn pri" id="land-${x.id}" data-act="land" data-id="${x.id}" aria-label="Land here: ${x.name}">Land here</button>` : ''}`).join('')}`;
// Tessaly's page (0.106.0, owner's wish): the chart from the edge of the system on, with the places to land below it. Once she has landed the site comes first, and the chart is its second half
let selD = 'site'; const chartOnly = () => S.land.n === 0, siteTabs = () => !chartShow(S) ? '' : `<div class="seg gtabs" role="group" aria-label="Tessaly">${[['site', 'Site'], ['chart', 'Chart']].map(([v, t]) => `<button data-act="dtab" data-id="${v}" aria-pressed="${selD === v}">${t}</button>`).join('')}</div>`;
function vChart(){
  const first = chartOnly(), pick = first && groundOpen(S);
  build('v-site', ['chart', first, pick, pick && canLand(S), chartShow(S), scansDone(S)].join('|'), () => `${first ? '' : siteTabs()}${chartShow(S) ? chartHtml() : ''}${pick ? BREAK + landHtml() : ''}`);
  if (chartShow(S)) chartNow(); if (pick) T('gback', backSay());
}
function vSite(){
  if (chartOnly() || (selD === 'chart' && chartShow(S))) return vChart();
  const W = S.site, on = landed(S), done = siteDone(S), list = on ? kindsNow() : [], tree = W.lv.tree > 0;
  build('v-site', [on, S.land.n, S.land.place, W.y, done, tree, canLand(S), S.land.att.join(), resting(S), siteAutoOpen(S), S.autoSite].join('|'), () => siteTabs() + (!on ? landHtml() : `${hereHead(placeIs().name, 'gy', `of ${roomNow()} grown`)}
    <div class="panel"><div class="mats">${MAT.map((k, i) => { if (k === 'crystal' && W.y < 2) return ''; const on = ABOUT[k].on(), e = on ? 'button' : 'div'; return `<${e}${on ? ` class="mat" data-act="about" data-id="${k}" aria-haspopup="dialog"` : ''}><small>${MAT_NAME[i]}</small><b class="num" id="gm-${k}"></b><span class="num" id="gr-${k}"></span></${e}>`; }).join('')}</div>
      <div class="prog"><p><span>${YEARS[W.y]}</span><span class="num" id="gyr"></span></p><div class="bar g"><i id="gyf"></i></div></div>
      <small>${done ? 'Everything stands, and every fight is won. The site runs by itself.' : W.y < GROUND_YEARS ? 'The year ends once every place is grown and every fight is won. The next one brings more room.' : 'The year ends once every place is grown and every fight is won.'}</small>${siteAutoOpen(S) && !done ? hop('site', S.autoSite, 'Buildings plant themselves') : ''}</div>
    ${list.map((i, n) => { const x = BUILDS[i], shut = i > 0 && !tree; return `${n === 2 ? BREAK : ''}<div class="row plain hk${shut ? ' off' : ''}" id="gb-${x.id}"><div><h3>${x.name} <span class="num lv" id="gl-${x.id}"></span></h3><small>${shut ? 'Nothing is planted here until the hearth tree stands.' : x.txt}</small>${shut ? '' : `<span class="num" id="gd-${x.id}"></span><span class="num nx" id="gx-${x.id}"></span>`}<small id="ga-${x.id}"></small></div>${shut ? '' : buyBtn('plant', x.id, 'Plant')}${x.id === 'home' && !shut ? homesHtml() : ''}</div>`; }).join('')}`));
  if (!on) { T('gy', S.land.n); if (!canLand(S)) T('gback', backSay()); return; }
  const r = siteRates(S); T('gy', grownNow()); MAT.forEach((k, i) => { T('gm-' + k, some(W[k])); T('gr-' + k, done ? '' : `+${rate(r[i])} a second`); });
  T('gyr', `${foughtNow()} of ${WILD} fights won`); X('gyf', (grownNow() / roomNow() + foughtNow() / WILD) / 2);
  list.forEach(i => {
    const x = BUILDS[i], l = W.lv[x.id], mx = l >= buildMax(S), c = buildCost(S, i), left = W.left[x.id], have = Math.min(...MAT.map((k, n) => c[n] > 0 ? W[k] / c[n] : 1)), n = rowOf(S, i), paid = W.row[x.id], want = W.want[x.id];
    T('gl-' + x.id, `${l} of ${buildMax(S)}`); setG($('gb-' + x.id), l / buildMax(S)); if (i > 0 && !tree) return;
    T('gd-' + x.id, buildDoes(x.id, l)); T('gx-' + x.id, mx || !buildDoes(x.id, l) ? '' : 'Next: ' + buildDoes(x.id, l + 1));
    if (x.id === 'home') HOME_ROWS.slice(0, W.y).forEach((h, k) => { const m = homesIn(S, k); T('hn-' + k, `${m} of ${ROOM}`); T('hd-' + k, homeDoes(h.on, moreV(m))); });
    const last = left && !want && !paid && l + 1 >= buildMax(S), next = costSay(left ? buildCost(S, i, l + 1) : c);
    T('ga-' + x.id, mx ? 'No more room this year.' : last ? 'The last one this year.' : paid || want ? `${paid ? `${paid} more in this row, paid for.${want ? ' ' : ''}` : ''}${want ? `${want} more ${paid ? 'after it' : 'in this row'}. ${paid ? '' : `${left ? 'The next costs' : 'Waits for'} ${next}.`}` : ''}`.trim()
      : `${plantsSelf(S) ? resting(S) ? 'Waits: automatic buying is off. ' : i ? 'Plants itself. ' : 'Grows by itself. ' : attuned(S, i) ? `Attuned: a row of up to ${ROW} at one tap. ` : l ? `Attuned after ${ATTUNE - l} more. ` : ''}${n > 1 ? 'The first costs' : 'Costs'} ${next}.`);
    btnState('plant', x.id, n > 0, mx, left ? 1 - left / buildSecs(S, i) : have, mx ? 'Full' : n ? (i || !l ? 'Plant' : 'Grow') + (n > 1 ? ' ' + n : '') : left ? 'Growing' : want ? 'Waiting' : i || !l ? 'Plant' : 'Grow', mx ? '' : left || !want ? `${left || buildSecs(S, i)} s` : '');
  });
}
// What the wildlife has learned: how much of each way to stand guard it shrugs off, and how it looks by the one it knows best
const LOOKS = {none:{name:'Soft all over', txt:'It has met nothing of hers yet.'}, reach:{name:'Thorn-bristled', txt:'It has grown the thorns that struck it from afar.'}, wall:{name:'Bark-plated', txt:'It has grown the bark it leaned on.'}, snare:{name:'Resin-slick', txt:'It has grown the resin that held it.'}, all:{name:'Hers all over', txt:'It has grown thorns, bark and resin, all at once.'}};   // all: from the third year on, once it knows every way alike
const lookNow = () => LOOKS[lookOf(S)];
const choice = () => !!S.told.learns || S.site.wild >= WILD / 2 || S.site.y > 1 || S.land.n > 1;   // the choice comes with the sixth fight, and stays
function vGuard(){
  const W = S.site, on = landed(S), rests = !on || wildLeft(S) <= 0, pick = choice();
  build('v-guard', [on, W.y, S.land.place, rests, pick, S.land.stand, siteDone(S), !!S.told.dusk].join('|'), () => !on ? '' : `${hereHead('Guard', 'uw', `of ${WILD} fights won`)}
    <div class="panel"><div class="side"><img src="css/art/thorn.webp" alt="" width="48" height="48"><div class="prog"><p><span>The Thorns</span><span class="num" id="up"></span></p></div></div>
      <div class="side"><img id="ui" src="css/art/wild.webp" alt="" width="48" height="48"><div class="prog"><p><span id="un"></span><span class="num" id="uh"></span></p><div class="bar c"><i id="uf"></i></div><small id="ul"></small></div></div>
      <small>${rests ? siteDone(S) ? S.told.dusk ? 'At dusk the forest comes to the line and does not push. The Thorns let it be.' : 'The forest has gone quiet, and the Thorns keep watch.' : 'This year\u2019s fights are won. The forest comes again once the site has grown its fill.' : 'The Thorns hold every time, also while the game is closed. A harder fight takes longer. Nothing that stands is ever lost.'}</small></div>
    ${pick ? `${BREAK}<div class="fld"><p>How the Thorns stand<small>Shared out evenly works best over a long watch: no way is met often enough to be learned well.</small></p><div class="seg stands" role="group" aria-label="How the Thorns stand">${[['', 'Evenly'], ...STANDS.map(x => [x.id, x.name])].map(([v, t]) => `<button data-act="stand" data-id="${v}" aria-pressed="${S.land.stand === v}">${t}</button>`).join('')}</div></div>
    <div class="panel learnt"><h3>What the forest has learned</h3>${STANDS.map(x => `<div class="prog"><p><span><b>${x.name}</b><br><small>${x.txt}</small></span><span class="num" id="uk-${x.id}"></span></p><div class="bar c"><i id="ub-${x.id}"></i></div></div>`).join('')}<small>The more it meets a way, the less that way does to it. What it stops meeting, it forgets.</small></div>` : ''}`);
  if (!on) return; const p = guardPow(S), hp = wildHp(S);
  T('uw', foughtNow()); T('up', `strength ${rate(p)}`); T('un', rests ? 'The forest' : `Fight ${foughtNow() + 1} of ${WILD}`); T('uh', rests ? 'quiet' : `${dur(Math.ceil((hp - W.hit) / p) * 1000)} left`); X('uf', rests ? 0 : 1 - W.hit / hp); { const k = lookNow(), w = Object.keys(LOOKS).find(x => LOOKS[x] === k), src = `css/art/wild${w === 'none' ? '' : '-' + w}.webp`; if ($('ui').getAttribute('src') !== src) $('ui').src = src; T('ul', `${k.name}.${k === LOOKS.none && S.site.wild > 0 ? '' : ' ' + k.txt}`); }
  if (pick) STANDS.forEach((x, i) => { T('uk-' + x.id, `keeps ${Math.round((1 - LEARN * W.met[i]) * 100)}%`); X('ub-' + x.id, W.met[i]); });
}
// The Eddy's second tab: what Selene has learned of the ground, bought with the points a time through sets for a site that came further than any before
const footTab = () => S.trial === '' && S.land.n > 0, FOOT = n => `${fmt(n)} foothold${n === 1 ? '' : 's'}`, footNext = () => GROUND.some(x => S.land.core[x.id] < CORE_MAX && S.land.pts >= groundCost(S, x.id));
const eddyTabs = () => !footTab() ? '' : `<div class="seg etabs" role="group" aria-label="What the core keeps">${[['core', 'Core memories'], ['foot', 'Footholds']].map(([v, t]) => `<button data-act="etab" data-id="${v}" aria-pressed="${selE === v}">${t}</button>`).join('')}</div>`;
const GROUND_SAY = {grow:'Every building grows', forage:'Forage', crystal:'Crystals', wood:'Her wood', guard:'The guard'}, footSay = (id, l) => id === 'grow' ? `Buildings grow \u00d7${fx(groundV(l))} as fast` : `${GROUND_SAY[id]} \u00d7${fx(groundV(l))}`;
const stepsAll = STEPS * GROUND_YEARS;
function vFoot(){
  const L = S.land;
  build('v-eddy', ['foot', L.n, L.best].join('|'), () => `<h2 class="edh">The Eddy</h2><p class="edy"><small>furthest site</small><b>step ${L.best}</b><small>of ${stepsAll}</small></p>${eddyTabs()}
    <div class="panel foot"><p class="purse2"><b id="fp"></b> <small>to place</small></p><small>What the site on Tessaly brings for good, each time she goes through the Eddy.</small><p id="fg2"></p><div class="bar c"><i id="fgf"></i></div>
      <small>Every quarter of a year\u2019s buildings is a step. A time through the Eddy sets footholds for the steps past her furthest: 1 for the first step, 2 for the second, and so on.</small></div>
    <div class="tr"><p>Place what is left<small>The lowest place first, until nothing more can be placed</small></p><button class="btn" id="footall" data-act="footall">Share out</button></div>${BREAK}
    ${GROUND.map(x => `<div class="row plain hk" id="fr-${x.id}"><div><h3>${x.name}</h3><small>${x.txt}</small><span class="num" id="fl-${x.id}"></span><span class="num nx" id="fx-${x.id}"></span></div>${buyBtn('foot', x.id, 'Place')}</div>`).join('')}`);
  const n = siteSteps(S), g = groundGain(S), none = !footNext(); T('fp', fmt(L.pts)); T('fg2', !landed(S) ? 'She has not landed again yet. No site, no footholds.' : `The site stands at step ${n} of ${stepsAll}. ${g ? `Going in now sets ${FOOT(g)}.` : L.best >= stepsAll ? 'Every step there is so far has set its footholds.' : 'Going in now sets none.'}`); X('fgf', n / stepsAll); if ($('footall').disabled !== none) $('footall').disabled = none;
  GROUND.forEach(x => { const l = L.core[x.id], mx = l >= CORE_MAX, c = groundCost(S, x.id); setG($('fr-' + x.id), l / GLOW_CORE); T('fl-' + x.id, `Level ${l}. ${footSay(x.id, l)}`); T('fx-' + x.id, mx ? '' : `Next: ${footSay(x.id, l + 1)}`); btnState('foot', x.id, !mx && L.pts >= c, mx, L.pts / c, mx ? 'Full' : 'Place', mx ? '' : `for ${c}`); });
}
// The way to the next thing that opens, for the bar at the top. met(T) says whether a game T has got there, short(T) what it still lacks; both are asked of the copy that looks ahead (wayAhead). tap: nothing but a tap leads on. hand: it stands still without one, so the look ahead also notes when the next building can be planted
const met = {sec:k => T => T.sec > k, fire:k => T => T.fire > k || T.kindled, blaze:k => T => T.blaze > k, year:k => T => T.site.y > k || siteDone(T)};
const LACK = {sap:() => 'sap', hull:() => 'the open wounds in the hull', hive:() => 'the fight on the Watch', scan:() => 'the scans for the chart', times:T => { const n = TIMES - T.winters; return `${n} more time${n === 1 ? '' : 's'} through the Eddy`; }};
const lacks = o => T => Object.keys(o).filter(k => o[k](T)).map(k => LACK[k](T));
const SHORT = {orbit:lacks({sap:T => T.best < ORBIT / sapU(T), hive:T => !hiveLoose(T), scan:T => !mapped(T)}), times:lacks({times:T => T.winters < TIMES}),
  sec:n => lacks({sap:T => T.life.made < n.at / sapU(T) && !(n.id === 'tessaly' && T.held), hull:T => !!n.hull && !hullOk(T), hive:T => n.id === 'tessaly' && !hiveLoose(T), times:T => n.id === 'tessaly' && T.winters < TIMES && !hasCrossed(T)})};
function goal(){
  const L = S.life;
  if (onGround() && landed(S) && !siteDone(S)) return {hand:true, met:met.year(S.site.y), t:`${YEARS[S.site.y]} on Tessaly`, f:grownNow() / roomNow(), pct:`${grownNow()} of ${roomNow()}`};
  if (downOpen(S)) return {tap:true, t:S.land.n ? 'Tessaly: land again' : 'Tessaly: pick the place to land', f:1, pct:''};
  if (seedsLeft(S) > 0) return {met:T => seedsLeft(T) === 0, t:'Tessaly: the way down opens', f:1 - seedsLeft(S) / SEEDS_MS, pct:`${Math.ceil(seedsLeft(S) / 60000)} min left`};
  if (S.sec >= 4 && !retOpen(S)) return {met:retOpen, t:`Grafts: tend ${RET_AT} K-7s`, f:crewAll(S) / RET_AT, pct:`${crewAll(S)} of ${RET_AT}`};
  if (S.sec >= 5 && !fireLit(S)) return {met:met.fire(S.fire), t:`The Hearth Tree: step ${S.fire + 1} of ${FIRE_MAX}`, f:S.burn / fireReq(S), pct:`${Math.floor(S.burn / fireReq(S) * 100)}%`};
  if (fireRests(S)) return {met:T => T.kindled, t:codesOpen(S) ? 'The kindling: WARDEN\u2019s codes' : 'The kindling: finish every study', f:S.codes / CODES_P, pct:`${Math.floor(S.codes / CODES_P * 100)}%`};
  if (S.sec === SECTIONS.length - 1 && !arrived(S)) return S.best < ORBIT / sapU(S) ? {met:arrived, short:SHORT.orbit, t:`Orbit: ${fmt(ORBIT)} sap in one life`, f:logSap(S, L.made) / Math.log10(ORBIT), pct:fmtSap(S, L.made)} : !hiveLoose(S) ? {met:arrived, short:SHORT.orbit, t:'Orbit: cut the hive loose', f:waveOf(S) / FOES.length, pct:`${S.fight.g} of ${GROUNDS.length} grounds`} : {met:arrived, short:SHORT.orbit, t:'Orbit: the chart of the system', f:S.scan / SCAN_ALL, pct:`${scansDone(S)} of ${SCANS.length} scans`};
  if (crossed(S) && LONE.some(x => loneOn(S, x.id) && whole(S, x.id))) return S.trip.sap ? {met:hiveLoose, t:'Orbit: cut the hive loose', f:waveOf(S) / FOES.length, pct:`${S.fight.g} of ${GROUNDS.length} grounds`} : {met:T => T.trip.sap, t:`Orbit: ${fmt(ORBIT)} sap in one life`, f:logSap(S, L.made) / Math.log10(ORBIT), pct:fmtSap(S, L.made)};   // something is left alone: the way to orbit counts again
  if (S.sec === SECTIONS.length - 1 && burning(S)) return {met:met.blaze(S.blaze), t:`The kindled fire: step ${S.blaze + 1}`, f:S.burn / fireReq(S), pct:`${Math.floor(S.burn / fireReq(S) * 100)}%`};
  if (heldBack(S)) return {met:T => T.winters >= TIMES, short:SHORT.times, t:'Tessaly: times through the Eddy', f:S.winters / TIMES, pct:`${S.winters} of ${TIMES}`};
  if (atEdge(S)) return {met:hiveLoose, t:'Tessaly: cut the hive loose', f:waveOf(S) / FOES.length, pct:`${S.fight.g} of ${GROUNDS.length} grounds`};
  const n = SECTIONS[S.sec + 1]; if (!n) return null;
  const sapF = logSap(S, L.made) / Math.log10(1 + n.at), hull = n.hull && !hullOk(S);
  if (n.pulses) return {met:met.sec(S.sec), t:`${n.name}: ${fmt(n.at)} sap or ${n.pulses} pulses`, f:Math.max(sapF, L.pulses / n.pulses), pct:`${Math.floor(Math.max(sapF, L.pulses / n.pulses) * 100)}%`};   // how near the nearer of the two is: both numbers would not fit a phone
  return {met:met.sec(S.sec), short:SHORT.sec(n), t:`${n.name}: ${fmt(n.at)} sap in one life${hull ? ', hull mended' : ''}`, f:hull ? Math.min(sapF, S.wounds / HULL) : sapF, pct:fmtSap(S, L.made)};
}
// One line a story, opened by a tap, in chapters (0.92.0). A story not read yet stands open. chap: the chapter chosen, '' for all
let chap = '';
// Beside the stories (0.97.0): Known, how it all hangs together and what is open, and Met. Both go by the normal game's log, also in a stray turning, and show nothing that has not been told. A story nobody has read yet brings Stories back when the log is opened
let logPage = '', selN = 'selene';
const LOG_PAGES = [['', 'Stories'], ['known', 'Known'], ['met', 'Met']], heardOf = ids => ids.split(' ').some(id => mainOf(S).log.includes(id)), knownOpen = () => heardOf('stair');
const logSeg = () => knownOpen() ? `<div class="seg" role="group" aria-label="Pages of the log">${LOG_PAGES.map(([v, t]) => `<button id="logpage-${v}" data-act="logpage" data-id="${v}" aria-pressed="${v === logPage}">${t}</button>`).join('')}</div>` : '';
function knownHtml(){
  const N = KNOWN.nodes.filter(x => heardOf(x.from)), at = id => N.find(x => x.id === id), sel = at(selN) || N[0], asks = KNOWN.asks.filter(x => heardOf(x.from) && (!x.now || x.now(mainOf(S)))), done = x => x.end && heardOf(x.end);
  const ask = x => `<div class="ask"><h3>${x.q}</h3><p>${done(x) ? x.a : x.x + (x.then && heardOf(x.then) ? '<br>' + x.x2 : '')}</p><div class="chaps">${x.clues.split(' ').filter(heardOf).map(id => `<button data-act="clue" data-id="${id}" aria-haspopup="dialog">${STORY.find(b => b.id === id).t}</button>`).join('')}</div></div>`;
  return `<p>${KNOWN.top}</p><div class="panel"><div class="web"><svg viewBox="0 0 390 400" preserveAspectRatio="none" aria-hidden="true">${KNOWN.lines.filter(([a, b, f]) => at(a) && at(b) && (!f || heardOf(f))).map(([a, b, f]) => `<line x1="${at(a).at[0]}" y1="${at(a).at[1]}" x2="${at(b).at[0]}" y2="${at(b).at[1]}"${f ? ' class="maybe"' : ''}/>`).join('')}</svg>${N.map(x => `<button id="known-${x.id}" data-act="known" data-id="${x.id}" aria-pressed="${x === sel}" style="left:${x.at[0] / 3.9}%;top:${x.at[1] / 4}%"><i${x.pic ? ` style="background-image:url(css/art/${x.pic}.webp)"` : ''}>${x.pic ? '' : '?'}</i><span>${x.name}</span></button>`).join('')}</div><p class="say" role="status"><b>${sel.name}.</b> ${sel.x}</p></div>
    ${asks.some(x => !done(x)) ? `<h2>${KNOWN.head}</h2><div class="panel">${asks.filter(x => !done(x)).map(ask).join('')}</div>` : ''}${asks.some(done) ? `<h2>Answered</h2><div class="panel">${asks.filter(done).map(ask).join('')}</div>` : ''}`;
}
function metHtml(){
  const H = mainOf(S), won = GROUNDS.slice(0, H.won || 0).map(x => x.name).join(', '), looks = (H.land || {}).looks || 0, row = (pic, h, t, more) => `<div class="side met"><${pic ? `img src="css/art/${pic}.webp" alt="" width="48" height="48"` : 'i'}>${pic ? '' : '</i>'}<div>${h ? `<h3>${h}</h3>` : ''}<small>${t}</small>${more ? `<small>${more}</small>` : ''}</div></div>`;
  return `<div class="panel">${heardOf('stair') ? row('boarder', 'The boarders', MET.boarder, won ? `Grounds won: ${won}.` : '') : ''}${heardOf('watch') ? row('thorn', 'The Thorns', MET.thorn) : ''}${heardOf('wild') ? LOOK_IDS.map((k, i) => looks & 1 << i || !i ? row(k === 'none' ? 'wild' : 'wild-' + k, LOOKS[k].name, MET.wild[k]) : heardOf('learns') && (k !== 'all' || heardOf('stands2')) ? row('', '', MET.unmet) : '').join('') : ''}</div>`;
}
function vLog(){
  if (logPage && !knownOpen()) logPage = ''; if (logPage) return build('v-log', [logPage, selN, mainOf(S).log.join(), S.trial, (mainOf(S).land || {}).looks, mainOf(S).won, heardOf('whole') && siteDone(mainOf(S))].join('|'), () => `<div class="head"><h2>Ship log</h2></div>${logSeg()}${logPage === 'met' ? metHtml() : knownHtml()}`);
  const has = CHAPTERS.filter(c => S.log.some(id => chapterOf(id) === c.id)); if (!has.some(c => c.id === chap)) chap = '';
  build('v-log', S.log.join() + S.sec + '|' + S.fire + '|' + year(S) + S.trial + hullOk(S) + chap + knownOpen(), () => { const ys = logYears(S), ls = siteYears(S.log);
    const rows = S.log.map((id, i) => [STORY.find(b => b.id === id), ls[i] ? `Tessaly, year ${ls[i]}` : `Year ${ys[i]}`]).filter(x => x[0] && (!chap || chapterOf(x[0].id) === chap));
    return `<div class="head"><h2>Ship log</h2>${newHere() ? '<button class="btn" id="firstnew" data-act="firstnew">First new</button>' : ''}${rows.length > 1 ? '<button class="btn" id="newest" data-act="newest">Newest</button>' : ''}</div>${logSeg()}<p class="yr" id="yr">Year ${year(S)} of ${VOYAGE}</p>${has.length > 1 ? `<div class="chaps" role="group" aria-label="Chapters">${[{id:'', t:'All'}, ...has].map(c => `<button id="chap-${c.id}" data-act="chap" data-id="${c.id}" aria-pressed="${c.id === chap}">${c.t}</button>`).join('')}</div>` : ''}${rows.map(([b, y]) => `<details class="beat${isNew(b.id) ? ' new' : ''}" data-id="${b.id}"${isNew(b.id) ? ' open' : ''}><summary><h3><small>${y}${isNew(b.id) ? ' <i>New</i>' : ''}</small><span>${b.t}</span></h3></summary>${roomPic(b.id)}<p>${storyText(S, b)}</p>${had(b)}</details>`).join('')}${sectionsHtml()}`; });
  seenTales();
}
// q: which entry to open and go to. When the chosen chapter has none like it, all are shown
function toStory(q){ if (logPage) { logPage = ''; draw(); } if (!document.querySelector(q)) { chap = ''; draw(); } const all = document.querySelectorAll(q), e = q.endsWith('.new') ? all[0] : all[all.length - 1]; if (!e) return; e.open = true; toEntry(`#v-log .beat[data-id="${e.dataset.id}"] summary`); }
const FAQ = [
  ['How does it begin?', 'Grow a Rootlet. It draws sap on every pulse, and sap pays for more growths. Each growth makes the one before it: Runners make Rootlets, for example.'],
  ['What are the growths like?', () => grown().map(i => `<b>${GROWTHS[i].name}.</b> ${GROWTHS[i].txt}`).join('<br>')],
  ['What is a pulse?', `The beat of the Heartwood, and the only moment anything happens. It starts at one every ${PULSE_MS / 1000} seconds. It gets faster as more of Selene opens, and with every upgrade that says so. It never beats more often than ${1000 / PULSE_MIN} times a second. The amber heart of the small trunk swells with each one, and light runs outward through its rings.`],
  ['Where does the sap come from?', 'A tap on the sap number at the top shows every source and what the growths are fed by. Below stand the upgrades that can still grow, page by page.'],
  ['What are rings?', 'The progress through one life. Sap rings close as this seedling makes sap, pulse rings as it lives through pulses. Each pulse ring fills from 0. Each ring asks for more than the last, and makes every growth ' + Math.round(RING_GROW * 100 - 100) + '% stronger for this life.'],
  ['What do the lights mean?', () => `The blue-green glow shows how far something has come: dark at the start, brightest when it is full. What has no last level shines fully at ${GLOW_GROW} growths of a kind bought in this life${S.sec >= 4 ? `, ${GLOW_POST} K-7s at one post` : ''}${farOpen(S) && tabOpen.roots() ? `, ${GLOW_ROOT} points in the Plumb root` : ''}${glowLast().length ? ` or ${GLOW_LAST} levels of ${glowLast().join(', ').replace(/, (?=[^,]*$)/, ' and ')}` : ''}${tabOpen.eddy() ? `, and the places in the memory core at ${GLOW_CORE}` : ''}${watchOpen(S) ? `. What husks make for the Thorns does at ${GLOW_THORN} levels` : ''}.${S.sec >= 1 ? ' A yellow outline marks what can be had now' + (studyOpen(S) ? ', and under WARDEN the chosen study' : '') + '.' : ''} A ring at a page\u2019s name in the menu says that something new is there, and the page marks it as new.`],
  ['What are feats?', () => `Goals that are met once, such as growing a certain number of Rootlets or closing a certain number of rings. Each makes all sap \u00d7${fx(FEAT_V[1])} for good. ${retOpen(S) || S.returns ? 'No return' + (tabOpen.eddy() ? ' takes one back, and neither does the Eddy' : ' takes one back') + '. ' : ''}They are under Growths, and new ones show up as more of Selene opens. Pin keeps one of them in sight at the top, with its progress.`],
  ['How do Roots work?', () => `${ringsGive()}${coreRoots(' gives ', ' more')}.${shareOf(S, 'roots') < 1 ? ' New growths open by the rings themselves, the core\u2019s points counted in.' : ''} ${S.sec >= 2 ? 'Most levels multiply' : 'Levels of sap and growths multiply'} what came before; the Heartbeat root${retOpen(S) ? ' and the Echo root add' : ' adds'} the same amount each time.${shareOf(S, 'roots') < 1 ? '' : ' Placing enough points opens new growths, also for later lives.'}${shareOf(S, 'roots') === 0 ? '' : ` The points can be taken back at any time, one by one or all at once, and placed again${autoGraftOpen(S) ? '; if they were placing themselves, that stops until it is switched on again' : ''}.`}${firstLife(S) ? ' ' + LAID_SAY : ''}${S.big ? ' After Selene reaches orbit, the Plumb root grows in every life at home from its first ring, and in no stray turning. Every point in it makes everything 1% stronger (up to 1.2% with stray turnings of Roots won), with no last level, and like the others it empties with each return.' : ''}`, () => S.sec >= 1],
  ['What does the Shattered Bark do?', `One wound is mended every ${WOUND_P} pulses at first, and each gives deadwood. More rings mean more deadwood. Eighty wounds close the hull. After that the old bark is pruned at the same pace, and every cut gives deadwood as before. Held down, Make goes on by itself, faster after a moment.`, () => S.sec >= 2],
  ['What is deadwood for once the Bark is full?', () => `New bark and Nurse logs. They show up on the trunk when everything else there is done${added(S, BB.ash) ? ', and they don\u2019t wait for Ash glaze' : ''}. ${endless(BB.newbark) ? 'They have no last level:' : `In this turning they stop at level ${topLv(S, BB.newbark)}: up to there`} each one costs two and a half times the one before. Nurse logs stop when the last K-7 is up.`, () => S.sec >= 5 && shareOf(S, 'bark') > 0 && (barkFull(S) || S.bark.newbark + S.bark.log > 0)],
  ['How do WARDEN\u2019s studies work?', () => `Every ${STUDY_P} pulses WARDEN gathers points, more with more rings. Under WARDEN, Start sends the points to a study${!S.au.mind ? '. It stops after every level, and the points wait until the next Start' : ' until it is finished, Stop is pressed or another is started'}. ${S.move ? '' : 'Study all that can be paid finishes every level there are points for, then goes on with the cheapest study. '} Finished studies stand in thin rows below the others. ${!autoMindOpen(S) ? '' : 'Their automation pays for levels at every pulse, the dearest first, and with it the way to orbit is many hours shorter. '}Points wait while nothing is studied, also through a return${S.sec >= 5 ? ', except for those that go to the kindling codes once no study can take any more' : ''}. Levels stay through every return${winterOpen(S) && S.winters + 1 < KEEP_MIND ? '; the Eddy starts them over' : ''}.${S.big ? ' Once Selene has reached orbit, WARDEN keeps a ninth study at home, The remainder. Each level makes everything 10% stronger and there is always a next one; no stray turning has it.' : ''}`, () => studyOpen(S)],
  ['What do the tended K-7s do?', () => `They grow up one after another, each after more pulses than the last, and no return takes one away. They go to their posts like points into roots: under Gardens, Place sends one of those waiting to the chosen post, and Take 1 back or Take all back brings them back to wait. ${HOLD_SAY} By hand, a post takes K-7s until it is ${AHEAD} ahead of the emptiest one. Each makes the work at its post stronger.${autoCrewOpen(S) ? ` Their automation sends ${AUTO_SAY.crew[1](COUNT[S.au.crew])} at every pulse, ${eddyKnown() ? 'in the order they were placed in until the Eddy last touched her' : 'in the order they were placed in before'}. Where that order ends, new ones wait to be placed by hand, and those placed are part of the next order. As long as there is no order, each goes to the emptiest post, with the sap lines and the root beds ${CREW_LATE} behind.${eddyOn() ? ' While the Eddy comes by itself, a time through with fewer placed takes nothing from the order.' : ''} Taking one back switches it off.` : ' The order they are placed in is remembered.'}${retOpen(S) ? ' One taken back in this life and placed at the listening roots brings echoes only from the return after next.' : ''}${crewAll(S) < crewMax(S) ? ' Each K-7 at the root beds makes the next ones grow 8% faster, and each at the ' + (retOpen(S) ? 'sap lines or the listening roots' : 'sap lines') + ' 4%.' : ''}${S.sec >= 5 ? ' Every one of them also warms the Hearth Tree\u2019s fire, wherever it works.' : ''}${k7Twice(S) ? ' Since the ' + (S.early ? 'kindling' : 'Contested Boughs') + ' each also makes everything stronger, by more than the one before.' : ''}`, () => S.sec >= 4],
  ['How does the Ember Crown work?', () => `The Hearth Tree\u2019s fire grows on every pulse, by itself, and there is nothing to press. After each of its ${FIRE_MAX} steps every pulse counts once more, so after all of them a pulse does the work of ${FIRE_MAX + 1}.${S.core.nerve ? ` The Contested Boughs in the memory core add ${S.core.nerve} more.` : ''}${groupsWon(S) ? ` The finished groups of stray turnings multiply all of that by ${pulseM()}, so a pulse now counts ${pulseN(S)} times.` : ''} Where a page asks for a number of pulses, each one counts that often too. The Ember page shows what makes the fire grow faster, and a tap there opens the page it comes from.`, () => S.sec >= 5],
  ['What is the kindling?', () => `What the lit tree is for. ${codesKept(S) ? 'The memory core has kept WARDEN\u2019s codes, so the tree kindles as soon as it is lit.' : `WARDEN keeps its codes and releases them for ${fmt(CODES_P)} study points. Points go there by themselves once no study can take any more, and none that are there are lost in a return. With the last of them the tree kindles.`}${S.kindled ? ` Since then the fire has no last step: each one makes all sap \u00d7${BLAZE}, and Fire-keeping under Grafts makes everything stronger.` : ''}`, () => fireLit(S)],
  ['Where do the other numbers come from?', () => `A tap on the number shows every source, as for sap: ${[['deadwood under Bark', true], ['study points under WARDEN', studyOpen(S)], ['K-7s under Gardens, until the last one is up', S.sec >= 4], ['the echoes a return brings under Grafts', retOpen(S)]].filter(x => x[1]).map(x => x[0]).join(', ')}.${S.sec >= 5 ? ' What feeds the fire stands on its own page, Ember.' : ''}${allV(S) > 1 ? ` In each list a tap on ${EVERY} opens what is behind that line.` : ''}`, () => S.sec >= 2],
  ['What does a new section change on the older pages?', () => `Each one${S.kindled ? ' up to the Ember Crown' : ''} adds an upgrade to every upgrade page before it, so each brings more than the last.${S.kindled && !S.early ? ' Each of the first four after the kindling brings one that makes everything stronger: sap, growths, echoes, deadwood, study points, K-7s and the fire.' : ''} They show up by themselves.`, () => S.sec >= 2],
  ['When is a good time to return?', () => `${S.lock === 'grafts' ? 'Under ward-lock echoes can\u2019t be spent, so a return brings nothing yet.' : echoRest(S) ? autosOpen(S) ? 'In this turning no memory takes echoes, so a return only costs time.' : `In this turning no memory takes echoes. The first return pays all the same: ${autoOpen(S) ? 'further levels of the automations' : 'automations'} are for sale from then on.` : arrived(S) ? 'In orbit, once the rings it needs are closed and new ones come slowly: when a pulse ring takes more than 10 minutes, a line under the return button says so.' : `On the way to orbit, as soon as the button is lit: waiting for more rings makes the way longer.${autoRetOpen(S) ? ' The automation for returns does that also in time away.' : ''}`} A return brings echoes: more with more rings, and more with every tended K-7. After each return the next one needs more rings, and the steps grow.${winterOpen(S) ? ' The Eddy sets them back to ' + NEED_BASE + '.' : ''}`, () => retOpen(S)],
  ['What stays after a return?', () => `Echoes, grafted memory, feats, open sections and growths, deadwood and what was made with it, the work done at the Bark, WARDEN\u2019s studies with their points, also those still waiting, tended K-7s, ${S.sec >= 5 ? 'the Hearth Tree\u2019s fire, ' : ''}${fireLit(S) ? 'WARDEN\u2019s codes, ' : ''}${S.buds ? 'the core memories, ' : ''}${watchOpen(S) ? 'the Thorns with their husks and all that was made of them, ' : ''}and the Ship log. Sap, growths, roots and rings start over.`, () => retOpen(S)],
  ['What is the Eddy?', () => `An eddy in time that lies across the way to Tessaly. It has a page of its own${eddyOn() ? '' : ' and touches Selene only when she is sent in'}. ${keeps(S, KEEP_HIVE) ? 'When it first did, she was' : eddyOn() ? 'When it touches Selene, she is' : 'Then she is'} thrown back to year ${keeps(S, KEEP_HIVE) ? YEAR_0 : wakeNext(S)}. Sap, growths, roots, rings, loose deadwood and unspent echoes start over every time, and so does every page the memory core does not keep yet${watchOpen(S) || S.told.stair ? ', the Watch with its Thorns and husks too' : ''}${S.land.n && !keepsNext(KEEP_SITE) ? ', and the whole site on Tessaly' : ''}. The core is shielded. It keeps the Ship log, the feats, every switch earned and the core memories${S.land.n ? ', and of the ground on Tessaly what is attuned and the footholds' : ''}. Each time sets new core memories for the kindled fire: 1 for its first step, 2 more for the second, 3 more for the third, and so on.${hasCrossed(S) ? '' : ' ' + goodOnly} ${keeps(S, FREE) ? 'They place themselves on that page.' : eddyOn() ? '' : 'They are placed on that page.'} Each section she has reached has a place there, and one strengthens everything; the next level of a place costs one more than the last. Every core memory placed makes Selene grow back bigger and sturdier, and a bigger ship drinks more: that is why the sections ahead need more sap. Each time through the core also keeps one page more, in the order they first opened: after the first time Boughs, Burls and Crowns${S.winters ? ' with Whorls, the growth that only the Eddy brings' : ''}, after the second the open Galleries, after the third the Bark with the closed hull and all that was made there, after the fourth WARDEN with its studies. The kindling codes stay from the first time on. So the Eddy carries her back less far each time.${S.winters && S.trial === '' && !outgrows(S) ? ' More pages follow once she has been to Tessaly.' : ''} Stored time stays too.${crossed(S) ? '' : hasCrossed(S) ? ' Tessaly opens again once she has the sap for it and has cut the hive loose.' : ' Tessaly opens only once she has the sap for it, has been through the Eddy three times and has cut the hive loose; until then her fire keeps growing and nothing is lost.'}${onlyNew() ? ' ' + newOnly() : ''}${eddySelf(S) ? ` Its automation has a switch under Grafts, Automation. On, the Eddy takes her by itself once the time is good, also in time away, and core memories place themselves: always the lowest place first, with the Taproot Galleries${coreOpen(S, 'root') ? ', the Heartwood and Turnover' : ' and the Heartwood'} kept ${CORE_LATE} levels behind the others. What is left over at the end can still go to one of them, and any place can still be chosen by hand. ${S.trial ? 'In a stray turning it works until orbit.' : 'It works until she first reaches Tessaly.'}` : ''}${arrived(S) ? ' The arrival in orbit stays made.' : ''} ${orderOn(S) ? 'At Tessaly the Eddy is crossed. WARDEN takes her back into it by the order given.' : 'At Tessaly the Eddy is crossed, and it never comes for her. The way back to it stays open.'}${orderOpen(S) ? ' Once Selene has been in orbit, Automation, under Grafts, has a choice, The Eddy by order: Never, 3, 6 or 10 steps. With a number, WARDEN steers her in by itself once the kindled fire stands that many steps past the furthest step paid for, also in time away, and core memories and footholds place themselves. ' + siteGoes() : ''}`, () => tabOpen.eddy()],
  ['What are core memories?', 'What the memory core sets for the steps of Selene\u2019s kindled fire: 1 for the first step, 2 more for the second, 3 more for the third, and so on. They are placed on the Eddy\u2019s page, each in the place of a section she has reached or in the one that strengthens everything. After the first time through the Eddy an automation can do that: at every pulse they go to the lowest places first, with those that help least kept behind. Every level makes its place stronger and costs one more than the last. A core memory once placed stays for good: no return takes it, and neither does the Eddy.', () => S.buds > 0 || coreSum(S) > 0],
  ['When should the Eddy touch her?', () => `Once a line on its page says it is a good time: ${atEdge(S) ? arrived(S) ? 'once the hive is cut loose, ' : 'once the hive is cut loose and she is in orbit, ' : hasCrossed(S) && !arrived(S) ? 'once she is in orbit, ' : ''}from kindled step ${winterFrom(S)} on now, and after each time ${WIN_MORE} steps past the furthest that has set core memories, but never before step ${WIN_FROM}. Every ${hasCrossed(S) ? 'new ' : ''}step brings more core memories than the one before, and every time Selene has to be rebuilt, so very small steps are slower.${S.winters < TIMES && !hasCrossed(S) ? ' Once she has the sap for Tessaly and has not yet been through the Eddy three times, it is a good time at any step.' : ''}${hasCrossed(S) ? '' : ' ' + goodOnly}`, () => winterOpen(S) && !keeps(S, FREE)],
  ['Does she ever outgrow the Eddy?', () => `Yes. Each time through, the memory core keeps one page more, in the order they first opened. The first four times keep the later growths and the kindling codes, the open Galleries, the Bark, and WARDEN with its studies. From the fifth on it goes by the times that count. At ${KEEP_CREW} the K-7s stay, at the posts where they stand, and the Gardens stay open. At ${KEEP_MEM} grafted memory stays, and echoes not yet spent still go. At ${KEEP_FIRE} the Hearth Tree stays lit and kindled, and every section up to Turnover stays open; the steps of the fire after the kindling start over. At ${KEEP_HIVE} the hive stays cut loose and every section stays open, so she comes out where she went in. At ${KEEP_SITE} the site on Tessaly stays, with all that was built, gathered and won there. At ${FREE} new steps of the fire set their core memories at once, without the Eddy, and all core memories place themselves, also in time away. From then on she never has to go back. She still can, and then the core sets no new core memories.<br><br>${PASS_SAY}`, () => outgrows(S)],
  ['What are the things left alone?', 'Five goals from before the stray turnings took their place. They can still be met in this time through the Eddy, if it began before that: reach orbit with one page never used. A ward-lock shuts the page and rests what spends itself there. Rewards already won stay whole.', () => loneOpen(S)],
  ['What are the stray turnings?', 'Once Selene has reached orbit, the Eddy\u2019s page lists the turnings that lead astray. Each sets her memory core into a Selene the shower struck harder, at year 240, and nothing the core holds counts there apart from what the turnings have given. First come three for each of five parts, with that part struck: it works at half, then at a quarter, then without it altogether. The third of Bark, of Grafts and of WARDEN holds a second part back as well: 75% of the root points are left, half of each study, and half of each grafted memory. In these, the rewards of the other four parts count, and the 5% of every turning won but the struck part\u2019s own three. Each opens once the one before it on the same part has reached orbit. Then come five turnings with two parts struck at once and between a quarter and a twentieth of each left. One of these opens once the last turnings of both its parts have been won. Last come three turnings with all five parts struck, where 45%, then 43%, then 40% of every part is left. The first opens once all five pairs are won, and each of the others once the one before it has reached orbit. In these eight, everything won in the other turnings counts, also the rewards of the struck parts. Bring her to orbit, and the core comes home with the core memories set there and, from all but the last three, a lasting reward. The rewards of a part\u2019s three add up, and each pair gives half of both its parts\u2019 whole rewards once more. Every turning won also makes everything 5% stronger, for good: sap, growths made by growths, echoes, deadwood, study points, how fast K-7s grow, and the fire. These multiply with each other and count at home at once, up to \u00d73.07 with all 23 won. One turning runs at a time, also in time away. The core stays in a turning until she reaches orbit there or the turning is given up. One given up begins at year 240 again the next time. Stored time goes along and comes home with the core. A turning can be done again as often as wished. A turning done again adds more core memories and no further 5%.<br><br>The 23 turnings fall into eleven groups: the three of each part, each turning with two parts struck as a group of its own, and the three with all five parts struck. A group is finished once every turning in it has reached orbit, and each finished group makes every pulse count once more, for good: 12 times as often with all eleven. That holds from the first pulse, at home and inside the turnings, and it multiplies what the Hearth Tree\u2019s fire and the Contested Boughs add, so the 11 of the lit tree become 132. Inside a turning a group counts only when all its turnings count there: a part\u2019s own group stays out of that part\u2019s turnings, a turning done again leaves its own group out, and doing one again adds nothing to this.', () => trialOpen(S) || !!S.trial],
  ['What does WARDEN lean on in a stray turning?', 'Before a stray turning begins, its pop-up asks what WARDEN leans on in there. One of three: study points \u00d72, K-7s grow \u00d71.5 as fast, or the Hearth Tree\u2019s fire grows \u00d71.5 as fast. It holds from the first pulse until the turning ends, in orbit or given up, and works in there only; at home nothing changes. WARDEN remembers the last answer and uses it for turnings that begin by themselves, with \u201cThe core goes on by itself\u201d. At first it is the K-7s. None of the three is best in every turning.', () => trialOpen(S) || !!S.trial],
  ['Can the core find its way through a turning by itself?', () => `Only once it has been shown there. The five turnings with half of a part left begin without any automation, and each is earned in them anew, with sap, from the first return on, as in Selene\u2019s first voyage. Once all five are won, all later turnings begin with the first level of each, and only further levels are bought in them. Until then every one begins without any. What the turnings won have given stays. ${roundOne(S) ? 'The automation of the automations is there from the start too, and buys the further levels of all others after the first return.' : 'After her first time through the Eddy in there, the automation of the automations can be bought, which buys all the others.'} After the first turning won, Automation, under Grafts, also has a switch that sends the core straight from a won turning into the next that is open and not won yet, also in time away, while Selene at home rests. It takes those with half of a part left first, then those with a quarter, then the last of each part, each time in this order: Gardens, Roots, Bark, Grafts, WARDEN. ${roundOne(S) ? '' : 'There the first growths wait for a hand. '}Any open turning can still be started by hand. Stored time stays with the core all the way, and when all are won the core stays home.`, () => turnWon(S)],
  ['How are echoes spent?', () => `On grafted memory, under Grafts. Tap a pod to choose one, or press Spend echoes: it grafts one level of each memory there are echoes for, from the dearest to the cheapest, and starts again until the echoes run short. Grafted memory stays through every return${winterOpen(S) && !keepsNext(KEEP_MEM) ? '; the Eddy starts it over' : ''}.${coreSeen(S) > ACT1 || S.early ? ' From the Long Current on, five more pods grow above the others, one with each section' + (S.trial === '' ? ', twelve levels each.' : '.') : ''}${S.big ? ' Once Selene has reached orbit, one more pod sets above all the others at home: All hands. Each level makes everything 10% stronger, there is always a next one, and inside a stray turning the pod is missing.' : ''}`, () => S.returns > 0],
  ['What does an automation do?', () => `It does one kind of work by itself, also in time away. Automations are bought with sap under Grafts, Automation, from the first return on, each once: it stays through every return${eddyKnown() ? ' and through the Eddy' : ''}.${S.trial || turnWon(S) ? roundOne(S) ? ' The five stray turnings with half of a part left begin without any, all later ones with the first level of each.' : ' Every stray turning begins without any, until the five with half of a part left are won.' : ''} At every pulse it takes one of each thing there is enough for, from the dearest to the cheapest. Each further level takes one more of each, up to ${AUTOS[0].max}, and costs far more sap than the one before. ${['Returns', ...(autoThere(S, 'eddy') ? ['the Eddy'] : []), ...(autoThere(S, 'core') ? ['core memories'] : []), ...(autoThere(S, 'auto') ? ['the automations'] : [])].join(', ').replace(/, (?=[^,]*$)/, ' and ')} have a single level. Those for roots and K-7s follow an order, one step for each level. Each can be switched off, there and nowhere else.${S.winters ? ' One of them buys all the others and their levels, the dearest first, as soon as there is sap enough.' : ''} Later parts of Selene bring theirs to the list. While automatic buying is off for time away or a speed above 1\u00d7, all rest but those for studies and K-7s.`, () => autosOpen(S) || autoOpen(S)],
  ['What grows by itself?', 'Every growth, once its automation is bought: at each pulse one of each kind, the dearest first, as far as the sap goes. Growing more by hand still works.', () => autoOpen(S)],
  ['Can Roots place themselves?', () => `Yes. The switch is under Grafts, Automation. At every pulse ${AUTO_SAY.roots[1](COUNT[S.au.roots])} go${S.au.roots > 1 ? '' : 'es'} down, in the order of the last life. Where that order ends, or while there is none, points go on evenly, the Sapwood and Deep roots last. When a root opens for the first time, all points are taken back and laid anew evenly, and the order begins again from there. An order without a place for a new root is laid anew too, also when the last life ended before it came to that root. To lay them otherwise, switch this off: what is placed by hand then is the order the next life follows. ${HOLD_SAY} If this life ends with fewer points, that is all the next one follows.${autoRetOpen(S) && (S.autoRet || retOpen(S)) ? ' While returns come by themselves, a shorter life takes nothing from the order.' : ''}${fireRests(S) ? ' The Ember root gets none while the lit tree waits for WARDEN\u2019s codes.' : ''}`, () => S.sec >= 1 && autoGraftOpen(S)],
  ['Can deadwood spend itself?', () => `Yes. The switch is under Grafts, Automation: it makes ${AUTO_SAY.bark[1](COUNT[S.au.bark])} at every pulse, from the dearest to the cheapest.`, () => S.sec >= 2 && autoBarkOpen(S)],
  ['Can grafted memory spend itself?', () => `Yes. The switch is under Grafts, Automation: it spends the echoes on ${AUTO_SAY.mem[1](COUNT[S.au.mem])} at every pulse, from the dearest to the cheapest.`, () => autoMemOpen(S)],
  ['Can she return by herself?', () => `Yes. The switch is under Grafts, Automation. On, each seedling returns as soon as it has the rings a return needs, also in time away or stored time is used. The next life goes on with every switch as it stands, and study points still waiting go along. While automatic buying is off for time away or a speed above 1\u00d7, no return comes by itself.${winterOpen(S) && !eddyOn() ? ' The Eddy never touches her by itself.' : ''}`, () => autoRetOpen(S) && retOpen(S)],
  ['Does Selene grow in time away?', () => `Yes, if that is the answer picked. When the game opens again after 5 minutes or more, it asks: Selene can grow for that time at once, for up to ${AWAY_MAX / 3600000} hours, just as she would with the game open. Or the time is kept in the store. The store holds ${BANK_MAX / 3600000} hours, and only what goes past that is lost. While she grows for it at once, Pause over Selene puts the rest into the store, as far as there is room, and she stands still then. While she is paused, all time away is stored without a question. Under More, Time, one answer can be set for every time.`],
  ['What is stored time for?', () => `Playing faster. While time is stored, the speeds ${PACES.filter(p => paceOpen(S, p)).map(p => p + '\u00d7').join(', ')} are at the top, over Selene. At 1\u00d7 nothing is used, and nothing while a pop-up is open. Faster than that, only the extra part comes out of the store: an hour at 5\u00d7 takes four hours from it. When it is empty, the speed is 1\u00d7 again. Times shown on the pages are for 1\u00d7. It pauses by itself when a new section opens${firstRet()}, unless automatic buying is off. With \u201cUse stored\u201d, next to the speeds or under More, Time, a chosen part of it, or all, can be used at once; that stops at the same moments, and what is left stays stored.${S.trial || trialOpen(S) ? ' In a stray turning it runs on.' : ''} Pause over Selene stops either at any time, and Selene with it.`],
  ['What does Pause do?', () => `Everything stands still until the next tap on it: no pulse, no sap, nothing that grows. The time that passes is stored meanwhile, up to ${BANK_MAX / 3600000} hours, also with the game closed. What goes past that is lost. Buying and placing by hand still work. The same button goes on at 1\u00d7, and while time is stored, a tap on a speed goes on at that speed. Using stored time at once ends the pause as well.`],
  ['What does automatic buying do with stored time?', () => `It has a switch of its own, under Grafts, Automation, and in the question after time away. On, everything that buys itself goes on doing so. Off, no growth or root, nothing on the Bark${watchOpen(S) ? ', nothing made of husks' : ''} and no memory is bought by itself${siteAutoOpen(S) ? ', nothing plants itself on Tessaly' : ''}${autoRetOpen(S) && retOpen(S) ? eddyOn() ? ', and neither a return nor the Eddy comes by itself,' : ', and no return comes by itself,' : ''} while time away is used at once or a speed above 1\u00d7 is on, so Selene saves up. Buying by hand still works.`, autoPage],
  ['What is the chart of the system?', () => `From the edge of the Tessaly system on, WARDEN scans it by itself, also in time away: ${SCANS.length} parts from the outside in, ${SCAN_ALL / 60000} minutes in all. Each finished scan stands on Tessaly\u2019s page, under Chart once Selene has landed. Selene settles into orbit once the last is done and she has made enough sap. It is made once and stays, also through the Eddy.`, () => chartShow(S)],
  ['Who are the boarders?', 'The ones that cut into Selene from outside while she is in the Eddy. They come in through the bark below the stasis groves, where the stair to the 3,112 sleepers is shortest, and they come up all at once. By WARDEN\u2019s log they did not search: they have done this before. The Thorns, security seedlings of line T-3, are grown to fight them, on the page Watch. Every boarder beaten brings the Thorns experience and husks.', () => watchOpen(S)],
  ['How does the watch work?', () => `The Thorns fight the boarders by themselves, one blow a second, also in time away.${S.won ? ` Grounds they have won once, in any time through the Eddy, go ${PRACTISED} times as fast.` : ''} There are ${GROUNDS.length} grounds, ${HIVE} in Selene and ${GROUNDS.length - HIVE} in the hive. Each has ${WAVES} fights of ${PACK} boarders, and the last fight of a ground is against strong ones. A ground that is won stays won. When the Thorns fall, they rest for ${REST} seconds and begin the ground they stand on again, with everything they have gained. Every boarder beaten brings experience, for their own level, and husks. No return stops them or takes anything from them.${winterOpen(S) && !keepsNext(KEEP_HIVE) ? ' The Eddy starts the fight over, from the first ground.' : ''}`, () => watchOpen(S)],
  ['How does the site grow?', 'K-7s gather forage, from year two crystals too. Selene sends down her own wood. On the page Site the K-7s plant by hand until the site has been whole once. First the one hearth tree: nothing else can be planted until it stands. Each time it grows, forage, crystals, wood and the guard get 3% stronger. Then homes, stores (more forage and wood) and hedges (stronger guard). Year two brings wells (more crystals and wood), year three nurseries (every building grows faster), year four halls (more forage, crystals and wood). Each of the five years has room for 10 more of every kind. The 10 homes of a year stand in a row of their own, and each of them makes one thing 2% stronger: forage, then crystals, wood, the guard, and how fast every building grows. Five of a kind, or five growths of the tree, attune it, for good: from then on one tap plants a row of up to 10 of it. They grow one after another, also in time away, and each is paid for when its turn comes. Once the site has been whole, with all five years done, every kind plants itself whenever the site is built again, the dearest first. The switch for it is on at first, and stands under Grafts, Automation, while the site grows. It stays through the Eddy.', () => S.land.n > 0],
  ['What does attuned mean?', 'A kind of building that the ground on Tessaly knows and takes by the row. A kind is attuned once five of it stand, the hearth tree once it has grown five times. From then on one tap plants a row of up to 10 of it, as many as there is room for. They grow one after another, also in time away, and each is paid for when its turn comes. Then the kind waits for a hand again. Nothing takes that back, and the Eddy does not either: whenever the site is built again, every attuned kind goes in by the row from the start.', () => S.land.att.some(x => x)],
  ['How is the site guarded?', 'The wildlife comes in 12 fights a year, each harder than the last. The Thorns hold every time, and a harder fight takes longer. Nothing built is ever eaten or lost. The hearth tree\u2019s shield makes their guard stronger each time the tree grows. What the wildlife gets hold of it takes into its body, so it resists the way of guarding it meets most and forgets a way it no longer meets. On the page Guard the Thorns are shared out over three ways. Evenly is the default and works best in the long run.', () => S.land.n > 0],
  ['What does the Eddy do to the site?', () => keepsNext(KEEP_SITE) ? 'Nothing any more, once she has landed. The core keeps the whole site: every building, all that was gathered and every fight won, and it goes on where it stood. Going in still sets new footholds, only for steps of the site past her furthest. They go into five places: how fast buildings grow, forage, crystals, wood and the guard. Each level makes its place 30% stronger.' : 'If Selene goes back into the Eddy, time resets. The hearth tree, every building, all forage, crystals and wood, and every fight won are gone. Two things stay: which kinds are attuned, and the footholds. Going in sets new ones only for steps of the site past her furthest. They go into five places: how fast buildings grow, forage, crystals, wood and the guard. Each level makes its place 30% stronger. She comes back to the same place and lands there once that is confirmed. Until then everything down there waits, also in time away. The hearth tree comes first, and the site is built round it again, quicker.', () => S.land.n > 0],
  ['What are footholds?', 'What the site on Tessaly brings for good, each time Selene goes through the Eddy. Every quarter of a year\u2019s buildings is a step of the site. A time through the Eddy sets footholds for the steps past her furthest: 1 for the first, 2 for the second, and so on. They are placed on the Eddy\u2019s page, under Footholds, in five places: how fast buildings grow, forage, crystals, wood and the guard. Each level costs one more than the last.', () => S.land.best > 0],
  ['What are husks for?', () => `They are spent under Watch. Three things make the Thorns stronger, and they have no last level. Each level of Bark plates and of Resin salve also makes their strike 4% stronger.${autoHuskOpen(S) && !hiveLoose(S) ? ' A switch under Grafts, Automation, spends husks by itself, the dearest level first.' : ''}${hiveLoose(S) ? ' Since the hive is cut loose the Thorns need nothing more.' : ''}`, () => watchOpen(S)],
  ['What year is it?', () => `The Ship log says. Selene\u2019s voyage takes ${VOYAGE} years, and the year moves on by ${YEAR_STEP} with each step forward${S.kindled ? `, and by ${YEAR_STEP * LEG} with each section after the kindling` : ''}. It follows what is done, however long that takes.${S.land.n ? ' From the landing on, the log counts the years on Tessaly, beginning with \u201cTessaly, year 1\u201d, and a new year begins there when the site\u2019s year does.' : ''}`],
  ['What do Known and Met show?', 'Both stand beside Stories. Known lists the questions the stories have left open, each with what has been told so far, and the names with how they hang together: a tap on a name shows a line about it. Met shows the boarders, the Thorns and every look of Tessaly\u2019s wildlife that has come to the line. Neither runs ahead of the stories.', () => heardOf('wild')],   // from the first fight on Tessaly on: the answer names its wildlife
  ['What are safety copies?', () => `Older states of the game in a slot, kept by themselves beside the save: from the last few minutes, from about half an hour and about two hours ago, and from when the slot was last opened. The last three games that were replaced are kept too, by loading another one or starting over; when a fourth comes, the one that has grown for the least time makes room. They are under More, Saves, Safety copies. If a save is ever damaged, the newest good copy takes its place. They are kept ${APP ? 'in this app' : 'in this browser'} only, so a save copied as text is still the safest.`],
  ['Are there keyboard shortcuts?', () => `Keys 1 to ${GROWTHS.length} grow each growth${retOpen(S) ? ' and R returns to Selene' : ''}.`],
];
/* ----- the Android app: its own updates and save files (the page itself is the same everywhere) ----- */
const APP = window.AndroidBridge && AndroidBridge.versionCode ? AndroidBridge : null, REPO = 'hufle-beep/Selene-loop', APK = `https://github.com/${REPO}/releases/download/android-latest/SeleneLoop.apk`;
const mine = APP ? APP.versionCode() : 0; let newest = 0, updTxt = '', updBusy = false;
const upd = t => { updTxt = t; T('updtxt', t); if (dlgAct && dlgAct.upd) fillDlg(); };
const have = () => mine ? `This is build ${mine}.` : 'This app can\u2019t tell which build it is.';
function checkUpdate(manual){
  if (!APP || updBusy) return; if (manual) upd('Checking GitHub\u2026');
  fetch(`https://api.github.com/repos/${REPO}/releases/tags/android-latest`, {cache:'no-store'}).then(r => r.ok ? r.json() : Promise.reject(r.status)).then(j => {
    const m = /build (\d+)/.exec(j.name || ''); newest = m ? +m[1] : 0; if (!m) return Promise.reject(404);
    if (newest > mine) { upd(`Build ${newest} is ready. ${have()}`); if (!manual) toast('An app update is ready, under More, App'); } else upd(`This is the latest build (${mine}).`);
  }).catch(e => { if (manual) upd(e === 403 || e === 429 ? 'GitHub limits update checks. Try again in an hour.' : e === 404 ? 'GitHub has no version to offer right now. Try again later.' : 'Couldn\u2019t reach GitHub. Check the connection.'); });
}
// The file is away for a moment while a new one is put up: then the download is tried again. While Android asks for the permission to install, the download is done and waits, so it is not begun anew
const AGAIN = 3, AGAIN_MS = 30000; let again = 0;
window.onAppUpdate = (state, msg) => {
  if (state === 'error' && /answered 404/.test(msg) && again < AGAIN) { again++; setTimeout(() => APP.downloadUpdate(APK), AGAIN_MS); return upd(`The new version is being put up right now. Trying again in ${AGAIN_MS / 1000} seconds (${again} of ${AGAIN}).`); }
  if (state !== 'progress' && state !== 'permission') { updBusy = false; again = 0; } upd(state === 'progress' ? `Downloading, ${msg}%` : String(msg));
};
window.onAndroidExport = (ok, msg) => toast(ok ? 'Save file written' : 'Not saved: ' + msg);
/* ----- the FAQ (0.85.0): questions show up as Selene grows, as they always did. One that has come during play is marked New until it is opened, as in Bone and Ash ----- */
let sub = '', faqFrom = 'grow', faqQ = '', faqs = null;   // sub: the page of More that shows, '' for the menu. faqFrom: the tab More was opened from. faqQ: what is searched for. faqs: what this device knows
const FAQ_TAB = {grow:'What are the growths like?', roots:'How do Roots work?', bark:'What does the Shattered Bark do?', mind:'How do WARDEN\u2019s studies work?', gardens:'What do the tended K-7s do?', grafts:'When is a good time to return?', ember:'How does the Ember Crown work?', eddy:'What is the Eddy?', watch:'How does the watch work?', site:'How does the site grow?', guard:'How is the site guarded?', log:'What year is it?'};   // the question that belongs to a page
const faqList = () => FAQ.filter(f => !f[2] || f[2]()), faqNew = () => faqs ? faqList().filter(f => faqs.fresh.has(f[0])) : [];
function faqLook(opened){   // opened: a game has just been opened. What is open in it by then is not new, but at the start of the page only on a device that keeps no list yet: so a question a new build brings is marked
  if (!faqs) { const r = parse(get(K.faq)), l = k => new Set(r && Array.isArray(r[k]) ? r[k] : []); if (r && Array.isArray(r.known)) opened = false; else opened = true; faqs = {known:l('known'), fresh:l('fresh')}; }
  const add = faqList().map(f => f[0]).filter(q => !faqs.known.has(q)); if (!add.length) return;
  for (const q of add) { faqs.known.add(q); if (!opened) faqs.fresh.add(q); } faqKeep();
}
const faqKeep = () => put(K.faq, JSON.stringify({known:[...faqs.known], fresh:[...faqs.fresh]}));
function faqRead(d){ const n = d.querySelector('.new'); if (n) n.remove(); if (faqs.fresh.delete(d.dataset.q)) faqKeep(); }
function faqFind(){   // every word has to stand in the question or its answer
  const w = faqQ.toLowerCase().split(/\s+/).filter(Boolean); let n = 0;
  document.querySelectorAll('#faq details').forEach(d => { const t = (d.dataset.q + ' ' + d.querySelector('p').textContent).toLowerCase(), on = w.every(x => t.includes(x)); d.hidden = !on; if (on) n++; }); $('faqno').hidden = n > 0;
}
function faqOpen(){   // the first new question opens by itself, and so does the one for the page this was opened from
  const l = [...document.querySelectorAll('#faq details')], a = l.find(d => d.querySelector('.new')), b = l.find(d => d.dataset.q === FAQ_TAB[faqFrom]);
  for (const d of [a, b]) if (d) { d.open = true; faqRead(d); }
  const d = b || a; if (d && d.getBoundingClientRect().top > innerHeight - 180) toEntry(`#faq details:nth-of-type(${l.indexOf(d) + 1})`);
}
/* ----- a reminder to copy the save (0.116.0, owner's pick) ----- */
// at: the last copy of this slot, as text, as a file or to GitHub, or else the moment this began to count; seen: when the Saves page last said it was time. Beside the save, never in it.
// Whether a file really left the device nobody tells the game: opening the way out counts. The dot at More rests for as long again once the page has been seen; the words stay until there is a copy
const OFF_DAY = 86400000, OFF_AFTER = 7;
let off = {at:0, seen:0};
const keepOff = () => { if (!late) write(K.off(slot), JSON.stringify(off)); };
function readOff(){ const r = parse(get(K.off(slot))) || {}, now = Date.now(), t = x => Number.isFinite(x) && x > 0 ? Math.min(x, now) : 0; off = {at:t(r.at), seen:t(r.seen)}; if (!off.at) { off.at = now; keepOff(); } }   // a clock put back never makes a copy lie in the future
function copiedOff(){ off = {at:Date.now(), seen:0}; keepOff(); if (S && !busy) draw(); }
const offDays = () => { const d = Math.floor((Date.now() - off.at) / OFF_DAY); return d >= OFF_AFTER ? d : 0; }, offDot = () => offDays() > 0 && Date.now() - off.seen >= OFF_AFTER * OFF_DAY;
function offSeen(){ if (offDot() && !document.hidden) { off.seen = Date.now(); keepOff(); } }
/* ----- More (0.85.0): a menu of tiles, and a page behind each ----- */
const PAGES = {saves:['Saves', 'M5 4h11l3 3v13H5zM8 4v5h7V4M8 20v-6h8v6'], time:['Time', 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16M12 8v4l3 2'], faq:['FAQ', 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16M9.700 9.500c0-3 4.600-3 4.600 0 0 2-2.300 1.800-2.300 4M12 16.200v.3'], set:['Settings', 'M4 7h9M17 7h3M4 12h3M11 12h9M4 17h9M17 17h3M15 5v4M9 10v4M15 15v4'], news:['What is new', 'M12 4l2 6 6 2-6 2-2 6-2-6-6-2 6-2z'], app:['App', 'M8 3h8v18H8zM11 18h2']};
const tile = (id, small, mark) => `<button class="door" id="door-${id}" data-act="sub" data-id="${id}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${PAGES[id][1]}"/></svg><span><b>${PAGES[id][0]}${mark ? ` <i class="new">${mark}</i>` : ''}</b><small id="tile-${id}">${small}</small></span></button>`;
function vMore(){
  const info = [1, 2, 3].map(i => { const raw = i !== slot && get(K.slot(i)), r = raw && read(raw), s = r ? r.s : i === slot && S; return s ? place(s).replace(/^./, c => c.toUpperCase()) : r && r.newer ? 'From a newer version' : r && r.err ? 'Can\u2019t be opened by this version' : i !== slot && copies(i).some(c => c.s) ? 'Damaged save, a safety copy is ready' : r ? 'Damaged save' : 'Empty'; });
  const row = (k, t, x) => `<div class="tr"><p>${t}<small>${x}</small></p>${togg('flip" data-id="' + k, SET[k] === 'on', t)}</div>`;
  const loud = (k, on, t) => SET[on] === 'on' ? `<label class="vol"><span>${t}</span><input type="range" id="${k}" min="10" max="100" step="10" value="${SET[k]}" aria-valuetext="${SET[k]}%"><b class="num" id="${k}t">${SET[k]}%</b></label>` : '';
  const fld = (k, t, x, o) => `<div class="fld"><p>${t}<small>${x}</small></p>${seg(k, o)}</div>`;
  const noSave = storeOk ? '' : '<p style="color:var(--red)">This browser isn\u2019t letting the game save. Copy the save as text before closing the page.</p>', news = faqNew().length;
  const page = {
    '': () => `<h2>More</h2>${noSave}<div class="doors">${tile('saves', offDays() ? `Not copied for ${offDays()} days` : `Slot ${slot} is open`)}${tile('time', '')}${tile('faq', `${faqList().length} questions`, news ? `${news} new` : '')}${tile('set', 'Stories, sizes, sound')}${tile('news', `Build ${BUILD}`, newsDot() ? 'New' : '')}${APP ? tile('app', newest > mine ? 'An update is ready' : 'Updates') : ''}</div>
      <details><summary>Credits</summary><p>Made with AI: programmed with the help of Claude by Anthropic. The texts were written with Claude too, and the pictures and sounds were made with an image model and a sound model on the maker\u2019s computer. Core mechanics inspired by CIFI (Cell: Idle Factory Incremental). The challenge system is inspired by Antimatter Dimensions and Idling to Rule the Gods. Fonts, trimmed and renamed, under the SIL Open Font License 1.1: Saira Condensed (The Saira Project Authors), IBM Plex Sans and IBM Plex Mono (IBM Corp.).</p></details>`,
    saves: () => `<div class="panel">${storeOk ? '' : '<p style="color:var(--red)">This browser isn\u2019t letting the game save. Copy the save as text before closing the page.</p>'}
      <small>The game saves by itself every 15 seconds, ${APP ? 'in this app' : 'in this browser'} only. Save it as a file or copy it as text to move it or keep it safe.${copyOk ? '' : ' There was no room for the newest safety copy; the older ones are still there.'}</small>
      ${offDays() ? `<p id="offsay">Slot ${slot} has not been copied for ${offDays()} days. A copy kept outside this device stays safe if the device is lost.</p>` : ''}
      <div>${[1, 2, 3].map(i => `<div class="slot"><div><b>Slot ${i}${i === slot ? ', playing now' : ''}</b><small>${info[i - 1]}</small></div>${i === slot ? '' : `<button class="btn" data-act="slot" data-id="${i}">${info[i - 1] === 'Empty' ? 'New game' : 'Play'}</button>`}</div>`).join('')}</div>
      <div class="btns"><button class="btn" data-act="copy">Copy this save</button><button class="btn" data-act="paste">Load from text</button><button class="btn" data-act="share">${APP ? 'Share' : 'Save'} as a file</button><button class="btn" data-act="file">Load from a file</button><button class="btn" data-act="copies">Safety copies</button><button class="btn" data-act="upload">Upload to GitHub</button><button class="btn warn" data-act="wipe">Start slot ${slot} over</button></div></div>`,
    time: () => `<div class="panel">
      ${SET.hid === 'on' ? row('fast', 'Free speeds', 'All speeds up to 50\u00d7 are open and take nothing from the stored time. Five taps on the heading Time hide this switch and turn it off.') : ''}
      ${S.bank > 0 ? '<div class="tr"><p>Stored time<small id="bankt"></small></p><button class="btn" data-act="useall">Use at once</button></div>' : ''}
      ${fld('gone', 'Time away', `Ask: after 5 minutes or more. Store: it waits, up to ${BANK_MAX / 3600000} hours. Grow: Selene grows for it at once, up to ${AWAY_MAX / 3600000} hours.`, [['ask', 'Ask'], ['keep', 'Store'], ['now', 'Grow']])}
      ${autoPage() ? hop('buying', S.buy, 'Automatic buying') : ''}
      ${fld('away', 'Report after time away', 'What grew in that time.', [['no', 'Never'], ['five', 'After 5 min'], ['all', 'Always']])}</div>`,
    faq: () => `<label class="find"><small>Search</small><input type="search" id="faqq" placeholder="A word, such as sap" autocomplete="off" value="${esc(faqQ)}"></label><p id="faqno" role="status" hidden>No question has that word.</p>
      <div id="faq">${faqList().map(f => `<details data-q="${esc(f[0])}"><summary><span>${f[0]}${faqs && faqs.fresh.has(f[0]) ? ' <i class="new">New</i>' : ''}</span></summary><p>${typeof f[1] === 'function' ? f[1]() : f[1]}</p></details>`).join('')}</div>`,
    set: () => `<div class="panel">
      ${fld('story', 'Story moments', 'Pop-up: the important ones stop the game for a moment. Log only: everything goes quietly into the Ship log.', [['pop', 'Pop-up'], ['log', 'Log only']])}
      ${retOpen(S) || S.returns ? row('ask', 'Ask before a return', 'Shows what this seedling leaves behind and leaves a way back.') : ''}
      ${fld('num', 'Large numbers', `Names: 1.50 Qa. Powers: 1.50e15.`, [['names', 'Names'], ['sci', 'Powers']])}
      ${fld('size', 'Text size', 'Changes everything on this device.', [['s', 'Small'], ['m', 'Medium'], ['l', 'Large']])}
      ${ZOOMS ? fld('view', 'Display size', 'Everything smaller, pictures and buttons too, so that more fits. On this device.', OPT.view.map(v => [v, v + '%'])) : ''}
      ${row('motion', 'Moving trunk', 'The light in the rings, the flames, the turning ship and the drift through the pictures. After a minute without a touch they rest. Off saves more battery.')}
      ${row('sound', 'Sounds', soundText())}${loud('svol', 'sound', 'Volume of sounds')}${SET.sound === 'on' ? row('sstory', 'Sound for story pop-ups', '') + row('sfeat', 'Sound for feats', '') : ''}
      ${row('music', 'Music', 'Calm and quiet, with a tune for each part of the way. It plays for four and a half minutes, then rests for five. It stops while the game is out of sight.')}${loud('mvol', 'music', 'Volume of music')}</div>`,
    news: newsHtml,
    app: () => `<div class="panel"><small id="updtxt" role="status">${esc(updTxt || have())}</small>${row('upd', 'Look for updates at start', 'Asks GitHub once each time the app opens. Nothing installs without a yes.')}
      <div class="btns"><button class="btn" data-act="updcheck">Check now</button><button class="btn pri" data-act="updget">Get the update</button></div></div>`,
  };
  const drawn = build('v-more', sub + '|' + slot + '/' + offDays() + '|' + siteAutoOpen(S) + orderOpen(S) + orderOn(S) + '|' + (sub ? '' : news + ' ' + newsDot() + ' ' + (newest > mine) + ' ') + faqList().length + JSON.stringify({...SET, svol:0, mvol:0}) + info.join() + storeOk + copyOk + S.sec + studyOpen(S) + S.returns + grown() + retOpen(S) + S.autoMem + autoGraftOpen(S) + autoOpen(S) + fireLit(S) + S.kindled + winterOpen(S) + hasCrossed(S) + crossed(S) + atEdge(S) + chartShow(S) + arrived(S) + S.winters + '/' + S.buds + '/' + S.core.nerve + '/' + (groupsWon(S) ? pulseN(S) : 0) + barkFull(S) + (S.bark.newbark + S.bark.log > 0) + (S.bank > 0) + S.buy + watchOpen(S) + S.fight.g + S.trial + S.beside.length + (S.land.n > 0) + S.land.att.some(x => x) + trialOpen(S) + loneOpen(S) + outgrows(S) + passes(S) + turnWon(S) + eddyOn() + autoRetOpen(S) + coreSeen(mainOf(S)), () => (sub ? `<div class="subh"><button class="btn" id="back" data-act="sub" data-id="" aria-label="Back to More">\u2039 More</button><h2>${PAGES[sub][0]}</h2></div>` : '') + page[sub]());
  if (drawn && sub === 'faq') { faqFind(); const e = $('faqq'); if (document.activeElement === e) e.setSelectionRange(faqQ.length, faqQ.length); }
  T('bankt', `${hrs(S.bank)} of ${BANK_MAX / 3600000} h`); T('tile-time', S.bank > 0 ? `${hrs(S.bank)} stored` : {ask:'Away: asks', keep:'Away: stored', now:'Away: grows'}[SET.gone]);
}

/* ----- the trunk: a cross-section with one line for each ring this life ----- */
const SLICE = new Image(); SLICE.src = 'css/art/slice.webp';
const BEAT_MIN = 100;   // ms: the drawn beat is never quicker than this, however short the pulse
function trunk(cv, now){
  if (!cv || !cv.clientWidth) return;
  const w = cv.clientWidth, dpr = Math.min(2, devicePixelRatio || 1), big = w > 150;
  if (cv.width !== Math.round(w * dpr)) cv.width = cv.height = Math.round(w * dpr);
  const c = cv.getContext('2d'), L = S.life, R = w / 2, r = R * .93, n = L.sr + L.pr; c.setTransform(dpr, 0, 0, dpr, R * dpr, R * dpr); c.clearRect(-R, -R, w, w);
  const wob = a => 1 + .022 * Math.sin(a * 3 + 1) + .016 * Math.sin(a * 7 + 2) + .01 * Math.sin(a * 13);
  const loop = q => { c.beginPath(); for (let i = 0; i <= 72; i++) { const a = i / 72 * Math.PI * 2, d = q * wob(a); c.lineTo(Math.cos(a) * d, Math.sin(a) * d); } c.closePath(); };
  if (SLICE.naturalWidth) { const q = r * 1.06; c.drawImage(SLICE, -q, -q, q * 2, q * 2); c.globalAlpha = .5; loop(r * .97); c.fillStyle = '#1f1208'; c.fill(); c.globalAlpha = 1; }
  else { loop(r); c.fillStyle = '#4b3417'; c.fill(); }   // the picture is not here yet
  const fast = busy || $('dlg').open ? 1 : S.pace || 1, every = pulseMs(S) / fast, f = every < BEAT_MIN && !paused() ? now % BEAT_MIN / BEAT_MIN : !S.pace && !busy ? S.acc / pulseMs(S) % 1 : (S.acc / fast + (busy ? 0 : Math.max(0, now - last))) / every % 1, beat = SET.motion === 'on' && !still.matches && !asleep && L.n[0] > 0 ? f : -1, need = retOpen(S) ? needRings(S) : 0, total = Math.max(n + 1, need || 12), span = .8;
    // The lines keep 2 px each, or many rings run together into one brown disc: then each line stands for several, and the newest ring is always one
  const each = Math.max(1, total * 2 / (r * span)); let s = 0, p = 0;
  for (let i = 0; i < n; i++) {
    const sapNext = p >= L.pr || (s < L.sr && s / Math.max(1, L.sr) <= p / Math.max(1, L.pr)), at = .12 + span * (i + 1) / total; if (sapNext) s++; else p++;
    if (i < n - 1 && Math.floor((i + 1) / each) === Math.floor(i / each)) continue;
    const lit = beat >= 0 ? Math.max(0, 1 - Math.abs(at - beat) * 9) : 0;
    loop(r * at); c.globalAlpha = .72 + .28 * lit; c.lineWidth = Math.min(big ? 3.4 : 1.8, r * span / total * each * .5) * (1 + lit * .6); c.strokeStyle = sapNext ? '#f0a03c' : '#63c6d4'; c.stroke();
  }
  c.globalAlpha = 1;
  if (n < need) { loop(r * (.12 + span * need / total)); c.setLineDash(big ? [3, 7] : [2, 4]); c.lineWidth = 1; c.strokeStyle = '#f2e6c999'; c.stroke(); c.setLineDash([]); }
  {   // the heart swells with each pulse, less the faster they come, so it never flickers. Before the first ring it is the only sign of one
    const k = beat >= 0 ? Math.pow(1 - beat, 2) * Math.min(1, every / 1000) : 0;
    if (k > 0) { c.globalAlpha = .35 * k; loop(r * (.07 + .13 * k)); c.fillStyle = '#ffc56a'; c.fill(); c.globalAlpha = 1; }
    loop(r * (.055 + .03 * k)); c.fillStyle = '#f0a03c'; c.fill();
  }
  if (S.sec >= 2) { const k = Math.ceil(Math.max(0, HULL - S.wounds) / 5); c.fillStyle = '#1a140c'; for (let i = 0; i < k; i++) { const a = i * 2.399 + 1, z = r * (.05 + (i * .31 % .06)); c.beginPath(); c.ellipse(Math.cos(a) * r * 1.01, Math.sin(a) * r * 1.01, z * 1.3, z * .7, a, 0, 7); c.fill(); } }
}
const still = matchMedia('(prefers-reduced-motion:reduce)');

/* ----- drawing ----- */
const V = {grow:vGrow, roots:vRoots, grafts:vGrafts, bark:vBark, mind:vMind, gardens:vGardens, ember:vEmber, eddy:vEddy, watch:vWatch, site:vSite, guard:vGuard, log:vLog, more:vMore};
// Pages stay out of the menu until what they hold is open
const tabOpen = {grow:() => true, roots:() => S.sec >= 1, grafts:() => retShown() || autoPage(),   // a game from before 0.8.0 keeps its memory page
   bark:() => S.sec >= 2, mind:() => studyOpen(S), gardens:() => S.sec >= 4, ember:() => S.sec >= 5, eddy:() => S.sec >= WINTER || S.winters > 0 || S.buds > 0 || S.pts > 0, watch:() => watchOpen(S), site:() => groundOpen(S) || chartShow(S), guard:() => groundOpen(S) && landed(S), log:() => true, more:() => true};
// What waits for a tap on each page. The dots in the menu and the way ahead go by it
const placesSelf = () => S.autoEddy && eddySelf(S) || orderOn(S);   // what the Eddy sets places itself
const autoReady = () => autosOpen(S) && AUTOS.some(x => autoCan(S, x.id));
const canPlant = S => landed(S) && !plantsSelf(S) && BUILDS.some((x, i) => rowOf(S, i) > 0);   // a tap would plant something on Tessaly now
const ready = () => ({roots:graftPts(S) > 0 && GRAFTS.some(x => graftAuto(S, x.id) && S.life.graft[x.id] < x.max), eddy:winterDue(S) && !(orderOn(S) && !resting(S)) || !!coreNext(S) || (footTab() && footNext()), site:groundOpen(S) && (landed(S) ? canPlant(S) : canLand(S)), grafts:canReturn(S) || (S.returns > 0 && !!memNext(S)) || autoReady(),
    bark:S.sec >= 2 && S.lock !== 'bark' && BARK.some(x => barkOpen(S, x.id) && !barkDone(S, x.id) && S.dead >= barkCost(S, x.id)), mind:studyOpen(S) && S.lock !== 'mind' && S.life.pts > 0 && !studyTakes(S, S.desk) && studySort(S).length > 0, gardens:S.free > 0 && !postsFull(S) && S.lock !== 'gardens' && !(loneOn(S, 'gardens') && whole(S, 'gardens')), watch:watchOpen(S) && !(S.autoHusk && autoHuskOpen(S) && !resting(S)) && HUSKS.some(x => huskOpen(S, x.id) && S.fight.up[x.id] < x.max && S.fight.husk >= huskCost(S, x.id))});
/* ----- the way ahead: when the next goal comes, what holds it up, and what waits for a tap (0.69.0) -----
   A copy of the game is played ahead by the rules themselves, hands off, until the goal is met. Nothing in the rules is left to chance, so what it finds holds until the player changes something, and the time only has to be counted down.
   It works in short slices, never while the page is hidden, and an error in it takes the time away and nothing else. */
const WAY_MAX = 6 * 3600000, WAY_STEP = 20000, WAY_AGAIN = 1800000, WAY_WORK = 12, WAY_REST = 20;   // how far it looks, in what steps, and when it looks again after finding no end; how long a slice works and rests, in ms
let way = null;   // {S, id: which goal of which game, at: the moment it began from, end: the moment the goal is met, null when that lies past WAY_MAX, lack: what came last, hand: when a tap on Tessaly is needed next (0.111.0), done, old: the times are out of date since then}
const IDLE = /^(usestep|node|comb|pod|visit|core8|etab|speeds|pace|hold|aboard|way|sap|about|toward|lean|tale|copy|copies|paste|share|file|upload|rnd|set|flip|newest|firstnew|chap|logpage|known|clue|updcheck|updget|chal|sub|gtab|dtab|pin)$/;   // taps that change nothing in the game
const changed = act => { if (way && !IDLE.test(act)) way.old = Date.now(); };
function wayAhead(){
  if (busy || halted || document.hidden) return; const g = goal(), id = g && g.met && !resting(S) ? S.trial + '|' + g.t : ''; if (!id) { way = null; return; }
  const same = way && way.S === S && way.id === id;
  if (same) {
    if (way.off || way.run) return; if (way.old && Date.now() - way.old < 1500) return;   // several taps in a row are looked at once
    if (!way.old && (way.end === null ? S.ms < way.at + WAY_AGAIN || Date.now() < way.when + 300000 : S.ms < way.end + 60000)) return;
  }
  const w = {S, id, at:S.ms, when:Date.now(), run:true, end:null, lack:[], hand:0, done:same && way.done ? {end:way.done.end, lack:way.done.lack, hand:way.done.hand} : null}, q = S.trial; way = w;   // what was found before stays in sight until the new time is there
  let T = null, n = 0, now = false;   // now: a tap would plant something already, so there is no moment to wait for
  (function slice(){
    if (way !== w) return; if (document.hidden) { way = null; return; }
    if (busy || halted) return void setTimeout(slice, 500);
    try {
      const t0 = performance.now(), there = () => T.trial !== q || g.met(T);
      if (!T) { T = JSON.parse(JSON.stringify(S)); w.at = T.ms; w.old = 0; now = canPlant(T); }
      while (n < WAY_MAX && !there() && performance.now() - t0 < WAY_WORK) { if (g.short) { const l = g.short(T); if (l.length) w.lack = l; } advance(T, WAY_STEP); n += WAY_STEP; if (!w.hand && !now && g.hand && canPlant(T)) w.hand = T.ms; }
      if (!there() && n < WAY_MAX) return void setTimeout(slice, WAY_REST);
      w.end = there() ? w.at + n : null; w.done = {end:w.end, lack:w.lack, hand:w.hand}; w.run = false;
    } catch (e) { w.off = true; w.run = false; w.done = null; }
  })();
}
// What WARDEN leans on (0.96.0): the words for each of LEANS. does: what the rules do; few: the same on its button
const LEAN_SAY = {
  study:{name:'The studies', few:'points \u00d72', does:'Study points \u00d72', txt:'WARDEN gives every finding a second look, which turns out to be worth having.'},
  tend:{name:'The K-7s', few:'grow \u00d71.5', does:'K-7s grow \u00d71.5 as fast', txt:'WARDEN keeps an eye on the pods, and the K-7s sprout with less standing about.'},
  fire:{name:'The fire', few:'grows \u00d71.5', does:'The fire grows \u00d71.5 as fast', txt:'WARDEN minds the Hearth Tree\u2019s fire pulse by pulse, and the fire takes to being watched.'}};
const leanAsk = w => `<h3 id="lean-h">What does WARDEN lean on in there?</h3><p>A struck Selene has little to spare, and her WARDEN can put its whole weight behind one thing. \u201cOne,\u201d it says. \u201cI would like it named before the first pulse.\u201d</p>
    <div class="seg leans" role="group" aria-labelledby="lean-h">${LEANS.map(({id}) => `<button data-act="lean" data-id="${id}" aria-pressed="${w.lean === id}"><b>${LEAN_SAY[id].name}</b><small>${LEAN_SAY[id].few}</small></button>`).join('')}</div>
    <p id="lean-t"><b>${LEAN_SAY[w.lean].does}.</b> ${LEAN_SAY[w.lean].txt}</p>`;
const about = ms => { let m = Math.round(ms / 60000); if (m < 1) return 'less than a minute'; if (m >= 60) m = Math.round(m / 5) * 5; return 'about ' + (m >= 60 ? `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ''}` : `${m} min`); };
const wayFound = () => way && way.S === S && way.done;
// What a tap would move on now, page by page. What a switch does by itself is left out
function waiting(){
  const r = ready(), own = k => S[k] && AUTOS.some(x => x.sw === k && S.au[x.id]) && !resting(S), a = [], add = (id, x) => a.push([id, x]);
  if (downOpen(S)) add('site', S.land.n ? 'A landing on Tessaly' : 'A place to land'); else if (r.site) add('site', 'Buildings to grow');
  if (winterDue(S) && !(own('autoEddy') && eddySelf(S)) && !(orderOn(S) && !resting(S))) add('eddy', 'A time through the Eddy'); if (r.eddy && !!coreNext(S)) !own('autoCore') && add('eddy', 'Core memories to place'); if (r.eddy && footTab() && footNext()) add('eddy', 'Footholds to place');
  if (autoReady()) add('grafts:auto', 'An automation to buy'); if (goodReturn(S) && !own('autoRet')) add('grafts:mem', 'A return'); if (S.returns > 0 && !!memNext(S) && !own('autoMem')) add('grafts:mem', 'Echoes to spend');
  if (r.roots && !(own('autoGraft') && planNext(S))) add('roots', 'Points for Roots'); if (r.bark && !own('autoBark')) add('bark', 'Deadwood to spend'); if (r.mind && !own('move')) add('mind', 'A study to choose'); if (r.gardens && !(own('share') && crewNext(S))) add('gardens', 'K-7s without a post'); if (r.watch && !own('autoHusk')) add('watch', 'Husks to spend');
  return a.filter(x => tabOpen[x[0].split(':')[0]]());   // after the colon: which half of Grafts
}
// The switches that are there and off, as long as they still have something to do
function switchesOff(){
  const free = k => S.lock !== k, a = [], add = (k, on, id, x) => { if (on && !S[k]) a.push([id, x]); };
  add('autoGraft', autoGraftOpen(S) && free('roots') && GRAFTS.some(g => graftOpen(S, g.id) && S.life.graft[g.id] < topLv(S, g)), 'grafts:auto:roots', 'Roots place themselves');
  add('autoBark', autoBarkOpen(S) && free('bark') && BARK.some(x => barkOpen(S, x.id) && !barkDone(S, x.id)), 'grafts:auto:bark', 'Deadwood spends itself');
  if (autoHas(S, 'grow') && S.au.off) a.push(['grafts:auto:grow', 'Growths grow by themselves']);
  add('move', studyOpen(S) && autoMindOpen(S) && free('mind') && studySort(S).length > 0, 'grafts:auto:mind', 'Studies move on by themselves');
  add('share', S.sec >= 4 && autoCrewOpen(S) && free('gardens') && shareOf(S, 'gardens') > 0 && (S.free > 0 || crewAll(S) < crewMax(S)), 'grafts:auto:crew', 'K-7s go to their posts');
  add('autoRet', autoRetOpen(S) && free('grafts') && !echoRest(S) && tabOpen.grafts(), 'grafts:auto:ret', 'Returns come by themselves');
  add('autoMem', autoMemOpen(S) && free('grafts') && tabOpen.grafts() && MEMORY.some(m => memOpen(S, m.id) && S.mem[m.id] < topLv(S, m)), 'grafts:auto:mem', 'Echoes spend themselves');
  add('autoHusk', huskOpen(S) && autoHuskOpen(S), 'grafts:auto:husk', 'Husks spend themselves');
  add('autoSite', siteAutoOpen(S) && landed(S) && !siteDone(S), 'grafts:auto:site', 'Buildings plant themselves');
  add('autoEddy', eddySelf(S) && tabOpen.eddy(), 'grafts:auto:eddy', 'The Eddy takes her by itself');
  if (autoHas(S, 'auto') && !S.autoAll && AUTOS.some(x => autoThere(S, x.id) && S.au[x.id] < x.max)) a.push(['grafts:auto:auto', 'Automations buy themselves']);
  if (autoHas(S, 'core') && !S.autoCore && autoThere(S, 'core')) a.push(['grafts:auto:core', 'Core memories place themselves']);
  return a;
}
const wayPage = id => id === 'site' ? 'Tessaly' : document.querySelector(`[data-tab=${id.split(':')[0]}]`).textContent.trim();
function wayLine(g){   // the line below the bar
  if (!S.pace) return S.bank < BANK_MAX ? 'Paused. The time that passes is stored' : 'Paused. The store is full'; if (!g) return ''; if (g.tap) return 'Waiting for a tap'; if (resting(S)) return `Nothing buys itself ${PACE_FREE ? 'at this speed' : 'while stored time runs'}`;
  const f = wayFound(); if (!f) return way && way.off ? '' : 'Looking ahead\u2026'; if (f.end !== null) return `In ${about(f.end - S.ms)}`;
  const w = [...new Set(waiting().map(x => wayPage(x[0])))]; return w.length ? `Waiting for a tap: ${w.join(', ')}` : f.hand > S.ms ? `Needs a hand in ${about(f.hand - S.ms)}` : `More than ${WAY_MAX / 3600000} hours away`;
}
function wayText(){   // the same in full, for the pop-up and the report after time away
  const g = goal(), f = wayFound(); if (!g || !S.pace || g.tap || resting(S) || !f) { const l = wayLine(g); return /\w$/.test(l) ? l + '.' : l; }
  const why = f.lack.join() === 'sap' && / sap /.test(g.t) ? [] : f.lack;   // the goal says that much itself
  return `${f.end !== null ? `In ${about(f.end - S.ms)}` : f.hand > S.ms ? `Needs a hand in ${about(f.hand - S.ms)}` : `More than ${WAY_MAX / 3600000} hours away`}, if nothing is changed.${why.length ? ` ${f.end !== null ? 'What takes longest' : 'Still missing by then'}: ${why.join(', ').replace(/, ([^,]*)$/, ' and $1')}.` : ''}`;
}
const wayList = (h, a, x) => a.length ? `<h3>${h}</h3><div class="way">${a.map(([id, t]) => `<button class="btn" data-act="toward" data-id="${id}"><b>${t}</b><span>${wayPage(id)}</span></button>`).join('')}</div>${x || ''}` : '';
const wayLists = () => { const off = switchesOff(); return wayList('Waiting for a tap', waiting()) + wayList('Switches that are off', off, off.some(x => x[0] === 'grafts:auto:eddy') ? `<small>With the Eddy\u2019s switch on, the next goal can come later, and ${S.trial ? 'orbit' : 'Tessaly'} comes sooner.</small>` : ''); };
// All about sap (0.73.0): the sap number at the top opens it. Multiplied together, the sources give exactly what she makes a second: a new factor in sapMult, growMult or pulseN gets a line here, or a test fails.
// What does nothing yet stays out, so nothing closed is named.
const sapFrom = () => [['Growth rings', ringMult(S)], ['Feats', featV(S)], ['Roots', graftV(S, 'sapwood')], ['Bark', barkV(S, 'resin') * barkV(S, 'newbark')], ['WARDEN', studyV(S, 'flow')], ['K-7s', crewV(S, 'sapline')], ['Grafted memory', memV(S, 'sap') * memV(S, 'msap')], ['Core memories', coreV(S, 'sap')], ['Everything stronger', allV(S)], ['The kindled fire', blazeV(S)], ['Counts of each pulse', pulseN(S)], ['Pulses a second', 1000 / pulseMs(S)]];
const growFrom = () => [['Roots', graftV(S, 'deep')], ['WARDEN', studyV(S, 'form')], ['K-7s', crewV(S, 'beds')], ['Grafted memory', memV(S, 'mgrow')], ['Core memories', coreV(S, 'grow')], ['Everything stronger', allV(S)]];
function canGrow(helps = () => true){   // upgrades below their last level, page by page. A page under ward-lock or struck whole has none. helps(page, upgrade): only those
  const on = (id, a, full) => S.lock !== id && tabOpen[id]() ? [[id, a.filter(x => !full(x) && helps(id, x)).map(x => x.name)]] : [];
  return [...on('roots', GRAFTS.filter(g => graftOpen(S, g.id)), g => S.life.graft[g.id] >= topLv(S, g)), ...on('bark', BARK.filter(x => barkOpen(S, x.id)), x => barkDone(S, x.id)),
    ...on('mind', studyOpen(S) ? STUDIES.filter(x => added(S, x)) : [], x => studyFull(S, x.id)), ...on('grafts', MEMORY.filter(m => memOpen(S, m.id)), m => S.mem[m.id] >= topLv(S, m))].filter(x => x[1].length);
}
const factors = a => a.filter(x => Math.abs(x[1] - 1) > 1e-9).map(x => [LEADS[x[0]] && ABOUT[LEADS[x[0]]].on() ? `<button class="src" data-act="about" data-id="${LEADS[x[0]]}" aria-haspopup="dialog">${x[0]}</button>` : x[0], '\u00d7' + fx(x[1])]);
const EVERY = 'Everything stronger', LEANING = 'What WARDEN leans on', LEADS = {[EVERY]:'all', 'Counts of each pulse':'pulse', 'Pulses a second':'pulse'},   // the lines of a list that open another one
  total = (a, b) => [`<b>${a}</b>`, `<b>${b}</b>`], TIMES_ALL = '<p>All of these are multiplied together.</p>';
const stillList = c => c.length ? `<h3>What can still grow</h3>${tableOf(c.map(x => [wayPage(x[0]), x[1].join(', ')])).replace('<table>', '<table class="still">')}` : '';
function sapText(){
  const full = sapMult(S) >= 1e300, g = factors(growFrom());
  return `${TIMES_ALL}${tableOf([['Sap from the Rootlets alone', fmt(S.life.n[0] * GROWTHS[0].rate)], ...factors(sapFrom()), total('Sap a second', fmtSap(S, pulseN(S) * makes(S, 0) * 1000 / pulseMs(S)))])}${full ? '<p>Sap has reached the most that can be counted, so more strength adds nothing now.</p>' : ''}`
    + (g.length ? `<h3>What feeds the growths</h3><p>Each growth makes the one before it, down to the Rootlets. Rings and pulses speed them up as they do sap, and so does this:</p>${tableOf(g)}` : '') + stillList(canGrow());
}
// The other numbers in the same form (0.89.0): a tap on each on its own page opens its list, and Everything stronger, a line in all of them, opens what is behind it. The fire's sources stand on the Ember page (feeds).
// from: the sources, for the game S or for a copy with one more level of something. Multiplied together they give what the rules say: a new factor in echoGain, woundYield, woundPulses, studyGain, tendSpeed or allV gets a line here, or a test fails.
// ends: the lines below. on: while there is something to explain; more: what else an upgrade can quicken
const aSecond = n => n * pulseN(S) * 1000 / pulseMs(S);
const ABOUT = {
  echoes:{h:'All about echoes', on:() => retOpen(S), real:echoGain,
    from:S => [['Echoes for each K-7', ECHO_K7], ['Tended K-7s', crewAll(S)], ['Growth rings', Math.pow(rings(S), 1.35)], ['Returns so far', 1 + 0.05 * S.returns], ['Roots', graftV(S, 'echo')], ['Bark', barkV(S, 'marrow')], ['WARDEN', studyV(S, 'recall')], ['K-7s at the listening roots', crewV(S, 'hush')], ['Grafted memory', memV(S, 'gain')], ['Core memories', coreV(S, 'echo')], [EVERY, allV(S)]],
    ends:() => [total('Echoes on return', fmt(echoGain(S)))]},
  dead:{h:'All about deadwood', on:() => S.sec >= 2, real:woundYield, more:S => 1 / woundPulses(S.bark.hands),
    from:S => [['Growth rings', 1 + 0.1 * rings(S)], ['Roots', graftV(S, 'mend')], ['Bark', barkV(S, 'knife')], ['WARDEN', studyV(S, 'grain')], ['K-7s', crewV(S, 'breach')], ['Grafted memory', memV(S, 'mdead')], ['Core memories', coreV(S, 'dead')], [EVERY, allV(S)]],
    ends:() => { const n = aSecond(1 / woundPulses(S.bark.hands)), w = hullOk(S) ? 'cut' : 'wound'; return [total(`Deadwood from each ${w}`, fmt(woundYield(S))), [`${w === 'cut' ? 'Cuts' : 'Wounds'} a second`, '\u00d7' + fx(n)], total('Deadwood a second', fmt(woundYield(S) * n))]; }},
  study:{h:'All about study points', on:() => studyOpen(S), real:studyGain,
    from:S => [['Growth rings', 1 + 0.1 * rings(S)], ['Roots', graftV(S, 'listen')], ['Bark', barkV(S, 'ledger')], ['K-7s', crewV(S, 'desk')], [LEANING, leanV(S, 'study')], ['Grafted memory', memV(S, 'study')], ['Core memories', coreV(S, 'study')], [EVERY, allV(S)]],
    ends:() => { const n = aSecond(1 / STUDY_P); return [total(`Points every ${STUDY_P} pulses`, fmt(studyGain(S))), ['Times a second', '\u00d7' + fx(n)], total('Study points a second', fmt(studyGain(S) * n))]; }},
  k7s:{h:'How fast K-7s grow', on:() => S.sec >= 4 && crewAll(S) < crewMax(S), real:tendSpeed,
    from:S => [['Roots', graftV(S, 'tend')], ['Bark', barkV(S, 'cradle') * barkV(S, 'log')], ['WARDEN', studyV(S, 'nurse')], [retOpen(S) ? 'K-7s at the sap lines, root beds and listening roots' : 'K-7s at the sap lines and the root beds', crewHelp(S)], [LEANING, leanV(S, 'tend')], ['Grafted memory', podV(S.mem.store) * memV(S, 'mtend')], ['Core memories', coreV(S, 'tend')], [EVERY, allV(S)]],
    ends:() => [total('Faster in all', '\u00d7' + fx(tendSpeed(S))), [`Pulses for number ${crewAll(S) + 1} without them`, fmt(TEND_P * Math.pow(TEND_G, crewAll(S)))], total('Pulses for it now', fmt(tendReq(S)))]},
  all:{h:EVERY, on:() => allV(S) > 1, real:allV, x:'<p>All of these are multiplied together. They count in every list that has this line.</p>',
    from:S => [[GB.draught.name, graftV(S, 'draught')], [GB.below.name, graftV(S, 'below')], [BB.ash.name, lvl('ash', S.bark.ash)], [SB.steady.name, lvl('steady', S.study.steady)], [SB.sum.name, lvl('sum', S.study.sum)], [MB.keep.name, lvl('keep', S.mem.keep)], [MB.lasting.name, lvl('lasting', S.mem.lasting)], ['Tended K-7s', k7All(S)], ['Core memories', coreV(S, 'all')], ['Turnings won', roundV(roundsWon(S))]],
    ends:() => [total('In all', '\u00d7' + fx(allV(S)))]},
  // How long a pulse is, and how often it counts (0.93.0). A new factor in pulseSpeed gets a line in from, a new part of pulseN one in also. At the shortest nothing is named that could still grow
  pulse:{h:'All about the pulse', on:() => pulseSpeed(S) > 1 || pulseN(S) > 1, real:pulseSpeed, done:() => pulseMs(S) === PULSE_MIN,
    from:S => [['Sections and remembered growths', milestones(S)], ['Roots', graftV(S, 'beat')], ['Bark', barkV(S, 'sinew')], ['WARDEN', studyV(S, 'tempo')], ['Grafted memory', memV(S, 'pulse')], ['Core memories', coreV(S, 'pulse')]],
    ends:() => [total('Faster in all', '\u00d7' + fx(pulseSpeed(S))), ['A pulse at first', secs(PULSE_MS)], total('A pulse now', secs(pulseMs(S)))],
    also:() => { const g = groupsWon(S), n = coreV(S, 'nerve'); return (pulseMs(S) === PULSE_MIN ? `<p>Pulses are at their shortest, ${PULSE_MIN / 1000} seconds, so more speed adds nothing now.</p>` : '') + (pulseN(S) > 1 ? `<h3>How often a pulse counts</h3>${g ? '<p>The finished groups multiply the sum of the others.</p>' : ''}${tableOf([['The beat itself', 1], ...(S.fire ? [['Steps of the fire', '+' + S.fire]] : []), ...(n ? [['Core memories, Contested Boughs', '+' + n]] : []), ...(g ? [['Groups of turnings finished', '\u00d7' + (1 + g)]] : []), total('Every pulse counts', pulseN(S) + ' times')])}` : ''); }},
  // The materials of the site, each on its own (0.93.0). A new factor in siteRates gets a line here
  ...Object.fromEntries(MAT.map((k, i) => [k, {h:['All about forage', 'All about crystals', 'All about her wood'][i], on:() => landed(S) && !siteDone(S) && siteRates(S)[i] > 0, real:S => siteRates(S)[i],
    from:S => { const l = S.site.lv, two = S.site.y > 1, h = siteWork(S); return [[i < 2 ? `${MAT_NAME[i]} from ${h} K-7s` : 'Wood from her best sap in one life', [h / (two ? 3 : 2) * .24, h / 3 * .1, .7 * logSap(S, S.best) / 234][i]], [SITE_NAME('tree'), treeV(l.tree)], [SITE_NAME(['store', 'well'][i] || 'store') + (i === 2 ? ' and ' + SITE_NAME('well') : ''), i < 2 ? upV(l[['store', 'well'][i]]) : upHalf(l.store + l.well)], [SITE_NAME('hall'), moreV(l.hall)], [`${SITE_NAME('home')}, ${homeRow(k)}`, homeV(S, k)], ['Footholds', gV(S, k)]]; },
    ends:() => [total(`${MAT_NAME[i]} a second`, rate(siteRates(S)[i]))],
    grow:() => kindsNow().map(j => BUILDS[j]).filter(x => S.site.lv[x.id] < buildMax(S) && (x.id === 'tree' || x.id === 'hall' || x.id === ['store', 'well'][i] || i === 2 && (x.id === 'store' || x.id === 'well') || x.id === 'home' && HOME_ROWS[Math.floor(S.site.lv.home / ROOM)].on === k)).map(x => x.name)}]))};
const secs = ms => (ms / 1000).toFixed(2) + ' s', MAT_NAME = ['Forage', 'Crystals', 'Her wood'], SITE_NAME = id => BUILDS.find(x => x.id === id).name;
const aboutV = (id, S) => ABOUT[id].from(S).reduce((a, x) => a * x[1], ABOUT[id].more ? ABOUT[id].more(S) : 1);
// what would raise this number at once with one more level, tried on a copy
function helpsTo(id){
  const now = aboutV(id, S), up = (o, k) => ({...o, [k]:o[k] + 1});
  return (page, x) => aboutV(id, page === 'roots' ? {...S, life:{...S.life, graft:up(S.life.graft, x.id)}} : page === 'bark' ? {...S, bark:up(S.bark, x.id)} : page === 'mind' ? {...S, study:up(S.study, x.id)} : {...S, mem:up(S.mem, x.id)}) > now * (1 + 1e-9);
}
const aboutText = id => { const a = ABOUT[id], c = a.grow ? a.grow() : a.done && a.done() ? [] : canGrow(helpsTo(id)).flatMap(x => x[1]), l = factors(a.from(S)); return `${l.length ? (a.x || TIMES_ALL) : ''}${tableOf([...l, ...a.ends()])}${a.also ? a.also() : ''}${c.length ? `<h3>What can still grow</h3><p>${c.join(', ')}</p>` : ''}`; };
const aboutDlg = (id, from) => ({still:true, live:() => aboutText(id), over:() => !ABOUT[id].on(), h:ABOUT[id].h, x:() => aboutText(id), b:from ? [['Back', () => dlgQ.unshift(from)], ['Close']] : [['Close']]});
// a number that opens its list; plain while there is nothing to explain
const aboutBtn = (id, e, label) => ABOUT[id].on() ? `<button class="tapn" data-act="about" data-id="${id}" aria-haspopup="dialog"><b id="${e}"></b><small>${label}</small></button>` : `<b id="${e}"></b><small>${label}</small>`;
/* ----- the light on what is new (0.86.0): a ring at a page's tab until that page is opened, and New on the thing itself as long as the page stays open -----
   The device keeps it for each slot, like the unread stories, so nothing of it is in the save. What the Eddy takes and brings again is not new. In a stray turning nothing is: all of it was there before at home */
// [name, page, the element that stands for it]. A new upgrade is in its list by itself; a new page or a new switch gets a line here
function things(){
  if (S.trial) return []; const a = [], add = (page, act, l) => l.forEach(x => a.push([`${act}-${x.id}`, page, `${act}-${x.id}`])), sw = (page, id, on) => { if (on) a.push([id, page, id]); };
  grown().forEach(i => a.push([`grow-${i}`, 'grow', `grow-${i}`]));
  if (S.sec >= 1) add('roots', 'comb', GRAFTS.filter(x => graftOpen(S, x.id))); if (S.sec >= 2) add('bark', 'knot', BARK.filter(x => barkOpen(S, x.id))); if (studyOpen(S)) add('mind', 'lens', studyList()); add('gardens', 'pod', POSTS.filter(x => postOpen(S, x.id)));
  if (S.returns > 0) add('grafts', 'node', MEMORY.filter(x => memOpen(S, x.id))); if (tabOpen.eddy()) add('eddy', 'core8', CORE.filter(x => coreOpen(S, x.id))); add('watch', 'hk', huskList()); if (groundOpen(S) && landed(S)) add('site', 'gb', kindsNow().map(i => BUILDS[i]));
  add('grafts', 'au', autoList()); if (siteAutoOpen(S) && landed(S) && !siteDone(S)) a.push(['autosite', 'grafts', 'au-site']); sw('grafts', 'order', orderOpen(S));   // a switch is new with its row; those that came before 0.106.0 are known by their own names
  ['ember', 'watch', 'site', 'guard'].forEach(k => { if (tabOpen[k]()) a.push(['page-' + k, k, '']); });
  return a;
}
let everHad = {known:new Set(), fresh:new Set()}; const marked = new Set();   // marked: on the open page, marked until another one is opened or it is tapped
const keepSeen = () => { if (!late) write(K.seen(slot), JSON.stringify({known:[...everHad.known], fresh:[...everHad.fresh]})); };
function readSeen(anew){   // of the slot that has just been opened, before its time away is played. A new game, or a device without a list yet: what is there by now is not new
  const r = anew ? null : parse(get(K.seen(slot))), l = k => new Set(r && Array.isArray(r[k]) ? r[k].filter(x => typeof x === 'string') : []); marked.clear();
  everHad = {known:l('known'), fresh:l('fresh')}; if (!r || !Array.isArray(r.known)) { everHad = {known:new Set(things().map(x => x[0])), fresh:new Set()}; keepSeen(); }
}
function light(){
  const all = things(), n = everHad.fresh.size; let add = false; for (const [k] of all) if (!everHad.known.has(k)) { everHad.known.add(k); everHad.fresh.add(k); add = true; }
  const here = (p, k) => (p === tab || (p === 'grow' && wide.matches)) && (p !== 'grafts' || !k || !k.startsWith('node-') === autosShown()) && (p !== 'site' || !k || !k.startsWith('gb-') || selD === 'site' || !chartShow(S));   // Grafts and Tessaly have two halves
  if (!document.hidden && !asleep && !$('dlg').open) for (const [k, p] of all) if (here(p, k) && everHad.fresh.delete(k)) marked.add(k);   // somebody is looking at it
  if (add || everHad.fresh.size !== n) keepSeen();
  const pages = new Set(all.filter(x => everHad.fresh.has(x[0]) && !here(x[1])).map(x => x[1])), marks = new Set(all.filter(x => x[2] && marked.has(x[0]) && here(x[1])).map(x => x[2]));
  document.querySelectorAll('nav [data-tab]').forEach(b => { const on = pages.has(b.dataset.tab); if (b.classList.contains('lit') !== on) { b.classList.toggle('lit', on); if (on) b.setAttribute('aria-description', 'Something new'); else b.removeAttribute('aria-description'); } });
  document.querySelectorAll('[data-new]').forEach(e => { if (!marks.has(e.id)) { delete e.dataset.new; e.removeAttribute('aria-description'); } });
  marks.forEach(id => { const e = $(id); if (e && !('new' in e.dataset)) { e.dataset.new = ''; e.setAttribute('aria-description', 'New'); } });
}
function dots(){
  const on = {grow:tab !== 'grow' && !wide.matches && GROWTHS.some((g, i) => i < 3 && !growsSelf(S, i) && growPlan(S, i, 1).k), ...ready(), log:!!fresh.log || newHere(), more:newsDot() || faqNew().length > 0 || offDot()};
  // On the ground the menu at the bottom is the ground's own, with the way back; aboard it has Selene's pages
  const G = onGround(), land = k => k === 'site' || k === 'guard';
  document.querySelectorAll('[data-tab]').forEach(b => { const k = b.dataset.tab; b.hidden = !tabOpen[k]() || (!!b.closest('nav') && land(k) !== G && k !== 'site'); }); T('sitename', G ? 'Site' : 'Tessaly'); document.querySelector('nav [data-act=aboard]').hidden = !G;
  { const n = Object.keys(tabOpen).filter(k => k !== 'log' && k !== 'more' && (!land(k) || k === 'site') && !G && tabOpen[k]()).length, c = document.querySelector('nav').classList; c.toggle('many', n > 7); c.toggle('nine', n > 8); c.toggle('ten', n > 9); }   // eight tabs, nine, and ten with the way down to Tessaly (0.74.0)
  document.querySelectorAll('[data-tab]').forEach(b => b.classList.toggle('new', !!on[b.dataset.tab] && b.dataset.tab !== tab));
}
function draw(){
  if (!S || busy) return;
  part(faqLook); part(wayAhead); part(numbers); if (wide.matches && tab !== 'grow') part(vGrow); part(V[tab]); part(dots); part(drawAw); part(light);
}
function numbers(){
  T('sapn', fmtSap(S, S.life.sap)); T('rate', `+${fmtSap(S, pulseN(S) * makes(S, 0))} a pulse`); T('beat', `${pulseMs(S) === PULSE_MIN ? 'shortest pulse,' : 'a pulse every'} ${(pulseMs(S) / 1000).toFixed(2)} s${pulseN(S) > 1 ? `, \u00d7${pulseN(S)}` : ''}`);
  T('rn', retOpen(S) ? `${rings(S)} of ${needRings(S)} rings` : `${rings(S)} ring${rings(S) === 1 ? '' : 's'}`);
  T('yn', `\u00b7 year ${year(S)}`);
  { const e = $('chal'), x = TI[S.trial]; if (e.hidden === !!x) e.hidden = !x; const h = document.documentElement.dataset, c = x && x.page || ''; if (h.part !== c) h.part = c; if (x) { T('chal-n', `Stray turning: ${x.name}`); T('chal-c', x.cut); } }
  const g = goal(); T('goalname', g ? g.t : 'The Hearth Tree is kindled. More of Selene comes in a later build.'); T('goalpct', g ? g.pct : ''); X('goalbar', g ? g.f : 1); const l = wayLine(g); T('goalwhen', l);
  { const x = pinned(), e = $('pin'); if (e.hidden === !!x) e.hidden = !x; if (x) { T('pin-n', `Pinned: ${x.name}`); T('pin-v', featFar(x)); } }
  if ($('wayn')) { T('wayn', g ? g.t : ''); T('wayt', wayText()); }   // in the report after time away, as long as it is open
}
/* ----- the moving pictures (js/ship.js): the ship in the header, and a slow drift through the rooms ----- */
const ROOM_OF = {galleries:'roots', bark:'wound', hull:'healed', warden:'mind', gardens:'gardens', ret1:'vault', ember:'crown', lit:'crown', kindle:'crown', named:'gardens', storey:'grafts', ninth:'grafts', plumb:'roots', sum:'mind', wake:'vault', w50:'grove', current:'current', dark:'dark', winter:'dark', turn:'turn', stair:'boughs', watch:'watch', hive:'hive', loose:'kernel', tessaly:'tessaly', orbit:'orbit', tree:'hearth', nursery:'nursery', year4:'hall', whole:'whole'}, AT = {current:[.5, .5], dark:[.5, .4], turn:[.5, .4], boughs:[.5, .45], watch:[.5, .5], hive:[.5, .5], kernel:[.5, .65], tessaly:[.51, .47], orbit:[.5, .5], coast:[.5, .4], river:[.5, .5], height:[.5, .4], hearth:[.5, .6], roots:[.5, .45], mind:[.5, .45], gardens:[.5, .4], grafts:[.5, .08], vault:[.5, .6], grove:[.5, .55]};   // which story moment shows a room, and the part of each picture that shows
const roomOf = id => ROOM_OF[id] || (id === 'landed' || id === 'ashore' ? S.land.place : ''), roomPic = id => roomOf(id) ? `<div class="pic room p-${roomOf(id)}">${roomIn(roomOf(id), id === 'ember' ? 0 : FIRE_MAX)}</div>` : '';   // the two landings show the place where she landed
// What lies over a picture that is shown whole behind its frame: n flames on the Hearth Tree, or the coal alone, and in the healed hull new wood where the wound was. The picture is a child here, so that they keep their places on it
function roomIn(room, n){
  if (room === 'crown') return `<div class="in${n ? '' : ' low'}">${n ? TIPS.slice(0, n).map(([x, y]) => `<i style="left:${x}%;top:${y}%"></i>`).join('') : '<i class="coal" style="left:50.8%;top:91%"></i>'}</div>`;
  return room === 'wound' || room === 'healed' ? '<div class="in"></div>' : '';
}
function shipState(S){   // read from the game, never saved: wounds, sap from the Galleries on, WARDEN's lights, the gardens' green, the fire
  const m = Math.min(HULL, S.wounds + (S.wounds < HULL && S.sec >= 2 ? Math.floor(3 * Math.min(1, S.wp / woundPulses(S.bark.hands))) / 3 : 0)), h = Math.floor(m) / HULL;
  return {w:m, sap:S.sec >= 1 ? .3 + .7 * h : 0, k:Math.min(1, .6 * h + (S.sec >= 3 ? .15 : 0) + .25 * Math.min(1, S.bark.newbark / 5)), lights:S.sec >= 3 ? 1 : 0, green:S.sec >= 4 ? .4 + .6 * Math.min(1, Math.floor(crewAll(S) / 5) / 10) : 0, fire:S.fire,
    grow:grownV(S), eddy:crossed(S) ? .4 : S.sec >= WINTER || S.winters > 0 ? 1 : 0};
}
const shipText = S => ['Selene from outside, in her bubble of warm air', S.sec >= 2 ? hullOk(S) ? 'all her wounds closed' : `${S.wounds} of ${HULL} wounds closed` : '', S.sec >= 5 ? S.kindled ? 'the Hearth Tree kindled' : fireLit(S) ? 'the Hearth Tree lit' : `the Hearth Tree at step ${S.fire} of ${FIRE_MAX}` : ''].filter(Boolean).join(', ');
const seen = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.bottom > 0 && r.top < innerHeight; };
let shipT = 0, shipUp = 0, shipNext = 0, shipKey = '';
function pictures(now){
  const moves = SET.motion === 'on' && !still.matches, box = $('dlg').open ? $('dlg') : document;
  const e = document.querySelector('canvas[data-ship]'), h = e.closest('header');
  if (SHIP.dead) h.classList.add('flat');   // no WebGL: the numbers alone
  else {
    const s = shipState(S), up = Math.max(0, Math.min(scrolledBy(), -parseFloat(getComputedStyle(h).top) || 0)), turns = moves && !asleep && !paused() && box === document;   // up: how far the header has slid. She stands still behind a pop-up
    if (up !== shipUp) { shipUp = up; shipNext = 0; h.style.setProperty('--s', up + 'px'); e.style.height = up ? `calc(100% - ${up}px)` : ''; }
    const key = () => [Object.values(s).join(), e.clientWidth, e.clientHeight, e.width].join('|');   // standing still she is drawn again only when something changed
    if (turns) shipT += Math.min(100, now - pictT) / 1000;
    if (now >= shipNext && (turns || key() !== shipKey)) {   // a slow machine draws her less often, so that taps never wait for her: at most a third of the time goes into her
      const t0 = performance.now(); if (SHIP.ship(e, s, shipT)) shipKey = key();
      const cost = performance.now() - t0; shipNext = cost > 11 ? now + Math.min(400, cost * 3) : 0;
    }
    const t = shipText(S); if (e.getAttribute('aria-label') !== t) e.setAttribute('aria-label', t);
  }
  pictT = now; if (asleep) return;
  for (const d of box.querySelectorAll('.pic')) {
    const n = (d.className.match(/p-(\w+)/) || [])[1]; if (!SHIP.ROOMS[n]) continue; let c = d.querySelector('canvas');
    if (!moves || SHIP.dead) { if (c) { c.remove(); d.classList.remove('live'); } continue; }
    if (!seen(d)) continue; if (!c) { c = document.createElement('canvas'); c.setAttribute('aria-hidden', 'true'); d.append(c); }
    if (SHIP.room(c, n, AT[n], now / 1000)) d.classList.add('live');
  }
}
let pictT = 0;
// To spare the battery (owner's pick, 2026-12-24) everything moves in about 12 pictures a second, 30 while a page scrolls, because the header follows it.
// After REST_AT without a touch she rests: nothing moves, and once a second the numbers follow. The game itself runs on as it does otherwise. Any touch wakes her.
const REST_AT = 60000, CALM = 67, SLOW = 233, TICK = 250;   // SLOW: with "Moving trunk" off, as often as the numbers follow (0.101.0)
let frameW = 0, scrolled = -1e9, asleep = false, woke = Date.now();
const next = ms => { clearTimeout(frameW); frameW = setTimeout(() => requestAnimationFrame(frame), ms); };   // one frame waits at a time, however often this is asked
const look = now => { const t = Date.now(); part(trunk, $('disc'), t); if (tab === 'roots') part(trunk, $('trunk'), t); if (!busy) part(pictures, now); };
// The shines, glows and flames of the style sheets keep to the same pictures (0.101.0): each on its own clock brought up to 60 a second to the screen. They stand still and are set to the time of each frame
function inStep(now){ for (const a of document.getAnimations()) if (a.animationName) { if (a.playState === 'running') a.pause(); a.currentTime = now; } }
function frame(now){ if (asleep || document.hidden) return; if (S) look(now); const moves = SET.motion === 'on' && !still.matches; if (moves && !paused()) part(inStep, now); next(now - scrolled < 300 ? 17 : moves ? CALM : SLOW); }
function restMark(){ const v = asleep || paused() ? 'on' : 'off', d = document.documentElement.dataset; if (d.rest !== v) d.rest = v; }
function rest(on){ asleep = on; restMark(); if (on) look(performance.now()); else next(0); }
function wake(){ woke = Date.now(); if (asleep) { rest(false); guard(tick); } }
function step(){   // every TICK
  if (document.hidden) return; const now = Date.now();
  if (now < woke) woke = now;   // the device's clock was set back
  if (!asleep && !busy && now - woke >= REST_AT) rest(true);
  if (asleep && now - last < 1000 && now >= last) return;
  guard(tick); if (asleep) look(performance.now()); armBack();
}
function go(t, page){   // page: which one of More
  if (t === 'more' && tab !== 'more') faqFrom = tab;
  if (!tabOpen[t]()) t = 'grow';
  if (t === 'grow' && wide.matches) t = tabOpen.roots() ? 'roots' : 'log';   // wide screens always show the growths on the left
  if (t !== 'site' && t !== 'guard' && t !== 'log' && t !== 'more') aboard = t; if (t !== 'log' && t !== 'more') before = t;
  const tab0 = tab; tab = t; if (t === 'site' && tab0 !== t) selD = 'site'; marked.clear(); delete fresh[t]; if (t !== 'log' && tab0 === 'log' && !logPage) told0.clear(); if (t === 'log') { if (newHere()) logPage = ''; delete key['v-log']; $('v-log').textContent = ''; } sub = t === 'more' && PAGES[page] ? page : ''; if (sub === 'news') newsSeen(); if (sub === 'saves') offSeen(); for (const k in V) $('v-' + k).hidden = k !== t;
  document.querySelectorAll('[data-tab]').forEach(b => { if (b.dataset.tab === t) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
  if (sub === 'faq') { faqQ = ''; delete key['v-more']; }
  scrollTo(0, 0); draw(); if (sub === 'faq') part(faqOpen);
}

/* ----- input ----- */
const show = act => { draw(); const e = $(act + '-panel'); if (e) e.scrollIntoView({block:'nearest', behavior:still.matches ? 'auto' : 'smooth'}); };   // the panel may sit below the fold
const learned = was => MEMORY.filter(m => S.mem[m.id] > was[m.id]).map(m => { const k = S.mem[m.id] - was[m.id]; return m.name + (k > 1 ? ` \u00d7${k}` : ''); }).join(', ');
function toEntry(q){ const e = document.querySelector(q); if (e) { e.tabIndex = -1; e.focus({preventScroll:true}); e.scrollIntoView({block:'start'}); const d = document.querySelector('header').getBoundingClientRect().bottom + 8 - e.getBoundingClientRect().top; if (d > 0) scrollBy(0, -d); } }
// To one automation's row. A switch that stands elsewhere on the tab for this game (a turning's, or the Eddy's once Tessaly has been reached) is looked for by its own id
function toAuto(id){ const e = $(id === 'order' || id === 'self' ? id : 'au-' + id) || $('self'); if (!e) return; const b = id === 'next' && $('autonext') || e.querySelector('.tog') || e.querySelector('button'); if (b) b.focus({preventScroll:true}); e.scrollIntoView({block:'center', behavior:'auto'}); }
function returnNow(){ const was = {...S.mem}, e = doReturn(S); if (!e) return; sound('ret'); const got = learned(was); toast(`${fmt(e)} echoes went into the wood${got ? '. Remembered: ' + got : ''}`); beats(); save(); go('grafts'); }
function winterNow(){ if (busy) return void setTimeout(guard, 50, winterNow);   // time away is being worked out: the report counts in this life, so the Eddy waits for its end
  if (!winterCan(S)) return; const f = groundGain(S), b = doWinter(S); if (placesSelf()) placeAll(S); toast(`${keeps(S, KEEP_HIVE) ? 'She is out where she went in.' : `Year ${year(S)}.`} The core has set ${b ? memories(b) : 'no new core memories'}${f ? ` and ${FOOT(f)}` : ''}`); beats(); save(); go('eddy'); }
const calm = f => { const g = S; (function wait(){ if (S !== g) return; if (busy) return void setTimeout(guard, 50, wait); f(); })(); };   // the games change places only once time away has been worked out, like winterNow
function moved(t){ turned(); beats(); save(); go(t); }   // another game has been opened by hand
const rootsByHand = () => { if (!S.autoGraft) return; S.autoGraft = false; toast('Roots no longer place themselves'); };   // points taken back would be placed again on the next pulse
const crewByHand = () => { if (!S.share) return; S.share = false; toast('K-7s no longer go to their posts by themselves'); };   // the same
/* ----- saves as files, and up to GitHub (0.80.0) ----- */
// A packed save is PACKED and the save, gzipped, in base64. An uploaded one is packed, or it would not fit into the address; whatever is loaded may be either
const PACKED = 'SEL1:', FILE_MAX = 5e6, URL_MAX = 6800;   // URL_MAX: GitHub refuses an address of about 8,000 characters, and signing in first makes it longer
const through = async (b, s) => new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(s)).arrayBuffer());
async function packed(t){ try { let s = ''; for (const x of await through(t, new CompressionStream('gzip'))) s += String.fromCharCode(x); return PACKED + btoa(s); } catch (e) { return t; } }   // an old browser can't: then it goes as it is
function unpacked(t, then){   // then: with the save as text, or with nothing readable. One that isn't packed goes on at once
  t = t.replace(/^\uFEFF/, '').trim(); if (!t.startsWith(PACKED)) return then(t);
  (async () => { let r = ''; try { r = new TextDecoder().decode(await through(Uint8Array.from(atob(t.slice(PACKED.length)), c => c.charCodeAt(0)), new DecompressionStream('gzip'))); } catch (e) {} guard(then, r); })();
}
function lookIn(raw, name, hint){
  const c = read(raw, ''); if (c.newer) return say({h:'This save needs a newer version', x:`<p>It was written by a later version of the game (save format ${esc(c.v)}, this one reads up to ${VERSION}). Nothing was changed. ${APP ? 'Get the update first, under More, App.' : 'Load this page again to get the newest version.'}</p>`});
  if (c.err) return say({h:'This save can\u2019t be opened', x:`<p>This version of the game can\u2019t open it. Nothing was changed.</p>`});
  if (!c.s) return say({h:'That isn\u2019t a save', x:`<p>${name} couldn\u2019t be read as a saved game. Nothing was changed. ${hint}</p>`});
  say({h:`Load it into slot ${slot}?`, x:versus(c, name), b:[['Load it', () => load(c)], ['Keep this game']]});
}
function download(name, text){ const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], {type:'application/json'})); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); }
let picker = null;   // kept, or the browser may drop it while the file is being chosen
function pickFile(){
  const p = picker = document.createElement('input'); p.type = 'file';   // no kinds named: phones grey out files whose kind they don't know
  p.onchange = async () => { const f = p.files[0]; let t = ''; if (!f) return; try { if (f.size <= FILE_MAX) t = await f.text(); } catch (e) {}
    guard(unpacked, t, x => calm(() => { if (!halted) lookIn(x, 'The file', 'Check that it is the right one.'); })); };   // a game that has stopped meanwhile shows its own way on
  p.click();
}
// GitHub's own page for a new file, with the save filled in: no token here, and nothing is sent before "Commit changes" there. It goes to the branch `saves`, which holds nothing but saves: main takes nothing without green tests
async function upload(text){
  const t = await packed(text), d = new Date(), two = n => String(n).padStart(2, '0'), name = `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}-${two(d.getHours())}${two(d.getMinutes())}-slot${slot}-seedling${S.returns + 1}.${t.startsWith(PACKED) ? 'txt' : 'json'}`;
  const page = `https://github.com/${REPO}/new/saves?filename=${encodeURIComponent('saves/' + name)}`, full = `${page}&value=${encodeURIComponent(t)}`, fits = full.length <= URL_MAX;
  const out = u => { const a = document.createElement('a'); a.href = u; a.target = '_blank'; a.rel = 'noopener'; document.body.append(a); a.click(); a.remove(); copiedOff(); };
  const byHand = () => say({h:'The save as text', x:`<p>Copy all of this, then paste it into the empty file on GitHub.</p><textarea id="out" readonly>${esc(t)}</textarea>`, b:[['Open GitHub', () => out(page)], ['Cancel']]});
  guard(say, {h:'Upload to GitHub?', x:`<p>GitHub opens with ${fits ? 'the save filled in' : 'an empty file. The save is too long for the address, so it is copied: paste it there'}. Sign in if it asks, then choose \u201cCommit changes\u201d.</p><p>Everyone can see an uploaded save. It holds the game and the time it was saved, and no name.</p>`,
    b:[['Open GitHub', () => { if (fits) return out(full); try { navigator.clipboard.writeText(t).then(() => out(page), byHand); } catch (e) { byHand(); } }], ['Cancel']]});
}

const ACT = {
  sub(id){ const was = sub; go('more', id); const e = $(id ? 'back' : 'door-' + was); if (e) e.focus({preventScroll:true}); },
  rnd:(id, v) => { selR = {...selR, [id]:v}; },
  grow:id => { if (!grow(S, +id, amtN())) return; }, mem:id => remember(S, id), spend:() => { const was = {...S.mem}; spendEchoes(S); const got = learned(was); if (got) toast('Remembered: ' + got); }, bark:id => mendBuy(S, id), husk:id => huskBuy(S, id), autoeddy:() => { S.autoEddy = !S.autoEddy; if (S.autoEddy && eddySelf(S)) coreShare(S); },   // the page says that they place themselves, so those already waiting do too
  order:n => setOrder(S, +n), autosite:() => { S.autoSite = !S.autoSite; },
  autonext:() => turnNext(S, !S.autoNext), autohusk:() => { S.autoHusk = !S.autoHusk; },
  auto(id){ if (autoBuy(S, id)) { sound('ret'); toast(S.au[id] > 1 ? `${AU[id].name}: level ${S.au[id]}` : `${AU[id].name}: from now on by itself`); } }, gtab(id){ selH = id; }, dtab(id){ selD = id; }, autobuy:() => { S.autoAll = !S.autoAll; }, autocore:() => { S.autoCore = !S.autoCore; }, autogrow:() => { S.au.off = !S.au.off; }, graft:id => graft(S, id), untake:id => { if (!ungraft(S, id)) return false; rootsByHand(); return true; }, clear:() => { if (clearGrafts(S)) rootsByHand(); },
  node(id){ if (MB[id]) { selM = id; show('mem'); } }, comb(id){ if (GB[id]) { selG = id; show('graft'); } }, pod(id){ if (PB[id]) { selP = id; show('post'); } },
  visit(id, u){ if (id === 'lean') return ACT.chal(); if (GB[u]) selG = u; else if (BB[u]) selB = u; else if (MB[u]) selM = u; else if (id === 'eddy' && CB[u]) selC = u; go(id); if (SB[u] && $('lens-' + u)) $('lens-' + u).scrollIntoView({block:'nearest'}); },   // a coal opens the page that feeds it, with its upgrade chosen
  core8(id){ if (CB[id]) { selC = id; show('core'); } }, core:id => corePlace(S, id), coreall:() => { const n = coreShare(S); if (n) toast(`${n} level${n === 1 ? '' : 's'} placed in the memory core`); },
  land(id){ const x = PLACES.find(x => x.id === id); if (!x || !canLand(S)) return; if (S.land.n) return void (id === S.land.place && landNow(id));
    say({over:() => !canLand(S), h:`Land here: ${x.name}?`, x:`<p>${x.txt}</p><p>Selene stays in orbit, and the pods go down. She will come back to this place every time, so the choice is for good. No place is stronger than another.</p>`, b:[['Land here', () => landNow(id)], ['Look again']]}); },
  plant:id => plantRow(S, BI[id]), stand:id => setStand(S, id), foot:id => groundPlace(S, id), footall:() => { const n = groundShare(S); if (n) toast(`${n} level${n === 1 ? '' : 's'} placed`); }, etab(id){ selE = id; }, aboard:() => go(tabOpen[aboard]() ? aboard : 'grow'),
  knot(id){ if (BB[id]) { selB = id; show('bark'); } },
  studyall:() => { studyAll(S); }, desk:id => { const m = S.move; choose(S, id); if (m && !S.move) toast('Studies rest until one is chosen'); }, move:() => { if (!autoMindOpen(S)) return; S.move = !S.move; if (S.move) studyFlow(S); },
  autograft:() => { S.autoGraft = !S.autoGraft; if (S.autoGraft) layRoots(S); },
  pace:id => { if (!S.pace) tick(); setPace(S, +id); foldAw(); }, speeds:() => { awOpen = true; drawAw(); ($('aw').querySelector('[aria-pressed=true]') || $('awp')).focus({preventScroll:true}); },
  hold:() => { const p = S.pace ? 0 : 1; tick(); if (busy) pausing = !p; S.pace = p; awOpen = false; if (!busy) save(); },   // tick: what has passed until now, also a long standstill, counts as it was before the tap. While time is being worked out, tap takes it
  buying:() => { S.buy = !S.buy; document.querySelectorAll('[data-act=buying]').forEach(b => b.setAttribute('aria-pressed', S.buy)); },
  useall:() => { if (!S.bank) return; useN = useMax(); say({live:() => useMax(), h:'Use stored time at once', x:() => `<p>Stored: ${hrs(S.bank)}. How much of it is used now?</p><p class="use"><b id="useh" class="num">${hrs(useMs())}${useN === useMax() ? ', all of it' : ''}</b>${useMax() > 1 ? `<span><button class="btn" data-act="usestep" data-id="-1" aria-label="30 minutes less">\u2212</button><input type="range" id="usen" min="1" max="${useMax()}" step="1" value="${useN}" aria-label="Stored time to use" aria-valuetext="${hrs(useMs())}"><button class="btn" data-act="usestep" data-id="1" aria-label="30 minutes more">+</button></span>` : ''}</p><p>${S.buy ? S.trial ? '' : `It stops when a new section opens${firstRet()}. What is left stays stored.` : 'Nothing buys itself meanwhile, because automatic buying is off.'}</p>`, b:[['Use it now', () => useStored(useMs())], ['Keep it stored']]}); },
  usestep:d => { useN += +d; drawUse(); },
  post:id => postK7(S, id), unpost:id => { if (!unpostK7(S, id)) return false; crewByHand(); return true; }, clearcrew:() => { if (clearCrew(S)) crewByHand(); }, autocrew:() => shareOut(S),
  // with large text on a small phone the header is higher than the room kept for it, so it scrolls back by what is hidden
  sap(){ say({still:true, live:sapText, h:'All about sap', x:sapText, b:[['Close']]}); },
  about(id){ const from = $('dlg').open ? dlgAct : null; if (from) { dlgQ.unshift(aboutDlg(id, from)); closeDlg(); } else say(aboutDlg(id)); },
  way(){ if (goal()) say({way:true, live:() => goal() ? goal().t + wayText() + pinHtml() + wayLists() : '', over:() => !goal(), h:'The way ahead', x:() => `<p><b>${goal().t}</b><br>${wayText()}</p>${pinHtml()}${wayLists()}`, b:[['Close']]}); }, pin:id => setPin(id === pin ? '' : id), toward:id => { if ($('dlg').open) closeDlg(); const [p, half, row] = id.split(':'); if (half) selH = half; selD = 'site'; go(p); if (row) toAuto(row); else if (p === 'site' && S.land.n === 0 && canLand(S)) toEntry('#land-h'); },
  tale:id => { if (dlgAct && dlgAct.pile && tales[id] === 1) { dlgQ.unshift(tale(id, true)); closeDlg(); } },
  newest:() => toStory('#v-log .beat'), firstnew:() => toStory('#v-log .beat.new'), chap(id){ chap = id; }, logpage(id){ logPage = id; }, known(id){ selN = id; },
  clue(id){ const b = STORY.find(x => x.id === id); if (b) say({h:b.t, x:taleText(b)}); },
  automem:() => { S.autoMem = !S.autoMem; }, autoret:() => { S.autoRet = !S.autoRet; if (S.autoRet && autoMemOpen(S) && !S.autoMem && !loneOn(S, 'grafts')) { S.autoMem = true; toast('Echoes spend themselves as well'); } }, autobark:() => { S.autoBark = !S.autoBark; },
  ret(){ if (!canReturn(S)) return; if (SET.ask === 'off') return returnNow();
    say({over:() => !canReturn(S), live:() => [rings(S), crewAll(S), fmt(echoGain(S)), S.sec].join(), h:'Return to Selene?', x:() => `<p>This seedling closed ${rings(S)} rings. Its life ends here, and with ${crewAll(S)} K-7s tended, <b>${fmt(echoGain(S))} echoes</b> stay in the wood.</p><p class="dim">Sap, growths, roots and rings start over. Grafted memory, feats, deadwood, studies, tended K-7s${S.sec >= 5 ? ', the fire' : ''}${watchOpen(S) ? ', the Thorns, husks and what they made' : ''} and open sections stay.</p>`, b:[['Return', returnNow], ['Keep growing']]}); },
  begin(id){ const x = TI[id]; if (!x || !trialOpen(S) || S.beside.length) return;
    const w = {lean:S.lean};
    const all = () => `<p>${x.rule}</p>${leanAsk(w)}<p>The turning sets the core into a Selene the shower struck harder. There it is year ${YEAR_0}, and nothing the core holds opens: no core memories, no kept pages, and ${autosKept(S, id) ? 'every feat to earn again. Its automations are there from the start, each at its first level.' : 'every automation and every feat to earn again.'} ${x.page ? 'Of all that was won in the turnings, the rewards of the other four parts count there, and the 5% of every turning but this part\u2019s own three.' : `Everything won in the ${S.tries[id] ? 'other turnings' : 'turnings before'} counts there, also the rewards of the struck parts.`}${groupIn(x)} Here she waits untouched until the core is home again. Two things bring it home: her arrival in orbit, or giving the turning up, and then all that was built there is undone.</p>${S.bank ? '<p class="dim">Stored time goes along, and what is left of it comes home with the core.</p>' : ''}`;
    say({eddy:true, way:true, fore:w, still:true, live:all, over:() => S.beside.length > 0 || !!S.trial, h:`Begin ${x.name}?`, x:all, b:[['Steer into it', () => calm(() => { if (save() && beginTrial(S, id, w.lean)) { selR = {}; moved('grow'); } })], ['Stay here']]}); },
  lean(id){ if (dlgAct && dlgAct.fore && Object.hasOwn(LB, id)) { dlgAct.fore.lean = id; refresh(); } },   // chosen in the question before a turning; it holds once the turning begins
  letgo(){ const id = S.trial, x = TI[id]; if (!x) return;
    say({over:() => !S.beside.length, h:`Give up ${x.name}?`, x:`<p>The core comes home with nothing learned, and nothing is added here. All that was built there is undone: for her it is year ${YEAR_0} again, and the turning still leads to her. ${(mainOf(S).tries || {})[id] ? 'A reward already earned and the best time stay. ' : ''}It can be begun again.</p>`, b:[['Keep it'], ['Give it up', () => calm(() => { if (S.trial === id && save() && giveUp(S)) moved('eddy'); }), 'warn']]}); },
  chal(){ const x = TI[S.trial]; if (!x) return; const won = LONE.filter(l => l.id !== x.page && gift(S, l.id)).map(l => l.page + ['', ' (a third)', ' (two thirds)', '', ' (one and a half times)', ' (twice)'][gift(S, l.id)]);
    say({over:() => S.trial !== x.id, col:true, h:x.name, x:`<p>${x.rule}</p><p><b>Goal:</b> orbit. ${fmt(ORBIT)} sap in one life, at Tessaly, with the hive cut loose. Then the core comes home by itself, ${gives(x) ? 'with a lasting reward and the core memories set here' : 'with the core memories set here'}${S.autoNext && TRIALS.some(y => y.id !== x.id && !(mainOf(S).tries || {})[y.id]) ? ', and goes on into the next turning' : ''}.</p><p><b>Rewards that count in here:</b> ${won.length ? won.join(', ') : 'none yet'}.${roundsWon(S) ? ` <b>Turnings won that count in here:</b> everything \u00d7${roundsX()}.` : ''}${groupsWon(S) ? ` <b>Groups finished that count in here:</b> ${groupsWon(S)}, so every pulse counts ${pulseM()} times as often.` : ''}</p>${S.lean ? `<p id="leans">All this turning WARDEN leans on one thing: <b>${LEAN_SAY[S.lean].name}</b>. ${LEAN_SAY[S.lean].does}.</p>` : ''}<p class="dim">${hrs(S.ms)} so far. Selene at home waits, and nothing moves on there until the core is back.</p>`, b:[['Go on'], ['Give this turning up', () => ACT.letgo(), 'warn']]}); },
  trip(n){ selT = selT === +n ? -1 : +n; },
  wardlock(id){ if (S.lock !== id) return void wardLock(S, id); const x = LI[id]; if (!x) return;
    if (!(loneOn(S, id) && whole(S, id))) return void wardLock(S, '');   // nothing to lose
    say({over:() => S.lock !== id, h:'Lift the ward-lock?', x:() => id !== 'gardens' ? `<p>Lift the ward-lock on ${x.page}? WARDEN opens it at once, and from then on one thing spent there lets the goal go for this time through.</p>` : `<p>Lift the ward-lock on the Gardens? WARDEN opens the posts at once, and from then on one K-7 sent to a post lets the goal go for this time through.</p>${S.share ? '<p><b>The automation that sends K-7s to their posts is on.</b> Once the lock is lifted, those its order holds go to work, and the goal is gone for this time through. To keep it, switch that off first.</p>' : ''}`, b:[['Lift ward-lock', () => { if (S.lock === id) wardLock(S, ''); }], ['Keep it shut']]}); },
  win(){ if (!winterCan(S)) return;   // always asked, also with "Ask before a return" off: too much goes for one stray tap. The fire burns on behind the question, so its numbers follow
    say({over:() => !winterCan(S), live:() => `${S.blaze} ${winterGain(S)} ${S.sec} ${arrived(S)} ${groundGain(S)}`, eddy:true, h:'Let the Eddy touch Selene?', x:() => { const b = winterGain(S), w = S.winters + 1, stay = keepsNext, back = stay(KEEP_HIVE), fire = stay(KEEP_FIRE); return `<p>${back ? `${keeps(S, FREE) ? 'Going in sets no new core memories now: she' : 'She'} is turned back and comes out where she went in, with the fire at its kindling again, and this cannot be undone.` : `She is thrown back to year ${wakeNext(S)}, and this cannot be undone.`}</p><p>${b ? `The core sets <b>${memories(b)}</b> for step ${S.blaze} of the kindled fire. ${stay(FREE) || placesSelf() || autoOn(S, 'core') ? 'They place themselves.' : 'They are placed on this page.'}` : winterPays(S) ? '' : 'The core sets no core memories this time, because it is not yet a good time.'}${onlyNew() && !keeps(S, FREE) ? (b ? ' ' : '') + newOnly() : ''}</p>
      <p><b>Starts over:</b> sap, growths, roots and rings. ${back ? '' : 'Every section and page the core does not keep: each has to be earned and opened again. '}${w >= KEEP_BARK ? 'Deadwood not yet used.' : 'The eighty wounds, deadwood and all it made on the Bark.'}${w >= KEEP_MIND ? ' Study points not yet used, also those in a level begun.' : ' WARDEN\u2019s studies.'}${stay(KEEP_CREW) ? '' : ' The gardens and every K-7.'} ${stay(KEEP_MEM) ? 'Echoes not yet spent.' : 'Echoes and grafted memory.'} ${fire ? 'Every step of the fire since the kindling.' : 'The Hearth Tree\u2019s fire, its kindling and every step since.'}${!watchOpen(S) ? '' : stay(KEEP_HIVE) ? ' The Thorns and their husks.' : ' The Thorns, the fight and their husks. The hive comes back whole, as if it had never met her.'}${landed(S) && !stay(KEEP_SITE) ? ` The whole site on Tessaly: every building, all that was gathered and every fight won there.${groundGain(S) ? ` The core sets <b>${FOOT(groundGain(S))}</b> for it.` : ' It sets no new footholds.'}` : ''}</p>${landed(S) && stay(KEEP_SITE) && groundGain(S) ? `<p>The core sets <b>${FOOT(groundGain(S))}</b> for the new steps of the site on Tessaly.</p>` : ''}
      <p><b>Stays:</b> the Ship log, every feat, every core memory, stored time, and all that Selene has learned to do by herself: every switch earned. The core also keeps ${KEPT().filter(x => w >= x[1]).concat(GIFTS.filter(x => x[1] < FREE && stay(x[1]))).map(x => x[0].replace(/^The/, 'the')).join(', ')}.${arrived(S) ? ' The arrival in orbit stays made.' : ''}${S.lone.length ? ' So does what leaving things alone has brought.' : ''}${Object.keys(S.tries).length ? ' So do the rewards of the stray turnings.' : ''}${S.land.n ? ' So does what is attuned to Tessaly, and every foothold.' : ''}</p>${LONE.some(x => loneOn(S, x.id) && whole(S, x.id)) ? '<p>What is left alone in this time through can\u2019t be met any more once she goes in. The stray turnings have taken its place.</p>' : ''}`; }, b:[['Let it touch her', winterNow], ['Hold off']]}); },
  set(id, v){ const stay = id === 'view' && resized(v); SET[id] = v; put(K.set, JSON.stringify(SET)); applySet(); key = {}; soundReady(); musicReady(); if (stay) stay(); }, flip(id){ ACT.set(id, SET[id] === 'on' ? 'off' : 'on'); },
  slot(i){ if (save() && open(+i)) go('grow'); }, copies(){ listCopies(); },   // not saved: the bar or the pop-up says why, and the game stays
  wipe(){ say({h:`Start slot ${slot} over?`, x:'<p>A new game begins in this slot. The one there now is kept under Safety copies. The other slots stay as they are.</p>', b:[['Keep playing'], ['Start over', () => { if (swap(null)) go('grow'); }, 'warn']]}); },
  updcheck(){ checkUpdate(true); }, updget(){ if (!APP || updBusy) return; if (newest && newest <= mine) return upd(`This is the latest build (${mine}).`); updBusy = true; save(); upd('Downloading\u2026'); APP.downloadUpdate(APK); },
  share(){ if (!save() && halted) return; const n = `selene-loop-slot${slot}-seedling${S.returns + 1}.json`; if (APP) APP.shareFile(n, signed(S)); else download(n, signed(S)); copiedOff(); },
  file(){ pickFile(); }, upload(){ if (!save() && halted) return; upload(signed(S)); },
  copy(){ if (!save() && halted) return; const t = signed(S), show = () => say({h:'The save as text', x:`<p>Copy all of this and keep it somewhere safe.</p><textarea id="out" readonly>${esc(t)}</textarea>`, b:[['Done', copiedOff]]});
    try { navigator.clipboard.writeText(t).then(() => { toast('Save copied'); copiedOff(); }, show); } catch (e) { show(); } },
  paste(){ say({h:'Load from text', x:`<p>Paste a saved game. Both games are shown side by side before anything is loaded into slot ${slot}.</p><textarea id="in" aria-label="Saved game text"></textarea>`, b:[['Look at it', () => { unpacked($('in').value, x => lookIn(x, 'The text', 'Check that all of it was copied.')); }], ['Cancel']]}); },
};
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const due = e.timeStamp - shown >= HOLD || performance.now() - shown >= 2000 + HOLD;   // for a pop-up: when the tap was made counts, also on a phone that is busy just then. The second half is for a browser whose events carry another clock
  if (sure()) return tap(b, due);
  const pop = !!b.closest('#dlg');   // several taps meanwhile count as one, none reaches under a pop-up that has come since, and a page drawn anew has the same button again
  tapped = () => { const x = b.isConnected ? b : !pop && [...document.querySelectorAll('button')].find(e => !e.closest('#dlg') && ['tab', 'act', 'id', 'v'].every(k => e.dataset[k] === b.dataset[k])); if (x && !x.disabled && $('dlg').open === pop) tap(x, due); };
});
// The secret (0.102.0, as in Bone and Ash): five taps on the heading of More, Time show the switch for free speeds, five more hide it and turn it off
let knocks = 0, knockAt = 0;
document.addEventListener('click', e => {
  if (halted || busy || sub !== 'time' || !e.target.closest('#v-more .subh h2')) return;
  const t = performance.now(); knocks = t - knockAt < 1500 ? knocks + 1 : 1; knockAt = t; if (knocks < 5) return;
  knocks = 0; guard(() => { if (SET.hid === 'on') { ACT.set('fast', 'off'); ACT.set('hid', 'off'); } else ACT.set('hid', 'on'); draw(); });
});
document.addEventListener('click', e => { if (awOpen && !e.target.closest('#aw')) { awOpen = false; part(drawAw); } });   // a tap anywhere else folds the speeds
// Held down, Place and Take 1 back go on, for Roots and K-7s (0.108.0, owner): from HOLD_AT on 10 a second, after HOLD_FAST more 30 a second. A short tap stays a click and moves one
const HOLD_AT = 400, HOLD_FAST = 1600, HOLD_STEP = 100, HOLDS = /^(graft|untake|post|unpost|bark)$/;   // bark: owner, 2026-12-31
let grip = null, gripped = null;   // the button held: {act, id, n: steps gone, t: its timer}. gripped: one just let go, whose click must not count once more
function letGo(){ const g = grip; if (!g) return; grip = null; clearTimeout(g.t); if (!g.n) return; gripped = {act:g.act, at:performance.now()}; guard(() => { beats(); draw(); keepNow(); }); }
function gripStep(){
  const g = grip; if (!g) return; if (halted || busy || $('dlg').open) return letGo();
  if (![...document.querySelectorAll(`button[data-act="${g.act}"]`)].some(b => b.dataset.id === g.id && b.offsetWidth)) return letGo();   // its page has gone meanwhile
  let ok = true; guard(() => { for (let k = g.n * HOLD_STEP >= HOLD_FAST ? 3 : 1; k > 0 && ok; k--) ok = ACT[g.act](g.id) === true; changed(g.act); draw(); });
  g.n++; if (ok && !halted) g.t = setTimeout(gripStep, HOLD_STEP);
}
document.addEventListener('pointerdown', e => {
  letGo(); gripped = null; const b = e.target.closest('button'); if (!b || b.disabled || e.button || !e.isPrimary || !HOLDS.test(b.dataset.act) || halted || busy || !sure()) return;
  grip = {act:b.dataset.act, id:b.dataset.id, n:0}; grip.t = setTimeout(gripStep, HOLD_AT);
});
document.addEventListener('pointermove', e => { if (!grip) return; const x = document.elementFromPoint(e.clientX, e.clientY), b = x && x.closest('button'); if (!b || b.dataset.act !== grip.act) letGo(); });   // off the button. Drawn anew under the finger, it is another element and the same button
for (const e of ['pointerup', 'pointercancel', 'visibilitychange']) document.addEventListener(e, letGo); addEventListener('blur', letGo);
document.addEventListener('contextmenu', e => { const b = e.target.closest('button'); if (b && HOLDS.test(b.dataset.act)) e.preventDefault(); });   // a long press opens one on phones
function tap(b, due){
  if (gripped && gripped.act === b.dataset.act && performance.now() - gripped.at < 500) { gripped = null; return; }
  if (b.dataset.dlg != null) return void (due && guard(() => { closeDlg(+b.dataset.dlg); keepNow(); }));
  if (busy && !halted && b.dataset.act === 'hold') { const on = !using && !S.pace; useNext = 0; pausing = !on; S.pace = on ? 1 : 0; return void (using || part(drawAw)); }   // at once, so the save has it too
  if (halted || (busy && b.dataset.act !== 'buying')) return;
  if (b.dataset.tab) return go(b.dataset.tab);
  if (b.id) marked.delete(b.id);
  if (b.dataset.act) guard(() => { ACT[b.dataset.act](b.dataset.id, b.dataset.v); changed(b.dataset.act); beats(); draw(); if (!IDLE.test(b.dataset.act)) keepNow(); });
}
const keepNow = () => { if (!busy && storeOk) save(); };   // a choice is in the save at once: after a standstill the page may close before it knows whose the slot is, and then nothing is saved any more (0.92.0). Without room the try every 15 seconds is enough
document.addEventListener('input', e => { const i = e.target.id; if (i === 'usen') guard(() => { useN = +e.target.value; drawUse(); }); else if (i === 'svol' || i === 'mvol') guard(setVol, i, e.target.value); else if (i === 'faqq') { faqQ = e.target.value; part(faqFind); } });
$('v-more').addEventListener('toggle', e => { if (e.target.open && e.target.dataset.q) part(faqRead, e.target); }, true);
document.addEventListener('change', e => { if (e.target.id === 'svol') guard(sound, 'feat'); });   // let go: this is how loud it is now
// Escape and the phone's back button: the pop-up goes with the answer that changes nothing. It keeps time away stored, and does nothing when some of it would be lost
function leaveDlg(){ if (halted) return; const d = dlgAct, l = d && btns(d), i = l ? l.findIndex(b => !b[1]) : -1; if (d && d.away) { if (S.due <= Math.max(0, BANK_MAX - S.bank)) closeDlg(0); } else closeDlg(i >= 0 ? i : null); }
$('dlg').addEventListener('cancel', e => { e.preventDefault(); guard(leaveDlg); });
/* ----- what the app asks of the page (0.87.0) ----- */
// The phone's back button goes one step up: out of a pop-up, from a page of More to More, from More and the Log to the page before. true says that a step was taken; anything else, and the app goes to the background
window.onBack = () => guard(() => {
  if (halted) return false; if ($('dlg').open) { const d = dlgAct; leaveDlg(); return dlgAct !== d; }
  if (busy || tab !== 'more' && tab !== 'log') return false; if (sub) { ACT.sub(''); return true; }
  const was = tab; go(before); return tab !== was;   // a new game on a wide screen has no other page than the Log
});
// The browser's own Back button does the same (0.92.0): while there is a step to take, one entry of the browser's history waits for it. ahead: whether it does. With no step left, Back leaves the game as before
let ahead = !!(history.state && history.state.k7);
const canBack = () => !!S && !halted && !busy && ($('dlg').open ? !(dlgAct && dlgAct.away && S.due > Math.max(0, BANK_MAX - S.bank)) : tab === 'more' || tab === 'log' && before !== 'log' && !(wide.matches && before === 'grow' && !tabOpen.roots()));   // not from the question that must be answered, and not from the Log of a new game on a wide screen, its only page: there Back leaves
function armBack(){ if (APP || ahead || !canBack()) return; try { history.pushState({k7:1}, ''); ahead = true; } catch (e) {} }   // a browser may refuse when there were too many
addEventListener('popstate', () => { if (history.state && history.state.k7) { ahead = true; return; } if (!ahead) return; ahead = false; if (canBack() && window.onBack()) armBack(); else history.back(); });
for (const e of ['click', 'keyup']) addEventListener(e, () => setTimeout(armBack, 0));
// A save opened from the phone's files, or shared to the game. It waits until the game runs, and then the same question comes as for a file chosen under More. '': the app could not read it
window.onOpenFile = t => guard(unpacked, t, x => (function wait(){ if (halted || busy || !S) return void setTimeout(guard, 300, wait); lookIn(x, 'The file', 'Check that it is the right one.'); })());
$('dlg').addEventListener('close', () => { if (dlgAct && !$('dlg').open) $('dlg').showModal(); });   // a browser may close a pop-up on a second Escape without asking
document.addEventListener('keydown', e => { if (e.repeat && e.key === 'Enter' && $('dlg').open && e.target.tagName !== 'TEXTAREA') e.preventDefault(); }, true);   // a held Enter that opened a pop-up doesn't answer it
document.addEventListener('keydown', e => {
  if (busy || halted || $('dlg').open || e.ctrlKey || e.metaKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
  const k = String(e.key).toLowerCase(); if (k !== 'r' && !(k >= '1' && k <= String(GROWTHS.length))) return;
  if (sure()) pressed(k); else tapped = () => pressed(k);   // after a standstill it waits for the answer like a tap (0.84.0)
});
function pressed(k){ if (busy || halted || $('dlg').open) return; if (k === 'r') guard(ACT.ret); else guard(() => { ACT.grow(+k - 1); changed(''); beats(); draw(); keepNow(); }); }
addEventListener('visibilitychange', () => { if (!document.hidden) { wake(); next(0); } guard(tick); if (document.hidden) guard(save); musicStep(); });   // a hidden page rests: when it shows again, that was time away
addEventListener('pagehide', () => guard(save));
addEventListener('storage', e => { if (e.key === K.slot(slot) && !halted) written(); });
wide.addEventListener('change', () => go(tab === 'grow' || !wide.matches ? tab : tab));

applySet(); newsStart(); guard(open, slot); guard(go, 'grow');
if (SET.upd === 'on') checkUpdate(false);
if (!APP && 'serviceWorker' in navigator && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(() => {});   // offline play on the web
for (const e of ['click', 'keydown']) { addEventListener(e, soundReady, {passive:true, capture:true}); addEventListener(e, musicReady, {passive:true, capture:true}); }
for (const e of ['pointerdown', 'pointermove', 'touchstart', 'wheel', 'keydown', 'scroll']) addEventListener(e, wake, {passive:true, capture:true});
addEventListener('scroll', () => { const n = performance.now(), first = n - scrolled > 300; scrolled = n; if (first) next(0); }, {passive:true});
setInterval(step, TICK); setInterval(sure, 1000); setInterval(musicStep, 1000); setInterval(() => { if (!busy) guard(save); }, 15000); next(0); FAULT.up = true;
window.K7 = {get S(){ return S; }, set S(v){ S = v; last = Date.now(); key = {}; trialWas = S.trial; }, tick, save, open, draw, go, SET, ship:shipState, get busy(){ return busy; }, shift(ms){ last -= ms; }, idle(ms){ woke -= ms; step(); }, trunk, mark, grew, get way(){ return way; }, begin:id => ACT.begin(id), WHY, NEWS, OPEN, TOLD, goal, wayAhead, waiting, wayText, sapFrom, growFrom, canGrow, sapText, ABOUT, aboutText, helpsTo, get asleep(){ return asleep; }, get asks(){ return {open:!!asking, tapped:!!tapped, late}; }, say, set halted(v){ halted = v; }, set landAsks(v){ landAsks = v; }, get music(){ return {at:MUSIC, c:MC, vol, tune, name:tuneName, air, fades:airFades, comes:tuneComes, played:tunePlayed, tuneOf, missed, sounds:AC, loud:[soundVol(), musicVol()]}; }};   // for the browser checks
}
