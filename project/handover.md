# Handover

**Now:** build 0.7.0. Next steps: `roadmap.md`. The project safety rules are in force (`CLAUDE.md`). GitHub Pages is on (https://hufle-beep.github.io/Selene-loop/) and the history protection is active, both checked on 2026-12-22.

**Direction (owner, 2026-12-22):** the game unfolds towards full automation, as in CIFI. The aim is that nothing rewards playing by hand; only returns, and choosing what to study and where seedlings work, still need it.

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

## The pages
- Bottom bar: Growths, Roots, Grafts, Bark, WARDEN, Gardens. Log and More are icons at the top. The code names are `grow`, `roots`, `grafts`, `bark`, `mind`, `gardens`, `log`, `more`; each has a `v...` function and a `v-...` section.
- `tabOpen` says when a page is there: Roots from the first ring, Grafts with the Galleries, Bark with the Shattered Bark, WARDEN once remembered, Gardens with their section. A page that is not open can't be reached (`go`).
- Everything still closed stays out of sight (owner, 2026-12-22): memories whose need is not met, sealed grafts, later sections (the Log lists the open ones), help about closed things. Only the bar at the top names what comes next (`goal`): first ring, first return or 1M sap, the Bark, the Heartwood, 500 echoes for WARDEN, the gardens, the Ember Crown.
- A growth is one whole-card button; its switch sits below, because a button can't hold another. Its description is in the help.
- At 360 px five tabs are 72 px wide each, six with the gardens 60 px. From 900 px on, the growths stay on the left and have no tab; before Roots is open the Log fills the right side.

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

## Bot numbers, build 0.7.0
Every switch on as soon as it appears (`play(style)`). Single runs start at 8:00.

| | Always open | 10-minute looks every 3 h | 3-minute looks every 3 h |
|---|---|---|---|
| First return, and the Taproot Galleries | 2.9 min | 2.9 min | 2.9 min |
| The Shattered Bark | 1.67 h | 1.92 h | 3.60 h |
| The Heartwood's door | 2.38 h | 4.48 h | 7.43 h |
| The Canopy Gardens' door (1e45 sap) | 4.61 h | 7.28 h | 11.1 h |
| The Ember Crown's door (1e75 sap) | 6.97 h | 11.65 h | 18.2 h |

To the Heartwood / gardens / Ember Crown; looks are averages of 7 start times:

| | Always open | 10-minute looks | 3-minute looks |
|---|---|---|---|
| Root memory by itself from the Bark on, by hand before | 2.38 / 4.61 / 6.97 | 5.7 / 9.9 / 16.3 | 9.5 / 15.6 / 26.0 |
| The Spend echoes button before it (`{button:true}`) | 3.17 / 5.02 / 6.88 | 8.2 / 14.8 / 20.2 | 10.0 / 16.0 / 22.6 |
| Root memory by hand all the way (`{handMem:true}`) | 2.37 / 4.31 / 6.65 | 6.0 / 10.1 / 16.0 | 9.4 / 15.2 / 21.1 |
| 0.6.0, every switch on, no seedlings | 2.68 / 4.53 / 13.1 | 6.2 / 14.8 / 32.6 | 6.8 / 19.8 / 45.1 |

- 3-minute looks need about 3 h more to the Heartwood than in 0.6.0, because the early jump is gone.
- Seedlings wait until the player has chosen a post or sharing. Shared from the very start, 10-minute looks would reach the Ember Crown in 14.5 h; those grown before the first look cost the rest.
- The averages with looks jump by hours when a run just misses the evening. With WARDEN's desk open from the start, 3-minute looks averaged 23.0 h instead of 26.0: two of seven runs finished at night instead of the next day.

**Open:** choosing root memory by hand (new growths first, then cheapest) still beats dearest first (up to 1.9 h to the Ember Crown), against the direction above. Another buying order for the switch would need its own options. Scripts: the project's shared folder, `section-automation/` and `gardens-and-pulses/`.

The looks start at 8:00 (looks from 8:00 to 23:00); the averages start at 8, 10, 12, 14, 16, 19 and 22:00. The old aim of "about a day" for looking in is given up: any gate that brings it back would reward returning by hand.

**Staying too long** (hours measured before 0.7.0): a player who never returns needs 79.8 h, because the first life beats at 5 seconds. One who returns once and never again needs 25 to 32 h if that return came within the first 15 minutes, and about 6 h if it came after an hour. Pulse rings each take 25% more pulses, so another ring is always near and nothing tells the player to stop. Since 0.3.5 a line under the return button does (`slowRings`: a return is open and the pulse ring now filling takes over 10 minutes, `SLOW_MS`). It changes no rule. `play(style, {hint:true})` returns only when it shows: 3.12 h always open; in 0.6.0 4.33 h always open, 5.08 h with the button (3.46 h with memory by hand; looks measured in 0.4.1: 8.6 h with 10-minute looks (6.1 h with the usual habit) and 10.0 h with 3-minute looks (6.8 h)). A return after overstaying is never too late: the door follows 0.5 to 2 h later.

**The pulse:** `pulseMs` is 5 s (`PULSE_MS`) divided by `pulseSpeed`, never under 0.1 s (`PULSE_MIN`). `milestones` multiplies the `quick` of every open section and every remembered growth; Quicker heartwood, the Heartbeat graft, Taut sinews (`bark.sinew`) and The slow beat (`study.tempo`) come on top. It hangs on progress alone, so the save has no entry for it and time played plays no part (owner, 2026-12-22). Always open: 3.6 s at the first return, 2.5 s with Boughs, 1.6 s with Burls, 0.94 s at the Bark, 0.34 s at the Heartwood, 0.12 s at the gardens. Upgrades alone, without the milestones, made looks need 10.4 to 11.3 h to the Heartwood. At 0.1 s a week away takes about twice as long to work out as at 0.2 s. Scripts: the project's shared folder, `gardens-and-pulses/`.

Pulse ring k needs `pulseReq(k)` pulses of its own; `PULSE_SUM` holds the totals. `life.pulses` still counts the whole life, so the save format is unchanged. A life saved before 0.3.1 is lifted to the total of its closed rings on load, and rings already due close then.

## The Canopy Gardens
- `S.sec` 4 opens them, 5 means the Ember Crown's door was reached; nothing is behind that yet.
- `pulse` counts `S.tp` up to `tendReq`, then one more seedling lands in `S.free`, and `crewFlow` sends it to `S.post`, or with `S.share` to the post with the fewest. `S.crew` holds how many work at each of `POSTS`; nothing takes one away, a return neither.
- A second tap on the chosen post makes new ones wait. `post` and `share` exclude each other. `postOpen` keeps WARDEN's desk closed until WARDEN is remembered. Bots share out (`{post:'hush'}` sends all to one place). Every seedling at one post takes 1 to 3.5 h longer, always open (measured on an earlier pulse setting).

## WARDEN's studies
- Opened by the root memory `warden`, which shows only once the Heartwood is open (`sec:3` on a memory or graft; `mem` on a graft). `pulse` fills `S.sp` to `STUDY_P`, then `life.pts` grows by `studyGain`; `studyFlow` puts the points into `S.desk`. `S.put` holds the points inside unfinished levels and survives a return; `life.pts` does not.
- `S.move` is the move-on switch, `SET.sort` (this device) the sorting. Both use `studySort`. Resting a study by a second tap also switches move-on off.
- Prices follow worth, measured before 0.4.0 with four free levels each on the way to 1e45 sap: hours saved always open and with looks were 3.35 / 3.37 for sap, 2.25 / 2.20 growths, 2.38 / 1.33 echoes, 1.16 / 0.29 deadwood. A second way of measuring (levels given the moment the Heartwood opens, always open) gave 3.12, 2.09, 1.99 and 1.79, so deadwood may be somewhat cheap. If a study's effect changes, measure again. Scripts: the project's shared folder, `studies/`.
- Measured in 0.4.1, middle of 25 return habits: 5.03 h with the move-on switch, 6.26 h with every point in Sap flow. With the Spend echoes button 6.35 h (always open), 13.9 and 21.8 h with looks. The five habits that wait for a fifth of a life without a new ring don't get there within 60 h unless they follow the hint.
- `S.done` still means the Heartwood's door. Bots: `play(style, {goal:4})` goes on to the gardens, `{goal:5}` to the Ember Crown, `{desk:'flow'}` keeps every point on one study.
- Save format 2 since 0.4.0: `study`, `put`, `desk`, `move`, `sp`, `life.pts`. An older build calls such a save damaged, keeps it in `seleneloop.damaged.N` and starts a new game in the slot; no button brings it back. See the warning in `restore-points.md`.

## Automation
- Growths: the dearest affordable first, again after each (`autoGrow`), among those switched on.
- Each section opens the switches of the one before it (owner, 2026-12-22): the Galleries for growths (`autoOpen`), the Bark for grafts and root memory (`autoGraftOpen`, `autoMemOpen`), the Heartwood for deadwood (`autoBarkOpen`). WARDEN's move-on switch comes with WARDEN, as before.
- The first return opens the Galleries too, besides 1M sap in one life. Without that, 3-minute looks need 10.0 h to the Heartwood's door, because the first life then stays by hand through the first absence.
- `S.autoMem` and `S.autoBark` are in the save since 0.5.0, still format 2: a save without them loads with both off, and an older build ignores them. `autoSpend` runs at a return (before the new life, so Pod reserve counts), when a wound pays and when a section opens.
- Kept from before 0.5.0: a first life whose log has the `auto` moment keeps its growth switches, and automatic grafts already on stay on before the Bark. Once those are switched off, the switch comes back with the Bark.
- All switches start off, and each game keeps its own (owner, 2026-12-22). Games keep the switches they were saved with: on in 0.3.0 and 0.3.1, off in 0.2.0. A first life from 0.3.0 or 0.3.1, whose player never saw a switch, loads with them off.
- The dot on the Growths tab stops once the switches are there, on purpose: it would call for playing by hand.
- Taking grafts back switches automatic grafts off when there is an order to follow, or they would be placed again on the next pulse.
- Still by hand: returns. The owner does not want returns automated yet (2026-12-22).
- **Spend echoes** (`spendEchoes`) on the Roots page: one press buys the dearest affordable memory, looks again, and goes on until nothing is affordable. New growths have no special place; equal prices go in list order.
