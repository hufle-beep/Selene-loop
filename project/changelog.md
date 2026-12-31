# Changelog

Newest first. Past 20,000 bytes the oldest entries move word for word to `changelog-2.md`.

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
