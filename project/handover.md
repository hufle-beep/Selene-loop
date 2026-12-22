# Handover

**Now:** build 0.3.1. Next steps: `roadmap.md`. The project safety rules are in force (`CLAUDE.md`). GitHub Pages is on (https://hufle-beep.github.io/Selene-loop/) and the history protection is active, both checked on 2026-12-22.

**Direction (owner, 2026-12-22):** the game unfolds towards full automation, as in CIFI. The aim is that nothing rewards playing by hand; returns, root memory and deadwood still need it.

## Where things are
| Path | What |
|---|---|
| `index.html` | the page itself, no build step |
| `js/rules.js` | rules and balance tables, saves; no screen access, no randomness |
| `js/story.js` | the story moments |
| `js/app.js` | screen, input, saving, the app's update check |
| `css/`, `icons/` | look, fonts (with their licences), icon |
| `sw.js`, `manifest.webmanifest` | offline play and installing from the browser |
| `android/` | the app: a WebView around the same files |
| `.github/workflows/` | builds the app, tags restore points |
| `tools/`, `tests/` | bots, the full check, the single-file copy; every test (`tests/README.md`) |
| `project/` | this file, roadmap, changelog, restore points, options |

## How it works
- The scripts are plain ones, loaded in order: rules, story, app.
- Everything happens on a pulse, in whole milliseconds, so time away gives exactly what time played gives.
- Saves: `seleneloop.slot.1` to `.3`, a backup `seleneloop.bak.N` from the last good load, damaged ones kept in `seleneloop.damaged.N`. Options: `seleneloop.set`. `fromSave` cleans everything it reads.
- The web address shares its origin with the owner's other games on hufle-beep.github.io, so every key and cache name starts with `seleneloop` or `selene-loop`.

## Every push that changes the game
1. Raise `BUILD` in `js/rules.js` and `VERSION` in `sw.js` together.
2. `bash tools/check.sh` (about 15 s; `quick` leaves out the browser and is only for use while building).
3. Update this file, `roadmap.md`, `changelog.md` and `restore-points.md` in the same commit. New ids go into `tests/fixtures/ids.txt`.
4. If `js/rules.js` changed: `node tools/mutate.js --changed <last push>`. If rules, balance or saves changed: a cold review from `review-checklist.md`.
5. Push to `main`. GitHub builds the app in a few minutes and moves the fixed download link to it.

## The app
- Id `io.github.hufle.seleneloop`; neither the id nor the key may change once it is installed anywhere.
- The key `android/seleneloop.keystore` is in this public repository, as in Bone and Ash. The secrets `SL_KEYSTORE_B64`, `SL_STORE_PASS`, `SL_KEY_ALIAS` and `SL_KEY_PASS` replace it if they are set.
- The web address comes from GitHub Pages: `main`, `/ (root)`.

## Bot numbers, build 0.3.1
| | Always open | 10-minute looks every 3 h | 3-minute looks every 3 h |
|---|---|---|---|
| First return | 4.8 min | 4.8 min | |
| Taproot Galleries | 0.36 h | 0.27 h | 0.37 h |
| The Shattered Bark | 1.09 h | 0.92 h | 3.27 h |
| The Heartwood's door | 2.20 h, 18 returns | 4.53 h, 4 returns | 7.20 h, 2 returns |
| The door, average of 7 start times | | 5.8 h | 9.1 h |
| The same in 0.3.0 | 2.24 h | 5.9 h | 9.1 h |
| The same in 0.2.0 | 2.42 h | 9.9 h | 24.2 h |

Pulse ring k needs `pulseReq(k)` pulses of its own; `PULSE_SUM` holds the totals. `life.pulses` still counts the whole life, so the save format is unchanged. A life saved before 0.3.1 is lifted to the total of its closed rings on load, and rings already due close then.

The looks start at 8:00 (looks from 8:00 to 23:00); the averages start at 8, 10, 12, 14, 16, 19 and 22:00. The 7.4 h given for 0.2.0 was the best case, 10-minute looks from 8:00. The old aim of "about a day" for looking in is given up: any gate that brings it back would reward returning by hand.

## Automation
- Growths and grafts work by themselves after the first return, with switches that start on. A save that never saw the switches also gets them on (`fromSave`, by the story moment `auto`).
- Saves from 0.2.0 with 5 or more returns keep their switches as they were: "never touched" and "chosen off" look the same there.
- Taking grafts back switches automatic grafts off when there is an order to follow, or they would be placed again on the next pulse.
- Still by hand: returns, root memory and deadwood.
