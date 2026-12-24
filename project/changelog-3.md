# Changelog, the oldest entries

Moved word for word from `changelog-2.md`. Newest first.

## 0.9.0 (2026-12-22): the Ember Crown
Owner's asks: "go ember crown"; each new section adds one upgrade to every menu before it. Pick A, "the fire grows with every pulse".
- **The Ember Crown** opens at its door (1e75 sap, unchanged) and has its own page, Ember. The Hearth Tree's fire grows on every pulse, with nothing to press. It has ten steps: the first needs 380,000 heat, each next one 1.8 times as much.
- **Each step makes every pulse count once more**, up to 11 times: growths, sap, pulse rings, wounds, studies, K-7s and the fire itself.
- **Five upgrades that feed it:** Ember root (x1.05, 20 levels), Kiln in the Bark (x1.1, from 100 M deadwood, 12), Hearthfire under WARDEN (x1.2, from 200,000 points, 10), every tended K-7 wherever it works (x1.05), Warm hands in the Grafts (x1.2, from 10 B echoes, 12).
- After the tenth step the tree is lit and the game waits there; the kindling is a later step. Three new story moments, and the Crown's own text is rewritten.
- Bots, Spend echoes button, hours from the Crown's door to the tenth step: always open 2.71 (first step 0.35), 10-minute looks 3.6, 3-minute looks 4.2 (averages of 7 start times). All K-7s placed by hand from the door on: breaches 2.42, sap lines 2.92, root beds 2.93.
- **Nothing before the Crown changed:** all ten older save fixtures reach its door in the same time as in 0.8.0, to the hundredth of an hour, with the same pulse length on loading.
- Games that stood at the door in 0.8.0 are told that it is open. They light the tree in 2.72 h, or in 1.91 and 1.35 h after waiting there for 3 and 8 h.
- Working out a week away takes about 14 s in the test, was 19 s on the same machine: a pulse works out what all growths share only once.
- Save format stays 2: new entries `fire`, `burn`, `life.graft` points in `coal`, `bark.kiln`, `study.hearth`, `mem.warm`, 67 more characters on every save. Saves without them load with the fire cold. Fallback branch: `fallback/2026-12-22-before-ember-crown`.

## 0.8.0 (2026-12-22): returns come last, and every section adds to the ones before
Owner's asks: "switch grafts and roots. follow the Cifi logic more closely"; "push the returns even further back, after the Warden ... available after the crew is awakened ... the number of K-7's able to be used per return"; "with the number of unlocked modules escalating and growing retroactively after each new unlocked section". Pick A.
- **Roots** are now the points for rings (before: grafts), with the ring progress on the same page. They open with the Galleries, which now open at 300 sap (before: the first return, or 1M). Levels of sap, growths, deadwood and study points multiply (x1.1, 1.03, 1.1, 1.12) instead of adding.
- **Growths:** Boughs, Burls and Crowns open for good at 11, 26 and 40 points placed. WARDEN comes with the Heartwood. Neither costs echoes any more.
- **Grafts** are now the returns (before: roots), the last page. They open with the tenth tended K-7. A return needs 60 rings, 0.3 more after each, and brings 10 times the echoes of its rings for every tended K-7. Root memory is called grafted memory.
- **Upgrades that grow:** the Bark adds 1, the Heartwood 2, the gardens 3, returns 4. New: Cradle root, Sounding boards, Cradle beams, Seedling care. Echo root, Marrow lining, Root recall and the listening roots stay out of sight until returns open.
- A tended K-7 takes 4,000 pulses at first (was 1,500).
- **Switches:** Roots with the Bark, always shared out evenly, also when a new root shows up; memory with the Ember Crown.
- Bots, hours to the Heartwood / gardens / Ember Crown, 0.7.0 to 0.8.0: always open 2.38 / 4.61 / 6.97 to 2.14 / 4.16 / 6.89; 10-minute looks 5.7 / 9.9 / 16.3 to 5.6 / 9.5 / 14.8; 3-minute looks 9.5 / 15.6 / 26.0 to 7.8 / 13.4 / 21.3. Pinned times changed with this pick.
- Running games, hours still to go to the Ember Crown, 0.7.0 to 0.8.0: Galleries save 5.81 to 4.82, Bark 4.52 to 3.49, Heartwood door 3.52 to 3.62, with studies 3.34 to 2.35, with every switch 3.21 to 3.20, gardens 0.97 to 0.84, a first life 6.86 to 6.64. Pulse length on loading is unchanged in all seven.
- Save format stays 2: new entries for the four upgrades, and `plan` (the last seedling's order) is gone. A gardens save goes from 3,818 to 3,225 characters, a first life from 1,057 to 1,090. Fallback branch: `fallback/2026-12-22-before-returns-last`.

## 0.7.0 (2026-12-22): the Canopy Gardens, and pulses that shorten with progress
Owner's asks: tended seedlings (CIFI's crew); "revise the speedup of the pulses. Make it escalating instead of one big jump at the beginning"; "as the player advances, the shortening does too, in an escalating manner, like every other upgrade". Pick A.
- **Pulses:** the jump of 2.2 at the first return is gone. Sections speed them up by 1.4, 1.45, 1.5 and 1.55, each remembered growth (Boughs, Burls, Crowns) by 1.4. Quicker heartwood gives 3% a level (was 12%), the Heartbeat graft 3% (was 10%). New: Taut sinews in the Bark (3%) and the study The slow beat (4%). The shortest pulse is 0.1 s (was 0.2 s).
- **Tended seedlings:** once the gardens are open, one grows every 1,500 pulses, each taking 12% longer, up to 99. Each works at one post for good: all sap x2.5, growths made by growths x1.15, echoes x1.3, deadwood x2.2 or study points x1.3. New ones go to a chosen post, or are shared out evenly by a switch; without either they wait. Both start off. WARDEN's desk takes nobody before WARDEN is remembered.
- **A page for the gardens**, and the next door: the Ember Crown at 1e75 sap, closed for now. Saves that had found the gardens as a closed door are told of the opening.
- At 0.1 s the light ring on the small trunk stands still, and pulse upgrades say that they do nothing more.
- Bots, hours to the Heartwood / gardens / Ember Crown with every switch on, 0.6.0 (without seedlings) to 0.7.0: always open 2.68 / 4.53 / 13.1 to 2.38 / 4.61 / 6.97; 10-minute looks 6.2 / 14.8 / 32.6 to 5.7 / 9.9 / 16.3; 3-minute looks 6.8 / 19.8 / 45.1 to 9.5 / 15.6 / 26.0. Pinned times changed with this pick.
- Running games: a pulse goes from 1.05 to 1.48 s after an hour of play, is about the same from two to three hours, longer again from about 3.5 h until the gardens open (0.27 to 0.33 s after 4 hours), and shorter after that.
- Save format stays 2, with new entries (`crew`, `free`, `tp`, `post`, `share`, `bark.sinew`, `study.tempo`), 129 more characters on a save of 3,122. Saves without them load with all of them empty or off. Fallback branch: `fallback/2026-12-22-before-gardens`.

## 0.6.0 (2026-12-22): the menu redesign
Owner's asks: "Each upgrade section gets its own tab ... the sections move out from the ship to the log"; "everything not unlocked stays hidden until it unlocks, but the bar at the top still shows the progress to the next mechanic unlock"; "the growths should be whole pushable buttons". Pick A.
- **Pages:** Growths, Roots, Grafts, Bark and WARDEN in the bottom bar, with icons. Log and More are icons at the top. The Ship page is gone: deadwood is under Bark, the studies under WARDEN, the list of sections in the Log.
- **Out of sight until open:** pages, memories, sealed grafts, later sections, and help about them. Roots comes with the first ring.
- **The bar at the top** also shows the way to the first ring, the first return and WARDEN's 500 echoes.
- **Growths** are whole-card buttons (358 x 72 px at 390 px, were 98 x 48), with the switch below. Their descriptions moved to the help.
- Page heights at 390 px: Roots 1,873 to 1,362 px, with Grafts 625 px on its own; Ship 2,051 px became Bark 779 and WARDEN 880 px. The header is 23 px taller.
- No rule, bot time or save changed. Fallback branch: `fallback/2026-12-22-before-menu-redesign`.

## 0.5.0 (2026-12-22): automation per section
Owner's ask: "gate automation unlocks per section ... unlocking the taproot galleries is what gates the automation for seedling vaults, shattered barks unlocks automation for roots, unlocking the heartwood unlocks automation for the shattered bark"; deadwood "most expensive affordable to cheapest". Pick A.
- **The Taproot Galleries** open the switches for growths (before: the first Runner). The first return now opens the Galleries too, besides 1M sap in one life.
- **The Shattered Bark** opens the switches for grafts and, new, for root memory: it spends the echoes at each return, dearest first, before the next life starts.
- **The Heartwood** opens a new switch for deadwood: the dearest that can be made, looking again after each.
- Every switch starts off. Returns stay by hand, and WARDEN's move-on switch is as before.
- The story, the help, the return dialog and the goal line say so. The help no longer names automation from sections that are still closed.
- Running games: a first life that had its growth switches keeps them, and automatic grafts that are on stay on. Once switched off before the Bark, that switch comes back with the Bark.
- Bots, hours to the Heartwood / to 1e45 sap, 0.4.1 by hand to 0.5.0 with every switch on: always open 2.33 / 4.17 to 2.68 / 4.53; middle of 25 habits 2.79 / 5.03 to 2.82 / 5.79; 10-minute looks 6.1 / 15.6 to 6.2 / 14.8; 3-minute looks 6.8 / 17.3 to 6.8 / 19.8. With root memory left by hand: 2.23 / 4.25, 2.80 / 5.10, 6.0 / 13.3 and 6.8 / 16.6. Pinned times changed with this pick; the player who returns only on the hint goes from 3.46 to 4.33 h.
- Save format stays 2, with two new entries (`autoMem`, `autoBark`), 31 more characters on a save of 3,091. Saves without them load with both off. Fallback branch: `fallback/2026-12-22-before-section-automation`.

## 0.4.1 (2026-12-22): a slower first pulse, woken by the first return
Owner's ask: "The initial pulse should be 5 seconds, not 2, but recalculate the bonuses that reduce the pulse speed, so the overall game takes the same time as now". Picks: A, then A again once the build showed that the Spend echoes button bought the first design's big jump too late.
- A pulse takes 5 seconds in the first life, was 2. The first return wakes the Heartwood: every later life beats 2.2 times as fast.
- The Heartbeat graft gives 10% a level, was 4%. Quicker heartwood stays at 12%.
- The return dialog, the line under the return button, the help and the story after the first return say so.
- Bots, hours before and after, to the Heartwood's door / to 1e45 sap: always open 2.19 / 4.56 to 2.33 / 4.17; middle of 25 habits 2.78 / 5.07 to 2.79 / 5.03; 10-minute looks 5.8 / 12.9 to 6.1 / 15.6; 3-minute looks 7.9 / 17.8 to 6.8 / 17.3. With the Spend echoes button: 2.59 / 4.82 to 2.80 / 4.96, looks 6.5 / 14.7 to 6.5 / 13.9 and 8.3 / 22.6 to 6.8 / 21.8. Pinned times changed with this pick.
- The start is slower: the second Rootlet after 40 seconds (was 16), a return opens after 1.9 minutes (was 0.8). Someone who never returns needs 79.8 h to the door (was 40.4), 3.46 h with the hint. One early return and then none leads to about 25 h if it came within 15 minutes, was 6 minutes. Two of 25 return habits with the Spend echoes button stall the same way, at 28 h; following the hint ends it.
- The shortest pulse stays 0.2 seconds. With ten Heartbeat grafts, Quicker heartwood reaches it at level 16, was 18.
- Save format unchanged. A running game with a return behind it beats 12% slower than before without Heartbeat grafts, and faster with three or more. A game still in its first life beats at 5 seconds from now on.

## 0.4.0 (2026-12-22): WARDEN's studies, and a new order for automatic growths
Owner's asks: CIFI's research with points per pulse, one toggle that stays, a gate, points cleared by a return, a new graft and memory, prices weighted by what a study is worth, a sorting toggle; "A go"; "the growth autobuy should also follow the most expensive affordable logic".
- **The gate:** the root memory "Remember WARDEN" (500 echoes, needs Burls), shown once the Heartwood is open.
- **Points:** a bar fills every 30 pulses; 1 point, 10% more for each ring. More through the root memory "Shared thought" (x1.4 a level) and the Listening graft (+25% a level), which takes the last sealed place in the honeycomb.
- **Studies** (under Ship, 10 levels each, kept for good): Sap flow x10 all sap, Growth forms x1.3, Root recall x1.5 echoes, Deadwood grain x1.6. First levels 2,000, 1,400, 1,100 and 500 points, then x2.2 a level. The prices follow the hours a study saved the test players: 100, 70, 55 and 25% of Sap flow.
- One study is switched on and stays on after a level. Points wait when it is full or none is chosen. A return clears waiting points only.
- Two switches, both off at the start: "Cheapest first" sorts the list, "Move on by itself" sends the points to the cheapest study after each level.
- **Growths that grow by themselves** now take the dearest one there is sap for, looking again after each. Before, the highest growth went first.
- **Next goal:** the Canopy Gardens' door at 1e45 sap in one life. It stays shut until the gardens are built.
- Bots, hours to the Heartwood's door, before and after the new order: always open 2.20 to 2.19, 10-minute looks 4.53 to 4.55, 3-minute looks 7.08 both. Pinned times changed with this pick. Hours to 1e45 sap in 0.3.5, with the new order alone, and with the studies too: usual bot 9.21, 6.57, 4.56; middle of 25 habits 9.21, 8.53, 5.07; 10-minute looks 13.5, 13.4, 12.9; 3-minute looks 19.1, 19.1, 17.8.
- **Save format 2.** Version 1 saves load with nothing lost and start with empty studies. Fallback branch: `fallback/2026-12-22-before-studies`.

## 0.3.5 (2026-12-22): a hint when pulse rings get slow
Owner's ask: go on with the next steps, first the test bots that took about 28 h. Pick A.
- **Why they stalled:** such a bot returns once no ring has closed for a fifth of the life. Each pulse ring takes 25% more pulses than the last, so the next one always closes just before that. Its first return came too early to afford Boughs, and it never returned again. A player who waits for rings to stop would do the same. It is no dead end: a return at any point leads to the door.
- Once a pulse ring takes more than 10 minutes and a return is open, a line under the return button says so and names the echoes a return brings now. "When should I return to the roots?" under More mentions it.
- Bots, always open, hours to the Heartwood's door: someone who never returns 40.4, someone who returns only when the hint shows 2.99 (7.1 and 7.9 with 10- and 3-minute looks). Slowest of 50 return habits 28.08 without the hint, 4.02 when it is followed too.
- Rules, pace and save format unchanged; the pinned bot times are the same.

## 0.3.4 (2026-12-22): a countdown on the return button
Owner's ask: "add a countdown to the button, showing how many rings needed to be able to return". Pick A.
- While a return is not open yet, its button says "Return in 5 rings" and counts down to 1. Before, it named the total ("Needs 19 rings"), which still stands below it.
- Only the text changed: rules, pace and save format are the same.

## 0.3.3 (2026-12-22): a button that spends echoes
Owner's ask: returns not automated yet, "provide a button to automatically distribute remaining echoes", most expensive to cheapest. Pick A (everything, dearest first).
- **Spend echoes** on the Roots page buys the dearest memory you can afford, looks again because prices rise, and goes on until nothing more can be bought. A short message names what was bought. Buying by hand works as before.
- One new question under More, "How do I spend echoes?".
- Roadmap: automatic returns moved to later.
- Pinned bot times and the save format unchanged.

## 0.3.2 (2026-12-22): automation from the first Runner, by choice
Owner's asks: "no automation return limit", pick A (R); "the player has to choose to toggle it per game".
- The automation switches appear once the first Runner is grown, about 2 minutes in, and stay for good. Before, they came with the first return.
- Every switch starts off in a new game, grafts included. Each game keeps its own choice; games that exist keep theirs, except a first life from 0.3.0 or 0.3.1, where nobody had seen a switch yet: there they are off.
- Bots, hours to the Heartwood's door, 0.3.1 to 0.3.2, with switches turned on as they appear: always open 2.20 both, 10-minute looks 5.8 both, 3-minute looks 9.1 to 7.9. The pinned time for 3-minute looks changed with this pick.
- `CLAUDE.md`: Claude merges a picked push itself (owner's pick). Save format unchanged.

## 0.3.1 (2026-12-22): pulse rings fill from 0
Owner's ask: "each pulse ring has to fill from scratch again". Pick A (F10).
- Each pulse ring starts at 0 and needs its whole amount: 10 pulses, then 25% more per ring. Before, one count ran through the whole life: 22 pulses, then 30% more.
- Bots, hours to the Heartwood's door, 0.3.0 to 0.3.1: always open 2.24 to 2.20, 10-minute looks 5.9 to 5.8, 3-minute looks 9.1 both. Pinned times changed with this pick. The Taproot Galleries open at 0.36 h, was 0.18 h.
- Save format unchanged. A running life keeps its closed rings, and pulses beyond them count towards the next one.

## 0.3.0 (2026-12-22): no bonus for buying, early automation
Owner's ask: no manual play bonus, full automation as the eventual goal. Pick A: TX + RB + A1 + LG + DC.
- **RB:** the 10% each bought growth gave is gone. Each ring makes every growth 14% stronger for that life.
- **A1:** growths and grafts work by themselves after the first return, was the fifth. The switches start on, also in saves that never saw them.
- **LG:** automatic grafts start the last order over when it runs out, and pass by full grafts. Taking grafts back switches them off.
- **TX:** Softer grain shows how much smaller the step between sap rings gets; the line about growing by hand is gone; the story moment on automation fits the first return.
- **DC:** three rules from the project instructions added to `CLAUDE.md`; the handover knows that the game link and the history protection are live.
- Bots, hours to the Heartwood's door, 0.2.0 to 0.3.0: always open 2.42 to 2.24, 10-minute looks 9.9 to 5.9, 3-minute looks 24.2 to 9.1 (looks averaged over 7 start times). Pinned times changed with this pick.
- **From the cold review:** a tampered save can no longer smuggle in a graft that does not exist (it would have frozen the game), full grafts in the order leave even shares to the rest, and taking grafts back leaves the switch on while there is no order yet.
- Save format unchanged. A life already running when the update arrives changes speed: the old bonus goes, the ring bonus comes.

## Project safety rules (2026-12-22, no new game build)
Owner's pick B: HI + SV + SC + OW + PF + CR + CH. KEY (moving the app's key out of the repository) was not picked.
- The rules are in `CLAUDE.md`. `tools/mutate.js` plants faults, `project/review-checklist.md` guides cold reviews, `.github/rulesets/protect-history.json` is ready to import on GitHub.
- New tests: every save version has a fixture, broken counts, the switch to scientific numbers, the sap ring text, a return at exactly the rings needed, rounding of echoes and prices, no e-mail addresses, outside addresses and app permissions, the history rule.

## 0.2.0 (2026-12-22): the Roots page, the web address, the Android app
Owner's picks and asks: Roots page A (LC + MT + CC + GH), "create the android app and the game link too", "look to ST-Shared and Ash and Bone" for app, structure and workflow, "establish a roadmap".
- **Roots page:** the loop console, root memory as a tree of hexagons with levels and a panel for now and next, green, yellow and red cost colours, and grafts as a honeycomb (moved here from Ship). Balance and saves unchanged.
- **Android app** (`android/`, `.github/workflows/android.yml`), adapted from Bone and Ash: finds its own updates, shares a save as a file, keeps the last five builds.
- **Web version:** plays offline after the first visit (`sw.js`), installable (`manifest.webmanifest`).
- **Structure as in Bone and Ash:** `js/`, `css/`, `icons/`, `project/`, `tools/`, `tests/`; a restore point on each of the newest five commits; `tools/onefile.js` packs a single-file copy.
- **Tests:** `tests/project.test.js` (shipped files, versions, ids, app key, no secrets, doc sizes); browser checks for the Roots page, the app and offline play. The browser checks now run over http: Chrome can drop a file:// page's storage on a reload, which made "time away is reported" fail now and then.

## 0.1.0 (2026-12-22): the core loop
Owner's pick B: CH + RR + GR + DW + AU (`project/options-core.md`).
- Six growths, pulses, sap and pulse rings, returns, echoes and eight root memories.
- Seedling Vaults, Taproot Galleries (five grafts), The Shattered Bark (80 wounds, four upgrades), up to the Heartwood's door.
- Growths and grafts by themselves from the fifth return; time away for up to seven days.
- 22 story moments, Ship log, options, three save slots, save as text, help.
