/* Loaded before everything else, so that it still works when the rest does not: a bar that says when something went wrong, with the details to copy.
   Nothing is sent anywhere. The bar also says when the device doesn't let the game save. */
'use strict';
const FAULT = (() => {
  const api = {show, hide, copy, slot:0}, seen = new Set();   // slot: the one this page plays, set by the game; another tab may play another
  let bar = null, about = '', fails = 0;
  const read = k => { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } };
  const saved = () => read('seleneloop.slot.' + (api.slot || read('seleneloop.cur') || 1));   // as text, without asking the game: it may be what stopped
  // Copies a text; done(true) once it is copied, done(false) when the browser refuses
  function copy(t, done){ try { navigator.clipboard.writeText(t).then(() => done(true), () => done(false)); } catch (e) { done(false); } }
  function hide(what){ if (bar && (!what || what === about)) { bar.remove(); bar = null; about = ''; } }
  // what: one word for the kind of bar. The first one stays until it is closed, so a row of faults can't hide what began it; only a save that fails takes its place. b: buttons, each with its text and what it does; a text given back is copied
  function show(what, text, b){
    if (bar && what === 'store' && about !== what) hide(); if (bar) return false; if (!document.body) return void addEventListener('DOMContentLoaded', () => show(what, text, b));
    about = what; bar = document.createElement('div'); bar.id = 'fault'; bar.setAttribute('role', 'alert'); const p = document.createElement('p'), r = document.createElement('div'); p.textContent = text; r.className = 'btns'; bar.append(p, r);
    for (const [label, act] of [...b, ['Close', () => hide()]]) {
      const e = document.createElement('button'); e.className = 'btn'; e.textContent = label; r.append(e);
      e.addEventListener('click', () => { const t = act(); if (typeof t === 'string') copy(t, ok => { if (ok) { e.textContent = 'Copied'; return; } if (!bar) return; let a = bar.querySelector('textarea'); if (!a) { a = document.createElement('textarea'); a.readOnly = true; a.setAttribute('aria-label', 'Text to copy'); p.after(a); } a.value = t; a.select(); }); });
    }
    document.body.append(bar); return true;
  }
  function report(msg, more){
    msg = String(msg); if (bar || seen.has(msg)) return; seen.add(msg);   // the game asks several times a second: one fault, one bar
    if (++fails > 20) return;
    const t = `Selene Loop ${typeof BUILD === 'string' ? BUILD : '(rules not loaded)'}\n${new Date().toISOString()}\n${msg}\n${String(more || '').slice(0, 2000)}\n${navigator.userAgent}`;
    show('fault', 'Something in the game went wrong. If the game has stopped, start it again. Older states of it are under More, Safety copies.', [['Start again', () => location.reload()], ['Copy the details', () => t], ['Copy the save', () => saved()]]);
  }
  addEventListener('error', e => {
    if (e.target && e.target !== window) { if (e.target.tagName === 'SCRIPT') report('Not loaded: ' + e.target.getAttribute('src')); return; }   // a picture that is missing stops nothing
    if (/^ResizeObserver/.test(e.message) || (!e.filename && !e.error)) return;   // a browser's own notices, and other scripts it runs
    report(e.message, e.error && e.error.stack || `${e.filename}:${e.lineno}`);
  }, true);
  addEventListener('unhandledrejection', e => { const r = e.reason; report(r && r.message || r, r && r.stack); });
  return api;
})();
