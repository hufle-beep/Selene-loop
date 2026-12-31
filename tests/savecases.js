// What is right in the part of js/app.js that keeps saves, case by case. tests/savecode.test.js runs them on the game, tools/mutateapp.js on copies with a planted fault. Each case gets make(options), a new world of tools/savecode.js.
const assert = require('node:assert'), {game, T0} = require('../tools/savecode.js');
const eq = assert.deepEqual, ok = assert.ok, is = assert.equal, plain = x => JSON.parse(JSON.stringify(x));
const N = 'seleneloop.', SLOT = N + 'slot.1', COPY = n => `${N}copy.1.${n}`, BEFORE = n => `${N}before.1.${n}`, BAK = N + 'bak.1', BAD = N + 'damaged.1', BAD2 = N + 'damaged2.1', TALES = N + 'tales.1', SEEN = N + 'seen.1', CUR = N + 'cur';
const MIN = 60000, H = 60 * MIN, HOME = 'v2-tessaly', home = f => game(HOME, f), young = f => game('v2-roots', f), ret = f => game('v2-returns', f), turn = f => game('v4-turning', f), later = t => { const d = JSON.parse(t); d.v = 99; return JSON.stringify(d); };
const back = (ms, name = HOME) => game(name, d => { d.at -= ms; d.ms -= ms; }), hole = (...k) => d => { for (const x of k) d[x] = null; };   // an earlier state of the same game; broken numbers
const started = (make, o) => { const w = make({store:{[SLOT]:home()}, ...o}); is(w.game.open(1), true); return w; }, ms = t => t && JSON.parse(t).ms, kept = w => [0, 1, 2].map(n => w.store.get(BEFORE(n)));
const failing = w => w.run('var goodSave = fromSave; fromSave = o => { if (o) throw Error("a rule fails"); return null; }'), healed = w => w.run('fromSave = goodSave');   // the rules fail on every save
const all = [], add = (name, f) => all.push([name, f]);

// ----- opening a slot -----
add('the slot played last opens, and only 1, 2 or 3', make => { for (const [t, n] of [[null, 1], ['2', 2], ['3', 3], ['9', 3], ['0', 1], ['-4', 1], ['x', 1]]) is(make({store:t ? {[CUR]:t} : {}}).game.slot, n, t); });
add('an empty slot begins a new game, and saves it at once', make => {
  const w = make({store:{[BAK]:'{old'}}); is(w.game.readSlot(1).how, 'empty'); w.game.open(1); eq(w.did, ['new game']); ok(!w.game.halted && w.store.has(SLOT) && w.store.has(COPY(0))); ok(!w.store.has(BAK), 'the last opening belongs to no game now'); is(w.said.length, 0); is(w.game.S.returns, 0);
});
add('a good save opens as it is, and its text is kept as the last opening', make => {
  const t = home(), w = make({store:{[SLOT]:t}}), r = w.game.readSlot(1); is(r.how, 'ok'); is(r.raw, t); w.game.open(1); eq(w.did, ['away 1000']); is(w.store.get(BAK), t); is(w.said.length, 0); is(w.game.S.returns, JSON.parse(t).returns); ok(!w.store.has(BAD)); is(w.store.get(CUR), '1');
});
add('time away is what lies between the save and now, and never less than nothing', make => {
  for (const [at, did] of [[T0 - 5000, ['away 5000']], [T0, []], [T0 + H, []], [0, []]]) { const w = make({store:{[SLOT]:home(d => { d.at = at; })}}); w.game.open(1); eq(w.did, did, at - T0); is(JSON.parse(w.store.get(SLOT)).at, T0); }
  for (const k of ['due', 'run']) { const w = make({store:{[SLOT]:home(d => { d.at = T0; d[k] = 5000; if (k === 'run') d.bank = 1e6; })}}); w.game.open(1); eq(w.did, ['away 0'], k + ' is still to be played'); }
});
add('feats met before this look are known, also those of the game at home', make => {
  const t = home(), f = JSON.parse(t).feats, w = make({store:{[SLOT]:t}}); w.game.open(1); eq(plain(w.game.feats), {n:f ? f.length : 0, home:w.game.S.feats.length}); ok(w.game.S.feats.length > 0);
  const o = home(d => { delete d.feats; }), v = make({store:{[SLOT]:o}}); v.game.open(1); is(v.game.feats.n, 0, 'a game from before feats is told of all it has'); ok(v.game.feats.home > 0);
});
add('a damaged save gives way to the newest good copy, and is set aside', make => {
  const w = make({store:{[SLOT]:'{oops', [COPY(1)]:back(3 * H), [COPY(0)]:back(H), [COPY(2)]:'{x', [BAD]:'{first'}}); w.game.open(1); is(w.game.S.ms, ms(back(H))); is(w.store.get(BAD), '{oops'); is(w.store.get(BAD2), '{first'); is(w.dlg.h, 'About this save'); ok(/newest good copy was loaded. It was made 1 h 0 min ago/.test(w.dlg.x) && /set aside/.test(w.dlg.x), w.dlg.x);
});
add('a slot that is gone takes a copy too, with nothing to set aside', make => { const w = make({store:{[COPY(0)]:back(H)}}); w.game.open(1); is(w.game.S.ms, ms(back(H))); ok(!w.store.has(BAD)); ok(/newest good copy/.test(w.dlg.x) && !/set aside|Broken/.test(w.dlg.x), w.dlg.x); });
add('the same damaged save is set aside once', make => { const w = make({store:{[SLOT]:'{oops', [BAD]:'{oops', [BAD2]:'{older'}}); w.game.open(1); is(w.store.get(BAD), '{oops'); is(w.store.get(BAD2), '{older'); });
add('damaged and no copy: a new game, and the text is kept', make => { const w = make({store:{[SLOT]:'{oops'}}), r = w.game.readSlot(1); is(r.how, 'damaged'); w.game.open(1); is(w.game.S.returns, 0); is(w.store.get(BAD), '{oops'); ok(!w.store.has(BAD2)); ok(/there was no copy, so a new game was started/.test(w.dlg.x) && /set aside/.test(w.dlg.x)); });
add('broken numbers: a good copy goes first, without one they start from 0', make => {
  const broken = home(hole('echoes')), w = make({store:{[SLOT]:broken, [COPY(0)]:game(HOME, d => { d.at -= H; d.echoes = null; }), [COPY(1)]:back(3 * H)}}); w.game.open(1); is(w.game.S.ms, ms(back(3 * H)), 'a copy with broken numbers is no good copy'); is(w.store.get(BAD), broken); ok(/Broken: echoes\./.test(w.dlg.x), w.dlg.x);
  const v = make({store:{[SLOT]:broken}}); is(v.game.readSlot(1).how, 'holes'); v.game.open(1); is(v.game.S.returns, JSON.parse(broken).returns); is(v.game.S.echoes, 0); ok(/start from 0\. Broken: echoes\./.test(v.dlg.x)); is(v.store.get(BAD), broken);
});
add('up to three broken numbers are named, the rest is counted', make => { const {names} = make().game; is(names(['a']), 'a'); is(names(['a', 'b', 'c']), 'a, b, c'); is(names(['a', 'b', 'c', 'd', 'e']), 'a, b, c and 2 more'); });
add('a save of a later version is left alone, and the game waits', make => {
  const t = later(home()), w = make({store:{[SLOT]:t}}); is(w.game.open(1), false); ok(w.game.halted); is(w.dlg.h, 'This save needs a newer version'); ok(/save format 99/.test(w.dlg.x)); eq(w.dlg.b, ['Look for the newer version', 'Copy the save', 'New game in slot 2', 'New game in slot 3']); is(w.game.save(), false); eq([...w.store], [[SLOT, t]]);
  w.press('Copy the save'); is(w.texts.at(-1), t); w.press('Look'); eq(w.did, ['reload']);
  const v = make({store:{[SLOT]:'{oops', [COPY(0)]:later(home())}}); is(v.game.open(1), false); is(v.dlg.h, 'This save needs a newer version'); v.press('Copy the save'); is(v.texts.at(-1), later(home()), 'the copy is what there is'); is(v.store.get(SLOT), '{oops');
});
add('the newest copy counts, also one of a later version, and the older one can still be chosen', make => {   // 0.111.0: it had no date before, and an older copy went before it
  const w = make({store:{[SLOT]:'{oops', [COPY(0)]:later(back(H)), [COPY(1)]:back(3 * H)}}); is(w.game.copies(1)[0].at, JSON.parse(back(H)).at); is(w.game.open(1), false); is(w.dlg.h, 'This save needs a newer version'); eq(w.dlg.b, ['Look for the newer version', 'Choose a safety copy', 'Copy the save', 'New game in slot 2', 'New game in slot 3']);
  w.press('Choose a safety copy'); is(w.dlg.h, 'Safety copies of slot 1'); w.press('3 h 0 min ago'); w.press('Load this copy'); ok(!w.game.halted); is(w.game.S.ms, ms(back(3 * H))); ok([...w.store.values()].includes(later(back(H))), 'the newer one is kept');
  const v = make({store:{[SLOT]:'{oops', [COPY(0)]:later(home())}}); v.game.open(1); ok(!v.dlg.b.includes('Choose a safety copy'), 'nothing to choose'); const u = make({store:{[SLOT]:later(home()), [COPY(0)]:back(H)}}); u.game.open(1); ok(!u.dlg.b.includes('Choose a safety copy'), 'the slot itself is whole');
  { const x = make({store:{[SLOT]:'{oops', [BAK]:later(back(H)), [COPY(0)]:back(3 * H)}}); x.game.open(1); x.press('Choose a safety copy'); x.press('3 h 0 min ago'); x.press('Load this copy'); is(x.game.S.ms, ms(back(3 * H))); is(x.store.get(BAD), later(back(H)), 'also one that stood in the last opening alone'); }
  { const three = {[BEFORE(0)]:young(d => { d.at = T0 - 3 * H; }), [BEFORE(1)]:turn(d => { d.at = T0 - 3 * H; }), [BEFORE(2)]:ret(d => { d.at = T0 - 3 * H; })}, x = make({store:{[SLOT]:'{oops', [COPY(0)]:later(back(H)), ...three}}); x.game.open(1); x.press('Choose a safety copy'); for (const k in three) is(x.store.get(k), three[k], 'the list takes no kept game away'); ok(x.dlg.b.some(b => /^Set aside, 1 h 0 min ago: from a newer version/.test(b)), x.dlg.b.join()); }
  { const x = make({store:{[SLOT]:'{oops', [COPY(0)]:later(back(H)), [COPY(1)]:back(3 * H)}}); x.game.open(1); x.noWrite = /damaged/; x.press('Choose a safety copy'); is(x.dlg.h, 'Nothing was changed', 'no room to keep it'); }
  for (const at of [null, 'x', -5, undefined]) is(make({store:{[COPY(0)]:JSON.stringify({...JSON.parse(later(home())), at})}}).game.copies(1)[0].at, 0, String(at));
});
add('the newest timed copy of a later version stays while an older build plays on, and costs nothing else', make => {   // 0.113.0: it was gone after 120 to 130 minutes
  const run = (w, min) => { for (let i = 0; i < min; i++) { w.tick(60000); w.game.last = w.now; w.game.S.ms += 60000; if (!w.game.save()) return false; } return true; }, has = (w, t) => [...w.store.values()].includes(t), N = h => later(back(h * H)), app = {app:true}, ago = (w, j) => (w.now - JSON.parse(w.store.get(COPY(j))).at) / MIN;
  const world = (o, x = {}) => { const w = make({...app, store:{[SLOT]:home(), ...o}, ...x}); w.game.open(1); return w; }, going = w => { ok(ago(w, 0) < 6 && ago(w, 1) >= 5 && ago(w, 1) < 61, 'the other two go on: ' + ago(w, 0) + ' ' + ago(w, 1)); };
  for (const j of [0, 1, 2]) { const w = world({[COPY(j)]:N(1)}); ok(run(w, 400)); is(w.store.get(COPY(2)), N(1), 'copy ' + j); ok(!w.store.has(BEFORE(0)), 'no place of a replaced game'); going(w); }
  { const w = world({[COPY(0)]:N(1), [COPY(1)]:N(2), [COPY(2)]:N(3)}); ok(run(w, 400)); is(w.store.get(COPY(2)), N(1), 'the newest of three'); ok(!has(w, N(2)) && !has(w, N(3))); going(w); }
  for (const o of [{[COPY(0)]:N(.1), [COPY(1)]:N(.2), [COPY(2)]:N(.3)}, {[COPY(0)]:N(.1), [COPY(1)]:back(.2 * H), [COPY(2)]:back(.3 * H)}]) { const w = world(o); ok(run(w, 400)); is(w.store.get(COPY(2)), N(.1), 'when only the first place is due'); going(w); }
  { const games = {[BEFORE(0)]:young(), [BEFORE(1)]:ret(), [BEFORE(2)]:turn()}, w = world({...games, [COPY(1)]:N(1)}); ok(run(w, 400)); for (const k in games) is(w.store.get(k), games[k], 'a replaced game stays'); is(w.store.get(COPY(2)), N(1)); going(w); }
  { const far = {[BEFORE(0)]:N(5), [BEFORE(1)]:N(6), [BEFORE(2)]:N(7)}, w = world({...far, [COPY(0)]:N(1)}); ok(run(w, 400)); for (const k in far) is(w.store.get(k), far[k]); is(w.store.get(COPY(2)), N(1)); going(w); }
  { const w = world({[COPY(1)]:N(1), [COPY(2)]:N(3)}, {noWrite:/copy\.1\.2/}); run(w, 300); is(w.store.get(COPY(1)), N(1), 'no room for it in the last place: it stays where it is'); w.noWrite = null; ok(run(w, 300)); is(w.store.get(COPY(2)), N(1)); going(w); }
  { const w = world({[COPY(2)]:N(3)}, {noRead:/copy\.1\.2/}); run(w, 300); is(w.store.get(COPY(2)), N(3), 'nor is it written over when it can\u2019t be read'); w.noRead = null; ok(run(w, 300)); is(w.store.get(COPY(2)), N(3)); going(w); }
  { const w = world({[COPY(2)]:back(3 * H)}); ok(run(w, 400)); ok(ago(w, 2) >= 100 && ago(w, 2) < 300, 'without one all three go on as ever: ' + ago(w, 2)); }
});
add('a good copy goes before an older one of a later version', make => { const w = make({store:{[SLOT]:'{oops', [COPY(0)]:back(H), [COPY(1)]:later(back(3 * H))}}); is(w.game.open(1), true); is(w.game.S.ms, ms(back(H))); });
add('damaged and no room to set it aside: nothing is written until the player says so', make => {
  const w = make({store:{[SLOT]:'{oops'}, noWrite:/damaged/}); is(w.game.open(1), false); is(w.dlg.h, 'This save is damaged'); eq(w.dlg.b, ['Copy the save', 'New game in slot 2', 'New game in slot 3', 'Go on without it']); is(w.store.get(SLOT), '{oops'); w.press('Go on'); is(w.game.S.returns, 0); ok(!w.game.halted && !w.store.has(BEFORE(0)), 'what was there has been read, and is no game to keep'); ok(!/set aside/.test(w.dlg.x)); is(w.did.at(-1), 'go grow');
  const v = make({store:{[SLOT]:'{oops', [BAD]:'{old'}, noRead:/damaged/}); is(v.game.open(1), false, 'what was set aside before can’t be read, so it is not written over'); is(v.store.get(BAD), '{old');
});
add('a save the rules fail on is left as it is', make => {
  const t = home(), w = make({store:{[SLOT]:t}}); failing(w); const r = w.game.readSlot(1); is(r.how, 'fault'); is(r.err.message, 'a rule fails'); is(w.game.open(1), false); is(w.dlg.h, 'This save can\u2019t be opened'); eq(w.dlg.b, ['Look for a newer version', 'Choose a safety copy', 'Copy the save', 'New game in slot 2', 'New game in slot 3', 'Copy the details']); eq([...w.store], [[SLOT, t]]);
  w.press('Copy the details'); ok(/\nError: a rule fails\n +at [^]*\n\{/.test(w.texts.at(-1)) && w.texts.at(-1).endsWith(t), 'the details hold where it failed, and the save'); w.run('fromSave = o => { if (o) throw "just words"; return null; }'); w.game.open(1); w.press('Copy the details'); ok(/\njust words\n/.test(w.texts.at(-1)));
  const v = make({store:{[SLOT]:'{oops', [COPY(0)]:t}}); failing(v); is(v.game.readSlot(1).how, 'fault', 'also when only copies are left'); is(v.game.readSlot(1).raw, t); is(v.game.open(1), false); is(v.store.get(SLOT), '{oops'); ok(!v.store.has(BAD));
});
add('a save that can’t be read right now is waited for, in place of a new game', make => {
  for (const [app, who] of [[false, 'The browser'], [true, 'The phone']]) { const w = make({store:{[SLOT]:home()}, noRead:/slot/, app}); is(w.game.open(1), false); is(w.dlg.h, 'The save can\u2019t be read right now'); ok(w.dlg.x.includes(who)); eq(w.dlg.b, ['Try again', 'Play a new game for now']); w.press('Try again'); eq(w.did, ['reload']); is(w.store.size, 1); }
  const v = make({store:{[SLOT]:'{oops', [COPY(0)]:back(H)}, noRead:/copy/}); is(v.game.readSlot(1).how, 'unread', 'a copy that can’t be read may be all there is'); is(v.game.open(1), false); is(v.store.get(SLOT), '{oops'); ok(!v.store.has(BAD));
});
add('which slot was played last could not be read: the game asks before it opens one', make => { const w = make({store:{[SLOT]:home()}, noRead:/cur/}); is(w.game.readSlot(1).how, 'ok', 'a good save there is one'); const v = make({noRead:/cur/}); v.noRead = null; is(v.game.readSlot(1).how, 'unread'); is(v.game.open(1), false); v.press('Play a new game'); ok(!v.game.halted); is(v.game.readSlot(1).how, 'ok'); ok(v.game.save()); });
add('a game begun without its save writes nothing until that can be read, and keeps it', make => {
  const t = home(), w = make({store:{[SLOT]:t}, noRead:/slot/}); w.game.open(1); w.press('Play a new game'); ok(w.game.late && !w.game.halted); is(w.bars.at(-1).what, 'store'); is(w.store.get(SLOT), t); is(w.game.save(), false);
  w.noRead = null; w.noWrite = /before/; is(w.game.save(), false, 'no room to keep it'); is(w.store.get(SLOT), t); w.noWrite = null; w.noRead = /copy/; is(w.game.save(), false, 'the copies can’t be read'); w.noRead = null; const n = w.said.length; is(w.game.save(), true); ok(!w.game.late); is(kept(w)[0], t); is(ms(w.store.get(SLOT)), w.game.S.ms); is(w.said.length, n + 1); is(w.dlg.h, 'Before a change of game', 'the game that was there shows'); eq(w.dlg.b, ['Load this copy', 'Copy its text', 'Keep this game']); is(w.bars.length, 0);
  const v = make({noRead:/slot/, store:{[BAK]:'{b'}}); v.game.open(1); v.press('Play a new game'); is(v.store.get(BAK), '{b', 'the last opening stays while the save is unread'); v.noRead = null; is(v.game.save(), true, 'and with nothing there it just saves'); is(v.said.length, 1);
});
add('staying in the slot that plays, and going to another one', make => {
  const w = started(make, {store:{[SLOT]:home(), [N + 'slot.2']:later(young()), [N + 'slot.3']:young()}}), g = w.game.S; is(w.game.open(2), false); ok(w.game.S === g && !w.game.halted && w.game.slot === 1); ok(w.dlg.b.includes('Stay in slot 1') && !w.dlg.b.some(b => /^(Play|New)/.test(b))); is(w.game.save(), true); is(w.game.open(3), true); is(w.game.slot, 3); is(w.store.get(CUR), '3'); is(w.game.S.returns, JSON.parse(young()).returns);
  failing(w); is(w.game.open(1), false); w.press('Choose a safety copy'); is(w.game.slot, 1); ok(w.game.halted, 'the copies are those of the slot that failed'); is(w.dlg.h, 'Safety copies of slot 1'); w.press('Close'); is(w.dlg.h, 'This save can\u2019t be opened');
  const f = make({store:{[SLOT]:home()}}); failing(f); f.game.open(1); const s = f.game.S; f.press('Choose'); ok(f.game.S === s, 'a slot that waits already waits on'); f.press('Close'); healed(f); f.press('New game in slot 2'); is(f.game.slot, 2); is(f.did.at(-1), 'go grow');
  const p = make({store:{[SLOT]:home(), [N + 'slot.2']:young()}}); failing(p); p.game.open(1); p.press('Play slot 2'); p.press('Choose'); is(p.dlg.h, 'Safety copies of slot 2', 'from one that waits to the next');
  const u = started(make); u.noRead = /slot\.2/; u.game.open(2); eq(u.dlg.b, ['Try again', 'Stay in slot 1', 'Play a new game for now']); u.noRead = null;
  const z = make({store:{[SLOT]:later(home()), [N + 'slot.3']:young()}}); z.game.open(1); ok(z.dlg.b.includes('New game in slot 2') && z.dlg.b.includes('Play slot 3')); z.press('Play slot 3'); is(z.game.slot, 3);
});
add('in the app every wait offers the update, with what is known of it', make => {
  const about = (w, on) => { is(/A newer one/.test(w.dlg.x), on, w.dlg.h); };
  for (const [app, updTxt, on] of [[true, 'A newer one', true], [true, '', false], [false, 'A newer one', false]]) {
    const o = {app, updTxt}, a = make({store:{[SLOT]:later(home())}, ...o}); a.game.open(1); about(a, on); ok(!/<p><\/p>/.test(a.dlg.x)); if (app) { a.press('Get the update'); is(a.did.at(-1), 'update'); is(a.dlg.h, 'This save needs a newer version'); }
    const b = make({store:{[SLOT]:home()}, ...o}); failing(b); b.game.open(1); about(b, on); ok(!/<p><\/p>/.test(b.dlg.x)); b.press(app ? 'Get the update' : 'Look for'); is(b.did.at(-1), app ? 'update' : 'reload'); is(b.dlg.h, 'This save can\u2019t be opened');
    const c = started(make, o); c.game.stop(['x']); about(c, on); ok(!/<p><\/p>/.test(c.dlg.x));
  }
});

// ----- saving -----
add('what is saved comes back, and says so', make => {
  const w = started(make); w.game.S.echoes = 77; w.tick(1000); w.game.last = w.now; is(w.game.save(), true); const d = JSON.parse(w.store.get(SLOT)); is(d.echoes, 77); is(d.at, w.now); is(w.game.known, w.store.get(SLOT)); w.game.S = null; is(w.game.save(), false);
});
add('no room: it says so, and what was saved stays', make => { const w = started(make), t = w.store.get(SLOT); w.noWrite = /slot/; is(w.game.save(), false); is(w.store.get(SLOT), t); is(w.bars.at(-1).what, 'store'); ok(w.bars.at(-1).b[0][1]().includes('"echoes"')); w.noWrite = null; is(w.game.save(), true); is(w.bars.length, 0); });
add('a slot that can’t be read is not written over', make => { const w = started(make), t = w.store.get(SLOT); w.noRead = /slot/; w.game.S.echoes = 5; is(w.game.save(), false); is(w.store.get(SLOT), t); is(w.bars.at(-1).what, 'store'); });
add('another page has played on: its game stays', make => { const w = started(make, {app:true}), t = young(); w.store.set(SLOT, t); is(w.game.save(), false); is(w.store.get(SLOT), t); is(w.dlg.h, 'Open somewhere else'); ok(w.game.halted); const v = started(make); v.store.delete(SLOT); is(v.game.save(), true, 'a slot that was emptied is filled again'); });
add('stored time in use is saved as stored, and goes on being used', make => { const w = started(make), S = w.game.S; w.game.spending = true; S.run = 5e5; S.bank = 7e5; is(w.game.save(), true); const d = JSON.parse(w.store.get(SLOT)); is(d.bank, 12e5); ok(!d.run); eq([S.run, S.bank], [5e5, 7e5]); w.game.spending = false; w.game.save(); is(JSON.parse(w.store.get(SLOT)).run, 5e5); w.game.spending = true; S.run = 0; is(w.game.save(), true); is(JSON.parse(w.store.get(SLOT)).bank, 7e5); });
add('the copies move on at 5 minutes, half an hour and 2 hours', make => {
  const w = started(make, {app:true}), at = n => { const t = w.store.get(COPY(n)); return t ? (JSON.parse(t).at - T0) / MIN : null; }, seen = {}; for (let m = 0; m <= 300; m++) { w.game.last = w.now; ok(w.game.save(), m); if ([0, 4, 5, 30, 31, 125, 160].includes(m)) seen[m] = [at(0), at(1), at(2)]; w.tick(MIN); }
  eq(seen, {0:[0, null, null], 4:[0, null, null], 5:[5, 0, null], 30:[30, 25, 0], 31:[30, 25, 0], 125:[125, 100, 0], 160:[160, 150, 100]}, 'when each of the three was made, in minutes');
});
add('a copy that can’t be read or written stops the row, and loses nothing', make => {
  for (const how of ['noRead', 'noWrite']) { const w = started(make, {app:true}), t = [back(MIN), back(10 * MIN)]; w.store.set(COPY(0), t[0]); w.store.set(COPY(1), t[1]); w.game.open(1); w.tick(MIN * 200); w.game.last = w.now; w[how] = how === 'noRead' ? /copy\.1\.1/ : /copy\.1\.2/; is(w.game.save(), true); eq([w.store.get(COPY(0)), w.store.get(COPY(1))], t, how); w[how] = null; w.game.last = w.now; w.game.save(); is(w.store.get(COPY(2)), t[1]); is(w.store.get(COPY(1)), t[0]); is(w.store.get(COPY(0)), w.store.get(SLOT)); }
});

// ----- another game in the slot -----
add('states of one game know each other by a return they share, and by every part of it', make => {
  const {sameGame, read} = make().game, s = f => read(ret(f)).s, a = s(), h = k => s(d => d.hist.forEach(r => { k(r); })); ok(a.hist.length > 0 && sameGame(a, s()) && sameGame(a, s(d => { d.hist.push({...d.hist[0], ms:9}); })));
  for (const [k, f] of [['ms', r => { r.ms++; }], ['sap', r => { r.sap *= 2; }], ['n', r => { r.n++; }], ['ms, sap', r => { r.ms++; r.sap *= 2; }], ['ms, n', r => { r.ms++; r.n++; }], ['sap, n', r => { r.sap *= 2; r.n++; }]]) ok(!sameGame(a, h(f)), 'other ' + k);
  const t = read(turn()).s; ok(sameGame(t, read(game('v4-turning', d => { d.ms += 5; })).s), 'in a turning the game at home counts');
});
add('time grown counts the turnings too, the one under way and those before', make => { const {played, read} = make().game, s = read(home()).s; is(played(s), s.ms); const t = read(turn()).s, m = t.beside[0], sum = Object.values(m.tries || {}).reduce((n, x) => n + x.n * x.ms, 0); is(played(t), m.ms + t.ms + sum); t.beside[0].tries = {a:{n:2, ms:10}, b:{n:1, ms:5}}; is(played(t), m.ms + t.ms + 25); const b = read(game('v4-back')).s, g = b.trial ? b.beside[0] : b; g.tries = undefined; ok(played(b) >= g.ms); });
const fill = (w, ...t) => t.forEach((x, n) => x == null ? w.store.delete(BEFORE(n)) : w.store.set(BEFORE(n), x)), old = (name, m) => game(name, d => { d.ms = m; });
add('a replaced game takes an empty place, and the same text only once', make => { const w = make(), k = w.game.keepBefore, t = ret(), a = back(H), b = young(); fill(w, a, null, b); is(k(t), true); eq(kept(w), [a, t, b]); is(k(t), true); eq(kept(w), [a, t, b]); });
add('with every place taken an earlier state of the same game makes room', make => {
  const w = make(), k = w.game.keepBefore, lone = old('v2-roots', 5), ages = [old('v2-ember', 9e9), lone, back(H)]; fill(w, ...ages); is(k(home()), true); eq(kept(w), [ages[0], lone, home()], 'its own earlier state goes, though a shorter game is there');
  fill(w, ages[0], back(H), back(3 * H)); is(k(ret()), true); eq(kept(w), [ages[0], back(H), ret()], 'or that of another game kept further on'); fill(w, back(H), back(3 * H), lone); k(ret()); eq(kept(w), [back(H), ret(), lone], 'and before a shorter game'); fill(w, back(3 * H), ages[0], back(H)); k(ret()); eq(kept(w), [ret(), ages[0], back(H)]);
  fill(w, ages[0], back(-H), lone); is(k(home()), true); eq(kept(w), [ages[0], back(-H), home()], 'a later state of the same game is no earlier one'); fill(w, back(H), home(d => { d.at -= 5; d.ms -= H; }), ages[0]); k(ret()); eq(kept(w).map(ms), [ms(ret()), ms(back(H)), 9e9], 'of two that grew equally long one goes');
  fill(w, ages[0], '{no', lone); k(home()); eq(kept(w), [ages[0], home(), lone], 'what can’t be read goes first');
});
add('else the game that has grown for the least time goes', make => { const w = make(), g = [old('v2-ember', 5e6), old('v2-roots', 3e6), old('v1-bark', 9e6)]; fill(w, ...g); is(w.game.keepBefore(home()), true); eq(kept(w), [g[0], home(), g[2]]); });
add('a game this version can’t judge is never given up', make => {
  const w = make(), n = [later(home()), later(young()), later(ret())]; fill(w, ...n); is(w.game.keepBefore(home()), false); eq(kept(w), n); fill(w, n[0], old('v2-ember', 9e9), n[2]); is(w.game.keepBefore(home()), true); eq(kept(w), [n[0], home(), n[2]]);
  const g = [old('v2-ember', 1), old('v2-roots', 2), old('v1-bark', 3)]; fill(w, ...g); failing(w); is(w.game.keepBefore(home()), false, 'nor one the rules fail on'); eq(kept(w), g); healed(w); w.noRead = /before/; is(w.game.keepBefore(home()), false); w.noRead = null; w.noWrite = /before/; is(w.game.keepBefore(home()), false); eq(kept(w), g); w.noWrite = null; is(w.game.keepBefore('{torn'), true, 'a text that is no game is kept as well');
});
add('another game: the one that was there is kept first', make => { const w = started(make), t = ret(); w.game.S.echoes = 31; is(w.game.swap(t), true); is(JSON.parse(kept(w)[0]).echoes, 31); is(w.game.S.returns, JSON.parse(t).returns); is(w.store.get(BAK), t); is(w.game.swap(null), true); is(w.game.S.returns, 0); ok(kept(w)[1]); ok(!w.store.has(BAK)); });
add('where it can’t be kept nothing is changed, and it says so', make => {
  for (const [how, p] of [['noWrite', /before/], ['noRead', /before/], ['noWrite', /slot/]]) { const w = started(make), t = w.store.get(SLOT), g = w.game.S; w[how] = p; for (const x of [ret(), null]) { const n = w.said.length; is(w.game.swap(x), false, how + p); is(w.said.length, n + 1); is(w.dlg.h, 'Nothing was changed'); eq(w.dlg.b, []); } ok(w.game.S === g && !w.game.halted); is(w.store.get(SLOT), t); }
  const w = started(make), t = w.store.get(SLOT); w.game.S.echoes = NaN; const n = w.said.length; is(w.game.swap(ret()), false, 'a broken number stops the game first'); is(w.said.length, n + 1); is(w.dlg.h, 'The game has stopped'); is(w.game.swap(ret()), true); is(kept(w)[0], t, 'then its last good save is what is kept');
});
add('a slot written over halfway, or empty, is told apart', make => {
  const w = started(make), t = ret(), put = w.store.set.bind(w.store); let n = 0; w.run('localStorage').setItem = (k, v) => { if (k === SLOT && ++n > 1) throw Error('full'); put(k, v); }; const old = w.game.S; is(w.game.swap(t), false, 'saving works and putting the other game there fails'); is(w.dlg.h, 'Nothing was changed'); ok(w.game.S === old); is(w.game.S.returns, JSON.parse(home()).returns);
  const v = started(make); v.game.stop(['x']); v.store.delete(SLOT); is(v.game.swap(ret()), true, 'a stopped game with nothing saved has nothing to keep'); const u = started(make); u.game.stop(['x']); u.noWrite = /before/; is(u.game.swap(ret()), false); eq(u.dlg.b, ['Back']); u.press('Back'); is(u.dlg.h, 'The game has stopped');
  const x = started(make), save = x.run('localStorage'), set = save.setItem; save.setItem = (k, v) => { if (k === N + 'cur') x.store.delete(SLOT); set(k, v); }; is(x.game.swap(ret()), false, 'the slot is empty though the game was just saved');
});
add('the marks of a slot stay for a state of the same game, and go with any other', make => {
  for (const [t, stay] of [[back(H), true], [ret(), false], [null, false]]) { const w = started(make); w.store.set(TALES, '{}'); w.store.set(SEEN, '{}'); is(w.game.swap(t), true); eq([w.store.has(TALES), w.store.has(SEEN)], [stay, stay]); }
  const w = started(make); w.store.set(TALES, '{}'); w.game.swap('{torn'); ok(!w.store.has(TALES)); const v = make({store:{[SLOT]:later(home())}}); v.game.open(1); v.store.set(TALES, '{}'); v.game.S = null; is(v.game.swap(ret()), true); ok(!v.store.has(TALES), 'nor with none open');
});
add('a loaded copy keeps its own time, so what lies between counts as time away', make => { const w = started(make); w.did.length = 0; w.game.load(w.game.read(ret(d => { d.at = T0 - H; }))); eq(w.did, ['away ' + H, 'go grow', 'toast Save loaded']); w.did.length = 0; w.game.load(w.game.read(young(d => { d.at = 0; }))); eq(w.did, ['go grow', 'toast Save loaded']); w.noWrite = /before/; w.did.length = 0; w.game.load(w.game.read(ret())); eq(w.did, []); });

// ----- the game stands still -----
add('a broken number stops the game, and nothing broken is saved', make => {
  const w = started(make, {app:true, store:{[SLOT]:home(), [N + 'slot.2']:young()}}), t = w.store.get(SLOT); w.game.S.echoes = NaN; w.tick(5 * MIN); is(w.game.save(), false); ok(w.game.halted); is(w.store.get(SLOT), t); is(w.dlg.h, 'The game has stopped'); ok(/A number in the game broke \(echoes\)/.test(w.dlg.x) && /last good save was made 5 min ago/.test(w.dlg.x), w.dlg.x); eq(w.dlg.b, ['Go on from the last good save', 'Choose a safety copy', 'Copy the last good save', 'Copy the details', 'Play slot 2', 'New game in slot 3']);
  w.press('Copy the last'); is(w.texts.at(-1), t); is(w.dlg.h, 'The game has stopped'); ok(/Copied/.test(w.dlg.x)); w.refuse = true; w.press('Copy the details'); is(w.dlg.h, 'Copy this text'); ok(/^Selene Loop [\d.]+\n.*\nBroken numbers: echoes\n\{/.test(w.texts.at(-1)), w.texts.at(-1).slice(0, 90)); w.press('Done'); w.press('Choose'); w.press('Close'); is(w.dlg.h, 'The game has stopped'); w.press('Go on'); ok(!w.game.halted); is(w.game.S.echoes, JSON.parse(t).echoes); is(w.did.at(-1), 'go grow');
});
add('what is left to go on from is told as it is', make => {
  const say = f => { const w = started(make); f(w); w.game.stop(['x']); return w; }, first = w => w.dlg.b[0], has = (w, t) => ok(w.dlg.x.includes(t), w.dlg.x);
  const none = say(w => w.store.delete(SLOT)); has(none, 'There is no earlier save in this slot.'); is(first(none), 'Start again'); ok(!none.dlg.b.includes('Copy the last good save')); none.press('Start again'); ok(!none.game.halted);
  const lost = say(w => { w.noRead = /slot/; }); has(lost, 'The last save can\u2019t be read right now.'); is(first(lost), 'Go on from the last good save'); const err = say(failing); has(err, 'This version of the game can\u2019t open the last save.'); is(first(err), 'Go on from the last good save'); const torn = say(w => w.store.set(SLOT, '{x')); has(torn, 'There is no earlier save'); is(first(torn), 'Go on from the last good save');
});
add('an error in the rules stops the game before the half-done state is saved', make => {
  const w = started(make), t = w.store.get(SLOT), g = w.game.S; is(w.game.guard(x => x + 1, 4), 5); w.game.guard(() => { g.echoes = 1; throw w.run('Error("planted")'); }); ok(w.game.halted && w.game.S === g); is(w.store.get(SLOT), t); ok(/can\u2019t get past/.test(w.dlg.x)); ok(w.dlg.b.includes('Look for a newer version')); w.press('Copy the details'); ok(/\nError: planted\n +at [^]*\n\{/.test(w.texts.at(-1)), w.texts.at(-1).slice(0, 200)); is(w.reports.length, 0);
  const n = w.said.length; w.game.guard(() => { throw w.run('Error("again")'); }); is(w.reports[0][0], 'again'); ok(/^Error: again\n +at/.test(w.reports[0][1])); is(w.said.length, n, 'the open pop-up stays'); w.game.dlg.open = false; w.game.guard(() => { throw 'words'; }); is(w.said.length, n + 1); is(w.dlg.h, 'The game has stopped', 'without one the way on comes back'); eq(w.reports[1], ['words', undefined]); w.game.guard(() => { throw null; }); eq(w.reports[2], [null, null]);
  for (const [e, r] of [['words', /\nwords\n/], [undefined, /\nBroken numbers: \n/]]) { const v = started(make); v.game.guard(() => { throw e; }); ok(v.game.halted); v.press('Copy the details'); ok(r.test(v.texts.at(-1)), v.texts.at(-1).slice(0, 90)); }
  const z = make(); z.game.guard(() => { throw 'early'; }); ok(z.game.halted && z.game.S && z.game.S.returns === 0, 'also before any game is open'); z.press('Start again'); ok(!z.game.halted);
  const h = make({store:{[SLOT]:later(home())}}); h.game.S = null; h.game.elsewhere(); h.game.dlg.open = false; const m = h.said.length; h.game.guard(() => { throw 'x'; }); is(h.said.length, m + 1); is(h.dlg.h, 'Open somewhere else');
});
add('one thing on the screen that fails is reported, and the game goes on', make => { const w = started(make); w.game.part(x => { throw w.run('Error("' + x + '")'); }, 'drawn'); is(w.reports[0][0], 'drawn'); ok(/^Error: drawn\n +at/.test(w.reports[0][1])); w.game.part(() => { throw 'words'; }); eq(w.reports[1], ['words', undefined]); w.game.part(() => { throw null; }); eq(w.reports[2], [null, null]); ok(!w.game.halted); });

// ----- the safety copies -----
add('how long ago', make => { const {ago} = make().game; eq([T0, T0 - MIN + 1, T0 - MIN, T0 - 90 * MIN, T0 + 5].map(ago), ['just now', 'just now', '1 min ago', '1 h 30 min ago', 'just now']); for (const x of [0, -1, NaN]) is(ago(x), 'at an unknown time'); });
add('the list of copies: the newest first, each text once, and what each one is', make => {
  const w = started(make, {store:{[SLOT]:home(), [COPY(0)]:home(d => { d.at = T0 - 2 * MIN; }), [COPY(1)]:back(3 * H), [COPY(2)]:back(3 * H), [BEFORE(0)]:turn(d => { d.at = T0 - 2 * H; d.beside[0].at = d.at; }), [BEFORE(1)]:'{x', [BEFORE(2)]:later(young(d => { d.at = T0 - H; })), [BAD]:'{y'}}); w.game.listCopies(); is(w.dlg.h, 'Safety copies of slot 1');
  const l = w.dlg.b, at = r => l.findIndex(x => r.test(x)); is(l.length, 8, l.join('\n')); is(l.filter(x => /^3 h 0 min ago: seedling/.test(x)).length, 1); ok(/^When the slot was last opened, just now: seedling \d+, Tessaly$/.test(l[0]), l[0]); ok(/^2 min ago: seedling/.test(l[1])); ok(at(/^Before a change of game, .* ago: from a newer version/) > 0, l.join('\n')); ok(/in the stray turning “/.test(l[at(/^Before a change of game, 2 h/)])); ok(at(/^Before a change of game: can’t be read/) > 0 && at(/^Damaged save, set aside: can’t be read/) === 6); is(l[7], 'Close'); is(w.dlg.raw.b.at(-1).length, 1, 'Close only closes'); const n = w.said.length; w.press('Close'); is(w.said.length, n);
  w.press('2 min'); ok(w.dlg.b.includes('Back')); w.press('Back'); is(w.dlg.h, 'Safety copies of slot 1'); failing(w); w.game.listCopies(() => w.did.push('back')); ok(w.dlg.b[1].endsWith('can’t be opened right now'), w.dlg.b[1]); is(w.dlg.raw.b.at(-1).length, 2); w.press('Close'); is(w.did.at(-1), 'back'); const e = make(); e.game.listCopies(); ok(/There are none yet/.test(e.dlg.x)); eq(e.dlg.b, ['Close']);
});
const cells = x => [...x.matchAll(/<tr><td>(.*?)<\/td><td class="num">(.*?)<\/td><td class="num">(.*?)<\/td><\/tr>/g)].map(m => m.slice(1)), row = (w, k) => (cells(w.dlg.x).find(r => r[0] === k) || []).slice(1), look = (w, t, name) => { w.game.lookAt(w.game.read(t, name || ''), null); return w; };
add('a copy beside the game that plays', make => {
  const w = started(make); look(w, back(H, HOME)); is(w.dlg.h, 'Copy made 1 h 0 min ago'); eq(row(w, 'Saved'), ['now', '1 h 0 min ago']); eq(row(w, 'Through the Eddy'), []); eq(row(w, 'Stray turning'), []); ok(/has grown for longer/.test(w.dlg.x) && !/broken/.test(w.dlg.x)); eq(w.dlg.b, ['Load this copy', 'Copy its text', 'Keep this game']); look(w, home(d => { d.ms += 5; }), 'Named'); is(w.dlg.h, 'Named'); ok(!/grown for longer/.test(w.dlg.x)); look(w, w.store.get(SLOT)); ok(!/grown for longer/.test(w.dlg.x), 'equally long is not longer');
  look(w, young(hole('echoes'))); ok(/start from 0: echoes\./.test(w.dlg.x)); look(w, game('v6-outgrown')); is(row(w, 'Through the Eddy')[0], '0', 'one of them has been through'); look(w, '{x'); ok(/can\u2019t be read as a saved game/.test(w.dlg.x)); eq(w.dlg.b, ['Copy its text', 'Keep this game']); look(w, later(young())); ok(/later version/.test(w.dlg.x));
  const y = started(make, {store:{[SLOT]:young()}}); look(y, game('v1-bark')); eq(row(y, 'Through the Eddy'), []); eq(row(y, 'Stray turning'), []); const z = started(make, {store:{[SLOT]:game('v6-outgrown')}}); look(z, young()); is(row(z, 'Through the Eddy')[1], '0');
});
add('a stray turning in the comparison, on its own side', make => {
  const T = /^[^,]+, \d+ (h|min|s)/, w = started(make, {store:{[SLOT]:turn()}}); look(w, home()); let r = row(w, 'Stray turning'); ok(T.test(r[0]) && r[1] === 'none', r.join('|')); eq(row(w, 'Saved').map(x => x === 'now'), [true, false]); const v = started(make); look(v, turn(d => { d.at = T0 - H; d.ms += 7 * H; })); r = row(v, 'Stray turning'); ok(r[0] === 'none' && T.test(r[1]), r.join('|')); eq(row(v, 'Saved'), ['now', '1 h 0 min ago']);
  const u = started(make, {store:{[SLOT]:turn()}}); look(u, turn(d => { d.ms += 7 * H; })); r = row(u, 'Stray turning'); ok(T.test(r[0]) && T.test(r[1]) && r[0] !== r[1], r.join('|'));
});
add('a copy beside a game that has stopped: its last save counts', make => {
  const w = started(make); w.game.S.echoes = NaN; w.tick(2 * H); w.game.stop(['echoes']); look(w, back(H)); eq(row(w, 'Saved'), ['2 h 0 min ago', '3 h 0 min ago']); const t = started(make, {store:{[SLOT]:turn()}}); t.tick(H); t.game.stop(['x']); look(t, home()); ok(/^\d+ (h|min)/.test(row(t, 'Saved')[0])); ok(row(t, 'Stray turning')[0] !== 'none');
  for (const x of [null, '{x']) { const v = started(make); v.game.stop(['x']); if (x) v.store.set(SLOT, x); else v.store.delete(SLOT); look(v, turn()); is(row(v, 'Seedling')[0], '\u2013'); ok(!/grown for longer|now is kept/.test(v.dlg.x)); is(row(v, 'Saved')[0], '\u2013'); }
});

// ----- two tabs on one slot -----
const tab = (make, o) => { const w = started(make, o); w.tick(1); return w; }, mine = w => w.locks.held.map(x => x.name).sort(), tapped = w => { w.game.tapped = () => w.did.push('tap'); };
add('the tab that opens a slot takes its lock, and gives the last one back', async make => { const w = tab(make), a = mine(w); is(a.length, 2); is(a[0], SLOT); ok(a[1].startsWith(SLOT + '.0.')); w.game.open(2); ok(mine(w).includes(N + 'slot.2')); is(mine(w).length, 4); for (const o of [{app:true}, {locks:false}]) is(mine(tab(make, o)).length, 0); });
add('a lock that is taken away stops the tab at once', async make => {
  const w = tab(make); w.locks.rob(SLOT, true); await w.settle(); ok(w.game.halted); is(w.dlg.h, 'Open somewhere else'); w.press('Play here'); eq(w.did.at(-1), 'reload'); is(w.game.save(), false);
  const v = tab(make); v.locks.rob(SLOT, true, 'OtherError'); await v.settle(); ok(!v.game.halted, 'any other failure of the lock is none'); const u = tab(make), was = u.locks.held.find(x => x.name === SLOT); u.game.open(2); was.no(Object.assign(Error('x'), {name:'AbortError'})); await u.settle(); ok(!u.game.halted, 'nor the lock of a slot it has left');
  const e = tab(make); e.locks.held.find(x => x.name === SLOT).no(null); await e.settle(); ok(!e.game.halted); const h = tab(make); h.game.stop(['x']); const n = h.said.length; h.locks.rob(SLOT, true); await h.settle(); is(h.said.length, n, 'a game that has stopped keeps its own way on');
});
add('a tab that stood still for 3 s asks whose the slot is, before it plays or saves', async make => {
  for (const [gap, asks] of [[2999, false], [3000, true], [9000, true], [-3000, true]]) { const w = started(make); w.tick(gap); is(w.game.sure(), !asks, gap); is(w.game.asking, asks); await w.settle(); ok(!w.game.asking); ok(w.game.sure()); w.tick(100); ok(w.game.sure(), 'and time counts from the last look on'); }
  const w = started(make), t = w.store.get(SLOT); w.tick(4000); w.game.S.echoes = 9; is(w.game.save(), false); is(w.store.get(SLOT), t); tapped(w); w.game.answered(); eq(w.did, ['away 1000']); await w.settle(); eq(w.did, ['away 1000', 'tap'], 'the last tap counts once the answer is there'); ok(!w.game.waits); is(w.game.save(), true);
  const a = started(make, {app:true}); a.tick(9000); is(a.game.sure(), true); a.game.elsewhere(); const h = started(make); h.game.stop(['x']); h.tick(9000); is(h.game.sure(), true); ok(!h.game.asking);
});
add('a tap waits while a second question is open', async make => { const w = started(make); w.locks.wait = []; w.tick(4000); w.game.sure(); tapped(w); w.tick(4000); w.game.sure(); w.locks.wait[0](); await w.settle(); ok(w.game.asking && w.game.waits, 'the older answer no longer counts'); w.game.answered(); ok(w.game.waits); w.locks.wait[1](); await w.settle(); ok(!w.game.asking && !w.game.waits); is(w.did.at(-1), 'tap'); const v = started(make); tapped(v); v.tick(4000); v.game.answered(); ok(v.game.waits && v.game.asking, 'and one after a standstill asks first'); v.did.length = 0; await v.settle(); eq(v.did, ['tap']); });
add('the slot is another tab’s: this one stops, without a word written', async make => { const w = started(make), t = w.store.get(SLOT); w.locks.rob(SLOT, false); w.tick(4000); tapped(w); w.game.sure(); await w.settle(); ok(w.game.halted); is(w.dlg.h, 'Open somewhere else'); is(w.store.get(SLOT), t); const v = started(make); v.locks.held.splice(v.locks.held.findIndex(x => x.name === SLOT), 1); v.tick(4000); v.game.sure(); await v.settle(); ok(v.game.halted, 'nor when nobody holds it any more'); const h = started(make); h.locks.wait = []; h.tick(4000); h.game.sure(); h.locks.rob(SLOT, false); h.game.stop(['x']); const n = h.said.length; h.locks.wait[0](); await h.settle(); is(h.said.length, n); });
add('no answer about the locks: it waits for the messages, and goes on', async make => {
  const until = async (w, ms) => { tapped(w); w.tick(4000); w.game.sure(); await w.settle(); for (let i = 0; i < ms - 500; i += 500) { w.tick(500); w.game.sure(); } w.tick(499); ok(w.game.asking, ms + ' not over'); w.tick(1); ok(!w.game.asking && !w.game.halted); is(w.did.at(-1), 'tap'); };
  await until(started(make, {locks:false}), 1500); const g = started(make); g.locks.held.length = 0; await until(g, 1500); const f = started(make); f.locks.fail = true; await until(f, 1500); const s = started(make); s.locks.wait = []; await until(s, 5000);
});
add('another page wrote just after this one took the slot: whose lock it is decides', async make => {
  const other = ret(), wrote = async (f, wait = 100) => { const w = started(make); w.tick(wait); w.store.set(SLOT, other); if (f) f(w); w.game.written(); if (wait >= 5000) ok(w.game.halted, wait); await w.settle(); return w; }, plays = w => !w.game.halted && w.game.S.returns === JSON.parse(other).returns;
  ok(plays(await wrote()), 'its own: it goes on with what the other one saved'); ok(plays(await wrote(null, 4999))); for (const ms of [5000, 9000]) { const w = await wrote(null, ms); ok(w.game.halted, 'later on it stops at once'); is(w.dlg.h, 'Open somewhere else'); }
  ok((await wrote(w => w.locks.rob(SLOT, false))).game.halted, 'the other’s: it stops'); ok((await wrote(w => { w.locks.held.length = 0; })).game.halted); ok((await wrote(w => { w.locks.held.splice(w.locks.held.findIndex(x => x.name === SLOT), 1); })).game.halted); ok((await wrote(w => { w.locks.held.splice(w.locks.held.findIndex(x => x.name !== SLOT), 1); })).game.halted); ok((await wrote(w => { w.locks.fail = true; })).game.halted);
  for (const [t, what] of [['{x', 'torn'], [later(ret()), 'later'], [ret(hole('echoes')), 'broken'], [null, 'gone']]) { const w = started(make); if (t) w.store.set(SLOT, t); else w.store.delete(SLOT); w.game.written(); await w.settle(); ok(w.game.halted, what); is(w.reports.length, 0, what); is(w.dlg.h, 'Open somewhere else', what); is(w.store.get(SLOT) || null, t, what); }
  const same = started(make), n = same.did.length; same.game.written(); await same.settle(); ok(!same.game.halted); is(same.did.length, n, 'its own text: nothing to do'); const s2 = started(make); s2.locks.rob(SLOT, false); s2.game.written(); await s2.settle(); ok(s2.game.halted, 'its own text, and yet the slot is another’s');
  for (const o of [{app:true}, {locks:false}]) { const w = started(make, o); w.store.set(SLOT, other); w.game.written(); ok(w.game.halted); } const l = make({store:{[SLOT]:home()}, noRead:/slot/}); l.game.open(1); l.press('Play a new game'); l.noRead = null; l.game.written(); ok(l.game.halted, 'nor for a game begun without its save');
});
add('one question about another page’s save at a time, and an answer that comes late counts for nothing', async make => {
  const ask = () => { const w = started(make); w.store.set(SLOT, ret()); w.locks.wait = []; w.game.written(); return w; }, w = ask(); w.game.written(); is(w.locks.wait.length, 1); w.locks.wait[0](); await w.settle(); ok(!w.game.halted); w.store.set(SLOT, young()); w.game.written(); is(w.locks.wait.length, 2, 'the next one may ask again');
  const late = ask(); late.tick(5000); late.locks.wait[0](); await late.settle(); ok(late.game.halted); const h = ask(); h.game.stop(['x']); const n = h.said.length; h.locks.wait[0](); await h.settle(); is(h.said.length, n); is(h.game.S.returns, JSON.parse(home()).returns); const m = ask(); m.game.open(2); m.locks.wait[0](); await m.settle(); ok(!m.game.halted); is(m.game.slot, 2);
});
module.exports = all;
