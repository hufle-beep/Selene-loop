# Changelog

Newest first. Past 20,000 bytes the oldest entries move word for word to `changelog-2.md`.

## 0.106.0 (2026-12-30): every automation in one place, and the chart on Tessaly
Asked for: automations that buy themselves after the first Eddy, the Eddy's points shared out the same way, all automations under one tab, the chart on Tessaly's page. Pick: "2. After the Eddy, weak held back" of https://claude.ai/artifact/NBBLGdQkFeDGuR9bpRSvJZ; texts by Fable and the pages, "Yes, as shown".
- **Automations** (1e12 sap, once, after the first time through the Eddy): at every pulse one level of every other automation there is sap for, the dearest first. What it buys starts switched on, the Eddy's too; one switched off stays off.
- **Core memories** (1e20 sap, once, the same moment): a round at every pulse, one level of each place, the dearest first. The Galleries, the Heartwood and Turnover stay 4 levels behind. The button on the Eddy's page places by the same order. Stray turnings keep the old one.
- **One tab:** every switch stands under Grafts, Automation, in stray turnings too, with the Eddy by order, Tessaly's buildings and automatic buying. The pages they left have a button that leads there. A finished automation is a short row.
- **The chart** opens Tessaly's page, from the edge of the system on. After the landing the site comes first and the chart is its second half.
- **Measured:** orbit always open 6.28 h (6.16 before), by herself 5.62 (5.57), visits of 10 minutes 13.13 and of 3 minutes 25.12 as before. Always open she goes three times through the Eddy, before four; the pinned time changed with the pick.
- **Old saves:** 45 of 49 play on as before for 8 hours. Four late ones differ, because points that come a few at a time now go to the dearest place: 1e448.9 to 1e457.0, 1e450.2 to 1e453.0, 1e448.1 to 1e451.0, and one behind, 1e448.7 to 1e437.8. Open in `roadmap.md`.
- **Saves:** four new entries (`autoAll`, `autoCore`, `au.auto`, `au.core`), the version stays. Older games have neither automation yet.
- **Cold review:** nothing lost or paid twice; four medium and seven low on the pages. Nine repaired, two follow from the pick. The browser checks found one more: a game from before 0.103.0 that has not returned yet could not reach its switches.
- **Not checked:** saves played by every past build; the owner starts a new game and skipped it. From now on that is asked before each push (rule 4 in `CLAUDE.md`), and GitHub skips it too.
- **Tests:** three new for rules and saves, a new test save (`v2-autobuy`), and most browser groups know the new places.

## 0.105.0 (2026-12-30): studies like a library
Asked for: before its automation research stops once a level is done, and the points wait; a page like CIFI's research, a library in our own look; speeds that unfold to the side. Pick: "1. The full library".
- **Research stops after every level** in the normal game until the Studies automation is bought. With visits orbit stays at 13.13 h, always open 5.62 (before 5.63). The pinned bot times stay.
- **Waiting points stay through a return**, everywhere. Before, a return with ten minutes every three hours threw away 417,000, about nine tenths of all until then. Eight stray turnings take exactly as long as before. The Eddy still takes them. While research is shut or left alone in a turning, points of several returns can gather and be spent at once afterwards.
- **Study all that can be paid:** whole levels, the one that needs the least first; the cheapest study goes on with the rest. Not offered while Move on by itself is on.
- **WARDEN's library:** a card for each open study with its next levels, price and Start or Stop; thin rows for finished ones. The two pictures with bowls are gone (58 KB less).
- **The speeds** stand folded beside Pause at all times, and a tap unfolds them in the same line; Use stored steps aside meanwhile. Before, they took two lines on a phone.
- **Cold review:** no fault in the rules, six on the page, all mended before the push (`review-checklist.md`).
- **Tests:** three for the rules; the groups `studies`, `lens`, `stored` and others know the new page.

## Checks alone, still 0.104.0 (2026-12-30): a shorter wait
Asked for: less waiting, and no error let through for it. Pick: "A: 1+2+3". The game is the same.
- **Planted faults** (`tools/mutate.js`): 40 in 4 min 16 s, before 34 min 37 s. A fault meets the quickest test that reaches its place first and ends at the first failure. What gets past those meets every other test. The same verdict on the 40 of 0.103.0 as the old way.
- **Quick tests** (`tools/side.js`): 77 to 83 s, before 137. Four processes, each taking the next test when it is free. The same tests, and one that can't be read, ends its process or goes missing is red.
- **GitHub checks at the same time** as the full check here. `main` waits for both on the same commit (rule 4 in `CLAUDE.md`).
- **Left as it is:** the browser half, 364 s with all four cores full.
- **Found:** of all 154 places changed by 0.103.0 the rules and save tests let 23 pass; its sample held one of them. `roadmap.md`.
- **Tests:** two new ones, for both tools on a small made-up project; each fails when a safeguard is taken out.

## 0.104.0 (2026-12-30): Pause stands still
Asked for: "the pause should actually pause, not switch to 1* speed, please." Pick: "Stands still, time is stored".
- **Pause is a button of its own,** always over her picture, in the same corner with and without speeds, scrolled or not. Before, it set 1×, and with nothing stored there was none.
- **Paused, nothing moves:** no pulse, no sap, and her picture and the glows stand as well. The time that passes goes into the store, up to 48 hours, also behind a pop-up and with the game closed, whatever is set for time away. What goes past that is lost. The line under the goal says so. Buying and placing by hand still work.
- **The same button goes on at 1×,** a speed goes on at that speed.
- **Pausing stored time or time away** keeps the rest, as before, and she stands still after it.
- **Width:** seven buttons of 44 px at 390 and 360 px, 39 px each at 320, 38 on a phone on its side and on screens of 900 to 1,199 px. Where a device can't draw her picture, the button has a row of its own.
- **Saves:** `pace` 0, the version stays. Older builds read it as 1×.
- **Cold review:** one medium, five low, all repaired: a tap after a long standstill counted the time before it as the other state; the pause was lost when the page closed during a catch-up; two texts spoke against each other; help on turnings; Pause was missing or silent while time away with a full store is worked out; the help now says that using stored time at once ends the pause.
- **Tests:** a new group `pause` on six screen sizes, two new rules tests. Planted faults: 10 of 10 caught. Full check: 514 quick checks and 4,353 browser checks in 72 groups, 696 s, all green. The run before it found the speeds too narrow on wide screens and older checks that counted help questions; both set right.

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
