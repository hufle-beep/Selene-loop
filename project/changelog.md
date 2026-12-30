# Changelog

Newest first. Past 20,000 bytes the oldest entries move word for word to `changelog-2.md`.

## 0.103.0 (2026-12-30): automations bought with sap
Asked for like the automation in CIFI. Pick: "1. Early, echoes and returns first"; the page and the texts after a first look ("Yes, with Fable's versions").
- **Nothing runs by itself before the first return.** Then Grafts gets a second page, Automation. Nine automations, each bought once with sap by a tap: growths 1e4, Roots 1e6, echoes 1e8, returns 1e10, deadwood 1e14, studies 1e29, K-7s 1e46, the Eddy 1e117, husks 1e161. They stay through returns and the Eddy, each with a switch.
- **At every pulse one of each thing, the dearest first.** Four more levels, each 1e25 times dearer, make that up to five. Returns, K-7s and the Eddy have one level (K-7s after the cold review, owner's pick "Yes, one level": at most one new K-7 grows a pulse, so more changed nothing).
- **Stray turnings are as they were,** switches and times.
- **Measured,** orbit: always open 5.63 h (4.76 before), by hand 6.69 (5.48), visits of 10 minutes 13.13 (5.45), of 3 minutes 25.12 (5.45). Before the first return up to 2.96 h pass with nothing new for visits every 3 h, and 11.4 over the first night from 22:00: owner's pick "Allow them in the first life" (2026-12-30). After it the limit stays 2.1 h.
- **Saves:** one new entry, `au`; the version stays. An older game has at the first level what ran by itself in it. Older saves still load; the checks that compare them build by build were left out on the owner's word, for this update alone ("It's a base redesign", 2026-12-30).
- **Cold review:** no high fault. Repaired: the switch for K-7s did nothing while the Gardens are closed after the Eddy; the mark New went out on the wrong half of Grafts, and the way ahead led there; husks were still sold once the hive is loose; help on studies, the Eddy and pauses. Left open: `roadmap.md`.
- **Tests:** a new group `autoPage` on three screen sizes, thirteen new rules tests, two for saves. Planted faults: 40 of 154 tried, 35 caught, the other five by a new test; 35 minutes. Full check: 512 quick checks and 4,295 browser checks in 71 groups, 598 s; one failed, in `autos`, where a pulse came between two steps of the check. It sets its numbers anew now, and that group is green three times in a row.

## 0.102.0 (2026-12-30): free speeds behind a hidden switch
Pick: "2. Free speeds up to 50×", asked for so that a playthrough from the beginning goes faster, like the test speeds in Bone and Ash. The words after a first look.
- **Five quick taps on the heading of More, Time** show "Free speeds"; five more hide it and turn it off. It belongs to the device (`hid`, `fast` in `seleneloop.set`) and is in no save.
- **On:** all six speeds from the start, and none takes from the stored time. Pop-ups and new sections stop it as they stop stored time: with automatic buying off, a new section does not.
- **Off:** the speed goes back to 1×. A free speed is saved as 1×, so it never goes on from the store unasked, in another slot either. After closing the game the speed is chosen anew.
- **Measured** on 0.101.0, always open: 20× opens after 2.27 h, 50× after 3.06 h, orbit comes after 4.76 h of play. That takes 18 minutes with the speeds as they open for everyone and 5.7 at 50× from the start.
- **Cold review:** one fault, repaired before the push: switched off with time stored, a free speed went on and used it up. Its smaller findings are in `roadmap.md`.
- **Tests:** a new group `secret` on two screen sizes, one new rules test. Planted faults: 15 of 15 caught. Saves: no change.
- **Full check:** 503 quick checks and 4,224 browser checks in 70 groups, 552 s. Three failed, all in `tabs` (two browser tabs on one save). Alone, `tabs` gave three results in three runs: green, one other check red, and broken off. The cause was not looked for: the owner chose to push without it (2026-12-30), and it stands at the end of `roadmap.md`. On GitHub the first run of `secret` was red: the five taps came slower than the game counts them, and a section opened too late for the check. Both are steady now; the game is the same.

## 0.101.0 (2026-12-30): the rest that rests, one beat, even volume steps
Pick: "2. Rest and one beat" of https://claude.ai/artifact/LbezVKvFR8yKQXWZuFuNtt.
- **After a minute without a touch** the bars, some glows and full knots went on moving: `:is()` in a style sheet can't hold `::before` and `::after`, so the line that stops them did not reach them. Now nothing moves. Pictures a second that reach the screen at rest: Roots 12 to 1, Ember 17 to 1. Processor use at rest: 4.2 to 1.4% and 6.4 to 1.5%.
- **Everything moves in the frames Selene is drawn in** (`inStep`). Awake: Growths 21 to 14 pictures a second, Roots 24 to 15, Ember 60 to 15. The processor works about as much as before here; what the phone's screen and graphics chip save is not measured.
- **With "Moving trunk" off** the small trunk is drawn 4 times a second in place of 15 (page 10.5 to 5.0% of the processor).
- **Volume:** 2.4 dB for each step of both sliders. 100% and 50% are as loud as before, 10% is 22 dB under full in place of 40. Nobody has listened on a phone.
- **Tests:** in `moving`, seven pages of a late save on one beat and at rest, and how often the small trunk is drawn; in `sounds` and `music`, the steps. With either repair undone the new checks fail. In `js/rules.js` only the build number changed: no planted faults, no cold review. Saves: no change.
- **Full check:** 502 quick checks and 4,191 browser checks in 69 groups, 569 s. Five failed, all in `whatsNew`: they looked for a line of 0.96.0, which has left the list. They look for one of 0.100.0 now, and that group is green. 48 hours away took 29 s.

## Checks alone, still 0.100.0 (2026-12-30): the save code, and the browser on GitHub
Pick: "1. Quick test and browser on GitHub" of https://claude.ai/artifact/6NcF7zyA6odjThDYk3TEH1. The game is the same.
- **Before:** 159 of 227 places in the part of `js/app.js` that keeps saves got a planted fault, 147 s each: 104 caught by a check, 16 only because it broke off, 39 missed. Numbers and scripts: `checks-saves/` in the shared folder.
- **A quick test for that part** (`tests/savecode.test.js`, 55 cases in `savecases.js`): the real code in plain Node, with a made-up storage, clock, second tab and pop-ups (`tools/savecode.js`). Under a second.
- **Planted faults:** `tools/mutateapp.js` tries all 227 places in 26 s, and 220 are noticed. The seven others are harmless, each with its reason in `tests/README.md`; the reasons for faults that are noticed now are gone from there.
- **The browser checks on GitHub:** 69 groups on six machines side by side (`PART=1/6`), two at once on each, and a merge waits for them. The plan was three machines and 3 to 5 minutes; six machines take 6 to 8, the longest group alone up to 453 s.
- **A second try, on GitHub only** (owner's second pick, 2026-12-30, "A second try, on GitHub only"): the first six runs there were red, from about ten groups down to one check in 4,170, another one each time. A failed group now runs once more, alone, and red twice is red (`TWICE`). Here one failure still counts. Then three runs in a row were green, two without needing it and one with a second try for `farStop`.
- **A steadier test clock:** a page on a busy machine no longer takes lost seconds for a standstill. The clock leaves out what the machine lost.
- **Found, left open** in `roadmap.md`: where a safety copy of a later version stands in the row.
- **Full check:** 502 quick checks and 4,170 browser checks in 69 groups, none failed, 544 s.

## 0.100.0 (2026-12-29): the tempo stays
Pick: "1. Tempo, the Eddy's switch, time away and the button" of https://claude.ai/artifact/XHt4CseNd7J1T8VQMC1y91, with the owner's change for Tessaly: "Instead of having to steps at one tick, have the steps needed", read as half the steps. One sentence of "Where the stars keep still" by Fable, version A after a first look.
- **Today's tempo is final.** The number for double speed is gone, and so is the plan to go back. Selene runs exactly as before.
- **Tessaly takes one step a second** in place of two, and half the steps are needed. The whole site takes 9.83 h always open, as before, and 12.08 with visits.
- **The Eddy's switch turns itself on** when the Long Dark opens, once; one that was there and off stays off. Orbit with visits comes after 5.45 h from any hour, in place of 6.87 to 15.85, with 414 core memories in place of 552 to 618. Always open and by hand nothing changes. Time away no longer stops at the Long Dark.
- **48 hours away** are worked out in 15.5 s in place of 21.0: echoes are asked what they buy only once something has changed.
- **The buttons before a stray turning** stay in sight; until now "Steer into it" lay 186 to 943 px below the edge on a phone.
- **Saves:** no new entry, no new version. A building or a fight under way on Tessaly counts half on loading, once, so it takes as long as before.
- **Pinned bot times** changed with the pick: those with visits on the way to orbit.
- **Cold review:** no serious fault. Repaired: no test held the list that decides when echoes are asked, and the Eddy could come in the very pulse that opened the Long Dark; now it waits for the next.
- **Planted faults:** all 43 places in the changed lines, 41 caught; the other two, in `siteRun`, are harmless as before (`tests/README.md`).
- **The 47 test saves,** 8 hours each: 29 come out the same, two differ in their site alone, and 16 go through the Eddy by themselves now. 14 of those are further along, one level; `v2-follow` is behind at that moment, because it is being rebuilt.
- **Full check:** 445 quick checks and 4,170 browser checks in 69 groups, none failed. Four browser groups still expected the old behaviour at the first run and were adapted.

## 0.99.0 (2026-12-29): the loose ends
Pick: "1. All small repairs in one push" of https://claude.ai/artifact/BozVUjG1f42shoss6JXAFW; texts by Fable, "Version A, plain" after a first look, with the shorter line on New bark from version B. No balance number and nothing in the save's format changed.
- **New bark and Nurse logs** say where they stop in a turning that strikes the Bark: "15/15" and "level 15 of 15" in Sparse wood, and the help says the same. Their ring and light go by that last level there. Taking the limit away was measured: no time gained.
- **What is new** holds a line back until all it names has been reached: four lines of 0.95.0 to 0.98.0 on late turnings, planting on Tessaly and the forest at dusk.
- **A turning cut on loading:** the K-7s sent away from the listening roots are the ones not heard yet, as with Move all. Before, one return brought up to 55% fewer echoes, and the turning took about 10 s longer at most.
- **"Known to the place"** can't stand under a wrong year: played with 17 games that landed again, and a test holds why.
- **Tests:** a new group `endsHere`; a safety copy chosen for the second of two saves that can't be opened, in `survive`; each line of What is new at its own step, in `whatsNew`; one more check each in `rules.test.js` and `saves.test.js`. Planted faults: the one possible place in the rules, caught. All 47 test saves come out the same after 8 hours.
- **Cold review:** no fault in the rules or saves. Repaired: the help on the lights still named both as endless in the other turnings, a line showed once one of the turnings it names was open, the new copy check did not look at which game came.
- **The full check:** 439 quick checks and 4,168 in the browser in 623 s, all green, no halt. 48 hours away took 29.5 s.

## Notes alone, still 0.98.0 (2026-12-29): loose ends, colonists, Act IV
Pick: "1. Loose ends, colonists, Act IV" of https://claude.ai/artifact/23Lir4341RaoxFdvYPRCfL. The game is the same.
- **The roadmap:** loose ends first, then the colonists (step 11), Act IV in four parts (12 to 15), the end and finishing (16); phone and sound (10) at any time. 81 of the 98 finds kept as ideas have a step, 17 stay ideas, none is closed.
- **Found again:** music that changes with the game had fallen out. The line about the browser's Back button in the Android app is gone by itself.
- **Room in the notes:** the handover stood at 34,994 of 35,000 characters. Details of the Watch went to `measured.md`, the oldest ways back to `restore-points-2.md`.
- **Step 11 measured again on 0.98.0,** not picked: https://claude.ai/artifact/8Bos1CPprQLwwFZJcvFAFK.

## 0.98.0 (2026-12-29): root beds and a rising end
Pick: "1. Root beds and a rising end" of https://claude.ai/artifact/K11uCDpGUWtBcEeXLe1Z4W; texts by Fable, "Version A everywhere" after a first look.
- **The root beds** hurry the next K-7 by 8% for each K-7 there, in place of 4%. Until now orbit and the turnings came sooner without that post. Now the turnings are shorter with it, and orbit takes as long with and without.
- **Six late turnings leave less:** Few answers a sixth, Rung like a bell a tenth, Sparse wood a twentieth, Thin findings a tenth, Struck all over 45%, Struck deeper 43%. Two bursts and Struck hardest keep theirs.
- **Measured on the built game,** always open: orbit 4.80 h in place of 4.91, by hand 5.71 in place of 6.08 (means over a few head starts; the pinned game alone 5.48 in place of 6.16); with visits as before, 6.87 and 12.85. All 23 turnings 132.3 h in place of 122.2 (133.6 before the strengths), with visits 144.9 in place of 134.1. The best strength each time 125.4, the worst 141.4; each is best somewhere (study points 7, K-7s 11, the fire 5).
- **Pinned bot times** changed with the pick (`pacing.test.js`). By hand she goes four times through the Eddy before orbit in place of three. The pairs are held for the first time.
- **Saves:** no new entry, no new version. In one of the six turnings under way, loading cuts levels to the new share and sends K-7s past it to the beds; what is won stays won.
- **Cold review:** no serious fault. Repaired: notes that told the way to orbit gains by the root beds, and a check that the words for a share match it. Left open, in `roadmap.md`: New bark and Nurse logs stop at level 15 in Sparse wood, and two small things.
- **Tests:** one new in `rules.test.js`; both possible faults were planted in the changed lines, and both were caught. The one test save in a changed turning (`v6-pair`) comes out behind after 8 hours, as it should: 1e134 in place of 1e138. All others stand level or further.
- **The full check:** 439 quick checks and 4,149 in the browser in 510 s, no halt. Four failed in two groups. Three looked for lines of 0.93.0 in What is new, which made room for this build. One in `numbers` opened a list before the first pulse, whose purchase adds a line to it; the same happens with 0.97.0 when forced, so the check now waits for that pulse. After the corrections both groups were run again, all green (`numbers` eight times); nothing in the game changed after that run.

## 0.97.0 (2026-12-29): what is known, and a story in every turning
Pick: "1. Known page, a story per turning" of https://claude.ai/artifact/KjE2fFpxZab5rBxvM6EHHr; the likeness stays open (L1), the forest returns without a fight (F2). Texts by Fable and both pages, "Yes, forest story B: The small ones" after a first look.
- **Two pages beside the stories in the Ship log:** Known shows who belongs with whom and the questions still open, each with buttons to its stories; Met keeps the boarders, the Thorns and every look of the wildlife that was met. They open with the Contested Boughs, go by the normal game also in a stray turning, and show nothing that was not told.
- **Every stray turning tells one story at its kindling,** 23 in all, each once. The normal game's log keeps it, also when the turning is given up. A turning won before leaves its story unread in the log, without a pop-up.
- **The forest comes again,** one hour after the site is whole (two at normal speed), and does not push. One sentence of "The foot of the list" is mended.
- **Measured on the built game:** the longest silence in a stray turning falls from 5.2 to 3.7 h in the middle case, and from 10.0 to 7.9 h at most (23 turnings, always open).
- **Saves:** two new entries, no new version: the looks met (`land.looks`) and the moment the site was whole (`site.q`). Each is written only once there is something to write. The options named one entry; the second came with the forest. A game with the whole site takes 10,373 characters in place of 10,332, one with all 23 turnings won 13,958 in place of 13,258 (about 29 for each story, where the options said 19).
- **Cold review:** no fault in saves or rules. Repaired: a story told into the log alone was never shown as New when the log had been left on Known or Met; the question about the forest was answered wrongly while the Eddy had taken the site, so it rests until the site is whole again.
- **Tests:** three in `rules.test.js`, one in `saves.test.js`, the browser group `knownMet`. All 26 possible faults were planted in the changed lines: 19 caught, five more by new tests, two are harmless (`tests/README.md`). The 47 test saves play 8 hours as before, but for the new entries, and 3,516 saves from 106 past builds load with nothing lost.
- **Save numbers and the two shortened lines of What is new** were shown to the owner before the push: "Yes, push and merge 0.97.0".
- **The full check:** 438 quick checks and 4,145 in the browser in 683 s, no halt. A run before it failed twice: an older check in `turning` built a normal game without a log, which no save has, and was mended; one in `tabs`, on a second tab that stops, failed once and passed in all 5 runs since; the code it checks is unchanged.

## 0.96.0 (2026-12-29): a strength for every turning
Pick: "1. A strength for every turning" of https://claude.ai/artifact/2QVtJnhkv4HHkTZSHUfYDS; texts by Fable and the five colours, "Version A and the colours" after a first look.
- **WARDEN asks before each stray turning** what to lean on: study points ×2, K-7s ×1.5 or the fire ×1.5. It holds for that whole turning and in there alone. The last answer is remembered, also for turnings that begin by themselves; K-7s is the first one set.
- **The question tells the time to orbit for each,** where it could tell one before. All three take about 13 s here in place of 4, the longest turning 36.
- **Each struck part has its colour:** Roots green, Bark red, WARDEN blue, Grafts violet, Gardens yellow. Home and the turnings with several parts struck stay as they are.
- **Measured on the built game,** all 23 turnings, always open: 116.0 h with the best answer each time, 130.1 with the worst, 133.6 before; with visits 126.2 to 142.7, 145.9 before. Each answer is best in 7 to 9 turnings. The way to orbit is the same: 4.87 h always open, 6.87 and 12.85 with visits.
- **Saves:** one new entry, no new version, written only where it differs. A turning begun before goes on without a strength. 3,468 saves from 105 past builds load with nothing lost.
- **Pinned bot times** of the turnings changed with the pick (`pacing.test.js`); those of the way to orbit did not.
- **Cold review:** no serious fault. Repaired: Enter in the question changed the answer in place of beginning the turning. Known: on a phone the button to begin lies below the visible part of the question.
- **Tests:** two in `rules.test.js`, one in `saves.test.js`, the browser group `leaning`. All 33 possible faults were planted in the changed lines, and all were caught. The 47 test saves play 8 hours as before, but for the new entry itself.
- **The full check:** 434 quick checks and 4,113 in the browser in 718 s, no halt. Seven failed, all in `pages`: they counted 44 questions in the help where there are 45 now. Counted anew they pass, and nothing else changed after that run.
