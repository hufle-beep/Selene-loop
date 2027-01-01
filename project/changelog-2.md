# Changelog, older entries

Moved word for word from `changelog.md`. Newest first. The oldest are in `changelog-3.md`.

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

## 0.108.0 (2026-12-30): everything by order
Asked for: roots and K-7s placed in the order of last time, one a pulse, up to five; the button held down; husks and Tessaly from the dearest down; in stray turnings every automation earned anew. Pick: "1. Everything, as you wrote it" of https://claude.ai/artifact/Xd5SbpELbqWnzcqQphK22c; the two stories by Fable, "Version A of both"; the other lines: https://claude.ai/artifact/Mw3oifw8MV2yUu4oN54eGG.
- **Roots** follow the order of the last life alone, one point a pulse for each level. Where it ends the points wait for a hand. Sharing evenly is gone.
- **K-7s** go like root points: Place, Take 1 back, Take all back. Their automation follows the order of the last time through the Eddy. "Send here", "Move all" and sharing out are gone.
- **Held down,** Place and Take 1 back go on: from 0.4 s on 10 a second, 30 after 1.6 s more.
- **Tessaly** plants the dearest kind first, and footholds go the same way. Husks did already.
- **Stray turnings** begin without any automation, and each is bought in there with sap. Rewards stay, and those at home are untouched. One that leaves nothing of a page sells no automation for it. The time a turning takes is no longer told beforehand.
- **Measured, before and now:** Ember Crown always open 3.04 and 2.92 h; orbit by hand 6.99 and 6.68, returns by themselves 5.63 and 6.15; visits of 10 minutes at all hours 13.1 and 15.5, by day only 19.7 and 24.05 (averages of five starts), because she goes through the Eddy four times in place of three. Laying the roots anew by hand whenever one opens: Ember Crown at 2.3 h. Turnings take as long as before that way, up to 1.8 times as long without. The pinned times changed with the pick.
- **Cold review:** eleven findings, all repaired: K-7s taken back just before a return hurried the next one; some that had worked elsewhere counted at the listening roots; an empty sap number on the page Automation in turnings; the advice for a first return in No memory; texts and leftovers.
- **Planted faults:** 30 in the changed lines, 27 caught, three harmless (`tests/README.md`).
- **Saves:** same version, four new entries (`posted`, `postPlan`, `back`, `out`), 58 to 246 bytes more. An older save's shares become an order. Old builds were not checked (owner).

## 0.107.0 (2026-12-30): one page each time, and new credits
Asked for: the Eddy's lasting unlocks in the order the pages first open, in the end all of them; credits without the owner's other projects. Pick: "1. One page each time" of https://claude.ai/artifact/XbW28YKB7akZq5JnNuCpdB; the stories by Fable, "Yes, as shown"; credits "A, one paragraph".
- **The order:** 1 all growths with Whorls, 2 Roots, 3 the Bark with its closed hull, 4 WARDEN with its studies, in every game. Then, at home once the hive is loose, by the times that count: 5 K-7s, 6 Grafts, 7 the Ember Crown, 8 the Watch, 9 the site on Tessaly, 60 the Eddy itself (before: 8, 14, 20, 28, 36, 45, 60).
- **She wakes later each time:** year 240, 245, 255, 260, 270, 270, 420, 480, 480. The page, the help and the question name the year.
- **The kindling codes** stay from the first time on as before (owner's second pick). From the fourth on, as first built, some turnings took up to 2.1 h longer.
- **Measured:** orbit played by hand 7.07 h (6.73 before), by herself 5.57 (5.62), visits of 10 minutes 13.12 (13.13); all 23 turnings 136.3 h (137.9). A site that is kept is whole after 4.45 h in place of 6.87. The pinned time of the bot changed with the pick.
- **A turning won** can bring several pages at once, because the times inside it count as before (up to six a try).
- **Stories:** one for each page kept, four of them new. "The same pod" and "Turned at the edge" tell of K-7s that are gone and are now rare. "Dated ahead" comes with the first Whorl that grows.
- **Cold review:** no loss and no dead end; twelve findings, ten repaired (help texts that told the old rule, a year named too late, stories in turnings), two put to the owner.
- **Saves:** same version, nothing new in them. Old builds were not checked (owner).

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

## Notes alone, still 0.95.0 (2026-12-29): Selene stops growing until Act IV
The owner's answer to the options in https://claude.ai/artifact/4DMzbkPCXwoFqaGNXKZKGj: none of them. The game is the same.
- **Owner:** Selene stops growing. Planned as a point or story beat of Act IV: the awakened colonists devise ways to let her grow bigger, into a warship or mother ship, or grow others based on her. The exact shape is not decided.
- **The 13 finds of step 6** wait there with their numbers; those stand in `measured.md`.

## Notes alone, still 0.95.0 (2026-12-29): the Watch stops with the hive
Pick: "Close step 5, keep finds for Act IV", after the options in https://claude.ai/artifact/P8iTpdDf3VwPR6tEeon6DM. The game is the same.
- **Owner:** the boarders are confined to the Eddy, so no fights after the hive. That they follow Selene out is planned as a story beat of Act IV.
- **The ten finds of step 5** wait there with their numbers; those stand in `measured.md`.

## 0.95.0 (2026-12-29): WARDEN's orders
Pick: "1. The row, and the Eddy at a step you name" of https://claude.ai/artifact/QT1ki7vKZ9Fj6r8X1kX1xF, with the owner's change that the building opens with the next chapter, as everything in Acts I and II does; texts by Fable, "Yes, as shown" after two first looks.
- **Buildings plant themselves** from Tessaly's second year on, every kind, with a switch on the page Site that starts on. It stays through the Eddy. The first year is as it was.
- **The Eddy by order:** in orbit WARDEN takes her in 3, 6 or 10 steps past the furthest step paid for, also in time away, and core memories and footholds place themselves. It starts at Never.
- **Measured,** a new game with visits: the site is whole after 15.7 h in place of 30.9 from 8:00, and 23.6 in place of 27.9 from 22:00, with 21 taps after orbit in place of 36. Orbit comes no sooner. All of it: `measured.md`.
- **Saves:** two new entries, no new version; written only when they differ from Never and on. All 47 test saves load; 45 play 8 hours exactly as before, and the two with a site stand at 280 buildings in place of 150 and 350 in place of 243. 3,420 saves from 104 past builds load with nothing lost.
- **Cold review:** no serious fault. Repaired: the order now says that the site goes each time; the story of year four no longer says "by hand at first"; core memories from a turning place themselves under an order; an order that has ended is no longer named; dot and list agree while automation rests; a help page that kept its old text; three gaps in the tests.
- **Tests:** three in `rules.test.js`, one in `saves.test.js`, the browser group `orders`. All 31 possible faults were planted in the changed lines: 27 caught, 4 harmless (`tests/README.md`).
- **The full check:** 431 quick checks and 4,094 in the browser in 559 s, no halt. One failed: in `ground` it looked for "attuned plants itself on Tessaly", which from the second year on reads "nothing plants itself on Tessaly". After the correction that group was run again, all green. 48 hours away took 21 s.

## 0.94.0 (2026-12-29): tools for building, and two repairs
Pick: "1. The tables, and two repairs" of https://claude.ai/artifact/KiB4Jkf9QhFzfpHwN5qfdv. No rule, no balance number and no save format changed.
- **`node tools/balance.js`**, about 3 minutes: every fight with 66 ways to share husks, first times for four ways of playing, where the sap comes from, and the way to orbit without each of 63 things and each of seven systems.
- **`node tools/price.js <section> <hours>`** finds the sap a section must cost to open at that hour, in up to 21 s.
- **Two tabs opened in the same moment:** one of them plays on, with the save the other one wrote last. Before, both stopped in 15 of 20 tries.
- **The browser checks** no longer halt on a pop-up that closes by itself just before the tap.
- **Room in the handover:** details of the stray turnings and the Eddy stand in `measured.md` now, word for word.
- **Cold review:** three things fixed before the push that mattered: the tab that plays on now opens its save behind the same guard as at the start, the price search has no upper limit it can hit unnoticed, and an empty, damaged or newer save is never opened this way. Two smaller notes stand in `measured.md`.
- **Tests:** five in `project.test.js`, and the group `tabs` opens two tabs at once. In `js/rules.js` only the build number changed, so there was no place to plant a fault. Of 40 planted in the part that saves, 33 were caught, 3 more by new checks, and 4 are harmless (`tests/README.md`).
- **The full check:** 427 quick checks and 4,060 in the browser in 563 s, no halt. Two failed, both in `whatsNew`: they looked for a line of 0.89.0, which has left the list. After the correction that group was run again, all green. 48 hours away took 24 s.

## 0.93.0 (2026-12-29): what comes, and why nothing happens
Pick: "1. What comes, and why nothing happens" of https://claude.ai/artifact/PKnanKJJf5vdWF6pkWpxVc; texts by Fable, and "Yes, both Eddy questions" after two first looks. No rule, no balance number and no save format changed.
- **A stray turning tells its time to orbit** before it begins, worked out on a copy of the game in about 4 s here. When it can't be told, it says what is missing.
- **A switch that is on and has nothing to do says why:** the Bark, WARDEN’s studies, the Gardens and Grafts.
- **The pulse has a list:** what makes it shorter, how often it counts, and that it is at its shortest. It opens from two lines in "All about sap".
- **Forage, crystals and her wood** on Tessaly are numbers to tap, each with its sources and what can still grow.
- **The question before a turning and "Let the Eddy touch Selene?"** wear the Eddy’s blue-green in place of wood (owner).
- **Tests:** a new browser group, `foretold`; the lists of `numbers` are nine now. In `js/rules.js` only the build number changed, so there was no place to plant a fault and no cold review.
- **The full check:** 422 quick checks and 4,045 in the browser in 610 s, no halt. One failed: it looked in What is new for a line of 0.88.0, which has left the list. After the correction that group was run again, all green. 48 hours away took 24 s.

## 0.92.0 (2026-12-29): the log in chapters, four words, small repairs
Pick: "A. Log, four words, all repairs" of https://claude.ai/artifact/Tmyr3KMuaSNMP8X4VopKF1; texts by Fable, "Waking A, chapter names 1" after a first look (https://claude.ai/artifact/9pjAudMh5Fvxo4c7ZGp3VX). No rule, no balance number and no save format changed.
- **The Ship log** is one line a story, opened by a tap: 6,915 px in place of 38,922 with 78 stories. Five chapters (First roots, Under way, The Eddy, The ground, Stray turnings), each once it holds a story. The sections of Selene stand below it. What nobody has read stands open and marked, now also a story told into the log alone.
- **Tessaly's own years** (W36): "Tessaly, year 1" to "year 5", worked out from the order of the log; the save holds nothing of it.
- **Four words** (V10) have an answer in the FAQ: core memories, boarders, attuned, footholds.
- **"Turned at the edge":** a waking for going back from Tessaly before orbit.
- **The browser's Back button** goes a step back inside the game and leaves from a main page, as in the app.
- **The keyboard's place** stays on a button through a redraw; 25 of 98 lost it.
- **A choice is saved at once** (0.3 ms), so closing right after a standstill loses none.
- **Cold review:** nothing wrong in saving. Fixed before the push: Back never left a new game on a wide screen, nor the question about time without room; a story folded shut while it was read; the waking could be told of a turning that began elsewhere; the bar about a full store came back at every tap.
- **Tests:** a new browser group, `chapters`; two in `rules.test.js`. In `js/rules.js` only the build number changed. Two faults planted in the part that saves were missed, both on an older line and harmless (`tests/README.md`).
- **The full check:** 422 quick checks and 3,848 in the browser in 467 s, no halt. Ten in two groups failed on the first run: they held the old number of questions and the old first line of the Log. Those two groups were run again after the correction, all green. 48 hours away took 19 s.

## Notes and a test alone, still 0.91.0 (2026-12-29): a new order for everything open
Pick: "1. Groundwork, then new play" of https://claude.ai/artifact/WyWXawvp2mJmaFQhzPa8J2. The game is the same.
- **The roadmap:** ten steps before the colonists wake, then Act IV, whose shape is open. 72 of the 110 open finds from other games fit today's game and have a step; 38 are ideas, each with what it waits for.
- **Nothing is closed for lack of a gain today** (owner). Eleven finds closed earlier are ideas again: Q36, Q38, Q39, N30, N32, N52, N55, N57, N60, N62, N64.
- **Items that had no place** have one: the browser's Back button, keyboard focus, the cheapest memory first, the 174 places without a planted fault and others.
- **Measured:** 72 h at home from orbit on, every switch on. In the Bark, studies and memory only New bark (33 to 39), The remainder (0 to 5) and All hands (0 to 6) rise; 1.4 billion husks lie unused.
- **The test on the finds** also asks that each is named in the text of its step or among the ideas. The old order stands word for word in `roadmap-done.md`.

## 0.91.0 (2026-12-29): checks before the next big save change
Pick: "1. Close the gaps in saving" of https://claude.ai/artifact/4hXZWc3JNisyqBxFYxQL5v; the line in What is new after a first look. No rule, no balance number and no save format changed.
- **A story still unread when its stray turning ends** goes with the turning. Before, it was offered at home once more and stood in no log. One that is open on the screen stays open to be read to its end.
- **`tools/pastsaves.js`** has every past build play its test saves on by its own rules, and loads what they wrote: 3,276 saves from 101 builds, all load, none different from 0.90.0 (54 s at 2 minutes each). With version 5 refused in a copy it names 14 that do not load.
- **`tools/mutateapp.js`** plants faults in the part of `js/app.js` that keeps saves: 24 of 198 possible, 18 caught at once. Three more are caught by new checks: a game begun without its save is not called saved, the game that stopped is still the one in the details, and a copy that can't be opened can be taken along as a text. The other three change wording and marks alone (`tests/README.md`).
- **A browser group that halts** without a failed check is run once more, alone, and the report always names it. Halting twice, or failing, is red. Measured on 0.90.0: 2 of 189 group runs halted, both groups passed in the other rounds.
- **Tests:** the time left on every building and every foothold at Tessaly come through a save (six entries no test held; 12 of 12 planted losses there are caught now); the tab that wakes after a standstill while another plays; the story that goes with its turning; the halts; both tools.
- **Planted faults:** in `js/rules.js` only the build number changed. The new checks each fail on a copy without what they check.
- **The full check:** all green in 466 s: 420 quick checks, 3,823 in the browser, no halt. 48 hours away took 19 s.

## Notes and a tool alone, still 0.90.0 (2026-12-28): why three old saves are behind
Pick: "Write the cause down". The game is the same.
- **The cause:** K-7s come sooner, so sections open and returns come at slightly other moments, and the switch for echoes then buys other memories. No fault was found in the rules.
- **`v2-full-bark`:** the first section of Act II opens 20 s before the second, in place of both within 5 s. Clean cuts gets 4 levels (3 before) and Close planting 1 (2). Its returns are off, so that stays. With them on the lead changes hands, and 0.90.0 is ahead after 12 h.
- **`v4-turning`:** at the return after 6.2 h Close planting gets a level more, Sweeter sap and Warm hands one less each. **`v1-door`:** at the return after 4.6 h Louder echoes gets one more, Sweeter sap and Shared thought one less each.
- **Checked by exchange:** with the memories of 0.89.0 put in, 0.90.0 reaches 1e185.29, 1e172.68 and 1e53.51 sap after 8 h, where 0.89.0 has 1e185.22, 1e172.66 and 1e53.51.
- **It goes both ways:** in 0.89.0 itself, K-7s 0.5% slower bring `v4-turning` 0.95 powers of ten further after 8 h.
- **Not built:** buying the cheapest memory first. After 12 h `v1-door` and `v4-turning` have 1.2 and 3.0 powers of ten more, `v2-full-bark` the same; orbit comes after 6.23 h in place of 6.16 always open, and at the same time with looks of 10 minutes (one run each; the 23 turnings not measured).
- **`tools/oldsaves.js`** names the memories that differ, with a test.

## 0.90.0 (2026-12-28): upgrades after orbit
Pick: "1. Listening roots, even third row" of https://claude.ai/artifact/T127TSA6p95WsESDrhLGJq; the words after a first look.
- **The listening roots** also make the next K-7 grow 4% faster with each K-7 there, as the sap lines and the root beds do since 0.79.0.
- **Three third turnings hold a second part back:** Bare trunk leaves 75% of the root points, No memory 50% of the studies, No studies 50% of the memories. A turning already won stays won, with its reward. Whoever is inside one of the three at the update loses the levels it no longer allows; root points come back to be placed, as far as 75% reach.
- **Measured, always open:** orbit after 4.91 h in place of 5.09, all 23 turnings 5.70 days in place of 5.84 (mean of three runs), with visits 6.61 in place of 6.88. The third turnings take 8.2, 5.9, 5.8, 5.9 and 5.9 h in place of 8.2, 6.2, 4.9, 4.2 and 4.1. A day at home in orbit reaches the same sap. Today's order of the third round is still the best of all 120.
- **Closed:** a bonus for unspent points (N52), because spending stayed better in every case, and buying in steps (Q32), which the growths have.
- **Pinned bot times** moved with the pick, all in `tests/pacing.test.js` with old and new. By hand and always open, three times through the Eddy now reach orbit in place of four, after 6.16 h in place of 6.42. Without a return the Ember Crown opens after 5.37 h in place of 5.67.
- **Saves:** same version and format.
- **Old test saves,** 8 hours on: all 47 load, 33 come out different, as K-7s come sooner. Three are behind, by up to a factor of six: `v1-door` is ahead again after 9 hours, `v2-full-bark` and `v4-turning` stay behind by 0.1 to 1.1 powers of ten up to 14 hours, with as many returns and K-7s. The cause, traced afterwards: the entry above.
- **Tests:** the shares, switches, rewards and the cut on loading of the three turnings, the listening roots, both pages in the browser. Planted faults: 2 of 2 caught. The full check (660 s) failed on four tests alone: two expected old words, one of them at two widths, and one a shorter `restore-points.md`; corrected and run again, all green: 415 quick checks, 3,815 in the browser.
- **Cold review:** no fault in the rules, seven small findings. Done: notes that said too much or too little. Left: the line in What is new shows from the Gardens on, a little before the tenth K-7 brings the post; and "Quickest" on the three cards keeps times won under the easier rules.

## 0.89.0 (2026-12-28): the other numbers explained
Pick: "1. Four numbers, Everything stronger" of https://claude.ai/artifact/AzePXD8ZuLufwBP7Lrejr4; the words and the look after a first look.
- **A tap on deadwood, study points, K-7s or the echoes on return** opens a list of every source, multiplied line by line to the game's own number, with the upgrades that would raise it. In orbit 10 sources for echoes, 8 for deadwood, 7 for study points; K-7s have 6 at the Long Dark, and their number is plain again once the last one is up. What does nothing yet is not named.
- **Everything stronger,** a line in all of these and in the list for sap, opens what is behind it: 8 sources in orbit. Back returns to the list it came from.
- **Measured:** at 360 by 740 the lists are 427 to 619 px tall, so none scrolls. Each number is at least 64 by 44 px to tap, and no row is taller than before. They follow the game while open; only the words change, so a tap on a line is not lost to a new pulse.
- **Tests:** a new group, `numbers`: the lists match the rules in all 47 test saves, and what can still grow is what raises the number. The first full check failed on ten browser checks: they counted the FAQ, which has a new question, or named a line of 0.84.0 that left What is new. The second passed: 414 quick checks and 3,803 in the browser, 554 s.
- **Rules, balance, saves:** nothing changed but the build number, so there was no place to plant a fault and no cold review.

## 0.88.0 (2026-12-28): no story missed, and its year kept
Pick: "Moments and years (A, B)" of https://claude.ai/artifact/T9xhWwsAdYWzUswUubLdsS.
- **Story moments are noted while time away is played,** every 10 s of it, also for stored time used at once. Before, the game looked once at the end, and what had come and gone by then was lost. In 32 test games with irregular visits 3 missed a moment ("It remembers lying down", "Downhill", "A stranger it knows"), now none. Of up to 68 entries 4 to 7 stood out of order, now 0 or 1. The stories wait for the end of the time away, as before.
- **Ten seconds in place of the minute named in the options:** late on, 240 years can pass within a minute, so a minute still gave "Cause found" a wrong year in 1 of 16 games. Six hours take as long as before, within what this machine varies.
- **The Ship log keeps each story's year** (`S.years`, in steps). A game that goes back once after orbit and then wins turnings had 12 entries in 240 in place of 480: five gifts of the core and seven stories of turnings won. "A second storey" was up to 90 years off in all 32 games. Entries told before this build keep the year they show, because the right one is not known.
- **Saves:** same version. The new entry is written only once a story has been told with this build; in orbit it takes about 600 bytes (4,258 to 4,871), at most 1,600 with every story told. The options said 155, for a bare list; the entry holds each story's name too, so that it can't slip against the log. An older build loads the save, works the years out as before and drops the entry. All 46 older test saves load, are the same to the byte after loading, and show the same years; 0.87.0 reads all of them back from this build. After 2 hours each has the same best sap and section.
- **Tests:** a new group `noted` in the browser, a new fixture `v2-years.json`, the years in the rules and in saves. 24 faults planted in all 24 places, 21 caught; two more are caught by new tests, one is harmless (`tests/README.md`). In the first full check `halts` broke off: it slows the game down by steps that are 10 s long now. The second passed: 414 quick checks, 3,562 in the browser, 567 s.
- **Cold review:** nothing high or medium. Done: three places in `measured.md` told the old rule. Left, as before this build: a story of a turning won meanwhile that was already waiting to be read is still offered once.

## 0.87.0 (2026-12-28): the app and the wide screen
Pick: "1. App and wide screen" of https://claude.ai/artifact/RLuVbPpS2UMEikbGfwHbWV.
- **Three columns from 1,200 px on:** the growths and two columns of the page itself, with the panel beside the picture. Ten pages together, late in the game: 8,973 px at 1,920 wide (15,164 before) and 9,171 at 1,366 (15,165). Empty sides: 13% (42) and none (18). The Log and More keep one column of 720 px. Below 1,200 px every place is the same to the pixel.
- **Back in the app goes one step up:** out of a pop-up with the answer that changes nothing, from a page of More to More, from More and the Log to the page before. From every other page the app goes to the background as before; so it does when the game has stopped, or when time away would be lost.
- **Saves open from the phone's files,** and can be shared to the game: the same question as for a file chosen under More, up to 5 MB, packed or not. No new permission. The app keeps to one window.
- **Tests for the app's own code:** 21, run by GitHub on a simulated Android at every pull request (job `app`), and the app is built there too. 16 of 16 faults planted by hand were caught. The simulated Android is fetched in a step of its own, tried up to four times: at the first run Maven Central answered "too many requests", and no test could begin.
- **The speed test** (48 h away) may take 80 s on GitHub, 40 here as before (owner's pick): two slow machines there took 52 and 47 s, seven before them 22 to 31.
- **Browser tests:** three new groups, `back`, `opened`, `columns`. The first full check found a fault of this build before it went out: a class name taken twice (`two`) made some buttons on phones tighter, and at 360 px with large letters "Return to Selene" was 7 px too wide. The class is `cols` now, and `columns` compares every part of ten pages with and without the columns. Two checks of What is new named 0.82.0, which left the list; they ask for 0.83.0. An older check there failed once on a busy machine, because its game opens a new FAQ question after 4 s of play; time stands still in it now. One in `tabs` gave two tabs 0.3 s to settle, and gives them 1.5 s now. The fourth full check passed in one run on the final code: 412 quick checks and 3,549 in the browser, 592 s.
- **Saves, rules, balance:** nothing changed but the build number, so there was no place to plant a fault and no cold review.

## 0.86.0 (2026-12-28): new things are seen
Picks: "1. Light and one stop" of https://claude.ai/artifact/Woo9T9WuY86nYHiC4T4oC6, and the owner's wish for a yellow outline in place of the amber drop.
- **A ring at a page's tab** until that page is opened, and "New" on the thing itself as long as the page stays open: upgrades, growths, posts, core places, husk upgrades, switches, and the buildings at the site. With visits 64 of 74 such things open while nobody looks, on 7 to 9 pages at a time. The device keeps the list for each slot (`seleneloop.seen.N`), outside the save. What is there when a game is first opened with this build is not new, nor is anything in a stray turning or after the Eddy.
- **The yellow outline** stands round every bowl that can be had now, or that points and K-7s go to; the drop is gone, also the green one on the Eddy's page. The glow inside stays. On the Bark the ring that shows the level is blue-green now, so yellow means one thing.
- **One stop in time away**, when the Long Dark opens for the first time, because the Eddy's switch comes with it and starts off: orbit after 5.82 h in place of 6.87 (visits from 8:00) and 12.85 (from 22:00), if the switch is turned on there. What is left is stored. If the store has no room for it, or automatic buying is off, time runs on as before.
- **Saves, rules, balance:** nothing changed but the build number, so there was no place to plant a fault and no cold review.
- **Tests:** two new groups, `lights` and `farStop`. Five older checks play their absence in a game that has seen the Long Dark, or it would stop there. The full check passed in one run before the merge: 410 quick checks and 3,359 in the browser, 480 s. Four full runs before it each had failures: first the five checks above and two of the notes, then timing gaps in older tests that a busy machine shows (`grafts`, `plumb`, `fresh`, and three places in `tabs`). Each gap was closed in the test, and no check was loosened. The game's code did not change after the first of those runs.

## Notes alone, still 0.85.0 (2026-12-28): new places for the open items
Pick: "Yes, but close nothing", after https://claude.ai/artifact/Gi4tUMjBt1ebXXJtAkGKGk.
- **The roadmap:** steps 1 to 6 hold what is really left, in a new order: new things are seen, the app and the screen, the rest of story and advice, the other numbers explained, upgrades after orbit, checks. Steps 7 to 11 keep their order and get what was missing there. The old steps stand word for word in `roadmap-done.md`.
- **New on it:** nine loose notes, such as no tests for the app's own code, no room for an eleventh page in the bar, and the trial of Act III from 2026-12-24.
- **The 169 finds:** none is without a step any more; 13 more count as built. Nothing was closed.
- **The handover:** feats and the larger unit for sap moved word for word to `measured.md`, so it has room again.
- **Tests:** the one for the finds also refuses a find without a step. The game, its balance and its saves are untouched.

## 0.85.0 (2026-12-28): More becomes a menu
Picks: "1. All behind tiles" of https://claude.ai/artifact/H4fuvvH6QZKuYEmom8aiud; the two new lines after a first look ("Version A").
- **More is a menu of tiles:** Saves, Time, FAQ, Settings, What is new, and App in the app. Late in the game it was 4,000 px long on a phone of 390 px and is 389 now. The tiles say which slot is open, how much time is stored, how many questions are new. Every switch and button of the old page is still there, one tap further in. If the game can't save, the menu itself says so.
- **The FAQ** has a search, and marks what has come during play as New until it is opened, as in Bone and Ash; the tile counts them, and More gets its dot. The first new one opens by itself, and so does the question for the page More was opened from. What is known and read is kept on the device (`seleneloop.faq`), outside the saves. A game already under way, and one that is loaded, brings nothing marked.
- **What is new** no longer unfolds by itself: a dot leads to More, a mark to its tile. Its dot goes once that page is opened.
- **Seven lines** that said "under More" name the page now.
- **Display size:** on the shorter page the button tapped can move when the page ends there.
- **Saves, rules, balance:** nothing changed but the build number.
- **Tests:** 410 and 3,285 browser checks; the new group `pages` has 114. The full check took 518 s; four groups failed in it, each because it still looked for the old page (three for help or saves behind a tile, one for a page long enough to scroll). They were mended and pass; the game's code did not change after that run.

## 0.84.0 (2026-12-28): faster checks, safer saves
Picks: "1. Faster checks, safer saves" of https://claude.ai/artifact/L59BXdbhyHcT6h54jyQPcT; the two new lines after a first look ("Yes, the starred versions").
- **The full check runs side by side:** the four quick test files at once, then 55 groups of browser checks, four at once, each in a process of its own. It took 594 and 658 s here, against 18 to 20 minutes in a row (8 minutes were expected). A group that breaks off, hangs or checks nothing fails the check, and so does one missing from the list.
- **GitHub's tests** run in five jobs side by side, the old saves in four parts. The last job, `tests`, is green only when all of them are, also when one is skipped or cancelled.
- **Keys 1 to 6 and R** right after a standstill of 3 seconds count in the browser, like taps since 0.76.0. Before, 0 of 5 did.
- **The Ember Crown in No studies** says that no study can take a level there.
- **Tests for the code that saves:** a save set aside twice leaves the older damaged one alone; the second safety copy keeps its half hour; a kept game of a later version, or one the rules fail on, is never pushed out. Each planted fault is now caught. The fourth place, `known` when a slot opens, turned out harmless: both ways give the same. A test for a false "Open somewhere else" there is in all the same.
- **Tests:** 410 and 3,157 browser checks. The full check ran twice; one group failed in each run, and each time only the test was at fault: one leaned on old lines of What is new, one tapped before a story pop-up had come, which can take a second. Both were mended, and those groups pass (the second 8 times out of 8).
- **Saves and rules:** unchanged, so there was no place to plant a fault in the rules and no cold review.

## 0.83.0 (2026-12-28): won stray turnings are grey
Owner: "can we grey out or indicated on the challenge buttons too once they grant no more rewards? still clickable, but indicated somehow". Picks: "A. Grey with a check mark" after a first look, and line B for What is new.
- **A turning won** has a grey tab that says "✓ won", "✓ Reward earned" before its reward, and a grey button "Steer in again". The turnings with two parts say "✓ won" beside their name. How often it was won stays on the card.
- **Grey means the lasting reward is hers.** Core memories can still come. Measured with all 23 won, each repeated once: 19 brought 32 to 536 more, 4 brought none (script: `won-turnings/` in the shared folder).
- **Tests:** the grey tab can be read (contrast 4.5 or more), tapped and steered into again. The group for What is new no longer hangs on lines of old builds.
- **Saves and rules:** unchanged, so there was no place to plant a fault and no cold review.

## 0.82.0 (2026-12-28): one card a part for the stray turnings
Owner: "disambiguate the names, or make them Share a card, please", and "it says round 1, done 3 times... that is confusing too". Picks: "1. Tabs and plain names", "A. No rounds, say what is left"; the words and the look after a first look.
- **One card for each part,** with a tab for each of its three turnings: Half, Quarter, None, and under it how often it was won. It opens on the first one not won yet. The three with all five parts share a card too (50, 45, 40%); the pairs keep one each.
- **Twelve plain names,** such as Half the roots and Quarter of the roots. The ids are the same, so nothing won is lost.
- **The word "round" is gone** from all texts about them: "Turnings won: 7 of 23", "Won 3 times".
- **Measured,** list on a phone 411 wide: 2,478 long in place of 4,596 with six won, 5,376 in place of 9,799 with all 23.
- **The first upload to GitHub** (0.80.0) worked on the owner's phone; the file holds the whole save.
- **Cold review:** rules, rewards and saves unchanged. Fixed: the frame round a tab was cut off, a chosen tab went along into another save slot, three help texts were loose, heading levels.
- **Planted faults:** 2 of 2 places, both caught.
- **Tests:** 407 and 3,136 browser checks, all green in one run, 0.81.0 included. New: tabs, their focus, another slot, and that no text there says "round".
- **Saves:** same format and version; the rules are the same.

## 0.81.0 (2026-12-28): weak places later, round 3 harder
Picks: "1. Weak places later, round 3 harder" of https://claude.ai/artifact/95hR3twyEDcWrpCATHzTBn; the words after a first look ("Yes, the starred versions"); "Returns rest there, the button stays" for the turning No memory.
- **The core's button,** and the core that fills itself, keep the Taproot Galleries, the Heartwood and Turnover 4 levels behind the other places. By hand every place is open as before.
- **The last two turnings of round 3,** No studies and No memory, leave nothing of their part (a tenth before).
- **In No memory** a return brings no echoes, so returns by themselves rest there and the hint doesn't advise one. The button stays.
- **Measured:** all 23 turnings 5.85 days always open (6.04), with visits from 8:00, 14:00 and 22:00 6.84, 6.92 and 6.77 (7.03, 7.16, 7.08). Orbit after 5.08 h always open (5.20). Round 3 takes 8.2, 6.2, 4.9, 4.2 and 4.1 h (8.4, 6.4, 5.1, 3.3, 3.3).
- **Close planting and Resin salve** need no change since 0.79.0: without Close planting orbit comes 0.13 h later, and the fight without Resin salve takes 1.10 h in place of 0.58.
- **Cold review:** returns by themselves only cost time in No memory (put to the owner, see the picks); WARDEN's page contradicted itself with no study open (fixed). Left: the Ember Crown's page still says "Every study is finished" in No studies.
- **Planted faults:** 13 of 13 places, 12 caught; the other one, the core's button stopping at a full place, is caught by a new test.
- **Saves:** same format and version. All 46 test saves load; after 8 hours 42 come out the same and 4 are ahead. A game saved inside No studies loses the study levels above 0 there, and what was paid towards the next; at home nothing changes.
- **Tests:** 407 and 3,130 browser checks. In the full run 4 browser checks failed, and only the tests were at fault: three looked for a line of 0.76.0 that What is new no longer shows, and one read the height of Selene's picture 0.15 s after scrolling, before it was drawn (it now waits up to 2 s). Both groups were run again and pass. **Pinned times** moved with the pick.

## 0.80.0 (2026-12-28): save files, up to GitHub, display sizes
Owner's asks: import save files directly, an option to upload to GitHub as in Bone and Ash, and "various resolution options in browser. it's too large now". Pick: "1. Files, GitHub branch, sizes"; the words after a first look ("yes").
- **Load from a file**, with the same comparison as before. All 46 test saves open; a cut-off file, a picture, an empty or too large file and a save from a later version are refused. In the browser **Save as a file**; the app shares one as before.
- **Upload to GitHub** opens GitHub's page for a new file with the save filled in, after a question that says it is public. No token, nothing sent before "Commit changes" there. It goes to the branch `saves`: `main` takes nothing without green tests, and the jobs on GitHub run for `main` alone. Too long a save is copied for pasting. Not tried on GitHub itself.
- **Display size** from 100% to 60%: the Roots page is 1,600 long at 100%, 1,283 at 80%, 966 at 60%. The small text size alone gives 1,562.
- **Cold review:** no way found to lose a save. Done: the size button jumped off the screen when tapped, Selene's picture was cut while scrolling under 100%, the safe edges of phones shrank along, old browsers without zoom, a file chosen while the game stops, two choosers at once, room in the address for signing in, five gaps in the tests.
- **Found by the full check:** a new name on the screen, `PACK`, hid the one of the rules, and the Watch read "Boarder 6 of SEL1:". Renamed; a new test looks for names taken twice.
- **Tests:** 406 and 3,122 browser checks, all green in one run, 0.79.0 included. An earlier run had 2 failures in the new size check alone: stored time brought a line in halfway.
- **Saves:** same format and version; the rules are the same.

## 0.79.0 (2026-12-28): a use for idle upgrades
Pick: "1. Idle upgrades and new order" of https://claude.ai/artifact/C9fUkvAgRwMzWBjqGceCfd; the words after a first look ("Yes, the starred versions").
- **Bark plates and Resin salve** also make the Thorns strike 4% harder a level. **Pod reserve** also makes K-7s grow 5% faster a level, and each K-7 at **the sap lines and the root beds** 4% faster.
- **The switch for the next turning** goes Gardens, Roots, Bark, Grafts, WARDEN in each of the first three rounds.
- **Measured:** all 23 turnings 6.0 days always open (7.8), with visits 7.0, 7.2 and 7.1 (8.8, 9.1, 8.8). Orbit after 5.2 h always open (6.5), 6.9 h with visits from 8:00 (7.4), 12.9 h from 22:00 (12.9). At normal speed all 23 would take 11.7 days (14.9). Sap after orbit at home is the same as before.
- **A longer night:** with visits from 22:00 the hive is won at 3:00, and the first time through the Eddy waits 7.0 h for the next visit. Owner's pick "Allow it when nobody looks in": the limit of 2.1 h counts only waits in which a visit falls, the others may take 7.3 h.
- **Cold review:** nothing high. Done: Move all just before a K-7 stood up gave the faster growth for nothing but taps, so the next one keeps its share of the way; the lines on growing K-7s go once all have grown up; the news waits for the tenth K-7; the check for waits counts a visit that is cut short. Left: progress an old save has beyond the smaller need is dropped once.
- **Planted faults:** 16 of 16 places, 15 caught; the other one, a rounding in Move all, is caught by a new test.
- **Saves:** same format and version. All 46 test saves load, 32 of them come out different after 8 hours, and one is behind then (`v2-tenth`: 1e192.2 in place of 1e192.5). It is ahead after 2 and 6 hours and again from 12 on; its returns fall at other times.
- **Tests:** 403 and 2,678 browser checks. In the full run 8 browser checks failed, and only the tests were at fault: six in `selfRet`, where ten K-7s could grow up before the page was read (the game is halted there now), and one, at both sizes, in `eddy`, which took a line of What is new for the help. Both parts were run again and pass. **Pinned times** moved with the pick.

## 0.78.0 (2026-12-28): twice as fast while in development
Owner's ask: "Cut both the starting and the minimum tick time in half, and note at the end of the roadmap, that it's to be set back to normal when the game is finished", and "apply the same speedup to tessaly too". Long test plays would stall the development.
- **One number, `FAST` = 2** in `rules.js`: the first pulse takes 2.5 s in place of 5, the shortest 0.05 in place of 0.1. On Tessaly buildings, gathering and the fights take half the time, and so does the wait before the landing (5 minutes). Back to 1 at the end: `roadmap.md`, last section.
- **Measured:** orbit after 6.5 h always open (11.2) and 7.4 h with visits from 8:00 (12.5). All 23 stray turnings 7.8 days always open (14.9), with visits 8.8, 9.1 and 8.8 (15.4, 16.0, 15.7). Tessaly from orbit to the finished fifth year 9.8 h (19.6).
- **Not faster, as not picked:** the Watch, the 45 minutes of the chart, and the hint to return in orbit, which still waits for a ring of 10 minutes. The Watch and the chart are why orbit takes a little more than half.
- **The price:** twice as many pulses to work out. Two days away take 22 s here in place of 10 to 12; the limit in the test went from 20 to 40 s with `FAST`.
- **Saves:** same format and version. A building under way keeps its steps left and is done in half the time. All 46 test saves load, and after 8 hours each is further than under 0.77.0.
- **Cold review:** nothing high. Done: a fight on Tessaly could say "0 s left", the drawn beat of the trunk keeps its old limit of 0.1 s, a test for what the ground shows a second. Left: "Quickest" keeps times made at double speed.
- **Planted faults:** 10 of 10 places, 9 caught; the other one, in the wait before the landing, is caught by a new test.
- **Tests:** 400 and 2,664 browser checks. Two earlier runs stopped: once in `act2` at a pop-up that never stood still (not seen again in 7 runs of that part, cause unknown), once in `leaving`, where the page was made anew while the test scrolled; it scrolls in one step now. Four checks in `whatsNew` still expected the old list.
- **Pinned times** moved with the pick, all to about half. The longest wait with visits from 22:00 is 2.03 h, between the hive and the first time through the Eddy, which falls between two visits; the limit is 2.1 h now.

## 0.77.0 (2026-12-28): a ladder that rises
Pick: "3B. Ladder rises, all eight" of https://claude.ai/artifact/5TBUhE2zqsUy1PXN8krDiF; the words after a first look ("Yes, the starred mix").
- **The last eight stray turnings are harder.** Faint hands and Thin findings leave a quarter, Few answers, Faint roots and Sparse wood a fifth, in place of a third. The three with all five parts leave 50, 45 and 40%, in place of 70, 60 and 50%. Rewards are the same. "Half of everything" is called "Struck hardest" now; its id stays `all3`.
- **Measured,** hours each: 9.1, 8.7, 7.2, 6.8, 8.6, 6.9, 15.8 and 31.0, in place of 1.4 to 6.0. All 23 take 14.9 days always open in place of 12.2, and with visits 15.7 in place of 13.0 (three start times). From the fifth turning on visits make no difference.
- **The remainder and All hands** cost 1e15 points and 1e17 echoes for the first level, in place of 1e20 each; every level is still ten times dearer. After three days in orbit with no turning won they stand at 5 and 4 levels, in place of 0 and 1.
- **Found while building:** the prices tried for the options (each level three times dearer) brought a game with all 23 won to the sap ceiling of 1.3e600 after 72 h. As built it stands at 1e555 then, 1e552 before.
- **Saves:** same format and version. Points an older save has paid into The remainder buy their levels on loading; cut to the new price they would have been lost. A turning under way in one of the eight loses the levels above its new share, and its K-7s past it go from the posts to the beds. Halfway through the last one, 3.0 h to go become 16.3.
- **Texts** by Fable: the short lines, rules and flavours, six stories worded so that they stay true for a turning won before, the help.
- **What is new** can hold a line back until orbit now (number 11); Tessaly comes before it.
- **Old saves,** 8 hours each: 34 of 46 the same, 11 a little ahead through the cheaper upgrades, and the one inside a pair behind (1e130 in place of 1e142), as it should be.
- **Planted faults:** 13 of 13 places, 9 caught; the other 4 are caught by a new test. **Cold review:** nothing high; its points on the news and on three untested guards are done. Known and left: "Quickest" keeps times won at the old shares, and the K-7s sent to the beds leave the fullest post first.
- **Tests:** 400 and 2,656 browser checks. The first complete run caught a real fault: inside a turning the new rule for the news read an entry the laid-away game does not have, and the fault bar covered the page. It reads the log now, with a test. Later runs had one check red in `fresh`: on a busy machine the first rings close before it looks, and since 0.75.0 Roots place themselves, so the pulse was at 2.35 s in place of 4.00. It looks without the Heartbeat root now.
- **Pinned times** moved with the pick: Faint hands 3.2 to 9.05 h, Struck all over 1.37 to 6.85; the last one is pinned now, 30.95.

## 0.76.0 (2026-12-27): checks to trust
Pick: "2. Checks to trust" of the options after 0.75.0, https://claude.ai/artifact/UAoPnc9JmLTfMBDCeemb4W.
- **No tap is lost in the browser.** After a standstill of 3 s the game asks whose the slot is, and the first tap did nothing meanwhile (0 of 5 tries opened a page). It now counts once the answer is there. Several taps meanwhile count as the last one alone, none reaches under a pop-up that has come since, and none acts once another tab has the slot. The Android app never had the fault.
- **Tests before a merge:** `.github/workflows/tests.yml` runs the quick tests for every pull request; until now a merge published the game within 75 s without one. The rule that makes GitHub refuse a merge without them is `.github/rulesets/tests-before-merge.json`; the owner sets it.
- **Old saves, compared:** `tools/oldsaves.js <commit>` plays all 46 test saves on for 8 hours under two sets of rules and lists each that differs. GitHub runs it when the rules changed. It fails only when a save no longer loads.
- **The longest wait:** a test holds that on the way to orbit something new comes at least every 2 h, feats left out, for four ways of playing. Measured 1.4 to 1.9 h. Under the rules of 0.74.0 it fails, as it should: 9.18 h for visits from 22:00.
- **Two gaps in the tests about saves** are closed: what was set aside before can't be read, and another slot that can't be read. Both planted faults are caught now.
- **The group about two tabs** no longer hangs on fixed waits. Its 30 s halt is explained: when one tab saves in the moment another opens, both stop and say "Play here instead". Nothing is lost by it.
- **Saves, rules, balance:** nothing changed but the build number; no pinned time moved.
- **Tests:** 399 and 2,644 browser checks. The complete run had 2 browser checks red, in `whatsNew`: they still expected the news of 0.71.0, which has left the list, and no open line in this build. Corrected, and that group alone run again, green.
- **Planted faults:** the rules have no new place for one. In the code of the tap, 4 were planted by hand: 3 caught, and the fourth was a question asked twice, which is gone.

## 0.75.0 (2026-12-27): switches that turn themselves on
Pick: "1. Switches turn themselves on" of the options for what is left of steps 4 to 6, https://claude.ai/artifact/Ffvi5X2g54Kpk8joyoZKa7; the words after a first look.
- **Seven switches turn themselves on in the pulse they open in:** Roots, deadwood, moving on from study to study, sharing out K-7s, returns, echoes, husks. Once for each game: one turned off stays off, through returns, the Eddy and a reload. In a stray turning those the core brings along stand as at home, and the others turn themselves on there. The Eddy's switch and the one for the next turning start off as before.
- **"Return by itself" turned on by hand** turns on "Spend by itself" for echoes as well. Returns without echoes made less sap than no returns.
- **The four pop-ups about new switches are gone;** What is new says it. Nine story texts have new words by Fable (the starred mix).
- **Measured,** visits of 10 minutes every 3 hours, six start times: orbit after 15.4 h on average in place of 20.1. Always open 11.2 h as before. A visitor of 3 minutes reaches orbit after 13.35 h in place of 27.87.
- **Found while building:** a return in the very pulse its switch came left the Echo root empty, so the first return brought less and the kindling came 0.15 h later. It waits a pulse now.
- **Good to know:** a game always open has enough rings at the tenth K-7, so the first return follows its story at once.
- **Saves:** no new entry, the same format and version. Games under way keep their switches as they were.
- **Balance:** no number changed. The pinned times with visits moved with the pick, listed in `pacing.test.js`; no pinned time always open moved.
- **Tests:** new ones for every switch, for older saves, the Eddy, the turnings and the pages; 394 and 2,629 browser checks, green in the second complete run. The first stopped because three groups (`fresh`, `grafts`, `chart`) still expected switches that start off.
- **Planted faults:** 9 possible, all caught.
- **Cold review:** no wrong rule. Fixed: the news forgot that the switch for the next turning starts off; a very old game with the echo switch turned off early gets it back turned on, and the note says so now.

## 0.74.0 (2026-12-27): the wait shown, one store, no holding
Pick: "1. All four" of the options for the owner's four points, https://claude.ai/artifact/UgygFsv6XH8nSCUjWoERZr; the words and the look after a first look.
- **The wait before the landing** stands in the bar at the top, "Tessaly: the way down opens", with the minutes left (`seedsLeft`). It was there before, 10 minutes after orbit, and nothing said so.
- **Tessaly** is the last button of the bottom bar, the tenth, once the way down is open. Buttons are then 36 to 39 pixels wide in place of 40 to 43, every name fits, and the bar keeps its height.
- **One store of stored time** for the normal game and the turnings. It goes along into a turning, on into the next one, and home again. Before, each had its own: with 10 h at home and 5 in a turning, a held turning kept its 5, and the next turning by itself began with 0.
- **No holding a turning.** The way out is orbit or giving it up. "Call the core home" and "Send the core again" are gone.
- **Saves:** the same format, ids and version. A save with a turning on hold opens inside it, and the two stores become one, up to 48 hours; a store that is larger already is kept. All test saves load as before.
- **Balance:** no number changed, no pinned time moved.
- **Tests:** new ones for the one store, the wait and the ten buttons; 388 and 2,624 browser checks, green in the seventh complete run. The six before it failed on one or two browser checks or stopped halfway; no fault was found in the game. **Shown and repaired:** a test save with a turning on hold now opens inside it; "halls wait for the fourth year" looked after the site had gone on; "every picture is there", open since 0.73.0, failed once a picture had begun to move (15 of 15 on a loaded machine, 0 of 15 after); "at 5 four fifths come from the store", open since 0.73.0, and most likely "two wins" met a page that had stood still for 3 to 4 s (`awake`; both pass with such a pause now). **Open:** two halts, in `outgrown` and `autos`, perhaps a lost tap, which could not be brought about; a tap on a tab that opened nothing now comes again. The check for the width of a button counts the buttons there are.
- **Planted faults:** 9 possible, all caught.
- **Cold review:** no stored time lost or doubled, no old save that loads wrongly. Fixed: a dot led to a list with nothing new for whoever has not reached the section, so it now waits, and the list stays folded. WARDEN's "It can be called home at any pulse" in the story `trials` has new words by Fable (owner's pick).

## 0.73.0 (2026-12-27): all about sap
Pick: "1. All about sap" of the options for the last part of step 4, https://claude.ai/artifact/3wshF7K7RoNCGymkPVf4zU; the words and the look after a first look.
- **A tap on the sap number** at the top opens a page with every source of sap, multiplied line by line to the sap made a second, then what feeds the growths, then the upgrades that can still grow, page by page. It follows the game while it is open. What does nothing yet is not named.
- **Measured** on 0.72.0: 6 sources when the Heartwood opens, 8 at the Ember Crown, 13 in orbit. They multiply to the game's own number in all test saves, and a test holds that. In orbit 6 of 44 upgrades can still grow. The header keeps its size to the pixel at four screen sizes.
- **Found on the way:** in the browser the first tap after a standstill of 3 s is ignored (5 of 5 after 3.5 s, 0 of 5 after 2 s). In the roadmap, step 4, beside the hidden wait before the landing.
- **Tests:** a new group, `sources`; 386 and 2,626 browser checks, green in one complete run. The three before it failed on one or two checks each: the sap number of a new game was too narrow to tap (fixed), a new check did not wait for the page (fixed); the speeds of stored time and a picture in the Log failed once each and passed alone, cause open.
- **Rules, balance, saves:** no change, so no planted faults and no cold review.

## 0.72.0 (2026-12-27): stored time and Pause in reach, and volume
Picks: "1. Both over Selene, on every page", a volume slider each for sounds and music (owner's words), and the look; the words after a first look.
- **"Use stored"** over Selene opens the slider, and **Pause** is one tap, on every page and when it is scrolled. Before, the slider was under More alone and Pause took two taps on a scrolled page.
- **Time away used at once** has a Pause too, from 5 minutes on. What is left goes into the store up to its 48 hours; what has no room is played, so nothing is lost. A full store shows no Pause for time away.
- **Volume** under More, from 10 to 100% in steps of 10, shown while Sounds or Music is on. Sounds start at 100, their loudness until now, and can only get quieter, as louder would distort. Music starts at 50, its loudness until now. Letting go of the slider for sounds plays one. Nobody has listened to it yet.
- **Tests:** new ones in `halts`, `sounds` and `music`; 386 and 2,570 browser checks, green in one complete run. The three complete runs before it stopped: a check looked for the old label; a page was not there after a reload (not seen again in over 100 reloads, cause open); a tap left out after a standstill of 3 s, which `panels` now repeats.
- **Rules, balance, saves:** no change, so no planted faults and no cold review. The volume is kept with the options of the device.

## 0.71.0 (2026-12-27): the switches choose better
Pick: "1. The switches choose better" of the options for step 5, https://claude.ai/artifact/3SWxzXY7FrDTvfJMHpoiDq; the words after a first look.
- **Roots that place themselves** fill the Sapwood and Deep root last (`late`, `rootKey`). **K-7s that share themselves out** keep the sap lines and the root beds 4 behind the other posts (`BEHIND`). **Husks that spend themselves** go to Thorn hooks first, about nine levels ahead (`HOOK_FIRST`). A chosen post, Like last return and Like last life are as before. Anyone who follows the last life or has all K-7s at posts keeps that layout; Move all lays the K-7s out anew.
- **Measured,** orbit from the start: always open 16.45 to 11.21 h, by hand 18.67 to 15.11, over six start times with looks 6.5 h sooner on average.
- **What got slower:** the Heartwood, by 0.06 to 0.08 h with looks of 3 and 10 minutes and 0.25 h with 2. Sap a day after orbit is 1e255 in place of 1e257, as the sap posts end with 18 K-7s in place of 20. By hand and always open she goes through the Eddy four times in place of three.
- **Cold review:** no wrong rule. Fixed: the dot on Watch stayed lit 56% of the time, as husks are now kept for the next hook; the first news line promised a shorter way, untrue before the Heartwood; three texts still told the old order.
- **Tests:** 386 and 2,555 browser checks. Three of them asked for old wording and were set to the new texts. "At normal speed nothing is used" failed twice on a slow machine: it counted the seconds its own pictures took. It now starts its clock after them.
- **Rules and balance:** the three orders alone. Nearly every pinned time from the Bark on moved with the pick, listed in `pacing.test.js`. **Saves:** no change.
- **Planted faults:** 18, 15 caught. One has a new test (two strengths at the same price), two change nothing (`tests/README.md`, known).

## 0.70.0 (2026-12-27): stored time that stops
Pick: "1. Stop at something new", https://claude.ai/artifact/D4KW4F6uHKs2inNEpJgc4r, with a pause button and a slider (owner, same day); the texts and the look after a first look.
- **Stored time stops** when a section opens for the first time ever, and when returns open for the first time, at once and at a speed. What is left stays stored. Switches that come then would stay off for the rest of it.
- **Measured,** most sap in one life after 8 stored hours, all at once / as built: from the Heartwood 1e59 / 1e125, the Ember Crown 1e176 / 1e217, the Long Current 1e181 / 1e238, with 4 or 5 stops. From the Long Dark on at most 50 times more, with 1 to 3 stops. Starting as returns open it is less, 1e164 / 1e142: the Eddy comes sooner. After the Eddy a section stops nothing again: 2 stops in place of 8 for nearly the same sap.
- **It runs on** in a stray turning, while automatic buying is off, and for time away used at once.
- **A slider** under More: how much is used at once, by 30 minutes. **Pause:** a button while stored time is used at once; at a speed the button for 1x turns into it.
- **Closed while stored time is used at once,** the rest is stored again. Before, it ran on at the next start.
- **Cold review:** 1 high, 3 middling and 3 small findings, all fixed: a turning won stopped stored time at home as if something had opened; stopping with a very full store lost what was over 72 hours; closing in between lost the stop; stored time asked for while time away is played now waits its turn.
- **Rules:** stored time alone. **Balance:** no change, no pinned time moved. **Saves:** the same format and ids; loading allows up to 120 stored hours in place of 72, so that nothing put back is lost. New time still stops at 48.
- **Planted faults:** 18, 17 caught; the last one, a stop told at normal speed, has a new test.
- **Tests:** a new group, `halts`. The check of the list of what is new takes the oldest build from the list itself. "The return switch" failed once on a busy machine and passed alone and in the next full run.

## 0.69.0 (2026-12-27): the way ahead
Pick: "1. The way ahead" of the options for step 4, https://claude.ai/artifact/G5BSYsWkWzup6D1s5ht6EP; the texts and the look after a first look.
- **A time below the bar at the top:** how long the next goal takes if nothing is changed. The game plays a copy of itself ahead, up to 6 hours. In test games it was right within 20% in 319 of 352 looks. With no end in sight the line names the pages where something waits for a tap.
- **A tap on the bar** shows the goal, its time, what takes longest or is still missing, what waits for a tap and which switches are off. A tap on a line opens its page.
- **The report after time away** ends with the same.
- **The bar is 23 to 27 px taller** on a phone held upright; beside the numbers the time stands in the goal's own line.
- **What it costs:** 0.09 to 0.49 s of work for an hour ahead on Claude's machine, done once and then counted down. No phone was measured.
- **Tests:** a new group, `ahead`. An older check, "nothing moves on at home", failed once in the full check: it counted the seconds at home before the turning began. It now counts from the moment the turning begins; the game was right.
- **Rules, balance and saves:** no change.

## 0.68.0 (2026-12-27): music
Pick: "A. A long loop with rests", with long loop 1, https://claude.ai/artifact/TCtgW2BkEsz8pXe5hEJGFg; the lines after a first look.
- **Music** with a switch of its own under Options, off at first: one loop of 2 min 14, two rounds, then five quiet minutes. Calm minimal techno with plucked notes, leaves and drops. It fades in and out over 4 s, and stops while the game is out of sight. The music of other apps goes on beside it.
- **How loud:** in its loudest moment 12 dB under the sounds on a small speaker, about 5 dB on headphones. Worked out; no phone was measured.
- **What it costs:** 1.6 MB, fetched only once it is switched on (the Android app carries it), 47 MB of memory while on, 1.7% of a processor core on Claude's machine while it plays. It plays 47% of the time.
- **Made** on the owner's PC with Stable Audio 3.0 Medium.
- **Rules, balance and saves:** no change. The device settings hold one new entry, `music`.

## 0.67.0 (2026-12-27): more sound
Pick: "A. Great moments and quiet rings" of the options for step 3, with other sounds, https://claude.ai/artifact/UDTGcz4iG7M5LJZizD7RkH; the lines after a first look.
- **Four new sounds:** a ground won on the Watch, every tenth step of the fire, a time through the Eddy, and a ring that closes once nothing has sounded for ten minutes. A story pop-up or a return by hand in the same moment is heard in their place. What came in time away stays silent, and so do returns she makes by herself.
- **All seven sounds are new and organic:** branches, a campfire, a breath through a hollow tree, a drop in a forest pool, a tree that lies down in leaves, a leaf that unfolds, a seed pod. The first set rang too much like metal (owner). Made on the owner's PC with Stable Audio 3.0 Medium; takes picked by ear, https://claude.ai/artifact/TCtgW2BkEsz8pXe5hEJGFg. The share of the higher tones that hum on fell from 93% to under 1% for a won ground, 67% to under 1% for the fire, 60% to 1% for a story.
- **Return and story** no longer lie below what a small speaker plays. Worked out for one that ends at 500 Hz: a return 10 dB louder than in 0.66.0, a story 6. No phone was measured.
- **On the way to orbit,** always open: 134 sounds in place of 73, the longest silence 21 minutes in place of 78 (test games with the candidate rules, before the build).
- **Size:** seven files, 101 KB together, 51 before.
- **Tests:** the check that failed once in 0.66.0, "a return that brings a story moment", had a gap in its timing: a look of the game between two steps told the story first. Closed; the game was right.
- **Rules, balance and saves:** no change.

## 0.66.0 (2026-12-27): healed wood and quiet news
Pick: "A. Healed wood and quiet news" of the options for step 2, https://claude.ai/artifact/NM4AZS7TAQUoxviR5uvEft; the lines and the pictures after a first look.
- **The Shattered Bark** shows healed wood while the hull holds, on its card in the Log and on its page, with the picture the story "The hull holds" already had. The hull is open for only 0.7 of the 15.6 hours the card is there on the way to orbit, always open, and 0.8 of 27.2 with visits of 10 minutes. The Eddy opens the wounds again, and the pictures with them. The words on the page got a dark shade.
- **What is new:** a list at the top of More with the newest five builds, one to three short lines each, and a dot on More after an update until it has been opened. No pop-up. A line about a section not reached yet stays out of sight.
- **Already repaired,** still on the roadmap by mistake: the help on the lights and the Plumb root's texts (0.55.0), the falls of the Thorns and the Long Current in a turning (0.49.0), "Said first" (0.62.0). Checked again on 0.65.0; no fall can be lost any more, because in all 23 turnings the Watch is still closed at the first time through the Eddy.
- **Rules, balance, pace and saves:** no change. The device settings hold one new entry, `news`.

## 0.65.0 (2026-12-27): story and advice
Picks: "A. All of it" of the options for step 1, https://claude.ai/artifact/XvSFy3HPGi364H6SA5y284; the pop-up and the lines after a first look.
- **When to return:** on the way to orbit the advice comes as soon as the button is lit, and names Return by itself while it is off. Hours to orbit for who follows it, 0.64.0 first: always open 20.4 and 16.5; visits of 10 minutes 36.1 and 28.0, 45.0 and 28.0, 44.5 and 37.0; of 5 minutes 47.5 and 42.9. Two stray turnings, always open and with visits, came 4 to 11 h sooner too. In orbit the hint on slow rings stays, and under ward-lock there is none.
- **Move on by itself:** the page says what it is worth while it is off. Off, visits of 10 minutes take 8 to 15 h longer with the cheapest study picked anew all through each visit, 24 h with one study kept until it is full.
- **Moments told before orbit,** 12 games with visits (by hand, by the advice, by themselves): "An unexpected yield" 12, "A question of number" 12, "Cause found" 10. The first two also come from the second and third return on once the Ember Crown is open, the last after one return.
- **She grows more slowly:** full size at 235 core memories in place of 110. "More of her" and "Like a bud" never came in the same moment in these 12 games; in 0.64.0 they did in 10 of 16.
- **A pile of stories is one pop-up:** from three on a list, read in order, one by one or later. Up to 17 opened in a row before. Those put off are marked New in the Ship log, with a button that leads to the first.
- **No story is lost when the app closes:** each slot keeps the unread ones beside the save (`seleneloop.tales.N`), and they come again.
- **Settled:** the app keeps updating by allowing it on the owner's phone, done only once an update is refused; no code change. Updates install clean (owner), so that part of the phone test is done. Google's free account takes new app names only.
- **Balance and save:** no change. One pinned bot time moved with the advice: the bot that follows it reaches the Ember Crown after 6.33 h in place of 6.93.
- **Cold review:** nothing high, 2 medium, 11 low. Fixed: "Cause found" waited for six returns more after a late "An unexpected yield", now three; the Log's dot could light with nothing new to find; the list of stories came before the report on time away; a story counted as read behind the bottom bar; the order after a reopening; an earlier state of the same game lost its marks; "It remembers lying down" could follow "Cause found"; the help ignored the ward-lock. **Different from the options:** who has heard "Like a bud" keeps seeing her full-grown, so the picture never contradicts it.
- **Planted faults:** 5, 4 caught, the other is the known harmless one at `SLOW_MS`.

## Notes alone, still 0.64.0 (2026-12-27): a place for every open item
Pick: "Yes, all as proposed", after https://claude.ai/artifact/Q8C9KbPpe4oGUCj6xFep6s.
- **The roadmap** holds only what is open: two things for the owner, six steps before the story goes on, then the five story beats in the owner's order. All 169 finds from other games have a place. The old roadmap moved word for word to `roadmap-done.md`.
- **New on it:** registering the app with Google (worldwide from January 2027), and loose items from the cold reviews and the ideas document.
- **Closed,** with their numbers under "Looked at and dropped": seven items and 25 finds.
- **Measured on 0.64.0** with 21 test games: two of WARDEN's moments are never told before orbit with returns by hand and visits, she is full-grown in one moment with returns by themselves, and the hint when to return costs up to 11 h.
- **The handover:** "Stored time" moved word for word to `measured.md`; 33,700 characters in place of 34,995.
- **Tests:** one new, so that no find can get lost. The game, its balance and its saves are untouched.

## 0.64.0 (2026-12-26): pictures and true words
Picks: "Pictures and true words", option 1 of the options after 0.63.0; "Pictures, and the marked texts" after a first look (texts by Fable, pictures already in the game).
- **The Log:** the Shattered Bark and the Ember Crown have a picture too, the last two sections without one. The tree there carries as many flames as the fire has steps.
- **Stories:** 14 more show a picture, 31 of 94 in all: the Galleries, the Bark, the healed hull, WARDEN, the Gardens, the first return, the Ember Crown, the lit tree, the kindling, "A stranger it knows", "A second storey", All hands, the Plumb root and The remainder.
- **Rewards for Grafts:** 12 texts promised more levels to "the memories of sap, echoes, study points and the fire", though there are two for sap and two for the fire since 0.63.0. They now name the four that get them: Sweeter sap, Louder echoes, Shared thought and Warm hands.
- **"A second storey":** true in games long in orbit too, where All hands hangs higher. It is told at home alone, so a game that was inside a stray turning when it came doesn't hear it there and again at home. Whoever has heard it inside one in 0.63.0 still does.
- **Balance, pace, save:** no change.
- **Measured for the options:** the Eddy sooner in the stray turnings gains nothing since 0.63.0 (21.0 and 20.8 days with and without). With all 23 won, sap reaches its ceiling after five days at home; on 0.62.1 it took more than nine.
- **Cold review:** nothing high, 1 medium, 4 low. Fixed: on the card in the Log the first flames lay behind the shade and the title, or outside the frame on a wide screen; the single-file copy would have grown by about 180 KB, now by 18; a sentence in these notes. Left: the card of the Shattered Bark keeps the open wound once the hull holds, as the Bark page does.
- **Planted faults:** the changed lines of the rules have no place for one.
- **Tests:** an older browser check failed by timing in one full run ("Away for 8 h 30 min" in place of 27): on a busy machine the page really stood still for 3 s, asked whose the slot is, and two absences became one. Nothing is lost in the game. The check now waits for the first one.

## 0.63.0 (2026-12-26): five new memories
Picks: "Five new memories", option 1 of the options after 0.62.1; "Picture, all texts A" after a first look (texts by Fable, picture from the owner's painting); "Ten times cheaper" once the check had shown a delay.
- **The memories:** Clean cuts (deadwood), Close planting (growths made by growths), Banked beds (K-7 speed), Guarded coals (the fire), Level decks (all sap). One opens with each section of Act II and stays open. Twelve levels each, up to ×3; the first costs 1e10, 1e11, 1e12, 1e13 and 1e14 echoes, each further level 3.5 times more.
- **The page:** a second storey with five bowls from the Long Current on (13 at home, 14 from orbit on). The Ember page lists Guarded coals. The story "A second storey" tells of it once, and All hands is no longer called the ninth memory.
- **Pace,** hours from the start to orbit, 0.62.1 first: always open with returns by themselves 17.1 and 16.6; looks of 10 minutes with returns by themselves 26.0 and 26.0 (4 starts); returns by hand with looks of 2 to 8 minutes 45.1 and 45.4 (18 games). At the prices first picked the last were at 46.0, so the owner picked cheaper ones.
- **Pinned bot times,** moved with the picks: always open to Tessaly 18.32 to 17.92 h, orbit 9.91 to 9.51 h after the kindling (7.74 to 7.37 with returns by themselves); looks of 10 minutes 20 to 19.78, of 3 minutes 24.25 to 30.35 (this one start misses an evening and waits for the morning); returns by themselves, looks of 10 minutes 27.8 to 25.82, of 3 minutes 27.8 to 27.9; with the Eddy by itself 25.92 to 25.82; the first round of Gardens 17.7 to 17.18, Grafts 21.63 to 21, Roots 26.62 to 25.81, the second of Gardens 22.37 to 21.75, the third 39.91 to 39.32.
- **Save:** version as before. A memory is in it only from its first level on: all 45 older test saves are written exactly as in 0.62.1, and the fullest site with all five full takes 9,592 characters in place of 9,518. One new test save, `v2-storey.json`.
- **Cold review:** nothing high, 2 medium, 7 low. Fixed: the help said "twelve levels each" inside turnings that allow fewer; the Ember page could keep the name of a feed that had gone; `README.md`, two comments, two gaps in the browser checks. Left for the owner: the rewards for Grafts won promise more levels to "the memories of sap and the fire", which are two each now, and only Sweeter sap and Warm hands get them; games long in orbit read "above the pods it knows", though All hands hangs higher; a game met inside a turning hears the story there and again at home, as with older ones.
- **Planted faults:** 41, all caught.

## 0.62.1 (2026-12-26): two open tabs, and a mark in each save
Pick: "Tabs and mark", option 1 of the options for the small technical repairs after 0.62.0.
- **Two open tabs on one slot:** a tab that stood still for 3 s or more could wake up, still read the old save and write it over the newer game of the other tab. It now asks the browser which tab the slot belongs to before it plays or saves (Web Locks). Without locks it waits 1.5 s for the messages on their way. The Android app has only one page and never asks.
- **Measured** with one tab held up on purpose: the newer game was lost in 8 of 16 tries in 0.62.0, in 3 of 16 with the wait alone, and in 0 of 12 with the repair as built, half of them on a busy computer.
- **A mark in each save:** `by`, the version that wrote it. It changes nothing in the game, and loading drops it.
- **Save:** 14 characters more, 9,532 in place of 9,518 for the fullest site. All 45 test saves load to the same game as in 0.62.0, and 0.61.0, 0.55.0, 0.45.0, 0.30.0 and 0.20.0 treat them alike with and without the mark. The save version stays 9.
- **Closed without a change:** wildlife that learns up to 90% (20.2 h in place of 20.0 with the Thorns shared out evenly, 88.6 in place of 50.8 all on one way), and a newly opened root going to its old place at once (orbit at most 11 minutes sooner).
- **Left as it is:** a standstill under 3 s is not asked about. Leaving the page right after a longer one skips its last save, at most about 15 s of taps. A browser without locks takes no taps for the 1.5 s it waits.
- **Cold review:** nothing high. Fixed: an answer from before a second standstill was trusted; a game that stopped with an error while a question was open stood still until a reload. Both have a test now.
- **Planted faults:** the changed lines of the rules have no place for one.
- **Balance and pace:** no change.

## 0.62.0 (2026-12-26): the whole site on Tessaly
Pick: "The whole site, with the likeness", parts A, B, C, E and F of the options after 0.61.0. Texts by Fable and the pictures, after a first look.
- **Years three to five:** room for 50 of a kind and 60 fights in all. Year three opens nurseries (everything grows quicker), year four halls (more forage, crystals and wood). Prices and the wildlife grow more slowly from the third year on, or the site would have taken about 190 h.
- **Pace, hours to the end of year 1 to 5:** always open 1.8, 4.2, 8.3, 13.7 and 20.0; visits of 10 minutes 4.7, 10.0, 15.8, 21.8 and 28.2; visits of 3 minutes 8.7, 15.4, 20.0, 27.1 and 33.4. A site finished in 0.61.0 goes on where it stands, 15.8 h more always open. The first two years are as they were, and no pinned bot time moved.
- **Footholds:** 20 steps in place of 8, 210 in place of 36.
- **The likeness:** WARDEN compares the wildlife with the boarders and leaves the question open. Seven new story moments, a new ending for "Empty rooms, kept", four pictures. The sleepers sleep on.
- **Ship log:** "Said first" showed year 480 where it belongs in 240. Repaired, also in older saves. The core's gifts can still show a wrong year: they can be told in 240 or in 480, and the save does not hold which.
- **`README.md`** says "you" no more.
- **Cold review:** 3 middling and 4 small findings. Fixed: a story that told the last fight and the last row in the wrong order, "Said first" for games whose core already keeps the fire (there year 480 is right), two story moments no test held to their year, a restore note, the order of the hive's finds. Left: whoever finished the site in 0.61.0 has read "Empty rooms, kept" and gets no pop-up for the third year; the dot, the bar and the page say it.
- **Save:** version 9 for a site past its second year; every other game is written as before. The same landed game takes 9,267 characters in place of 9,213, for the two new kinds. Every older fixture still loads as before.
- **Planted faults:** 38, 37 caught, the other is the known harmless one in `logYears`.
- **Tests:** six older browser checks failed by timing on a slow machine, four of them seen in 0.61.0 as well: the Eddy went by itself, a game was still working out its time away, or a pulse or a story came in between. All repaired, and the sounds are checked alone.

## 0.61.0 (2026-12-26): nobody says "you"
Pick: "Yes, all of them", after a first look at 211 texts. Story texts by Fable.
- **The voice:** no text in the game speaks to a "you": 65 story moments, 37 feats, turnings and posts, 121 places in the help, pages and pop-ups. Selene feels, WARDEN thinks, the K-7s work, and after the kindling the one that remembers is Tally.
- **Four new moments for Tally,** at home, after the first turning: "A stranger it knows", "It remembers lying down", "Cause found", "Said first". A game that is past one of them may not hear it.
- **From the cold review of 0.60.0:** the last gift no longer says "nothing new", the second landing speaks of no homes that may not have stood, the help says that only steps past her furthest set footholds, and that stores and wells also bring wood.
- **Rules, balance, saves:** nothing moved; four new story ids in the log.
- **Cold review:** 3 medium and 7 low findings. Fixed: an entry of WARDEN’s that could open and close in the same look, moments told long after what they tell of, a page naming a button that was not there, two checks that could no longer fail, a gap in the new test, "Keep my game". Left: the Ship log can give "Said first" the year of the entry before it, as with the gifts; `README.md`.
- **Planted faults:** 6, all caught.
- **Tests:** two new ones, one of them over every text; the browser checks follow the new words.

## 0.60.0 (2026-12-26): the landing on Tessaly
Picks: "First two years, guard and learning", with a hearth tree as the core of the site, and "Tally, landing first". Texts by Fable and the pictures, each with the owner's yes.
- **The site:** ten minutes into orbit the houses fold into seeds, and a third button at the top leads to Tessaly. She lands at the coast, the river or the high ground, none stronger than another. K-7s gather forage and, from year two, crystals, Selene sends her wood. The hearth tree comes first, then homes, stores, hedges and wells, 10 of each in the first year and 20 in the second. Five of a kind attune it: from then on it plants itself.
- **The guard:** the wildlife comes 12 times a year. The Thorns always hold. It learns the way they stand and takes up to 80% off it, so sharing out evenly works best.
- **The Eddy takes the site.** Attuned kinds stay, and each quarter of a year past her furthest sets footholds: 1, 2, 3 and so on, for five places at +30% a level.
- **Pace:** both years 4.07 h always open, about 10 h with visits of 10 minutes, about 16 h with 3. No pinned bot time moved. A trip through the Eddy on the way makes it 4.41 to 5.44 h.
- **Tally:** the K-7 that remembers gives its name at the kindling. The new texts speak to no "you"; the older ones follow in the next push.
- **Save:** version 8 once she has landed, with 488 more characters on about 8,300 for a full site. All other games are written as before, and every older save loads.
- **Cold review:** 4 middling and 5 small findings. Fixed: a reload shortened a building under way, the first ten wells counted for no step, "nothing new" in the Eddy's question, page and help, older help that left out the ground, "it has met nothing" after it had. Left for the next push, because the texts are approved as they stand: three help lines and two story lines, see the roadmap.
- **Planted faults:** 48, 39 caught. Seven more are caught by new tests, two are harmless (`tests/README.md`).

## 0.59.0 (2026-12-26): quick trips through the Eddy gain nothing
Pick: "Close the Eddy gap alone", option 3 of the options after 0.58.0. Texts by Fable, "A. Plain".
- **The rule:** until she has reached Tessaly, only the first time through the Eddy sets core memories at any step. After that the core sets them only when the page names a good time: 3 steps past her furthest, never before step 9, or at any step while only times through keep her from Tessaly. Going in sooner sets none, and her furthest step stays where it was. After Tessaly nothing changes.
- **Why:** every trip was paid whole. 82 quick ones brought 148,099 core memories and 1e543 sap at orbit, where normal play has 243 and 1e230, and the ceiling a day later.
- **Pace:** no pinned bot time moved. Orbit 16.82 h always open and 27.93 with looks from 8:00, as before. In the stray turnings too: 82 quick trips brought 257,647 core memories home from "all five at 70%", now 678, as in normal play.
- **Who goes in too early** is told so on the page, in the question before it and in the help. A test player who went at every new step all the same never reached orbit in 60 h.
- **Core memories already earned stay,** however they were earned.
- **Save:** no new entry and no new version.
- **Cold review:** 1 medium and 4 low findings. Fixed: a save from the wintering days (0.24 to 0.26) got nothing for its first time through; the Eddy's page and the help called a step her furthest after a trip that set nothing had gone past it; the Ember page promised core memories at any time; the handover contradicted itself. Left: the count towards the seven gifts follows the furthest step that set core memories, and catches up with the next one that does.
- **Planted faults:** 6, all caught.
- **Tests:** two browser checks for the sounds failed by chance of timing, also possible in 0.58.0. A feat could sound before the return they wait for; repaired.

## 0.58.0 (2026-12-26): the first sounds
Pick: first sounds, made with a sound model on the owner's computer, "Living wood", "take three on all", with a switch that is off at first. First look of the words: "A. Plain".
- **Three sounds:** a creak of old wood for a return made by hand, a low bowl for a story moment that pops up, a seed pod for a feat. Returns she makes by herself, pulse rings, the Eddy and feats met while away stay silent, and so do story moments that go into the log alone.
- **Never two at once:** a return comes before a story moment, that before a feat, and what is asked for while one sounds is left out.
- **The switch** is under More, off at first, for this device and all slots. Off, nothing is fetched. No new app permission and no outside address; the files are in the offline list and in the app.
- **Evened:** the greatest momentary loudness of the three was 10.3 LU apart in the drafts and is 0.7 now, peaks at -3 dB or under. 51 KB together.
- **Battery:** the browser's sound part rests between two sounds.
- **Not heard on a phone yet.**
- **Rules, balance, pace and saves:** no change. The choice is a new entry, `sound`, in the options of the device.

## 0.57.0 (2026-12-26): Roots place themselves sooner, and the Eddy by itself on the way to Tessaly
Pick: "Roots switch and the Eddy", option 3 of the options after 0.56.0. Texts by Fable, "Version A, plain". It makes two exceptions to rules of the owner: Roots do not wait for the next section, and the Eddy need not be the player's choice.
- **The switch for Roots comes with the Taproot Galleries** in the normal game, off at first. Before, it came with the Shattered Bark. In a stray turning it still does, or comes along with Roots won.
- **The Eddy by itself:** from the Long Dark on, its page has a switch, off at first. On, the Eddy takes her as soon as the page names a good time, also while the player is away, and the core memories place themselves evenly. Once she has reached Tessaly the switch is gone, and going back is the player's choice alone.
- **Pace, orbit in a new game:** 28.2 h with visits in place of 30.9 with the Roots switch alone and 31.5 in 0.56.0 (average of seven bot runs). Always open 16.8, as before.
- **Pinned bot times that moved with the pick,** all with looks of 10 minutes: the Heartwood 4 to 2.82 h, the gardens 7.08 to 4.92, the Ember Crown 11.4 to 9.67. New: orbit with the Eddy by itself, 25.92 h with looks of 10 and of 3 minutes from 8:00.
- **Story:** "The Taproot Galleries" names the switch for Roots in place of "The Shattered Bark", and "Where the stars keep still" the one for the Eddy. In a stray turning, and once Tessaly has been reached, both read as before.
- **Told once:** a game that had heard of either moment before this build gets a short word about the new switch, in the words of the approved texts.
- **Cold review,** no serious finding, seven smaller ones. Fixed: games past those moments never heard of the switches; with the switch on, core memories set by the button, or waiting when it was switched on, did not place themselves; three lines of `README.md` and one of the help were untrue; a test and a test title that proved or said the wrong thing. Left as it is: "Where the stars keep still" still ends on core memories that "are yours to place", which holds while the switch is off.
- **Planted faults:** 12, 11 caught; the twelfth is the known harmless one in `eddyGoes`.
- **Save:** no new entry and no new version. The switch is `autoEddy`, the one of the turnings: no turning can be won before Tessaly is reached, so it never means both at once. If it is on when the first turning is won, it is on in the next ones too.

## 0.56.0 (2026-12-26): Selene's tips grow into the ring
Pick: option 1 of the options after 0.55.0, "Selene's tips and ring", which the owner had asked for on 2026-12-24 with four tips marked. First look: approved ("yes").
- **The four tips meet:** fully grown, they end in one spot inside the ring's wood. Before, they stopped 3 to 4% of her length away from it.
- **The ring is whole:** the two arms crossed as she grew and tore a hole where they meet, seen from behind, half grown too. Their ends now move and never turn.
- **The wood at that spot:** both arms' wood runs on and passes into the other's, in place of a hard line and a dark patch, at every stage of her growth. While wounds near there are open it is taken from close by, or a wound would show twice.
- **Tests:** two new ones, both on her shape. The first fails with the shape of 0.55.0.
- **Rules, balance, pace and saves:** no change. Her file stays the same size, 210 KB.

## 0.55.0 (2026-12-26): how Act II ends
Pick: option 1 of the options after 0.54.0, "Finish Act II's story", with the owner's ending: "The story ends with Selene starting to grow the prefabricated houses and buildings for the colony, and preparing to pick the initial colony site. Not waking the sleepers before everything is established so they wake to ready homes." First look: version A of both texts (Fable), the view "from the Crown", drawn again in a more realistic look.
- **"Grown to be carried",** a new last moment of Act II, in orbit, also for games that were there before. "Here Act II ends" moved to it from the entry of year 480.
- **"Kept for the ground",** a new moment in the Long Dark at step 5 of the kindled fire. In the always open test game that was the longest stretch without a new one, 2.1 h, and falls to about 1.3. It is also told after an absence that went on past Turnover. A game already past Turnover hears of it after its next time through the Eddy.
- **The sleepers stay asleep:** the kindling, the entry of year 480 and the first turning won with Roots had them waking.
- **A picture for Tessaly,** in its story and in the Log. All five sections of Act II have one now.
- **Repairs:** Tessaly's text also names WARDEN's look at the system as a condition for orbit; the Plumb root's help and story say that a point can give more than 1%; the help on the lights names nothing whose page is closed after the Eddy.
- **Rules, balance, pace and saves:** no change. The Ship log can hold two new entries, `far` and `homes`.

## 0.54.0 (2026-12-25): the hive first, then the chart of the system
Pick: "Hive first, then she scans the system", option 1 of the options for the hive and the star charts. The owner: "The point is that the boarders don't and can't leave the Eddy." First look: version B, then more planets and an anomaly on the owner's word: "A: the bent light", with five hundred light-years and 1,200 years. Texts by Fable.
- **The hive before Tessaly:** the edge of the system opens only once the hive is cut loose, also for those who have been there before, and in the stray turnings. Before, all eight test games reached Tessaly with the hive still attached, with visits 0.6 to 1.1 h before it went. The Eddy's hint rests while only the hive is missing, because the fight would start over. A game already at Tessaly stays there.
- **The switch for husks** comes with the Watch in place of Tessaly. Without that the way to orbit took 39.1 h with visits. A game past that moment is told of it once.
- **The chart of the system:** from the edge of the system on WARDEN scans it by itself, on its page and also while nobody plays: eleven parts from the outside in, seven planets, a belt, a moon, ice and the anomaly, 45 minutes in all. She settles into orbit once it is done and there is sap enough. It is made once, gives no strength, and the turnings have none. The report on time away counts the scans.
- **Story:** two new moments, "One line at a time" and "Nothing there to bend it"; "Line T-3", "Tessaly" and the entry of year 480 are changed to fit.
- **Hours to orbit, eight new games, 0.53.0 and 0.54.0:** 31.23 and 31.49 with visits (average of seven), 16.07 and 16.82 always open. Pinned bot times moved with the pick; `tests/pacing.test.js` lists them.
- **Save:** one new entry, `scan`, written only while a chart is under way, so all others are written as before; no new version. All 42 older test saves load to the same text as in 0.53.0. Played on for three hours, 38 of them are the same to the last digit, three at Tessaly differ only in the chart, and one that comes to Tessaly later only in that mark of its tally. Whoever was in orbit has the whole chart. New fixture: `v2-chart.json`. Fallback branch: `fallback/2026-12-25-before-hive-first`.
- **Cold review:** 1 high, 2 medium and 6 low findings. Fixed: both new story moments were lost to whoever was away until the chart was done; the Eddy's page still named a good time while only the hive was missing; "Tessaly" spoke of the hive cut loose in older games that still have it; the switch for husks was not announced to games past the Watch; help lines, `README.md` and the report.
- **Planted faults:** 52, all there was room for on the changed lines. 50 caught; the two missed, both at exactly the sap needed, have tests now.
- **Full check:** one old browser check read a word that shows for 2.6 s, too late on a slow machine. It now notes every word there was.

## 0.53.0 (2026-12-25): the long brake, told
Pick: "The long brake", option 1 of the options after 0.52.0, which the owner then made a story beat alone: "It's a story beat, no additional mechanics required for it." First look: "Version B, Downhill" (Fable).
- **Turnover** says that Selene has been running close to the speed of light, and that the fire needs until the edge of the Tessaly system to slow her.
- **"Downhill",** a new story moment, once, after the first ten boarders in the Contested Boughs: the fire has slowed her at every pulse since Turnover, and the Thorns fight braced against the lean. At ten boarders every bot run reached it before Tessaly; a ground won there would have been too late, none was.
- **Tessaly** says that the long brake is over at the edge of the system. Before, she was still braking further in.
- **Rules, balance, pace and saves:** no change. The Ship log can hold one new entry, `downhill`. A game already at Tessaly sees it only after going back through the Eddy.

## 0.52.0 (2026-12-25): a study after orbit, and sap past 1e500
Pick: "Higher ceiling and new study together", option 2 of the options after 0.51.0. First look: "Cradled picture, texts B (The remainder)" (Fable).
- **The remainder**, a ninth study with WARDEN, at home from orbit on: every level makes everything 10% stronger. The first takes 1e20 study points, each next one ten times as many, and there is no last level in reach. With "Move on by itself" it comes after all the others: until they are full its button says "Others first".
- **Sap goes up to about 1.3e600** in place of 1.5e500. The larger unit it is counted in from orbit on is now 2^997 in place of 2^665. Both are powers of two, so no digit of an old game changes.
- **Picture:** a ninth, larger lens below the ring, held by two arms (`menu-lens.webp`). Before orbit and in the turnings the page looks as before.
- **Measured, built rules, 48 h at home** (the outgrown test save, one run each), 0.51.0 and 0.52.0: 1e435 sap at step 79 and 1e444 at step 81 with no turning won; 1e496 at 96 and 1e506 at 99 with ten; the ceiling after 8 h, at 102, and 1e530 at 106 with fifteen; the ceiling after 1 h, at 116, and 1e582 at 121 with all 23. The same as in the options. A week with all 23 (trial rules): 1e597, so the new ceiling is close there too. The way to orbit does not change, and no pinned bot time moved.
- **Story:** "More than the sum", once every other study is full.
- **Save:** version 7, for a game that has been in orbit, or a turning beside one. All others are written as before. All 41 older test saves load, and with the new study held shut they play three hours on exactly as in 0.51.0, to the last digit. `study.sum` and its points are written only from the first on. New fixture: `v7-sum.json`. Fallback branch: `fallback/2026-12-25-before-higher-ceiling`.
- **Planted faults:** 53, all there was room for on the changed lines. 51 caught, two harmless and known (`tests/README.md`).
- **Cold review:** 1 middling and 2 small findings. Fixed: with "Move on by itself" on, choosing The remainder too early did nothing and lost the study chosen before; a damaged version 7 save that had lost its unit and named an unknown turning was read in the small unit. Left: the help on the lights names The remainder also while WARDEN is closed after the Eddy, as it does for All hands and the Plumb root.
- **Full check:** it found that the report on coming home from a won turning could not count study levels. Fixed. One old browser check failed now and then, in 0.51.0 too, because the game went on between two of its steps; it now holds the clock.

## 0.51.0 (2026-12-25): a root after orbit
Pick: "A new root without a last level", option 1 of the options after 0.50.0. First look: "Cradled picture, texts B (Plumb root)" (Fable).
- **The Plumb root**, a tenth root on the Roots page, at home from orbit on: every point makes everything 1% stronger, and there is no last level in reach. Points that found no place before (112 to 199 a life) go into it. Like the other roots it empties with each return. The switch fills the nine others first, exactly as before, and gives it the rest. The lasting reward of Roots, more for every level of a root, counts for it too.
- **"Like last life":** extra points still wait for the player, but once the nine others are full they go into the Plumb root (owner's pick "Into the Plumb root by themselves"). Without it the new root stayed empty for whoever follows: 1e482 in place of 1e496 after 48 h with ten turnings won.
- **Picture:** a larger bowl below the nine, held by two roots (`menu-taproot.webp`). Before orbit and in the turnings the page looks as before.
- **Measured, built rules, 48 h at home** (the outgrown test save, one run each): 1e426 to 1e435 sap and step 76 to 79 with no turning won, 1e482 to 1e496 and step 92 to 96 with ten, at the ceiling step 111 to 116 with all 23. The options said 1e435 and step 79, 1e495 and step 95; the rest comes from the reward of Roots, which the trial left out. The way to orbit does not change.
- **Story:** "Still falling", once the nine are full in one life and a point is left over or has gone into the tenth.
- **Save:** version as before. `life.graft.below` is written only from the first point on, so all other saves stay as they were. A save now holds up to 1,000 root points, placed or planned, in place of 500.
- **Planted faults:** 43 in two rounds, 39 caught, some of them because the tests then never end; two got a new test on the way, and four are harmless (`tests/README.md`).
- **Cold review:** two, nothing serious. Fixed: shared evenly with the nine, the Plumb root made a life of 100 to 260 points weaker (sap x0.27 at 220 points), so now it comes last; in "Like last life" its places in the order could take points from other roots after the Eddy or after points were taken back; choosing "Like last life" while buying rests emptied it; one help line. Left: with the reward of Roots won a point gives 1.1 to 1.2%, where the texts say 1%; the page shows the true number.

## 0.50.0 (2026-12-25): a memory after orbit
Pick: "A new memory after orbit", option 1 of the options after 0.49.0. First look: "Crowned picture, texts B" (Fable).
- **All hands**, a ninth memory on the Grafts page, at home from orbit on: every level makes everything 10% stronger. The first costs 1e20 echoes, each next one ten times as much, and there is no last level in reach.
- **Picture:** the tree with a ninth, larger bowl above the others (`menu-crown.webp`). Before orbit and in the turnings the page looks as before.
- **Measured, built rules, 48 h at home** (the outgrown test save, echoes spent by themselves): 1e413 to 1e426 sap and step 73 to 76 with no turning won, 1e468 to 1e482 and step 88 to 92 with ten, at the ceiling step 106 to 111 with all 23. The same as in the options. The way to orbit does not change.
- **Story:** "Where two branches meet", once every other memory is full and the first level can be paid or has been.
- **Two leftovers of 0.49.0:** a game past the tenth K-7 and before the Long Current that has both switches off is told of them, once on each device. `tools/check.sh` shows where a tap that timed out stands. The browser part took about 8 minutes, its old limit, and now has 15.
- **Save:** version as before. `mem.lasting` is written only from the first level on, so all other saves stay as they were.
- **Planted faults:** 15, all caught.
- **Cold review:** 1 middling and 3 small findings. Fixed: the notice of the two switches also came to games the Eddy had touched, which had both before; the help on the lights left All hands out. Left: the notice comes once per device, so a second game in another slot may miss it; a game begun in 0.49.0 or at the Ember Crown may read of a switch it knows.

## 0.49.0 (2026-12-25): both switches of the Grafts page with the first return
Pick: "Earlier switches in a new game", option 1 of the options after 0.48.0. Texts by Fable, "Version A, plain".
- **In the normal game the switches for returns and for echoes come together, with the tenth K-7.** Before, echoes waited for the Ember Crown and returns for the Long Current. Echoes so come one section sooner than the rule "each section opens the automation of the one before it". Stray turnings stay as they are. While the echoes' switch is off, a line under the one for returns says so.
- **Pace:** a new game reaches orbit after 31.2 h in place of 35.2 (average of seven bot runs: looks of 10 minutes 30.1, of 3 minutes 32.7). Always open 16.07 in place of 15.96. All 23 turnings 22.0 days, as before (one run). Returns alone, without the echoes' switch, measured 51.0 h.
- **Pinned bot times that moved with the pick:** the Ember Crown 6.61 to 6.52 h always open, 11.47 to 11.40 with looks; after it the first step of the fire 0.55 to 0.51, the tenth 2.33 to 2.20, the kindling 2.71 to 2.64. With returns by themselves: the kindling 9.16 to 9.08 and orbit 6.79 to 6.99 h after it, always open; with looks of 10 and 3 minutes orbit is now counted from the start, 28.2 to 27.8 and 31.0 to 27.8.
- **Story:** "The tenth pair of hands" names both switches at home. "The Ember Crown" and "The Long Current" name theirs only in a turning where they really come then.
- **The away report** counts the falls of the Thorns through times through the Eddy.
- **Save:** version as before, no new entry.
- **Cold review:** 3 small findings. Fixed: falls before the very first time through a game were lost. Left: a game between the tenth K-7 and the Long Current when it is updated gets the switches without a pop-up; when a next turning begins and goes through its first Eddy within one absence, falls before that are not counted (the test runs had none).
- **Planted faults:** 5, all caught.

## 0.48.0 (2026-12-25): returns by themselves in the turnings, and a fuller away report
Pick: "Returns + fuller away report", option 2 of the options after 0.47.0. Texts by Fable, "Version B, a little freer".
- **Faint memory won brings the switch for returns along too:** in every later turning she returns by herself from the first return on, on or off as at home. Before, it came with the Long Current, and a return stood ready and waited for a visit in 322 of the 631 hours of the ladder. At home nothing changes. A turning begun in 0.47.0 has the switch too, but off.
- **Pace:** all 23 turnings with visits of 10 minutes take 22.0 days in place of 26.3, with visits of 3 minutes 22.0 in place of 27.4 (built rules, one bot run each). Pinned bot times that moved with the pick, always open: fewer hands 23.05 to 22.37 h, no hands 40.03 to 39.91, sparse roots 26.48 to 26.62, the first pair 5.33 to 4.90, the first with all five parts 2.50 to 2.36.
- **The report after a won turning** also says how many core memories came home, and what has grown since, in the next turning or at home.
- **Falls of the Thorns** are counted in the report. While husks don't spend themselves it also says where they begin again, whether husks lie unspent and which upgrade would carry them furthest. In eight test games to orbit they fell 10 to 37 times.
- **Save:** version as before, no new entry.
- **Cold review:** 1 middling and 8 small findings. Fixed: the advice on husks took a dear level for as good as a cheap one, and now spends the husks at hand on a copy of the fight; a page closed in the middle of an absence counted too little of the next turning; advice for a ground the Thorns never fell on; a help line. Left: after a time through the Eddy the report counts no falls; the Ship log's Long Current still calls the switch new inside a turning; with "Spend by itself" off, returns by themselves slow a turning down (8e93 sap after 48 h, 3e104 without them, 1e164 with both on).
- **Planted faults:** 9, 4 caught at once, 1 by a new test, 4 harmless (`tests/README.md`).

## 0.47.0 (2026-12-25): switches that come along, and the next turning by itself
Pick: "Earned switches + next turning alone", option 1 of the options after 0.46.0. Texts by Fable, "Version B, a little freer".
- **Each part's first round won brings its switch into every later turning,** from its start, on or off as it stands at home: Roots, deadwood, WARDEN's studies, echoes, K-7s. With Roots all growths buy themselves from the first Rootlet on. Pages still open with their sections.
- **A third switch on the Eddy's page, off at the start:** a turning won, the core goes on into the first one in the list that is open and not won yet, also while the player is away. Selene at home rests meanwhile. Stored time goes home, as before.
- **Pace:** all 23 turnings with visits of 10 minutes, bot with everything on, at three starting minutes with the same result: 32.0 days in 0.46.0, 30.0 with the switches alone, 26.3 with both. The options promised 30.1, 27.5 and 24.1 from an older driver; on the same driver trial rules and built rules play alike. Two pinned bot times moved with the pick, always open: fewer hands 22.42 to 23.05 h, no hands 41.02 to 40.03. With the brought switches taken out both are as before.
- **Save:** version as before. One new entry, `autoNext`, only while it is on: 16 bytes for each of the two games. With it off every older test save is written as in 0.46.0. New fixture: `v4-next.json`.
- **Cold review:** 2 middling and 5 small findings, none that harms a save, fixed: "Give it up" could throw away the turning the core had gone on into while the question stood open; automatic buying, switched off, came back on when the core went on; several wins in one absence told the same news twice; the turning's pop-up and two help answers did not know the new switches. **Planted faults:** 19, all caught.

## 0.46.0 (2026-12-25): the Eddy and husks by themselves inside the turnings
Pick: "go on with the next pick", option 1 of the options after 0.45.0. Texts by Fable, "Version B, a little freer", with two lines corrected after the cold review ("Yes, with both fixes").
- **Two switches from the first turning won on,** on the Eddy's page, off at the start. Inside a turning the Eddy takes her as soon as its hint shows, before a return, and all core memories are placed evenly; husks are spent from the first fight on. Both count for time away too.
- **At home the Eddy stays the player's choice.** Nothing changes there.
- **Pace:** all 23 turnings with looks of 10 minutes every 3 h by day take 30.1 days in place of 38.1 (one bot run each), with 3 trips by hand in place of 69. Always open: no pinned time moved.
- **Told:** a word when it has happened, also after a short absence; a longer one lists the times through and leaves out what started over.
- **Save:** still version 6. One new entry, `autoEddy`, only while it is on: 16 bytes for each of the two games. With it off every older test save is written as in 0.45.1. New fixture: `v6-self.json`.
- "Counted once more" has a text that also holds with the fire lit.
- **Cold review:** 3 middling and 5 small findings, fixed: a turning begun in 0.45.1 with the husk switch on at home alone; help lines that still said she chooses; the switch out of reach before the Long Dark. **Planted faults:** 16, 15 caught, one harmless (`tests/README.md`).

## 0.45.1 (2026-12-25): one root point back at a time
Owner's ask: "there should be a button to remove placed points in growths too 1 by 1". Pick: "A. Under Place".
- **"Take 1 back"** stands under Place in the panel of each root and frees the point placed last there. Before, one point in the wrong place meant taking all back: 58 taps in a test save with 57 placed, 2 now.
- **As with "Take all back":** what the points opened stays open, it costs nothing, and roots that place themselves stop doing so. Under ward-lock it rests.
- **Save and pace:** no change. All points could be taken back for free before. Picture and script: `take-one-back/` in the shared folder.
- **Planted faults:** 1, caught. **Cold review:** no fault in the game; a check that failed now and then and the button's spoken name fixed.

## 0.45.0 (2026-12-25): feats after orbit, and New bark without waiting
Pick: "24 feats after orbit + New bark rule". Names and texts by Fable, "Version B, a little freer".
- **24 feats after orbit:** stray turnings won (1 to all 23), a finished group, steps 30 to 75 of the kindled fire, sap from 1e250 to 1e450, rings, Rootlets, 105 K-7s, 10 million cuts and the 60 times with which she outgrows the Eddy. Before, nothing of this kind came in the 425 h of the turnings.
- **Each makes all sap ×1.1 for good,** as before: ×1,000 with all 72 in place of ×100. They are met in the normal game alone and from orbit on, so no turning and no way to orbit changes with them. At home the best sap after 3 days is 1e272 in place of 1e271.
- **When they come:** a bot played the whole ladder three times, always open. In the order of the plan with an hour at home before each turning, the first comes 32 h after orbit, the last with the 23rd turning, and never more than 52 h lie between two (74 h part by part).
- **New bark and Nurse logs wait for what Act I brings to the Bark alone.** Before, Ash glaze had to be full too once the Long Dark was open, so more sap could make her slower.
- **Hours to orbit, one bot run each, returns by themselves, before and after:** new game always open 16.82 and 15.96, looks of 10 minutes 28.22 and 28.18, of 3 minutes 30.95 and 30.93. All 23 turnings together 434 and 425; Roots round 2 33.8 and 31.6, WARDEN round 1 30.4 and 28.7. K-7s round 3 is slower: 4.8 and 5.1.
- **The first feats met right after coming home from a turning** are told too.
- **Save:** no change, still version 6; what a game has earned is met on its next pulse. Pinned bot times moved with the pick: orbit after the kindling with returns by themselves 7.36 to 6.79 h, Tessaly 17.52 to 17.35, few hands 17.98 to 17.70, faint memory 22.05 to 21.63, sparse roots 28.85 to 26.48, fewer hands 22.64 to 22.42, the first pair 5.47 to 5.33.
- **Planted faults:** 9, all caught. **Cold review:** a page opened over a turning at the edge of orbit counted every feat as new, and the help still said that New bark waits for everything else; both fixed.

## 0.44.0 (2026-12-25): 24 more feats
Pick: "24 more feats and two small repairs". Names and texts by Fable, "Version B, a little freer".
- **24 more feats,** from the fire to the hive ship: rings, K-7s, steps of the fire before and after the kindling, sap from 1e100 to 1e200, Rootlets, times through the Eddy, a Whorl, boarders and grounds. Before, the last one came with the fire's first step, 9.5 h before orbit always open and 15.9 h with looks of 10 minutes.
- **Each makes all sap ×1.1 for good,** as before: ×100 with all 48 in place of ×10. The 24 there were keep their worth, and the next three are shown as before. Nothing of a closed section is named.
- **The number of cuts at the Bark** no longer falls back to 1 billion on loading; it is kept up to 1e15.
- **The Ember Crown's story** no longer says that each step of the fire makes a pulse count just once more, which finished groups of turnings make untrue.
- **Hours to orbit, one bot run each, returns by themselves, before and after:** new game always open 16.52 and 16.82, looks of 10 minutes 28.22 both, of 3 minutes 30.95 and 30.93. Turnings: Roots round 2 34.5 and 33.8, WARDEN round 3 21.5 and 20.9, K-7s round 3 4.7 and 4.8, Bark and WARDEN 7.6 and 8.1, all five parts round 3 9.8 and 9.6.
- **Why some are later:** with more sap the Long Dark can open before the Bark is full. Its Ash glaze then has to be full before New bark shows up. That rule is older and stays; options later (`roadmap.md`).
- **Save:** no change, still version 6; feats a game has earned are met on its next pulse, also what was done before the Eddy where the save still knows it: the furthest step of the fire, the best sap, the most grounds won. Rings, Rootlets and K-7s of then are not known. Pinned bot times moved with the pick: the fire's tenth step 2.28 to 2.33 h, the Long Dark 9.38 to 9.63 and the first way back there 2.02 to 2.15, Tessaly 16.79 to 17.52, orbit with looks of 10 minutes 20.45 to 20.87, No hands 41.37 to 41.02.
- **Planted faults:** 17, of which 16 were caught; the last is harmless (`tests/README.md`). **Cold review:** feats already earned before the Eddy were asked for again; fixed. Asking about 48 feats at every pulse made long absences a third slower; only those still to come are asked about now, and they take as long as before.

## 0.43.0 (2026-12-25): every finished group makes each pulse count more
Pick: "1. Your idea, everywhere", with the ten steps of the fire still multiplied. Texts by Fable, "Version A, plain".
- **Eleven groups of stray turnings:** the three rounds of each of the five parts, each of the five pairs, and the three with all five parts. Each group finished makes every pulse count once more, for good: from 1 to 12. The fire and the Contested Boughs multiply it, so the lit tree's 11 become 132. Pulses stay as long as they are.
- **At home and inside the turnings,** from the first pulse. Inside, a part's own group rests in that part's rounds, and a turning done again leaves its own group out. A page won whole as an old thing left alone finishes no group.
- **All 23 turnings, always open, one bot run each:** 440 h in place of 867 in the order of the plan (single rounds 393 and 506, pairs 30 and 198, all five parts 17 and 163), 311 h when one part is finished after the other. With a 10-minute look every 3 h: No hands 25 in place of 37, Shortest studies 31 and 79, Thin findings 25 and 76, Half of everything 28 and 179.
- **At home with all 23 won** a game far along reaches the most sap there can be, 1.5e500, after 6 hours in place of 24.
- **Screen:** the groups in the text above the turnings, a line that counts them, a sentence on the card that finishes one, the pop-ups, two help entries. The top bar shows how often a pulse counts before the fire too, and the Contested Boughs in the core name the multiplied number.
- **Save:** no change, still version 6; groups finished before count at once. Two pinned bot times moved with the pick: Faint hands 26.5 to 5.5 h, Struck all over 15.3 to 2.5 h. 48 h away take as long to work out as before.
- **Cold review:** the Ember page's "once more" for each step names the right number now, and a repeat promises no group that rests in it.
- **Planted faults:** 10, of which 9 were caught; the last is harmless (`tests/README.md`).

## 0.42.0 (2026-12-25): she outgrows the Eddy
Picks: "A. Seven gifts, then free", step 4 of the whole ladder; "Version 2, freer" for five WARDEN sentences; "Yes, as they are" for the texts, all by Fable.
- **Seven more gifts of the Eddy,** by how many times through count: at 8 the hive stays cut loose, at 14 grafted memory stays, at 20 what was made at the Bark, at 28 WARDEN's studies, at 36 the K-7s, at 45 the kindled fire with every section open. At 60 new steps of the fire set their core memories at once and all core memories place themselves, also while away: she never has to go back.
- **What counts:** at home one time for every three steps of the furthest fire; in the turnings that reached orbit at most six for each try, also from those already won. Without that limit 57 short trips could be tapped together within one game.
- **Only at home,** once she has been in orbit. A stray turning stays a fresh game.
- **Measured, always open, from the Eddy back to orbit,** with 0, 1, 5, 9 and 23 turnings won: 9.6, 4.8, 4.0, 4.0 and 4.0 minutes before; 9.6, 0.27, 0.01, 0.05 and 0.04 now. After a day with all 23 won the best sap is 1e470 in place of 1e460.
- **Screen:** the list of gifts and the count in the memory core on the Eddy's page, a new help entry, and the question before going in names only what still goes.
- **Save:** no change, still version 6, and nothing new is stored. All 36 older test saves load, play on for 10 minutes and are written exactly as in 0.41.0. No pinned bot time moved.
- **Planted faults:** 28, of which 21 were caught; one got a test, six are harmless (`tests/README.md`). **Cold review:** a standstill with K-7s waiting under an old ward-lock, lines on the page that forgot the gifts, a 0 in the tally and two log years, all fixed.

## 0.41.0 (2026-12-24): several parts struck at once
Pick: "A. Five pairs at a third", step 3 of the whole ladder. Fable wrote the names and texts.
- **Five stray turnings with two parts at a third:** Grafts and Gardens, WARDEN and Gardens, Roots and Grafts, Roots and Bark, Bark and WARDEN. Each opens once the last rounds of both its parts are won.
- **Then three with all five parts,** at 70, 60 and 50%, one after another, once all five pairs are won.
- **A pair brings half of both page rewards once more:** a twentieth more on every level of a root, 2 and then 1 more level for makings and memories, a stronger last level of six studies, 3 more K-7s (111 at most). The last three bring core memories and the 5% alone. All 23 won make everything x3.07 as strong.
- **Everything won before counts inside,** also for the struck parts.
- **Always open, hours to orbit** (one bot run each, in this order): 26, 39, 31, 36, 65, then 15, 40, 108.
- **A finished part** no longer says that it has nothing left to teach, because its pairs follow.
- **Save:** version 6 once one of the eight is begun or won, no new entries. All 35 older test saves load, play on for 10 minutes and are written exactly as in 0.40.0. No pinned bot time moved; two are new.

## 0.40.0 (2026-12-24): every round makes her stronger, and 48 hours for time away
Picks: "A. Everything +5% per round" and "48 hours for both, now". Fable wrote the texts, version 1.
- **Each stray turning round won makes everything 5% stronger, for good,** on top of its page's reward: sap, growths made by growths, echoes, deadwood, study points, K-7s and the fire. They multiply, up to x2.08 with all 15. Rounds won before count; doing one again adds nothing more. Inside a turning the rounds of the other four parts count.
- **Always open, hours to orbit** (one bot run each, before and after): a fresh game with 5 rounds won 16.1 and 13.2, with all 15 won 13.5 and 8.3. Last rounds in the order of the plan: K-7s 38 and 27, Grafts 75 and 54, Roots 56 and 36, Bark 78 and 43, WARDEN 93 and 56.
- **On the Eddy's page** a line counts the rounds won and what they add up to; the cards, the news of an orbit, both pop-ups and the help say the rule.
- **Time away:** the store and the time Selene grows for at once both end at 48 hours (72 hours and seven days before). More than that already stored stays until it is used.
- **Save:** unchanged. All 35 older test saves load the same; 34 play on for 10 minutes exactly as in 0.39.0, and the one with a round won is stronger, as picked. Four pinned bot times of the challenges moved with the pick: 22.9 to 22.05 h, 32.55 to 28.85, 25.18 to 22.64 and 45.05 to 41.37.

## 0.39.0 (2026-12-24): ten harder stray turnings
Pick: "A. The whole ladder", its second step. Fable wrote the names and texts.
- **Two more rounds for each of the five parts:** a quarter of it, then nothing. WARDEN and Grafts keep a tenth in the last round, because without them two stretches took 82 and 90 h. A round opens when the one before it on the same page has reached orbit; until then it stays out of sight, and the news of an orbit names the next.
- **Each brings the next third of its page's reward,** so all three together give what the things left alone gave, and its core memories. A reward already whole stays as it is.
- **Always open, hours to orbit** (one bot run each, with the rewards of the rounds before it), second and last round: K-7s 24 and 38, Grafts 47 and 75, Roots 42 and 56, Bark 43 and 78, WARDEN 66 and 93. Looks of 10 minutes, last round: 61, 97, 76, 100, 124.
- **What a turning leaves no level of is shut:** bowls of the bare trunk and Pod reserve stay dark and say so.
- **Save:** version 5 once a later round is begun or won, no new entries. All 34 older test saves load and play on for 10 minutes exactly as in 0.38.0 and are written as before. No pinned bot time moved; two are new.

## 0.38.0 (2026-12-24): stray turnings, the first challenges
Picks: "A. The whole ladder", its first step, and "Replace them now" for the things left alone. The frame of the story is the owner's: Selenes the shower struck harder. Fable wrote the texts.
- **Five challenges on the Eddy's page, once she has reached orbit.** Each is a whole new game from year 240 with nothing from the core, and one page at half: root points, Bark, studies, grafted memories, or 49 K-7s at posts. The Eddy opens and works as always inside.
- **The normal game rests meanwhile,** whole. The player can go back and forth at any time or give a challenge up; one at a time, and only the open game moves on, also while away.
- **Orbit ends it:** all core memories set inside come home, with those its last steps would set, and a third of the page's reward for good. Rewards count inside the other challenges. Done again, only core memories beyond the best are added; the best time is kept.
- **Always open, hours to orbit** (one bot run each, in this order, each with the rewards before it): K-7s 18, Grafts 23, Roots 33, Bark 29, WARDEN 34.
- **In sight on every page:** a strip with the challenge and its rule; a tap shows the goal, the rewards that count and the way home. The page at half says so, and its switch stops there by itself.
- **The five things left alone** make room: rewards already won stay whole, and a goal under way can still be met in that time through the Eddy.
- **Save:** version 4 once a challenge is begun, about 7 KB for the normal game beside it, with three new entries, `trial`, `beside`, `tries`. All 32 older test saves load and play on for 10 minutes exactly as in 0.37.0, and games without a challenge are written as before. No pinned bot time moved; three are new.

## 0.37.0 (2026-12-24): room above 1e300
Pick: "1. Your rule, three rounds, room first", its first push.
- **From orbit on sap is counted in a larger unit,** so it can reach 1.5e500 in place of 1e300. The numbers on the screen simply go on: 1.00e300, 1.00e301. Prices, rings and goals ask for the same as before.
- **Nothing else changes.** The unit is a power of two, so it never rounds: all 31 older test saves play 10 minutes, and two late saves a day with trips through the Eddy, to the same last digit as in 0.36.0. No pinned bot time moved.
- **What the room is for:** with 5,000 more core memories and all five rewards sap stood at 2.9e387 after a week (one bot run).
- **Save:** version 3 for games that have been in orbit, with one new entry, `big`, about 11 bytes. They turn over on their first pulse. All other games are still written as version 2, byte for byte as before. Older builds leave a version 3 save untouched and say that it needs a newer version.
- **At the ceiling** a rate past every number shows as ∞ (cold review).

## 0.36.0 (2026-12-24): K-7s left alone, and the full tally
Owner's asks: "one bonus could also be a limit break on K-7's" and "statistics for eddy resets like for graft returns". Picks: "1. K-7s left alone, full tally" and "A. Empty posts" for the texts, which Fable wrote.
- **A fifth goal, Empty posts:** go back into the Eddy and reach orbit with no K-7 ever sent to a post. They still grow in the beds, wait, and count for the fire and for returns. Always open it took 2.1 h in a younger save, 1.2 h in an older one and 0.6 h with the other four rewards (one bot run each). With no K-7s at all Tessaly stayed out of reach for 100 h.
- **Its reward:** 105 K-7s at most in place of 99, 21 for each post. A day always open after orbit: sap x1,000 to x1,300 without the other rewards, about x250 with all four.
- **The ward-lock** can keep the posts shut: nobody is sent, by hand or by themselves, and lifting it warns when they would go at once.
- **The core's tally opens:** a tap on a time through shows how long it lasted, returns, the furthest step of the fire, core memories set, best sap, K-7s, falls of the Thorns and what was left alone. The one under way follows live. Those from before 0.36.0 have only their times.
- **"Like last return"** keeps its shares through a return at which no K-7 stood at a post (cold review).
- **Save:** still version 2; each past time through may hold its statistics, about 75 bytes each. All 30 older test saves load and play on for 10 minutes exactly as in 0.35.0. No pinned bot time moved.

## 0.35.0 (2026-12-24): things left alone
Picks: "J. A reason to go back", then "Small" for the size of the rewards and "B. Story: Things left alone" for the names and texts, which Fable wrote.
- **Four goals on the Eddy's page, once she has reached orbit:** go back in and reach orbit again with one page never used. Always open they took 0.34 h without Roots, 1.91 without the Bark, 5.43 without Grafts and 7.48 without WARDEN's studies; with nothing left alone 0.24 h.
- **A ward-lock** keeps one page shut, its automation too. Under the one on Grafts returns by themselves rest as well: without echoes they only throw lives away (10.05 h in place of 5.43). It lifts itself once the goal is met. Without a lock the first thing spent lets the goal go for this time through, and the Eddy's page says so.
- **One lasting reward each:** every level of a root counts a tenth more; 3 more levels for six makings on the Bark; 1 more for six studies; 3 more for four memories. More points, echoes or kept levels were measured too and gained nothing, because those pages fill within minutes.
- **All four rewards together** after a week of visits: sap at 1.4e295, against 2.7e288 without them, and at 6.3e298 after ten days. A number holds 1e300. One at a time, a day always open after the Eddy: ×320 for Roots, ×113 for the Bark, ×490 for the studies, ×600 for Grafts (one bot run each).
- **Grounds won once are fought 5 times as fast:** after orbit the hive is loose after 14 minutes in place of 66.
- **The core's tally:** how long each time through the Eddy took to the Crown, the kindling, Tessaly, the hive and orbit, with the quickest above. The last 20 are kept.
- **The help** and the bar at the top know of it: while something is left alone the bar names the way to orbit again.
- **Save:** six new entries, `won`, `lone`, `lock`, `trip`, `trips`, `fast`; still version 2. All 29 older test saves load and play on for 10 minutes exactly as in 0.34.0. A time through that was under way before the update can meet no goal. No pinned bot time moved.

## 0.34.0 (2026-12-24): the Eddy stays open after Tessaly
Owner's ask: "Once Thessaly is reached, Selene can go back deliberately to reset herself still. so the Eddy mechanic stays open." Picks: "1. Open, paid for new steps" and "Version B" of the texts, which Fable wrote.
- **From Tessaly on Selene can go back into the Eddy** whenever the player chooses, as often as they like. It is the full reset to year 240, the Watch and the hive too, and never comes by itself. The arrival in orbit stays made and the switch for husks stays.
- **Core memories only for new steps:** once she has reached Tessaly, only fire steps past the furthest ever taken into the Eddy set core memories. Without a new step she can go all the same, and the core sets none.
- **Why not in full:** in the test, following the hint took sap to 1e300 in 3.8 hours, and short trips in 5 minutes. With new steps only, a day always open after orbit ends at 4e259, against 3e246 without going back.
- **The hint** waits for orbit at Tessaly, because the fight starts over: going back before it cost 7 minutes.
- **Texts:** two new moments, "The way astern" in orbit, also for games that arrived long ago, and "The same pod" on the first waking after it; changed passages in "Tessaly" and "It asks if I know"; the Eddy's page, its question, the help and the README.
- **A game that reached Tessaly before 0.29.2** with fewer than three times through gets back there without the missing times.
- **Save:** no new entry, still version 2. The switch for husks now stays at the Eddy. No pinned bot time moved.
- **Tests:** the browser groups run three to five at a time in place of 17. All at once, a slow machine failed one or more checks in every run, mostly different ones.

## 0.33.0 (2026-12-24): even steps and feats
Picks: "A. Even steps + feats", then "Version 1, plain and warm" for the names and texts, which Fable wrote.
- **Even steps:** Boughs cost 3 M sap (50 M before), Burls 10 B (10 T before) and open at 21 root points placed (26 before).
- **Feats:** 24 goals that are met once, under Growths. Each makes all sap ×1.1 for good, all of them ×10. No return and no Eddy takes one back. The page shows the next three and those met.
- **The first hour, always open:** the Bark after 44 minutes in place of 60, and the longest early wait for something new 7 minutes in place of 22.5.
- **Hours to the kindling,** always open / 10-minute / 3-minute looks: 9.2 / 20.6 / 22.7 (10.2 / 20.9 / 25.9 before). **To orbit** with returns by themselves: 16.5 / 32.7 / 37.7 (17.9 / 33.1 / 42.3 before); by hand 18.3 / 43.6 / 49.2 (19.5 / 44.4 / 52.1 before). Always open by hand now goes three times through the Eddy, four before. The pinned bot times changed with the pick.
- **Save:** one new entry, `feats`; still version 2. All 28 older test saves load with everything they held. One gets Burls at once, because it has 21 points placed. A game that has reached the Heartwood starts with 20 feats, one that has been through the Eddy with all 24.

## 0.32.0 (2026-12-24): the game survives its own errors
Pick: "F. The game survives its own errors".
- **A mistake in the rules** no longer keeps the game from opening. It stops, the save stays as it was with all time away, and the update, the safety copies and the other slots are within reach. Before, an absence froze the first opening and left the next ones empty, each using up some of the time away.
- **A game that can't start at all** shows a page with the saves to copy and, in the app, the update.
- **An error while drawing** costs only that part of the screen; before, Selene stood still until the page was scrolled.
- **An older page** that missed the browser's message no longer saves over a newer game.
- **Pop-ups** take no answer in their first 0.4 seconds and none from a held Enter key. Before, a double tap could send her through the Eddy unread (6 of 6 tries).
- **The app's update:** a file that is just being swapped is tried again three times, no second download starts while Android asks for its permission, and GitHub's limit, a missing version and an unknown build are named for what they are.
- **"Return to Selene?"** follows the game's numbers. **New Bark plates** bring their strength with them. **The Eddy's hint** at the Contested Boughs no longer goes away after 20 lives. The credits no longer call the texts placeholders.
- **For later repairs:** a save can be put right once by a named repair, and every entry of the save is marked as staying or starting over at the Eddy.
- **Save:** two new entries, `held` and `fixed`, about 24 bytes; still version 2. Of the 27 older test saves 26 play on for two hours exactly as in 0.31.0; the one in the middle of the fight differs through the plates alone. No pinned bot time moved.

## 0.31.0 (2026-12-24): saves that can't be lost
Picks: "A. Save safety", six parts, then "Yes to all, with S7 and S8" for the messages and two more parts.
- **Loading from text** shows both games side by side first. The game that is replaced is kept, also when a slot is started over. Before, its only copy was overwritten at once.
- **Safety copies**, a button under More: from the last minutes, about half an hour and about two hours ago, from the last opening, and the last three games that were replaced. Any of them can be looked at, loaded or copied as text, damaged saves too. About 7 KB each, at most 49 KB a slot.
- **A save from a later version** is left untouched. Before, a new game was written over it and the text could not be opened in the game.
- **Broken numbers** are never saved. The game stops, says which number broke, and goes on from the last good save. Before, they turned into 0 without a word (5 of 5 tested).
- **When something goes wrong** a bar says so, with details to copy. Nothing is sent.
- **A device that doesn't let the game save** is named at once by a bar (S7); before, only the More page said so. **A save the browser can't read for a moment** is left alone (S8); before, a new game was written over it. A browser that says "nothing there" in place of an error still looks like a first start.
- **Save:** format 2 as before, no new entry. New storage names beside the old ones: `seleneloop.copy`, `.before`, `.damaged2`. No pinned bot time moved.

## 0.30.0 (2026-12-24): returns by themselves, and faster stored time
Picks: "A. Returns at once, plus 20× and 50×", version 1 of each new text, and for Roots "B. Keep the order, extra points wait".
- **"Return by itself"**, a switch under Grafts from the Long Current on, off at first: she returns as soon as enough rings are closed, also while the player is away. The Eddy stays the player's choice. While automatic buying is off for time away or stored time, it waits too.
- **Stored time** can be used at 20 times the speed from the Ember Crown on, and at 50 times after the first time through the Eddy. The store stays at 72 hours.
- **Roots, Like last life:** while that switch is on, the order never shrinks. Lives that end early would have cut it from 103 points to 74 within hours. Extra points still wait for the player.
- **Screen:** the report after an absence counts returns and echoes. What is folded open stays open and nothing jumps when a page is rebuilt.
- **Hours from the kindling to orbit** with the switch on, always open / 10-minute / 3-minute looks: 7.6 / 12.2 / 16.4 (9.2 / 23.5 / 26.4 by hand).
- **Save:** one new entry, `autoRet`; still version 2. All 26 older test saves play on for two hours exactly as in 0.29.4. No pinned bot time moved.

## 0.29.4 (2026-12-24): battery and heat
The owner plays on an older phone: "Both battery drain and heat are issues". Pick: "A. Calmer, and resting when untouched".
- **Calmer:** Selene, the trunk and the rooms are drawn about 12 times a second (30 and 20 before), 30 while a page scrolls. Selene is a little less sharp. Glows, flames and shines move in small steps, and the numbers follow 4 times a second. Pulses stay exact.
- **Resting:** after a minute without a touch nothing moves, and the numbers follow once a second. The game runs on; any touch wakes her.
- **The small trunk** keeps clear lines with many rings: each stands for several. Before, 147 rings ran together into a brown disc.
- **The voyage's year** stands beside the rings at the top.
- **Measured** without a graphics chip, work of the processor on the Growths page: about 2,400 ms a second before, about 650 now, 63 at rest. A phone has a graphics chip, so its saving will differ.
- **Rules, balance and save:** unchanged.

## 0.29.3 (2026-12-23): Roots follow the last life alone, and echoes buy one of each
Owner's asks: Like last life "should only use the last game, even if there are more points to spend", and grafted memory should be bought as "one of each affordable starting from most expensive to least expensive, then repeat until nothing can be bought anymore". First pick: "1. Repeat the last life's pattern"; once the cold review showed that it left out every root that opens later, the owner decided: "points accumulate, they do not get assigned, only player assigns them if one gets more after the previous life, then the next follows that".
- **Roots, Like last life:** points the last life had no place for wait until the player places them, also those for a root it did not have. Before, they were shared evenly. The next life follows what stood at the return, with everything placed by hand; a shorter life leaves less to follow. The dot on the Roots tab shows that points wait.
- **Grafted memory,** by the switch and by the Spend echoes button: rounds of one level of each memory there are echoes for, dearest first. Before, the dearest was bought again and again.
- **Kindling to orbit, Roots shared evenly:** always open 9.2 h, from 11.7. Looks of 10 and of 3 minutes (averages of 7 start times): 23.5 and 26.2 h, from 26.8 and 26.2. The kindling comes at 10.2, 20.9 and 25.9 h, from 10.3, 21.5 and 25.9. A player who buys memory by hand, cheapest first, until the switch comes: kindling 3.2 h after the Crown, from 3.0. Four pinned bot tests changed with the pick.
- **When the tree is lit in mid-life,** roots placed by hand stay where they are; only the Ember root's points come free.
- **Like last life rests on the player now:** placed at each look, about as fast as before; never placed, up to 124 points lie unused (`measured.md`).
- **Save:** unchanged.

## 0.29.2 (2026-12-23): Tessaly waits for three times through the Eddy
Owner's pick: "A. Tessaly waits for 3 times through".
- **The rule:** Tessaly needs its sap, as before, and three times through the Eddy. With sap enough and too few times Selene stays in the Contested Boughs and the fire goes on growing. The hint then shows at once, and the top bar counts the times. New lines by Fable on the Eddy page, in the help and in the bar.
- **Why:** sections open while a player is away. Short visits were carried to Tessaly after one time through, and missed the story and the gifts of the second and third.
- **Kindling to orbit:** always open 11.7 h, unchanged. Looks of 10 and of 3 minutes (averages of 7 start times): 26.8 and 26.2 h with three times through, from 21.2 and 20.3 h with 1.0 and 1.1. Two pinned bot times are new, none changed.
- **Orbit** is told only once Tessaly is open: held long enough, a life can make more sap than orbit takes (found by the cold review).
- **Save:** unchanged. A game already at Tessaly stays there; one before it with fewer than three times through is held.

## 0.29.1 (2026-12-23): the Eddy's hint waits for a higher fire
Owner's pick: "A. Step 9, then 3 past her furthest".
- **The hint** comes from kindled step 9 on, and after a time through the Eddy 3 steps past the furthest she has gone (from step 4, and 2 later each time). It is still only a hint: the Eddy can touch her from the first step on.
- **Kindling to orbit, always open:** 11.7 h, from 18.9, with 4 times through in place of 7. Looks of 10 and of 3 minutes (averages of 4 start times): 20.5 and 20.7 h, from 22.4 and 26.2, often with only one time through. Pinned bot times of Act II changed with the pick.
- **Save:** unchanged. No price and no rule changed.
- **Three browser checks** wait for the page in place of a fixed time; on a slow machine they failed now and then, on 0.29.0 too.

## 0.29.0 (2026-12-23): the Eddy as a return with points, and a Selene who grows
Owner's asks: the Eddy "should essentially be another return mechanic. With distributable points", "one category for each unlocked section. and an additional one that boosts everything"; the fire upgrades "should give an escalating bonus for everything else"; "after the Eddy the game should speed up significantly"; a page of its own "resembling a temporal anomaly"; and the higher sap goals told by "Selene growing bigger and more robust", with "a new animation". Pick: "A. Each upgrade up to x3". Page, pictures, the name Whorls and all texts (version A) approved before they went in.
- **The Eddy gives core memories to place:** the first kindled step is worth 1, the second 2 more, the third 3 more. Eleven places: one for each section reached, and one for everything. A place's next level costs one core memory more than its last. "Share out evenly" does it with one tap.
- **Its own page** in neon green and blue, with the places round the turning Eddy.
- **Five upgrades strengthen everything,** each level more than the last, up to x3: Fire-keeping, Draught root, Ash glaze, Steady burning and the K-7s at the Contested Boughs. They used to feed only the fire. Fire-keeping opens with the kindling, from 10 billion echoes.
- **Whorls,** a seventh growth above Crowns, for whoever the Eddy has touched (55 points in Roots). From the fourth time on they stay open.
- **The Watch:** husks strengthen the Thorns only. What they gave Selene is in the core now.
- **More sap for the sections ahead:** Turnover 1e140 (from 1e130), the Contested Boughs 1e160 (1e145), Tessaly 1e185 (1e158), orbit 1e205 (1e173). Without that, never using the Eddy would be the fastest way.
- **Selene grows back bigger with every core memory placed,** until her root arms and blades meet behind the Hearth Tree at 110. From the Long Dark on she flies in the Eddy's light. Three new story moments by Fable.
- **Always open, from the kindling to orbit:** 18.9 h, from 25.0 with the same player (26.1 was measured with a player that waited too long after the Eddy). Hours to the Long Dark, run by run: 10.65, 4.74, 2.71, 1.41, 0.96, 0.39, 0.19. Looks of 10 and of 3 minutes: about 25 and 29 h, from 35 and 42. Never using the Eddy: no orbit within 60 h. Nothing before the kindling changes. Pinned bot times of Act II changed with the pick.
- **Save:** three new entries, `pts`, `core` and `coreSec`; still version 2. All 25 older test saves load. Core memories and husk upgrades for Selene become places in the core worth at least the same, and sections already open stay open. In games far into Act II the fire itself grows more slowly than before (the older test save at Tessaly: a 26th), while sap, study points and echoes come faster; an hour on, each of these games has made more sap than under 0.28.0. The way to orbit from there: 6.7 h, from 7.2.

## 0.28.0 (2026-12-23): K-7s that can be moved, and the log from oldest to newest
Owner's asks: "a respec/redistribution option for the K-7's in the Garden" and the log entries "from oldest to newest order". Picks: "A: Any time, echoes wait" and "1: Turned, with a Newest button".
- **Gardens, Move all:** lays every K-7 out anew by the choice that stands: a post first, evenly, or like the last return. As often as you like; the limit of 5 above the emptiest post stays. The line beside the button says where they would go.
- **The listening roots:** K-7s moved there bring echoes only from the return after next. New ones count at once, as before.
- **The Ship log** runs from oldest to newest, and Newest jumps to the last entry.
- **Measured, always open, kindling / orbit:** evenly 10.27 / 36.3 h, unchanged; moving to what is needed 9.28 / 34.8 (without moving, the best single post 9.44 / 35.7). Moving everyone to the listening roots before each return as well: the same 9.28 / 34.8; without the wait for echoes it would be 8.86 / 33.6. No pinned bot time changed.
- **Save:** one new entry, `late`; still version 2. All 24 older test saves load as before and stand exactly the same after another hour.

## 0.27.0 (2026-12-23): the Eddy
Owner's asks: wintering with its own tab that "resets everything" but "provides bonuses so getting there gets faster each time", 26 h to planetfall, told as "a temporal anomaly" with a shielded memory core, crossed at Tessaly. Pick: "1. New bonuses and three gifts".
- **The Eddy, a new page from the Long Dark on,** takes the place of wintering. It throws Selene back to year 240: every section and page is earned again, with the hull, K-7s, echoes, memory, studies, the fire and the Watch. The Ship log, stored time and every switch for automation stay.
- **Core memories** take the place of buds: all sap x10, the fire x1.5, pulses x1.2, study points x1.4 each. The last two are new.
- **Three gifts:** WARDEN's codes from the first time on, the closed hull from the second, Boughs, Burls and Crowns from the third.
- **Crossed at Tessaly:** nothing starts over after that.
- **New story by Fable:** four moments for the Eddy, and new texts for the stair, the hive, Tessaly and orbit. The boarders live in the Eddy.
- **Always open, from the kindling to orbit:** 26.1 h, from 14.7. Hours to the Long Dark run by run: 11.0, 4.1, 2.1, 1.5, 0.8. Looks of 10 and of 3 minutes, averages: orbit at 53.4 and 60.7 h, from 45.5 and 54.6. Nothing before the Long Dark changes. Pinned bot times of Act II changed with the pick.
- **Without the Eddy** orbit takes 48.3 h always open, with it 36.3. A player who returns only when the slow-ring hint shows: 38.0 without, 37.2 with it.
- **Save:** one new entry, `high`; still version 2. All older test saves load. Buds stay as core memories; winters from before don't count towards the gifts.

## 0.26.0 (2026-12-23): rings that rise by more and more, and slower bonuses
Owner's asks: the rings a return needs "should rise by more and more, like in Cifi", and the bonuses of the Bark and WARDEN "don't get filled out so soon". Pick: "A. Everything, with new levels".
- **Rings a return needs:** 60, then +1, +1, +2, +2, +3, +3 and so on. A wintering starts the count over. It was +0.3 a return.
- **Grafts:** a K-7 brings a fifth of the echoes it did. Louder echoes and Shared thought go on to level 30 (x2,000), Softer grain to 18 (x4). They and Quicker Heartwood get dearer faster.
- **Bark:** Resin seams go on to 60 (x10 M), Bark-knife kit to 30 (x1,000), Marrow lining to 25 (x20), Sounding boards to 25 (x5), Cradle beams to 20 (x3), and most levels cost more.
- **WARDEN:** five studies go on to level 15 and all cost more: Sap flow (x1 T), Growth forms (x30), Root recall (x200), Deadwood grain (x500), Seedling care (x3). The kindling codes take 80 billion points, not 30.
- **Act II opens at more sap:** 1e108, 1e116, 1e130, 1e145, 1e158, and orbit at 1e173.
- **Nothing bought is worth less:** the levels there were give what they gave, and the new ones climb on from there.
- **Returning whenever the button lights, always open:** 16 returns to the kindling, from 150; the early studies full 3.2 h after the first return, from 0.5 h. The kindling 10.1 h, from 11.3 h.
- **Always open / 10-minute / 3-minute looks, averages:** the Crown 7.2 / 16.8 / 19.9 h (from 6.7 / 14.9 / 18.7), the kindling 10.3 / 21.5 / 25.9 (from 10.7 / 19.9 / 25.0), orbit 25.0 / 45.5 / 54.6 (from 36.5 / 43.0 / 54.3). Pinned bot times changed with the pick. Always open, the Long Current now opens together with the kindling.
- **Save:** one new entry, `rise`; still version 2. All 22 older test saves load with everything they had; the rings they need stay or drop by up to 6. Codes already gathered keep their share, and who had made 1e160 sap or arrived in orbit keeps that. A game that wintered before 0.26.0 goes on from the rings it stood at, and starts at 60 with its next wintering.
- **Seen in older games:** a full Bark has new levels, so New bark and Nurse logs step out of sight until those are made, and what they gave goes on. On the lit tree the codes wait until the new study levels are done, and the bar at the top says so.

## 0.25.0 (2026-12-23): the watch, and the arrival in orbit
Owner's asks: "a fighting section, like the Hunters in Cifi", with "several sections" and "useful technology found in the invader ship to upgrade Selene". Pick: "A. Whole fight and arrival".
- **The Watch, a new page from the Contested Boughs on.** Thorns, thorny guardians grown for it, fight the boarders all the time, also while you are away. Beaten boarders leave **husks**.
- **Six grounds with 20 fights each:** three aboard Selene, then three in the hive ship. No return or wintering starts them over.
- **Husks make** hooks, bark plates and resin for the Thorns, and four upgrades for Selene: Husk plating (sap), Tinder gland (fire), Cold lantern (WARDEN's studies) and Long nerve (every pulse counts more). Three of them are found in the hive ship. From Tessaly on a switch spends husks by itself.
- **The last ground pays what is missing** for Selene's own four, so nobody can run out for good.
- **Act II ends in orbit:** with the hive cut loose and 1e160 sap in one life.
- **Nine new story moments** and a new ending for Tessaly, by Fable; pictures for four sections, the hive, the orbit, the Thorns and the boarders. The owner saw them first.
- **Hours to orbit, always open / 10-minute / 3-minute looks:** 36.5 / 43.0 / 54.3. Nothing before the Contested Boughs changes, and no pinned bot time moved.
- **Save:** two new entries, `fight` and `autoHusk`; still version 2. All 20 older test saves load and play six hours on with every number as in 0.24.0. The story tells of Tessaly once more.

## 0.24.0 (2026-12-23): wintering
Owner's pick: "A: five sections with wintering", its second push.
- **Wintering, the second kind of return,** on the Grafts page from the Long Dark on. Selene drops her leaves and sleeps while the K-7s keep watch.
- **Starts over:** sap, growths, roots, rings, echoes, grafted memory, deadwood, everything made at the Bark, WARDEN's studies and the fire's steps since the kindling. **Stays:** K-7s, the kindled tree, open sections and growths, the closed hull, every switch.
- **Buds:** one for each kindled step past the highest a winter has begun at. Each makes all sap x10 and the fire x1.5 as fast, for good. Ember lists them among what feeds the fire.
- **A hint for when to winter:** at least 4 buds, and half as many as there are. The tab gets its dot then. The game asks before a wintering, as before a return.
- **Four new story moments** by Fable, seen and picked by the owner first. That first look is a rule in `CLAUDE.md` now. "Sprouted, again" no longer says that grafted memory stays for good.
- **Hours to Tessaly, always open / 10-minute / 3-minute looks:** 33.2 / 36.8 / 47.3, from 66.5 / 49.8 / 53.9. Nothing before the Long Dark changes, and no pinned bot time moved.
- **Save:** two new entries, `buds` and `winters`; still version 2. All 19 older test saves load and play six hours on exactly as in 0.23.0.

## 0.23.0 (2026-12-23): Act II, its five sections
Owner's picks: "A: five sections with wintering" (this is its first push; wintering is the next), and "for the K-7's distribution once automated, there should also be an option to follow the last return".
- **Five sections after the kindling:** The Long Current, The Long Dark, Turnover, The Contested Boughs and Tessaly, at 1e105, 1e110, 1e120, 1e132 and 1e145 sap in one life. The bar at the top names the next one, the Log lists those found, and each moves the voyage 30 years on, to 480 at Tessaly.
- **The five fire upgrades of 0.22.0 come one by one**, one with each section: Draught root, Ash glaze, Steady burning, every K-7 warming the fire twice, Fire-keeping. A game kindled in 0.22.0 keeps all five.
- **Nine new story moments**, and a new last paragraph for the kindling, written by Fable (owner's wish).
- **K-7s: at most 5 more at one post than at the emptiest.** After that new ones go where the fewest are. What is already further ahead stays.
- **Gardens, after the first return: "Share evenly" or "Like last return".** New K-7s then keep the shares the posts had at the last return, within the same limit and through later returns, until K-7s are sent by hand again.
- **Hours to Tessaly, always open / 10-minute / 3-minute looks:** 66.5 / 49.8 / 53.9. Nothing up to the kindling changes. One pinned bot time changed with the pick: after the kindling the fire climbs more slowly, and the Long Current opens 4.2 h later, always open.
- **Save:** three new entries, `asLast`, `crewWas` and `early`; still version 2. Every older save loads with all it had.

## 0.22.0 (2026-12-23): the kindling, and the end of Act I
Owner's pick: "C: B plus five new upgrades": the story, WARDEN's codes, a fire that burns on, and one more upgrade for it on every page.
- **WARDEN's kindling codes:** once every study is finished, study points go into them by themselves, 30 billion in all. Ember, WARDEN and the bar at the top show how far they are. A return keeps them.
- **The tree kindles by itself** when it is lit and the codes are complete. Selene catches the current again, WARDEN begins the long waking, and the voyage reaches year 330. Two new story moments.
- **The fire has no last step any more.** Each step after the kindling gives all sap ×10. The Ember root, Kiln, Hearthfire and Warm hands work again.
- **Five new upgrades, all for the fire:** Draught root (Roots), Ash glaze (Bark), Steady burning (WARDEN), Fire-keeping (Grafts), and in the Gardens every K-7 warms the fire a second time.
- **New paintings** for Roots, the Bark, WARDEN and Grafts, each with one more bowl. The echoes to spend stand in the middle at the top of Grafts.
- **Hours, always open / 10-minute / 3-minute looks:** kindled at 10.7 / 19.9 / 25.0, the fifth step after it at 11.0 / 20.3 / 25.4. Nothing before the lit tree changes, and no pinned bot time moved.
- **Save:** three new entries, `codes`, `kindled` and `blaze`, and the four new upgrades; still version 2. Every older save loads with all it had. Points that lay idle on a lit tree go into the codes, and the story tells of the lit tree once more.
- **Roots that follow the last life** keep the Ember root's places while the lit tree waits, and use them again after the kindling.

## 0.21.0 (2026-12-23): Roots that follow the last life
Owner's ask: "for the roots, the automation now only allows to equally distribute, there should also be an option to follow the setup of the previous return too". Pick: "1. Same order as last life".
- **Under Roots, after the first return: "Share evenly" or "Like last life".** Following places the points in the same order as in the life before. Points that life had no place for go to the root with the lowest level.
- The page shows how the last life's points stood. Choosing lays the roots out anew at once.
- Sharing evenly stays the start, and stays fastest in every way of playing that was measured.
- **Save:** two new entries, `follow` and `plan`, about 600 characters; still version 2. No balance number changed, and no pinned bot time moved.

## 0.20.0 (2026-12-23): stored time
Owner's ask: "I want away time. up to 72 hours max stored, and the option for the game to be sped up to speeds 2, 5 and 10 until it runs out. with a switch on the header ... it should be a choice. Like in Cifi", "it shouldnt be totally lost until 72 banked away hours are reached", "choosing normal speed is an option too". Pick: "1. Ask on return, with buying switch".
- **Coming back after 5 minutes or more, the game asks:** keep the time stored, or let Selene grow for it now, as before and up to seven days. Under More one answer can be fixed for every time: Ask, Store or Grow. Shorter absences count as playing, except with Store.
- **The store holds 72 hours.** Only what goes past that is lost, and the question says how much.
- **Speeds 1×, 2×, 5× and 10×** lie over Selene in the header while time is stored; once she is small, one button opens them. Only the extra part comes out of the store. More also has "Use it all now".
- **Automatic buying** has a switch for that time, on at first. Off, no growth, root, deadwood or memory is bought by itself while time away or stored time is used.
- **Closing the game while it catches up** no longer starts the catch-up over: it goes on where it was. Time that passes meanwhile counts too; before, it was lost.
- A hidden page now rests, and the time counts as away when it shows again.
- **Save:** five new entries, `bank`, `pace`, `buy`, `due` and `run`; still version 2. The save of a lit tree grows from 3,434 to about 3,490 characters. No balance number changed, and no pinned bot time moved.

## 0.19.0 (2026-12-23): a picture for each menu, and light that grows with every level
Owner's ask: "something similar, though not analogous button and choice design for all sub menus, similar to the bark. also ... the completion level of each bark section and every other upgrade too could be indicated with some sort of gradually brightening biolumimescence". Picks: "A: own picture for each menu", and the four drifting rooms "Move them to the Log".
- **Roots, WARDEN and Grafts have paintings of their own:** tubers under the stump, seven bowls round an eye of light, pods on a young tree. The Gardens use the five pods of their painting. Tap one to read it, then choose in the panel. The hexagons and the long lists are gone.
- **Blue-green light shows the level** of every upgrade, the Bark's too: dark at 0, brighter with each level, brightest when full. The root or twig to it lights up as well. The numbers stay.
- Without a last level the light is full at 100 bought of a growth in this life, 20 K-7s at a post, 20 levels of New bark or Nurse logs.
- **An amber drop** sits on what can be bought now, and in WARDEN and the Gardens on where points or new K-7s go.
- **Ember:** the five things that feed the fire are coals that glow with their level; a tap opens their page.
- **Studies and posts take two taps:** look, then Study or Send here. "Cheapest first" is gone, as all studies are in view.
- **The drifting rooms are in the Log,** each behind its section, with the Seedling Vaults and the Grafts.
- Choices in view on opening a page at 390 x 866, before / after: Roots 0 of 8 / 8, WARDEN 0 of 7 / 7, Gardens 0 of 5 / 5, Grafts 0 of 7 / 7, the Bark 7 of 8 as before. At 360 x 740 with large text now 4, 5, 5, 4 and 5.
- About 75 KB more to download. Speed and battery on a phone are not measured.
- Looks only: no rule, balance number or save changed.

## 0.18.0 (2026-12-23): Selene in the header
Owner's ask: "display the rotating image of Selene on the header, below the numbers on every screen. I want to see her visual state constantly". Pick: "Large, small while you scroll".
- **She turns below the numbers on every page**, 215 px high at the top of a page. Scrolling down shrinks her to a strip of 104 px, and the page doesn't jump. Opening a page shows her large again.
- **Beside the numbers** on wide screens and on a phone held sideways, where she takes no height.
- **The Log page** no longer has a picture of its own at the top.
- Room for the page at 390 x 866: 429 px while she is large, 540 while small (644 before). At 360 x 700 with large text: 220 and 331.
- **Her bubble fits whole** at every height and turn; in a low, wide picture it was cut off below.
- **On phones up to 360 px wide** the upgrade panels put their text below the name and the button: the longest was 406 px high and no longer fitted between the bars, now it is 233.
- "Moving trunk" off leaves a still picture that follows her state.
- On a slow machine she is drawn less often, so that taps never wait for her.
- She is drawn all the time now, so more battery goes into her; speed and battery on a phone are not measured.
- Looks only: no rule, balance number or save changed.

## 0.17.0 (2026-12-23): clean final numbers
Owner's ask: "The upgrades final, maxed states should not give or have fraction numbers", with Heartbeat, Taut sinews, the Bark-knife kit and Practised hands as examples. Pick: "A: all clean, today's pace".
- **All 29 upgrades that ended on a fraction now end on a whole number,** rounded up, so none ends weaker (Resin seams goes from 700,038 to 700,000, which reads the same). Levels in between climb there in equal ratios; the Heartbeat and Echo roots add 0.1 a level.
- Roots: Heartbeat 1.3 to 2, Echo 1.5 to 2, Sapwood 117.4 to 120, Deep 4.38 to 5, Mender's 6.73 to 7, Listening 9.65 to 10, Cradle 1.81 to 2, Ember 2.65 to 3.
- Bark: Bark-knife kit 190 to 200, Practised hands 11 to 10 pulses, Taut sinews 1.56 to 2, Marrow lining 5.47 to 6, Sounding boards and Cradle beams 1.8 to 2, Kiln 3.14 to 4.
- Studies: Growth forms 13.8 to 15, Root recall 57.7 to 60, The slow beat 1.48 to 2, Deadwood grain 109.95 to 110, Seedling care 1.63 to 2, Hearthfire 6.19 to 7.
- Memory: Sweeter sap 351 to 400 Qi, Quicker Heartwood 1.81 to 2, Softer grain a base step of 5 (was 5.55; its text now gives the base step), Louder echoes 404 to 500, Pod reserve 29.9 to 30 M, Shared thought 837 to 1,000, Warm hands 8.92 to 9.
- **To keep the pace:** sections make pulses 1.25, 1.3, 1.35 and 1.4 times as fast (1.4 to 1.55 before), Boughs, Burls and Crowns 1.2 (1.4), and the fire's first step needs 700,000 heat (380,000).
- **On the lit tree one pulse can finish two cuts:** it counts 11 times and a cut takes 10, so work would be lost otherwise.
- Hours before and after, always open: the Bark 1.04 / 1.00, the Heartwood 2.13 / 2.17, the gardens 4.15 / 4.23, returns 5.31 / 5.27, the Ember Crown 6.88 / 6.73, the lit tree 9.59 / 9.14. The lit tree with 10-minute looks 18.5 / 18.5, with 3-minute looks 22.9 / 22.8. With 3-minute looks the gardens come at 13.9 h (13.2), and with every K-7 at the breaches the lit tree at 14.8 h (13.9). Without the slower steps the lit tree would be at 5.98, 16.1 and 17.3.
- **A running game before the Ember Crown can pulse slower for some hours**, until its upgrades fill: the test save at the Bark goes from 0.67 to 1.26 s, one with the Heartwood from 0.34 to 0.54 s, one at the tenth K-7 from 0.16 to 0.18 s. From the Ember Crown on it stays at 0.1 s. A fire step in progress keeps its heat against the higher price.
- Effects show no empty decimals: 1 K, 30 M.
- **Cold review, fixed before the push:** the Softer grain text named a step that holds for the base only; whole numbers still showed decimals (1.00 K); notes that said too little about running games.
- The save format is unchanged; levels are saved, never what they give.

## 0.16.0 (2026-12-23): Selene from outside
Owner's asks: "moving animations and short moving/rotating displays of the ship and it's interiors"; "take inspiration from Moya from Farscape and the White Stars from Babylon 5"; "the damage should show with a gradually repaired state"; "remove the filling blue circle around the trunk". Pick: C, the hybrid, with everything, and "a faint amber shimmering/rippling bubble around the ship".
- **The ship heads the Ship log:** a seed pod with a leaf prow, root arms that close in a hoop round the Hearth Tree, and leaf fins. She turns slowly among the stars. Shape and paintings are our own.
- **She shows the game's state:** eighty wounds that close one by one and leave amber scars; sap in her veins from the Galleries on; lights with WARDEN; green with the gardens; a flame for each step of the fire. Nothing new is saved.
- **The bubble:** a faint amber shell with slow ripples holds the air the Hearth Tree burns in.
- **The page pictures drift** on Roots, WARDEN, Gardens and Grafts, and their sap glows. Ember and the Bark stay still, because flames and buttons sit on fixed places there.
- **Two new rooms:** the Seedling Vaults with the first story, the stasis groves with "The sleepers".
- **The blue circle round the trunk is gone.** The trunk is larger by a sixth in the top bar, and its amber heart swells with each pulse.
- "Moving trunk" off stops all of it. Without WebGL the still pictures stay.
- About 220 KB more to download. A room takes 2 ms a picture on a machine without a graphics chip, the ship 35 to 40 ms at this size (corrected in 0.18.0: the 13 to 18 ms first given here were measured without the bubble); not measured on a phone.
- Looks only: no rule, number or save changed, no bot time moved.

## 0.15.0 (2026-12-23): the voyage's year
Owner's idea: "no set year, it's done when it's done, the timeline can be dynamic based on the accelerating loop times". Picks: "B: the year follows progress", then "Even steps, Year N of 480".
- **The Ship log gives the year:** "Year 240 of 480" when K-7 first wakes, and 5 more with each step forward: a section opened, the hull closed, returns, each step of the fire. Act I has 17 steps, so the Hearth Tree is lit in year 325.
- **Each log entry carries its year.** A moment told late, such as a return after the fire has begun, takes the year of the entry before it, so the years never run backwards.
- **Why progress:** measured on 0.14.0 to the lit tree, always open / 10-minute / 3-minute looks: rings 3,333 / 452 / 191, lives 38 / 4 / 1, pulses 707,440 / 815,442 / 1,125,605. A year per ring would pass 480 for two of three players. Progress is the same for all, and 480 waits for the end of the game.
- A help answer, "What year is it?".
- **Cold review, fixed before the push:** Burls were dated to the Bark's year and moved by 5 when it opened; in a game from before 0.8.0, the early return moments pulled every later entry up to the newest year. Now each entry keeps the year it was told in, checked against a played game.
- The year hangs on progress alone: no rule or balance number reads it, the save has no entry for it, and no bot time moved.

## 0.14.0 (2026-12-23): the texts in one voice
Owner's asks: "calling it mending wounds when there are no wounds left is inconsistent"; "go over the whole game and rewrite if necessary". Picks: B (all fixes and a full story rewrite), then "I approve the full rewrite" after reading the texts.
- **The Bark mends until the hull holds, then prunes.** The line reads "Mending wound 12 of 80" up to the eightieth wound and "Pruning old bark, cut 81" after it. The label on the trunk, the away report and the help follow. The story moment "The hull holds" says so.
- **All 31 story moments rewritten in one voice:** the seedling is "you", WARDEN is "it", "she" is Selene alone. 28 of them changed. Two have new titles: "The first Rootlet" and "A channel fills".
- **Contradictions gone:** one seedling mends before the gardens; WARDEN enters every tended seedling as K-7 and notes their names beside it; the garden seedlings grow once the door is open; "the vault's thinking-knot" is WARDEN.
- **WARDEN's log is dated** "entry of year 120 of 480", the year of the shower. No text says which year it is now (owner: "no set year, it's done when it's done").
- **Short texts:** Practised hands, Mender's root, the breaches, three section subtitles, "Quicker Heartwood", and the memory button says Graft. Help answers say "graft" and "upgrade" where they said "buy".
- Texts only: no rule, number or save changed, no bot time moved. Story ids are the same, so a Ship log shows the new wording for moments already told.
- Planted faults on `js/rules.js`: see the push report. No cold review: rules, balance and saves are untouched.

## 0.13.0 (2026-12-23): painted heartwood
Owner's asks: "smoother and more ornate, more biomechanical and organic/magical wood growth themed"; "B, you can also redraw buttons and animations in this style ... consistency is key". Picks: style B, then "Yes, all of it".
- **Page pictures** for Roots, WARDEN, Gardens, Grafts and Ember, next to the Bark's trunk. **Six growth pictures** in place of the line drawings.
- **Buttons** are carved frames of twined root: dim out of reach, lit when they can be pressed. Hexagons are wood, switches a bead that turns into a pearl, bars sap in a groove.
- **Moving parts:** one flame on the Hearth Tree for each step of the fire, a slow glow on the page pictures, a shine along the bars. The trunk's rings lie on a painted slice of wood. "Moving trunk" off, or the device's own setting, stops all of it.
- Size: 19 new files, about 205 KB, all offline. Load on the Ember page in the test browser: 11.4% with the movement, 9.7% without. Not measured on a phone.
- The page pictures push the content down by 135 to 190 px on a phone. The small icons in the menu stay line drawings: painted ones would blur at 24 px.
- Rules, balance and saves are unchanged. Fallback branch: `fallback/2026-12-23-before-painted-wood`.

## 0.12.0 (2026-12-23): the living trunk, and a use for spare deadwood
Owner's asks: "display the upper limits. for the overflowing deadwood after everything is maxed, there should be a use implemented"; "a new look for the bark menu, themed appropriately"; picks "living trunk for the bark page, please" and "go with your recommendation for deadwood use".
- **The Bark page is a living trunk:** ten bowls grown into the wood round the wound, joined by roots of resin. Tap one to see what it does, then make it. A ring of resin shows its level against its limit, and what can be made glows slowly. The glow rests with "Motion" off.
- **New bark:** every layer doubles all sap. **Nurse logs:** K-7s grow 1.1 times as fast. Both show up once the rest of the Bark is done, cost 20 T deadwood at first and 2.5 times as much each time, and have no last level. "Spend by itself" makes them too. Nurse logs stop at the 99th K-7.
- **The Kiln counts as done once the tree is lit**, where it did nothing more, so its last levels take no more deadwood.
- Bots, after 3 days, always open / 10-minute / 3-minute looks from 8:00: 25 / 6 / 25% of all deadwood unused (was 100%), 78 / 78 / 77 K-7s (was 72 / 72 / 71), best life 1.7e121 / 2.9e128 / 8.4e127 sap (was 3.0e117 / 6.0e123 / 1.6e123). The first level comes after 10.6 / 14.0 / 18.5 h.
- **Price step 2.5** (owner's second pick, "each level costs 2.5 times the last"): the cold review found that at 1.5, sending every K-7 to the breaches beat all else by 25 orders of magnitude. Now the breaches and the sap lines end up equally good.
- Every time up to the lit tree is as in 0.11.0. No pinned time changed.
- A panel opened by a tap now comes fully into view between the bars, also under Roots and Grafts, on small phones and with large text.
- The page is 848 px high on a 390 px phone with everything open. The picture works offline and in the single-file copy.
- Working out a week away takes 15.5 s in the test, was 19.5 on the same machine right after. Prices and powers are kept once worked out; five hours on from the gardens save, every number is the same as in 0.11.0.
- Save format stays 2, two new entries (`bark.newbark`, `bark.log`), 20 more characters. Fallback branch: `fallback/2026-12-23-before-living-trunk`.

## 0.11.0 (2026-12-23): a smoother start, and Roots on the lit tree
Owner's pick: A, after the two weak spots the cold review of 0.10.0 found.
- **The Galleries open after 110 pulses too** (9.2 min), not only at 5,000 sap. Someone who plants one Rootlet and leaves finds Roots after 9 min (was 50), and the Bark after 1.1 h (was 1.5) if they are back by then.
- **Taproots cost 500 sap** (was 1,000). The first one comes about 2 min before the Galleries (was 24 s), and one or two Runners buy themselves before Roots open.
- **Automatic Roots leave out the Ember root once the tree is lit**, where it does nothing, and take its points back. The best life in 2 h after the lit tree makes 4.4e93 sap (was 2.2e93). By hand it can still be placed.
- The bar at the top names both ways to the Galleries and shows how near the nearer one is.
- **Upper limits:** the Bark and WARDEN's studies show each level with its limit, such as "Level 3 of 40" (owner's ask: "display the upper limits").
- 5-second looks, minutes to the Bark / Heartwood: every 30 min 95 / 189 to 77 / 171, every 45 min 118 / 220 to 86 / 189, every hour 104 / 218 to 93 / 212, every 3 h 188 / 379 to 187 / 384.
- Bots, Spend echoes button: every time to the Crown and the lit tree as in 0.10.0, within 0.02 h. No pinned time changed.
- Save format unchanged. An older first life with 110 pulses behind it finds the Galleries open on its next pulse. Fallback branch: `fallback/2026-12-22-before-smooth-start`.

## 0.10.0 (2026-12-22): growths buy the ones before them
Owner's ask: "each generator (growth type) unlocked not only increases, but autobuys the previous ones ... if you have roots, you no longer even have to buy any growths at all ... measure and adjust the relevant numbers so this doesn't lead to a slowdown". Pick A.
- **The chain:** with a Runner, Rootlets buy themselves; with a Taproot, Runners do too. They pay the usual price, dearest affordable first. The newest growth is bought by hand.
- **From the Taproot Galleries on, every growth buys itself**, later ones as soon as Roots open them, in every life. The growth switches are gone.
- **First prices:** Runners 100 sap (was 300), Taproots 1,000 (was 20,000), the Galleries' door 5,000 sap in one life (was 300). At the old numbers the Galleries came before the first Runner, so the chain would never have shown; the chain with the door behind Taproots at the old prices made the Bark and the Crown 8 min later.
- A new game, always open: first Runner after 2.8 min (was 4.3), first Taproot 8.5 (was 13), Galleries 9 (was 3), Boughs bought 28 (was 31).
- Bots, Spend echoes button, hours to the Bark / Heartwood / gardens / returns / Crown, 0.9.0 to 0.10.0: always open 1.06 / 2.14 / 4.16 / 5.32 / 6.89 to 1.04 / 2.13 / 4.16 / 5.31 / 6.88; 10-minute looks 3.10 / 5.58 / 9.49 / 10.64 / 14.85 to 3.08 / 5.55 / 9.47 / 10.62 / 14.84; 3-minute looks 4.58 / 7.83 / 13.44 / 14.90 / 21.34 to 3.23 / 7.37 / 13.15 / 14.66 / 18.68. The big gain with 3-minute looks comes from two of the seven start times (8:00 and 10:00), whose Crown now just makes the evening, 13.5 h instead of 22.5; the other five gain up to 0.6 h. With 1-minute looks the same two start times go the other way, 13.2 to 22.5 h (cold review). The tenth step of the fire stays at 9.6 h. Pinned times changed with this pick.
- **Slower for players who do almost nothing in the first minutes** (cold review): with one Rootlet and then nothing, the Galleries take 50 min instead of 8 and the Bark 90 instead of 66. With 5-second looks every 30 min the Crown takes 9.9 h instead of 9.1. Most other habits are as fast or faster.
- The Taproot's half of the chain hardly shows: the Galleries open 14 to 24 seconds after the first Taproot, before most players see a Runner buy itself.
- Leaving out cheap growths by hand gains 2 min at most, so nothing is lost by letting them buy themselves.
- Running games: open Galleries stay open, growths that were switched off buy themselves now. Of the ten save fixtures from before the Crown's door, 0.8.0 and older, nine reach the Crown as soon as before or sooner; `v1-galleries` takes 4.92 h instead of 4.86.
- Save format stays 2 and no entry is new or gone. `auto` stays in the save, always on, for older builds. Fallback branch: `fallback/2026-12-22-before-growth-chain`.
