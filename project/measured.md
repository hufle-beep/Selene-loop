# Measured, and moved here word for word from the handover

Older measurements that explain a number in the rules. Read them before changing that number.

## Stored time
- Measured before the build, average hours to the lit tree, every absence treated alike, visits of 3 / 10 / 30 / 60 min every 3 h: at once 22.8 / 18.5 / 17.3 / 12.8; stored at 10× 86.2 / 28.3 / 13.9 / 13.2; at 5× 172 / 52.4 / 18.6 / 13.8; at 2× 441 / 134 / 42.8 / 24.1. So storing suits long visits, and growing at once short ones.
- Buying off costs much: from the `v2-gardens` fixture, an hour at 10× makes 2.6e114 sap in the life with it on and 8.8e100 with it off, when nothing is bought by hand.

## The Bark
- Measured on 0.12.0, always open / 10-minute / 3-minute looks from 8:00: first level at 10.6 / 14.0 / 18.5 h; after 72 h 10+9 / 10+10 / 10+9 levels, 25 / 6 / 25% of the deadwood unused (was 100%), 78 / 78 / 77 K-7s (was 72 / 72 / 71), 9 h at most between two levels. Nothing before the lit tree changes.
- **Why x2.5** (owner's pick after the cold review): at x1.5, K-7s at the breaches brought deadwood, that bought Nurse logs, and those brought more K-7s. Best life 72 h in, new K-7s sent to one post from the lit tree on, shared / sap lines / breaches: 0.11.0 4e109 / 2e118 / 5e101, at x1.5 2e120 / 8e123 / 2e149, at x2.5 6e113 / 5e121 / 2e122, at x3 3e113 / 2e120 / 5e119 with 39 to 48% unused. Measure each post, never only sharing, when a deadwood upgrade changes. After the lit tree a post chosen by hand beats sharing, as it already did in 0.11.0. Scripts: the project's shared folder, `bark-look/`.

## Roots
- Measured, average hours to the lit tree, first life placed by hand (sap and growths first), afterwards sharing / same order / same proportions: always open 11.31 / 11.81 / 12.49, 10-minute looks 25.97 / 26.62 / 27.75, 3-minute looks 27.03 / 28.10 / 29.23. Sharing evenly from the start: 9.14 / 18.51 / 22.81. Scripts: the project's shared folder, `roots-follow/`.
- **Extra points past the last life's end (0.29.3):** hours with following, first life shared evenly, always open / 10-minute looks, all with echoes spent in rounds. To the lit tree: shared evenly as before 10.0 / 15.3, the order again 10.4 / 17.3, left waiting 11.0 / 18.0, left waiting and placed evenly by hand at each look (as built) 10.0 / 17.9. To orbit: 27.6 / 48.7, 26.4 / 52.1, 35.5 / 57.9 (up to 124 points unused), 24.5 / 49.0. The order again never brought in a root that opened later. Scripts: `roots-and-grafts/`.

## WARDEN's studies
- **Stop after a level (0.105.0, measured on 0.104.0):** visits of ten minutes every 3 h: orbit 13.13 h with and without; one start a visit: 12 levels by hand before, 5 with the stop, 23 when points stay through a return, 27 with the button; the kindling 9.95, 10.24, 10.19 and 9.83 h. From the Heartwood to the automation 1.7 h always open, 5.9 with visits. Scripts: `studies-library/scripts` in the shared folder.
- Prices follow worth, measured before 0.4.0 with four free levels each on the way to 1e45 sap: hours saved always open and with looks were 3.35 / 3.37 for sap, 2.25 / 2.20 growths, 2.38 / 1.33 echoes, 1.16 / 0.29 deadwood. A second way of measuring (levels given the moment the Heartwood opens, always open) gave 3.12, 2.09, 1.99 and 1.79, so deadwood may be somewhat cheap. If a study's effect changes, measure again. Scripts: the project's shared folder, `studies/`.

## The Ember Crown
- Hours to the tenth step without one of the upgrades, against 2.7 (measured on 0.9.0): Ember root 3.6, Kiln 4.4, Hearthfire 7.1, K-7s 7.3, Warm hands 4.6. Scripts: the project's shared folder, `ember-crown/`.

## Act II before 0.29.0
- Hours in 0.27.0, always open, through the Eddy whenever the hint shows: kindling 10.27, Long Dark 11.0, thrown back at 12.4 / 18.2 / 22.9 / 26.7, Tessaly 30.2, orbit 36.3, which is 26.1 h after the kindling (14.7 h in 0.26.0). The owner asked for 26. Looks of 10 and of 3 minutes: orbit 53.4 / 60.7 (45.5 / 54.6 in 0.26.0), averages of 7 start times. Always open, the Long Current opens with the kindling.

**The Eddy as it was in 0.27.0 and 0.28.0:**
- Owner's pick "1. New bonuses and three gifts" (2026-12-23). **Every word a player sees says Eddy and core memories; the code and the save keep `winter` and `buds`.** Its page is open from the Long Dark (`WINTER` 7) and once she has been thrown back; `winterOpen` is the time it can touch her, `crossed` from Tessaly (`TESSALY` 10) on.
- `doWinter` makes a new game and puts back only `SHIELDED`: the log, the counts, stored time, the switches and choices, the core memories. Everything else starts over: sections, hull, K-7s, returns, echoes, memory, Bark, studies, fire, kindling, the fight. **A new entry in the save is lost there unless it is put into `SHIELDED`.** The desk is cleared when its study is hours away, or points would wait for it.
- `S.buds`: the core memories and the highest `S.blaze` it has begun at; `budGain` is what lies beyond. Each: sap x10, fire x1.5, pulses x1.2, study points x1.4.
- Gifts by `S.winters`: `KEEP_CODES` 1, `KEEP_HULL` 2, `KEEP_GROWTHS` 3 (Boughs, Burls, Crowns).
- Hours to the Long Dark, run by run: 11.0, 4.1, 2.1, 1.5, 0.8. Orbit without ever using the Eddy: 48.3 h, or 38.0 with returns only on the slow-ring hint (`{hint:true}`; with the Eddy 37.2). Going for 3 core memories at a time takes Act II to 39 h, for 2 to 58 h.
- Automation stays open once `S.winters` > 0 (`autoOpen`, `autoGraftOpen`, `autoBarkOpen`, `autoMemOpen`), husks only with Tessaly.
- `winterDue` is only the hint: `BUD_MIN` 4 and `BUD_SHARE` half of those there are. The question before it always shows, also with "Ask before a return" off.
- **The Ship log:** `S.high` is the most year steps ever, the limit for `logYears`. Moments with `back:true` set the year to 240, and later ones go on from there. The hull counts for the year only from the Bark on. Since 0.88.0 this is only for entries without a year in `S.years`.
- Saves from before 0.27.0 (no `high`): buds stay as core memories, winters don't count towards the gifts, their log entries go and the Eddy is told of.
- `sapMult` stops at 1e300, what a number holds; from orbit on that is 1e300 of a larger unit (0.37.0).
- Nine tabs: 43 px each at 390, 40 at 360, 36 at 320 (`nav.nine`).
- Bots: `play(style, {winter:true})` follows the hint. Scripts and texts: the project's shared folder, `act2-longer/`.
- **The boarders (owner, 2026-12-23):** the Eddy is their home and turns them back too. They are powerful, cannot leave it and know nothing of the wider universe. Should its source be neutralised, or should they learn from Selene to use the resets, they would be a massive threat. Kept for Act III or a later story, undecided; the texts only hint at it.


## The ship
- Measured without a graphics chip at 390 px: a room 2 ms; the ship 35 to 40 ms a picture at 215 px, 27 ms at 150 and 19 ms at 104. She is now drawn all the time the game is open. When one picture takes over 11 ms she rests three times as long before the next (`shipNext`), so about 12 a second without a graphics chip. The browser checks keep her still unless they are about motion.

## Tabs
- At 360 px five tabs are 72 px wide each, six with the gardens 60 px, seven with the Ember Crown 51 px. Tab names shrink a little there with large text (`4.2vw`). From 900 px on, the growths stay on the left and have no tab; before Roots are open the Log fills the right side.

## Stored time, speed
- 10× takes about 0.3 ms of every 100 ms, and 72 h at once about 40 s, on a processor slowed 4 to 6 times. **Not measured on a phone.** Scripts: the project's shared folder, `away-time/`.

## The light on the menus
- Text on the light has a contrast of at least 4.5 at 320, 360 (large) and 390 px, empty and full; brightness inside a button, full against empty: Roots 5.1, WARDEN 4.0, Bark 3.1, Gardens 1.7, Grafts 5.4, Ember 3.6 times. Scripts and originals: the project's shared folder, `menu-choices/`.

## The shortest pulse
- With all sections, growths and pulse upgrades full, a pulse takes 0.1 s only with all four pulse upgrades; without any one of them it takes 0.12 s.

## The header with the ship
- Room for the page at 390 x 866: 429 px large, 540 small (644 before); at 360 x 700 with large text 220 and 331.

## A player who returns only on the hint (to the Ember Crown)
- `play(style, {hint:true})`, which returns only when the hint shows, needed 3 returns and 6.93 h until 0.64.0; with the advice of 0.65.0 6.33 h.

## The fifth fire upgrade
- The gardens' upgrade is no post on purpose: as a sixth post, sending everyone there by hand was much faster than sharing (measured for the options).

## How fast bonuses fill
- **The bonuses fill over hours** (0.26.0, owner's pick): `mid` on an upgrade is its old last level and what that gives; the levels after it climb on to `end`, so nothing bought lost worth. Measure a new price with a player who returns whenever the button lights, too. Scripts: `return-pacing/options-2.md`.

## The Eddy since 0.29.0
- Hours to the Long Dark, run by run: 9.38, 2.02, 0.30, 0.19 (before 0.33.0: 10.93, 2.10, 0.40, 0.27, 0.09). Never using the Eddy: none within 60 h.

## Automation, moved from the handover (2026-12-24)
- The first prices (10, 100, 500) and the Galleries' door (5,000 sap or 110 pulses in one life) belong together: with the door before the first Runner the chain would never show. The pulses are for whoever plants little and leaves; `pulses` on a section is that second way.
- Kept from older builds: a first life whose log has the `auto` moment has all growths buying themselves; Roots or memory that already ran by themselves go on doing so before their section. Once switched off, that switch comes back with its section, and the memory one says so.

## Bot numbers up to the kindling (Act II: its own section)
Every switch on as soon as it appears, the Spend echoes button in between (`play(style, {button:true})`); buying memory by hand, cheapest first, always open takes 6.61 h to the Crown instead of 6.52. Looks are averages of 7 start times (8, 10, 12, 14, 16, 19 and 22:00; looks every 3 h between 8:00 and 23:00).

| | Always open | 10-minute looks | 3-minute looks |
|---|---|---|---|
| The Taproot Galleries (5,000 sap) | 0.14 h | 0.14 h | 0.15 h |
| The Shattered Bark (1e13) | 0.74 h | 2.4 h | 3.1 h |
| The Heartwood (1e28 and the hull) | 1.80 h | 5.2 h | 5.9 h |
| The Canopy Gardens (1e45) | 3.82 h | 9.4 h | 9.7 h |
| Returns (ten K-7s) | 5.08 h | 10.7 h | 11.1 h |
| The Ember Crown's door (1e75) | 6.52 h | 15.7 h | 16.6 h |
| The fire's first step | 7.03 h | 16.4 h | 17.3 h |
| The tenth step, the tree is lit | 8.73 h | 19.2 h | 20.3 h |
| The kindling | 9.16 h | 20.6 h | 22.7 h |

- As of 0.33.0. Until then the Bark came at 1.00 h and the kindling at 10.23, 20.9 and 25.9 h; `changelog.md` has the reasons.
- Scripts: the shared folder, `returns-last/`; older measurements: `changelog.md`.

## WARDEN's studies
- Open with the Heartwood (`studyOpen`). `pulse` fills `S.sp` to `STUDY_P`, then `life.pts` grows by `studyGain`; `studyFlow` puts the points into `S.desk`. `S.put` holds the points inside unfinished levels and survives a return; `life.pts` does not.
- `S.move` is the move-on switch; it uses `studySort`. Resting a study also switches move-on off.
- `S.done` still means the Heartwood's door. Bots: `play(style, {goal:4})` goes on to the gardens, `{goal:5}` to the Ember Crown, `{fire:10}` to the lit tree, `{fire:11}` to the first step after the kindling, `{desk:'flow'}` keeps every point on one study.
- Save format 2 since 0.4.0: `study`, `put`, `desk`, `move`, `sp`, `life.pts`. Older builds: `restore-points.md`.

## Clean final numbers (0.17.0)
- **Standing rule (owner, 2026-12-23):** a full upgrade gives a clean number, at least before later sections add to it. A new upgrade with a last level gets an `end`; `rules.test.js` (`ENDS`) lists them all and checks the rule, the text and the effect.
- `lvl(id, l)` gives what level l is worth, for every upgrade, kept once worked out. `end` is the last level, `from` the start (1 unless named), equal ratios between them, equal steps with `add` (Heartbeat, Echo). `per` is for those without a last level to show (New bark x2, Nurse logs x1.1) and for Sap flow (x10 a level, clean by itself). Ids must be unique across all four lists.
- K-7 posts, Nurse logs and the K-7s' warmth have no final state and stay as they were.
- `fx` shows what upgrades give, without empty decimals; `fmt` shows everything else.
- Scripts: `clean-numbers/`. Folders named like this are in the project's shared folder.

## The Ember Crown, moved from the handover (2026-12-24)
- `S.fire` holds the steps (0 to `FIRE_MAX`), `S.burn` the heat towards the next, `fireReq` its price, `fireGain` the heat each time a pulse counts: the product of `coal`, `kiln`, `hearth`, `warm` and `fireK7` (every tended K-7, waiting ones too). A return keeps the fire.
- `pulseN` = 1 + `S.fire` is how many times a pulse counts. `pulse` does it as one step of arithmetic, times K. It does not run K pulses one after another, so by-itself buying still happens once a pulse. Numbers shown "a pulse" carry the K; `makes` alone does not.
- Bars (wounds, K-7s, studies) carry over at most K - 1 (`over`), so with K = 1 they start from 0 exactly as before the Crown. On the lit tree (K = 11) a pulse can finish two cuts, because the shortest takes 10.
- At ten steps `fireLit` holds, `S.burn` stays 0 and the four upgrades say that the fire waits for WARDEN's codes (`fireRests`), until the kindling.
- All top-level names of the three scripts share one space with each other; a rules function must not have the name of one inside `app.js` (`beats` did while this was built).

## The voyage's year (0.15.0), moved from the handover (2026-12-24)
- `year(S)` = 240 + 5 x `yearSteps(S)`, never past `VOYAGE` (480). Steps: `S.sec`, the hull (`hullOk`, from the Bark on), returns (`retOpen`), `S.fire`, the kindling. Act I has 18, so the lit tree is year 325 and the kindling 330. It hangs on progress alone, like the pulse: nothing reads it (owner's picks, 2026-12-23).
- **A new section must add its steps.** Act II's five sections add `LEG` = 6 steps each, so they stand at 360, 390, 420, 450 and Tessaly at 480: the voyage's years are used up. If steps are added before the lit tree, earlier years shift for everyone; say so in the options.
- The log runs from oldest to newest, with a Newest button (0.28.0). `logYears(S)`: the year beside each Ship log entry, since 0.88.0 the one kept in `S.years`; what follows is for older entries. `at` on a story moment is the number of steps it is told at. A moment told later, or before its step, takes the year of the entry before it, so no shown year moves afterwards. After the Eddy: see there. The moments of returns carry no `at`: games from before 0.8.0 were told them early. A new story moment needs its `at`; `rules.test.js` plays a game and compares every entry with the year it was told in. The fire's moments count returns as open: a game that reaches the Crown with fewer than ten K-7s (no bot does) shows them 5 years early until then.
- Shown on the Log page only (`#yr`, and `small` in each entry's heading).

## The kindling (0.22.0)
- Owner's pick "C: B plus five new upgrades". **Act I ends here.** `S.codes` holds the points in WARDEN's kindling codes, up to `CODES_P` (8e10 since 0.26.0; an older save keeps its share). `studyFlow` sends points there once no open study can take any (`codesOpen`), chosen study or none, from the Crown on. `pulse` sets `S.kindled` when the tree is lit and the codes are full; nothing has to be pressed.
- After it `S.fire` stays 10 and `S.blaze` counts the steps: `fireReq` goes on from the ten (x1.8 each), each gives all sap x`BLAZE` (10). `BLAZE_MAX` 200 only keeps numbers finite.
- `keepCoal`: while the lit tree waits, a return keeps the Ember root's places in the last life's plan, or a player who follows it would find the root gone after the kindling.
- A save without `codes` is told of the lit tree again, because that text now explains the codes.

## The Bark
- **The page is a living trunk** (owner's picks, 2026-12-23): `css/art/trunk.webp`, 936 x 1200, painted on the owner's computer, with eleven dark bowls round a wound (new in 0.22.0). The buttons lie on the bowls by `KNOT` in `app.js` (centres in 390 x 500 units), so a new picture keeps those places and keeps the bowls dark; the browser test measures it. A bowl whose upgrade is not there yet stays empty. Every bowl is taken now: the next section's upgrade needs a picture with one more.
- Tap a knot, then Make in the panel, as with Roots. The ring shows the level against its limit.
- **New bark** (all sap x2) and **Nurse logs** (K-7s grow x1.1 as fast) have `last:true`: they come once `barkFull`, from 2e13 deadwood, x2.5 a level, without a limit to show (300 keeps numbers finite). Their ring fills towards the next level.
- `barkDone` is what takes no more deadwood: a full level, the Kiln on the lit tree, Nurse logs after the 99th K-7. Until the woken Kiln is full, New bark and Nurse logs show only if one was made before. Ash glaze no longer holds them up (0.45.0, owner's pick).
- Prices are worked out once (`cost`), because spending by itself asks at every wound. `lvl` keeps what each level gives and `powers` the growths' prices in the same way.

## Things left alone (0.35.0, 0.36.0)
- Owner's picks "J", "Small", "B. Story" (2026-12-24). Measurements and scripts: `voyages/` in the shared folder; tests: the end of `rules.test.js` and `saves.test.js`, `leaving` in `browser.js`.
- `LONE` holds the five goals, `S.lone` those met, `S.lock` the page under ward-lock. **Every way to spend asks `S.lock`**; a new one must too. `whole` says whether a page is unused since the Eddy, read from the levels; only Roots need `trip.rooted`.
- `S.trip` is this time through (`open`: it began after orbit), `markTrip` looks at it after every pulse. Old saves get `from` -1: untimed, nothing can be met.
- **Last levels differ by game:** ask `topLv(S, x)`, never `x.max`, for the Bark, studies and memory. `more` and `far` say how many levels and up to what. `graftV` counts a root level `DUG` times.
- `S.won` is the most grounds ever won; `practised` fights those `PRACTISED` 5 times as fast.
- An older build drops `lone`; `fromSave` finds it again in the Ship log.
- **Empty posts** (`gardens`): `whole` asks that every K-7 waits (`S.free`). Under its lock `crewFlow` rests, and `sendTo` only lets go of a chosen post. **The limit is `crewMax(S)`** (99, or 105), never `TEND_MAX`; `k7All` still counts x3 at 99.
- **Statistics:** `tripStats` goes into `S.trips[].s` when she goes back in; `trip.best` and `trip.left` are kept on the way. A new one needs `stats` in `tripFrom` and `TRIP_SAY` in `app.js`.

## Drawing her without a graphics chip (moved from the handover, 0.39.0)
- Without a graphics chip a picture of her takes 19 to 40 ms by height; over 11 ms she rests three times as long before the next (`shipNext`). The browser checks keep her still unless they are about motion; `K7.ship` gives them her state. **Not measured: battery on a phone.** The owner plays on an older one: no stutter, but drain and heat before 0.29.4.

## The ship's picture (moved from the handover, 0.40.0)
- The skin (painting, wounds, scars, moss) is kept as a picture of its own. A closed wound redraws only its patch; anything larger redraws one of three sides a frame.
- The amber bubble is the owner's wish: the Hearth Tree can't burn in open space, so the ship carries her air. It must enclose fins and flames (`S` in `ship`). The zoom (1.85) and the shift in `ship` keep it whole at every turn and height; both were worked out from its size, so a larger bubble needs them anew.
- Without WebGL the still pictures stay and the header is as low as its numbers (`flat`). When the phone takes the graphics away, everything is set up again, up to three times.

## Act II, hours (0.23.0 to 0.29.4; moved from the handover, 0.40.0)
- Hours, always open, through the Eddy whenever the hint shows: kindling 9.16, orbit 9.1 h later, 3 times through, Tessaly at 16.8, longest wait 30 min. Looks of 10 and of 3 minutes: 23.0 and 26.6 h, three times through (averages of 7 start times).

## Roots, Like last life (moved from the handover with 0.42.0)
- **Like last life** (0.21.0, owner's pick "Same order as last life"): `S.follow` chooses it, `S.plan` is the order of the life before, kept at every return (`doReturn`), also while sharing evenly. `planNext` gives the first point of the plan this life does not have yet and skips full roots and the Ember root on the lit tree. Points the plan has no place for wait for the player (0.29.3, owner), and from orbit on go into the Plumb root once the nine are full (0.51.0, owner), and what the player places is in the next plan. A shorter life leaves a shorter plan, but while returns come by themselves the order never shrinks (`keepPlan`; 0.30.0, owner's pick B; extra points still wait). A life that ends without roots leaves the plan as it was. Choosing it (`followRoots`) lays the roots out anew (`layRoots`); switching Roots on while they follow does too, but keeps what was placed by hand past the plan. `planDone` spares asking the plan at every pulse while points wait; when the tree is lit in the middle of a life, `freeCoal` frees the Ember root's points and leaves the others. The choice shows after the first return.

## The Eddy, older saves (moved from the handover with 0.43.0)
- Look: `css/art.css`; pictures from `tools/art/eddy/`.
- **Saves from before 0.29.0** (no `core`): `oldCore` turns core memories and the four husk upgrades for Selene into places worth at least the same. Those husk ids stay in the save as `OLD_HUSKS`. Before 0.27.0 (no `high`): winters don't count towards the gifts, their log entries go.

The dot on the Growths tab shows only for a growth that doesn't buy itself yet.

## Her growing (moved from the handover with 0.46.0)
- **Her growing** (`grownV`, full at `GROWN` 235 placed, 110 until 0.64.0): `ship-mesh.js` holds a second, closed form (`bend` in `tools/art/ship.py`), and `ship.js` moves between the two and makes her 8% larger. Since 0.56.0 the four tips and both arms end in one spot of the ring. The arms' ends may move but never turn there, or the ring tears open. The painting has a gap at that spot (`wood`, `join` in `ship.js`): new wounds near it need a look at 0, 45, 61 and 80 closed. Scripts to draw it: `after-055/ship-trial/`. `eddy` in her state: 1 from the Long Dark or a first touch on, 0.4 after Tessaly; it draws the neon Eddy behind her, tints the bubble and banks her flight.

## Older saves and one gap in the log (moved from the handover with 0.47.0)
- Games from before 0.8.0 keep growths, memory, echoes and their Grafts page, where echoes can still be spent. Returns wait for ten K-7s, and the story tells of it again.
- Known and left: who goes back from Tessaly before orbit gets no waking in the log, so moments first told then stand at year 480.
- Growths and WARDEN are no longer bought with echoes: those memories have `open` and are never for sale.
- **The slow-ring hint** (`slowRings`): a return is open and the pulse ring now filling takes over 10 minutes (`SLOW_MS`). It changes no rule, and since 0.65.0 it shows in orbit alone. **The advice to return** (`goodReturn`) comes as soon as a return is open on the way there: faster in all five patterns than waiting for rings of 1, 3, 10 or 30 minutes. Letting waiting study points survive a return moved orbit by 1.3 h or less in 7 of 8 games. Scripts and numbers: `story-advice/` in the shared folder.

## Moved from the handover with 0.48.0
- **Even steps:** Boughs cost 3e6, Burls 1e10 and open at 21 root points.
- From 900 px on, the growths stay on the left and have no tab; before Roots are open the Log fills the right side. Tab widths: above, under Tabs.
- Bots: `play(style, {winter:true})` follows the hint and shares out evenly; `core` places by a function. Scripts: `eddy-points/`.
- Nine tabs: 43 px each at 390, 40 at 360, 36 at 320 (`nav.nine`).

## Older saves (moved from the handover, 0.49.0)
- A save from before is told of Tessaly again, because its last paragraph is new; `fight` missing is how it is known.
- A first life from 0.3.0 or 0.3.1, whose player never saw the Roots switch, loads with it off.
- A game kindled in 0.22.0 (`S.early`) opens on loading every section its best life has earned; its first entry in 0.23.0 is told by the missing `early`.
- Always open, Selene is clear 0.6 h after the Boughs open and the hive loose after 1.6 h.

## Moved from the handover with 0.50.0
- Rooms: in the Log behind their sections (`SEC_ROOM`, owner, 0.19.0) and in the story (`ROOM_OF`): the Seedling Vaults, Roots, WARDEN, the gardens, the Grafts, and the stasis groves with "The sleepers" only there. The menus, the Bark and Ember stay still, because their buttons and flames sit on fixed places.
- Without a graphics chip she rests longer between pictures (`shipNext`, `measured.md`). The browser checks keep her still unless they are about motion; `K7.ship` gives them her state. **Not measured: battery on a phone.**
- `growthsOpen` (at each placing, and on loading): once 11, 21 or 40 points are placed in one life, Boughs, Burls or Crowns open for good, and at 55 Whorls (`mem.tier1` to `tier4`, as in older saves). Taking points back closes nothing.

## Moved from the handover with 0.51.0
- `SET.two`: this device has been told of the two switches of 0.49.0 (`twoTold`).
- **Whorls** (`eddy:true` in `GROWTHS`, `tier4`, 55 points in Roots) only once `S.winters` > 0.
- **Sap goals** from Turnover on rose with it (`was` holds the old ones, for saves from 0.22.0), or skipping the Eddy would be the fastest way. The story's reason: Selene grows with each core memory placed and drinks more.
- Text on the light keeps a contrast of at least 4.5, empty and full. Scripts: `menu-choices/`.
- Automation stays open once `S.winters` > 0 (`autoOpen` and the others), husks only with Tessaly.

## Moved from the handover with 0.52.0
- **Move all** (0.28.0, owner's pick "Any time, echoes wait"): `moveCrew` lays every K-7 out anew by the choice that stands (`crewPlan`: post, evenly or like the last return, within `AHEAD`), as often as the player likes. Whoever is new at the listening roots after a move is counted in `S.late` and brings no echoes until a return has set it to 0 (`crewHeard`); without that, moving everyone there and back around each return reached the kindling in 8.86 h in place of 9.28. With it, that gains nothing.
- `S.early`: a game kindled in 0.22.0 had all five at once and keeps them open.
- `scroll-padding-top` holds the small header's height, for panels that scroll into view. Up to 360 px wide a panel (`.pick`) puts its text below its name and button; otherwise the longest one (406 px) no longer fits between the bars.
- `drawAw` shows the speeds (`#aw`) over the ship; `.small` is the one button, used once the page has scrolled 40 px and where she sits beside the numbers. Without WebGL they are a row of their own. They are there only while time is stored.
- Button words: Grow (growths), Place (Roots), Make (Bark), Graft (memory). `rules.test.js` holds the wording checks.

## Moved from the handover with 0.54.0
- A second tap on the chosen post makes new ones wait. `post` and `share` exclude each other. `postOpen` keeps the listening roots out of sight until returns open. A K-7 takes 4,000 pulses at first (1,500 in 0.7.0), and the Cradle root, Cradle beams and Seedling care shorten it (`tendSpeed`). Bots share out (`{post:'hush'}` sends all to one place).
- **Like last return** (`S.asLast`, with `S.share` on): `doReturn` keeps the posts in `S.crewWas`, except while they already follow one: shares taken anew at each return would drift. `crewNext` gives a new K-7 to the post furthest behind its share of then, within the limit. Because of the limit any split ends near even.

## The game survives its own errors, moved here word for word from the handover (2026-12-26)
- **A game that never starts:** `FAULT.up` is still false on `load`; then `fault.js` shows a page of its own that needs no other script. It holds the app file's address too.
- **An older page** (S10): `known` is the slot's text as this page last read or wrote it. `save` looks first, and stops if another page has written (`elsewhere`).
- `S.held`: a life since the Eddy had sap enough for Tessaly (`heldBack`); the list of 20 lives forgot it.

## The memory after orbit, moved from the handover with 0.58.0
- Owner's pick "A new memory after orbit" (2026-12-25), "All hands" on the page, `lasting` in the code: a line in `MEMORY` with `orbit:true` (`memOpen` asks `farOpen`: at home, from orbit on) and `last:true` (no last level to show). It counts in `allV`. The save has it only from level 1 on (`plain`). Tests: `ninth` in `browser.js`. Scripts: `lasting-memory/`.
- From orbit on the page is `SPOT.crown` with `menu-crown.webp`. Since 0.63.0 it has the second storey too, see the next part.

## Pulse rings, moved from the handover with 0.59.0
Pulse ring k needs `pulseReq(k)` pulses of its own; `PULSE_SUM` holds the totals. `life.pulses` still counts the whole life, so the save format is unchanged. A life saved before 0.3.1 is lifted to the total of its closed rings on load, and rings already due close then.

## The moving pictures, moved from the handover with 0.60.0
- **The ship is in the header, below the numbers, on every page** (owner, 0.18.0: "I want to see her visual state constantly"): `#ship` in `index.html`, 215 px high at the top of a page and 104 px once it has scrolled 111 px (`--up` in `style.css`). The header itself slides up behind its own numbers, which stick, so its place in the page never changes and nothing can jump. `pictures` makes her canvas as high as what is left. From 900 px on, and on a phone held sideways, she sits beside the numbers and takes no height.
- `js/ship.js` draws on one hidden WebGL canvas and copies to the page: `SHIP.ship(canvas, state, seconds)` and `SHIP.room(canvas, name, part, seconds)`. `pictures` in `app.js` calls them for what is in sight, about 12 times a second, and 30 while a page scrolls (`frame`). With "Moving trunk" off all are still pictures, hers drawn again when her state or height changes. Behind a pop-up she stands still too.
- **Her state is read from the game, never saved** (`shipState`): wounds closed (in thirds for the one being mended), sap from the Galleries on, WARDEN's lights with the Heartwood, green with the gardens and their K-7s, a flame for each step of the fire, better wood with the hull, the Heartwood and New bark. **A new section or act can add its own look there.**
- **To spare the battery** (0.29.4): she is drawn at 1.5 times the screen's points, the numbers follow every `TICK` 250 ms, and the CSS movement goes in `steps`, set to the time of each frame by `inStep` (0.101.0; each on its own clock brought Ember to 60 pictures a second). With "Moving trunk" off a frame comes every `SLOW` 233 ms. **`::before` and `::after` stand as selectors of their own, never inside `:is()`, which drops them.** After `REST_AT` (a minute) without a touch `rest` stops the frames and every CSS animation, and `step` plays and shows the game once a second. Any touch or key wakes her (`wake`). A new CSS animation needs steps. Tests: `K7.idle(ms)`.
- Her skin, the amber bubble and what happens without WebGL: `measured.md`.

## Options after 0.50.0 to 0.56.0, moved from the roadmap with 0.60.0
- **What comes after 0.50.0:** option 1 is done with 0.51.0, two more with 0.52.0. Numbers: https://claude.ai/artifact/NgNdSxV3XNRW2gyA9GWSC4; scripts: `after-050/`.
- **What comes after 0.51.0:** option 2 is done with 0.52.0. The Eddy by itself in a new game is still open (29.2 h to orbit in place of 31.2), with numbers: https://claude.ai/artifact/3ZZ5HTUk1zm9MXWP9ArvVE; scripts: `after-051/`.
- **What comes after 0.52.0:** the Eddy by itself in a new game and sap past 1.3e600 are still open, with numbers: https://claude.ai/artifact/UpXdorMbEYyCtjqzVXxjuZ; scripts: `after-053/`. With all 23 turnings won sap reaches the ceiling after 15 days at home.
- **What comes after 0.54.0:** option 1 is done with 0.55.0. Still open, with numbers: the switch for Roots with the Galleries (30.9 h to orbit with visits, 31.5 today), that and the Eddy by itself (28.3), the Eddy alone (30.0), sap past 1.3e600: https://claude.ai/artifact/Runs9xyXr9d3cKVZdxj7SA; scripts: `after-054/`.
- **What comes after 0.55.0:** option 1 is done with 0.56.0. Still open, with numbers: first sounds (a knock every 2 s costs 0.6% of a processor core on Claude's machine, no phone measured), a plan for Act III, and the three from after 0.54.0: https://claude.ai/artifact/XixsuKbEsNec9d6CxMujPq; scripts: `after-055/`.
- **What comes after 0.56.0:** option 3 is done with 0.57.0. First sounds: done with 0.58.0. Still open, with numbers: a plan for Act III, sap past 1.3e600: https://claude.ai/artifact/1mJA53Y4Uefoz7m8us9Eyb; scripts: `after-056/`.

## The memory after orbit (0.50.0), moved from the handover with 0.60.0
- All hands, `lasting` in the code. How it works, and which two pictures go together: `measured.md`.

## The study after orbit (0.52.0), moved from the handover with 0.60.0
- Owner's pick "Higher ceiling and new study together" (2026-12-25), "The remainder" on the page, `sum` in the code: a line in `STUDIES` with `orbit:true` (`added` asks `farOpen`) and `last:true`. Everything ×1.1 a level, in `allV`. `studyLast`: with the move-on switch it waits until no other study can rise. The save has it only from the first point on (`plain`). Tests: `lens` in `browser.js`. Scripts: `after-051/`, `lasting-study/`.

## The root after orbit (0.51.0), moved from the handover with 0.62.0
- Owner's pick "A new root without a last level" (2026-12-25), "Plumb root" on the page, `below` in the code: a line in `GRAFTS` with `orbit:true` (`graftOpen` asks `farOpen`) and `last:true`. Everything ×1.01 a point, in `allV`; the reward of Roots counts for it (`graftAt`). The switch fills the nine first (`graftNext`), and so does "Like last life" (`planNext`, `plumbRest`; owner's pick). The save has it only from one point on (`plain`), and holds up to `ORDER_MAX` 1,000 points, placed or planned: a root with more levels must raise it. Tests: `plumb` in `browser.js`. Scripts: `lasting-root/`.
- From orbit on the page is `SPOT.taproot` with `menu-taproot.webp` (`tools/art/tenth.py`), 100 taller than `SPOT.roots`: whoever moves a bowl makes both pictures anew.

## The five memories of Act II (0.63.0)
- Owner's picks "Five new memories" and "Ten times cheaper" (2026-12-26). `mdead`, `mgrow`, `mtend`, `mfire`, `msap` in `MEMORY`, each with the `sec` that opens it. `LATE_MEM` keeps those without a level out of the save. Tests: `storey` and `ninth` in `browser.js`, "five" in the rules and save tests.
- `vGrafts` shows `SPOT.grafts` (8 bowls), `SPOT.bough` (13, `coreSeen` past `ACT1` or `S.early`, 146 higher) or `SPOT.crown` (14, from orbit on at home, 196 higher), with `menu-grafts`, `menu-bough` and `menu-crown.webp`. The last two come from `tools/art/storey.py`: whoever moves a bowl makes all three anew.
- Hours from the start to orbit, 0.62.1 / the first prices (ten times dearer) / as built: always open with returns by themselves 17.07 / 16.75 / 16.64; looks of 10 minutes with returns by themselves, 4 starts, 26.02 / 25.97 / 26.04; returns by hand, looks of 2, 3, 4, 5, 6 and 8 minutes from 8, 11 and 15 h, 45.07 / 45.99 / 45.39. Stronger levels (×5) at the first prices: 46.08. A single game moves by up to 6 h, because one missed evening costs the night: compare averages only. Scripts: `five-memories/pace/`.

## Pictures in stories and in the Log (0.64.0)
- Owner's picks "Pictures and true words" and "Pictures, and the marked texts" (2026-12-26). `SEC_ROOM` gives each section in the Log its picture, `ROOM_OF` each story; `p-<name>` in `art.css` is the picture. Tests: `pictures` in `browser.js`.
- Three hang whole behind their frame, as a child `.in` that `roomIn` makes, because something lies on them: `wound` (the Bark), `healed` (the same with `slice.webp` where the wound was), `crown` (the Hearth Tree with as many flames as `TIPS` says, or the coal alone). They have no entry in `SHIP.ROOMS`, so they don't drift, and their flames stand still, for the battery.
- The card of the Ember Crown burns as the fire does, so `S.fire` is in the key of `v-log`. The story of the Ember Crown shows the coal, those of the lit tree and the kindling all ten flames.
- Left out: the painting of its page for each of the 15 single turnings; five pictures would come three times each.
- The texts on the rewards for Grafts name the memories with `more`; a test holds them to the list. "A second storey" is told at home alone.

## The long brake, moved from the handover with 0.63.0
- **The long brake** (0.53.0) is story alone (owner): from Turnover to the edge of the Tessaly system, never pausing, also under the fight (`downhill`).

## Two old finds, moved from the review checklist with 0.63.0
- 0.3.3 (cold review): single bot runs and averages side by side without saying which is which; keyboard focus is lost when a tap rebuilds the page (left as it is).
- 0.3.2 (cold review): switches saved as on before the player could see them; a story text that names one way to reach a moment when there are two.

## Stored time: rules, screen and report (0.20.0), moved from the handover on 2026-12-27
- **Rules:** `S.bank` (ms, at most `BANK_MAX` 48 h), `S.pace` (one of `PACES`; 20 from the Ember Crown, 50 once through the Eddy: `paceOpen`), `S.buy` (the buying switch). `flow` plays the open game: `ms` at 1× plus `ms * (pace - 1)` from the store, and sets the speed to 1 when the store is empty. `storeTime` puts time in and returns what did not fit. Time used at once counts up to `AWAY_MAX`, 48 h too (0.40.0, owner's pick "48 hours for both, now"; 72 h and seven days before). **Who has more stored keeps it until it is used:** loading allows `BANK_WAS`, and `joinBank` brings a challenge's store home without cutting the larger one. `S.due` is time away the open question is about, `S.run` what is still to be played at once; both are in the save and shrink as they are used, so closing the game at any moment loses nothing and gives nothing twice. `advance(S, ms, hold)` and `pulse(S, hold)`: with `hold` nothing buys itself. `resting`: the switch is off and a speed above 1× is chosen; then it holds for the whole game, the played part, returns and pop-ups too, or what was saved up would be spent.
- **Screen:** `gone(ms)` decides what becomes of time away by `SET.gone` (`ask`, `keep`, `now`; this device, all slots). A further absence joins an open question. "Keep it stored" also goes back to 1×. Escape does nothing while some of the time would be lost. Behind any pop-up the game runs at 1× and the store rests. `catchUp` plays `S.run` in slices; what passes meanwhile counts as time away afterwards. Under `ASK_MIN` (5 min) an absence counts as playing, with normal buying.
- **The report** (0.48.0): `mark` is where a game stood, `grew` what changed since, `since` what a won turning brought and what grew after it (in the next turning, or at home), `fell` why the Thorns fall, with `huskBest` spending the husks at hand on each upgrade in a copy of the fight. A new thing that grows in time away gets a line in `mark` and `grew`.
- **It stops at something new** (0.70.0, owner's pick): `firsts` counts sections open for the first time ever and the first returns; `advance` and `flow` tell through `see` (`left`, `sec`). Only in the normal game, with buying on, and never for time away. `putBack` stores the rest again.
- **Free speeds** (0.102.0, owner's pick): five taps on the heading of More, Time set `SET.hid` and show the switch `SET.fast`; both on, `freePace` sets `PACE_FREE`. `paceOpen` and `paceMay` then allow every speed, and `flow` leaves `S.bank` alone. Turning it off sets 1×, and `signed` writes 1× meanwhile, or a free speed would go on from the store. Tests: `secret`.
- **Used at once:** `useStored`, with a slider by `HALF` 30 minutes (`drawUse`) and Pause (`drawUsing`, `pausing`). Meanwhile the save holds the rest as stored (`asStored`), so nothing in it has to tell stored time from time away. `useNext`: asked for while time away is played. Tests: `halts`. Scripts: `explained-numbers/`.
- **Time away can be paused too** (0.72.0): `may` in `catchUp`, from `ASK_MIN` on and while the store has room. `storeTime` takes what fits (`put`), the rest is played on (`full`): time away was never stored, so the 48 hours hold for it, unlike for `putBack`. Since 0.104.0 the tap also sets `S.pace` to 0 at once, so she stands still after it. Trial, pictures: `anytime-volume/`.
- **Pause** (0.104.0, owner's pick "Stands still, time is stored"): `S.pace` 0. `flow` puts the time into the store and plays nothing, `gone` stores time away without the question. `takeUp` carries it into a turning and home, `keepDue` and `freePace` leave it, `signed` writes it also with free speeds; `useBank` ends it. `#awp` stands last in `.ps`, so it keeps its corner when the speeds come. `restMark` stops the style sheets' movements, `pictures` her own. Tapped while time is worked out: `pausing` for what can be stored, `S.pace` 0 at once for afterwards and for the save. `ACT.hold` settles what has passed with `tick` first, or a standstill would count as the other state. Seven buttons: 332 px, 336 are free at 360, 296 at 320 (39 px each).
- A hidden page does not tick; it catches up when it shows again.

## The ground, years three to five (0.62.0), moved from the handover on 2026-12-27
- **Years three to five** (0.62.0, owner's pick "The whole site, with the likeness"): `from` in `BUILDS` opens nurseries (`p` 20, building time) in year 3 and halls (`p` 40, materials) in year 4. Past `SITE_OLD` levels prices grow by `SITE_G2`, past `WILD_OLD` fights the wildlife by `WILD_G2`; the first two years are untouched. The whole site: 20.0 h always open, 28.2 with visits of 10 minutes.

## The way ahead (0.69.0), measured on 0.68.0
- Options: https://claude.ai/artifact/G5BSYsWkWzup6D1s5ht6EP; scripts: `seeing-ahead/` in the shared folder. Goal found within 3 h ahead in 159 of 159 looks with returns and the Eddy by themselves, 192 of 200 by hand; right within 20% in 319 of 352. A guess from the last 5 minutes was right in 56 of 187, so there is none.
- **Work for an hour ahead:** 0.09 to 0.49 s on Claude's machine, 0.2 to 1.2 s with the processor slowed to a quarter. An hour costs about as much as 10 s of the open page standing still. No phone was measured.
- **Trying out each switch** took up to 8 s and once advised against the Eddy, so the page lists the switches that are off. Apart from the Eddy none made the next goal come later while the others were on (14 moments).

## Spend echoes, moved from the handover on 2026-12-27
- **Spend echoes** (`spendEchoes`) on the Grafts page: rounds of one level of each affordable memory, dearest first by the prices at the round's start, until nothing is affordable (0.29.3, owner's pick; the switch does the same). Equal prices go in list order. So a section or a return a few seconds sooner can bring other memories, and an old save up to a power of ten more or less for hours (0.90.0, numbers: `changelog.md`).

## The Ship log's years, moved from the handover on 2026-12-27
- **The Ship log:** `S.high` is the most year steps ever, the limit for `logYears`. Moments with `back:true` set the year to 240, and later ones go on from there; a moment without `at` takes the year of the entry before. The hull counts for the year only from the Bark on. Since 0.88.0 this is only for entries without a year in `S.years`.

## Automation, moved from the handover with 0.71.0
- **Returns by themselves** (0.30.0, owner's pick): `S.autoRet`, `autoRetOpen`; never opened without the switch for echoes: returns alone took 51.0 h to orbit, both 31.2. `advance` returns after the first pulse with enough rings, never while `hold`. At home the Eddy goes by itself only on the way to Tessaly (`homeSelf`, 0.57.0). Bots: `{ret:true}`.
- Taking root points back, all or one (`ungraft`, 0.45.1), switches automatic Roots off, or they would be placed again on the next pulse.
- `autoSpend` runs at a return (before the new life, so Pod reserve counts), when a wound pays and when a section opens.

## The oldest finds of the cold reviews, moved from the checklist on 2026-12-27
- 0.23.0 (cold review): a rule that takes its own result as its next target drifts, and a test with one round misses it; a choice that looks taken while the switch it needs is off; story that announces what an older save has had for long.
- 0.22.0 (cold review): something that rests for a while and wakes again is forgotten by what copies the last life; a text rewritten for a new rule never reaches players who were told the old one; a help entry tied to a state that can now end again.
- 0.21.0 (cold review): a new branch that returns before an older safeguard further down (points stuck on a root that does nothing any more); a remembered list wiped by an empty life; a list that names what is still closed.
- 0.10.0 (cold review): averages that hide a jump at the evening's edge; players who do almost nothing at the start.
- 0.9.0 (cold review): automation that goes on paying for something that has stopped working; a story text that names a switch some players don't have yet; a new factor shown in one place and tested only there.
- 0.8.0 (cold review): a switch that only adds and never moves is beaten by taking all back by hand; a rule that only runs on an action misses saves that already meet it; a goal tied to one section number when a game can skip past it.
- 0.2.0 (planted faults): effect texts and a return at exactly the rings needed had no test.
- 0.3.0 (cold review): inherited names such as `constructor` in id lists of a tampered save, "off by default" against "chosen off" in old saves, and the root `README.md` when a rule changes.
- 0.3.1 (cold review): lives saved under older amounts can show an overfull ring until the next pulse; `tools/bot.js` must still play older rules (`JS=<folder>`).

## Outgrown (moved word for word from the handover with 0.76.0)
- **Outgrown (0.42.0,** owner's pick "A. Seven gifts, then free"): seven more gifts by `passes(S)`, asked with `keeps(S, n)`: `KEEP_HIVE` 8, `KEEP_MEM` 14, `KEEP_BARK` 20, `KEEP_STUDY` 28, `KEEP_CREW` 36, `KEEP_FIRE` 45, `FREE` 60. At home a time counts for every three steps of `S.buds`, in the turnings won at most six for each try (summed over the tries of one turning), or short trips could be tapped together. Only in the normal game with Tessaly reached and the hive once loose (`outgrows`). Nothing of it is in the save. `hiveGone` ends the fight as the Contested Boughs open; `setFree` sets and places core memories from `FREE` on, also in `advance` for a game loaded with enough. A new thing the Eddy takes: say in `doWinter` which gift keeps it. Texts and scripts: `outgrown-eddy/`.
- **The order since 0.107.0** (owner's pick "One page each time"): `KEEP_CREW` 5, `KEEP_MEM` 6, `KEEP_FIRE` 7, `KEEP_HIVE` 8, `KEEP_SITE` 9, `FREE` 60; the first four pages go by `S.winters`. What counts as a time stayed. Fire kept without the hive stops at Turnover (`keptSec`), or she would stand at Tessaly with the hive still on.
- **The kindling codes** (hours by hand to orbit / second time back to the Long Dark / all 23 turnings): 0.106.0 6.73 / 8 min / 137.9; codes from the 4th on 7.33 / 50 min / 142.4; from the 1st on everywhere, as built, 7.07 / 15 min / 136.3. With the codes from the 4th on Grafts and Gardens took 6.59 h in place of 4.52. By herself 5.62 / 5.72 / 5.57. Core memories at orbit unchanged: 412 always open, 607 with visits.
- **A site kept** is whole after 4.45 h in place of 6.87. Scripts: `eddy-keeps/` in the shared folder.
- **One turning won** adds the 4 to 6 times inside it at once, so pages 5 to 8 can come together. The owner keeps it (2026-12-30).

## The two upgrades after orbit, prices of 0.77.0
Best life / levels of The remainder and All hands after 72 h at home from orbit, hands off, by turnings won (script: `ladder-rises/home.js`):
| First level, step | none won | 15 won | 23 won |
|---|---|---|---|
| 1e20 and 1e20, x10 (until 0.76.0) | 1e264 / 0, 1 | 1e484 / 15, 20 | 1e552 / 19, 26 |
| 1e15 and 1e17, x10 (as built) | 1e267 / 5, 4 | 1e492 / 20, 23 | 1e555 / 25, 30 |
| 1e17 and 1e19, x3 | 1e267 / 4, 4 | 1e522 / 42, 50 | 1e600, the ceiling / 54, 64 |

## Footholds (0.60.0), moved from the handover on 2026-12-28
- **Footholds** (`GROUND`) are paid only for steps past `S.land.best`. Always open, hours to the end of year two: 4.07 without a trip, 4.41 to 5.44 with one, so quick trips gain nothing.

## Act II, the pick it began with, moved from the handover on 2026-12-28
- Owner's pick "A: five sections with wintering" (2026-12-23); its steps are in `roadmap-done.md`. Tessaly has no upgrade of its own. Sections 6 to 10 in `SECTIONS` (`act:2`), found by sap in one life and never before the kindling. Each brings one upgrade (`sec` on it): Draught root 6, Ash glaze 7, Steady burning 8, every K-7 9 (`k7All`, `TWICE`; no post on purpose); Fire-keeping has `kin`, from the kindling on. **All five strengthen everything** (`allV`, 0.29.0, owner's pick "Each up to x3"): `esc` makes each level add more than the last. Everything is sap, growths made by growths, echoes, deadwood, study points, K-7 speed and the fire.

## Double speed (0.78.0)
| | the old speed (0.77.0) | today's (0.78.0) |
|---|---|---|
| Orbit, always open / visits from 8:00, 14:00, 22:00 | 11.2 / 12.5, 19.0, 13.4 h | 6.5 / 7.4, 7.4, 12.9 h |
| All 23 turnings, always open / visits from 8:00, 14:00, 22:00 | 14.9 / 15.4, 16.0, 15.7 days | 7.8 / 8.8, 9.1, 8.8 days |
| Tessaly from orbit: landed, years 2 to 5 begun, finished | 10 min; 2.0, 4.2, 8.3, 13.3, 19.6 h | 5 min; 1.0, 2.1, 4.2, 6.7, 9.8 h |

Visits that begin in the evening gain least on the way to orbit: the nights without a look stay as long as they are. Scripts: `double-speed/` in the shared folder.

## How Act II ends (from the handover, 0.80.0)
- **How Act II ends** (0.55.0, owner): `homes`, in orbit. Selene starts to grow the houses and prepares to pick the first site; none is picked, nobody has gone down. **The sleepers sleep until everything stands**, so no text may have them waking. `far` (Long Dark, step 5) finds the stock the houses grow from. Texts, drafts: `act2-ending/`.

## Save files and display size (0.80.0)
- All 46 test saves, packed: the longest address to GitHub has about 5,700 characters (v6-pair), the limit in the game is 6,800. Unpacked only 19 would fit 7,500.
- Length of the Roots page at 1366 wide: 1,600 at 100%, 1,441 at 90%, 1,283 at 80%, 1,125 at 70%, 966 at 60%. The small text size alone: 1,562.
- Scripts and pictures: `save-files/` in the shared folder.
- Help about closed pages: `glowLast` lists what the lights name.

## Feats, and the larger unit for sap, moved word for word from the handover on 2026-12-28
### Feats and the first hour (0.33.0, 0.44.0, 0.45.0)
- Tests: `feats`.
- **Feats:** `FEATS` in `rules.js`, 72 goals; `S.feats` holds the ids of those met and is `SHIELDED`. `featV`: ×10 for every `FEAT_TEN` 24. **More feats:** at the end of the list. `far`: met in the normal game from orbit on (`farOpen`); `unit`: counted in `SAP_BIG`.
- `meetFeats` runs once a pulse, after `autoGrow`: before it, buying by hand would meet one a pulse sooner. `see` keeps closed things out of sight. An older save gets the first 20 from the Heartwood on, and the 24 of 0.33.0 once through the Eddy (`fromSave`).
- Growths shows the next three (`FEATS_NEXT`); `feats()` in `app.js` tells of new ones once no pop-up or other word shows.

### The larger unit for sap (0.37.0, raised in 0.52.0)
- Tests: the end of `rules.test.js` and `saves.test.js`, `leaving` in `browser.js`. Script: `bigger-sap/`.
- **`S.big`:** from orbit on, for good, `life.sap`, `life.made`, `best`, `sapAll`, `hist[].sap`, `trip.best` and `trips[].s.best` count in units of `SAP_BIG` (2^997, about 1.34e300; 2^665 until 0.51.0, `BIG_WAS`). `bigSap` turns them over once, at the end of the pulse in which `arrived` is true. The ceiling is about 1.3e600. **A number holds no more than 1.8e308, so a third step needs another way to count.** A power of two never rounds, so play stays the same to the last digit.
- **Every price or goal in sap is divided by `sapU(S)`, and sap is shown by `fmtSap(S, x)`, never `fmt`.** Bars use `logSap`. A new entry that holds sap goes into `bigSap`, and one kept across the change (as in `catchUp`) needs its unit beside it.
- Saves: version 7 with `big` when either of its games counts so; all others are written as before. `widen` turns versions 3 to 6 with `big` over on loading. Older builds call a version 7 save newer and leave it alone.

## Volume and music (from the handover, 0.89.0)
- **Volume** (0.72.0): `SET.svol`, `SET.mvol`, `setVol`; each step of 10% is `LOUD_STEP` 2.4 dB (0.101.0), sounds counted from 100, music from 50; before it was the square of the share. Both at 100: peaks pass full by at most 0.9 dB, in under 0.001% of the samples (`phone-sound/sound.js`).
- **Music** (0.68.0, 0.114.0): `MUSIC`, `musicReady`, `musicStep`, `musicLoad`, `musicOff`; `SET.music`, off at first. Its own `AudioContext`, two rounds and `rest`. `tuneOf` says which tune belongs to a place, `tuneNext` which one plays, `tunePlayed` (`seleneloop.tune`) whose turn it was. After `stay` in a new place the old one fades. One tune is held at a time. **A new place needs a line in `tuneOf`,** a new tune one in `MUSIC.f` and `acts`. The tunes stay out of the list in `sw.js` for their size. A tune that does not come leaves the music silent for a minute, then a tap asks again. How the options were worked out: `music-acts/how/`; how the files are made: `music-acts/go.py`. Tests: `music`.

## The Eddy, paid at a good time alone (from the handover, 0.90.0)
- **Paid at a good time alone** (0.59.0, owner's pick): `winterPays`. Before Tessaly only the first time through sets core memories at any step, later ones when `winterDue` holds; a time that sets none leaves `S.buds`. So `winterDue` is a rule there, and `winterGain` can be 0.

## The fight, the pick it began with (from the handover, 0.90.0)
Owner's pick "A. Whole fight and arrival" (2026-12-23).

## The pulse (from the handover, 0.91.0)
**The pulse:** `pulseMs` is `PULSE_MS` (2.5 s) divided by `pulseSpeed`, never under `PULSE_MIN` (0.05 s). The Watch and the chart run on real seconds; the ground takes one step a second (0.100.0; two until then). `milestones` multiplies the `quick` of every open section and every growth opened by Roots; Quicker heartwood, the Heartbeat root, Taut sinews (`bark.sinew`) and The slow beat (`study.tempo`) come on top. It hangs on progress alone, so the save has no entry for it and time played plays no part (owner, 2026-12-22). Always open: at its shortest from the Ember Crown on.

## The log in chapters, Back in a browser, saving at once (0.92.0)
- **Heights** at 390 px with 78 stories: 38,922 px in full, 6,915 as lines. With all 117 a game can have: 55,271 and about 9,250. Scripts: `log-words-repairs/` in the shared folder.
- **`build`** finds an open row again by `data-id` or `data-q` and keeps the state it had, so a mark in its text may go; a page that is opened anew (`go('log')`) starts with its rows closed. A button without an id is found again by `data-act`, `data-id` and `data-v`.
- **Back in a browser:** while there is a step to take (`canBack`), one entry of the history waits (`ahead`, `armBack`); `popstate` takes the step through `onBack`. **It must never wait where `onBack` takes no step,** or Back never leaves: the Log of a new game on a wide screen, the question about time without room. The app never uses it.
- **`keepNow`** saves after each choice, answer and key: 0.2 to 0.3 ms here, not measured on a phone. Not while time is worked out (`busy`), and not while the store is full.
- **`back0`** asks `S.trips[0].t[2]`: the time through that just ended had come to Tessaly.

## Sounds and music (from the handover, 0.93.0)
- `sound(k)` in `app.js` plays one of `SOUND`, never two at once, by `RANK`; `SET.sound`, off at first. `soundReady` fetches them at a tap. Returns by themselves stay silent. Tests: `sounds`.
- `heed` (0.67.0) compares with its last look: the Eddy, a won ground, every tenth step of the fire, a ring after `QUIET` 10 minutes. Time away and another game only reset it (`heard0 = null`). Volume and music: above.

## What comes, and why nothing happens (0.93.0)
- **`foreRun(id)`** begins the turning on a copy of the game (`beginTrial`) and plays it to orbit in slices of `FORE_WORK` 24 ms with `FORE_REST` 8 ms between, at most `FORE_MAX` 48 h of play. It stops when the question closes. An error there takes the time alone (`fore.off`). The first slice waits for the pop-up, or it would stop itself.
- **`foreCan`:** only with Half of each memory won and three switches on (returns, echoes, the Eddy); without them a turning needs taps, and no time holds. In the options (0.92.0) it was right to about a minute in 19 of 23; the first four need taps.
- **How long it looks:** 4.0 and 4.2 s here for a turning of 5.94 h. Not measured on a phone.
- **`WHY`** gives the reason beside a switch that is on, and nothing while it has work, rests in a turning or is off.
- **Moments missed after orbit** (0.92.0): none in 36 h at the site, 48 h in the Eddy and 24 h in each of seven turnings.
- **The Watch foretold** (0.92.0): right in 29 of 30 moments, but there are 0 to 1 falls on the way to orbit. **A calendar of every step:** a new save version, 4 to 39% more save.
- Scripts and results: `numbers-forecasts/` in the shared folder.

## Stray turnings, details (moved word for word from the handover with 0.94.0)
- **On screen** (0.82.0) nothing is a "round": `trialCards` makes one card a part, a tab (`selR`) for each share left (`leftOf`). Won ones are grey (`.won`, 0.83.0).
- **Rewards count in thirds:** `thirds(S, page)` is 0 to 3, the rounds won; a goal of 0.35.0 (`S.lone`) counts as 3. `S.tries[id]`: `n`, `set` (most core memories), `ms` (best), `eddy`, `pay`, `last`, `news` (orbit reached, not told yet).
- **Every round won makes everything 5% stronger** (0.40.0): `roundsWon` counts `S.tries`, `allV` takes `roundV` of it. Repeats and pages won whole as `S.lone` add nothing. Inside a challenge its own page's rounds don't count: `beginTrial` leaves them at home.
- **Every group finished makes a pulse count once more** (0.43.0): `GROUPS` lists the eleven, `groupsWon` counts those won whole by `S.tries` alone (`S.lone` finishes none), and `pulseN` multiplies all of its count by 1 + that. Nothing is in the save. A pulse can count hundreds of times, so what spends it must take many at once (K-7s: one a pulse, seconds in all).
- **Switches that come along** (0.47.0): a part's first round won brings its switch (`BRINGS`) into later turnings as it stands at home; `brings` opens it there, and with Roots all growths buy themselves. Half of each memory won also brings `S.autoRet` (0.48.0): `autoRetOpen` holds there from the first return on. **The next turning:** with `S.autoNext`, `trialDone` begins `nextTurn` at once, by `NEXT`: Gardens, Roots, Bark, Grafts, WARDEN in each of the first three rounds (0.79.0). So `news` may wait at home (`mainOf`) while another turning runs: ask that game for what was won.

## The Eddy, details (moved word for word from the handover with 0.94.0)
- **Open after Tessaly** (0.34.0, owner's pick "Open, paid for new steps"): `winterCan` says whether she can go, `winterGain` what it sets, and after Tessaly that can be 0: ask `winterCan` for the way. Once `hasCrossed`, only steps past `S.buds` pay; in full, sap reached 1e300 in 5 minutes of short trips. The arrival stays by the log (`told.orbit`), the husk switch by `SHIELDED`, and Tessaly no longer waits for three times. The hint waits for orbit. 
- **Tessaly waits for three times through** (0.29.2, owner's pick), or short visits were carried past the Eddy while away, after one time: `TIMES`, asked in `pulse`. `heldBack` is sap enough in a life since the last time through and too few times; then the hint shows at any step and the top bar counts the times. A held life can make more than `ORBIT`, so `arrived` asks for Tessaly too. The page and the help say "three" in words.

## What is known, and a story in every turning (0.97.0)
All options: https://claude.ai/artifact/KjE2fFpxZab5rBxvM6EHHr; scripts: `story-known/` in the shared folder. Always open.
- **Silence:** the longest in a turning falls from 5.2 to 3.7 h in the middle case, and from 10.0 to 7.9 h at most (23 turnings, always open).
- **Save:** A game with the whole site takes 10,373 characters in place of 10,332, one with all 23 turnings won 13,958 in place of 13,258 (about 29 for each story, where the options said 19).
- **The looks of the wildlife:** with the Thorns shared out evenly bark-plated and resin-slick never come, so Met keeps two rows open. A game from before gets the first look and the one of the day.
- **The page Known** is at least 21 rem high for its web: at 360 px with large text the lowest name ran into the line below.

## Root beds and a rising end (0.98.0)
All options: https://claude.ai/artifact/K11uCDpGUWtBcEeXLe1Z4W; scripts: `step9-balance/` in the shared folder. Always open, WARDEN leaning on K-7s; "all 23" is every turning, each with those before it won.
- **The root beds:** at 4% for each K-7 orbit 4.91 h and all 23 in 122.2; without the post 4.79 and 118.2; at 8% 4.80 and 115.5. Also tried: filled 12 later 119.1 h, growths ×1.4 for each K-7 112.9, 12% 111.0. The 8% change no sap after orbit.
- **The late turnings, before and since:** Few answers 3.4 and 5.9 h, Rung like a bell 2.2 and 5.2, Sparse wood 2.1 and 4.1, Thin findings 2.2 and 5.3, Struck all over 2.2 and 4.9, Struck deeper 5.0 and 7.3, Struck hardest 10.0 and 9.6.
- **Sparse wood** stops New bark and Nurse logs at level 15, reached about 20 minutes before orbit; Thin findings at 30, not reached (25 and 14). Without the limit (0.99.0, not picked): 26 levels, the same 4.12, 4.39 and 4.27 h, and 708 core memories in place of 942 when leaning on the fire. Nurse logs end at 15 either way, with the last K-7. Scripts: `loose-ends/`.
- **Not picked:** `roadmap.md`, under the ideas.
- **The chart of the system,** scripts and texts: `hive-first/` in the shared folder (from the handover).

## A strength for every turning (0.96.0)
All options: https://claude.ai/artifact/2QVtJnhkv4HHkTZSHUfYDS; scripts: `passages/` in the shared folder. All 23 turnings, each with those before it won, hours together, measured again on the built game:

| Strength | Always open | Visits | Best in, always open |
|---|---|---|---|
| none (0.95.0) | 133.6 | 145.9 | |
| study points ×2 | 123.4 | 134.1 | 9 |
| K-7s ×1.5 (the first one set) | 122.2 | 134.1 | 7 |
| the fire ×1.5 | 124.6 | 137.2 | 7 |
| the best / the worst each time | 116.0 / 130.1 | 126.2 / 142.7 | |

- **At home nothing changes:** orbit 4.87 h always open, 6.87 and 12.85 with visits; saves of whole runs are the same byte for byte.
- **The forecast** plays three turnings: 13 s here in place of 4, up to 36 s for the longest. The chosen one comes first.
- **Colours:** a veil (`mix-blend-mode: color`, 38%) over the page; changing the colours of the style sheet alone was nearly invisible, because the header and the sky are pictures. The lowest contrast is 5.45, red on a panel under Gardens. What the veil costs a phone's battery is not measured.
- **Not picked:** weather of the current (the best strength changes in 3 of 23), relics (122.8 h, only the order by hand counts), the core laid out anew in orbit (one layout is best), compost (124.9 h), goals and hard feats (met without trying), hints (nobody gets stuck).

## Old pages grow again, options for step 6 (0.95.0, nothing built)
All of it: https://claude.ai/artifact/4DMzbkPCXwoFqaGNXKZKGj; scripts: `old-pages/` in the shared folder. A trial copy of the rules, always open, one run each, from orbit on. Two numbers: without an order for the Eddy / with 3 steps. A step is a new highest level on the Bark, WARDEN or Grafts.
- **Today, 72 h:** 5 / 10 steps after the first 6 hours, at most 27.9 / 16.0 h without one, 1e288 / 1e305 sap.
- **A second ring** (N18, twelve full upgrades rise further, each level five times dearer): 20 / 54 steps, 9.0 / 6.4 h, 1e290 / 1e335; with all 23 turnings won 1e468 in place of 1e391. 12 h at once took 9.7 s in place of 7.9. With stages for two pages (N19): 22 / 58 steps, the same sap.
- **Lasting copies** (N72), paid with core memories at 50, 100, 200: two in a day with the order, none without. **Husks for every page** (W17): nearly full in the first minute, then as still as today; the hive pays only twice more in two days with the order.
- **No real choice:** gifts in slots (N27: the fire belongs in every time), a store for bursts (N26: no better than the same strength spread evenly), modes of the fire (N40: strong always wins). More K-7 growth does nothing, all 99 are there.

## The Watch, options for step 5 (0.95.0, nothing built)
All of it: https://claude.ai/artifact/P8iTpdDf3VwPR6tEeon6DM; scripts: `watch-work/` in the shared folder.
- **Today:** the first ground takes 230 s always open and 937 s on the first voyage with visits, every later one mostly the least there is (200 s, 40 s once won before); 0 to 1 falls.
- **On the six grounds, with visits:** traits on grounds two to six: the hive loose at 5.06 h in place of 4.82, 7 falls in place of 1; with a gentler fall 4.85 h and 5. Orbit (6.87 h) and all 23 turnings (6.66 days) stay. Holding was the best stance on patrols each time.
- **Patrols after the hive** (a model beside the game, one run each; ruled out by the owner): boarders 14% stronger each fight, result known: 6, 9, 12, 15 won after 1, 6, 24, 72 h; with traits 5, 9, 11, 13.
- **Two gifts for each, x1.1 on growths and the fire:** sap 1e282 after 24 h in orbit in place of 1e275; on Tessaly's guard and materials the site is whole after 5.37 h in place of 9.75. Growths and the fire x3.14 in the turnings too: all 23 in 4.81 days in place of 6.66.

## The balance in tables, two tabs at once (0.94.0)
- **Fights:** the switch takes 2,082, 1,522 and 1,310 s through all grounds with 0, 3 and 6 levels of the Contested Boughs in the core; the best of 66 layouts 1,964, 1,516 and 1,308. A ground takes 200 s at least, a boarder a second.
- **Orbit** always open 4.87 h, without the switches for returns and the Eddy 6.16, with visits 6.87 (from 8:00) and 12.85 (from 22:00). There 7.18 h pass with nothing new.
- **Left out:** the core 12.4 h, all posts 16.2, the Bark 23.2, studies 35.8, memories 45.2; roots or husks: no orbit in 120 h. Alone, Shared thought 25.8 and Thorn hooks 13.9; everything else 4.8 to 7.1. The root beds post out: 7 minutes sooner; the Echo root out: 3, about as much as three equal runs differ.
- **All posts out** is played with the K-7s waiting, as under the old ward-lock: without any post `crewFlow` has nowhere to send them.
- **Two tabs at once:** both stopped in 15 of 20 tries. The winner heard the loser's last save and took it for a newer game. After more than `JUST` it still stops: by then it has played on, and the other save could be the older one. It also stops when the answer comes later than that, or when the slot is empty, damaged or from a later version. Replacing a game while the question is open says "Nothing was changed" with the wrong reason (cold review, not repaired).
- **A forced halt:** a pop-up that closes before the tap held `clear` for 30 s, 4 of 4 times; it now looks again after 2 s.
- **Tried, not picked:** asking for memories only when something changed takes 31% off 48 hours away (22.4 to 15.5 s), all 47 test saves the same after 3 h. Scripts, both trials: `building-tools/` in the shared folder.

## The Eddy by order, and buildings that plant themselves (0.95.0)
A new game with visits of 10 minutes every 3 hours from 8:00 to 23:00, order at 3 steps. Taps are those after orbit.

| | Whole site, from 8:00 | Whole site, from 22:00 | Sap after 48 h | Taps |
|---|---|---|---|---|
| 0.94.0 | 30.9 h | 27.9 h | 1e289, 1e290 | 36 |
| Planting itself, no order | 20.9 h | 26.9 h | 1e289, 1e290 | 21 |
| Planting itself, order of 3 (0.95.0) | 15.7 h | 23.6 h | 1e305, 1e304 | 21 |
| The same from the landing on (not picked) | 15.7 h | 22.3 h | 1e305, 1e304 | 2 |

- **Always open, 72 h at home:** 1e288 sap without an order, 1e305 at 3 steps, 1e309 at 6, 1e310 at 10; the site is whole after 9.8, 7.0, 7.3 and 9.8 h.
- **`S.autoEddy` is mostly on by orbit** (from the way to Tessaly or for the turnings), so the order has an entry of its own and starts at Never.
- **Opens a little early** in one case: `land.best >= STEPS` also holds when a fully grown first year is left through the Eddy before its fights are won.
- **An order already due** when it is picked acts at the next pulse; the page says how far past the fire stands.
- **Above 60 times through** core memories set themselves, and the order goes from the page.
- `eddyBy` and `autoSite` stand in a save only when they differ from Never and on, so the save version stays.

## The Watch, details
Moved word for word from `handover.md` after 0.98.0.
- Six `GROUNDS` of `WAVES` 20 fights with `PACK` 10 boarders; the last is `STRONG` x3. Three are aboard Selene, three in the hive ship (`hive:true`, from `HIVE` on). When she is clear the hive ship opens, when the hive's nerve is cut (`hiveLoose`) the fight is over.
- `watchTick` plays one second, `watch` as many as have passed at a pulse, so time away gives the same. A fallen Thorn rests `REST` 30 s, and the ground starts over. Strength, strikes and husks per fight are in `FOES`, the Thorn in `THORN`.
- `HUSKS`: hooks, plates and salve, for the Thorns alone since 0.29.0 (x1.12 a level, 10 g and x1.2 each); each level of plates and salve also strikes x1.04 (`SPUR`, 0.79.0). The Contested Boughs in the core (`nerve`) also give the Thorns x1.25 a level and one more count for each pulse.
- `autoHusk` comes with the Watch since 0.54.0 (`autoHuskOpen`) and stays through the Eddy. `huskNext`: the cheapest first, with hooks at `HOOK_FIRST` .2 of their price since 0.71.0, so husks can lie waiting for the next hook (`ready` lights no dot then). 
- After a throwback `fight.s` is -1 (not begun), or the Thorns would fight all the time before for free.

## The tempo stays (0.100.0)
All options: https://claude.ai/artifact/XHt4CseNd7J1T8VQMC1y91; scripts: `before-colonists/` in the shared folder.
| | 0.99.0 | 0.100.0 |
|---|---|---|
| Orbit, visits of 10 minutes every 3 h from 8:00 or 14:00 / 17:00 / 20:00 or 22:00 | 6.87 / 15.85 / 12.85 h | 5.45 h from any hour |
| Orbit, always open / by hand | 4.76 / 5.48 h | the same |
| Core memories at orbit, with visits | 552 to 618 | 414, as when always open |
| Longest wait where no visit falls, from 22:00 | 7.26 h | none; 0.75 h in all |
| The whole site, always open / with visits | 9.833 / 12.081 h | 9.833 / 12.078 h |
| 48 hours away at once | 21.0 s | 15.5 s |
- **Reading older notes:** numbers before 0.78.0 are at half of today's speed. The Watch and the chart of the system never changed.
- **Tessaly:** `SITE_S` 60 to 30, `WILD_HP` 800 to 400, `LEARN_S` 1,800 to 900, what a step gathers twice as much. What the page shows a second is the same. At footholds nobody has yet a step can't be shorter than a second: with 20 levels of each the site takes 213 s in place of 186.

## Automation until 0.102.0
Moved word for word from `handover.md`; in a stray turning it still holds.
- Growths: the dearest affordable first, again after each (`autoGrow`), among those that buy themselves (`growsSelf`): before the Galleries every growth with a later one bought this life, from the Galleries on all that are open. No switch (owner).
- Each section opens the automation of the one before it (owner, 2026-12-22): the Galleries let growths buy themselves (`autoOpen`), and since 0.57.0 (owner's pick, an exception) the switch for Roots comes with them (`autoGraftOpen`; in a turning with the Bark), then come those with the Heartwood for deadwood (`autoBarkOpen`) and studies, and with the first possible return both switches of the Grafts page (`graftSelf`, 0.49.0, owner's pick), for grafted memory (`autoMemOpen`) and returns. In a turning those two still come with the Ember Crown and the Long Current, or along with Faint memory won.
- **Switches turn themselves on** in the pulse they open in (`switchesOpen`, `switchOn`, 0.75.0, owner), once a game, so no save entry. `autoEddy` too since 0.100.0 (owner), on the way to the first Tessaly; `autoNext` starts off. Returns and the Eddy wait a pulse (`ret`, `by`).
- **Returns by themselves** (`S.autoRet`, `homeSelf`): `measured.md`.
- **Spend echoes** (`spendEchoes`): `measured.md`. **What opens or prices a memory anew must stand in `memAsk`,** or they are not asked.

## Automations bought with sap (0.103.0)
Scripts and notes: `automations-later/` and `automation-sap/` in the shared folder.
| | 0.102.0 | 0.103.0 |
|---|---|---|
| Orbit, always open / by hand | 4.76 / 5.48 h | 5.63 / 6.69 h |
| Orbit, visits of 10 minutes every 3 h from 8:00 / 17:00 / 22:00 | 5.45 h | 13.13 / 19.13 / 22.13 h |
| Orbit, visits of 3 minutes from 8:00 | 5.45 h | 25.12 h |
| Ember Crown, always open / 10 / 3 minutes | 2.33 / 3 / 3 h | 3.04 / 9.25 / 12.23 h |
| Times through the Eddy to orbit, with visits | 4 | 3 |
| Longest wait before the first return, always open / visits from 8:00 / from 22:00 | 0.75 h | 1.05 / 2.96 / 1.94 h, and 11.41 h where no visit falls |
- With visits all of the difference lies before the first return: it comes after 9 h, and all levels are there three hours later, at the next visit.
- The first two levels of growths, Roots, echoes and deadwood are there within two minutes of the first return (visits of 10 minutes).

## Moved from the cold review checklist with 0.108.0
- 0.24.0 (cold review): a new reset makes every older "for good" untrue, also in `README.md` and in story already told; a story line that boasts a number which fell; an open question whose numbers go stale while the game runs on behind it; a reset in the middle of a catch-up, whose report then counts backwards.

## Moved from the cold review checklist with 0.103.0
- 0.20.0 (cold review): a snapshot taken for an open question and put back after another pop-up changed the same number; a save made before the answer that forgets what the question was about; pop-up buttons that still work during a catch-up; an Escape handler that serves only some pop-ups; a switch that a short absence forgets; a comment that swallows the rest of its line.

## Two tabs of one slot (moved from the handover, 0.105.0)
- **Two tabs** (0.62.1): `hold` takes a lock on the slot, `sure` asks for it after 3 s of standstill, before playing or saving. The last tap or key (0.84.0) made meanwhile waits in `tapped` and counts once the answer is there (`answered`). Opened in the same moment, one plays on (0.94.0): less than `JUST` 5 s after it took the slot, `written` asks whose it is before it stops, and opens the slot once more. Tests: `tabs`.

## Known and Met, how they work (moved from the handover, 0.105.0)
- **Known, Met, a story in each turning** (0.97.0): `KNOWN`, `MET`, `insideOf` in `story.js`, `knownHtml`, `metHtml`, `logPage` in `app.js`. **A new story that opens or answers a question gets its place in `KNOWN`.** A story with `in` is written to the normal game's log too (`tell`). The first five turnings have two more (0.117.0), `_mind` and `_ret`: `insideOf` takes the part and the moment; each only while it is true in there, else at home after the win. `S.land.looks` (bits by `LOOK_IDS`), `S.site.q`, `DUSK_MS`. Tests: `knownMet`; numbers: `measured.md`.

## Automation in one tab (0.106.0), and lines moved from the handover with it
- Orbit, hours, 0.105.0 / 0.106.0: always open 6.16 / 6.28, by herself 5.57 / 5.62, visits of 10 minutes 13.13 / 13.13, of 3 minutes 25.12 / 25.12. Without holding the weak places back always open took 6.76. In a new game 28 to 30 of about 31 automation levels are bought before the first Eddy, so the buyer mostly serves older saves: 20 levels within a minute.
- Points that come a few at a time feed the dearest place: `v6-outgrown` after an hour 47 in the Contested Boughs, 38 in most others; `roadmap.md`.
- **The five goals of 0.35.0** end with the time through that was under way. Their rules: `measured.md`. Every way to spend asks `S.lock`; last levels come from `topLv`.
- `sapMult` stops at 1e300 (of its unit, see the larger unit below), what a number holds.
- Her wood hangs on the length of her best sap alone (`logSap`), so a player far ahead can't skip the ground.
- **A site from before 0.100.0** took two steps a second: `twoSteps` halves what is under way on loading, by `by`.
- **The Thorns never lose and nothing built is lost.** Sharing them out evenly is never beaten by any changing by hand (measured).

## The Eddy by order (moved from the handover, 0.107.0)
- **By order in orbit** (0.95.0, owner's pick): `S.eddyBy` (0 Never, 3, 6, 10 steps past `S.buds`), `orderOpen`, `orderOn`; `placeAll` then places core memories and footholds. It starts at Never and is home's alone: ask `mainOf` in a turning. **Tessaly's buildings plant themselves** from the second year on (since 0.109.0 once the site was whole): `siteAutoOpen`, `S.autoSite` (on), `plantsSelf`. Tests: `orders`; numbers: `measured.md`.

## Everything by order (0.108.0)
Hours before / now. Scripts and notes: `by-order/` in the shared folder.
- Always open: Ember Crown 3.04 / 2.92, orbit by hand 6.99 / 6.68, returns by themselves 5.63 / 6.15. With the roots laid anew by hand whenever one opens: 2.28 and 4.73.
- Visits of 10 minutes every 3 h, average of five starts: at all hours 13.1 / 15.5, by day only (8:00 to 23:00) 19.7 / 24.05; from 8:00 13.13 / 25.07, from 17:00 19.13 / 22.05, from 22:00 22.13 / 25.05. Four times through in place of three, one more night. Visits of 3 minutes from 8:00: 25.12 / 28.07.
- Turnings with the roots laid anew: `gardens1` 4.18, `grafts1` 4.72, `roots1` 5.73, `gardens2` 5.34, `gardens3` 12.52, pairs 4.12 to 5.78, `all1` 4.93, `all2` 7.11, `all3` 9.02, `bark3` 4.63, `grafts3` 4.88, `mind3` 4.55. Without: `gardens2` 11.1, `gardens3` 23.6.
- The site on Tessaly whole after 7.05 h before, 7.07 with the dearest building first, 7.53 with the dearest foothold first too.
- No turning ends by itself in 48 h without hands (7 did before): its automations have to be bought first.
- The save grows by 58 to 246 bytes.

## Everything runs on by itself (0.110.0)
Hours before / now; scripts and notes: `order-balance/` in the shared folder; options with every part: https://claude.ai/artifact/KKXQytZPq8m212doBPzB9M.
- Visits by day, 24 starts: 22.41 / 18.40, 1,256 / 1,092 taps; five starts 24.05 / 19.75. K-7s alone 18.8, roots alone 22.15 at best. Selling the K-7 automation after the first Eddy: 22.49.
- Always open: Ember Crown 2.90 / 2.86, orbit 6.12 / 5.43. Laid anew by hand each time a root opens 4.72 / 4.68: 0.72 h of that lies before the first return, where no automation is for sale.
- New roots woven into the order in place of laying all anew: orbit 5.87, six turnings 6.16.
- Turnings without a hand: `gardens1` 5.13 / 4.00, `gardens2` 6.45 / 4.35, `grafts1` 5.72 / 4.78, `roots1` 6.78 / 6.37, `all1` 6.15 / 4.95, `mind3` 10.44 / 9.09, `all2` 8.58 / 7.25, `all3` 9.79 / 9.49, `bark3` 10.60 / 7.84, `barkmind` 7.85 / 6.01.
- Core memories after 24 h in four late saves (`v6-ninth`, `v6-outgrown`, `v6-plumb`, `v7-sum`): 454.1, 439.5, 460.7, 457.5 / 449.8, 449.8, 455.6, 455.0 powers of ten.
- Why `rootNew` asks for the first time a root is open: a root left out by hand would otherwise set off a new order at every pulse. So it goes by `S.coreSec` alone, the furthest section of earlier times through. Kept from the save alone: a note held only in memory was lost on loading, and the game played on differently (cold review).

## Rows that pay as they go, homes in five rows (0.118.0)
Hours until the site is whole, one run each from orbit; scripts: `tessaly-rows/`, `roadmap-2027-01-01/` in the shared folder.
| | Always open | 10 min every 3 h from 8:00 | from 17:00 |
|---|---|---|---|
| 0.117.0 | 9.8 | 38.5 | 44.5 |
| rows that pay as they go | 9.7 | 32.5 | 40.0 |
| and homes at 2% (built) | 8.5 | 32.0 | 39.9 |
| and homes at 5% | 7.2 | 31.4 | 39.8 |
- `plantWant` runs each second before what plants itself, also with automatic buying off. Where the kinds plant themselves (`plantsSelf`) `rowOf` asks for material for the first, or every button would stay lit.

## Tessaly by hand (0.109.0)
Hours until the site is whole and plantings by hand, from the first landing, one run each; visits from 8:00 to 23:00. Scripts: `tessaly-by-hand/` in the shared folder.
| | Always open | 10 min every 3 h | 3 min every 3 h | 2 min every hour |
|---|---|---|---|---|
| 0.108.0 | 9.9 h, 20 | 11.9 h, 20 | 14.9 h, 20 | |
| attuned kinds still by themselves | 9.9 h, 35 | 12.9 h, 35 | | 11.7 h, 35 |
| one seed at a time | 9.8 h, 350 | 60.3 h, 350 | 180.2 h, 350 | 76.2 h, 350 |
| rows of 5 | 9.9 h, 326 | 36.9 h, 102 | 78.9 h, 98 | 32.3 h, 100 |
| **rows of 10** | 9.8 h, 326 | 38.5 h, 84 | 59.5 h, 72 | 29.0 h, 87 |

Of each kind one grows at a time, so without rows a closed game grows at most one of each. Once whole, the automation builds the site anew in 1.1 to 1.2 h, until the core keeps it.
`wholeOnce` asks the Ship log: `S.land.best` counts buildings alone, so 20 of 20 can stand with fights left. `leaveSite` writes `whole` into the log when a site finished in time away goes before the story was told.
