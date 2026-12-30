# Handover

**Now:** build 0.105.0. **The tempo is final** (owner, 2026-12-29): `PULSE_MS`, `PULSE_MIN`, one step a second on Tessaly. Acts I and II are complete; Act III has begun: the landing on Tessaly and all five years at the site, the likeness of the wildlife to the boarders as an open question, and Tally. 72 feats. **Next:** `roadmap.md`: the owner's phone test, then the colonists as the last stretch of Act III before Act IV (owner). The Watch stops once the hive is loose, and Selene stops growing until Act IV (owner). **Texts and art go to the owner for a first look before they go in** (`CLAUDE.md`). GitHub Pages is on (https://hufle-beep.github.io/Selene-loop/).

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
| `android/` | the app: a WebView around the same files; its tests |
| `.github/workflows/` | builds the app, tags restore points |
| `tools/`, `tests/` | bots, the full check, the single-file copy, `unpack.js` for uploaded saves, `balance.js` and `price.js` for the balance; every test (`tests/README.md`) |
| `project/` | this file, roadmap (open; `roadmap-done.md`: finished), changelog, restore points, options; `measured.md`: why, with numbers |

## How it works
- Script order: fault, rules, story, ship-mesh, ship, app.
- **Move all**, `S.early` and `scroll-padding-top`: `measured.md`.
- Everything happens on a pulse, in whole milliseconds, so time away gives exactly what time played gives. `S.at` is the moment played up to.
- Saves: `seleneloop.slot.1` to `.3`; the rest under "Saves that can't be lost". Options: `seleneloop.set`. `fromSave` cleans everything it reads.
- The web address shares its origin with the owner's other games on hufle-beep.github.io, so every key and cache name starts with `seleneloop` or `selene-loop`.

## Saves that can't be lost (0.31.0)
- Tests: `savecases.js`, in plain Node in under a second: **a change here gets its case there.** With real taps `safety` in `browser.js`; one group alone: `ONLY=safety node tests/browser.js`.
- **Copies of slot N:** `copy.N.0` to `.2` (each key starts with `seleneloop.`), `before.N.0` to `.2` (games that were replaced; `keepBefore` gives up an earlier state of a kept game, or the least grown), `bak.N` (the last opening). `copyShift` moves the timed ones at 5 min, 30 min and 2 h, and each hands on what it held, so they never all hold the same moment. Damaged ones: `damaged.N`, the one before it `damaged2.N`.
- **`swap(text)` is the only way to put another game into a slot**; it keeps the old one first, or changes nothing. `save()` says whether the game is saved: ask it before leaving a slot.
- **Broken numbers:** `holes` finds NaN and null. `save` never writes one: `stop` halts the game, and its time counts as time away once it goes on. A slot with one gives way to the newest good copy; without a copy it loads with 0 and says so. So a save must never hold null.
- **Two tabs** (0.62.1): `hold` takes a lock on the slot, `sure` asks for it after 3 s of standstill, before playing or saving. The last tap or key (0.84.0) made meanwhile waits in `tapped` and counts once the answer is there (`answered`). Opened in the same moment, one plays on (0.94.0): less than `JUST` 5 s after it took the slot, `written` asks whose it is before it stops, and opens the slot once more. Tests: `tabs`.
- **The mark:** the screen writes with `signed`: `by` is the build. Loading drops it.
- **A later save version** (`newerSave`) is never written over; at the start the game waits (`wait`, `halted`). Builds before 0.31.0 still call it damaged. A read that fails (`unread`) waits the same way; `late`: a game begun without its save writes nothing until that can be read and kept.

## Save files, GitHub, display size (0.80.0)
- Tests: `files`, `upload`, `views`. `lookIn` is the one way in for text and files, `pickFile` waits for time away (`calm`).
- **Upload:** `upload` opens GitHub's new-file page in the branch `saves` (saves only, not covered by a rule, never merged). The save goes packed (`PACKED`), copied when the address would pass `URL_MAX`.
- **Display size:** `SET.view`, zoom on the root. **A length in `vw`, `vh` or `env()` is divided by `var(--z,1)`; in scripts `scrolledBy()` in place of `scrollY`.**

## The game survives its own errors (0.32.0)
- Tests: `survive`, `taps`, `update` in `browser.js`.
- **An error in the rules** (S9): everything the player or the clock sets off runs through `guard`. `broke` halts the game, so nothing half-done is saved, and `stop` shows the way on. The rules work on the live game, no copy. New handlers and timers need `guard`. A save `fromSave` fails on is `err` in `read`, `fault` in `readSlot`: left as it is, also when only copies are left.
- **Drawing** (S15) runs in `part`: an error there shows the bar once, and the rest goes on.
- **Pop-ups** (S14) take no answer for `HOLD` 400 ms, by the time of the tap, and none from a held Enter. `over` closes a question that has lost its point; `refresh` changes numbers and leaves the buttons.
- **Repairs** (S12): `REPAIRS` in `rules.js`, empty so far; the rules for a new one stand there. `S.fixed` holds the ids asked.
- **The Eddy** (S13): every save entry is in `SHIELDED` or `CLEARED`, or a test fails.

## Feats (0.33.0, 0.44.0, 0.45.0)
- `FEATS` in `rules.js`; **more feats go at the end of the list.** Ids of those met are in `S.feats`. All of it: `measured.md`. Tests: `feats`.

## The voyage's year and the Ember Crown
How both work: `measured.md`. **A new section must add its steps to the year** (`LEG`), a new story moment needs its `at`. Rules and `app.js` share one space for names.

## The texts (0.14.0)
- **There is no "you"** (owner; a test holds it): "Selene is not sapient, but sentient. The Warden AI is the brain. The K-7's are the player avatar". Selene feels and never thinks or decides, WARDEN thinks, the K-7s do the work. "She" is Selene alone, never the Hearth Tree; WARDEN and every K-7 are "it". The seedling has no name before `kindle`, and is **Tally** from there on: the one K-7 that remembers through returns and turnings and hands out the work. Thimble is the friend who forgets. Feats, posts and stray turnings can come at any time: "a K-7", never Tally. Help and pages address nobody ("also in time away", "waits for its button").
- **Tally's four moments** (0.61.0), at home only: `named`, `lain`, `cause` after the first turning, `called` once the core keeps the K-7s. Each waits for a fresh state (`LAIN_MS`, `CALLED_MS`), or older saves would hear them at the wrong time. Drafts: `voice-rest/`.
- **Told in time away too** (0.88.0): `note` runs every `NOTE_MS` in `catchUp`, `beats` offers the pop-ups at the end. **`S.years`** keeps the step of each entry (`keepYears`, in `tell`); `logYears` works out only those without one. Tests: `noted`.
- **The Bark:** "Mending wound N of 80" until `hullOk`, then "Pruning old bark, cut N" (`vBark`, the away report, the help). `S.wounds` counts both; nothing in the rules knows the difference.
- The model Fable writes new story texts (owner, 2026-12-23). A paragraph true only in some games goes in `y`, with `also` saying when; show a story with `storyText`, never `x` alone.
- **Unread stories** (0.65.0): `tales` in `app.js`, kept in `seleneloop.tales.N`: 1 for a pop-up still to come, 0 for one put off. From `PILE` 3 on `offer` shows one list. Closing a pop-up or resting on its end in the Log makes it read. `told0`: told into the log alone since it was last left.
- **The log in chapters** (0.92.0): `CHAPTERS`, `siteYears` in `story.js`; **a new story off the way goes into `IN_CHAPTER`**, one of the ground with a later year into `SITE_YEAR`. Browser Back, saving at once: `measured.md`.
- **What is new** (0.66.0): `NEWS`, `newsStart`, `SET.news` (the build this device has seen); a line numbered 11 waits for orbit; its third entry, `OPEN(turnings)` or `TOLD(story)`, for what it names (0.99.0). Tests: `whatsNew`.
- **More** (0.85.0) is a menu of tiles; `sub` is the page that shows, `go('more', 'saves')` opens one, `PAGES` lists them. A new option goes on one of them. **FAQ:** `faqs`, kept in `seleneloop.faq` on the device: `known` and `fresh` (New until opened), by the words of the question, so a reworded one is new again. A new page gets its question in `FAQ_TAB`. Tests: `pages`.
- **Advice** (0.65.0): `goodReturn`, as soon as it can on the way to orbit, slow rings only in orbit. None where echoes rest (`echoRest`).
- **Pictures in stories and in the Log** (0.64.0): `ROOM_OF`, `SEC_ROOM`; 31 of 94 pop-ups have one. How `roomIn` lays flames and new wood on them: `measured.md`.
- **Known, Met, a story in each turning** (0.97.0): `KNOWN`, `MET`, `insideOf` in `story.js`, `knownHtml`, `metHtml`, `logPage` in `app.js`. **A new story that opens or answers a question gets its place in `KNOWN`.** A story with `in` is written to the normal game's log too (`tell`). `S.land.looks` (bits by `LOOK_IDS`), `S.site.q`, `DUSK_MS`. Tests: `knownMet`; numbers: `measured.md`.
- WARDEN's log is an entry of year 120, the shower. The present year: `measured.md`.
- **How Act II ends** (0.55.0, owner): `homes`, in orbit. **The sleepers sleep until everything stands**, so no text may have them waking. More: `measured.md`.

## Clean final numbers (0.17.0)
- **Standing rule (owner, 2026-12-23):** a full upgrade gives a clean number, at least before later sections add to it. A new upgrade with a last level gets an `end` and a line in `ENDS` (`rules.test.js`). How `lvl`, `end`, `per` and `fx` work: `measured.md`. Folders such as `clean-numbers/` are in the shared folder.

## The pages
- Bottom bar: Growths, Roots, Bark, WARDEN, Gardens, Grafts, Ember, Watch (`nav.many` from eight tabs on: 49 px each at 390, 45 at 360). Log and More are icons at the top. The code names are `grow`, `roots`, `bark`, `mind`, `gardens`, `grafts`, `ember`, `log`, `more`; each has a `v...` function and a `v-...` section.
- **Names since 0.8.0:** Roots are the points for rings, Grafts the returns with echoes and grafted memory. In the rules and in saves the points still carry their old name (`GRAFTS`, `life.graft`, `graft`, `graftPts`, `autoGraft`), because ids never change; the memory is `MEMORY` and `S.mem`.
- `tabOpen` says when a page is there: Roots with the Galleries, Bark with the Shattered Bark, WARDEN with the Heartwood, Gardens with their section, Grafts with the tenth K-7 (or at once in a game that has returned before 0.8.0), Ember with the Ember Crown. A page that is not open can't be reached (`go`).
- Everything still closed stays out of sight (owner, 2026-12-22): memories whose need is not met, roots, bark upgrades, studies and posts of later sections, later sections (the Log lists the open ones), help about closed things. Only the bar at the top names what comes next (`goal`): the Galleries, the Bark, the Heartwood, the gardens, ten K-7s, the Ember Crown, then each step of its fire.
- **Wide screens** (0.87.0): from 1,200 px on a page has two columns of its own. Put `BREAK` between its parts in the `v...` function, `WHOLE` before one that takes both; `inParts` makes them `.co`, which do nothing on a narrower screen. Tests: `columns`.

## Stored time (0.20.0)
- `S.bank`, `S.pace`, `S.buy`, `S.due`, `S.run`; `flow`, `storeTime`, `advance(S, ms, hold)`, `resting`; `gone` and `catchUp` on the screen: `measured.md`, "Stored time: rules, screen and report". Free speeds (0.102.0, hidden): `PACE_FREE`, `freePace`; same place. **Pause is `S.pace` 0** (0.104.0): `flow` stores the time, `gone` too; `paused`, `ACT.hold`, `pausing`. Never test `S.pace` for 1 alone, and never divide by it. Tests: `pause`.
- **A new thing that grows in time away gets a line in `mark` and `grew`** (the away report).
- **It stops at something new** (0.70.0, owner's pick), with a slider and Pause: `firsts`, `see`, `putBack`, `useStored`; both over Selene (`drawAw`; the speeds folded into `#awc` since 0.105.0, `awOpen`), Pause for time away too; more in `measured.md`. Tests: `halts`.
- **One store** for home and turnings (0.74.0): with the open game (`beginTrial`, `goHome`, `joinStores`).
- With `hold` nothing buys itself. Closing the game at any moment loses nothing and gives nothing twice.

## The painted menus and the light (0.19.0)
- Roots, Gardens and Grafts each have a picture (`.stage`) with their choices in it. `SPOT` in `app.js` holds the places: centres and half sizes in units of a 390-wide picture. A new picture keeps them; `tests/browser.js` checks that every bowl is dark and its rim lighter. **All places are taken (9 roots, 13 memories; one more of each from orbit on): another upgrade needs new pictures** (`tools/art/`). The five memories of Act II (0.63.0): `measured.md`.
- Tap chooses (`comb`, `pod`, `node`; `selG`, `selP`, `selM`), the panel below acts; `post` is the button in the Gardens.
- **WARDEN's library** (0.105.0): `volume` is the card of an open study, `spine` the row of a finished one, both `lens-<id>`; Start and Stop are `desk`. A new study needs a drawing in `SEAL`. `vMind` changes numbers and levels in place, and the page is built anew only when a study fills up. At home before `S.au.mind` `studyFlow` empties the desk after every level; `studyAll` pays for all it can, `studyAll(S, true)` only counts; `doReturn` hands `life.pts` on. Tests: `studies`, `lens`.
- **`glow(f)` is the light for a share of the last level:** 0 at 0, 1 when full; `setG` puts it on a button as `--g`, its root or twig (`VEIN`) takes it too. Every new upgrade needs it. No last level (`endless`; New bark and Nurse logs have one where the Bark is struck, 0.99.0): full at `GLOW_GROW` 100 bought this life, `GLOW_POST` 20 K-7s, `GLOW_LAST` 20 levels of New bark, Nurse logs and The remainder, `GLOW_ROOT` 100 points. Only a full one breathes, and not with "Moving trunk" off.
- `.can` is the yellow outline (0.86.0): affordable, or in WARDEN and the Gardens where points and new K-7s go.
- Ember's coals (`feeds`, `visit`) open the page and choose what feeds the fire, the core and "Everything" too.

## The light on what is new (0.86.0)
- `things` lists what can be new, by page; **a new page or switch gets a line there**, a new upgrade comes by itself. `light` puts `lit` on the tabs and `data-new` on the thing. `everHad` is kept in `seleneloop.seen.N`, outside the save: `known`, and `fresh` until the page has been open before somebody's eyes. Tests: `lights`.
- **Time away runs through the Long Dark** (0.100.0) once the Eddy's automation is bought. A test with a long absence in a young game needs `core:{}, coreSec:10`. Tests: `farStop`.

## The moving pictures
`js/ship.js` draws her and the rooms, `shipState` reads her state from the game. A new CSS animation needs steps (battery); `inStep` moves them all in Selene's frames (0.101.0). All of it: `measured.md`.

## Sounds and music
`sound(k)`, `heed`: `measured.md`. Tests: `sounds`.

## The way ahead (0.69.0)
- `wayAhead` in `app.js` plays a copy of the game by the rules, hands off, until `goal().met`; at most `WAY_MAX` 6 h, in slices of `WAY_WORK` 12 ms. `way` holds what it found. **A new goal in `goal` needs `met`** (or `tap`), and `short` when more than one thing can hold it up.
- The time holds until a tap changes something: `changed`; taps that only look stand in `IDLE`. An error there takes the time alone (`way.off`).
- `ready` (the dots), `waiting`, `switchesOff`: a new switch or a new thing to spend gets a line there. Tests: `ahead`.

## All about sap (0.73.0)
- `ACT.sap`: `sapText` from `sapFrom`, `growFrom`, `canGrow`. **A new factor in `sapMult`, `growMult` or `pulseN` gets a line there.** Tests: `sources`.
- **The other numbers** (0.89.0): `ABOUT` in `app.js` holds the lists, `on` when a number is a button (`aboutBtn`). **A new factor in `echoGain`, `woundYield`, `studyGain`, `tendSpeed` or `allV` gets a line there.** `helpsTo` tries one more level on a copy. `renew` changes only the words of an open list. Tests: `numbers`. The pulse and the materials: 0.93.0; **a new factor in `pulseSpeed` or `siteRates` gets a line there.**
- **Why a switch rests, the time of a turning** (0.93.0): `WHY`, `foreRun`, and `eddy:true` for a question in the Eddy’s colours: `measured.md`. Tests: `foretold`.

## Every push that changes the game
1. Raise `BUILD` in `js/rules.js` and `VERSION` in `sw.js` together, and put one to three lines for the player at the top of `NEWS` in `app.js` (five builds; a first look like every text). A line on a section names its number, so it waits until that has been reached.
2. `bash tools/check.sh` while GitHub checks the pull request, 7 to 10 minutes (`quick`: no browser); merge when both are green on the same commit. A browser group that halts without a failed check runs once more, alone (`HALT`, `AGAIN`); a second halt is red. On GitHub alone a group with a failed check gets a second try too (`TWICE`, owner's pick 2026-12-30): look at every `AGAIN` warning there, it can be a real fault that shows now and then. The browser groups run four at once (0.84.0): **a new group goes into `GROUPS`** in `browser.js`. The speed test, 48 h away at once: 23 to 36 s, 40 allowed, 80 on GitHub.
3. Update this file, `roadmap.md`, `changelog.md` and `restore-points.md` in the same commit. A finished step moves from `roadmap.md` to the top of `roadmap-done.md`; whatever a push leaves open gets a place in `roadmap.md` at once. New ids go into `tests/fixtures/ids.txt`.
4. If `js/rules.js` changed: `node tools/mutate.js --changed <last push>`, about 5 minutes for 40. If rules, balance or saves changed: a cold review from `review-checklist.md`.
   `node tools/oldsaves.js <last push>` lists the test saves that come out different: look at each, above all at one BEHIND; other memories bought are a cause ("Spend echoes", `measured.md`).
   **Before and after a balance change** (0.94.0): `node tools/balance.js`, about 3 minutes: all fights with all layouts, first times, sources of sap, everything left out in turn. A new factor in `sapMult` or `allV` gets a line in its `factors`. `node tools/price.js <section> <hours>` finds the price for an hour.
   **If the save format changed** (0.91.0): `node tools/pastsaves.js <last push>` loads saves from every past build and lists what comes out different (needs the full history: `git fetch --unshallow`). If the part of `js/app.js` that keeps saves changed: `node tools/mutateapp.js`, half a minute for all of it.
5. The branch and its pull request go up with step 2. Wait until `tests` is green there (`tests.yml`, 7 minutes: quick tests, the app's own, old saves in four parts when the rules changed, browser checks on six machines), and merge it with a merge commit; Claude merges a picked push itself. GitHub then builds the app in a few minutes and moves the fixed download link to it.

## The app
- Id `io.github.hufle.seleneloop`; neither the id nor the key may ever change.
- The key `android/seleneloop.keystore` is in this public repository. The secrets `SL_KEYSTORE_B64`, `SL_STORE_PASS`, `SL_KEY_ALIAS` and `SL_KEY_PASS` replace it if they are set.
- **Back** (0.87.0): the app asks `window.onBack`; true: a step was taken. No answer in 700 ms, and it leaves. `leaveDlg` closes a pop-up for Escape and for Back. **A save from the phone's files** comes through `window.onOpenFile`, which waits until the game runs. Tests: `back`, `opened`; `MainActivityTest.java` on GitHub alone (job `app`).
- The web address comes from GitHub Pages: `main`, `/ (root)`.

## The Bark
How it works: `measured.md`. Every bowl of its picture is taken.

## Roots
- One point for each ring this life (`graftPts`). Most levels multiply, those with `add` (Heartbeat, Echo) add. A return clears them.
- `graftAuto` is what the switch may place: every open root, without the Ember root while the lit tree waits for the codes (`fireRests`).
- The switch (`shareRoots`) gives each new point to the root with the lowest level (`graftNext`), the two marked `late` (Sapwood, Deep) once the others are full and the Plumb root after them (`rootKey`, 0.71.0). When one lies more than a level above the lowest, it shares all points out again.
- **Like last life** (0.21.0): `S.follow`, `S.plan`; how the order is kept and what waits for the player: `measured.md`.

## Without a last level, after orbit (0.51.0, 0.52.0)
Plumb root `below`, study `sum`: `measured.md`.

## Returns (the Grafts page)
- `retOpen`: `RET_AT` = 10 tended K-7s. Only the Eddy closes it again. `needRings` is `needAt(S.rise)`: 60, then +1, +1, +2, +2, +3, +3 ... (0.26.0). `S.rise` counts returns since the Eddy last touched her. `echoGain` counts `ECHO_K7` (2) for each tended K-7, waiting ones included.
- `added(S, x)` decides whether an upgrade is there: `sec` is the section that brings it, `ret:true` means returns do. Every list uses it. An upgrade a player of an older build already has keeps working while it is hidden; points and K-7s sent to a hidden one wait.

**The pulse:** `pulseMs`, never under `PULSE_MIN`, `milestones`: `measured.md`.

## The Canopy Gardens
- The tended seedlings are called K-7s on the pages. `S.sec` 4 opens them, 5 the Ember Crown.
- `pulse` counts `S.tp` up to `tendReq`, then one more seedling lands in `S.free`, and `crewFlow` sends it to `S.post`, or with `S.share` to the post with the fewest, the `late` ones (sap lines, root beds) counted `BEHIND` 4 higher since 0.71.0 (or like the last return; both within `AHEAD`, see Act II). Those two, the listening roots (0.90.0; `tends` in `POSTS`) and Pod reserve make new K-7s grow faster (`tendHelp`, 0.79.0; the root beds twice as much, 0.98.0); a move keeps the share the next one has grown. `S.crew` holds how many work at each of `POSTS`; no return takes one away.

## The kindling (0.22.0)
Ends Act I; how WARDEN's codes and the steps after them work: `measured.md`.

## Act II (0.23.0)
- **The K-7 limit** (`AHEAD` 5): a chosen post takes new K-7s until it is 5 ahead of the emptiest open one, then they go where the fewest are.  A save further ahead keeps it.

## The Eddy (0.27.0; with points since 0.29.0)
- A return with points of its own. **Every word a player sees says Eddy and core memories; the code and the save keep `winter` and `buds`.** Its page is open from the Long Dark (`WINTER` 7) and once she has been thrown back; `winterOpen` is from the Long Dark on, `crossed` is being at Tessaly (`TESSALY` 10) now, `hasCrossed` having reached it once (`coreSec` keeps that).
- **Paid at a good time alone** (0.59.0, owner's pick): `winterPays`, `winterDue`; `winterGain` can be 0. More: `measured.md`.
- `doWinter` makes a new game and puts back only `SHIELDED`: the log, the counts, stored time, the switches and choices, the core. Everything else starts over. The desk is cleared when its study is hours away.
- **Points:** `winterGain` is b(b+1)/2 for b kindled steps (`S.blaze`), into `S.pts`. `CORE` has eleven places in `S.core`: one for each section up to the Contested Boughs, one for everything. `corePlace` costs one more each level; `coreShare` spreads them, `late` places `CORE_LATE` behind (`coreKey`). A place opens with its section (`S.coreSec`, the furthest ever) and stays. They can be placed at any time, never taken back. `S.buds`: the highest step that set some.
- **Open after Tessaly** (0.34.0): once `hasCrossed`, only steps past `S.buds` pay, so `winterGain` can be 0; ask `winterCan` for the way. More: `measured.md`, "The Eddy, details".
- Gifts by `S.winters`: `KEEP_CODES` 1, `KEEP_HULL` 2, `KEEP_GROWTHS` 3, `KEEP_LAST` 4 (Whorls).
- **Outgrown (0.42.0,** owner's pick "A. Seven gifts, then free"): seven more gifts by `passes(S)`, asked with `keeps(S, n)`, up to `FREE` 60; nothing of it is in the save. A new thing the Eddy takes: say in `doWinter` which gift keeps it. How it counts: `measured.md`, "Outgrown".
- **By itself on the way to Tessaly** (0.57.0, owner's pick, an exception): `S.autoEddy` lets `advance` go (`eddyGoes`) at home from the Long Dark until `hasCrossed`, `homeSelf`; `eddySelf` is that or a turning (`turnSelf`). No turning can be won before Tessaly, so one entry serves both. While it is on there, core memories are placed with the button too.
- **By order in orbit** (0.95.0, owner's pick): `S.eddyBy` (0 Never, 3, 6, 10 steps past `S.buds`), `orderOpen`, `orderOn`; `placeAll` then places core memories and footholds. It starts at Never and is home's alone: ask `mainOf` in a turning. **Tessaly's buildings plant themselves** from the second year on: `siteAutoOpen`, `S.autoSite` (on), `plantsSelf`. Tests: `orders`; numbers: `measured.md`.
- The hint (`winterDue`) shows from `winterFrom`: 9 steps, then 3 past `S.buds` (owner, 0.29.1). The question before it always shows.
- **Tessaly waits for three times through** (0.29.2, owner's pick): `TIMES`, `heldBack`; `arrived` asks for Tessaly too. More: there.
- **The Ship log** and its years (`S.high`, `back:true`): `measured.md`.
- `sapMult` stops at 1e300 (of its unit, see the larger unit below), what a number holds.
- `allV`, `milestones` and `crewAll` run many times a pulse: a loop there slows long absences.
- **The boarders (owner)** live in the Eddy; Act III: `roadmap.md`.

## Challenges: stray turnings (0.38.0 to 0.43.0)
- Scripts: `several-parts/`, `after-076/`. Tests: the end of the three test files, `turning` in `browser.js`.
- **`S` is the game that is open.** `S.trial` names its challenge (`''` at home), `S.beside` holds the other game, laid away as in a save (`plain`). `takeUp` swaps them inside the same object. `mainOf(S)` is the normal game. No turning can be held (0.74.0): out is orbit or `giveUp`; an old save on hold opens inside it. Time still to play goes along.
- `TRIALS`: `page`, `round` (1 to 3), `share` (.5, .25, then 0); `also` (0.90.0) names a second page and what is left of it, in three of the last round; it opens nothing and pays nothing. `roundOpen`: a round opens once the one before it on its page is won. A last level can be 0: divide by it only through `part1` in `app.js`. Ask `shareOf`, `topLv`, `rootMay`, `crewWork` for what a game may use; under limited Roots `growthsOpen` counts rings. `advance` ends a challenge at orbit (`trialDone`), and the rest of the time runs at home, or in the next turning.
- **Several parts struck (0.41.0):** five pairs (`pages`, no `round`) and three with all five (`pages` and `round`); neither has a `page`. Ask `struck` and `gives` in place of `page`, and `partOf` for a share of whole things. A new share needs its words in `shareSay` and `ringsGive` (`app.js`). `needs` lists what opens one. Inside, everything won counts but what this very turning brought (`counts`). `gift` is `thirds`, then 4 and 5 with one and two pairs of a page won: `DUG`, `MORE_LV`, `TEND_BY`, `part` and `top` go by it.
- Saves: version 4 only with a challenge begun or done, 5 only with a later round, 6 only with several parts struck (`trialV`), 7 with the larger unit in either game; others as before. A challenge without its normal game is no save, so a copy takes over. **New ids in `TRIALS` need a higher `VERSION`,** or older builds take such a save for damaged.
- **By themselves inside** (0.46.0): from the first win on (`turnWon`, asks the normal game), `S.autoEddy` lets `advance` go through the Eddy (`eddyGoes`), and `autoHuskOpen` holds from the first fight. `turnSwitch` sets both games, `beginTrial` carries both in. `eddyOn` in `app.js`: ask it for every line that says she chooses.
- **On screen, rewards in thirds** (`thirds`, `S.tries`), **5% for every round won, one more count for every group, switches that come along** (`BRINGS`, `brings`), **the next turning** (`nextTurn`, `NEXT`): `measured.md`, "Stray turnings, details". `news` may wait at home while another turning runs: ask `mainOf` for what was won. A pulse can count hundreds of times, so what spends it must take many at once.
- **A share or a price that falls:** `fromSave` cuts a turning under way to its share (levels; K-7s go to the beds) and turns points paid into a `last` study into levels (0.77.0).
- **The five goals of 0.35.0** end with the time through that was under way. Their rules: `measured.md`. Every way to spend asks `S.lock`; last levels come from `topLv`.

- **What WARDEN leans on** (0.96.0, owner's pick): `LEANS`, `S.lean`, `leanV` in `studyGain`, `tendSpeed` and `fireGain`, inside a turning alone. At home `S.lean` is the last answer (K-7s at first), which `trialDone` hands on to the next turning; `beginTrial(S, id, lean)` sets both. '' inside: begun before 0.96.0. On screen `leanAsk`, `LEAN_SAY`; `foreRun` plays all three. **Colours:** `data-part` on the root, end of `css/art.css`; none with several parts struck. Tests: `leaning`; numbers: `measured.md`.

## The larger unit for sap (0.37.0, raised in 0.52.0)
- **Every price or goal in sap is divided by `sapU(S)`, and sap is shown by `fmtSap(S, x)`, never `fmt`.** Bars use `logSap`. A new entry that holds sap goes into `bigSap`, and one kept across the change (as in `catchUp`) needs its unit beside it.
- `S.big`, `SAP_BIG`, the ceiling of about 1.3e600 and save version 7: `measured.md`. Tests: the end of `rules.test.js` and `saves.test.js`, `leaving` in `browser.js`.

## The watch (0.25.0)
- From the Contested Boughs on (`WATCH` 9, `watchOpen`), Thorns fight the boarders by themselves, on the Watch page. `S.fight`: `g` ground, `st` fight on it (0 to 19), `k` boarders beaten in it, `hp` and `eh` health of both, `rest` seconds left lying, `husk`, `all` husks ever, `xp`, `lv`, `falls`, `kills`, `up` levels, `s` the second counted up to. A return leaves it alone; the Eddy starts it over.
- Once the hive is loose husks buy nothing more (`huskOpen`).
- **The hive before Tessaly** (0.54.0, owner's pick): boarders can't leave the Eddy, so `pulse` opens Tessaly only once `hiveLoose`. `atEdge`: only the hive is missing; the hint rests.
- **The chart of the system** (0.54.0): `SCANS`, `S.scan` in ms, counted in `pulse` from Tessaly on (`scanning`); `mapped` is part of `arrived` and of the last mark, `chartHtml` draws it (`CHART_X`, `CHART_PIC`). Not in the turnings. Story moments met while away: ask for what is done and never for what is under way (`scanTold`). **Lore (owner):** she left from 500 light-years away at relativistic speed; about 700 years passed outside, so the Root-Kin's chart is 1,200 years old. The anomaly is unexplained.
- **Arrival:** `ORBIT` 1e205 sap in one life (1e173 before 0.29.0, 1e160 before 0.26.0; an older save that had made that keeps it) with the hive cut loose and the chart done (`arrived`); it stays made in the Eddy, and the story ends Act II there. The game runs on.
- Bots: `orbit`.
- Grounds, husks, the switch, a throwback: `measured.md`, "The Watch, details".

## The ground (0.60.0)
- Owner's picks (2026-12-26): "One site, five years", "First two years, guard and learning", a hearth tree as the core, "Tally, landing first". Rules: "the ground" in `rules.js`; pages `vSite`, `vGuard`, `vFoot`; tests: `ground` in `browser.js`, the end of `rules.test.js` and `saves.test.js`. Design, tuning, pictures: `act3-landing/`, `act3-plan/` in the shared folder.
- `S.land` (`SHIELDED`): landings, place, how the Thorns stand, footholds, furthest step paid, attuned kinds. `S.site` (`CLEARED`): year, buildings, materials, fights, what the wildlife has learned. `siteRun` plays whole seconds of `S.ms`, as at the Watch, so time away gives the same; in a stray turning it rests.
- `BUILDS`: the tree first (`buildOpen`), room for `ROOM` a kind and year, `ATTUNE` 5 make a kind plant itself. A year ends when all is grown and `WILD` 12 fights are won. A finished site goes on where it stands when `GROUND_YEARS` rises.
- **The Thorns never lose and nothing built is lost.** Sharing them out evenly is never beaten by any changing by hand (measured).
- **Footholds** (`GROUND`) are paid only for steps past `S.land.best`; numbers: `measured.md`.
- Her wood hangs on the length of her best sap alone (`logSap`), so a player far ahead can't skip the ground.
- Tessaly is the tenth button of her bar (0.74.0). On the ground the bar is its own (`onGround`), `aboard` leads back. `seedsLeft`: the wait before. `TABS` in `browser.js` leaves both pages to the group `ground`.
- **A site from before 0.100.0** took two steps a second: `twoSteps` halves what is under way on loading, by `by`.
- **Save version 8** only once she has landed; version 9 only past the second year (`lateLand`); all other games are written as before.
- **Years three to five** (0.62.0): `measured.md`.
- **The likeness** (`alike1` to `alike3`, by fights won) is an open question. No text answers it, and the 3,112 sleep on after `whole`. From year three on a wildlife that knows all ways alike looks like `wild-all.webp` (`lookOf`). More: `act3-years/`.

## Automation (0.103.0; owner: "like the one in CIFI")
- **At home, bought with sap:** `AUTOS` in `rules.js` (price `at`, `max`, switch `sw`, `there`), levels in `S.au`, which returns and the Eddy keep (`au.off`: the switch of the growths). None before the first return (`autosOpen`). `autoHas`, `autoOn`, `autoBuy`; page `vAutos` under Grafts. **A new automation gets a line in `AUTOS`, `AUTO_SAY` and `ids.txt`.**
- **A pulse takes one of each for each level, the dearest first** (`rounds`): `autoGrow`, `homeSpend` (echoes, deadwood, husks), `studyFlow(S, n)`, `crewFlow(S, n)`, `shareRoots`. A return buys nothing itself, the pulses after it do.
- **In a turning all is as before:** each section opens the automation of the one before it, a pulse takes all there is enough for, switches turn themselves on (`switchesOpen`, `switchOn`), and `BRINGS` works as it did. Ask `autoHome(S)` which of the two it is.
- `autoFrom` gives an older game at the first level what ran by itself in it. Tests: `own`, `G`, `turn` and `old` at the top of `rules.test.js`, `autoPage` in `browser.js`; the bot buys them by itself (`noAuto`). The rules before 0.103.0: `measured.md`.
- **Returns by themselves** (`S.autoRet`), **Spend echoes** (`spendEchoes`, by hand and in turnings): `measured.md`. **What opens or prices a memory anew must stand in `memAsk`,** or they are not asked.
