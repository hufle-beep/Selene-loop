# Tests

`bash tools/check.sh` runs everything: the four quick files side by side, then the browser groups, four at once, each in a process of its own (0.84.0). A new group goes into `GROUPS` at the top of `browser.js`; a test fails when one is missing there. One alone: `node --test tests/rules.test.js`, `node tests/browser.js [folder for screenshots]`, one group of it `ONLY=safety node tests/browser.js`. A browser group that ends without a failed check and without its last line has halted: it is run once more, alone, named by `HALT` and `AGAIN`; a second halt, or a failed check, is red (0.91.0).

| File | What it checks |
|---|---|
| `rules.test.js` | the rules, the eleven groups of turnings and how often a pulse counts, time away against time played, two days away in one go, that every story moment is reached, the lore wording and the one voice of 0.14.0, the voyage's year, clean final numbers, stored time and its speeds, Roots that follow the last life, the kindling and the fire after it, the Eddy, the places of its core memories and its gifts, Tessaly's wait for three times through it, Whorls, what strengthens everything, how far Selene has grown, the watch, its husks and the arrival in orbit, the growing ring rise and the levels added in 0.26.0, the first hour and the feats, the things left alone: when the four goals are open, done and lost, what each lock rests, what a won one gives, practised hands, and the core's tally, the challenges: a fresh game beside the resting one, pages at half, what orbit brings home, giving up, rewards in thirds, the later rounds and what opens them, 5% for every round won, the seven gifts with which she outgrows the Eddy and the times that count for them, the Eddy and husks by themselves inside turnings, the switches that come along and the next turning by itself |
| `saves.test.js` | round trips, old-save fixtures, tampered and foreign files, broken numbers, later versions, won goals and the tally in damaged saves, two games in one save, version 5 for later rounds only, version 7 for the raised unit and every older one read into it, versions 8 and 9 for the ground, more than 48 hours stored in an older game, when the safety copies move on, named repairs, the time left on every building and every foothold (0.91.0) |
| `pacing.test.js` | a bot that returns only when the game advises it, and bot runs to the Ember Crown's door and on to its tenth step, the kindling and on to orbit through the Eddy (`tools/bot.js`: always open, looks of 10 and of 3 minutes, Roots by hand; five challenges in a row) with pinned times, and never more than 2 h without anything new; these change only with a balance change the owner picked |
| `project.test.js` | the offline list, one version everywhere, ids and storage keys, the app's id and key, no secrets or e-mail addresses, outside addresses and app permissions, the history rule, doc sizes, one app file for the game and for the page that stands in for it, Selene's grown shape, how a halted browser group is told from a failed one, the parts of `pastsaves.js` and `mutateapp.js` that need no browser (0.91.0), the tables of `balance.js` and the prices of `price.js` (0.94.0) |
| `browser.js` | real taps in Chrome over http: New bark and Nurse logs where they have a last level, lines of What is new that wait for their step (0.99.0); the log’s pages Known and Met, before and after each story they wait for, and the story of a stray turning (0.97.0); what WARDEN leans on in a stray turning and the colour of a struck part (0.96.0); the Eddy by order and the switch for planting (0.95.0); two tabs opened in the same moment (0.94.0), a tab that wakes after a standstill while another plays, a story that goes with its turning (0.91.0); the lists behind the pulse and the materials, why a switch rests, the time of a stray turning against the rules (0.93.0); the lists behind echoes, deadwood, study points, K-7s and Everything stronger (0.89.0); story moments noted in time away (0.88.0); Back as the app asks for it, saves from the phone's files, the columns of a wide screen (0.87.0); saves from files and to one, the upload to GitHub up to the link, every display size on every page (0.80.0); stored time that stops, its slider and pause on every page, time away paused, the volume sliders; the menu More, its pages, the marks and the search of the FAQ; the sources of sap against the game itself; the way ahead (its time against the game itself, what waits, an error in it), the turning ship and the drifting rooms (healing, resting, coming back, no WebGL), her place in the header (large, small while a page scrolls, beside the numbers where it is wide or low; pages stand still unless a check asks for motion), every page at 360, 390 and 1280 px, options, slots, damaged saves, saves safe from loss (`tabs`: two tabs on one slot, with and without locks; `safety`: what replaces a game, a later version, the copies, broken numbers, a full device, the bar for faults), a second tab, Roots, the Bark's mending and pruning line, every bowl of every menu (dark under its button, none overlap, names fit, the panel comes into view), the light that follows the level, returns from the tenth K-7 on, the Ember Crown, WARDEN's codes and the kindling, the app's side with a stand-in bridge, offline play, the feats under Growths, stored time (the question on return, the store, the speeds, the buying switch, a hidden page), the choice how Roots place themselves, the Eddy with its places, her growing form and flight, the Watch and the end of Act II, the things left alone (`leaving`), the challenges (`turning`), the study after orbit (`lens`), the sounds: which one plays when, never two at once, silent when off (`sounds`) |

On GitHub `.github/workflows/tests.yml` runs all but `browser.js` for every pull request (0.76.0), side by side since 0.84.0, and `node tools/oldsaves.js <commit>` in four parts when the rules changed: every fixture played on under both sets of rules, and what comes out different, with the memories bought differently.

`fixtures/` holds one save for each stage and each save version, and `ids.txt`, the ids that may never go.
`node tools/mutate.js` plants faults in the rules and lists those no test caught. Known harmless ones:
- in `siteRun`, `&&` against `||` and `>` against `>=` before `land`: `land` asks `canLand` again, and before the first landing there is no place to land at;
- in `siteRun`, `W.wild > 0` against `>=` before the first fight is won: the fight has then begun with that very step, so `hit` is past 0; and `||` in place of its `&&`: the look is then taken at every step in place of the last one of a pulse, a second or two apart (0.97.0);
- in `logYears`, `>` against `>=` at the year already reached: it then takes the same year again;
- in `barkNext`, `<` against `<=` at the last level: `barkDone` asks the same again, the first question only saves time;
- the `PULSE_SUM` table one entry longer: no life gets near its end;
- in `studyFlow`, `>` against `>=` at 0 points, for a study and for the kindling codes: they then get 0 more;
- in `spendEchoes`, `<` against `<=` at a memory's last level: `remember` refuses a full one;
- in `freeCoal`, `>` against `>=` at no Ember root point more than the plan has: the plan then gets 0 more;
- in `autoGrow`, one round more than 600, and which of two growths at exactly the same price goes first;
- points inside a study at exactly its price in a save: the game never writes that;
- `>` against `>=` at `SLOW_MS`: no level of pulse memory and Heartbeat graft makes a ring take exactly 10 minutes;
- the growth loop in `pulse` starting one step too high: that step does not exist, so nothing happens;
- the same loop going one step too low: it writes to a place before the first growth, which nothing reads and no save holds;
- in `shareRoots`, `>` against `>=` and `<` against `<=` while it looks for the highest and lowest level: an equal level changes neither;
- in `pulse`, `&&` against `||` before `shareRoots` where no root is open: before the Galleries there is none;
- in `barkNext`, which of two at exactly the same price goes first, and `<=` 2 for the section: the switch only works from section 3 on, where both are the same;
- where a section is set to 1 when it is under 1 on loading, `<=`: it is then set to the 1 it already is;
- in `pulse`, `>=` against `>` before `autoSpend`: it then looks every pulse and finds nothing to buy;
- in `logYears`, `>` against `>=` where an entry's year is compared with the one before: an equal year is set to what it already is;
- in `lvl`, `t < 3` against `t <= 3`: 3 never comes that far, the condition before it leaves it out;
- in `lvlOf` and `stretch`, `>=` against `>` and `&&` against `||` at the last level, also the last one a won goal adds, and `>` against `>=` at the old last level (`mid`), and the same at the last levels the pairs add (`top`): the other line works out the same clean number;
- in `added`, `>` against `>=` at `ACT1` for a game kindled in 0.22.0: a kindled game is always at the Ember Crown or further, so the upgrades of section 5 are open either way;
- `>` against `>=` where a number is cut to 1e300, where a tenth is shown (0.004), or `<` against `<=` at exactly 10 in `fx`: the result is the same;
- in `meetFeats`, `>=` against `>` once every feat is met: it then looks for more and finds none;
- in `pulse`, `GROWTHS.length + 1` as the start of the loop over the growths: there is nothing past the last one, so nothing is made.
- in `memNext`, which of two at exactly the same price goes first: it is only asked whether there is one;
- in `barkNext`, `<` against `<=` at the last level a won goal adds: there is no price past it;
- in `markTrip`, `<` against `<=` for the quickest time: an equal time is the same time, and `>` against `>=` for the best sap: equal sap is the same sap;
- in `pulse`, `>` against `>=` at 0 waiting K-7s before `crewFlow`: it then finds nobody to send;
- in `heldBack`, the unit of sap: a game in the larger unit has been to Tessaly, and the question ends there;
- in `sapReq`, 180 or 181 as the ring from which the power goes in halves, and in `fmtSap` and `logSap`, `<=` against `<` or `>` against `>=` at exactly one unit: both ways work out the same number;
- on loading, 0 as the start of a time through the Eddy, read as known or unknown: no time through starts at 0;
- in `studyV`, `>` against `>=` at the last level without a reward: both ways work out the same value;
- in `pulse`, growths opened by rings asked in every challenge, not only under limited Roots: elsewhere it counts the points placed, as placing them has done already.
- in `thirds`, `>` against `>=` at no reward won whole: an empty list holds no page, the question only saves time;
- in `setFree`, `>` against `>=` at no new step: 0 core memories are added;
- in `pulse`, `>` against `>=` before `hiveGone`: it asks for the Contested Boughs itself, and below them nothing can be past them; and before `setFree`: without a new step there is nothing left to set or place;
- in `advance`, `>` against `>=` before `setFree`, at no core memory waiting or no new step: the question only saves time;
- in `siteAutoOpen`, `> 0` against `>= 0` for the landings: before the first one there is no year and no best site, so it stays shut (0.95.0);
- in `eddyGoes`, `S.eddyBy > 0` against `>= 0`: `orderOn` asks the same once more (0.95.0);
- in `placeAll`, `> 0` against `>= 0` for the footholds: with none there is nothing to share out (0.95.0);
- in `eddyGoes`, `> 0` against `>= 0` for the core memories set: whenever the hint shows there is a kindled step beyond the furthest, so at least one is set; before Tessaly every step counts, so that holds on the way there too (0.57.0). The comparison is a second guard against an endless loop.
- in `groupsWon`, `<` against `<=` at the end of a group: no turning stands there, so the count stops at the same place.
- in `huskBest`, `<` against `<=` for a full upgrade: it can't be bought, so it is passed over all the same, and the 300 states tried name the same one; `n < TRY_MAX` or one second more; `+ 1` against `+ 2`: all three count one more alike; `>` against `>=`: which of two that carry equally far is named.
- in `freeCoal`, `more > 0` against `>= 0`: with 0 the plan is copied and nothing added;
- in `shareRoots`, `low < Infinity` against `<=` for the root without a last level (the line below asks again), `rootKey(y, l) > top` against `>=` and `rootKey(y, l) < low` against `<=`: the highest and the lowest stay the same.

`node tools/pastsaves.js <commit> [minutes]`, when the save format changed: every build in the history plays its own test saves on by its own rules, and today's rules load what it wrote; what does not load, breaks or comes out different from `<commit>` is listed. Needs the full history (`git fetch --unshallow`).

`node tools/mutateapp.js [count]` or `--changed <commit>` plants faults in the part of `js/app.js` that keeps saves and runs the browser groups about saves on each (0.91.0; by hand before: 36 of 201 possible at 0.81.0, 24 of 202 at 0.90.0). Known harmless ones:
- in `open`, `&&` against `||` and `===` against `!==` where `known` takes the text the slot was read from: otherwise it reads the slot again a moment later, and the text is the same (0.92.0);
- in `open`, `&&` against `||` for `known`: only a slot read as `ok` hands its text on there, so both give the same;
- in `swap`, `&&` against `||` before the marks of unread stories go: only whether a story still counts as unread;
- in `stop` and `broke`, `||` against `&&`: the words of an error, no save;
- in `stood`, `>=` against `>`: a standstill of exactly 3 seconds;
- in `wait`, `listCopies` and the comparison of two games, `&&` against `||` and `===` against `!==`: wording alone;
- in `swap`, the same `&&` also decides which things still count as new (`K.seen`): marks alone, no save;
- in the table that compares two games, `===` against `!==` before "now", and in the list of broken numbers `-` against `+`: wording alone.
- in `written`, `||` against `&&` around `APP` and `!LOCKS`: without locks and in the app there is no claim, so `!c` says the same (0.94.0);
- in `wait`, `!halted` without its `!`: a tap on a slot saves the game that plays first, so its own save can always be opened (0.99.0);
- in `written`, `>=` against `>` and `<` against `<=` at `JUST`: exactly 5 seconds.

The app's own code has its tests in `android/app/src/test/` (0.87.0): 21, on a simulated Android, run by GitHub for every pull request (job `app`). Not covered: a real phone, and how a file app hands a save over.
