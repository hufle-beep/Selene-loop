# Handover

**Now:** build 0.27.0. Act I and Act II are complete: five sections, the Eddy, the watch against the boarders and the arrival in orbit. Next steps: `roadmap.md`, each with its own options. **Texts and art go to the owner for a first look before they go in** (`CLAUDE.md`). The project safety rules are in force (`CLAUDE.md`). GitHub Pages is on (https://hufle-beep.github.io/Selene-loop/) and the history protection is active, both checked on 2026-12-22.

**Direction (owner, 2026-12-22):** the game unfolds towards full automation, as in CIFI. The aim is that nothing rewards playing by hand; only returns, and choosing what to study and where seedlings work, still need it.

**Standing rules for the design (owner, 2026-12-22):** each new section adds one upgrade to every menu before it, so every step brings more than the last (1, 2, 3, 4, 5). Returns are the last part of Act I's core, after WARDEN and the crew.

## Where things are
| Path | What |
|---|---|
| `index.html` | the page itself, no build step |
| `js/rules.js` | rules and balance tables, saves; no screen access, no randomness |
| `js/story.js` | the story moments |
| `js/ship.js`, `js/ship-mesh.js` | the turning ship and the drifting rooms (WebGL); her shape |
| `js/app.js` | screen, input, saving, the app's update check |
| `css/`, `icons/` | look, fonts (with their licences), pictures (`css/art/`), icon |
| `css/art.css`, `css/art/`, `tools/art/` | the painted look, its pictures, how to remake them |
| `sw.js`, `manifest.webmanifest` | offline play and installing from the browser |
| `android/` | the app: a WebView around the same files |
| `.github/workflows/` | builds the app, tags restore points |
| `tools/`, `tests/` | bots, the full check, the single-file copy; every test (`tests/README.md`) |
| `project/` | this file, roadmap, changelog, restore points, options; `measured.md`: why x2.5 for New bark, study prices, stored time, Roots that follow |

## How it works
- The scripts are plain ones, loaded in order: rules, story, ship-mesh, ship, app.
- Everything happens on a pulse, in whole milliseconds, so time away gives exactly what time played gives. `S.at` is the moment played up to.
- Saves: `seleneloop.slot.1` to `.3`, a backup `seleneloop.bak.N` from the last good load, damaged ones kept in `seleneloop.damaged.N`. Options: `seleneloop.set`. `fromSave` cleans everything it reads.
- The web address shares its origin with the owner's other games on hufle-beep.github.io, so every key and cache name starts with `seleneloop` or `selene-loop`.

## The texts (0.14.0)
- The owner approved a full rewrite (2026-12-23); the texts are no longer placeholders. The read-through copy is the Claude Doc "Selene Loop 0.14.0: new texts to read".
- **Voice:** the seedling is "you", present tense. WARDEN is "it". "She" is Selene alone, also never the Hearth Tree. Before the gardens one seedling does the work; the tended ones are K-7s, and WARDEN enters each as K-7.
- **The Bark:** "Mending wound N of 80" until `hullOk`, then "Pruning old bark, cut N" (`vBark`, the away report, the help). `S.wounds` counts both; nothing in the rules knows the difference.
- The texts of Act II (0.23.0) and the end of the kindling's were written by the model Fable, as the owner asked (2026-12-23). Let Fable write new story texts.
- WARDEN's log is an entry of year 120, the shower. The present year: next section.
- Button words: Grow (growths), Place (Roots), Make (Bark), Graft (memory). `rules.test.js` holds the wording checks.

## The voyage's year (0.15.0)
- `year(S)` = 240 + 5 x `yearSteps(S)`, never past `VOYAGE` (480). Steps: `S.sec`, the hull (`hullOk`, from the Bark on), returns (`retOpen`), `S.fire`, the kindling. Act I has 18, so the lit tree is year 325 and the kindling 330. It hangs on progress alone, like the pulse: nothing reads it (owner's picks, 2026-12-23).
- **A new section must add its steps.** Act II's five sections add `LEG` = 6 steps each, so they stand at 360, 390, 420, 450 and Tessaly at 480: the voyage's years are used up. If steps are added before the lit tree, earlier years shift for everyone; say so in the options.
- `logYears(S)`: the year beside each Ship log entry. `at` on a story moment is the number of steps it is told at. A moment told later, or before its step, takes the year of the entry before it, so no shown year moves afterwards. After the Eddy: see there. The moments of returns carry no `at`: games from before 0.8.0 were told them early. A new story moment needs its `at`; `rules.test.js` plays a game and compares every entry with the year it was told in. The fire's moments count returns as open: a game that reaches the Crown with fewer than ten K-7s (no bot does) shows them 5 years early until then.
- Shown on the Log page only (`#yr`, and `small` in each entry's heading).

## Clean final numbers (0.17.0)
- **Standing rule (owner, 2026-12-23):** a full upgrade gives a clean number, at least before later sections add to it. A new upgrade with a last level gets an `end`; `rules.test.js` (`ENDS`) lists them all and checks the rule, the text and the effect.
- `lvl(id, l)` gives what level l is worth, for every upgrade, kept once worked out. `end` is the last level, `from` the start (1 unless named), equal ratios between them, equal steps with `add` (Heartbeat, Echo). `per` is for those without a last level to show (New bark x2, Nurse logs x1.1) and for Sap flow (x10 a level, clean by itself). Ids must be unique across all four lists.
- K-7 posts, Nurse logs and the K-7s' warmth have no final state and stay as they were.
- Nearly all of the extra speed came from the four pulse upgrades, so `quick` of sections and growths went down and `FIRE_P` up. Measured with every end clean and nothing held back: the Crown 4.29 h, the lit tree 5.98 h, always open. Higher sap doors in place of that made waits of 3 h and more.
- With all sections, growths and pulse upgrades full, a pulse takes 0.1 s only with all four pulse upgrades; without any one of them it takes 0.12 s.
- `fx` shows what upgrades give, without empty decimals; `fmt` shows everything else.
- Scripts: the project's shared folder, `clean-numbers/`.

## The pages
- Bottom bar: Growths, Roots, Bark, WARDEN, Gardens, Grafts, Ember, Watch (`nav.many` from eight tabs on: 49 px each at 390, 45 at 360). Log and More are icons at the top. The code names are `grow`, `roots`, `bark`, `mind`, `gardens`, `grafts`, `ember`, `log`, `more`; each has a `v...` function and a `v-...` section.
- **Names since 0.8.0:** Roots are the points for rings, Grafts the returns with echoes and grafted memory. In the rules and in saves the points still carry their old name (`GRAFTS`, `life.graft`, `graft`, `graftPts`, `autoGraft`), because ids never change; the memory is `MEMORY` and `S.mem`.
- `tabOpen` says when a page is there: Roots with the Galleries, Bark with the Shattered Bark, WARDEN with the Heartwood, Gardens with their section, Grafts with the tenth K-7 (or at once in a game that has returned before 0.8.0), Ember with the Ember Crown. A page that is not open can't be reached (`go`).
- Everything still closed stays out of sight (owner, 2026-12-22): memories whose need is not met, roots, bark upgrades, studies and posts of later sections, later sections (the Log lists the open ones), help about closed things. Only the bar at the top names what comes next (`goal`): the Galleries, the Bark, the Heartwood, the gardens, ten K-7s, the Ember Crown, then each step of its fire. The Roots page says how many points the next growth needs, without naming it.
- A growth is one whole-card button; a line below says when it grows by itself. Its description is in the help.
- At 360 px five tabs are 72 px wide each, six with the gardens 60 px, seven with the Ember Crown 51 px. Tab names shrink a little there with large text (`4.2vw`). From 900 px on, the growths stay on the left and have no tab; before Roots are open the Log fills the right side.

## Stored time (0.20.0)
- **Rules:** `S.bank` (ms, at most `BANK_MAX` 72 h), `S.pace` (one of `PACES`), `S.buy` (the buying switch). `flow` plays the open game: `ms` at 1× plus `ms * (pace - 1)` from the store, and sets the speed to 1 when the store is empty. `storeTime` puts time in and returns what did not fit. `S.due` is time away the open question is about, `S.run` what is still to be played at once; both are in the save and shrink as they are used, so closing the game at any moment loses nothing and gives nothing twice. `advance(S, ms, hold)` and `pulse(S, hold)`: with `hold` nothing buys itself. `resting`: the switch is off and a speed above 1× is chosen; then it holds for the whole game, the played part, returns and pop-ups too, or what was saved up would be spent.
- **Screen:** `gone(ms)` decides what becomes of time away by `SET.gone` (`ask`, `keep`, `now`; this device, all slots). A further absence joins an open question. "Keep it stored" also goes back to 1×. Escape does nothing while some of the time would be lost. Behind any pop-up the game runs at 1× and the store rests. `catchUp` plays `S.run` in slices; what passes meanwhile counts as time away afterwards. Under `ASK_MIN` (5 min) an absence counts as playing, with normal buying.
- `drawAw` shows the speeds (`#aw`) over the ship; `.small` is the one button, used once the page has scrolled 40 px and where she sits beside the numbers. Without WebGL they are a row of their own. They are there only while time is stored.
- A hidden page does not tick; it catches up when it shows again.
- 10× takes about 0.3 ms of every 100 ms, and 72 h at once about 40 s, on a processor slowed 4 to 6 times. **Not measured on a phone.** Scripts: the project's shared folder, `away-time/`.

## The painted menus and the light (0.19.0)
- Roots, WARDEN, Gardens and Grafts each have a picture (`.stage`) with their choices in it, as the Bark has (owner). `SPOT` in `app.js` holds the places: centres and half sizes in units of a 390-wide picture. A new picture keeps them; `tests/browser.js` checks that every bowl is dark and its rim lighter. **All places are taken again since 0.22.0 (9 roots, 8 studies, 8 memories): the next section's upgrade needs new pictures** (`tools/art/menus.py`, `guide-*.webp`).
- Tap chooses (`comb`, `lens`, `pod`, `node`; `selG`, `selW`, `selP`, `selM`), the panel below acts. `desk` and `post` are the panels' buttons in WARDEN and the Gardens.
- **`glow(f)` is the light for a share of the last level:** 0 at 0, 1 when full; `setG` puts it on a button as `--g`, its root or twig (`VEIN`) takes it too. Every new upgrade needs it. No last level: full at `GLOW_GROW` 100 bought this life, `GLOW_POST` 20 K-7s, `GLOW_LAST` 20 levels of New bark and Nurse logs. Only a full one breathes, and not with "Moving trunk" off.
- `.can` is the amber drop: affordable, or in WARDEN and the Gardens where points and new K-7s go.
- Ember's coals (`feeds`, `visit`) open the page and choose the upgrade that feeds the fire.
- Text on the light has a contrast of at least 4.5 at 320, 360 (large) and 390 px, empty and full; brightness inside a button, full against empty: Roots 5.1, WARDEN 4.0, Bark 3.1, Gardens 1.7, Grafts 5.4, Ember 3.6 times. Scripts and originals: the project's shared folder, `menu-choices/`.

## The painted look (0.13.0)
- `css/art.css` lies over `style.css`; without it the game shows its plain look. Pictures: `css/art/`, recipes and rules learnt: `tools/art/README.md`.
- `.pic` on a page's head puts the picture behind it (`p-roots` and so on; `--p` picture, `--g` place of the glow). `.buy` and `.btn` get their frame from `::before`, so the button's size stays its own; `.ok` lights it.
- The Hearth Tree is the picture `ember.webp` with a flame per step at `TIPS` (percent of the picture). A new tree picture needs new `TIPS`.
- Movement runs only with `data-motion=on` on the page, set from the "Moving trunk" option.

## The moving pictures (0.16.0)
- **The ship is in the header, below the numbers, on every page** (owner, 0.18.0: "I want to see her visual state constantly"): `#ship` in `index.html`, 215 px high at the top of a page and 104 px once it has scrolled 111 px (`--up` in `style.css`). The header itself slides up behind its own numbers, which stick, so its place in the page never changes and nothing can jump. `pictures` makes her canvas as high as what is left. From 900 px on, and on a phone held sideways, she sits beside the numbers and takes no height. Room for the page at 390 x 866: 429 px large, 540 small (644 before); at 360 x 700 with large text 220 and 331.
- `scroll-padding-top` holds the small header's height, for panels that scroll into view. Up to 360 px wide a panel (`.pick`) puts its text below its name and button; otherwise the longest one (406 px) no longer fits between the bars.
- `js/ship.js` draws on one hidden WebGL canvas and copies to the page: `SHIP.ship(canvas, state, seconds)` and `SHIP.room(canvas, name, part, seconds)`. `pictures` in `app.js` calls them for what is in sight, the ship up to 30 and the rooms up to 20 times a second. With "Moving trunk" off the rooms are the still pictures and the ship is one still picture, drawn again when her state or her height changes. Behind a pop-up she stands still too.
- **Her state is read from the game, never saved** (`shipState`): wounds closed (in thirds for the one being mended), sap from the Galleries on, WARDEN's lights with the Heartwood, green with the gardens and their K-7s, a flame for each step of the fire, better wood with the hull, the Heartwood and New bark. **A new section or act can add its own look there.**
- The skin (painting, wounds, scars, moss) is kept as a picture of its own. A closed wound redraws only its patch; anything larger redraws one of three sides a frame.
- The amber bubble is the owner's wish: the Hearth Tree can't burn in open space, so the ship carries her air. It must enclose fins and flames (`S` in `ship`). The zoom (1.85) and the shift in `ship` keep it whole at every turn and height; both were worked out from its size, so a larger bubble needs them anew.
- Rooms: in the Log behind their sections (`SEC_ROOM`, owner, 0.19.0) and in the story (`ROOM_OF`): the Seedling Vaults, Roots, WARDEN, the gardens, the Grafts, and the stasis groves with "The sleepers" only there. The menus, the Bark and Ember stay still, because their buttons and flames sit on fixed places.
- Without WebGL the still pictures stay and the header is as low as its numbers (`flat`). When the phone takes the graphics away, everything is set up again, up to three times.
- Measured without a graphics chip at 390 px: a room 2 ms; the ship 35 to 40 ms a picture at 215 px, 27 ms at 150 and 19 ms at 104. She is now drawn all the time the game is open. When one picture takes over 11 ms she rests three times as long before the next (`shipNext`), so about 12 a second without a graphics chip. The browser checks keep her still unless they are about motion. **Not measured: speed and battery on a phone.**

## Every push that changes the game
1. Raise `BUILD` in `js/rules.js` and `VERSION` in `sw.js` together.
2. `bash tools/check.sh` (a minute to five, by machine; `quick` leaves out the browser and is only for use while building). The speed test "a week away" allows 20 s and sits near it on a slow cloud machine (14 to 22 s since 0.22.0). Compare with the build before when it fails.
3. Update this file, `roadmap.md`, `changelog.md` and `restore-points.md` in the same commit. New ids go into `tests/fixtures/ids.txt`.
4. If `js/rules.js` changed: `node tools/mutate.js --changed <last push>`. If rules, balance or saves changed: a cold review from `review-checklist.md`.
5. Push the branch, open a pull request and merge it with a merge commit; Claude merges a picked push itself. GitHub then builds the app in a few minutes and moves the fixed download link to it.

## The app
- Id `io.github.hufle.seleneloop`; neither the id nor the key may change once it is installed anywhere.
- The key `android/seleneloop.keystore` is in this public repository, as in Bone and Ash. The secrets `SL_KEYSTORE_B64`, `SL_STORE_PASS`, `SL_KEY_ALIAS` and `SL_KEY_PASS` replace it if they are set.
- The web address comes from GitHub Pages: `main`, `/ (root)`.

## Bot numbers up to the kindling (Act II: its own section)
Every switch on as soon as it appears, the Spend echoes button in between (`play(style, {button:true})`); buying memory by hand, cheapest first, always open takes 7.21 h instead of 7.20. Looks are averages of 7 start times (8, 10, 12, 14, 16, 19 and 22:00; looks every 3 h between 8:00 and 23:00).

| | Always open | 10-minute looks | 3-minute looks |
|---|---|---|---|
| The Taproot Galleries (5,000 sap) | 0.15 h | 0.15 h | 0.17 h |
| The Shattered Bark (1e13) | 1.00 h | 3.0 h | 3.3 h |
| The Heartwood (1e28 and the hull) | 2.20 h | 5.7 h | 7.5 h |
| The Canopy Gardens (1e45) | 4.49 h | 9.8 h | 14.0 h |
| Returns (ten K-7s) | 5.75 h | 11.1 h | 15.2 h |
| The Ember Crown's door (1e75) | 7.20 h | 16.8 h | 19.9 h |
| The fire's first step | 7.76 h | 17.4 h | 20.7 h |
| The tenth step, the tree is lit | 10.16 h | 20.3 h | 23.9 h |
| The kindling | 10.27 h | 21.5 h | 25.9 h |

- Boughs, Burls and Crowns open after 0.2, 0.9 and 1.7 h. The longest wait for something new is 39 min, before the Bark (9 min in 0.7.0); root points come every few minutes there.
- Pinned in `pacing.test.js`: single runs that start at 8:00.
- `play(style, {hint:true})`, which returns only when the slow-ring hint shows, needs 3 returns and 7.66 h.
- **The bonuses fill over hours** (0.26.0, owner's pick): `mid` on an upgrade is its old last level and what that gives; the levels after it climb on to `end`, so nothing bought lost worth. Measure a new price with a player who returns whenever the button lights, too. Scripts and rejected variants: the shared folder, `return-pacing/options-2.md`.
- Scripts: the project's shared folder, `returns-last/`; the measurements behind older builds are in `changelog.md` and git history.

**The slow-ring hint** (`slowRings`): a return is open and the pulse ring now filling takes over 10 minutes (`SLOW_MS`). It changes no rule.

## The Bark
- **The page is a living trunk** (owner's picks, 2026-12-23): `css/art/trunk.webp`, 936 x 1200, painted on the owner's computer, with eleven dark bowls round a wound (new in 0.22.0). The buttons lie on the bowls by `KNOT` in `app.js` (centres in 390 x 500 units), so a new picture keeps those places and keeps the bowls dark; the browser test measures it. A bowl whose upgrade is not there yet stays empty. Every bowl is taken now: the next section's upgrade needs a picture with one more.
- Tap a knot, then Make in the panel, as with Roots. The ring shows the level against its limit.
- **New bark** (all sap x2) and **Nurse logs** (K-7s grow x1.1 as fast) have `last:true`: they come once `barkFull`, from 2e13 deadwood, x2.5 a level, without a limit to show (300 keeps numbers finite). Their ring fills towards the next level.
- `barkDone` is what takes no more deadwood: a full level, the Kiln on the lit tree, Nurse logs after the 99th K-7. Until the woken Kiln and Ash glaze are full, New bark and Nurse logs show only if one was made before.
- Prices are worked out once (`cost`), because spending by itself asks at every wound. `lvl` keeps what each level gives and `powers` the growths' prices in the same way.

## Roots
- One point for each ring this life (`graftPts`). Most levels multiply, those with `add` (Heartbeat, Echo) add. A return clears them.
- `growthsOpen` (at each placing, and on loading): once 11, 26 or 40 points are placed in one life, Boughs, Burls or Crowns open for good (`mem.tier1` to `tier3`, as in older saves). Taking points back closes nothing.
- `graftAuto` is what the switch may place: every open root, without the Ember root while the lit tree waits for the codes (`fireRests`).
- The switch (`shareRoots`) gives each new point to the root with the lowest level (`graftNext`). When one lies more than a level above the lowest, because a section brought a new root or the player placed them so, it shares all points out again. 
- **Like last life** (0.21.0, owner's pick "Same order as last life"): `S.follow` chooses it, `S.plan` is the order of the life before, kept at every return (`doReturn`), also while sharing evenly. `planNext` gives the first point of the plan this life does not have yet and skips full roots and the Ember root on the lit tree; without one, `graftNext` shares evenly. A life that ends without roots leaves the plan as it was. Choosing it (`followRoots`), or switching Roots on while they follow, lays the roots out anew (`layRoots`); when the tree is lit in the middle of a life, `followPlan` does so too, for the Ember root's points. A root new since the last life gets points only once the plan is through. The choice shows after the first return.

## Returns (the Grafts page)
- `retOpen`: `RET_AT` = 10 tended K-7s. Only the Eddy closes it again. `needRings` is `needAt(S.rise)`: 60, then +1, +1, +2, +2, +3, +3 ... (0.26.0). `S.rise` counts returns since the Eddy last touched her. `echoGain` counts `ECHO_K7` (2) for each tended K-7, waiting ones included.
- `added(S, x)` decides whether an upgrade is there: `sec` is the section that brings it, `ret:true` means returns do. Every list uses it. An upgrade a player of an older build already has keeps working while it is hidden; points and K-7s sent to a hidden one wait.
- Growths and WARDEN are no longer bought with echoes: those memories have `open` and are never for sale.
- Games from before 0.8.0 keep growths, memory, echoes and their Grafts page, where echoes can still be spent. Returns wait for ten K-7s, and the story tells of it again.

**The pulse:** `pulseMs` is 5 s (`PULSE_MS`) divided by `pulseSpeed`, never under 0.1 s (`PULSE_MIN`). `milestones` multiplies the `quick` of every open section and every growth opened by Roots; Quicker heartwood, the Heartbeat root, Taut sinews (`bark.sinew`) and The slow beat (`study.tempo`) come on top. It hangs on progress alone, so the save has no entry for it and time played plays no part (owner, 2026-12-22). `milestones` counts opened growths. Always open it is 0.1 s from the Ember Crown on.

Pulse ring k needs `pulseReq(k)` pulses of its own; `PULSE_SUM` holds the totals. `life.pulses` still counts the whole life, so the save format is unchanged. A life saved before 0.3.1 is lifted to the total of its closed rings on load, and rings already due close then.

## The Canopy Gardens
- The tended seedlings are called K-7s on the pages. `S.sec` 4 opens them, 5 the Ember Crown.
- `pulse` counts `S.tp` up to `tendReq`, then one more seedling lands in `S.free`, and `crewFlow` sends it to `S.post`, or with `S.share` to the post with the fewest (or like the last return; both within `AHEAD`, see Act II). `S.crew` holds how many work at each of `POSTS`; nothing takes one away, a return neither.
- A second tap on the chosen post makes new ones wait. `post` and `share` exclude each other. `postOpen` keeps the listening roots out of sight until returns open. A K-7 takes 4,000 pulses at first (1,500 in 0.7.0), and the Cradle root, Cradle beams and Seedling care shorten it (`tendSpeed`). Bots share out (`{post:'hush'}` sends all to one place). To the lit tree sharing is fastest (0.10.0).

## The Ember Crown
- `S.fire` holds the steps (0 to `FIRE_MAX`), `S.burn` the heat towards the next, `fireReq` its price, `fireGain` the heat each time a pulse counts: the product of `coal`, `kiln`, `hearth`, `warm` and `fireK7` (every tended K-7, waiting ones too). A return keeps the fire.
- `pulseN` = 1 + `S.fire` is how many times a pulse counts. `pulse` does it as one step of arithmetic, times K. It does not run K pulses one after another, so by-itself buying still happens once a pulse. Numbers shown "a pulse" carry the K; `makes` alone does not.
- Bars (wounds, K-7s, studies) carry over at most K - 1 (`over`), so with K = 1 they start from 0 exactly as before the Crown. On the lit tree (K = 11) a pulse can finish two cuts, because the shortest takes 10.
- At ten steps `fireLit` holds, `S.burn` stays 0 and the four upgrades say that the fire waits for WARDEN's codes (`fireRests`), until the kindling.
- The gardens' upgrade is no post on purpose: as a sixth post, sending everyone there by hand was much faster than sharing (measured for the options).
- All top-level names of the three scripts share one space with each other; a rules function must not have the name of one inside `app.js` (`beats` did while this was built).

## The kindling (0.22.0)
- Owner's pick "C: B plus five new upgrades". **Act I ends here.** `S.codes` holds the points in WARDEN's kindling codes, up to `CODES_P` (8e10 since 0.26.0; an older save keeps its share). `studyFlow` sends points there once no open study can take any (`codesOpen`), chosen study or none, from the Crown on. `pulse` sets `S.kindled` when the tree is lit and the codes are full; nothing has to be pressed.
- After it `S.fire` stays 10 and `S.blaze` counts the steps: `fireReq` goes on from the ten (x1.8 each), each gives all sap x`BLAZE` (10). `BLAZE_MAX` 200 only keeps numbers finite.
- `keepCoal`: while the lit tree waits, a return keeps the Ember root's places in the last life's plan, or a player who follows it would find the root gone after the kindling.
- A save without `codes` is told of the lit tree again, because that text now explains the codes.
- Scripts and paintings: the project's shared folder, `act1-end/`.

## Act II (0.23.0)
- Owner's pick "A: five sections with wintering" (2026-12-23). Still to come, each with its own options: the star charts and the long brake (Turnover and Tessaly), pictures for Tessaly and the Eddy.
- Sections 6 to 10 in `SECTIONS` (`act:2`), found by sap in one life and never before the kindling. Each brings one upgrade for the fire (`sec` on it): Draught root 6, Ash glaze 7, Steady burning 8, every K-7 twice 9 (`k7Twice`, `TWICE`; no post on purpose), Fire-keeping 10. This takes the place of "one upgrade for every menu" in Act II.
- `S.early`: a game kindled in 0.22.0 had all five at once and keeps them open. Such a save opens on loading every section its best life has earned; its first entry in 0.23.0 is told by the missing `early`.
- Hours in 0.27.0, always open, through the Eddy whenever the hint shows: kindling 10.27, Long Dark 11.0, thrown back at 12.4 / 18.2 / 22.9 / 26.7, Tessaly 30.2, orbit 36.3, which is 26.1 h after the kindling (14.7 h in 0.26.0). The owner asked for 26. Looks of 10 and of 3 minutes: orbit 53.4 / 60.7 (45.5 / 54.6 in 0.26.0), averages of 7 start times. Always open, the Long Current opens with the kindling. The other hours in this section are from 0.24.0.
- **The K-7 limit** (`AHEAD` 5): a chosen post takes new K-7s until it is 5 ahead of the emptiest open one, then they go where the fewest are.  A save further ahead keeps it.
- **Like last return** (`S.asLast`, with `S.share` on): `doReturn` keeps the posts in `S.crewWas`, except while they already follow one: K-7s never leave a post, so shares taken anew at each return would drift. `crewNext` gives a new K-7 to the post furthest behind its share of then, within the limit. Because of the limit any split ends near even.

## The Eddy (0.27.0; wintering until then)
- Owner's pick "1. New bonuses and three gifts" (2026-12-23). **Every word a player sees says Eddy and core memories; the code and the save keep `winter` and `buds`.** Its page is open from the Long Dark (`WINTER` 7) and once she has been thrown back; `winterOpen` is the time it can touch her, `crossed` from Tessaly (`TESSALY` 10) on.
- `doWinter` makes a new game and puts back only `SHIELDED`: the log, the counts, stored time, the switches and choices, the core memories. Everything else starts over: sections, hull, K-7s, returns, echoes, memory, Bark, studies, fire, kindling, the fight. **A new entry in the save is lost there unless it is put into `SHIELDED`.** The desk is cleared when its study is hours away, or points would wait for it.
- `S.buds`: the core memories and the highest `S.blaze` it has begun at; `budGain` is what lies beyond. Each: sap x10, fire x1.5, pulses x1.2, study points x1.4.
- Gifts by `S.winters`: `KEEP_CODES` 1, `KEEP_HULL` 2, `KEEP_GROWTHS` 3 (Boughs, Burls, Crowns).
- Hours to the Long Dark, run by run: 11.0, 4.1, 2.1, 1.5, 0.8. Orbit without ever using the Eddy: 48.3 h, or 38.0 with returns only on the slow-ring hint (`{hint:true}`; with the Eddy 37.2). Going for 3 core memories at a time takes Act II to 39 h, for 2 to 58 h.
- Automation stays open once `S.winters` > 0 (`autoOpen`, `autoGraftOpen`, `autoBarkOpen`, `autoMemOpen`), husks only with Tessaly.
- `winterDue` is only the hint: `BUD_MIN` 4 and `BUD_SHARE` half of those there are. The question before it always shows, also with "Ask before a return" off.
- **The Ship log:** `S.high` is the most year steps ever, the limit for `logYears`. Moments with `back:true` set the year to 240, and later ones go on from there. The hull counts for the year only from the Bark on.
- Saves from before 0.27.0 (no `high`): buds stay as core memories, winters don't count towards the gifts, their log entries go and the Eddy is told of.
- `sapMult` stops at 1e300, what a number holds.
- Nine tabs: 43 px each at 390, 40 at 360, 36 at 320 (`nav.nine`).
- Bots: `play(style, {winter:true})` follows the hint. Scripts and texts: the project's shared folder, `act2-longer/`.
- **The boarders (owner, 2026-12-23):** the Eddy is their home and turns them back too. They are powerful, cannot leave it and know nothing of the wider universe. Should its source be neutralised, or should they learn from Selene to use the resets, they would be a massive threat. Kept for Act III or a later story, undecided; the texts only hint at it.

## The watch (0.25.0)
- Owner's pick "A. Whole fight and arrival" (2026-12-23). From the Contested Boughs on (`WATCH` 9, `watchOpen`), Thorns fight the boarders by themselves, on the Watch page. `S.fight`: `g` ground, `st` fight on it (0 to 19), `k` boarders beaten in it, `hp` and `eh` health of both, `rest` seconds left lying, `husk`, `all` husks ever, `xp`, `lv`, `falls`, `kills`, `up` levels, `s` the second counted up to. A return leaves it alone; the Eddy starts it over.
- Six `GROUNDS` of `WAVES` 20 fights with `PACK` 10 boarders; the last is `STRONG` x3. Three are aboard Selene, three in the hive ship (`hive:true`, from `HIVE` on). When she is clear the hive ship opens, when the hive's nerve is cut (`hiveLoose`) the fight is over.
- `watchTick` plays one second, `watch` as many as have passed at a pulse, so time away gives the same. A fallen Thorn rests `REST` 30 s, and the ground starts over. Strength, strikes and husks per fight are in `FOES`, the Thorn in `THORN`.
- `HUSKS`: hooks, plates and salve for the Thorns (x1.12 a level, 10 g and x1.2 each), and four for Selene: Husk plating (sap), Tinder gland (fire), Cold lantern (WARDEN), Long nerve (each pulse counts more), three of them found in the hive ship.
- `autoHusk` comes with Tessaly (`autoHuskOpen`), cheapest first (`huskNext`). Off at the start like every switch.
- **The last ground pays what is missing:** at `hiveLoose` the husks are lifted to what Selene's own open levels still cost (`huskLeft`). Without it a player who puts all husks into the Thorns runs out for good.
- **Arrival:** `ORBIT` 1e173 sap in one life (1e160 before 0.26.0; an older save that had made that keeps it) with the hive cut loose (`arrived`); the story ends Act II there. The game runs on.
- A save from before is told of Tessaly again, because its last paragraph is new; `fight` missing is how it is known.
- Always open, Selene is clear 2.2 h after the Boughs open and the hive loose after 7.2 h. After a throwback `fight.s` is -1 (not begun), or the Thorns would fight all the time before for free.
- Bots: `{orbit:true}`. Scripts and drawings: the project's shared folder, `act2-sections/`.

## WARDEN's studies
- Open with the Heartwood (`studyOpen`). `pulse` fills `S.sp` to `STUDY_P`, then `life.pts` grows by `studyGain`; `studyFlow` puts the points into `S.desk`. `S.put` holds the points inside unfinished levels and survives a return; `life.pts` does not.
- `S.move` is the move-on switch; it uses `studySort`. Resting a study also switches move-on off.
- `S.done` still means the Heartwood's door. Bots: `play(style, {goal:4})` goes on to the gardens, `{goal:5}` to the Ember Crown, `{fire:10}` to the lit tree, `{fire:11}` to the first step after the kindling, `{desk:'flow'}` keeps every point on one study.
- Save format 2 since 0.4.0: `study`, `put`, `desk`, `move`, `sp`, `life.pts`. An older build calls such a save damaged, keeps it in `seleneloop.damaged.N` and starts a new game in the slot; no button brings it back. See the warning in `restore-points.md`.

## Automation
- Growths: the dearest affordable first, again after each (`autoGrow`), among those that buy themselves (`growsSelf`): before the Galleries every growth with a later one bought this life, from the Galleries on all that are open. There is no switch (owner's pick, 2026-12-22). `S.auto` is read by nothing; it stays in the save, all on, for older builds.
- The first prices (10, 100, 500) and the Galleries' door (5,000 sap or 110 pulses in one life) belong together: with the door before the first Runner the chain would never show. The pulses are for whoever plants little and leaves; `pulses` on a section is that second way.
- Each section opens the automation of the one before it (owner, 2026-12-22): the Galleries let growths buy themselves (`autoOpen`), then switches come with the Bark for Roots (`autoGraftOpen`), the Heartwood for deadwood (`autoBarkOpen`), the Ember Crown for grafted memory (`autoMemOpen`). WARDEN's move-on switch comes with WARDEN, as before.
- `autoSpend` runs at a return (before the new life, so Pod reserve counts), when a wound pays and when a section opens.
- Kept from older builds: a first life whose log has the `auto` moment has all growths buying themselves; Roots or memory that already ran by themselves go on doing so before their section. Once switched off, that switch comes back with its section, and the memory one says so.
- All switches start off, and each game keeps its own (owner, 2026-12-22). A first life from 0.3.0 or 0.3.1, whose player never saw the Roots switch, loads with it off.
- The dot on the Growths tab shows only for a growth that doesn't buy itself yet.
- Taking root points back switches automatic Roots off, or they would be placed again on the next pulse.
- Still by hand: returns. The owner does not want returns automated yet (2026-12-22).
- **Spend echoes** (`spendEchoes`) on the Grafts page: one press buys the dearest affordable memory, looks again, and goes on until nothing is affordable. Equal prices go in list order.
