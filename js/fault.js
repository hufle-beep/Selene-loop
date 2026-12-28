/* Loaded before everything else, so that it still works when the rest does not: a bar that says when something went wrong, with the details to copy.
   Nothing is sent anywhere. The bar also says when the device doesn't let the game save. */
'use strict';
const FAULT = (() => {
  const api = {show, hide, copy, report, slot:0, up:false}, seen = new Set();   // slot: the one this page plays, set by the game; another tab may play another. up: the game has started
  let bar = null, about = '', fails = 0, last = null;
  const read = k => { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } };
  const saved = () => read('seleneloop.slot.' + (api.slot || read('seleneloop.cur') || 1));   // as text, without asking the game: it may be what stopped
  // Copies a text; done(true) once it is copied, done(false) when the browser refuses
  function copy(t, done){ try { navigator.clipboard.writeText(t).then(() => done(true), () => done(false)); } catch (e) { done(false); } }
  function hide(what){ if (bar && (!what || what === about)) { bar.remove(); bar = null; about = ''; } }
  // what: one word for the kind of bar. The first one stays until it is closed, so a row of faults can't hide what began it; only a save that fails takes its place. b: buttons, each with its text and what it does; a text given back is copied
  function show(what, text, b){
    if (bar && what === 'store' && about !== what) hide(); if (bar) return false; if (!document.body) return void addEventListener('DOMContentLoaded', () => show(what, text, b));
    about = what; bar = document.createElement('div'); bar.id = 'fault'; bar.setAttribute('role', 'alert'); const p = document.createElement('p'), r = document.createElement('div'); p.textContent = text; r.className = 'btns'; bar.append(p, r);
    for (const [label, act] of what === 'dead' ? b : [...b, ['Close', () => hide()]]) {
      const e = document.createElement('button'); e.className = 'btn'; e.textContent = label; r.append(e);
      e.addEventListener('click', () => { const t = act(); if (typeof t === 'string') copy(t, ok => { if (ok) { e.textContent = 'Copied'; return; } if (!bar) return; let a = bar.querySelector('textarea'); if (!a) { a = document.createElement('textarea'); a.readOnly = true; a.setAttribute('aria-label', 'Text to copy'); p.after(a); } a.value = t; a.select(); }); });
    }
    document.body.append(bar); return true;
  }
  const details = (msg, more) => `Selene Loop ${typeof BUILD === 'string' ? BUILD : '(rules not loaded)'}\n${new Date().toISOString()}\n${msg}\n${String(more || '').slice(0, 2000)}\n${navigator.userAgent}`;
  function report(msg, more){
    msg = String(msg); if (bar || seen.has(msg)) return; seen.add(msg);   // the game asks several times a second: one fault, one bar
    if (++fails > 20) return; console.error(more || msg); last = {msg, more};
    const t = details(msg, more);
    show('fault', 'Something in the game went wrong. If the game has stopped, start it again. Older states of it are under More, Saves, Safety copies.', [['Start again', () => location.reload()], ['Copy the details', () => t], ['Copy the save', () => saved()]]);
  }
  addEventListener('error', e => {
    if (e.target && e.target !== window) { if (e.target.tagName === 'SCRIPT') report('Not loaded: ' + e.target.getAttribute('src')); return; }   // a picture that is missing stops nothing
    if (/^ResizeObserver/.test(e.message) || (!e.filename && !e.error)) return;   // a browser's own notices, and other scripts it runs
    report(e.message, e.error && e.error.stack || `${e.filename}:${e.lineno}`);
  }, true);
  addEventListener('unhandledrejection', e => { const r = e.reason; report(r && r.message || r, r && r.stack); });
  // The game never got as far as its first page: this one stands in for it, and needs nothing of the game. A newer version, the saves and their copies stay within reach
  const APK = 'https://github.com/hufle-beep/Selene-loop/releases/download/android-latest/SeleneLoop.apk';   // as in app.js
  addEventListener('load', () => {
    if (api.up) return; hide(); const app = window.AndroidBridge && AndroidBridge.downloadUpdate ? AndroidBridge : null, b = [['Start again', () => location.reload()]];
    if (app) { let busy = false; b.push(['Get the update', () => { if (busy) return; busy = true; window.onAppUpdate = (state, msg) => { if (state !== 'progress' && state !== 'permission') busy = false; const p = bar && bar.querySelector('p'); if (p) p.textContent = state === 'progress' ? `Downloading, ${msg}%` : String(msg); }; app.downloadUpdate(APK); }]); }
    for (const i of [1, 2, 3]) { const s = read('seleneloop.slot.' + i), c = read(`seleneloop.copy.${i}.0`) || read('seleneloop.bak.' + i); if (s) b.push([`Copy the save of slot ${i}`, () => s]); if (c && c !== s) b.push([`Copy a safety copy of slot ${i}`, () => c]); }
    b.push(['Copy the details', () => details(last ? last.msg : 'The game did not start', last && last.more)]);
    show('dead', `The game couldn\u2019t start. The saves are still on this device. ${app ? 'Get the update, or start it again.' : 'Start it again: that also looks for a newer version.'}`, b); if (bar) bar.className = 'page';
  });
  return api;
})();
