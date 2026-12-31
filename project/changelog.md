# Changelog

Newest first. Past 20,000 bytes the oldest entries move word for word to `changelog-2.md`.

## 0.115.0 (2026-12-31): automations earned once in the stray turnings
Asked for: what is left to improve. Pick: "A. Earn them once" of https://claude.ai/artifact/KrMtDE6ctqQPuVk76gdRE2.
- **The first five turnings** (half of a part left) begin without automations, as since 0.108.0. Once all five are won, each of the other 18 begins with every automation that has work there, at its first level and switched on. Further levels are bought inside, by hand or by the automation of the automations. One of the five taken again begins without.
- **All 23, visits of 10 minutes every 3 h by day:** 277 to 173 h from 8:00, 436 to 218 h from 14:00. Always open 140 to 137 h. The longest left are the first five: 12.5 to 12.9 h each from 8:00, 21.4 to 21.9 from 14:00.
- **Why it helps:** a turning without automations stood still until the next visit. `roots2` from 8:00: 24.4 to 7.1 h.
- **They work before the first return,** so the Automation page shows all of them there from the start.
- **Pinned times:** WARDEN and the Bark without the roots laid anew 6.01 to 5.69 h; the other late turnings moved by 0.12 h at most. Nothing outside the turnings moved.
- **Cold review:** no fault in rules or saves. Repaired: the page's line for a turning begun in 0.114.0, a help answer on the automation of the automations, one missing before the first return, the README. Known: returns by themselves come one pulse before the Echo root has points, at most 0.06 h.
- **Planted faults:** 2 of 2 caught.
- **Saves:** same version, no new entry. 512 saves of the last ten builds (owner: yes): all load, none comes out different.

## 0.114.0 (2026-12-31): a tune for each part of the way
Asked for: music for each act; six tunes picked by ear, take 1 of each. Pick: "1. Place first, then in turn" of https://claude.ai/artifact/F61qf2nLyUnPHvibEyLSo3.
- **Seven tunes:** Act I keeps its own. The Long Current, the Long Dark (also Turnover) and the Watch in Act II, First morning, Building the hive and Wild ground on Tessaly by year. In orbit before the landing the Long Current, on a whole site First morning.
- **A new place begins with its own tune,** after one minute there: the old one fades out over 4 seconds. After that the tunes of the act take turns. Two rounds, then five quiet minutes, as before.
- **The device remembers whose turn it is,** beside the settings and outside the saves (`seleneloop.tune`).
- **Worked out along a bot's game** (always open, 26 h): a new place is heard after 1 to 2 min; the three tunes of Act III have 198, 202 and 203 min; six tunes cut short. Always the tune of the place would play First morning 72 times in a row.
- **Size:** six files, 9.7 MB, so the app grows from 5.2 to about 15 MB. In the browser a tune is fetched when its turn comes. One tune at a time is held, 47 MB as before. All within 1 dB of the old one.
- **Not heard yet:** the change from one tune to the next, on a phone.
- **Tests:** in `music`, each place with its tune, the soft change, places passed quickly, the turns, the memory of the device. In `js/rules.js` only the build number changed: no planted faults, no cold review. **Saves:** no change; the last ten builds are checked on GitHub (owner: yes).

## Doubles out of the tests, still 0.113.0 (2026-12-31)
Asked for: "thin and revise the testing suite", then "Find a balance, please. I do not want mistakes to slip in, just a reasonable amount of tests. The ones what will still run should stay thorough. Just eliminate redundancy." The game is the same.
- **The full check runs once for each push, on GitHub** (owner's pick "Once, on GitHub"). Here only the quick tests and the browser groups a change touches; until now all of it ran in both places, over 10 minutes here. GitHub tries a failed group a second time, so read every `AGAIN`.
- **How it was found:** faults planted on purpose; a test goes only when another one shows the same.
- **The page tour at 390 px** went. 370 faults in the look, 21 noticed, none at 390 alone; 360 px with large letters and the wide screen stay (about 79 s of work).
- **Two bot runs** went, returns by themselves with looks of 10 and 3 minutes: they ended in the very same game as those with the Eddy by itself, to the last digit (about 16 s).
- **`tabs`** keeps what needs two real tabs, 47 checks of 70. The rest, with made-up answers of the browser, is in the quick save cases. Two faults only `tabs` would have noticed (a browser that refuses locks; an error while another tab's save is taken over) got a quick case first. Its shaky check is repaired: a story could open just before a tap and swallow it.
- **Stay:** `twice` noticed one of five faults in the code for time away that seven related groups let pass. Of 40 changed numbers in the rules the rules and save tests noticed 35, and no bot run any of the other five; the bot runs show what a change does to the tempo.

## 0.113.0 (2026-12-31): the last push before the colonists
Asked for: everything else that can be done before the colonists and Act IV. Pick: "A+B+D+E1+G".
- **The first life:** when another root opens, the points placed so far are laid anew evenly by themselves, the Sapwood and Deep roots last. Only in the pulse in which it opens, so what is moved by hand after that stays, and the points not placed yet go on waiting. Once returns or the Eddy have come, the automation does it as before.
- **Measured, always open:** the Heartwood 0.83 to 0.75 h, the gardens 1.87 to 1.48, returns 2.47 to 1.88, the Ember Crown 2.87 to 2.28, orbit 5.43 to 4.84. Laying them by hand at each opening is no quicker any more (2.31 h before). **Looks of 10 minutes:** the Crown 9.25 to 9.16 h, orbit as before, or 3 h sooner when they start at 22:00. **Looks of 3 minutes:** the Heartwood later, 4.93 to 5.47 h, the Crown 12.23 to 12.15. The pinned times moved with the pick.
- **The safety copy of a newer game** stays when an older build plays on: the newest one goes to the last of the three timed places and is held there. Before, it was gone after 120 to 130 minutes. It works from this build on, so for going back to 0.113.0 or later.
- **Waiting for a tap** names husks to spend while automatic buying is off and their switch is on.
- **Two sound switches,** for story pop-ups and for feats, below the volume, there with the sounds on alone. The line about the sounds leaves out what is off.
- **`farStop`:** no cause left to repair. 12 runs green, and none of 2,400 moments replayed would fail. Of its red runs on GitHub, those with a log are from the days 0.100.0 and 0.107.0 were being built.
- **Planted faults:** rules 4 of 4 caught; the part that keeps saves 244 places, 233 noticed, 11 harmless.
- **Planted faults on the screen:** 40 spread over the rest of `js/app.js`. 26 were caught, one more by a group left out of the search, three are harmless (`tests/README.md`), and ten slipped through and have a test each now: the report after time away, a stopped game, the levels of a study, the bars of the grounds, what the forest has learned, the way to land, the dot on Growths, the list of switches, the keys.
- **Shaky check:** `ground` failed on a busy machine, where no time passes at first; it waits now.
- **Cold review:** three medium findings and one low one, all about the first form of the safety copy: it moved among the replaced games and could fill their places, push one out or stop the timed copies. Built anew, simpler. Also repaired: a count at every pulse that only the first life needs, two old texts.
- **Saves:** same version, no new entry.

## 0.112.0 (2026-12-31): Tessaly asks before she lands
Asked for: Tessaly, the forest included, starts only once the landing is confirmed in a pop-up, and whatever fits beside it. Pick: "A+B+C+G: always ask".
- **After the Eddy** a pop-up asks "Land on Tessaly?". Until then she landed by herself, 4 to 5 minutes after the trip: with the game closed for 12 hours, all 12 fights of the first year were over before anything was planted. Now nothing there runs until the landing is confirmed, also in time away and also once the site has been whole.
- **What it costs** (one run each, looks of 10 minutes every 3 hours): in the game when the pop-up comes, nothing. Closed right after the Eddy, the site is whole at 34.7 h in place of 29.4 (back after 3 h), 41.5 in place of 38.5 (after a night).
- **The first landing** has a pop-up too, which leads to the three places.
- **A landing that waits** stands in the bar at the top, in the list of what waits for a tap and as a dot, and Tessaly's page has a Land button. After the Eddy none of them said so.
- **The way ahead** has new checks for when it looks again and for what its lists name. 19 of 26 planted faults (of 103 places there) were noticed at first, 25 with the new checks, 1 is harmless; before, 2 of 11.
- **Shaky check:** `act2` was red on GitHub: a story told right after the tap on Newest stood below it. Time rests there now.
- **Saves:** same version, no new entry. 502 saves of the last ten builds load, and none plays on differently in an hour.
- **Cold review:** two medium findings, repaired: after a return the pop-up came again and the way down closed for seconds; a night with the question open would have been played on the new site once she landed. Four low ones, repaired: Land from the chart left the chart open, the places stood below the screen, texts that promise the site before she has landed, a dead line.
- **Planted faults:** rules 6 of 6 places, 5 caught, 1 with a new test.
- **Full check:** 532 quick tests and 4,523 browser checks in 73 of 73 groups, 815 s, 0 failed.

## 0.111.0 (2026-12-31): small repairs, and Make held down on the Bark
Asked for: options for the small repairs. Pick: "1. All real repairs" of https://claude.ai/artifact/Um7sp7dpTL76fxVK8jgGqp. Added by the owner the same day: past saves from the last ten builds alone, and buying many at once on the Bark, held down or with a Max ("either is fine"): held down.
- **The goal bar on Tessaly** says "Needs a hand in about 10 min" while something grows and nothing waits: the moment the next building can be planted. Before, it read "More than 6 hours away" in three of three saves, and after 6 hours hands off they stood in the same year.
- **Free speeds** go along into a stray turning, on to the next and home; before, 20× fell to 1× in 4 of 4 saves each way. Where automatic buying is off at home the speed still rests. The words no longer speak of stored time.
- **A safety copy of a later version** has its date now: with one an hour old and an ordinary one of three hours, the older was loaded. The game waits, the older one can be chosen, and the newer is kept first.
- **The Bark:** Make held down goes on, as Place does for Roots and K-7s.
- **Past saves:** `tools/pastsaves.js` plays the last ten builds (`LAST`) and is part of `check.sh` and of GitHub's checks whenever the rules changed: 498 saves in 82 s, before 4,206 of 120 builds. GitHub's four parts with `oldsaves.js` are gone; that tool stays for balance changes. The 51 test saves still load in the quick tests.
- **Shaky checks:** in `watching` a last moment of time ran after the clock had been stopped, and husks were spent in it (16 to 6, brought about on purpose). In `pause` her first picture came 0.8 to 1.2 s after the tap (5 of 6 loads), and a little real time made 29 minutes of 30. `farStop` was green each time; its cause is open.
- **No repair needed:** the speeds cover no rings any more, 900 to 1,280 px; a check holds that. **Left as it is:** time away, 14 to 18% slower than 0.102.0 in three late saves and 3 to 32% quicker in three others; five shortcuts saved 6% at most.
- **Saves:** same version, no new entry.
- **Cold review:** one medium finding, repaired: a free speed came home to a game with automatic buying off, so nothing was bought there. Four low ones, repaired: the pop-up spoke of a wait while something could be planted, the newer copy could be lost by choosing the older, two notes, one text. A second look found that opening the list of copies could push out a kept game, and that the way from one turning into the next went by the wrong switch: both repaired.
- **Planted faults:** rules 6 of 6 places, 5 caught, 1 with a new test; the part that keeps saves 13 of 13, 12 caught, 1 harmless (`tests/README.md`).
- **Full check:** 532 quick tests and 4,475 browser checks in 73 of 73 groups, 0 failed.

## 0.110.0 (2026-12-31): everything runs on by itself
Asked for: the four loose ends of the new automation. Pick: "1. Everything runs on by itself" of https://claude.ai/artifact/KKXQytZPq8m212doBPzB9M; old saves are checked (owner).
- **K-7s** without an order share themselves out: the emptiest post, sap lines and root beds four behind. Once there is an order they follow it, and past its end they wait for a hand as before. Waiting before the first Eddy was nearly all of what visits by day had lost.
- **Roots** are laid anew evenly when one opens that has never been open and has no place in the order; the order begins again from there. Past the end of the order points go on evenly, Sapwood and Deep last, and into the Plumb root once the others are full.
- **Core memories** go to the lowest place first everywhere, the late places four behind.
- **Measured, before and now:** visits of 10 minutes by day 22.4 and 18.4 h (24 starts), at all hours 16.1 and 13.2; of 3 minutes from 8:00 28.1 and 25.1. Always open by herself 6.12 and 5.43, by hand 6.68 and 6.87 (three times through in place of four; 6.06 and 5.41 for a hand that returns when advised). Six turnings without a hand 6.78 and 5.59 on average. All five parts at 40% with the roots laid by hand 9.02 and 9.6. Late saves after 24 h: 1e453.0 and 1e452.6 on average, the worst 1e439.5 and 1e449.8, the best 1e460.7 and 1e455.6.
- **Left:** before the first return moving points by hand still brings the Ember Crown at 2.28 h in place of 2.86.
- **Saves:** same version, no new entry.
- **Old saves:** all 51 test saves load. Played on for 8 hours by both builds 5 come out the same, 43 further along, 3 slightly behind: `v1-door` 1e54.3 to 1e54.2, `v6-plumb` 1e451.6 to 1e450.2 and `v7-sum` 1e450.5 to 1e448.1, the late ones because the dearest place no longer gets every core memory. A running game in which an open root has no place in the order has its roots laid anew at the first pulses.
- **Cold review:** one high finding, repaired: which roots had opened was noted in memory alone, so a loaded game played on differently from an open one; now it is worked out from the save. Medium: the help said an order by hand always stays. It is told as it is: an order without a place for a new root is laid anew, also when the last life ended before it came to that root. A second look at the repair found the first gone.
- **Planted faults:** 32 of 35 places, 30 caught, 1 harmless (`tests/README.md`), 1 with a new test.
- **Full check:** the first run had 530 quick checks green and 2 of 73 browser groups red, `eddy` and `follow`: both still expected the old rules (core memories the dearest first; a hand-made order in a first time through). After their repair the whole check ran again.

## 0.109.0 (2026-12-31): Tessaly by hand first
Asked for: "no automation until The site has been built fully once, the full 5 years cycle". Pick: "A. By hand, in rows of up to 10" of https://claude.ai/artifact/FfQTSbWYXMUi4q2rdPnNps; six stories by Fable, "The suggested mix" (`tessaly-by-hand/first-look.md` in the shared folder).
- **Nothing plants itself** on Tessaly, attuned or not, until the site was whole once: all five years, every place grown, every fight won. Then every kind does whenever it is built anew, the dearest first. The switch comes with it and now holds attuned kinds too: with all of them attuned it would have changed nothing.
- **Rows:** one tap on an attuned kind plants up to ten, as many as there is room and material for, paid at once. They grow one after another, also in time away.
- **Older games:** a finished site keeps its automation, one under way goes on by hand.
- **Measured** (until whole, taps): always open 9.8 h, 326; visits of 10 minutes every 3 hours 38.5 h, 84 (11.9 h, 20 before); of 3 minutes 59.5 h, 72 (14.9 h, 20). One seed at a time would take 60 to 180 h and 350 taps.
- **Save:** one new entry, `site.row`, written only while a row grows: 9,771 bytes without, 9,848 with two rows in the same late save. Same version, a new test save (`v9-rows`).
- **Planted faults:** 32 of 37 places, 29 caught, 3 harmless (`tests/README.md`).
- **Cold review:** two medium findings, repaired: the automation opened when the Eddy took a site with every building but not every fight; a "new" light for the switch while its row was not there. Of the low ones README and notes are put right; the goal bar's forecast stands in the roadmap.
- **Full check:** the first run had 527 quick checks green and 2 of 73 browser groups red: `ground`, where a new check asked for something the page does not hand out, and `pause`, shaky since 2026-12-31 (her picture; green alone). After the repair the whole check ran again.

## Checks and upkeep, still 0.108.0 (2026-12-31)
Asked for: a place for every loose item, the old branches deleted, GitHub's building tools renewed, and the open checks. Pick: "1. All six parts". The game is the same.
- **Old branches:** 111 finished work branches, all in `main`. GitHub refuses deletions from Claude's machine, so there is a button: Actions, "Delete finished branches" (`tidy-branches.yml`, `tools/tidy-branches.sh`). It takes `claude/...` alone, and only what is all in `main` and has no open pull request.
- **GitHub's building tools:** checkout 4 to 7, setup-node 4 to 7, setup-java 4 to 6, setup-gradle 4 to 6 with its open store (`cache-provider: basic`; the one it takes by itself is closed source). The old ones ran on a version of Node that GitHub has retired.
- **The longest group in two halves:** `turning(1)` and `turning(2)`, the same 361 checks. All groups are sorted by the time they take on GitHub. Its slowest machine took 412 s before and 293 s in the first run after.
- **Shaky checks:** in 10 of the last 12 full runs on GitHub a group needed its second try: `autos` 7 times, `panels` and `tabs` 3, `safety` 2, `watching` 1. The first two could not be brought about here, not with a browser slowed 12 times nor with late pictures, so a failed check now prints SEEN: what every open page showed. The first run on GitHub with it told the cause of `panels`: the panel stood in view, and the check had not looked, because it only looked when the page drew. Now it looks every 20 ms; `autos` has the same check. The game is not at fault. In `foretold` (red once here, 4 of 18 times with ten at once) the check itself set levels no game has, a pulse in between broke the numbers, and the game rightly stopped; time stands still there now. `watching` and `farStop` stay open. `tabs` and `safety` waited too short for a busy machine; repaired.
- **The 23 missed faults of 0.103.0:** 6 are gone with the lines they were in, 3 are caught by now, 4 got a new test (the switch for echoes; what is paid into a study already; exactly the price of a study; returns by themselves in an older game), 10 are harmless (`tests/README.md`).
- **The roadmap:** every loose item stands at a step.
