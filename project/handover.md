# Handover

**Now:** build 0.80.0. **Everything runs at double speed while in development** (`FAST` in `rules.js`; back to 1 at the end: `roadmap.md`, last section). Acts I and II are complete; Act III has begun: the landing on Tessaly and all five years at the site, the likeness of the wildlife to the boarders as an open question, and Tally. 72 feats. **Next:** the order in `roadmap.md` (owner, 2026-12-27): what is left of steps 4, 5 and 6; the story beats wait until those are done. **Texts and art go to the owner for a first look before they go in** (`CLAUDE.md`). GitHub Pages is on (https://hufle-beep.github.io/Selene-loop/) and the history protection is active.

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
| `sounds/` | the seven sounds and the music; how made: `more-sound/make-sounds.md` |
| `css/`, `icons/` | look, fonts (with their licences), pictures (`css/art/`), icon |
| `css/art.css`, `css/art/`, `tools/art/` | the painted look, its pictures, how to remake them; rules for new ones: `tools/art/README.md` |
| `sw.js`, `manifest.webmanifest` | offline play and installing from the browser |
| `android/` | the app: a WebView around the same files |
| `.github/workflows/` | builds the app, tags restore points |
| `tools/`, `tests/` | bots, the full check, the single-file copy, `unpack.js` for uploaded saves; every test (`tests/README.md`) |
| `project/` | this file, roadmap (what is open; `roadmap-done.md`: what is finished), changelog, restore points, options; `measured.md`: why, with numbers |

## How it works
- The scripts are plain ones, loaded in order: fault, rules, story, ship-mesh, ship, app.
- **Move all**, `S.early` and `scroll-padding-top`: `measured.md`.
- Everything happens on a pulse, in whole milliseconds, so time away gives exactly what time played gives. `S.at` is the moment played up to.
- Saves: `seleneloop.slot.1` to `.3`; the rest under "Saves that can't be lost". Options: `seleneloop.set`. `fromSave` cleans everything it reads.
- The web address shares its origin with the owner's other games on hufle-beep.github.io, so every key and cache name starts with `seleneloop` or `selene-loop`.

## Saves that can't be lost (0.31.0)
- Tests: `safety` in `browser.js` (`ONLY=safety node tests/browser.js` runs one group).
- **Copies of slot N:** `copy.N.0` to `.2` (each key starts with `seleneloop.`), `before.N.0` to `.2` (games that were replaced; `keepBefore` gives up an earlier state of a kept game, or the least grown), `bak.N` (the last opening). `copyShift` moves the timed ones at 5 min, 30 min and 2 h, and each hands on what it held, so they never all hold the same moment. Damaged ones: `damaged.N`, the one before it `damaged2.N`.
- **`swap(text)` is the only way to put another game into a slot**; it keeps the old one first, or changes nothing. `save()` says whether the game is saved: ask it before leaving a slot.
- **Broken numbers:** `holes` finds NaN and null. `save` never writes one: `stop` halts the game, and its time counts as time away once it goes on. A slot with one gives way to the newest good copy; without a copy it loads with 0 and says so. So a save must never hold null.
- **Two tabs** (0.62.1): `hold` takes a lock on the slot, `sure` asks for it after 3 s of standstill, before playing or saving. The last tap made meanwhile waits in `tapped` and counts once the answer is there (`answered`, 0.76.0). When one tab saves just as another opens, both stop; nothing is lost. Tests: `tabs`.
- **The mark:** the screen writes with `signed`: `by` is the build. Loading drops it.
- **A later save version** (`newerSave`) is never written over; at the start the game waits (`wait`, `halted`). Builds before 0.31.0 still call it damaged. A read that fails (`unread`) waits the same way; `late`: a game begun without its save writes nothing until that can be read and kept.

## Save files, GitHub, display size (0.80.0)
- Tests: `files`, `upload`, `views`. `lookIn` is the one way in for text and files, `pickFile` waits for time away (`calm`).
- **Upload:** `upload` opens GitHub's new-file page in the branch `saves` (saves only, not covered by a rule, never merged). The save goes packed (`PACK`, gzip and base64), copied when the address would pass `URL_MAX`.
- **Display size:** `SET.view`, zoom on the root. **A length in `vw`, `vh` or `env()` is divided by `var(--z,1)`; in scripts `scrolledBy()` in place of `scrollY`.**

## The game survives its own errors (0.32.0)
- Tests: `survive`, `taps`, `update` in `browser.js`.
- **An error in the rules** (S9): everything the player or the clock sets off runs through `guard`. `broke` halts the game, so nothing half-done is saved, and `stop` shows the way on. The rules work on the live game, no copy: time away costs nothing extra. New handlers and timers need `guard`. A save `fromSave` fails on is `err` in `read`, `fault` in `readSlot`: left as it is, also when only copies are left.
- **Drawing** (S15) runs in `part`: an error there shows the bar once, and the rest goes on.
- **Pop-ups** (S14) take no answer for `HOLD` 400 ms, by the time of the tap, and none from a held Enter. `over` closes a question that has lost its point; `refresh` changes numbers and leaves the buttons.
- **Repairs** (S12): `REPAIRS` in `rules.js`, empty so far; the rules for a new one stand there. `S.fixed` holds the ids asked.
- **The Eddy** (S13): every entry of the save stands in `SHIELDED` or `CLEARED`, or a test fails.

## Feats and the first hour (0.33.0, 0.44.0, 0.45.0)
- Owner's picks (2026-12-24, 2026-12-25). Tests: `feats`.
- **Feats:** `FEATS` in `rules.js`, 72 goals; `S.feats` holds the ids of those met and is `SHIELDED`. `featV`: ×10 for every `FEAT_TEN` 24. **More feats:** at the end of the list. `far`: met in the normal game from orbit on (`farOpen`); `unit`: counted in `SAP_BIG`.
- `meetFeats` runs once a pulse, after `autoGrow`: before it, buying by hand would meet one a pulse sooner. `see` keeps closed things out of sight. An older save gets the first 20 from the Heartwood on, and the 24 of 0.33.0 once through the Eddy (`fromSave`).
- Growths shows the next three (`FEATS_NEXT`); `feats()` in `app.js` tells of new ones once no pop-up or other word shows.

## The voyage's year and the Ember Crown
How both work: `measured.md`. **A new section must add its steps to the year** (`LEG`), and a new story moment needs its `at`. The names in the scripts share one space: a rules function must not have the name of one in `app.js`.

## The texts (0.14.0)
- **There is no "you"** (owner, 2026-12-26; everywhere since 0.61.0, a test holds it): "Selene is not sapient, but sentient. The Warden AI is the brain. The K-7's are the player avatar". Selene feels and never thinks or decides, WARDEN thinks, the K-7s do the work. "She" is Selene alone, never the Hearth Tree; WARDEN and every K-7 are "it". The seedling has no name before `kindle`, and is **Tally** from there on: the one K-7 that remembers through returns and turnings and hands out the work. Thimble is the friend who forgets. Feats, posts and stray turnings can come at any time: "a K-7", never Tally. Help and pages address nobody ("also in time away", "waits for its button").
- **Tally's four moments** (0.61.0), at home only: `named`, `lain`, `cause` after the first turning, `called` once the core keeps the K-7s. Each waits for a fresh state (`LAIN_MS`, `CALLED_MS`), or older saves would hear them at the wrong time. Texts, drafts: `voice-rest/`.
- **The Bark:** "Mending wound N of 80" until `hullOk`, then "Pruning old bark, cut N" (`vBark`, the away report, the help). `S.wounds` counts both; nothing in the rules knows the difference.
- The model Fable writes new story texts (owner, 2026-12-23). A paragraph true only in some games goes in `y`, with `also` saying when; show a story with `storyText`, never `x` alone.
- **Unread stories** (0.65.0): `tales` in `app.js`, kept in `seleneloop.tales.N`: 1 for a pop-up still to come, 0 for one put off. From `PILE` 3 on `offer` shows one list. Closing a pop-up or resting on its end in the Log makes it read.
- **What is new** (0.66.0): `NEWS`, `newsStart`, `SET.news` (the build this device has seen); a line numbered 11 waits for orbit. Tests: `whatsNew`.
- **Advice** (0.65.0): `goodReturn`, as soon as it can on the way to orbit, slow rings only in orbit.
- **Pictures in stories and in the Log** (0.64.0): `ROOM_OF`, `SEC_ROOM`; 31 of 94 pop-ups have one. How `roomIn` lays flames and new wood on them: `measured.md`.
- WARDEN's log is an entry of year 120, the shower. The present year: `measured.md`.
- **How Act II ends** (0.55.0, owner): `homes`, in orbit. **The sleepers sleep until everything stands**, so no text may have them waking. More: `measured.md`.

## Clean final numbers (0.17.0)
- **Standing rule (owner, 2026-12-23):** a full upgrade gives a clean number, at least before later sections add to it. A new upgrade with a last level gets an `end` and a line in `ENDS` (`rules.test.js`). How `lvl`, `end`, `per` and `fx` work: `measured.md`. Folders named in these notes, such as `clean-numbers/`, are in the project's shared folder.

## The pages
- Bottom bar: Growths, Roots, Bark, WARDEN, Gardens, Grafts, Ember, Watch (`nav.many` from eight tabs on: 49 px each at 390, 45 at 360). Log and More are icons at the top. The code names are `grow`, `roots`, `bark`, `mind`, `gardens`, `grafts`, `ember`, `log`, `more`; each has a `v...` function and a `v-...` section.
- **Names since 0.8.0:** Roots are the points for rings, Grafts the returns with echoes and grafted memory. In the rules and in saves the points still carry their old name (`GRAFTS`, `life.graft`, `graft`, `graftPts`, `autoGraft`), because ids never change; the memory is `MEMORY` and `S.mem`.
- `tabOpen` says when a page is there: Roots with the Galleries, Bark with the Shattered Bark, WARDEN with the Heartwood, Gardens with their section, Grafts with the tenth K-7 (or at once in a game that has returned before 0.8.0), Ember with the Ember Crown. A page that is not open can't be reached (`go`).
- Everything still closed stays out of sight (owner, 2026-12-22): memories whose need is not met, roots, bark upgrades, studies and posts of later sections, later sections (the Log lists the open ones), help about closed things. Only the bar at the top names what comes next (`goal`): the Galleries, the Bark, the Heartwood, the gardens, ten K-7s, the Ember Crown, then each step of its fire.
- A growth is one whole-card button; a line below says when it grows by itself.

## Stored time (0.20.0)
- `S.bank`, `S.pace`, `S.buy`, `S.due`, `S.run`; `flow`, `storeTime`, `advance(S, ms, hold)`, `resting`; `gone` and `catchUp` on the screen: `measured.md`, "Stored time: rules, screen and report". Read it first.
- **A new thing that grows in time away gets a line in `mark` and `grew`** (the away report).
- **It stops at something new** (0.70.0, owner's pick), with a slider and Pause: `firsts`, `see`, `putBack`, `useStored`; both over Selene (`drawAw`), Pause for time away too; more in `measured.md`. Tests: `halts`.
- **One store** for home and turnings (0.74.0): with the open game (`beginTrial`, `goHome`, `joinStores`).
- With `hold` nothing buys itself. Closing the game at any moment loses nothing and gives nothing twice.

## The painted menus and the light (0.19.0)
- Roots, WARDEN, Gardens and Grafts each have a picture (`.stage`) with their choices in it. `SPOT` in `app.js` holds the places: centres and half sizes in units of a 390-wide picture. A new picture keeps them; `tests/browser.js` checks that every bowl is dark and its rim lighter. **All places are taken (9 roots, 8 studies, 13 memories; one more of each from orbit on): another upgrade needs new pictures** (`tools/art/`). The five memories of Act II (0.63.0): `measured.md`.
- Tap chooses (`comb`, `lens`, `pod`, `node`; `selG`, `selW`, `selP`, `selM`), the panel below acts. `desk` and `post` are the panels' buttons in WARDEN and the Gardens.
- **`glow(f)` is the light for a share of the last level:** 0 at 0, 1 when full; `setG` puts it on a button as `--g`, its root or twig (`VEIN`) takes it too. Every new upgrade needs it. No last level: full at `GLOW_GROW` 100 bought this life, `GLOW_POST` 20 K-7s, `GLOW_LAST` 20 levels of New bark, Nurse logs and The remainder, `GLOW_ROOT` 100 points. Only a full one breathes, and not with "Moving trunk" off.
- `.can` is the amber drop: affordable, or in WARDEN and the Gardens where points and new K-7s go.
- Ember's coals (`feeds`, `visit`) open the page and choose what feeds the fire, the core and "Everything" too.

## The moving pictures
`js/ship.js` draws her and the rooms, `shipState` reads her state from the game. A new CSS animation needs steps (battery). All of it: `measured.md`.

## Sounds and music (0.58.0, 0.67.0, 0.68.0)
- Owner's picks (2026-12-26, 2026-12-27). `sound(k)` in `app.js` plays one of `SOUND`, never two at once, by `RANK`; `SET.sound`, off at first. `soundReady` fetches them at a tap. Returns by themselves stay silent. Tests: `sounds`.
- `heed` (0.67.0) compares with its last look: the Eddy, a won ground, every tenth step of the fire, a ring after `QUIET` 10 minutes. Time away and another game only reset it (`heard0 = null`).
- **Volume** (0.72.0): `SET.svol`, `SET.mvol`, `setVol`; the square of the share is the loudness.
- **Music** (0.68.0): `MUSIC`, `musicReady`, `musicStep`, `musicOff`; `SET.music`, off at first. Its own `AudioContext`, two rounds and `rest`. `sounds/leaves.mp3` stays out of the list in `sw.js` for its size. Tests: `music`.

## The way ahead (0.69.0)
- `wayAhead` in `app.js` plays a copy of the game by the rules, hands off, until `goal().met`; at most `WAY_MAX` 6 h, in slices of `WAY_WORK` 12 ms. `way` holds what it found. **A new goal in `goal` needs `met`** (or `tap`), and `short` when more than one thing can hold it up.
- The time holds until a tap changes something: `changed`; taps that only look stand in `IDLE`. An error there takes the time alone (`way.off`).
- `ready` (the dots), `waiting`, `switchesOff`: a new switch or a new thing to spend gets a line there. Tests: `ahead`.

## All about sap (0.73.0)
- `ACT.sap`: `sapText` from `sapFrom`, `growFrom`, `canGrow`. **A new factor in `sapMult`, `growMult` or `pulseN` gets a line there.** Tests: `sources`.

## Every push that changes the game
1. Raise `BUILD` in `js/rules.js` and `VERSION` in `sw.js` together, and put one to three lines for the player at the top of `NEWS` in `app.js` (five builds; a first look like every text). A line on a section names its number, so it waits until that has been reached.
2. `bash tools/check.sh` (`quick` leaves out the browser, only for use while building). The speed test plays the 48 h that count at once: 3.3 to 4.2 s, 20 s allowed.
3. Update this file, `roadmap.md`, `changelog.md` and `restore-points.md` in the same commit. A finished step moves from `roadmap.md` to the top of `roadmap-done.md`; whatever a push leaves open gets a place in `roadmap.md` at once. New ids go into `tests/fixtures/ids.txt`.
4. If `js/rules.js` changed: `node tools/mutate.js --changed <last push>`. If rules, balance or saves changed: a cold review from `review-checklist.md`.
   `node tools/oldsaves.js <last push>` lists the test saves that come out different: look at each, above all at one marked BEHIND.
5. Push the branch, open a pull request, wait until the check `tests` is green there (`.github/workflows/tests.yml`: the quick tests and, when the rules changed, the old saves; no browser), and merge it with a merge commit; Claude merges a picked push itself. GitHub then builds the app in a few minutes and moves the fixed download link to it.

## The app
- Id `io.github.hufle.seleneloop`; neither the id nor the key may change once it is installed anywhere.
- The key `android/seleneloop.keystore` is in this public repository, as in Bone and Ash. The secrets `SL_KEYSTORE_B64`, `SL_STORE_PASS`, `SL_KEY_ALIAS` and `SL_KEY_PASS` replace it if they are set.
- The web address comes from GitHub Pages: `main`, `/ (root)`.

## Bot numbers
Hours to each step, always open and with looks of 10 and 3 minutes: `measured.md`.

## The Bark
How it works: `measured.md`. Every bowl of its picture is taken.

## Roots
- One point for each ring this life (`graftPts`). Most levels multiply, those with `add` (Heartbeat, Echo) add. A return clears them.
- `graftAuto` is what the switch may place: every open root, without the Ember root while the lit tree waits for the codes (`fireRests`).
- The switch (`shareRoots`) gives each new point to the root with the lowest level (`graftNext`), the two marked `late` (Sapwood, Deep) once the others are full and the Plumb root after them (`rootKey`, 0.71.0). When one lies more than a level above the lowest, because a section brought a new root or the player placed them so, it shares all points out again. 
- **Like last life** (0.21.0): `S.follow`, `S.plan`; how the order is kept and what waits for the player: `measured.md`.

## Without a last level, after orbit (0.51.0, 0.52.0)
Plumb root `below`, study `sum`: `measured.md`.

## Returns (the Grafts page)
- `retOpen`: `RET_AT` = 10 tended K-7s. Only the Eddy closes it again. `needRings` is `needAt(S.rise)`: 60, then +1, +1, +2, +2, +3, +3 ... (0.26.0). `S.rise` counts returns since the Eddy last touched her. `echoGain` counts `ECHO_K7` (2) for each tended K-7, waiting ones included.
- `added(S, x)` decides whether an upgrade is there: `sec` is the section that brings it, `ret:true` means returns do. Every list uses it. An upgrade a player of an older build already has keeps working while it is hidden; points and K-7s sent to a hidden one wait.

**The pulse:** `pulseMs` is `PULSE_MS` (5 s / `FAST`) divided by `pulseSpeed`, never under `PULSE_MIN` (0.1 s / `FAST`). The Watch and the chart run on real seconds; the ground takes `FAST` steps a second. `milestones` multiplies the `quick` of every open section and every growth opened by Roots; Quicker heartwood, the Heartbeat root, Taut sinews (`bark.sinew`) and The slow beat (`study.tempo`) come on top. It hangs on progress alone, so the save has no entry for it and time played plays no part (owner, 2026-12-22). `milestones` counts opened growths. Always open: at its shortest from the Ember Crown on.

## The Canopy Gardens
- The tended seedlings are called K-7s on the pages. `S.sec` 4 opens them, 5 the Ember Crown.
- `pulse` counts `S.tp` up to `tendReq`, then one more seedling lands in `S.free`, and `crewFlow` sends it to `S.post`, or with `S.share` to the post with the fewest, the `late` ones (sap lines, root beds) counted `BEHIND` 4 higher since 0.71.0 (or like the last return; both within `AHEAD`, see Act II). Those two posts and Pod reserve make new K-7s grow faster (`tendHelp`, 0.79.0); a move keeps the share the next one has grown. `S.crew` holds how many work at each of `POSTS`; no return takes one away.

## The kindling (0.22.0)
Ends Act I; how WARDEN's codes and the steps after them work: `measured.md`.

## Act II (0.23.0)
- **The K-7 limit** (`AHEAD` 5): a chosen post takes new K-7s until it is 5 ahead of the emptiest open one, then they go where the fewest are.  A save further ahead keeps it.

## The Eddy (0.27.0; with points since 0.29.0)
- Owner's pick "A. Each upgrade up to x3" (2026-12-23): a return with points of its own. **Every word a player sees says Eddy and core memories; the code and the save keep `winter` and `buds`.** Its page is open from the Long Dark (`WINTER` 7) and once she has been thrown back; `winterOpen` is from the Long Dark on, `crossed` is being at Tessaly (`TESSALY` 10) now, `hasCrossed` having reached it once (`coreSec` keeps that).
- **Paid at a good time alone** (0.59.0, owner's pick): `winterPays`. Before Tessaly only the first time through sets core memories at any step, later ones when `winterDue` holds; a time that sets none leaves `S.buds`. So `winterDue` is a rule there, and `winterGain` can be 0.
- `doWinter` makes a new game and puts back only `SHIELDED`: the log, the counts, stored time, the switches and choices, the core. Everything else starts over. The desk is cleared when its study is hours away.
- **Points:** `winterGain` is b(b+1)/2 for b kindled steps (`S.blaze`), into `S.pts`. `CORE` has eleven places in `S.core`: one for each section up to the Contested Boughs, one for everything. `corePlace` costs one more each level, `coreShare` spreads them. A place opens with its section (`S.coreSec`, the furthest ever) and stays. They can be placed at any time, never taken back. `S.buds`: the highest step that set some.
- **Open after Tessaly** (0.34.0, owner's pick "Open, paid for new steps"): `winterCan` says whether she can go, `winterGain` what it sets, and after Tessaly that can be 0: ask `winterCan` for the way. Once `hasCrossed`, only steps past `S.buds` pay; in full, sap reached 1e300 in 5 minutes of short trips. The arrival stays by the log (`told.orbit`), the husk switch by `SHIELDED`, and Tessaly no longer waits for three times. The hint waits for orbit. 
- Gifts by `S.winters`: `KEEP_CODES` 1, `KEEP_HULL` 2, `KEEP_GROWTHS` 3, `KEEP_LAST` 4 (Whorls).
- **Outgrown (0.42.0,** owner's pick "A. Seven gifts, then free"): seven more gifts by `passes(S)`, asked with `keeps(S, n)`, up to `FREE` 60; nothing of it is in the save. A new thing the Eddy takes: say in `doWinter` which gift keeps it. How it counts: `measured.md`, "Outgrown".
- **By itself on the way to Tessaly** (0.57.0, owner's pick, an exception): `S.autoEddy` lets `advance` go (`eddyGoes`) at home from the Long Dark until `hasCrossed`, `homeSelf`; `eddySelf` is that or a turning (`turnSelf`). No turning can be won before Tessaly, so one entry serves both. While it is on there, core memories are placed with the button too. Texts: `roots-and-eddy/`.
- The hint (`winterDue`) shows from `winterFrom`: 9 steps, then 3 past `S.buds` (owner, 0.29.1). The question before it always shows.
- **Tessaly waits for three times through** (0.29.2, owner's pick), or short visits were carried past the Eddy while away, after one time: `TIMES`, asked in `pulse`. `heldBack` is sap enough in a life since the last time through and too few times; then the hint shows at any step and the top bar counts the times. A held life can make more than `ORBIT`, so `arrived` asks for Tessaly too. The page and the help say "three" in words.
- **The Ship log** and its years (`S.high`, `back:true`): `measured.md`.
- `sapMult` stops at 1e300 (of its unit, see the larger unit below), what a number holds.
- `allV`, `milestones` and `crewAll` run many times a pulse: a loop there slows long absences.
- **The boarders (owner)** live in the Eddy; Act III: `roadmap.md`.

## Challenges: stray turnings (0.38.0 to 0.43.0)
- Owner's picks (2026-12-24): "A. The whole ladder", "Replace them now" for the five goals of 0.35.0, and "A. Five pairs at a third" for step 3; "3B. Ladder rises, all eight" since 0.77.0. Scripts: `several-parts/`, `after-076/`. Tests: the end of the three test files, `turning` in `browser.js`.
- **`S` is the game that is open.** `S.trial` names its challenge (`''` at home), `S.beside` holds the other game, laid away as in a save (`plain`). `takeUp` swaps them inside the same object. `mainOf(S)` is the normal game. No turning can be held (0.74.0, owner): out is orbit or `giveUp`; an old save with one on hold opens inside it. Time still to play goes along.
- `TRIALS`: `page`, `round` (1 to 3), `share` (.5, .25, then 0, or .1 for WARDEN and Grafts). `roundOpen`: a round opens once the one before it on its page is won. A last level can be 0: divide by it only through `part1` in `app.js`. Ask `shareOf`, `topLv`, `rootMay`, `crewWork` for what a game may use; under limited Roots `growthsOpen` counts rings. `advance` ends a challenge at orbit (`trialDone`), and the rest of the time runs at home, or in the next turning.
- **Several parts struck (0.41.0):** five pairs (`pages`, no `round`) and three with all five (`pages` and `round`); neither has a `page`. Ask `struck`, `gives` and `kindOf` in place of `page`, and `partOf` for a share of whole things. `needs` lists what opens one. Inside, everything won counts but what this very turning brought (`counts`). `gift` is `thirds`, then 4 and 5 with one and two pairs of a page won: `DUG`, `MORE_LV`, `TEND_BY`, `part` and `top` go by it.
- **Rewards count in thirds:** `thirds(S, page)` is 0 to 3, the rounds won; a goal of 0.35.0 (`S.lone`) counts as 3. `S.tries[id]`: `n`, `set` (most core memories), `ms` (best), `eddy`, `pay`, `last`, `news` (orbit reached, not told yet).
- **Every round won makes everything 5% stronger** (0.40.0, owner's pick "A. Everything +5% per round"): `roundsWon` counts `S.tries`, `allV` takes `roundV` of it. Repeats and pages won whole as `S.lone` add nothing. Inside a challenge its own page's rounds don't count, because `beginTrial` leaves them at home.
- **Every group finished makes a pulse count once more** (0.43.0, owner's pick "Your idea, everywhere"): `GROUPS` lists the eleven, `groupsWon` counts those won whole by `S.tries` alone (`S.lone` finishes none), and `pulseN` multiplies all of its count by 1 + that. Nothing is in the save. A pulse can count hundreds of times, so what spends it must take many at once (K-7s: one a pulse, seconds in all). 
- Saves: version 4 only with a challenge begun or done, 5 only with a later round, 6 only with several parts struck (`trialV`), 7 with the larger unit in either game; others as before. A challenge without its normal game is no save, so a copy takes over. **New ids in `TRIALS` need a higher `VERSION`,** or older builds take such a save for damaged.
- **By themselves inside** (0.46.0, option 1 after 0.45.0): from the first win on (`turnWon`, asks the normal game), `S.autoEddy` lets `advance` go through the Eddy (`eddyGoes`), and `autoHuskOpen` holds from the first fight. `turnSwitch` sets both games, `beginTrial` carries both in. `eddyOn` in `app.js`: ask it for every line that says she chooses.
- **Switches that come along** (0.47.0, option 1 after 0.46.0): a part's first round won brings its switch (`BRINGS`) into later turnings as it stands at home; `brings` opens it there, and with Roots all growths buy themselves. Faint memory won also brings `S.autoRet` (0.48.0): `autoRetOpen` holds there from the first return on. **The next turning:** with `S.autoNext`, `trialDone` begins `nextTurn` at once, by `NEXT`: Gardens, Roots, Bark, Grafts, WARDEN in each of the first three rounds (0.79.0). So `news` may wait at home (`mainOf`) while another turning runs: ask that game for what was won. Texts: `earned-switches/`.
- **A share or a price that falls:** `fromSave` cuts a turning under way to its share (levels; K-7s go to the beds) and turns points paid into a `last` study into levels (0.77.0).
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
- `HUSKS`: hooks, plates and salve, for the Thorns alone since 0.29.0 (x1.12 a level, 10 g and x1.2 each); each level of plates and salve also strikes x1.04 (`SPUR`, 0.79.0). The Contested Boughs in the core (`nerve`) also give the Thorns x1.25 a level and one more count for each pulse.
- `autoHusk` comes with the Watch since 0.54.0 (`autoHuskOpen`) and stays through the Eddy. `huskNext`: the cheapest first, with hooks at `HOOK_FIRST` .2 of their price since 0.71.0, so husks can lie waiting for the next hook (`ready` lights no dot then). 
- Once the hive is loose husks buy nothing more (`huskOpen`).
- **The hive before Tessaly** (0.54.0, owner's pick): boarders can't leave the Eddy, so `pulse` opens Tessaly only once `hiveLoose`. `atEdge`: only the hive is missing; the hint rests.
- **The chart of the system** (0.54.0): `SCANS`, `S.scan` in ms, counted in `pulse` from Tessaly on (`scanning`); `mapped` is part of `arrived` and of the last mark, `chartHtml` draws it (`CHART_X`, `CHART_PIC`). Not in the turnings. Story moments met while away: ask for what is done and never for what is under way (`scanTold`). **Lore (owner):** she left from 500 light-years away at relativistic speed; about 700 years passed outside, so the Root-Kin's chart is 1,200 years old. The anomaly is unexplained. Scripts, texts: `hive-first/`.
- **Arrival:** `ORBIT` 1e205 sap in one life (1e173 before 0.29.0, 1e160 before 0.26.0; an older save that had made that keeps it) with the hive cut loose and the chart done (`arrived`); it stays made in the Eddy, and the story ends Act II there. The game runs on.
- After a throwback `fight.s` is -1 (not begun), or the Thorns would fight all the time before for free.
- Bots: `{orbit:true}`.

## The ground (0.60.0)
- Owner's picks (2026-12-26): "One site, five years", "First two years, guard and learning", a hearth tree as the core, "Tally, landing first". Rules: "the ground" in `rules.js`; pages `vSite`, `vGuard`, `vFoot`; tests: `ground` in `browser.js`, the end of `rules.test.js` and `saves.test.js`. Design, tuning, pictures: `act3-landing/`, `act3-plan/` in the shared folder.
- `S.land` (`SHIELDED`): landings, place, how the Thorns stand, footholds, furthest step paid, attuned kinds. `S.site` (`CLEARED`): year, buildings, materials, fights, what the wildlife has learned. `siteRun` plays whole seconds of `S.ms`, as at the Watch, so time away gives the same; in a stray turning it rests.
- `BUILDS`: the tree first (`buildOpen`), room for `ROOM` a kind and year, `ATTUNE` 5 make a kind plant itself. A year ends when all is grown and `WILD` 12 fights are won. A finished site goes on where it stands when `GROUND_YEARS` rises.
- **The Thorns never lose and nothing built is lost.** Sharing them out evenly is never beaten by any changing by hand (measured).
- **Footholds** (`GROUND`) are paid only for steps past `S.land.best`; numbers: `measured.md`.
- Her wood hangs on the length of her best sap alone (`logSap`), so a player far ahead can't skip the ground.
- Tessaly is the tenth button of her bar (0.74.0). On the ground the bar is its own (`onGround`), `aboard` leads back. `seedsLeft`: the wait before. `TABS` in `browser.js` leaves both pages to the group `ground`.
- **Save version 8** only once she has landed; version 9 only past the second year (`lateLand`); all other games are written as before.
- **Years three to five** (0.62.0): `measured.md`.
- **The likeness** (`alike1` to `alike3`, by fights won) is an open question. No text answers it, and the 3,112 sleep on after `whole`. From year three on a wildlife that knows all ways alike looks like `wild-all.webp` (`lookNow`). Texts, pictures and the brief: `act3-years/` in the shared folder.

## Automation (older rules: `measured.md`)
- Growths: the dearest affordable first, again after each (`autoGrow`), among those that buy themselves (`growsSelf`): before the Galleries every growth with a later one bought this life, from the Galleries on all that are open. No switch (owner). `S.auto`: for older builds.
- Each section opens the automation of the one before it (owner, 2026-12-22): the Galleries let growths buy themselves (`autoOpen`), and since 0.57.0 (owner's pick, an exception) the switch for Roots comes with them (`autoGraftOpen`; in a turning with the Bark), then come those with the Heartwood for deadwood (`autoBarkOpen`) and studies, and with the first possible return both switches of the Grafts page (`graftSelf`, 0.49.0, owner's pick), for grafted memory (`autoMemOpen`) and returns. In a turning those two still come with the Ember Crown and the Long Current, or along with Faint memory won.
- **Switches turn themselves on** in the pulse they open in (`switchesOpen`, `switchOn`, 0.75.0, owner), once a game, so no save entry. `autoEddy`, `autoNext` start off. Returns wait a pulse (`ret`).
- **Returns by themselves** (`S.autoRet`, `homeSelf`): `measured.md`.
- **Spend echoes** (`spendEchoes`): `measured.md`.
