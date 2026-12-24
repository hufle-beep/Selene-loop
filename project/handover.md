# Handover

**Now:** build 0.39.0. Act I and Act II are complete: five sections, the Eddy, the watch against the boarders and the arrival in orbit. Challenges: step 3 of 4 waits for the owner's go (`roadmap.md`, section 4). **Texts and art go to the owner for a first look before they go in** (`CLAUDE.md`). GitHub Pages is on (https://hufle-beep.github.io/Selene-loop/) and the history protection is active.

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
| `project/` | this file, roadmap, changelog, restore points, options; `measured.md`: why x2.5 for New bark, study prices, stored time, Roots that follow, WARDEN's studies |

## How it works
- The scripts are plain ones, loaded in order: fault, rules, story, ship-mesh, ship, app.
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
- **A game that never starts:** `FAULT.up` is still false on `load`; then `fault.js` shows a page of its own that needs no other script. It holds the app file's address too.
- **An older page** (S10): `known` is the slot's text as this page last read or wrote it. `save` looks first, and stops if another page has written (`elsewhere`).
- **Pop-ups** (S14) take no answer for `HOLD` 400 ms, by the time of the tap, and none from a held Enter. `over` closes a question that has lost its point; `refresh` changes numbers and leaves the buttons.
- **Repairs** (S12): `REPAIRS` in `rules.js`, empty so far; the rules for a new one stand there. `S.fixed` holds the ids asked.
- **The Eddy** (S13): every entry of the save stands in `SHIELDED` or `CLEARED`, or a test fails.
- `S.held`: a life since the Eddy had sap enough for Tessaly (`heldBack`); the list of 20 lives forgot it.

## Feats and the first hour (0.33.0)
- Owner's pick "A. Even steps + feats" (2026-12-24), texts version 1. Measurements and scripts: `first-hour/` in the shared folder. Tests: the end of `rules.test.js` and `saves.test.js`, `feats` in `browser.js`.
- **Even steps:** Boughs cost 3e6, Burls 1e10 and open at 21 root points.
- **Feats:** `FEATS` in `rules.js`, 24 goals; `S.feats` holds the ids of those met and is `SHIELDED`. `featV` hangs on how many there are: `FEAT_END` 10 for all. **More feats:** at the end of the list, and raise `FEAT_END` by the same ratio, or whoever has all 24 loses sap.
- `meetFeats` runs once a pulse, after `autoGrow`: before it, buying by hand would meet one a pulse sooner. `see` keeps closed things out of sight. An older save gets the first 20 from the Heartwood on, and all 24 once through the Eddy (`fromSave`).
- The Growths page shows the next three (`FEATS_NEXT`); `feats()` in `app.js` tells of new ones once no pop-up and no other word is showing.

## The voyage's year and the Ember Crown
How both work: `measured.md`. **A new section must add its steps to the year** (`LEG`), and a new story moment needs its `at`. The names in the scripts share one space: a rules function must not have the name of one in `app.js`.

## The texts (0.14.0)
- The owner approved a full rewrite (2026-12-23). Read-through copy: the Claude Doc "Selene Loop 0.14.0: new texts to read".
- **Voice:** the seedling is "you", present tense. WARDEN is "it". "She" is Selene alone, also never the Hearth Tree. Before the gardens one seedling does the work; the tended ones are K-7s, and WARDEN enters each as K-7.
- **The Bark:** "Mending wound N of 80" until `hullOk`, then "Pruning old bark, cut N" (`vBark`, the away report, the help). `S.wounds` counts both; nothing in the rules knows the difference.
- The model Fable writes new story texts (owner, 2026-12-23).
- WARDEN's log is an entry of year 120, the shower. The present year: below, and `measured.md`.
- Button words: Grow (growths), Place (Roots), Make (Bark), Graft (memory). `rules.test.js` holds the wording checks.

## Clean final numbers (0.17.0)
- **Standing rule (owner, 2026-12-23):** a full upgrade gives a clean number, at least before later sections add to it. A new upgrade with a last level gets an `end` and a line in `ENDS` (`rules.test.js`). How `lvl`, `end`, `per` and `fx` work: `measured.md`. Folders named in these notes, such as `clean-numbers/`, are in the project's shared folder.

## The pages
- Bottom bar: Growths, Roots, Bark, WARDEN, Gardens, Grafts, Ember, Watch (`nav.many` from eight tabs on: 49 px each at 390, 45 at 360). Log and More are icons at the top. The code names are `grow`, `roots`, `bark`, `mind`, `gardens`, `grafts`, `ember`, `log`, `more`; each has a `v...` function and a `v-...` section.
- **Names since 0.8.0:** Roots are the points for rings, Grafts the returns with echoes and grafted memory. In the rules and in saves the points still carry their old name (`GRAFTS`, `life.graft`, `graft`, `graftPts`, `autoGraft`), because ids never change; the memory is `MEMORY` and `S.mem`.
- `tabOpen` says when a page is there: Roots with the Galleries, Bark with the Shattered Bark, WARDEN with the Heartwood, Gardens with their section, Grafts with the tenth K-7 (or at once in a game that has returned before 0.8.0), Ember with the Ember Crown. A page that is not open can't be reached (`go`).
- Everything still closed stays out of sight (owner, 2026-12-22): memories whose need is not met, roots, bark upgrades, studies and posts of later sections, later sections (the Log lists the open ones), help about closed things. Only the bar at the top names what comes next (`goal`): the Galleries, the Bark, the Heartwood, the gardens, ten K-7s, the Ember Crown, then each step of its fire. The Roots page says how many points the next growth needs, without naming it.
- A growth is one whole-card button; a line below says when it grows by itself. Its description is in the help.
- From 900 px on, the growths stay on the left and have no tab; before Roots are open the Log fills the right side. Tab widths: `measured.md`.

## Stored time (0.20.0)
- **Rules:** `S.bank` (ms, at most `BANK_MAX` 72 h), `S.pace` (one of `PACES`; 20 from the Ember Crown, 50 once through the Eddy: `paceOpen`), `S.buy` (the buying switch). `flow` plays the open game: `ms` at 1× plus `ms * (pace - 1)` from the store, and sets the speed to 1 when the store is empty. `storeTime` puts time in and returns what did not fit. `S.due` is time away the open question is about, `S.run` what is still to be played at once; both are in the save and shrink as they are used, so closing the game at any moment loses nothing and gives nothing twice. `advance(S, ms, hold)` and `pulse(S, hold)`: with `hold` nothing buys itself. `resting`: the switch is off and a speed above 1× is chosen; then it holds for the whole game, the played part, returns and pop-ups too, or what was saved up would be spent.
- **Screen:** `gone(ms)` decides what becomes of time away by `SET.gone` (`ask`, `keep`, `now`; this device, all slots). A further absence joins an open question. "Keep it stored" also goes back to 1×. Escape does nothing while some of the time would be lost. Behind any pop-up the game runs at 1× and the store rests. `catchUp` plays `S.run` in slices; what passes meanwhile counts as time away afterwards. Under `ASK_MIN` (5 min) an absence counts as playing, with normal buying.
- `drawAw` shows the speeds (`#aw`) over the ship; `.small` is the one button, used once the page has scrolled 40 px and where she sits beside the numbers. Without WebGL they are a row of their own. They are there only while time is stored.
- A hidden page does not tick; it catches up when it shows again.
- **Not measured on a phone.** Scripts: `away-time/`.

## The painted menus and the light (0.19.0)
- Roots, WARDEN, Gardens and Grafts each have a picture (`.stage`) with their choices in it, as the Bark has (owner). `SPOT` in `app.js` holds the places: centres and half sizes in units of a 390-wide picture. A new picture keeps them; `tests/browser.js` checks that every bowl is dark and its rim lighter. **All places are taken again since 0.22.0 (9 roots, 8 studies, 8 memories): the next section's upgrade needs new pictures** (`tools/art/menus.py`, `guide-*.webp`).
- Tap chooses (`comb`, `lens`, `pod`, `node`; `selG`, `selW`, `selP`, `selM`), the panel below acts. `desk` and `post` are the panels' buttons in WARDEN and the Gardens.
- **`glow(f)` is the light for a share of the last level:** 0 at 0, 1 when full; `setG` puts it on a button as `--g`, its root or twig (`VEIN`) takes it too. Every new upgrade needs it. No last level: full at `GLOW_GROW` 100 bought this life, `GLOW_POST` 20 K-7s, `GLOW_LAST` 20 levels of New bark and Nurse logs. Only a full one breathes, and not with "Moving trunk" off.
- `.can` is the amber drop: affordable, or in WARDEN and the Gardens where points and new K-7s go.
- Ember's coals (`feeds`, `visit`) open the page and choose what feeds the fire, the core and "Everything" too.
- Text on the light keeps a contrast of at least 4.5, empty and full. Scripts: `menu-choices/`.

## The moving pictures (0.16.0)
- **The ship is in the header, below the numbers, on every page** (owner, 0.18.0: "I want to see her visual state constantly"): `#ship` in `index.html`, 215 px high at the top of a page and 104 px once it has scrolled 111 px (`--up` in `style.css`). The header itself slides up behind its own numbers, which stick, so its place in the page never changes and nothing can jump. `pictures` makes her canvas as high as what is left. From 900 px on, and on a phone held sideways, she sits beside the numbers and takes no height.
- `scroll-padding-top` holds the small header's height, for panels that scroll into view. Up to 360 px wide a panel (`.pick`) puts its text below its name and button; otherwise the longest one (406 px) no longer fits between the bars.
- `js/ship.js` draws on one hidden WebGL canvas and copies to the page: `SHIP.ship(canvas, state, seconds)` and `SHIP.room(canvas, name, part, seconds)`. `pictures` in `app.js` calls them for what is in sight, about 12 times a second, and 30 while a page scrolls (`frame`). With "Moving trunk" off the rooms are the still pictures and the ship is one still picture, drawn again when her state or her height changes. Behind a pop-up she stands still too.
- **Her state is read from the game, never saved** (`shipState`): wounds closed (in thirds for the one being mended), sap from the Galleries on, WARDEN's lights with the Heartwood, green with the gardens and their K-7s, a flame for each step of the fire, better wood with the hull, the Heartwood and New bark. **A new section or act can add its own look there.**
- **To spare the battery** (0.29.4, owner's pick): she is drawn at 1.5 times the screen's points in place of 2, the numbers follow every `TICK` 250 ms, and the CSS movement goes in `steps`. After `REST_AT` (a minute) without a touch `rest` stops the frames and every CSS animation, and `step` plays and shows the game once a second. Any touch, scroll or key wakes her (`wake`). A new CSS animation needs steps. Tests: `K7.idle(ms)`.
- The skin (painting, wounds, scars, moss) is kept as a picture of its own. A closed wound redraws only its patch; anything larger redraws one of three sides a frame.
- The amber bubble is the owner's wish: the Hearth Tree can't burn in open space, so the ship carries her air. It must enclose fins and flames (`S` in `ship`). The zoom (1.85) and the shift in `ship` keep it whole at every turn and height; both were worked out from its size, so a larger bubble needs them anew.
- Rooms: in the Log behind their sections (`SEC_ROOM`, owner, 0.19.0) and in the story (`ROOM_OF`): the Seedling Vaults, Roots, WARDEN, the gardens, the Grafts, and the stasis groves with "The sleepers" only there. The menus, the Bark and Ember stay still, because their buttons and flames sit on fixed places.
- Without WebGL the still pictures stay and the header is as low as its numbers (`flat`). When the phone takes the graphics away, everything is set up again, up to three times.
- Without a graphics chip she rests longer between pictures (`shipNext`, `measured.md`). The browser checks keep her still unless they are about motion; `K7.ship` gives them her state. **Not measured: battery on a phone.**

## Every push that changes the game
1. Raise `BUILD` in `js/rules.js` and `VERSION` in `sw.js` together.
2. `bash tools/check.sh` (`quick` leaves out the browser, only for use while building). The speed test "a week away" allows 20 s and sits near it on a slow cloud machine (14 to 22 s since 0.22.0).
3. Update this file, `roadmap.md`, `changelog.md` and `restore-points.md` in the same commit. New ids go into `tests/fixtures/ids.txt`.
4. If `js/rules.js` changed: `node tools/mutate.js --changed <last push>`. If rules, balance or saves changed: a cold review from `review-checklist.md`.
5. Push the branch, open a pull request and merge it with a merge commit; Claude merges a picked push itself. GitHub then builds the app in a few minutes and moves the fixed download link to it.

## The app
- Id `io.github.hufle.seleneloop`; neither the id nor the key may change once it is installed anywhere.
- The key `android/seleneloop.keystore` is in this public repository, as in Bone and Ash. The secrets `SL_KEYSTORE_B64`, `SL_STORE_PASS`, `SL_KEY_ALIAS` and `SL_KEY_PASS` replace it if they are set.
- The web address comes from GitHub Pages: `main`, `/ (root)`.

## Bot numbers
Hours to each step, always open and with looks of 10 and 3 minutes: `measured.md`.

**The slow-ring hint** (`slowRings`): a return is open and the pulse ring now filling takes over 10 minutes (`SLOW_MS`). It changes no rule.

## The Bark
How the trunk page, New bark, Nurse logs and the prices work: `measured.md`. Every bowl of its picture is taken.

## Roots
- One point for each ring this life (`graftPts`). Most levels multiply, those with `add` (Heartbeat, Echo) add. A return clears them.
- `growthsOpen` (at each placing, and on loading): once 11, 21 or 40 points are placed in one life, Boughs, Burls or Crowns open for good, and at 55 Whorls (`mem.tier1` to `tier4`, as in older saves). Taking points back closes nothing.
- `graftAuto` is what the switch may place: every open root, without the Ember root while the lit tree waits for the codes (`fireRests`).
- The switch (`shareRoots`) gives each new point to the root with the lowest level (`graftNext`). When one lies more than a level above the lowest, because a section brought a new root or the player placed them so, it shares all points out again. 
- **Like last life** (0.21.0, owner's pick "Same order as last life"): `S.follow` chooses it, `S.plan` is the order of the life before, kept at every return (`doReturn`), also while sharing evenly. `planNext` gives the first point of the plan this life does not have yet and skips full roots and the Ember root on the lit tree. Points the plan has no place for wait for the player (0.29.3, owner), and what the player places is in the next plan. A shorter life leaves a shorter plan, but while returns come by themselves the order never shrinks (`keepPlan`; 0.30.0, owner's pick B; extra points still wait). A life that ends without roots leaves the plan as it was. Choosing it (`followRoots`) lays the roots out anew (`layRoots`); switching Roots on while they follow does too, but keeps what was placed by hand past the plan. `planDone` spares asking the plan at every pulse while points wait; when the tree is lit in the middle of a life, `freeCoal` frees the Ember root's points and leaves the others. The choice shows after the first return.

## Returns (the Grafts page)
- `retOpen`: `RET_AT` = 10 tended K-7s. Only the Eddy closes it again. `needRings` is `needAt(S.rise)`: 60, then +1, +1, +2, +2, +3, +3 ... (0.26.0). `S.rise` counts returns since the Eddy last touched her. `echoGain` counts `ECHO_K7` (2) for each tended K-7, waiting ones included.
- `added(S, x)` decides whether an upgrade is there: `sec` is the section that brings it, `ret:true` means returns do. Every list uses it. An upgrade a player of an older build already has keeps working while it is hidden; points and K-7s sent to a hidden one wait.
- Growths and WARDEN are no longer bought with echoes: those memories have `open` and are never for sale.
- Games from before 0.8.0 keep growths, memory, echoes and their Grafts page, where echoes can still be spent. Returns wait for ten K-7s, and the story tells of it again.

**The pulse:** `pulseMs` is 5 s (`PULSE_MS`) divided by `pulseSpeed`, never under 0.1 s (`PULSE_MIN`). `milestones` multiplies the `quick` of every open section and every growth opened by Roots; Quicker heartwood, the Heartbeat root, Taut sinews (`bark.sinew`) and The slow beat (`study.tempo`) come on top. It hangs on progress alone, so the save has no entry for it and time played plays no part (owner, 2026-12-22). `milestones` counts opened growths. Always open it is 0.1 s from the Ember Crown on.

Pulse ring k needs `pulseReq(k)` pulses of its own; `PULSE_SUM` holds the totals. `life.pulses` still counts the whole life, so the save format is unchanged. A life saved before 0.3.1 is lifted to the total of its closed rings on load, and rings already due close then.

## The Canopy Gardens
- The tended seedlings are called K-7s on the pages. `S.sec` 4 opens them, 5 the Ember Crown.
- `pulse` counts `S.tp` up to `tendReq`, then one more seedling lands in `S.free`, and `crewFlow` sends it to `S.post`, or with `S.share` to the post with the fewest (or like the last return; both within `AHEAD`, see Act II). `S.crew` holds how many work at each of `POSTS`; no return takes one away.
- **Move all** (0.28.0, owner's pick "Any time, echoes wait"): `moveCrew` lays every K-7 out anew by the choice that stands (`crewPlan`: post, evenly or like the last return, within `AHEAD`), as often as the player likes. Whoever is new at the listening roots after a move is counted in `S.late` and brings no echoes until a return has set it to 0 (`crewHeard`); without that, moving everyone there and back around each return reached the kindling in 8.86 h in place of 9.28. With it, that gains nothing. Scripts: the shared folder, `k7-redistribute/`.
- A second tap on the chosen post makes new ones wait. `post` and `share` exclude each other. `postOpen` keeps the listening roots out of sight until returns open. A K-7 takes 4,000 pulses at first (1,500 in 0.7.0), and the Cradle root, Cradle beams and Seedling care shorten it (`tendSpeed`). Bots share out (`{post:'hush'}` sends all to one place).

## The kindling (0.22.0)
Ends Act I; how WARDEN's codes and the steps after them work: `measured.md`.

## Act II (0.23.0)
- Owner's pick "A: five sections with wintering" (2026-12-23); what is still to come is in `roadmap.md`. Tessaly has no upgrade of its own. Sections 6 to 10 in `SECTIONS` (`act:2`), found by sap in one life and never before the kindling. Each brings one upgrade (`sec` on it): Draught root 6, Ash glaze 7, Steady burning 8, every K-7 9 (`k7All`, `TWICE`; no post on purpose); Fire-keeping has `kin`, from the kindling on. **All five strengthen everything** (`allV`, 0.29.0, owner's pick "Each up to x3"): `esc` makes each level add more than the last. Everything is sap, growths made by growths, echoes, deadwood, study points, K-7 speed and the fire.
- `S.early`: a game kindled in 0.22.0 had all five at once and keeps them open. Such a save opens on loading every section its best life has earned; its first entry in 0.23.0 is told by the missing `early`.
- Hours, always open, through the Eddy whenever the hint shows: kindling 9.16, orbit 9.1 h later, 3 times through, Tessaly at 16.8, longest wait 30 min. Looks of 10 and of 3 minutes: 23.0 and 26.6 h, three times through (averages of 7 start times).
- **The K-7 limit** (`AHEAD` 5): a chosen post takes new K-7s until it is 5 ahead of the emptiest open one, then they go where the fewest are.  A save further ahead keeps it.
- **Like last return** (`S.asLast`, with `S.share` on): `doReturn` keeps the posts in `S.crewWas`, except while they already follow one: shares taken anew at each return would drift. `crewNext` gives a new K-7 to the post furthest behind its share of then, within the limit. Because of the limit any split ends near even.

## The Eddy (0.27.0; with points since 0.29.0)
- Owner's pick "A. Each upgrade up to x3" (2026-12-23): a return with points of its own. **Every word a player sees says Eddy and core memories; the code and the save keep `winter` and `buds`.** Its page is open from the Long Dark (`WINTER` 7) and once she has been thrown back; `winterOpen` is from the Long Dark on, `crossed` is being at Tessaly (`TESSALY` 10) now, `hasCrossed` having reached it once (`coreSec` keeps that).
- `doWinter` makes a new game and puts back only `SHIELDED`: the log, the counts, stored time, the switches and choices, the core. Everything else starts over. The desk is cleared when its study is hours away.
- **Points:** `winterGain` is b(b+1)/2 for b kindled steps (`S.blaze`), into `S.pts`. `CORE` has eleven places in `S.core`: one for each section up to the Contested Boughs, one for everything. `corePlace` costs one more each level, `coreShare` spreads them. A place opens with its section (`S.coreSec`, the furthest ever) and stays. They can be placed at any time, never taken back. `S.buds` is now the highest step taken, for older builds only.
- **Open after Tessaly** (0.34.0, owner's pick "Open, paid for new steps"): `winterCan` says whether she can go, `winterGain` what it sets, and after Tessaly that can be 0: ask `winterCan` for the way. Once `hasCrossed`, only steps past `S.buds` pay; in full, sap reached 1e300 in 5 minutes of short trips. The arrival stays by the log (`told.orbit`), the husk switch by `SHIELDED`, and Tessaly no longer waits for three times. The hint waits for orbit. Scripts: `eddy-open/`.
- Known and left: who goes back from Tessaly before orbit gets no waking in the log, so moments first told on that way again stand at year 480. It would need a new entry in the save.
- **Open, options later:** the same short trips before Tessaly (82 of them, at every ninth step) still take sap to 1e300.
- Gifts by `S.winters`: `KEEP_CODES` 1, `KEEP_HULL` 2, `KEEP_GROWTHS` 3, `KEEP_LAST` 4 (Whorls).
- **Whorls** (`eddy:true` in `GROWTHS`, `tier4`, 55 points in Roots) only once `S.winters` > 0.
- **Sap goals** from Turnover on rose with it (`was` holds the old ones, for saves from 0.22.0), or skipping the Eddy would be the fastest way. The story's reason: Selene grows with each core memory placed and drinks more.
- The hint (`winterDue`) shows from `winterFrom`: 9 steps, then 3 past `S.buds` (owner, 0.29.1; scripts: `eddy-hint/`). The question before it always shows.
- **Tessaly waits for three times through** (0.29.2, owner's pick), or short visits were carried past the Eddy while away, after one time: `TIMES`, asked in `pulse`. `heldBack` is sap enough in a life since the last time through and too few times; then the hint shows at any step and the top bar counts the times. A held life can make more than `ORBIT`, so `arrived` asks for Tessaly too. The page and the help say "three" in words. Variants measured: `eddy-short/`.
- Automation stays open once `S.winters` > 0 (`autoOpen` and the others), husks only with Tessaly.
- **The Ship log:** `S.high` is the most year steps ever, the limit for `logYears`. Moments with `back:true` set the year to 240, and later ones go on from there; a moment without `at` takes the year of the entry before. The hull counts for the year only from the Bark on.
- **Saves from before 0.29.0** (no `core`): `oldCore` turns core memories and the four husk upgrades for Selene into places worth at least the same. Those husk ids stay in the save as `OLD_HUSKS`. Before 0.27.0 (no `high`): winters don't count towards the gifts, their log entries go.
- `sapMult` stops at 1e300 (of its unit, see the larger unit below), what a number holds.
- `allV`, `milestones` and `crewAll` run many times a pulse: a loop there slows long absences.
- **Her growing** (`grownV`, full at `GROWN` 110 placed): `ship-mesh.js` holds a second, closed form (`bend` in `tools/art/ship.py`), and `ship.js` moves between the two and makes her 8% larger. `eddy` in her state: 1 from the Long Dark or a first touch on, 0.4 after Tessaly; it draws the neon Eddy behind her, tints the bubble and banks her flight.
- Look: `css/art.css`; pictures from `tools/art/eddy/`.
- Nine tabs: 43 px each at 390, 40 at 360, 36 at 320 (`nav.nine`).
- Bots: `play(style, {winter:true})` follows the hint and shares out evenly; `core` places by a function. Scripts: `eddy-points/`.
- **The boarders (owner)** live in the Eddy; Act III: `roadmap.md`.

## Challenges: stray turnings (0.38.0, 0.39.0)
- Owner's picks (2026-12-24): "A. The whole ladder", steps 1 and 2, and "Replace them now" for the five goals of 0.35.0. Plan: `roadmap.md`; scripts: `fresh-challenges/`, `harder-rounds/` in the shared folder. Tests: the end of the three test files, `turning` in `browser.js`.
- **`S` is the game that is open.** `S.trial` names its challenge (`''` at home), `S.beside` holds the other game, laid away as in a save (`plain`). `takeUp` swaps them inside the same object. `mainOf(S)` is the normal game. Stored time stays with its game; time still to play goes along.
- `TRIALS`: `page`, `round` (1 to 3), `share` (.5, .25, then 0, or .1 for WARDEN and Grafts). `roundOpen`: a round opens once the one before it on its page is won. A last level can be 0: divide by it only through `part1` in `app.js`. Ask `shareOf`, `topLv`, `rootMay`, `crewWork` for what a game may use; under limited Roots `growthsOpen` counts rings. `advance` ends a challenge at orbit (`trialDone`), and the rest of the time runs at home.
- **Rewards count in thirds:** `thirds(S, page)` is 0 to 3, the rounds won; a goal of 0.35.0 (`S.lone`) counts as 3. `S.tries[id]`: `n`, `set` (most core memories), `ms` (best), `eddy`, `pay`, `last`, `news` (orbit reached, not told yet).
- Saves: version 4 only with a challenge begun or done, 5 only with a later round (`laterRound`); others as before. A challenge without its normal game is no save, so a copy takes over. **New ids in `TRIALS` need a higher `VERSION`,** or older builds take such a save for damaged.
- **The five goals of 0.35.0** end with the time through that was under way. Their rules: `measured.md`. Every way to spend asks `S.lock`; last levels come from `topLv`.

## The larger unit for sap (0.37.0)
- Owner's pick "1. Your rule, three rounds, room first" (2026-12-24), its first push. Tests: the end of `rules.test.js` and `saves.test.js`, `leaving` in `browser.js`. Script that compares two builds: `bigger-sap/` in the shared folder.
- **`S.big`:** from orbit on, for good, `life.sap`, `life.made`, `best`, `sapAll`, `hist[].sap`, `trip.best` and `trips[].s.best` count in units of `SAP_BIG` (2^665, about 1.53e200). `bigSap` turns them over once, at the end of the pulse in which `arrived` is true. The ceiling is 1.53e500. A power of two never rounds, so play stays the same to the last digit.
- **Every price or goal in sap is divided by `sapU(S)`, and sap is shown by `fmtSap(S, x)`, never `fmt`.** Bars use `logSap`. A new entry that holds sap goes into `bigSap`, and one kept across the change (as in `catchUp`) needs its unit beside it.
- Saves: version 3 with `big` for those games only; all others are still written as version 2. Builds up to 0.36.0 call a version 3 save newer and leave it alone.

## The watch (0.25.0)
- Owner's pick "A. Whole fight and arrival" (2026-12-23). From the Contested Boughs on (`WATCH` 9, `watchOpen`), Thorns fight the boarders by themselves, on the Watch page. `S.fight`: `g` ground, `st` fight on it (0 to 19), `k` boarders beaten in it, `hp` and `eh` health of both, `rest` seconds left lying, `husk`, `all` husks ever, `xp`, `lv`, `falls`, `kills`, `up` levels, `s` the second counted up to. A return leaves it alone; the Eddy starts it over.
- Six `GROUNDS` of `WAVES` 20 fights with `PACK` 10 boarders; the last is `STRONG` x3. Three are aboard Selene, three in the hive ship (`hive:true`, from `HIVE` on). When she is clear the hive ship opens, when the hive's nerve is cut (`hiveLoose`) the fight is over.
- `watchTick` plays one second, `watch` as many as have passed at a pulse, so time away gives the same. A fallen Thorn rests `REST` 30 s, and the ground starts over. Strength, strikes and husks per fight are in `FOES`, the Thorn in `THORN`.
- `HUSKS`: hooks, plates and salve, for the Thorns alone since 0.29.0 (x1.12 a level, 10 g and x1.2 each). The Contested Boughs in the core (`nerve`) also give the Thorns x1.25 a level and one more count for each pulse.
- `autoHusk` comes with Tessaly (`autoHuskOpen`) and stays through the Eddy, cheapest first (`huskNext`). Off at the start like every switch.
- Once the hive is loose husks buy nothing more (`huskOpen`).
- **Arrival:** `ORBIT` 1e205 sap in one life (1e173 before 0.29.0, 1e160 before 0.26.0; an older save that had made that keeps it) with the hive cut loose (`arrived`); it stays made in the Eddy, and the story ends Act II there. The game runs on.
- A save from before is told of Tessaly again, because its last paragraph is new; `fight` missing is how it is known.
- Always open, Selene is clear 0.6 h after the Boughs open and the hive loose after 1.6 h. After a throwback `fight.s` is -1 (not begun), or the Thorns would fight all the time before for free.
- Bots: `{orbit:true}`. Scripts: `act2-sections/`.

## Automation (older rules: `measured.md`)
- Growths: the dearest affordable first, again after each (`autoGrow`), among those that buy themselves (`growsSelf`): before the Galleries every growth with a later one bought this life, from the Galleries on all that are open. There is no switch (owner). `S.auto` is read by nothing; it stays in the save for older builds.
- Each section opens the automation of the one before it (owner, 2026-12-22): the Galleries let growths buy themselves (`autoOpen`), then switches come with the Bark for Roots (`autoGraftOpen`), the Heartwood for deadwood (`autoBarkOpen`), the Ember Crown for grafted memory (`autoMemOpen`). WARDEN's move-on switch comes with WARDEN, as before.
- `autoSpend` runs at a return (before the new life, so Pod reserve counts), when a wound pays and when a section opens.
- All switches start off, and each game keeps its own (owner, 2026-12-22). A first life from 0.3.0 or 0.3.1, whose player never saw the Roots switch, loads with it off.
- The dot on the Growths tab shows only for a growth that doesn't buy itself yet.
- Taking root points back switches automatic Roots off, or they would be placed again on the next pulse.
- **Returns by themselves** (0.30.0, owner's pick): `S.autoRet`, from the Long Current on (`autoRetOpen`). `advance` returns after the first pulse with enough rings, never while `hold`. The Eddy is always the player's. Kindling to orbit 7.4 h always open, 12.1 and 15.0 h with looks of 10 and 3 minutes. Bots: `{ret:true}`. Scripts: `automation/`.
- **Spend echoes** (`spendEchoes`) on the Grafts page: rounds of one level of each affordable memory, dearest first by the prices at the round's start, until nothing is affordable (0.29.3, owner's pick; the switch does the same). Equal prices go in list order.
