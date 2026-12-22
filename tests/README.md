# Tests

`bash tools/check.sh` runs everything at the same time. One alone: `node --test tests/rules.test.js`, `node tests/browser.js [folder for screenshots]`.

| File | What it checks |
|---|---|
| `rules.test.js` | the rules, time away against time played, a week away, that every story moment is reached, the lore wording |
| `saves.test.js` | round trips, old-save fixtures, tampered and foreign files |
| `pacing.test.js` | two bots (`tools/bot.js`) with pinned times; these change only with a balance change the owner picked |
| `project.test.js` | the offline list, one version everywhere, ids and storage keys, the app's id and key, no secrets, doc sizes |
| `browser.js` | real taps in Chrome over http: every page at 360, 390 and 1280 px, options, slots, damaged saves, a second tab, the Roots page, the app's side with a stand-in bridge, offline play |

`fixtures/` holds one save for each stage and each save version, and `ids.txt`, the ids that may never go.
Not covered: a real phone, and the app's own Java code, which only GitHub's build compiles.
