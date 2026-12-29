// Name the hours, find the price: moves the sap that opens a section until a test game reaches it at that hour (owner's pick, 2026-12-29). It only tells the price; the rules stay as they are.
// node tools/price.js <section> <hours> [look]   the section by its id or number, for example: node tools/price.js ember 3. look: with visits in place of always open. JS=<folder> measures other rules
const {R} = require('./bot.js'), {watchPlay, how} = require('./balance.js');
const NEAR = 1 / 60, TRIES = 24;   // near enough: one minute
// When section i opens in a test game, in hours, or Infinity past max
function opens(i, way, max){
  let at = Infinity; watchPlay(way === 'look' ? 'check' : 'open', {...how(way), orbit:false, goal:i, maxH:max}, (S, ms) => { if (at === Infinity && S.sec >= i) at = ms / 36e5; }, 1000); return at;
}
// {was, now, exp, got, tries, near}: today's price and hour, the power of ten found, the hour it gives. The section's price is put back afterwards
function price(i, hours, way = 'open'){
  const x = R.SECTIONS[i], was = x.at; if (!(i > 0) || !x) throw Error('no such section'); if (!(hours > 0)) throw Error('the hours must be more than 0');
  const max = hours * 1.5 + 1, at = e => { x.at = Math.pow(10, e); tries++; return opens(i, way, max); }; let tries = 0;
  try {
    const now = opens(i, way, 400); let lo = Math.log10(R.SECTIONS[i - 1].at || 1), hi = Math.min(300, Math.log10(was) * 2), best = null;   // never cheaper than the section before it
    while (hi < 300 && at(hi) < hours) { lo = hi; hi = Math.min(300, hi * 2); }   // past 1e300 a number ends
    while (tries < TRIES) { const e = (lo + hi) / 2, h = at(e); if (!best || Math.abs(h - hours) < Math.abs(best.got - hours)) best = {exp:e, got:h}; if (Math.abs(h - hours) <= NEAR) break; if (h < hours) lo = e; else hi = e; }
    return {was, now, ...best, tries, near:Math.abs(best.got - hours) <= NEAR};
  } finally { x.at = was; }
}
module.exports = {price, opens};
if (require.main === module) {
  const [s, h, way] = process.argv.slice(2), i = R.SECTIONS.findIndex((x, i) => x.id === s || String(i) === s);
  if (i < 1 || !(+h > 0) || (way && way !== 'look')) { console.error(`node tools/price.js <section> <hours> [look]\nsections: ${R.SECTIONS.slice(1).map((x, i) => `${i + 1} ${x.id}`).join(', ')}`); process.exit(2); }
  const t = Date.now(), r = price(i, +h, way), x = R.SECTIONS[i];
  console.log(`${x.name}, ${way === 'look' ? 'with visits' : 'always open'}: today 1e${Math.log10(r.was).toFixed(1)} sap, open after ${r.now.toFixed(2)} h`);
  console.log(r.near ? `for ${+h} h: 1e${r.exp.toFixed(1)} sap, open after ${r.got.toFixed(2)} h` : `no price brings it to ${+h} h; the nearest, 1e${r.exp.toFixed(1)}, opens it after ${r.got.toFixed(2)} h. Something else holds it, the hour lies before the section before it, or it would take more than 1e300`);
  console.log(`${r.tries} test games, ${((Date.now() - t) / 1000).toFixed(1)} s`);
}
