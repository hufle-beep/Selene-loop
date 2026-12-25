# Changelog

Newest first. Past 20,000 bytes the oldest entries move word for word to `changelog-2.md`.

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
