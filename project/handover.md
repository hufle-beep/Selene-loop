# Handover

**Now:** build 0.57.0. Acts I and II are complete: five sections, the Eddy, the watch against the boarders, the arrival in orbit, and houses that begin to grow. The ladder of challenges is done. 72 feats, 24 after orbit. **Next:** the owner picks from `roadmap.md`. **Texts and art go to the owner for a first look before they go in** (`CLAUDE.md`). GitHub Pages is on (https://hufle-beep.github.io/Selene-loop/) and the history protection is active.

**Direction (owner, 2026-12-22):** the game unfolds towards full automation, as in CIFI. The aim is that nothing rewards playing by hand; the Eddy, and choosing what to study and where seedlings work, still need it.

**Standing rules for the design (owner, 2026-12-22):** each new section adds one upgrade to every menu before it, so every step brings more than the last (1, 2, 3, 4, 5). Returns are the last part of Act I's core, after WARDEN and the crew.

## Where things are
| Path | What |
|---|---|
| `index.html` | the page itself, no build step |
| `js/fault.js` | loaded first: the bar for faults and failed saves |
| `js/rules.js` | rules and balance tables, saves; no screen access, no randomness |
| `js/story.js` | the story moments |
| `js/ship.js`, `js/ship-mesh.js` | the turning ship and the drifting rooms (WebGL); her shape |
| `js/app.js` | screen, input, saving, the app's update check |
| `css/`, `icons/` | look, fonts (with their licences), pictures (`css/art/`), icon |
| `css/art.css`, `css/art/`, `tools/art/` | the painted look, its pictures, how to remake them; rules for new ones: `tools/art/README.md` |
| `sw.js`, `manifest.webmanifest` | offline play and installing from the browser |
| `android/` | the app: a WebView around the same files |
| `.github/workflows/` | builds the app, tags restore points |
| `tools/`, `tests/` | bots, the full check, the single-file copy; every test (`tests/README.md`) |
| `project/` | this file, roadmap, changelog, restore points, options; `measured.md`: why, with numbers |

## How it works
- The scripts are plain ones, loaded in order: fault, rules, story, ship-mesh, ship, app.
- **Move all**, `S.early` and `scroll-padding-top`: `measured.md`.
- Everything happens on a pulse, in whole milliseconds, so time away gives exactly what time played gives. `S.at` is the moment played up to.
- Saves: `seleneloop.slot.1` to `.3`; the rest under "Saves that can't be lost". Options: `seleneloop.set`. `fromSave` cleans everything it reads.
- The web address shares its origin with the owner's other games on hufle-beep.github.io, so every key and cache name starts with `seleneloop` or `selene-loop`.

## Saves that can't be lost (0.31.0)
- Owner's pick "A. Save safety" (2026-12-24). Tests: `safety` in `browser.js` (`ONLY=safety node tests/browser.js` runs one group).
- **Copies of slot N:** `copy.N.0` to `.2` (each key starts with `seleneloop.`), `before.N.0` to `.2` (games that were replaced; `keepBefore` gives up an earlier state of a kept game, or the least grown), `bak.N` (the last opening). `copyShift` moves the timed ones at 5 min, 30 min and 2 h, and each hands on what it held, so they never all hold the same moment. Damaged ones: `damaged.N`, the one before it `damaged2.N`.
- **`swap(text)` is the only way to put another game into a slot**; it keeps the old one first, or changes nothing. `save()` says whether the game is saved: ask it before leaving a slot.
- **Broken numbers:** `holes` finds NaN and null. `save` never writes one: `stop` halts the game, and its time counts as time away once it goes on. A slot with one gives way to the newest good copy; without a copy it loads with 0 and says so. So a save must never hold null on purpose.
- **A later save version** (`newerSave`) is never written over; at the start the game waits (`wait`, `halted`). Builds before 0.31.0 still call it damaged. A read that fails (`unread`) waits the same way; `late`: a game begun without its save writes nothing until that can be read and kept.

## The game survives its own errors (0.32.0)
- Owner's pick "F" (2026-12-24). Tests: `survive`, `taps`, `update` in `browser.js`.
- **An error in the rules** (S9): everything the player or the clock sets off runs through `guard`. `broke` halts the game, so nothing half-done is saved, and `stop` shows the way on. The rules work on the live game, no copy: time away costs nothing extra. New handlers and timers need `guard`. A save `fromSave` fails on is `err` in `read`, `fault` in `readSlot`: left as it is, also when only copies are left.
- **Drawing** (S15) runs in `part`: an error there shows the bar once, and the rest goes on.
- **Pop-ups** (S14) take no answer for `HOLD` 400 ms, by the time of the tap, and none from a held Enter. `over` closes a question that has lost its point; `refresh` changes numbers and leaves the buttons.
- **Repairs** (S12): `REPAIRS` in `rules.js`, empty so far; the rules for a new one stand there. `S.fixed` holds the ids asked.
- **The Eddy** (S13): every entry of the save stands in `SHIELDED` or `CLEARED`, or a test fails.

## Feats and the first hour (0.33.0, 0.44.0, 0.45.0)
- Owner's picks (2026-12-24, 2026-12-25). Tests: `feats` in `browser.js`.
- **Feats:** `FEATS` in `rules.js`, 72 goals; `S.feats` holds the ids of those met and is `SHIELDED`. `featV`: ×10 for every `FEAT_TEN` 24. **More feats:** at the end of the list. `far`: met in the normal game from orbit on (`farOpen`); `unit`: counted in `SAP_BIG`.
- `meetFeats` runs once a pulse, after `autoGrow`: before it, buying by hand would meet one a pulse sooner. `see` keeps closed things out of sight. An older save gets the first 20 from the Heartwood on, and the 24 of 0.33.0 once through the Eddy (`fromSave`).
- Growths shows the next three (`FEATS_NEXT`); `feats()` in `app.js` tells of new ones once no pop-up or other word shows.

## The voyage's year and the Ember Crown
How both work: `measured.md`. **A new section must add its steps to the year** (`LEG`), and a new story moment needs its `at`. The names in the scripts share one space: a rules function must not have the name of one in `app.js`.

## The texts (0.14.0)
- **Voice:** the seedling is "you", present tense. WARDEN is "it". "She" is Selene alone, also never the Hearth Tree. Before the gardens one seedling does the work; the tended ones are K-7s, and WARDEN enters each as K-7.
- **The Bark:** "Mending wound N of 80" until `hullOk`, then "Pruning old bark, cut N" (`vBark`, the away report, the help). `S.wounds` counts both; nothing in the rules knows the difference.
- The model Fable writes new story texts (owner, 2026-12-23). A paragraph true only in some games goes in `y`, with `also` saying when; show a story with `storyText`, never `x` alone.
- WARDEN's log is an entry of year 120, the shower. The present year: `measured.md`.
- **The long brake** (0.53.0) is story alone (owner): from Turnover to the edge of the Tessaly system, never pausing, also under the fight (`downhill`).
- **How Act II ends** (0.55.0, owner): `homes`, in orbit. Selene starts to grow the houses and prepares to pick the first site; none is picked, nobody has gone down. **The sleepers sleep until everything stands**, so no text may have them waking. `far` (Long Dark, step 5) finds the stock the houses grow from. Texts, drafts: `act2-ending/`.
- **Help about closed pages:** `glowLast` lists what the lights name.

## Clean final numbers (0.17.0)
- **Standing rule (owner, 2026-12-23):** a full upgrade gives a clean number, at least before later sections add to it. A new upgrade with a last level gets an `end` and a line in `ENDS` (`rules.test.js`). How `lvl`, `end`, `per` and `fx` work: `measured.md`. Folders named in these notes, such as `clean-numbers/`, are in the project's shared folder.

## The pages
- Bottom bar: Growths, Roots, Bark, WARDEN, Gardens, Grafts, Ember, Watch (`nav.many` from eight tabs on: 49 px each at 390, 45 at 360). Log and More are icons at the top. The code names are `grow`, `roots`, `bark`, `mind`, `gardens`, `grafts`, `ember`, `log`, `more`; each has a `v...` function and a `v-...` section.
- **Names since 0.8.0:** Roots are the points for rings, Grafts the returns with echoes and grafted memory. In the rules and in saves the points still carry their old name (`GRAFTS`, `life.graft`, `graft`, `graftPts`, `autoGraft`), because ids never change; the memory is `MEMORY` and `S.mem`.
- `tabOpen` says when a page is there: Roots with the Galleries, Bark with the Shattered Bark, WARDEN with the Heartwood, Gardens with their section, Grafts with the tenth K-7 (or at once in a game that has returned before 0.8.0), Ember with the Ember Crown. A page that is not open can't be reached (`go`).
- Everything still closed stays out of sight (owner, 2026-12-22): memories whose need is not met, roots, bark upgrades, studies and posts of later sections, later sections (the Log lists the open ones), help about closed things. Only the bar at the top names what comes next (`goal`): the Galleries, the Bark, the Heartwood, the gardens, ten K-7s, the Ember Crown, then each step of its fire. The Roots page says how many points the next growth needs, without naming it.
- A growth is one whole-card button; a line below says when it grows by itself. Its description is in the help.

## Stored time (0.20.0)
- **Rules:** `S.bank` (ms, at most `BANK_MAX` 48 h), `S.pace` (one of `PACES`; 20 from the Ember Crown, 50 once through the Eddy: `paceOpen`), `S.buy` (the buying switch). `flow` plays the open game: `ms` at 1× plus `ms * (pace - 1)` from the store, and sets the speed to 1 when the store is empty. `storeTime` puts time in and returns what did not fit. Time used at once counts up to `AWAY_MAX`, 48 h too (0.40.0, owner's pick "48 hours for both, now"; 72 h and seven days before). **Who has more stored keeps it until it is used:** loading allows `BANK_WAS`, and `joinBank` brings a challenge's store home without cutting the larger one. `S.due` is time away the open question is about, `S.run` what is still to be played at once; both are in the save and shrink as they are used, so closing the game at any moment loses nothing and gives nothing twice. `advance(S, ms, hold)` and `pulse(S, hold)`: with `hold` nothing buys itself. `resting`: the switch is off and a speed above 1× is chosen; then it holds for the whole game, the played part, returns and pop-ups too, or what was saved up would be spent.
- **Screen:** `gone(ms)` decides what becomes of time away by `SET.gone` (`ask`, `keep`, `now`; this device, all slots). A further absence joins an open question. "Keep it stored" also goes back to 1×. Escape does nothing while some of the time would be lost. Behind any pop-up the game runs at 1× and the store rests. `catchUp` plays `S.run` in slices; what passes meanwhile counts as time away afterwards. Under `ASK_MIN` (5 min) an absence counts as playing, with normal buying.
- **The report** (0.48.0): `mark` is where a game stood, `grew` what changed since, `since` what a won turning brought and what grew after it (in the next turning, or at home), `fell` why the Thorns fall, with `huskBest` spending the husks at hand on each upgrade in a copy of the fight. A new thing that grows in time away gets a line in `mark` and `grew`.
- A hidden page does not tick; it catches up when it shows again.
- **Not measured on a phone.** Scripts: `away-time/`.

## The painted menus and the light (0.19.0)
- Roots, WARDEN, Gardens and Grafts each have a picture (`.stage`) with their choices in it, as the Bark has (owner). `SPOT` in `app.js` holds the places: centres and half sizes in units of a 390-wide picture. A new picture keeps them; `tests/browser.js` checks that every bowl is dark and its rim lighter. **All places are taken again since 0.22.0 (9 roots and 8 memories, 8 studies; one more of each from orbit on): the next section's upgrade needs new pictures** (`tools/art/menus.py`, `guide-*.webp`).
- Tap chooses (`comb`, `lens`, `pod`, `node`; `selG`, `selW`, `selP`, `selM`), the panel below acts. `desk` and `post` are the panels' buttons in WARDEN and the Gardens.
- **`glow(f)` is the light for a share of the last level:** 0 at 0, 1 when full; `setG` puts it on a button as `--g`, its root or twig (`VEIN`) takes it too. Every new upgrade needs it. No last level: full at `GLOW_GROW` 100 bought this life, `GLOW_POST` 20 K-7s, `GLOW_LAST` 20 levels of New bark, Nurse logs and The remainder, `GLOW_ROOT` 100 points. Only a full one breathes, and not with "Moving trunk" off.
- `.can` is the amber drop: affordable, or in WARDEN and the Gardens where points and new K-7s go.
- Ember's coals (`feeds`, `visit`) open the page and choose what feeds the fire, the core and "Everything" too.

## The moving pictures (0.16.0)
- **The ship is in the header, below the numbers, on every page** (owner, 0.18.0: "I want to see her visual state constantly"): `#ship` in `index.html`, 215 px high at the top of a page and 104 px once it has scrolled 111 px (`--up` in `style.css`). The header itself slides up behind its own numbers, which stick, so its place in the page never changes and nothing can jump. `pictures` makes her canvas as high as what is left. From 900 px on, and on a phone held sideways, she sits beside the numbers and takes no height.
- `js/ship.js` draws on one hidden WebGL canvas and copies to the page: `SHIP.ship(canvas, state, seconds)` and `SHIP.room(canvas, name, part, seconds)`. `pictures` in `app.js` calls them for what is in sight, about 12 times a second, and 30 while a page scrolls (`frame`). With "Moving trunk" off the rooms are the still pictures and the ship is one still picture, drawn again when her state or her height changes. Behind a pop-up she stands still too.
- **Her state is read from the game, never saved** (`shipState`): wounds closed (in thirds for the one being mended), sap from the Galleries on, WARDEN's lights with the Heartwood, green with the gardens and their K-7s, a flame for each step of the fire, better wood with the hull, the Heartwood and New bark. **A new section or act can add its own look there.**
- **To spare the battery** (0.29.4): she is drawn at 1.5 times the screen's points, the numbers follow every `TICK` 250 ms, and the CSS movement goes in `steps`. After `REST_AT` (a minute) without a touch `rest` stops the frames and every CSS animation, and `step` plays and shows the game once a second. Any touch, scroll or key wakes her (`wake`). A new CSS animation needs steps. Tests: `K7.idle(ms)`.
- Her skin, the amber bubble and what happens without WebGL: `measured.md`.

## Every push that changes the game
1. Raise `BUILD` in `js/rules.js` and `VERSION` in `sw.js` together.
2. `bash tools/check.sh` (`quick` leaves out the browser, only for use while building). The speed test plays the 48 h that count at once: 3.3 to 4.2 s, 20 s allowed.
3. Update this file, `roadmap.md`, `changelog.md` and `restore-points.md` in the same commit. New ids go into `tests/fixtures/ids.txt`.
4. If `js/rules.js` changed: `node tools/mutate.js --changed <last push>`. If rules, balance or saves changed: a cold review from `review-checklist.md`.
5. Push the branch, open a pull request and merge it with a merge commit; Claude merges a picked push itself. GitHub then builds the app in a few minutes and moves the fixed download link to it.

## The app
- Id `io.github.hufle.seleneloop`; neither the id nor the key may change once it is installed anywhere.
- The key `android/seleneloop.keystore` is in this public repository, as in Bone and Ash. The secrets `SL_KEYSTORE_B64`, `SL_STORE_PASS`, `SL_KEY_ALIAS` and `SL_KEY_PASS` replace it if they are set.
- The web address comes from GitHub Pages: `main`, `/ (root)`.

## Bot numbers
Hours to each step, always open and with looks of 10 and 3 minutes: `measured.md`.

## The Bark
How the trunk page, New bark, Nurse logs and the prices work: `measured.md`. Every bowl of its picture is taken.

## Roots
- One point for each ring this life (`graftPts`). Most levels multiply, those with `add` (Heartbeat, Echo) add. A return clears them.
- `graftAuto` is what the switch may place: every open root, without the Ember root while the lit tree waits for the codes (`fireRests`).
- The switch (`shareRoots`) gives each new point to the root with the lowest level (`graftNext`). When one lies more than a level above the lowest, because a section brought a new root or the player placed them so, it shares all points out again. 
- **Like last life** (0.21.0): `S.follow`, `S.plan`; how the order is kept and what waits for the player: `measured.md`.

## The memory after orbit (0.50.0)
- Owner's pick "A new memory after orbit" (2026-12-25), "All hands" on the page, `lasting` in the code: a line in `MEMORY` with `orbit:true` (`memOpen` asks `farOpen`: at home, from orbit on) and `last:true` (no last level to show). It counts in `allV`. The save has it only from level 1 on (`plain`). Tests: `ninth` in `browser.js`. Scripts: `lasting-memory/`.
- From orbit on the page is `SPOT.crown` with `menu-crown.webp` (`tools/art/ninth.py`), `UP` 78 higher than `SPOT.grafts`: whoever moves a bowl makes both pictures anew.

## The root after orbit (0.51.0)
- Owner's pick "A new root without a last level" (2026-12-25), "Plumb root" on the page, `below` in the code: a line in `GRAFTS` with `orbit:true` (`graftOpen` asks `farOpen`) and `last:true`. Everything ×1.01 a point, in `allV`; the reward of Roots counts for it (`graftAt`). The switch fills the nine first (`graftNext`), and so does "Like last life" (`planNext`, `plumbRest`; owner's pick). The save has it only from one point on (`plain`), and holds up to `ORDER_MAX` 1,000 points, placed or planned: a root with more levels must raise it. Tests: `plumb` in `browser.js`. Scripts: `lasting-root/`.
- From orbit on the page is `SPOT.taproot` with `menu-taproot.webp` (`tools/art/tenth.py`), 100 taller than `SPOT.roots`: whoever moves a bowl makes both pictures anew.

## The study after orbit (0.52.0)
- Owner's pick "Higher ceiling and new study together" (2026-12-25), "The remainder" on the page, `sum` in the code: a line in `STUDIES` with `orbit:true` (`added` asks `farOpen`) and `last:true`. Everything ×1.1 a level, in `allV`. `studyLast`: with the move-on switch it waits until no other study can rise. The save has it only from the first point on (`plain`). Tests: `lens` in `browser.js`. Scripts: `after-051/`, `lasting-study/`.
- From orbit on the page is `SPOT.lens` with `menu-lens.webp` (`tools/art/lens.py`), 100 taller than `SPOT.mind`: whoever moves a bowl makes both pictures anew.

## Returns (the Grafts page)
- `retOpen`: `RET_AT` = 10 tended K-7s. Only the Eddy closes it again. `needRings` is `needAt(S.rise)`: 60, then +1, +1, +2, +2, +3, +3 ... (0.26.0). `S.rise` counts returns since the Eddy last touched her. `echoGain` counts `ECHO_K7` (2) for each tended K-7, waiting ones included.
- `added(S, x)` decides whether an upgrade is there: `sec` is the section that brings it, `ret:true` means returns do. Every list uses it. An upgrade a player of an older build already has keeps working while it is hidden; points and K-7s sent to a hidden one wait.

**The pulse:** `pulseMs` is 5 s (`PULSE_MS`) divided by `pulseSpeed`, never under 0.1 s (`PULSE_MIN`). `milestones` multiplies the `quick` of every open section and every growth opened by Roots; Quicker heartwood, the Heartbeat root, Taut sinews (`bark.sinew`) and The slow beat (`study.tempo`) come on top. It hangs on progress alone, so the save has no entry for it and time played plays no part (owner, 2026-12-22). `milestones` counts opened growths. Always open: 0.1 s from the Ember Crown on.

Pulse ring k needs `pulseReq(k)` pulses of its own; `PULSE_SUM` holds the totals. `life.pulses` still counts the whole life, so the save format is unchanged. A life saved before 0.3.1 is lifted to the total of its closed rings on load, and rings already due close then.

## The Canopy Gardens
- The tended seedlings are called K-7s on the pages. `S.sec` 4 opens them, 5 the Ember Crown.
- `pulse` counts `S.tp` up to `tendReq`, then one more seedling lands in `S.free`, and `crewFlow` sends it to `S.post`, or with `S.share` to the post with the fewest (or like the last return; both within `AHEAD`, see Act II). `S.crew` holds how many work at each of `POSTS`; no return takes one away.

## The kindling (0.22.0)
Ends Act I; how WARDEN's codes and the steps after them work: `measured.md`.

## Act II (0.23.0)
- Owner's pick "A: five sections with wintering" (2026-12-23); what is still to come is in `roadmap.md`. Tessaly has no upgrade of its own. Sections 6 to 10 in `SECTIONS` (`act:2`), found by sap in one life and never before the kindling. Each brings one upgrade (`sec` on it): Draught root 6, Ash glaze 7, Steady burning 8, every K-7 9 (`k7All`, `TWICE`; no post on purpose); Fire-keeping has `kin`, from the kindling on. **All five strengthen everything** (`allV`, 0.29.0, owner's pick "Each up to x3"): `esc` makes each level add more than the last. Everything is sap, growths made by growths, echoes, deadwood, study points, K-7 speed and the fire.
- **The K-7 limit** (`AHEAD` 5): a chosen post takes new K-7s until it is 5 ahead of the emptiest open one, then they go where the fewest are.  A save further ahead keeps it.

## The Eddy (0.27.0; with points since 0.29.0)
- Owner's pick "A. Each upgrade up to x3" (2026-12-23): a return with points of its own. **Every word a player sees says Eddy and core memories; the code and the save keep `winter` and `buds`.** Its page is open from the Long Dark (`WINTER` 7) and once she has been thrown back; `winterOpen` is from the Long Dark on, `crossed` is being at Tessaly (`TESSALY` 10) now, `hasCrossed` having reached it once (`coreSec` keeps that).
- `doWinter` makes a new game and puts back only `SHIELDED`: the log, the counts, stored time, the switches and choices, the core. Everything else starts over. The desk is cleared when its study is hours away.
- **Points:** `winterGain` is b(b+1)/2 for b kindled steps (`S.blaze`), into `S.pts`. `CORE` has eleven places in `S.core`: one for each section up to the Contested Boughs, one for everything. `corePlace` costs one more each level, `coreShare` spreads them. A place opens with its section (`S.coreSec`, the furthest ever) and stays. They can be placed at any time, never taken back. `S.buds` is now the highest step taken, for older builds only.
- **Open after Tessaly** (0.34.0, owner's pick "Open, paid for new steps"): `winterCan` says whether she can go, `winterGain` what it sets, and after Tessaly that can be 0: ask `winterCan` for the way. Once `hasCrossed`, only steps past `S.buds` pay; in full, sap reached 1e300 in 5 minutes of short trips. The arrival stays by the log (`told.orbit`), the husk switch by `SHIELDED`, and Tessaly no longer waits for three times. The hint waits for orbit. Scripts: `eddy-open/`.
- Gifts by `S.winters`: `KEEP_CODES` 1, `KEEP_HULL` 2, `KEEP_GROWTHS` 3, `KEEP_LAST` 4 (Whorls).
- **Outgrown (0.42.0,** owner's pick "A. Seven gifts, then free"): seven more gifts by `passes(S)`, asked with `keeps(S, n)`: `KEEP_HIVE` 8, `KEEP_MEM` 14, `KEEP_BARK` 20, `KEEP_STUDY` 28, `KEEP_CREW` 36, `KEEP_FIRE` 45, `FREE` 60. At home a time counts for every three steps of `S.buds`, in the turnings won at most six for each try (summed over the tries of one turning), or short trips could be tapped together. Only in the normal game with Tessaly reached and the hive once loose (`outgrows`). Nothing of it is in the save. `hiveGone` ends the fight as the Contested Boughs open; `setFree` sets and places core memories from `FREE` on, also in `advance` for a game loaded with enough. A new thing the Eddy takes: say in `doWinter` which gift keeps it. Texts and scripts: `outgrown-eddy/`.
- **By itself on the way to Tessaly** (0.57.0, owner's pick, an exception): `S.autoEddy` lets `advance` go (`eddyGoes`) at home from the Long Dark until `hasCrossed`, `homeSelf`; `eddySelf` is that or a turning (`turnSelf`). No turning can be won before Tessaly, so one entry serves both. Texts: `roots-and-eddy/`.
- The hint (`winterDue`) shows from `winterFrom`: 9 steps, then 3 past `S.buds` (owner, 0.29.1; scripts: `eddy-hint/`). The question before it always shows.
- **Tessaly waits for three times through** (0.29.2, owner's pick), or short visits were carried past the Eddy while away, after one time: `TIMES`, asked in `pulse`. `heldBack` is sap enough in a life since the last time through and too few times; then the hint shows at any step and the top bar counts the times. A held life can make more than `ORBIT`, so `arrived` asks for Tessaly too. The page and the help say "three" in words. Variants measured: `eddy-short/`.
- **The Ship log:** `S.high` is the most year steps ever, the limit for `logYears`. Moments with `back:true` set the year to 240, and later ones go on from there; a moment without `at` takes the year of the entry before. The hull counts for the year only from the Bark on.
- `sapMult` stops at 1e300 (of its unit, see the larger unit below), what a number holds.
- `allV`, `milestones` and `crewAll` run many times a pulse: a loop there slows long absences.
- **The boarders (owner)** live in the Eddy; Act III: `roadmap.md`.

## Challenges: stray turnings (0.38.0 to 0.43.0)
- Owner's picks (2026-12-24): "A. The whole ladder", "Replace them now" for the five goals of 0.35.0, and "A. Five pairs at a third" for step 3. Plan: `roadmap.md`; scripts: `fresh-challenges/`, `harder-rounds/`, `several-parts/` in the shared folder. Tests: the end of the three test files, `turning` in `browser.js`.
- **`S` is the game that is open.** `S.trial` names its challenge (`''` at home), `S.beside` holds the other game, laid away as in a save (`plain`). `takeUp` swaps them inside the same object. `mainOf(S)` is the normal game. Stored time stays with its game; time still to play goes along.
- `TRIALS`: `page`, `round` (1 to 3), `share` (.5, .25, then 0, or .1 for WARDEN and Grafts). `roundOpen`: a round opens once the one before it on its page is won. A last level can be 0: divide by it only through `part1` in `app.js`. Ask `shareOf`, `topLv`, `rootMay`, `crewWork` for what a game may use; under limited Roots `growthsOpen` counts rings. `advance` ends a challenge at orbit (`trialDone`), and the rest of the time runs at home, or in the next turning.
- **Several parts struck (0.41.0):** five pairs (`pages`, no `round`) and three with all five (`pages` and `round`); neither has a `page`. Ask `struck`, `gives` and `kindOf` in place of `page`, and `partOf` for a share of whole things. `needs` lists what opens one. Inside, everything won counts but what this very turning brought (`counts`). `gift` is `thirds`, then 4 and 5 with one and two pairs of a page won: `DUG`, `MORE_LV`, `TEND_BY`, `part` and `top` go by it.
- **Rewards count in thirds:** `thirds(S, page)` is 0 to 3, the rounds won; a goal of 0.35.0 (`S.lone`) counts as 3. `S.tries[id]`: `n`, `set` (most core memories), `ms` (best), `eddy`, `pay`, `last`, `news` (orbit reached, not told yet).
- **Every round won makes everything 5% stronger** (0.40.0, owner's pick "A. Everything +5% per round"): `roundsWon` counts `S.tries`, `allV` takes `roundV` of it. Repeats and pages won whole as `S.lone` add nothing. Inside a challenge its own page's rounds don't count, because `beginTrial` leaves them at home. Numbers: `changelog.md`; scripts: `harder-rounds/`; texts: `round-strength/`.
- **Every group finished makes a pulse count once more** (0.43.0, owner's pick "Your idea, everywhere"): `GROUPS` lists the eleven, `groupsWon` counts those won whole by `S.tries` alone (`S.lone` finishes none), and `pulseN` multiplies all of its count by 1 + that. Nothing is in the save. A pulse can count hundreds of times, so what spends it must take many at once (K-7s: one a pulse, seconds in all). Scripts: `shorter-ladder/`.
- Saves: version 4 only with a challenge begun or done, 5 only with a later round, 6 only with several parts struck (`trialV`), 7 with the larger unit in either game; others as before. A challenge without its normal game is no save, so a copy takes over. **New ids in `TRIALS` need a higher `VERSION`,** or older builds take such a save for damaged.
- **By themselves inside** (0.46.0, option 1 after 0.45.0): from the first win on (`turnWon`, asks the normal game), `S.autoEddy` lets `advance` go through the Eddy (`eddyGoes`), and `autoHuskOpen` holds from the first fight. `turnSwitch` sets both games, `beginTrial` carries both in. `eddyOn` in `app.js`: ask it for every line that says she chooses.
- **Switches that come along** (0.47.0, option 1 after 0.46.0): a part's first round won brings its switch (`BRINGS`) into later turnings as it stands at home; `brings` opens it there, and with Roots all growths buy themselves. Faint memory won also brings `S.autoRet` (0.48.0): `autoRetOpen` holds there from the first return on. **The next turning:** with `S.autoNext`, `trialDone` begins `nextTurn` at once. So `news` may wait at home (`mainOf`) while another turning runs: ask that game for what was won. Texts, scripts: `earned-switches/`, `after-046/`.
- **The five goals of 0.35.0** end with the time through that was under way. Their rules: `measured.md`. Every way to spend asks `S.lock`; last levels come from `topLv`.

## The larger unit for sap (0.37.0, raised in 0.52.0)
- Owner's pick "1. Your rule, three rounds, room first" (2026-12-24), its first push. Tests: the end of `rules.test.js` and `saves.test.js`, `leaving` in `browser.js`. Script: `bigger-sap/`.
- **`S.big`:** from orbit on, for good, `life.sap`, `life.made`, `best`, `sapAll`, `hist[].sap`, `trip.best` and `trips[].s.best` count in units of `SAP_BIG` (2^997, about 1.34e300; 2^665 until 0.51.0, `BIG_WAS`). `bigSap` turns them over once, at the end of the pulse in which `arrived` is true. The ceiling is about 1.3e600. **A number holds no more than 1.8e308, so a third step needs another way to count.** A power of two never rounds, so play stays the same to the last digit.
- **Every price or goal in sap is divided by `sapU(S)`, and sap is shown by `fmtSap(S, x)`, never `fmt`.** Bars use `logSap`. A new entry that holds sap goes into `bigSap`, and one kept across the change (as in `catchUp`) needs its unit beside it.
- Saves: version 7 with `big` when either of its games counts so; all others are written as before. `widen` turns versions 3 to 6 with `big` over on loading. Older builds call a version 7 save newer and leave it alone.

## The watch (0.25.0)
- Owner's pick "A. Whole fight and arrival" (2026-12-23). From the Contested Boughs on (`WATCH` 9, `watchOpen`), Thorns fight the boarders by themselves, on the Watch page. `S.fight`: `g` ground, `st` fight on it (0 to 19), `k` boarders beaten in it, `hp` and `eh` health of both, `rest` seconds left lying, `husk`, `all` husks ever, `xp`, `lv`, `falls`, `kills`, `up` levels, `s` the second counted up to. A return leaves it alone; the Eddy starts it over.
- Six `GROUNDS` of `WAVES` 20 fights with `PACK` 10 boarders; the last is `STRONG` x3. Three are aboard Selene, three in the hive ship (`hive:true`, from `HIVE` on). When she is clear the hive ship opens, when the hive's nerve is cut (`hiveLoose`) the fight is over.
- `watchTick` plays one second, `watch` as many as have passed at a pulse, so time away gives the same. A fallen Thorn rests `REST` 30 s, and the ground starts over. Strength, strikes and husks per fight are in `FOES`, the Thorn in `THORN`.
- `HUSKS`: hooks, plates and salve, for the Thorns alone since 0.29.0 (x1.12 a level, 10 g and x1.2 each). The Contested Boughs in the core (`nerve`) also give the Thorns x1.25 a level and one more count for each pulse.
- `autoHusk` comes with the Watch since 0.54.0 (`autoHuskOpen`) and stays through the Eddy, cheapest first (`huskNext`). Off at the start like every switch.
- Once the hive is loose husks buy nothing more (`huskOpen`).
- **The hive before Tessaly** (0.54.0, owner's pick): boarders can't leave the Eddy, so `pulse` opens Tessaly only once `hiveLoose`. `atEdge`: only the hive is missing; the hint rests.
- **The chart of the system** (0.54.0): `SCANS`, `S.scan` in ms, counted in `pulse` from Tessaly on (`scanning`); `mapped` is part of `arrived` and of the last mark, `chartHtml` draws it (`CHART_X`, `CHART_PIC`). Not in the turnings. Story moments met while away: ask for what is done and never for what is under way (`scanTold`). **Lore (owner):** she left from 500 light-years away at relativistic speed; about 700 years passed outside, so the Root-Kin's chart is 1,200 years old. The anomaly is unexplained. Scripts, texts: `hive-first/`.
- **Arrival:** `ORBIT` 1e205 sap in one life (1e173 before 0.29.0, 1e160 before 0.26.0; an older save that had made that keeps it) with the hive cut loose and the chart done (`arrived`); it stays made in the Eddy, and the story ends Act II there. The game runs on.
- After a throwback `fight.s` is -1 (not begun), or the Thorns would fight all the time before for free.
- Bots: `{orbit:true}`.

## Automation (older rules: `measured.md`)
- Growths: the dearest affordable first, again after each (`autoGrow`), among those that buy themselves (`growsSelf`): before the Galleries every growth with a later one bought this life, from the Galleries on all that are open. There is no switch (owner). `S.auto` is read by nothing; it stays in the save for older builds.
- Each section opens the automation of the one before it (owner, 2026-12-22): the Galleries let growths buy themselves (`autoOpen`), and since 0.57.0 (owner's pick, an exception) the switch for Roots comes with them (`autoGraftOpen`; in a turning with the Bark), then come those with the Heartwood for deadwood (`autoBarkOpen`), and with the first possible return both switches of the Grafts page (`graftSelf`, 0.49.0, owner's pick), for grafted memory (`autoMemOpen`) and returns. In a turning those two still come with the Ember Crown and the Long Current, or along with Faint memory won. WARDEN's move-on switch comes with WARDEN, as before.
- `autoSpend` runs at a return (before the new life, so Pod reserve counts), when a wound pays and when a section opens.
- All switches start off, and each game keeps its own (owner, 2026-12-22).
- Taking root points back, all or one (`ungraft`, 0.45.1), switches automatic Roots off, or they would be placed again on the next pulse.
- **Returns by themselves** (0.30.0, owner's pick): `S.autoRet`, `autoRetOpen`; never opened without the switch for echoes: returns alone took 51.0 h to orbit, both 31.2. `advance` returns after the first pulse with enough rings, never while `hold`. At home the Eddy goes by itself only on the way to Tessaly (`homeSelf`, 0.57.0). Bots: `{ret:true}`.
- **Spend echoes** (`spendEchoes`) on the Grafts page: rounds of one level of each affordable memory, dearest first by the prices at the round's start, until nothing is affordable (0.29.3, owner's pick; the switch does the same). Equal prices go in list order.
