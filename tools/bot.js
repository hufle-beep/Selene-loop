// Test bots: play the real rules. node tools/bot.js [open|check|idle] prints the milestones as JSON.
const path = require('path'), fs = require('fs');
const JS = process.env.JS || path.join(__dirname, '../js');   // JS=<folder> plays other rules
const src = ['rules.js', 'story.js'].map(f => fs.readFileSync(path.join(JS, f), 'utf8')).join('\n');
const opt = ['needAt', 'graftOpen', 'STUDIES', 'studyOpen', 'studyCost', 'studyGain', 'studySort', 'studyFlow', 'studyV', 'choose', 'autoGrow', 'sapMult', 'woundYield', 'autoGraftOpen', 'autoMemOpen', 'autoBarkOpen', 'autoRetOpen', 'paceOpen', 'spendDead', 'POSTS', 'crewV', 'crewAll', 'tendReq', 'crewFlow', 'sendTo', 'crewPlan', 'crewMoves', 'moveCrew', 'crewHeard', 'shareOut', 'postOpen', 'milestones', 'pulseSpeed', 'barkNext', 'autoSpend', 'retOpen', 'barkOpen', 'barkDone', 'barkFull', 'graftAll', 'graftAt', 'graftNext', 'shareRoots', 'tendSpeed', 'studyTakes', 'RET_AT', 'growsSelf', 'pulseN', 'fireGain', 'fireReq', 'fireLit', 'fireK7', 'FIRE_MAX', 'year', 'yearSteps', 'logYears', 'YEAR_0', 'YEAR_STEP', 'VOYAGE', 'lvl', 'startSap', 'FIRE_P', 'fx', 'BANK_MAX', 'PACES', 'storeTime', 'setPace', 'flow', 'resting', 'keepDue', 'useDue', 'useTime', 'useBank', 'runTime', 'planNext', 'followRoots', 'layRoots', 'fireRests', 'burning', 'blazeV', 'codesOpen', 'CODES_P', 'BLAZE_MAX', 'added', 'crewLast', 'k7Twice', 'AHEAD', 'LEG', 'winterOpen', 'winterCan', 'hasCrossed', 'winterGain', 'allV', 'k7All', 'CORE', 'CORE_MAX', 'coreV', 'coreAt', 'coreOpen', 'coreCost', 'coreNext', 'corePlace', 'coreShare', 'coreSum', 'grownV', 'GROWN', 'rootPts', 'memV', 'barkV', 'winterDue', 'winterFrom', 'doWinter', 'WINTER', 'TESSALY', 'crossed', 'KEEP_CODES', 'GROUNDS', 'HUSKS', 'OLD_HUSKS', 'FOES', 'WATCH', 'WAVES', 'PACK', 'REST', 'ORBIT', 'HIVE', 'watch', 'watchTick', 'watchOpen', 'hiveLoose', 'inHive', 'arrived', 'thorn', 'thornXp', 'foeNow', 'waveOf', 'huskV', 'huskOpen', 'huskCost', 'huskNext', 'huskBuy', 'spendHusks', 'autoHuskOpen', 'KEEP_LAST', 'TIMES', 'heldBack', 'SHIELDED', 'CLEARED', 'REPAIRS', 'FEATS', 'FEAT_END', 'featV', 'featNext', 'meetFeats', 'LONE', 'topLv', 'dug', 'wardLock', 'whole', 'loneOn', 'loneOpen', 'madeIt', 'practised', 'PRACTISED', 'markTrip', 'newTrip', 'TRIPS', 'MARKS', 'crewMax', 'TEND_MAX', 'tripStats', 'TRIALS', 'thirds', 'shareOf', 'crewWork', 'rootMay', 'trialOpen','roundOpen', 'beginTrial', 'changeGame', 'giveUp', 'trialDone', 'mainOf', 'plain', 'SAP_BIG', 'sapU', 'realSap', 'logSap', 'fmtSap', 'bigSap'].map(k => `${k}:typeof ${k} === "undefined" ? null : ${k}`).join();   // missing in older rules
const R = new Function(src + '\nreturn {' + opt + ',GROWTHS,SECTIONS,slowRings:typeof slowRings === "undefined" ? null : slowRings,spendEchoes:typeof spendEchoes === "undefined" ? null : spendEchoes,MEMORY,GRAFTS,BARK,newGame,advance,grow,graft,remember,mendBuy,doReturn,canReturn,rings,needRings,memCost,memOpen,barkCost,autoOpen,graftPts,growCost,echoGain,HULL,fromSave,toSave,...(typeof holes === "undefined" ? {} : {holes, newerSave, copyShift, COPY_AGE}),STORY,tell,pulse,pulseMs,pulseRingMs:typeof pulseRingMs === "undefined" ? null : pulseRingMs,makes,growPlan,sapReq,pulseReq,PULSE_SUM:typeof PULSE_SUM === "undefined" ? null : PULSE_SUM,clearGrafts,graftV,fmt,setNotation:v=>{NOTATION=v},AWAY_MAX,hullOk,woundPulses,VERSION};')();
const GW = {sapwood:3, deep:3, beat:1, echo:1, mend:1, listen:1};
function play(style, o = {}){
  const S = o.state || R.newGame(0), at = {}, big = [0], retT = []; let taps = 0, lastRing = 0, lr = 0, sec = S.sec, t = 0, retAt = null, wounds = null, lv = 0, won = S.fight ? S.fight.g : 0, fi = (S.fire || 0) + (S.blaze || 0); const fires = () => (S.fire || 0) + (S.blaze || 0);
  const even = !!R.retOpen, from = o.start == null ? 8 : o.start;   // even: rules since 0.8.0, where returns come last and root points are shared out evenly, as the switch does. start: the clock time a run begins
  const step = o.step || 1000, every = 3 * 3600e3, maxMs = (o.maxH || 400) * 3600e3;
  const online = () => style === 'open' || ((t / 3600e3 + from) % 24 >= 8 && (t / 3600e3 + from) % 24 < 23 && t % every < (o.look || 600e3));
  while (t < maxMs && !(o.orbit ? R.arrived(S) : o.fire ? fires() >= o.fire : o.goal ? S.sec >= o.goal : S.done)) {   // orbit: the arrival, the end of Act II; fire: that many steps of the Ember Crown's fire, those after the kindling counted on from 10; goal: a section's number; without one, the Heartwood's door
    if (!online()) { const d = Math.min(60e3, every - t % every); R.advance(S, d); t += d; } else { R.advance(S, step); t += step; }
    if (S.sec !== sec) { sec = S.sec; at[R.SECTIONS[sec].id] = +(t / 3600e3).toFixed(2); big.push(t); }
    { const n = [...Object.values(S.mem), ...Object.values(S.bark)].reduce((a, x) => a + x, 0); if (n !== lv) { lv = n; big.push(t); } }   // bought by itself counts as something new too
    if (S.kindled && !at.kindled) { at.kindled = +(t / 3600e3).toFixed(2); big.push(t); }
    if (fires() !== fi) { fi = fires(); at['fire' + fi] = +(t / 3600e3).toFixed(2); big.push(t); }
    if (wounds === null && S.wounds >= R.HULL) { wounds = +(t / 3600e3).toFixed(2); }
    if (retAt === null && R.retOpen && R.retOpen(S)) { retAt = t; at.returns = +(t / 3600e3).toFixed(2); }
    if (R.rings(S) !== lr) { lr = R.rings(S); lastRing = t; }
    if (S.fight) { if (S.fight.g !== won) { won = S.fight.g; at['ground' + won] = +(t / 3600e3).toFixed(2); big.push(t); } if (!at.orbit && R.arrived(S)) at.orbit = +(t / 3600e3).toFixed(2); }
    if (!online()) continue;
    if (R.watchOpen && R.watchOpen(S)) { if (R.autoHuskOpen(S)) { if (!S.autoHusk) { S.autoHusk = true; taps++; } } else R.spendHusks(S); }   // husks are spent by hand, cheapest first, until Tessaly brings the switch
    if (S.sec >= 3 && R.studyOpen && R.studyOpen(S)) { if (o.desk) { if (S.desk !== o.desk) { R.choose(S, o.desk); taps++; } } else if (!S.move) { S.move = true; taps++; } }   // desk: every point to one study
    if (S.sec >= 4 && R.shareOut && (o.post ? S.post !== o.post : !S.share)) { if (o.post) R.sendTo(S, o.post); else R.shareOut(S); taps++; } if (o.like) S.asLast = true;   // post: every seedling to one place, as far as AHEAD lets it; like: shared by the last return
    if (R.autoOpen(S)) { if (!S.auto.rootlet) { R.GROWTHS.forEach(g => S.auto[g.id] = true); taps += 6; } if (!S.autoGraft && !o.byHand && (R.autoGraftOpen || R.autoOpen)(S)) { S.autoGraft = true; taps++; }
      if (R.autoMemOpen && R.autoMemOpen(S) && !S.autoMem && !o.handMem) { S.autoMem = true; R.autoSpend(S); taps++; } if (R.autoBarkOpen && R.autoBarkOpen(S) && !S.autoBark) { S.autoBark = true; R.autoSpend(S); taps++; } }
    else for (let i = 5; i >= 0; i--) while (!(R.growsSelf && R.growsSelf(S, i)) && R.grow(S, i, 1)) taps++;
    if (o.again != null && o.again !== S.sec * 2 + R.retOpen(S)) { o.again = S.sec * 2 + R.retOpen(S); R.clearGrafts(S); }   // again: takes every point back and places it anew when something opens
    if (o.ret && R.autoRetOpen(S) && !S.autoRet) { S.autoRet = true; taps++; }   // ret: returns by themselves, from the Long Current on
    while (R.graftPts(S) >= 1) {
      const c = R.GRAFTS.filter(g => (R.graftOpen ? R.graftOpen(S, g.id) : S.sec >= (g.sec || 1)) && S.life.graft[g.id] < g.max).sort((a, b) => even && !o.favour ? S.life.graft[a.id] - S.life.graft[b.id] : (S.life.graft[a.id] + 1) / (GW[a.id] || 1) - (S.life.graft[b.id] + 1) / (GW[b.id] || 1))[0];
      if (!c || !R.graft(S, c.id)) break; taps++;
    }
    if (S.sec >= 2) for (let ok = 1; ok;) { ok = 0; const b = R.BARK.filter(x => S.bark[x.id] < (R.topLv ? R.topLv(S, x) : x.max) && (!R.barkOpen || R.barkOpen(S, x.id))).sort((a, c) => R.barkCost(S, a.id) - R.barkCost(S, c.id))[0]; if (b && R.mendBuy(S, b.id)) { ok = 1; taps++; big.push(t); } }
    if (o.winter && !(o.orbit && R.arrived(S)) && (R.winterCan || R.winterGain)(S) && (o.winter === true ? R.winterDue(S) : o.winter(S))) { R.doWinter(S); retAt = null; taps++; if (o.core) o.core(S); else R.coreShare(S); big.push(t); (at.winters = at.winters || []).push(+(t / 3600e3).toFixed(2)); lr = 0; lastRing = t; fi = fires(); continue; }   // winter: true winters as soon as the game's hint shows, a function decides for itself. The core memories are shared out evenly, or placed by core. Since 0.29.0 the first return after the Eddy waits as short as the very first one: until then the bot idled for hours
    const len = even && !(S.winters > 0 || S.autoRet ? S.returns : retT.length) ? t - (retAt || 0) : S.life.ms, idle = t - lastRing;
    if (S.autoRet || S.lock === 'grafts') continue;   // under ward-lock echoes can't be spent, so a return would only throw the life away
    if (o.hint ? R.slowRings(S) : R.canReturn(S) && (idle > Math.max(60e3, len * .12) || (style !== 'open' && len > every * .8))) {   // hint: returns only when the game says rings are slow
      R.doReturn(S); taps++; retT.push(t); lr = 0; lastRing = t;
      if (o.button) { if (R.spendEchoes(S).length) { taps++; big.push(t); } }   // the Spend echoes button in place of buying by hand
      else for (let ok = 1; ok;) { ok = 0; const m = R.MEMORY.filter(x => S.mem[x.id] < x.max && R.memOpen(S, x.id) && S.echoes >= R.memCost(S, x.id)).sort((a, b) => /tier|warden/.test(b.id) - /tier|warden/.test(a.id) || R.memCost(S, a.id) - R.memCost(S, b.id))[0]; if (m) { R.remember(S, m.id); ok = 1; taps++; big.push(t); } }
    }
  }
  let gap = 0; big.slice(1).forEach((x, i) => gap = Math.max(gap, x - big[i]));
  return {style, done:S.done, hours:+(t / 3600e3).toFixed(2), at, returns:S.returns, firstReturnMin:retT[0] && +(retT[0] / 60e3).toFixed(1), autoAtMin:retT[4] && +(retT[4] / 60e3).toFixed(1), longestWaitMin:+(gap / 60e3).toFixed(1), taps, hullAt:wounds, wounds:S.wounds, mem:S.mem, bark:S.bark, state:S};
}
module.exports = {R, play};
if (require.main === module) { const r = play(process.argv[2] || 'open'); delete r.state; console.log(JSON.stringify(r)); }
