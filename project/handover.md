# Handover

**Now:** build 0.4.1. Next steps: `roadmap.md`. The project safety rules are in force (`CLAUDE.md`). GitHub Pages is on (https://hufle-beep.github.io/Selene-loop/) and the history protection is active, both checked on 2026-12-22.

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
5. Push the branch, open a pull request and merge it with a merge commit; Claude merges a picked push itself. GitHub then builds the app in a few minutes and moves the fixed download link to it.

## The app
- Id `io.github.hufle.seleneloop`; neither the id nor the key may change once it is installed anywhere.
- The key `android/seleneloop.keystore` is in this public repository, as in Bone and Ash. The secrets `SL_KEYSTORE_B64`, `SL_STORE_PASS`, `SL_KEY_ALIAS` and `SL_KEY_PASS` replace it if they are set.
- The web address comes from GitHub Pages: `main`, `/ (root)`.

## Bot numbers, build 0.4.1
| | Always open | 10-minute looks every 3 h | 3-minute looks every 3 h |
|---|---|---|---|
| First return | 2.9 min | 2.9 min | 2.9 min |
| Taproot Galleries | 0.54 h | 0.25 h | 0.25 h |
| The Shattered Bark | 1.14 h | 1.75 h | 2.22 h |
| The Heartwood's door | 2.33 h, 20 returns | 4.93 h, 3 returns | 5.62 h, 2 returns |
| The Canopy Gardens' door (1e45 sap) | 4.17 h | 10.90 h | 13.53 h |
| The gardens, average of 7 start times | | 15.6 h | 17.3 h |
| 1e45 sap without studies, average looks | 8.81 h | 16.4 h | 17.7 h |
| The Heartwood's door, average of 7 start times | | 6.1 h | 6.8 h |
| The same in 0.4.0, a first pulse of 2 s | 2.19 h | 5.8 h | 7.9 h |
| The same in 0.3.1 | 2.20 h | 5.8 h | 9.1 h |
| The same in 0.2.0 | 2.42 h | 9.9 h | 24.2 h |

The bots turn every switch on as soon as it appears, and buy root memory by hand: new growths first, then cheapest. A bot that uses the Spend echoes button instead (`play(style, {button:true})`) takes 2.80 h always open, and 6.5 h and 6.8 h with 10- and 3-minute looks, both averaged over the 7 start times (by hand 2.33, 6.1 and 6.8 h). Over 25 always-open bots with other return habits the medians are 2.79 h by hand and 3.24 h with the button, and single results spread far wider than that, so the gap may be luck.

**Staying too long:** a player who never returns needs 79.8 h, because the first life beats at 5 seconds. One who returns once and never again needs 25 to 32 h if that return came within the first 15 minutes, and about 6 h if it came after an hour. Pulse rings each take 25% more pulses, so another ring is always near and nothing tells the player to stop. Since 0.3.5 a line under the return button does (`slowRings`: a return is open and the pulse ring now filling takes over 10 minutes, `SLOW_MS`). It changes no rule. `play(style, {hint:true})` returns only when it shows: 3.46 h always open, 5.08 h with the button, 8.6 h with 10-minute looks (6.1 h with the usual habit) and 10.0 h with 3-minute looks (6.8 h). A return after overstaying is never too late: the door follows 0.5 to 2 h later.

**The pulse:** 5 s in the first life (`PULSE_MS`); the first return wakes the Heartwood, and every later life beats `WAKE` = 2.2 times as fast. It hangs on `returns`, so the save has no entry for it. The big jump sits there and on no memory because the Spend echoes button buys dearest first: with the jump on Quicker heartwood (4 echoes) button players with looks needed 8.9 and 9.5 h to the door. Scripts: the project's shared folder, `slow-pulse/`.

Pulse ring k needs `pulseReq(k)` pulses of its own; `PULSE_SUM` holds the totals. `life.pulses` still counts the whole life, so the save format is unchanged. A life saved before 0.3.1 is lifted to the total of its closed rings on load, and rings already due close then.

The looks start at 8:00 (looks from 8:00 to 23:00); the averages start at 8, 10, 12, 14, 16, 19 and 22:00. The 7.4 h given for 0.2.0 was the best case, 10-minute looks from 8:00. The old aim of "about a day" for looking in is given up: any gate that brings it back would reward returning by hand.

## WARDEN's studies
- Opened by the root memory `warden`, which shows only once the Heartwood is open (`sec:3` on a memory or graft; `mem` on a graft). `pulse` fills `S.sp` to `STUDY_P`, then `life.pts` grows by `studyGain`; `studyFlow` puts the points into `S.desk`. `S.put` holds the points inside unfinished levels and survives a return; `life.pts` does not.
- `S.move` is the move-on switch, `SET.sort` (this device) the sorting. Both use `studySort`. Resting a study by a second tap also switches move-on off.
- Prices follow worth, measured before 0.4.0 with four free levels each on the way to 1e45 sap: hours saved always open and with looks were 3.35 / 3.37 for sap, 2.25 / 2.20 growths, 2.38 / 1.33 echoes, 1.16 / 0.29 deadwood. A second way of measuring (levels given the moment the Heartwood opens, always open) gave 3.12, 2.09, 1.99 and 1.79, so deadwood may be somewhat cheap. If a study's effect changes, measure again. Scripts: the project's shared folder, `studies/`.
- Middle of 25 return habits: 5.03 h with the move-on switch, 6.26 h with every point in Sap flow. With the Spend echoes button 6.35 h (always open), 13.9 and 21.8 h with looks. The five habits that wait for a fifth of a life without a new ring don't get there within 60 h unless they follow the hint.
- `S.sec` 4 means the gardens' door was reached; nothing is behind it yet. `S.done` still means the Heartwood's door. Bots: `play(style, {goal:4})` goes on to the gardens, `{desk:'flow'}` keeps every point on one study.
- Save format 2 since 0.4.0: `study`, `put`, `desk`, `move`, `sp`, `life.pts`. An older build calls such a save damaged, keeps it in `seleneloop.damaged.N` and starts a new game in the slot; no button brings it back. See the warning in `restore-points.md`.

## Automation
- Growths: the dearest affordable first, again after each (`autoGrow`), among those switched on.
- The switches appear once the first Runner is grown (`autoOpen`), and stay for every later life. It is worked out from returns and this life's Runners, so the save has no entry for it. A first return without a Runner opens them too.
- All switches start off, and each game keeps its own (owner, 2026-12-22). Games keep the switches they were saved with: on in 0.3.0 and 0.3.1, off in 0.2.0. A first life from 0.3.0 or 0.3.1, whose player never saw a switch, loads with them off.
- The dot on the Growths tab stops once the switches are there, on purpose: it would call for playing by hand.
- Taking grafts back switches automatic grafts off when there is an order to follow, or they would be placed again on the next pulse.
- Still by hand: returns, root memory and deadwood. The owner does not want returns automated yet (2026-12-22).
- **Spend echoes** (`spendEchoes`) on the Roots page: one press buys the dearest affordable memory, looks again, and goes on until nothing is affordable. New growths have no special place; equal prices go in list order.
