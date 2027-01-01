# Finished steps, moved here word for word from the roadmap

The roadmap as it stood at 0.64.0, moved on 2026-12-27 when every open item got a new place (owner's pick). What is open stands in `roadmap.md` alone: a line here that calls something open is history. New versions are added at the top of the list under "Done since".

## Tessaly, built with fewer waits (0.118.0, 2027-01-01)
Pick "A. Tessaly, both parts (P1 + P2)". Not picked: 5% a home, rows alone, texts for the other 18 turnings, straight to the colonists. As it stood in the roadmap:

**10b. Tessaly, built with fewer waits.** First, because it is the largest gain measured and the colonists move into these homes. Hours until the site is whole: always open / visits of 10 minutes from 8:00 / from 17:00, one run each on 0.117.0, `roadmap-2027-01-01/`:
- Today 9.8 / 38.5 / 44.5. **Rows that pay as they go** (a started row takes its seeds as material comes in; needs a new entry in the save) 9.8 / 32.5 / 40.0.
- **X4, homes in five rows,** each with a name, a line and one thing it helps: 2% a home 8.6 / 38.0 / 44.1, 5% 7.6 / 34.4 / 43.6. Both together: 8.5 / 32.0 / 39.9 at 2%, 7.2 / 31.4 / 39.8 at 5%.
- To look at beside it, not measured: **X8** K-7s at work and finished homes seen in the picture, **X7** one slow tree that gives nothing.

## More stories in the first five stray turnings (0.117.0, 2027-01-01)
Pick "B" (part X3a). As it stood in the roadmap: "**X3, texts of their own for the turnings:** two more in each of the first five (10 texts): the longest stretch without one falls from 10.1 to 5.9 h. In all 23 (46 texts): 5.5 to 4.1 h on average." Not picked: texts for all 23, homes in rows.

## Copy reminder and pinned feat (0.116.0, 2026-12-31)
Pick "A. Copy reminder and pinned feat" of the new ideas X1 to X4 (parts X1a, X1b, X2a). Not picked: pinning an upgrade (the automations buy most of them), the time beside the pin (3 to 5 s of computing at each look ahead); texts for the turnings and homes in rows stay in the roadmap.

## Automations earned once in the stray turnings (0.115.0, 2026-12-31)
Pick "A. Earn them once" of https://claude.ai/artifact/KrMtDE6ctqQPuVk76gdRE2 (part T5). Not picked: always there (134 h for all 23 turnings), they buy themselves (239 h), as it was (277 h), Tessaly's rows that pay as they go, and the ideas X1 to X14 there.

## Music for each act (0.114.0, 2026-12-31)
Pick "1. Place first, then in turn" of https://claude.ai/artifact/F61qf2nLyUnPHvibEyLSo3; not picked: changing only in the pauses, always the tune of the place, simply in turn. As it stood in the roadmap:

- **Music for each act** (owner, 2026-12-31): six tracks for Acts II and III picked by ear, take 1 of each (`_s22`), https://claude.ai/artifact/EGQ9ZZtxHcMGMNuRiRVuxg; 1.6 MB a track, files and notes in `music-acts/`. How they play is open, options first; a push of its own.

## Doubles out of the tests (still 0.113.0, 2026-12-31)
Owner: "it's nonsense to wait two hours for a change that takes 5 minutes", then "Just eliminate redundancy". What went and what covers it: `changelog.md`.

## The landing pop-up (0.112.0, 2026-12-31)
The owner: "for the next push, Tessaly has to be started manually, as I click on the first building to be placed. It waits until then. The forest doesn't start either. Or you could make a popup, asking about Landing, and if the landing is confirmed, then the game part starts. yes, do it the second way. Also check what you can combine/push together with it." Pick: "A+B+C+G: always ask", also once the site has been whole. Not picked: landing by herself from then on (with the Eddy on order and nobody there 99% of 24 h on the ground, now 0%), a switch of its own for it, the forest waiting for the hearth tree too.

## Small repairs (0.111.0, 2026-12-31)
Pick "1. All real repairs" of https://claude.ai/artifact/Um7sp7dpTL76fxVK8jgGqp. What is left stands in the roadmap. As it stood there:

- **The goal bar on Tessaly** (cold review of 0.109.0; so in year one before): while rows grow and nothing waits for a tap it reads "More than 6 hours away", without saying that the year needs a hand.
- **Free speeds with automatic buying off:** the goal line and a question still speak of stored time; beginning a stray turning sets the speed to 1× without a word, as stored time does.
- **The speeds over the count of rings at 900 px** (older than 0.104.0): on a window about that wide the unfolded speeds cover the end of "98 of 109 rings"; folded, as they are since 0.105.0, they don't. Moving them lower does not cure it.
- **Time away takes 10 to 45% longer to work out** in late saves since 0.103.0 (6 h: 2.6 to 3.7 s at most, one run each on a busy machine).
- **A safety copy of a later version** counts as made at an unknown time (`read`), so with a damaged slot an older good copy goes before it, and the timed copies push it out in the hours after. It takes a game that went back to an older build and a damaged save at once.
- **Shaky browser checks, the cause:** `watching` (a husk is spent by itself), `farStop` and `pause` (once on 2026-12-31, her picture at 1,280 px). `autos` and `panels` should be cured with 2026-12-31. Since 2026-12-31 the line SEEN in GitHub's log says what the page showed; read those first. It can be the game. `pause` also: "her picture stands still at 390 m" (once in four full runs of 0.109.0, green alone).
- **Planted faults** in the rest of `js/app.js`, outside the part that keeps saves: 2,044 places, about 36 s each. None tried yet.

## After the new automation (0.110.0, 2026-12-31)
Pick "1. Everything runs on by itself" of https://claude.ai/artifact/KKXQytZPq8m212doBPzB9M. As it stood in the roadmap:

Together in one push (owner, 2026-12-31), before what the playthrough brings:
- **Visits by day only take longer to orbit** since 0.108.0: 24.05 h on average in place of 19.7, four times through the Eddy in place of three. An order ends where the last life ended, and what lies past it waits for the next visit.
- **A new root goes to the end of the order.** Laying all roots anew by hand whenever one opens is quicker (Ember Crown 2.3 h in place of 2.9; turnings up to 1.8 times as quick), which pays for hand play.
- **The K-7 automation before the first Eddy** has no order to follow and does nothing; it is sold there all the same, and says so.
- **Core memories that come a few at a time** (in orbit, late saves) always go to the dearest place that can be paid, because every pulse begins a new round: after an hour one save stood at 47 in the Contested Boughs and 38 in most others. In 8 hours three late saves got 3 to 8 powers of ten further than before and one fell 11 behind. A round that goes on where it stopped would keep them even.

## Tessaly by hand first (0.109.0, 2026-12-31)
Pick "A. By hand, in rows of up to 10" of https://claude.ai/artifact/FfQTSbWYXMUi4q2rdPnNps. As it stood in the roadmap:

- **Tessaly by hand first:** "I'm considering changes to Tessaly. I think no automation until The site has been built fully once, the full 5 years cycle. put that in the next push." Nothing is analysed yet. Today: a kind plants itself once five of it stand (`ATTUNE`), every kind from the second year on (`S.autoSite`), the guard fights by itself, and from 0.108.0 on the dearest goes first. To settle: what counts as automation there, and what a site under way or a finished one from before keeps.

## Checks and upkeep (still 0.108.0, 2026-12-31)
Asked for: "Assign and consolidate the dangling items. Delete the old branches and update the GitHub building tools as the next step, along with the checks and upkeep steps, since they will speed up the further progress of the project." Pick: "1. All six parts". The list of every open and loose item was shown before it, as asked on 2026-12-30. As it stood in the roadmap:

- **Faults no test notices:** 23 of the 154 places 0.103.0 changed in the rules, by the rules and save tests, and none of them by the 19 shorter bot runs (2026-12-30). One of them, in line 795 of 0.103.0, got past every test: whether a study that is partly paid counts as affordable. Not looked at yet: which are harmless and which need a test. The list: `test-suite/r154.txt` in the shared folder.
- **GitHub's longest machine** takes 371 s, 234 of them for the group `turning`; split, it would end sooner.
- **Browser checks that fail now and then on GitHub's slower machines** (2026-12-30): seen once each in the last runs: `panels` (320 px, the panel of the pulse), `survive` (a deleted save is written again), `farStop` (automatic buying off, the Eddy waits). All pass here. The second try covers them; the causes in the checks are not looked for yet.
- **The finished branches** `claude/project-thread-*` on GitHub, 101 on 2026-12-29, all contained in `main`: deleting them needs the owner's word, at any time; `main` and the fallback branches stay.

## Everything by order (0.108.0, 2026-12-30)
Pick "1. Everything, as you wrote it" of https://claude.ai/artifact/Xd5SbpELbqWnzcqQphK22c, "Version A of both" for the stories. As it stood in the roadmap:

Nothing is analysed yet; numbers first. The owner can still split it.
- **Order in place of numbers, holding a button, husks and Tessaly:** "for the next push, some things. the roots distribution. Erase the option to distribute the m automatically, evenly. Only the last times order is an option. stops when the last life's distribution stopped. Not by the numbers, by the order, meaning not the numbers reached are stored, but the orders they have been placed in. one per pulse, up to 5 per pulse like the others. Same for the K-7s. Also allow placement and removal of multiple at one time, by holding the button down. For both roots and K-7s. K-7's logic exactly the same as roots. For the husks also the same order of buying from most expensive to least expensive, one at a turn, amount increasing. Same for the guard and everything on Tessaly too, that is automated"
- **Automations in stray turnings:** "the unlock system of the automations seems the be the old one, in challenges. that is a bug. it should be the same as in the main game. put that in the third push from now on". And later the same day: "one more change... the autobuyers have to be earned again in challanges, every time. The rewards for the completed challenges stay, autobuyers don't. Also for the next push." Today each section in a turning opens the switch of the one before it (`switchesOpen`, `BRINGS`), nothing is bought there, and turnings won bring some switches along. It touches how long every turning takes.

- **Two older Eddy stories anew** (owner, "Rewrite them next push"): "The same pod" (`again`) and "Turned at the edge" (`back0`) tell of K-7s that are gone. Since 0.107.0 these stay from the 5th time that counts, and she goes through four times before orbit, so new games no longer meet the two. Fable writes both for K-7s that stayed; a first look before they go in.
- **Turnings say "on or off as at home"** of a switch whose automation was never bought at home; there it starts on.

## One page each time, and the credits (0.107.0, 2026-12-30)
Pick "1. One page each time" of https://claude.ai/artifact/XbW28YKB7akZq5JnNuCpdB, then "From the 1st, everywhere, as today" for the kindling codes and credits "A, one paragraph". As it stood in the roadmap:

- **What the Eddy keeps for good:** "can the order of Eddy permanent unlocks also be revised and expanded to eventually contain all submenus, in order of their first unlocking? put it in after the next push."
- **The credits:** "for that push also, rewrite the credits. Remove the reference to my other projects, and include Antimatter Dimensions and Idling to Rule the gods as the inspiration for the challenge system." The new wording needs a first look.

## Every automation in one place, and the chart on Tessaly (0.106.0, 2026-12-30)
Pick "2. After the Eddy, weak held back" of https://claude.ai/artifact/NBBLGdQkFeDGuR9bpRSvJZ. As it stood in the roadmap:

All of it in one push; nothing is analysed yet.
- **Automations that buy themselves:** "A new automation option. Automate the buying of automations, after first travelling back through the Eddy."
- **The chart moves to Tessaly:** "the chart should also be moved to the Tessaly screen, like a submenu, like the automations and the grafts. So the Tessaly menu opens with the charts, then after the landing happens, the building screen opens. Move it out from the Warden page. Fold it in to the same push as the automation automator"
- **The Eddy's points share themselves out:** "also to this next push, the automation of sharing out the points of the Eddy. Same logic. Most expensive to least expensive, once then repeat. Like with the grafts."
- **One place for every automation:** "also move every automation option from everywhere under the same automation tab, please."

## Studies like a library (0.105.0, 2026-12-30)
Pick "1. The full library" of https://claude.ai/artifact/EEedWqPE8Hh8Jx5SSDDcev. As it stood in the roadmap:

Asked for (owner, 2026-12-30), after Pause and the analysis of the checks; options first. The owner's words: "For studies. Before automation, once a level is done and resaerched, research stops. points continue to accumulate, but they aren't spent." "I also want a redesign, something similar to Cifi and not the node design for that. more like a library, like Cifi, but with the theme preserve ofc." The owner's picture of CIFI: `studies-library/` in the shared folder.

## Pause stands still (0.104.0, 2026-12-30)
As it stood in the roadmap:

Picked (owner, 2026-12-30): "Stands still, time is stored". Pause always has its own button. Everything stops until the next tap, and the time that passes goes into the store, up to 48 h; also while stored time is used at once: that stops, and the rest is kept. Today Pause only sets 1x, and with no stored time it is gone. Measured: a seventh button of 44 px fits at 360 and 390 px, at 320 the buttons get narrower; `S.pace` 0 needs no new save version, older builds read it as 1. Text and look: first look before the push.

## Phone and sound, first part (0.101.0, 2026-12-30)
Pick "2. Rest and one beat" of https://claude.ai/artifact/LbezVKvFR8yKQXWZuFuNtt. As the step stood in the roadmap; what is still open there keeps its place:

**Step 10.** Phone and sound
Third push, with its own options. Own refresh rate waits for the owner's test on the phone.
- **Own refresh rate** (Q34). **A switch for each sound:** seven more, over 400 px in Settings; two, for feats and stories, cover 70%. **Music for each act:** 1.6 MB a track, made on the owner's computer. **Music that changes with the game:** not looked at yet.
- **Android 16 and the back button:** once the app names `targetSdk` 36, Android stops asking it at Back (`onBackPressed`), so that step needs the newer way. A test holds the number until then.

## The checks (still 0.100.0, 2026-12-30)
Pick "1. Quick test and browser on GitHub" of https://claude.ai/artifact/6NcF7zyA6odjThDYk3TEH1. As it stood in the roadmap:
Second push of the pick "1. Tempo, the Eddy's switch, time away and the button"; it starts with its own options.
- **Planted faults** in the part of `js/app.js` that keeps saves: about 160 to 180 of 227 places left, nearer 4 hours than 2.5. A sample of 20 on 0.99.0: 17 caught, three of them only because the check hung; missed: line 161 (which of two equally old copies), 166 (a slot that can't be left), 265 (a word in the table of two saves).
- **The browser checks on GitHub:** a pull request would wait about 4 to 5 minutes (estimate).

## Loose ends B2 to B6 (0.99.0, 2026-12-29)
Pick "1. All small repairs in one push" of https://claude.ai/artifact/BozVUjG1f42shoss6JXAFW. As it stood in the roadmap:
- **B2, Sparse wood:** New bark and Nurse logs stop at level 15 for the last 20 minutes, while the help says they have no last level.
- **B3, What is new** names late turnings to a player who has just reached orbit.
- **B4, a turning cut on loading** counts K-7s already heard at the listening roots as new until the next return (since 0.77.0, only after Move all; from the review, not played).
- **B5, after a second landing** "Known to the place" can stand under the wrong year of Tessaly (from the code, that one story alone).
- **B6, the part of `js/app.js` that keeps saves:** one gap in its tests is known, choosing a safety copy for a save that can't be opened. The other places without a planted fault (162 of 198 with it, about 2 h 20 min) come before step 12.
**What came of it:** B2, B3 and B4 repaired. B5 can't happen: the fifth building of a kind always stands in a first year; a test holds it. B6: the known gap has its check; the other places are in the roadmap, step 12.

## The order "Groundwork, then new play", until 0.98.0 (2026-12-29)
Word for word as it stood before the owner's pick "1. Loose ends, colonists, Act IV" of https://claude.ai/artifact/23Lir4341RaoxFdvYPRCfL. What is open there stands in `roadmap.md`, with its new place.

Last updated: 2026-12-29 (0.98.0, steps 1 to 9 done). **The game runs at double speed for now: see the end of this page.** Finished steps: `roadmap-done.md`. **Order (owner, 2026-12-29):** "Groundwork, then new play": every find from other games that has something in today's game to stand on comes before the colonists wake; the rest stay as ideas. **Nothing is closed for lack of a gain today:** what a find brings now and what it brings later both count, and one not picked at its step goes to the ideas. The shape of Act IV is open (owner). Gain now and later of every find: https://claude.ai/artifact/WyWXawvp2mJmaFQhzPa8J2; scripts: `roadmap-sorted/` in the shared folder. The order before: `roadmap-done.md`. Every step starts with its own options and is built only after a pick. Numbers older than the build of the day are measured again first.

### Before the colonists wake
In orbit, with every switch on, the old pages stand still (0.91.0, 72 h at home): every upgrade of the Bark, studies and memory with a last level is full on arrival, only New bark, The remainder and All hands still rise, 1.4 billion husks lie unused, and the Watch has no fight left. Both stay so until Act IV (owner, 2026-12-29).

#### 1. Log, words and small repairs
Done with 0.92.0; what was not picked is under the ideas.

#### 2. Numbers and forecasts
Done with 0.93.0; what was not picked is under the ideas.

#### 3. Tools for building
Done with 0.94.0; what was not picked is under the ideas.

#### 4. WARDEN's orders
Done with 0.95.0; what was not picked is under the ideas.

#### 5. The Watch gets work again
Closed without a build (owner, 2026-12-29): the Watch stops once the hive is loose. Its finds wait for Act IV, under the ideas.

#### 6. Old pages grow again
Closed without a build (owner, 2026-12-29): Selene stops growing here, and grows again in Act IV. Its finds wait there, under the ideas.

#### 7. Every passage different
Done with 0.96.0; what was not picked is under the ideas.

#### 8. Story, and what is known
Done with 0.97.0; what was not picked is under the ideas.

#### 9. Balance
Done with 0.98.0; what was not picked is under the ideas.

#### 10. Phone and sound
Can come at any time, once the owner's test on the phone is done.
- **Own refresh rate** (Q34). **A switch for each sound:** seven more, over 400 px in Settings; two, for feats and stories, cover 70%. **Music for each act:** 1.6 MB a track, made on the owner's computer.
- **Android 16 and the back button:** once the app names `targetSdk` 36, Android stops asking it at Back (`onBackPressed`), so that step needs the newer way. A test holds the number until then.

### The colonists wake, then Act IV
Act III so far (0.60.0 to 0.62.0): owner's pick "One site, five years"; plan: https://claude.ai/artifact/3fkZ3uUeXBjrXBD762PfMj; the owner's words: `act3-plan/owner-ideas.md` in the shared folder. The voyage's 480 years are used up at Tessaly, and all 3,112 sleep until everything stands (owner, 2026-12-26).

#### 11. The colonists wake
Four options are measured and not picked (0.91.0): https://claude.ai/artifact/J5qH9f9tjaEM53sMZXKLKL; scripts: `colonists-wake/`. Their hours are measured again after step 9. A page of their own fits on the ground's bar.

#### 12. Act IV
Its shape is the owner's to decide. What the owner has said so far:
- **Farming the Eddy, for later chapters (owner, 2026-12-23; the owner decides the structure of Act III first):** once the colony stands, Selene farms the Eddy and grows into its mothership and warship. Its bonuses: more levels to unlock in every upgrade category, one more growth, and maybe a category for weapon systems and a starfighter bay. Husk upgrades should also reach the growths somehow, maybe through a central node that makes everything else more efficient (Act III).
- **Sap past 1.3e600 first:** it needs a new save version. The ceiling matters only with all 23 turnings won, after about five days at home (0.63.0).
- To look at there: depths with a rule each, the hull with places for weapons, patrols, standing orders for WARDEN.
- **The trial of 2026-12-24:** eight depths, each harder than the last. The easiest setting mapped all in 1.6 h, a harder one took 44 h (0.29.3, always open); the next try lies between. Numbers and scripts: `act3-structure/`.
- **For Act III or a later story (owner, 2026-12-23, to be worked out later):** the boarders live in the Eddy, their home system is in it. They are powerful, but cannot leave it and know nothing of the wider universe. If its source were neutralised, or if they overcame its effect, maybe by learning from Selene to use the resets, they would be a massive threat. One way it could happen: Selene is sent back into the Eddy to farm the boarders and use its nature. She has mapped it and does not necessarily start over, and some of them follow her out into the universe.
- **Planned as a story beat of Act IV (owner, 2026-12-29):** the boarders are confined to the Eddy and cannot leave it, until they follow Selene out and finally learn of the wider universe.
- **Planned as a point or story beat of Act IV (owner, 2026-12-29):** Selene stops growing until then. The awakened colonists devise ways to let her grow bigger, into a warship or mother ship, or grow others based on her. The exact shape is not decided.
- The boarders can't leave the Eddy, and the anomaly on the chart of the system is unexplained (0.54.0).
- To look at there: traits, warnings, regions to guard.
- **To settle there:** an early idea of the owner's (2026-12-23) had invaders reach the planet from a direction the Eddy does not touch. Later the same day the owner decided that boarders can't leave the Eddy.

### Ideas, and what each waits for
Kept, tied to no act (owner, 2026-12-29). One comes forward as soon as what it waits for is there.
- **Awake colonists:** a wonder (N53), rules of the house (N41; as measured one rule is always right), pacts (N42), mood of the crew (N62), a plan for the day (Q39), a market (N64).
- **Trips deeper into the Eddy:** W2, W5, W7, W18, W26, W30, W35, faster until she is where she was (N30), the faster passage pays more (N32).
- **A ship with weapons:** W3, W10, W16, W19, W20, W27, merging (N39).
- **The boarders who follow her out, in Act IV** (measured for step 5 on 0.95.0, https://claude.ai/artifact/P8iTpdDf3VwPR6tEeon6DM): **traits** (N8), **stances** (N9), **a warning before a heavy blow** (N10), **preparing for a fight** (N11), **a foe met often is easier** (N12), **a gentler fall** (N13), **patrols with the result known** (N14), **falling teaches** (N48), **a passage without a fall** (N71), **a place gives two things** (W14). No patrols and no remembered fights before that (owner).
- **Selene grows again, in Act IV** (measured for step 6 on 0.95.0, https://claude.ai/artifact/4DMzbkPCXwoFqaGNXKZKGj): **old sections open again** (N18: a second ring of levels in the old bowls was the only part that kept the pages busy), **growth with two keys** (N19), **sap, deadwood and echoes combined** (N20), **lasting copies of a slot** (N72), **a board of memories** (N15), **companions who remember** (N22), **a slot board for gifts** (N27), **powers with a store** (N26), **working modes** of the fire (N40), **growth by strangeness** (N49), **a trait that never starts over** (N50), **a bonus for breadth** (N70), **husks for every page, with a centre** (W17; the owner’s pick of 2026-12-24, `husks-selene/`; needs fights that bring husks). Every painted place in the menus is taken: new upgrades need new pictures.
- **Passages, not picked at step 7** (measured on 0.95.0, https://claude.ai/artifact/2QVtJnhkv4HHkTZSHUfYDS): **weather of the current** (N43, can follow the strengths), **a relic of the last voyage** (N36) and **planting for the next passage** (N35), **compost** (N37), **pairs where one closes the other** (N16), **free new order at each reset** (N17), **goals from a small list** (N54), **hard feats in one passage** (N4), **hints that open with time** (N68). Open, options later: several strengths at once, a strength for the trips in orbit, colours for turnings with several parts struck, changing the strength for turnings that begin by themselves without starting one by hand.
- **Stories, not picked at step 8** (measured on 0.96.0, https://claude.ai/artifact/KjE2fFpxZab5rBxvM6EHHr): **old moments told again** (V1: 1,238 entries in the turnings are word for word those from home), **her own chronicle** (V8: most of it is the table on the Eddy’s page; all 134 passages would add 17,400 characters to the save), **meanwhile, elsewhere** (V6: year 120 alone is safe to tell), **a choice that asks nothing** (V12: with the colonists). **What the likeness means** stays open (owner); L2, that Selene does it too, is the next step whenever one is wanted. Open, options later: stories while she waits in orbit with every turning won.
- **Foes beyond the Watch:** W4, W6, W8, W11, W15, W21-W23, W28, W34.
- **The end of the story:** W9, W24, W25, W31, W32.
- **More kinds of lasting points:** N31. **A choice that can block a goal:** a warning before it (Q27).
- **A form without hand play:** N33 and N34 if WARDEN tends them, N46 if it spares time away, unspent points (N52), rare finds in a fixed order (N55), side games (N57), one of five events (N60).
- **The owner's word:** what closed things ask for (Q22). **Other players in a browser:** keyboard shortcuts (Q36). **Many layouts:** own notes (Q38).
- **The next new kind of work:** names that change with mastery (V9): 39 names, up to 93 places in other texts would follow (0.91.0). **New marks, from WARDEN's orders or the colonists:** a line at a crossing (V7): with today's marks, 13 lines leave the longest silence at 1.9 h.
- **Stories that repeat:** one line for all stray turnings (part of Q31): 1,062 px once all are won.
- **After a second landing** a story first told in its second year stands under "Tessaly, year 1": the log does not know better (0.92.0, seen in the review, not played).
- **The calendar of a trip:** its steps beside the last and the quickest trip (Q33, W33). Needs a new save version, 4 to 39% more save (0.92.0). Not part of step 7.
- **The Watch foretold:** the result of a fight known beforehand (right in 29 of 30 moments, 0.92.0), difficulty in words (Q30), the weakest point before a big step (Q14). With at most one fall on the way to orbit there is little to warn of; to look at again in Act IV.
- **The same page before every reset** (Q5): one form for the three questions. **A list for husks** (rest of Q10).
- **The browser’s Back button** is named in “What is new” of 0.92.0 also in the Android app, where that line means nothing. Open, options later.
- **Tools not picked at step 3** (0.94.0): **48 hours away** worked out in 15.5 s in place of 22.4, tried, changes the rules' code; **faults in the part that keeps saves**, 162 of 198 places left, about 2 h 20 min, one gap known (choosing a safety copy for a save that can't be opened); **the browser checks on GitHub**, a pull request would wait about 4 to 5 minutes, worked out.
- **Orders not picked at step 4** (measured on 0.94.0, always open orbit 4.90 h): **kept layouts** (Q6), 12 for Roots 4.85 to 6.15 h, 13 for K-7s 4.74 to 5.39 h, nothing with visits; in the core three times the weight on sap and twice on Everything gives 1e285 sap after a day in orbit in place of 1e275; fits ship weapons. **Something to save for** (Q16): none of 26 upgrades held first helps. **Take back the last choice** (Q23): missing for memories, the Bark, core memories, footholds and the landing. **A trial copy** (Q24): 12 h ahead take 6.4 s. **Hands for WARDEN** (N24): one hand, orbit 4.37 to 4.82 h, fits the awake colonists. **Routes that play again** (N47): 5.65 h for Roots, 4.89 for K-7s. **The Eddy’s order given ahead:** orbit with visits 5.57 h in place of 6.87 or 12.85, but the game would name the Eddy early.
- **Balance, not picked at step 9** (measured on 0.97.0, https://claude.ai/artifact/K11uCDpGUWtBcEeXLe1Z4W): **Level decks that strengthen everything**, 1e284 sap in place of 1e275 after a day in orbit and 1e391 in place of 1e378 with every turning won; waits for Act IV with the rest of her growing. **The cheapest memory first:** all 23 turnings in 121.2 h in place of 122.2, orbit and sap the same. Open, options later: the third turning of Roots, Bark, Grafts and WARDEN takes 4.7 to 5.2 h, less than the second (6.4 to 7.3); five upgrades save less than a minute on the way to orbit (Level decks, Banked beds, Guarded coals, plates, salve).
- **Seen in the review of 0.98.0,** open, options later: in Sparse wood New bark and Nurse logs stop at level 15 for the last 20 minutes, while the help says they have no last level; a turning cut on loading counts K-7s that were already heard at the listening roots as new until the next return (since 0.77.0, only after Move all); the lines of What is new name late turnings to a player just in orbit.
- **Small ones, with little gain today:** headings inside the FAQ (35 of 39 questions move down), more stops in time away (nine gain 0.16 h), all lists on one page (1,803 to 2,029 px), a list for the fire (its page shows it), advice to return at once in orbit (one step of the fire at most).

## Done with 0.98.0 (2026-12-29)
Pick "1. Root beds and a rising end" of https://claude.ai/artifact/K11uCDpGUWtBcEeXLe1Z4W. Half the roots has settled by itself (6.6 to 7.1 h always open, with every strength), and listening roots filled 4 later gain nothing any more: both closed. As it stood in the roadmap:

### 9. Balance
- **The turnings got shorter with 0.96.0:** all 23 in 116 to 130 h in place of 133.6, by the strength chosen. The numbers below are from before.
- **Half the roots** takes 7.3 or 10.4 h, always open. **The pairs** fall from 4.6 to 2.3 h. **Level decks that strengthen everything:** 1e283 sap in place of 1e275 after a day at home.
- **The cheapest memory first,** in place of the dearest: two old saves 1.2 and 3.0 powers of ten further after 12 h, orbit at 6.23 h in place of 6.16; the 23 turnings not measured (0.90.0).
- **Listening roots filled 4 later:** alone all 23 turnings in 5.73 days in place of 5.84; together with 0.90.0 not measured.
- **Orbit without garden posts:** 16.2 h in place of 4.9, always open. Without the root beds alone it comes 7 minutes sooner (0.94.0): open, options later.

## Done with 0.97.0 (2026-12-29)
Pick "1. Known page, a story per turning" of https://claude.ai/artifact/KjE2fFpxZab5rBxvM6EHHr. As it stood in the roadmap:

### 8. Story, and what is known
- **What the likeness means:** the likeness of the wildlife to the boarders is an open question since 0.62.0. Also open: whether the forest comes again after the fifth year.
- **What is known, as a web** (V5), **pages of what was met** (Q28), **old moments told again** (V1), **no line twice** (V3), **WARDEN knows how often** (V4), **her own chronicle** (V8), **meanwhile, elsewhere** (V6), **crew with their own small stories** (V11: K-7s here, colonists after the waking), **a choice that asks nothing** (V12).

## Done with 0.96.0 (2026-12-29)
Pick "1. A strength for every turning" of https://claude.ai/artifact/2QVtJnhkv4HHkTZSHUfYDS. As it stood in the roadmap:

### 7. Every passage different
- **Weather of the current** (N43), **one question per passage** (N29), **choose a strength at birth** (N51), **goals from a small list** (N54), **planting for the next passage** (N35), **a relic of the last voyage** (N36), **compost** (N37), **pairs where one closes the other** (N16), **free new order at each reset** (N17), **hard feats in one passage** (N4), **hints that open with time** (N68), **another age, another look** (W29).

## Step 6 closed without a build, still 0.95.0 (2026-12-29)
Selene stops growing until Act IV (owner), after the options in https://claude.ai/artifact/4DMzbkPCXwoFqaGNXKZKGj. As it stood in the roadmap:

### 6. Old pages grow again
- **Old sections open again** (N18), **growth with two keys** (N19), **sap, deadwood and echoes combined** (N20), **lasting copies of a slot** (N72), **a board of memories** (N15), **companions who remember** (N22), **a slot board for gifts** (N27), **powers with a store** (N26), **working modes** of the fire (N40), **growth by strangeness** (N49), **a trait that never starts over** (N50), **a bonus for breadth** (N70).
- **Husks for every page, with a centre** (W17):
- **Waits for Act III: husks for all of Selene** (owner's pick, 2026-12-24; measurements in the shared folder, `husks-selene/`): a category for each tab and resource, with several levels each. Since 0.29.0 husks strengthen the Thorns alone until Tessaly, and the core holds what they gave Selene; upgrades for all of her would come after Tessaly.
- **Pictures first:** every painted place in the menus is taken, so new upgrades need new pictures, drawn on the owner's computer. Core memories that let an old upgrade work twice (N72) need none.
- Categories for pulse speed, K-7 growth, study points and echoes did almost nothing after Tessaly (0.29.3).

## Closed without a build, still 0.95.0 (2026-12-29)
Pick "Close step 5, keep finds for Act IV" (owner), after the options in https://claude.ai/artifact/P8iTpdDf3VwPR6tEeon6DM. As it stood in the roadmap:

### 5. The Watch gets work again
Table of all fights: `node tools/balance.js fights`. Today the switch is within 6% of the best of 66 ways to share husks (0.94.0).
- **Boarders with traits** (N8) first, the base for the others. **Three stances** (N9): alone no gain, orbit 0.23 h later with visits. **Warning before a heavy blow** (N10), **preparing for a fight** (N11), **a foe met often is easier** (N12), **a gentler fall** (N13), **patrols after the last ground** (N14), **falling teaches** (N48), **a passage without a fall** (N71), **a place gives two things** (W14).

## Done with 0.95.0 (2026-12-29)
Pick "1. The row, and the Eddy at a step you name" of https://claude.ai/artifact/QT1ki7vKZ9Fj6r8X1kX1xF, with the building opening in Tessaly's second year (owner). As it stood in the roadmap:

### 4. WARDEN's orders
- **Switches with a condition** (Q2), **kept layouts** (Q6), **something to save for** (Q16), **take back the last choice** (Q23), **a trial copy** (Q24), **a row of long works** (Q25: Tessaly's buildings), **several steps as one button** (Q26), **hands for WARDEN** (N24), **routes that play again** (N47).

## Done with 0.94.0 (2026-12-29)
Pick "1. The tables, and two repairs" of https://claude.ai/artifact/KiB4Jkf9QhFzfpHwN5qfdv. As it stood in the roadmap:

### 3. Tools for building
- **Table of all fights with all layouts** (U1; needed for step 5), **first times** (U2), **where the strength comes from** (U3), **without each system in turn** (U4): about 4 minutes in one command, scripts in `after-081/`. **Prices worked back from hours** (U6): not measured.
- **The browser checks on GitHub:** about 4 to 5 minutes on four machines, worked out and not tried; a pull request waits 2.4 to 3.9 today.
- **48 hours away worked out at once** take 21 s here (40 allowed), 22 to 52 on GitHub (80 allowed).
- **Two tabs opened in the same moment** both stop in 5 of 6 tries, never when 0.1 s apart. Nothing is lost.
- **Rare halts of the browser checks:** 2 of 189 group runs. A likely cause: `clear` in `browser.js` sees a pop-up that closes before the tap, and waits 30 s for it.
- **Faults not yet planted** in the part of `js/app.js` that keeps saves: 174 of 198 places.
- **`handover.md` is about 100 characters below its limit:** sections move to `measured.md`.

## Done with 0.93.0 (2026-12-29)
Pick "1. What comes, and why nothing happens" of https://claude.ai/artifact/PKnanKJJf5vdWF6pkWpxVc. "Moments missed" is closed: measured, none found. As it stood in the roadmap:

### 2. Numbers and forecasts
- **Each number explains itself** (Q10): the length of a pulse and its counts, husks, and the materials on Tessaly are left. **Idle hands say why** (Q19), **the same page before every reset** (Q5), **a calendar of the passage** (Q33) with **a shadow of the last trip** (W33), **difficulty in words** (Q30), **the weakest point before a big step** (Q14), **the result known beforehand** (W12).
- **Moments missed while away after orbit:** not measured.

## Done with 0.92.0 (2026-12-29)
Pick "A. Log, four words, all repairs" of https://claude.ai/artifact/Tmyr3KMuaSNMP8X4VopKF1. As it stood in the roadmap:

### 1. Log, words and small repairs
- **The log in filters and merged lines** (Q31): 80 stories are 39,311 px; a chapter would be 4,404 to 9,543. **Words with a note** (V10): core memories, footholds, attuned and boarders have no question of their own. **Own calendar** (W36): all 16 stories of the ground stand under year 480. **Names that change with mastery** (V9), **a line at a crossing** (V7).
- **The browser's Back button** leaves the game's page (seen on 0.91.0).
- **Keyboard focus** is lost when a tap draws the page anew (seen on Guard, 0.91.0).
- **Going back from Tessaly before orbit** leaves no waking in the log (0.88.0, not looked at again).
- **Closing the page right after a long standstill** skips the last save: at most about 15 s of taps (0.62.1).

## The order until 2026-12-29 (0.91.0)
Word for word as it stood before the owner's pick "Groundwork, then new play". Its step numbers are the old ones.

### Before the story goes on
#### 1. New things are seen
Done with 0.86.0 but for what the owner did not pick (numbers: https://claude.ai/artifact/Woo9T9WuY86nYHiC4T4oC6):
- **Chapters in the Ship log** (Q31): 80 stories are 39,311 px; a chapter would be 4,404 to 9,543.
- **Headings inside the FAQ:** 35 of 39 questions would move down.
- **One line about a word at a tap** (V10): the FAQ's search finds each of 13 words; four have no question of their own.
- **More stops in time away:** nine more gain 0.16 h.
- **What closed things ask for** (Q22): goes against the owner's wish that closed things stay out of sight.

#### 2. The app and the screen
Done with 0.87.0 but for what the owner did not pick (numbers: https://claude.ai/artifact/RLuVbPpS2UMEikbGfwHbWV):
- **A choice between smooth and saving** (Q34): waits for the battery test on the owner's phone.
- **A switch for each sound:** seven more switches; with the choice above Settings gets over 400 px longer.
- **Android 16 and the back button:** once the app names Android 16 (`targetSdk` 36) as its own, Android stops asking it at Back (`onBackPressed`), so that step needs the newer way. A test holds the number until then.

#### 3. Story and advice, the rest
Done with 0.88.0 but for what the owner did not pick (numbers: https://claude.ai/artifact/T9xhWwsAdYWzUswUubLdsS):
- **Advice to return at once in orbit too:** when to return hardly matters there; the fire differs by one step at most after 24 h, whatever is done.
- **Moments missed while away after orbit** are not measured. They are noted in time away like all others.

#### 4. The other numbers explained
Done with 0.89.0 but for what the owner did not pick (numbers: https://claude.ai/artifact/AzePXD8ZuLufwBP7Lrejr4):
- **A list for the fire:** the Ember page already shows all its sources.
- **All lists on one page:** 1,803 to 2,029 px, about two and a half screens.
- **What is behind the length of a pulse and its counts, husks, and the materials on Tessaly:** not measured, open, options later.

#### 5. Upgrades after orbit
Done with 0.90.0 but for what the owner did not pick (numbers: https://claude.ai/artifact/T127TSA6p95WsESDrhLGJq):
- **Level decks that strengthen everything:** a day at home would reach 1e283 sap in place of 1e275.
- **The pairs** take less from one to the next, 4.6 to 2.3 h: open, options later.
- **Half the roots,** the second turning, takes 7.3 or 10.4 h, always open, depending on when she goes through the Eddy (7.8 until 0.89.0): open, options later.

#### 6. Checks before the next big save change
Done with 0.91.0 but for what the owner did not pick (numbers: https://claude.ai/artifact/4hXZWc3JNisyqBxFYxQL5v):
- **The browser checks on GitHub:** about 4 to 5 minutes on four machines, worked out and not tried; a pull request waits 2.4 to 3.9 today.
- **One command for the balance tables,** first times and idle upgrades: about 4 minutes. The scripts lie in `after-081/` in the shared folder.
- **Prices worked back from hours:** not measured, open, options later.
- **48 hours away worked out at once** take 21 s here (40 allowed), 22 to 52 on GitHub (80 allowed).
- **Two tabs opened in the same moment** both stop in 5 of 6 tries, never when 0.1 s apart, and one has to be told "Play here instead". Nothing is lost.
- **Rare halts of the browser checks:** 2 of 189 group runs (`watching`, `turning`). A likely cause for some: `clear` in `browser.js` sees a pop-up that closes before the tap, and then waits 30 s for it. Not changed.

### The end of Act III and the start of Act IV
Act III so far (0.60.0 to 0.62.0): owner's pick "One site, five years"; plan: https://claude.ai/artifact/3fkZ3uUeXBjrXBD762PfMj; the owner's words: `act3-plan/owner-ideas.md` in the shared folder. The voyage's 480 years are used up at Tessaly, and all 3,112 sleep until everything stands (owner, 2026-12-26).

#### 7. The colonists wake
Now that the site can stand whole. To look at there: their own small stories, a calendar for the years after landing, one great work that takes a long time.
- **Room for a new page:** Selene's bar has ten buttons of 36 to 39 px on a phone (0.74.0), so an eleventh needs another way.
- **Music for each act,** and music that changes with the game.
- Finds: names that change with mastery (V9), one trait that never starts over (N50), a garden that asks when to pick (N33), strands that need care (N34). The last two reward playing by hand, against the direction above.

#### 8. What the likeness means
The likeness of the wildlife to the boarders is an open question since 0.62.0. To look at there: a page of what is known and what is still a question.

#### 9. Farming the Eddy
- **Farming the Eddy, for later chapters (owner, 2026-12-23; the owner decides the structure of Act III first):** once the colony stands, Selene farms the Eddy and grows into its mothership and warship. Its bonuses: more levels to unlock in every upgrade category, one more growth, and maybe a category for weapon systems and a starfighter bay. Husk upgrades should also reach the growths somehow, maybe through a central node that makes everything else more efficient (Act III).
- **Sap past 1.3e600 first:** it needs a new save version. The ceiling matters only with all 23 turnings won, after about five days at home (0.63.0).
- To look at there: depths with a rule each, the hull with places for weapons, patrols, standing orders for WARDEN.
- **The trial of 2026-12-24:** eight depths, each harder than the last. The easiest setting mapped all in 1.6 h, a harder one took 44 h (0.29.3, always open); the next try lies between. Numbers and scripts: `act3-structure/`.
- Finds new here: N16, N17, N29, N35, N37, N39, N43, N49, N51, N54, N68, and a clock that wears down (N46), which would punish time away.

#### 10. Husks for all of Selene
- **Waits for Act III: husks for all of Selene** (owner's pick, 2026-12-24; measurements in the shared folder, `husks-selene/`): a category for each tab and resource, with several levels each. Since 0.29.0 husks strengthen the Thorns alone until Tessaly, and the core holds what they gave Selene; upgrades for all of her would come after Tessaly.
- **Pictures first:** every painted place in the menus is taken, so new upgrades need new pictures, drawn on the owner's computer. Core memories that let an old upgrade work twice (N72) need none.
- Categories for pulse speed, K-7 growth, study points and echoes did almost nothing after Tessaly (0.29.3).

#### 11. The boarders
- **For Act III or a later story (owner, 2026-12-23, to be worked out later):** the boarders live in the Eddy, their home system is in it. They are powerful, but cannot leave it and know nothing of the wider universe. If its source were neutralised, or if they overcame its effect, maybe by learning from Selene to use the resets, they would be a massive threat. One way it could happen: Selene is sent back into the Eddy to farm the boarders and use its nature. She has mapped it and does not necessarily start over, and some of them follow her out into the universe.
- The boarders can't leave the Eddy, and the anomaly on the chart of the system is unexplained (0.54.0).
- To look at there: traits, warnings, regions to guard.
- **To settle there:** an early idea of the owner's (2026-12-23) had invaders reach the planet from a direction the Eddy does not touch. Later the same day the owner decided that boarders can't leave the Eddy.

### The 169 finds from other games
The numbers are those of "Finds from the games" in https://claude.ai/artifact/Sm9bRTYu1zb87CusqaZj9j. A place at a step means the find is looked at there, and says nothing about building it. A test holds that none gets lost: a find that is built or closed moves to that line.

| Place | Finds |
|---|---|
| Built, some in another form | Q3, Q4, Q7-Q9, Q11, Q12, Q15, Q17, Q18, Q20, Q21, Q29, Q32, Q41, U5, U7, U8, V2, N5-N7, N21, N23, N25, N28, N38, N44, N45, N67, N69, W1, W13 |
| Step 1 | Q22, Q31, V10 |
| Step 2 | Q34 |
| Step 4 | Q10 |
| Step 6 | U2-U4, U6 |
| Step 7 | N33, N34, N41, N50, N53, V6, V9, V11, V12, W36 |
| Step 8 | V5, W11 |
| Step 9 | Q2, Q5, Q6, Q16, Q19, Q23-Q28, Q30, Q33, N4, N14-N18, N22, N24, N26, N27, N29, N31, N35-N37, N39, N40, N43, N46, N47, N49, N51, N54, N68, N70, W2, W3, W5, W7, W10, W16, W18-W20, W26, W27, W29, W30, W33, W35, V1, V3, V4, V7, V8, U1 |
| Step 10 | N19, N20, N72, W14, W17 |
| Step 11 | Q14, N8-N13, N42, N48, N71, W4, W6, W8, W9, W12, W15, W21-W25, W28, W31, W32, W34 |
| Closed | Q35-Q40, N30, N32, N52, N55-N66, W37-W41 |

## Checks before the next big save change (0.91.0, 2026-12-29)
The step as it stood before; what was not picked is in `roadmap.md`, step 3 since 2026-12-29.
- **The browser checks on GitHub:** only the quick tests run there. The time they would take is unknown.
- **48 hours away worked out at once** take 23 to 36 s here (40 allowed) and 22 to 52 s on GitHub (80 allowed, owner's pick; 0.87.0; 18 s at 0.77.0, before the double speed).
- **Two tabs opened in the same moment** both stop 9 of 10 times, never when 0.1 s apart, and one has to be told "Play here instead" (0.81.0). Nothing is lost.
- **Rare halts of the full check:** two at 0.74.0 (`outgrown`, `autos`), not seen again in 20 runs; at 0.72.0 a page that was not there after a reload, in `saves`; at 0.78.0 a pop-up in `act2` that never stood still, not seen again in 7 runs. With the group `tabs` five times at once, 0.86.0 fails in 2 of 15 runs (the newer game goes on; R after a standstill).
- **A story of a turning that is gone:** one waiting to be read when the turning is won in time away is offered once more, and stands in no log (0.88.0, cold review; older than that build).
- **Planted faults for the code that saves the game:** done by hand twice (`after-074/`, `after-081/`); `tools/mutate.js` covers the rules alone.
- **Checks for balance** (U2-U4, U6): a table of first times (script: `after-081/firsts.js`), a check for idle upgrades (`after-081/ban.js`), the way without each system, prices worked back from hours.

## Upgrades after orbit (0.90.0, 2026-12-28)
The step as it stood before; the idle upgrades are measured, the listening roots and three third turnings changed, Q32 and N52 closed.
- **What the idle ones do after orbit:** leaving one out moves orbit by 0.05 h or less for 18 of 63, and three of the 18 open only in orbit (0.81.0, `after-081/ban.txt`). The other 15 have to be measured after orbit.
- **The fall within the third turnings:** 8.2 to 4.1 h. The order was the best of all 120 (0.79.0), and none of the five leaves anything of its part.
- **Buying by hand in steps** (Q32), **a bonus for unspent points** (N52): both work against the switches.

## The other numbers explained (0.89.0, 2026-12-28)
The step as it stood before; echoes, deadwood, study points and K-7s are done, and Everything stronger with them. The fire already stands on the Ember page.
- Echoes, deadwood, study points, K-7s and the fire in the form sap got with 0.73.0 (Q10): 39 more lines in orbit. Numbers: https://claude.ai/artifact/3wshF7K7RoNCGymkPVf4zU.

## Story and advice, the rest (0.88.0, 2026-12-28)
The step as it stood before; the first and the last are done, the second is measured.
- **Moments missed while away:** with returns by themselves "A stranger it knows" was told in 1 of 4 games with visits, "It remembers lying down" in 3 of 4 (0.64.0). Both are told only while they are fresh.
- **Returning at once** is measured up to orbit only; after orbit it is not.
- **The year of the core's gifts in the Log:** who goes back into the Eddy once after orbit, comes to orbit again and then wins turnings sees five gifts under year 240 in place of 480. The save does not hold the right year (0.62.0; script: `small-leftovers/`).

## The app and the screen (0.87.0, 2026-12-28)
The step as it stood before; the back button, opening a save, the wide screen and the tests are done, the rest stays in the roadmap.
- **The phone's back button** leads to the background from every page, also from those under More. Needs a change to the app itself.
- **Opening a save from the phone's file list:** the app doesn't offer itself for files.
- **The empty sides of a wide screen:** 42% at 1,920 wide, 18% at 1,366 (0.81.0).
- **Tests for the app's own code:** there are none, GitHub only compiles it.
- **A choice between smooth and saving** (Q34): waits for the battery test on the owner's phone.
- **Settings and pop-ups that do nearly the same:** the four pop-ups went with 0.75.0, and 0.85.0 sorted the settings.
- **A switch for each sound:** sounds and music each have a switch and a volume slider.

## New things are seen (0.86.0, 2026-12-28)
A light on pages with something new, "New" on the thing itself, a yellow outline for what can be had now, and one stop in time away at the Long Dark. Numbers and what was not picked: https://claude.ai/artifact/Woo9T9WuY86nYHiC4T4oC6; scripts: `new-things-seen/` in the shared folder.

## Done since
- 0.85.0: More is a menu of tiles, with a page each for saves, time, the FAQ, settings and what is new.
- 0.84.0: the checks run side by side (step 6), a key right after a standstill counts (step 4), the Ember Crown's words in No studies (step 5).
- 0.83.0: stray turnings already won are grey, with a check mark.
- 0.81.0: weak places of the core later, round 3 harder; Close planting and Resin salve closed (step 5).
- 0.79.0: a use for idle upgrades, and a new order for the turnings (step 5).
- 0.78.0: everything at double speed while in development.
- 0.77.0: a ladder that rises, the last eight stray turnings harder and two upgrades after orbit cheaper (step 5).
- 0.76.0: checks to trust (step 6), and no tap is lost in the browser (step 4).
- 0.75.0: switches turn themselves on when they open, and returns bring echoes along (step 4). The steps before it since 0.64.0 stand in `changelog.md`.

## Steps 1 to 6 as they stood until 2026-12-28 (0.85.0)
Moved here word for word when the open items got new places (owner's pick "Yes, but close nothing"). What is still open there stands in `roadmap.md`.

### 1. Story and advice that fit how the game is played
Done with 0.65.0. Open, options later:
- **Moments missed while away:** with returns by themselves "A stranger it knows" was told in 1 of 4 games with visits, "It remembers lying down" in 3 of 4 (0.64.0). Both are told only while they are fresh.
- **Returning at once** is measured up to orbit only; after orbit it is not.

### 2. Small leftovers from earlier pushes
Done with 0.66.0. Open, options later:
- **The year of the core's gifts in the Log:** who goes back into the Eddy once after orbit, comes to orbit again and then wins turnings sees five gifts under year 240 in place of 480. The save does not hold the right year (0.62.0; script: `small-leftovers/`).

- **More** (0.85.0), open, options later: the phone's back button leads to the background from every page, also from those under More; headings inside the FAQ. Measured: https://claude.ai/artifact/H4fuvvH6QZKuYEmom8aiud; scripts: `more-tab/`.
- **Save files and sizes** (0.80.0), open, options later: opening a save straight from the phone's file list, the empty sides of a wide screen.

### 3. More sound
Done with 0.67.0, 0.68.0 (music) and 0.72.0 (a volume slider each). Open, options later: a switch for each sound, a piece of music for each act, music that changes with the game.

### 4. Seeing ahead
Stored time that stops is done with 0.70.0, with a pause button and a slider; both are in reach on every page since 0.72.0, and Pause also stops time away used at once. The first half is done with 0.69.0: the time to the next goal, what holds it up, the switches that are off, and the same after a long break. The numbers explained are done with 0.73.0, for sap; echoes, deadwood, study points, K-7s and the fire could follow in the same form (39 more lines in orbit). Still open (numbers: https://claude.ai/artifact/D4KW4F6uHKs2inNEpJgc4r):
Switches that turn themselves on, and the trap of returns without echoes, are done with 0.75.0. The Eddy's switch would do it too: orbit with visits after 12.5 h in place of 15.4. Everything left of steps 4 to 6, measured on 0.74.0: https://claude.ai/artifact/Ffvi5X2g54Kpk8joyoZKa7; scripts: `after-074/`.
- **A stop in time away that is used at once.**
- Not looked at yet: the finds Q11, Q12, Q17, Q18, Q20 and Q22.
- **Battery** of the look ahead on a real phone.

### 5. Upgrades that do too little
The first part is done with 0.71.0: the switches choose better. All upgrades were measured on 0.70.0: https://claude.ai/artifact/3SWxzXY7FrDTvfJMHpoiDq; scripts: `weak-upgrades/` in the shared folder. Still open, options later:
- **Done with 0.79.0:** a use for idle upgrades, the two garden posts, and a new order for the first three rounds of the turnings. All parts measured on 0.78.0: https://claude.ai/artifact/C9fUkvAgRwMzWBjqGceCfd; scripts: `idle-weak-dips/`.
- **Done with 0.81.0:** the weak places of the core later, and the last two turnings of round 3 harder. Close planting and Resin salve are closed: since 0.79.0 both do their work. All parts: https://claude.ai/artifact/95hR3twyEDcWrpCATHzTBn; scripts: `step5-rest/`.
- **The fall within round 3** is smaller, 8.2 to 4.1 h (8.4 to 3.3 before).
- **The Eddy's switch turning itself on:** orbit after 5.9 h at any start time, in place of 12.9 h with visits from 22:00 (0.79.0; the owner left it off).

### 6. Checks to trust before the next big save change
Done with 0.84.0: the full check and GitHub's tests run side by side, and four gaps in the tests of the code that saves are looked at. Done with 0.76.0: the quick tests run on GitHub before every merge, old saves are compared under the old and the new rules, 2 h is the limit for a wait with nothing new, two gaps in the tests about saves are closed. The rule on GitHub that refuses a merge without green tests is active on `main` since 2026-12-27. Still open, options later:
- **The browser checks on GitHub:** only the quick tests run there.
- **48 hours away worked out at once** take 29 s here and 23 s on GitHub, 40 allowed (0.83.0 the same; 18 s at 0.77.0, before the double speed).
- **Two tabs opened in the same moment** can both stop, and one has to be told "Play here instead" (0.76.0). Nothing is lost.
- **Two halts of the full check** at 0.74.0 (`outgrown`, `autos`), not seen again in 20 runs, and at 0.72.0 a page that was not there after a reload, in `saves`.
- **Planted faults for the code that saves the game:** done by hand twice (18 of 188 possible, 0.74.0, `after-074/`; 36 of 201, 0.81.0, `after-081/`); `tools/mutate.js` covers the rules alone.
- A check for upgrades that do nothing (measured for 0.75.0: 11, `after-075/`).
- Settings and pop-ups that do nearly the same, merged before Act IV adds more.

## The roadmap of 0.64.0
Then last updated: 2026-12-26 (0.64.0). **Order (owner, 2026-12-26):** everything else is finished and polished first. The waking, the likeness, farming the Eddy, husks for all of Selene and the boarders are the finishing beats of Act III and the first of Act IV. Every step starts with its own options and is built only after a pick. Hours are from the rough pacing model (`project/options-core.md`), game always open.

### Done
- 0.1.0 the core loop (Seedling Vaults, Taproot Galleries, The Shattered Bark).
- 0.2.0 Roots page like CIFI's installs and mods, web version, Android app, the Bone and Ash structure.
- The project safety rules (pick B: HI, SV, SC, OW, PF, CR, CH).
- 0.3.0 solid ground: no bonus for buying, growths by themselves after the first return, the Softer grain text.
- 0.3.1 pulse rings that fill from 0.
- 0.3.2 automation from the first Runner on, every switch off at the start.
- 0.3.3 the Spend echoes button on the Roots page.
- 0.3.4 the return button counts down the rings still needed.
- 0.3.5 a hint to return once pulse rings get slow; the bot that took about 28 h is explained.
- 0.4.0 WARDEN's studies, the door to the Canopy Gardens, and automatic growths take the dearest affordable first.
- 0.4.1 a first pulse of 5 seconds; the first return makes it 2.2 times as fast.
- 0.5.0 automation per section: each one opens the switches of the one before it, root memory and deadwood included.
- 0.6.0 the menu redesign: a page for each upgrade section, whole-card growth buttons, closed things out of sight.
- 0.7.0 the Canopy Gardens with tended seedlings, pulses that shorten with every step forward, the door to the Ember Crown.
- 0.8.0 returns come last, after WARDEN and the crew; Roots and Grafts change places; each section adds an upgrade to every menu before it.
- 0.9.0 the Ember Crown: a fire in ten steps that makes every pulse count more often, with its five upgrades.
- 0.10.0 growths buy the ones before them, and all of them once the Galleries are open.
- 0.11.0 a smoother start: Roots after 9 minutes at the latest; automatic Roots skip the Ember root on the lit tree.
- 0.12.0 the Bark as a living trunk, with New bark and Nurse logs for spare deadwood.
- 0.13.0 painted heartwood: pictures, buttons and moving parts in one style.
- 0.14.0 the texts in one voice: the whole story rewritten, and the Bark prunes once the hull holds.
- 0.15.0 the voyage's year in the Ship log: 240 at the start, 5 more with each step forward.
- 0.16.0 Selene from outside, turning and healing in her bubble of air; drifting rooms; no blue circle round the trunk.
- 0.17.0 clean final numbers: every upgrade with a last level ends on a whole number, at the same pace.
- 0.18.0 Selene in the header on every page, large at the top and small while it scrolls.
- 0.19.0 a picture for each menu with the choices in it, and light that grows with every level.
- 0.20.0 stored time: up to 72 hours of time away, used at 2, 5 or 10 times the speed or all at once, by choice.
- 0.21.0 automatic Roots can follow the last life.
- 0.22.0 the end of Act I: WARDEN's codes, the kindling, a fire that burns on, and five new upgrades.
- 0.23.0 Act II's five sections with their story, one fire upgrade each, a limit for K-7s at one post, and K-7s that share out like the last return.
- 0.24.0 wintering, the second kind of return, with buds that stay.
- 0.25.0 the watch: Thorns against the boarders, the hive ship, four upgrades from it, and the arrival in orbit. Act II is complete.
- 0.26.0 rings that rise by more and more, and bonuses that fill over hours, with 106 new levels.
- 0.27.0 the Eddy: a full reset of Act II with a page of its own, core memories and three gifts, 26 h from the kindling to orbit.
- 0.28.0 K-7s that can be moved at any time, and the Ship log from oldest to newest.
- 0.29.0 the Eddy as a return with points in eleven places, five upgrades that strengthen everything, Whorls, and a Selene who grows; 19 h from the kindling to orbit.
- 0.29.1 the Eddy's hint waits for a higher fire; 12 h from the kindling to orbit.
- 0.29.2 Tessaly waits for three times through the Eddy, so short visits get its whole story.
- 0.29.3 Roots that follow the last life alone and leave extra points for the player, and echoes that buy one of each memory per round.
- 0.29.4 a calmer picture that rests after a minute without a touch, for battery and heat; clear rings on the small trunk, and the year beside them.
- 0.30.0 returns by themselves from the Long Current on, and stored time at 20 and 50 times the speed.
- 0.31.0 saves that can't be lost: copies to go back to, and nothing broken or newer written over.
- 0.32.0 the game survives its own errors: a mistake in the rules, in a drawing or at the start no longer locks anyone out.
- 0.33.0 a fuller first hour: Boughs and Burls sooner, and 24 feats that make all sap stronger for good.
- 0.34.0 the Eddy stays open after Tessaly: she can go back whenever the player chooses, and new steps of the fire set core memories.
- 0.35.0 things left alone: four goals after orbit with lasting rewards, a ward-lock, faster won grounds and a tally of the times through the Eddy.
- 0.36.0 a fifth thing left alone, Empty posts, with 105 K-7s at most as its reward, and full statistics for each time through the Eddy.
- 0.37.0 room above 1e300: from orbit on sap counts in a larger unit, up to 1.5e500.
- 0.38.0 challenges, step 1: five stray turnings, each a fresh game beside the normal one with one page at half.
- 0.39.0 challenges, step 2: ten harder turnings, a quarter of a page and then nothing, or a tenth of WARDEN and Grafts.
- 0.40.0 every round won makes everything 5% stronger; time away counts up to 48 hours, stored or used at once.
- 0.41.0 challenges, step 3: five turnings with two parts at a third, then three with all five parts at 70, 60 and 50%.
- 0.42.0 challenges, step 4: seven more gifts with which she outgrows the Eddy. The whole ladder is done.
- 0.43.0 every finished group of stray turnings makes each pulse count once more, 12 times with all eleven.
- 0.44.0 24 more feats, from the fire to the hive ship, and two small repairs.
- 0.45.0 24 feats after orbit, and New bark no longer waits for Ash glaze.
- 0.45.1 one root point taken back at a time.
- 0.46.0 the Eddy and husks by themselves inside the turnings, once one has been won.
- 0.47.0 each part's first round brings its switch into later turnings, and the core can go on into the next one by itself.
- 0.48.0 returns by themselves in the turnings once Faint memory is won, and an away report that says more.
- 0.49.0 the switches for returns and echoes with the first return of a new game, 31.2 h to orbit with visits.
- 0.50.0 All hands, a memory after orbit without a last level: everything 10% stronger with each one.
- 0.51.0 the Plumb root, a root after orbit without a last level: everything 1% stronger with each point.
- 0.52.0 The remainder, a study after orbit without a last level: everything 10% stronger with each one; sap up to 1.3e600.
- 0.53.0 the long brake as a story beat: she slows from Turnover to the edge of the Tessaly system, also while the Thorns fight.
- 0.54.0 the hive is cut loose before Tessaly, and WARDEN charts the system on the way into orbit.
- 0.55.0 how Act II ends: Selene begins to grow the houses, the sleepers sleep on, and Tessaly has a picture.
- 0.56.0 Selene's four loose tips grow into the ring, and the ring is whole.
- 0.57.0 Roots can place themselves from the Galleries on, and the Eddy can take her by itself until Tessaly; 28.2 h to orbit with visits.
- 0.58.0 the first sounds, for a return by hand, a story pop-up and a feat, with a switch that is off at first.
- 0.59.0 quick trips through the Eddy before Tessaly gain nothing.
- 0.60.0 the landing on Tessaly: the first two years of the site, its guard, what Selene keeps of it, and Tally.
- 0.61.0 no "you" in any text, and four moments for Tally.
- 0.62.0 years three to five on Tessaly, nurseries, halls, and the likeness of the wildlife to the boarders.
- 0.62.1 a tab that stood still no longer saves over a newer game from another tab, and each save names the version that wrote it.
- 0.63.0 five new memories, one with each section of Act II, and a second storey on the Grafts page.
- 0.64.0 a picture for every section in the Log and for 14 more stories, and rewards that name their memories.
- 0.65.0 the advice when to return, WARDEN's moments for who returns seldom, one pop-up for a pile of stories, none lost when the app closes.
- 0.66.0 healed wood on the Bark once the hull holds, and a list of what is new after an update.
- 0.70.0 stored time stops at something new, with a pause button and a slider for how much is used at once.
- 0.69.0 the way ahead: the time to the next goal, what holds it up, what waits for a tap, also after time away.
- 0.68.0 music: a loop with rests and a switch of its own.
- 0.67.0 sounds for the Eddy, won grounds, the fire and a ring in the quiet; the return and the story easier to hear on a phone.

**Direction (owner, 2026-12-22):** unfold towards full automation, as in CIFI, and never reward playing by hand.

**Standing rule (owner, 2026-12-22):** each new section adds one upgrade to every menu before it, more with every step.

### 1. More automation
- Returns by themselves and faster stored time: done with 0.30.0.
- **Play feedback** on 0.29.4 and 0.30.0: battery and heat above all.
- **Painted heartwood for the whole game** (owner, 2026-12-23): buttons, moving parts and pictures in one style. Drawn on the owner's computer; its own thread shows it before anything goes in.

### 2. Act I, the rest of CIFI's core
- Done with 0.22.0.

### 3. Depth
- **The Roots page** refills in every life; the Plumb root (0.51.0) takes what the others have no room for.
- **A larger memory tree:** 14 memories since 0.63.0, the last from orbit on.
- **What comes after 0.63.0:** option 1 is done with 0.64.0. Still open, measured again: more levels for Level decks and Guarded coals, growth marks, roots that remember, sap past 1.3e600: https://claude.ai/artifact/5GwDCb1i9PcUsp6xUVV3Uu; scripts: `after-063/`. The Eddy sooner in the turnings gains nothing any more. No options yet: more sound, ideas from other games.
- **More feats:** done with 0.44.0, up to the hive ship, and 0.45.0, up to the last of the stray turnings.
- **New bark waited for Ash glaze:** done with 0.45.0. Options and numbers for what comes next, measured on 0.44.0: https://claude.ai/artifact/AZMz9yZjiDdaScTWwUhVfR; scripts: `after-044/`.
- **What comes after 0.45.0:** option 1 is done with 0.46.0. The others, with numbers, are still open: https://claude.ai/artifact/3W3Xy2wRokzpdEf5BjWSoy; scripts: `after-045/`.
- **What comes after 0.46.0:** option 1 is done with 0.47.0. The others, with numbers, are still open: https://claude.ai/artifact/7A1QmMk67sWq61Wxy7PZHp; scripts: `after-046/`.
- **What comes after 0.47.0:** option 2 is done with 0.48.0. A new memory: done with 0.50.0, a higher sap ceiling: with 0.52.0. The Eddy's timing in the turnings is still open, with numbers: https://claude.ai/artifact/Pm999zpt4XoQr3bB68xZP5; scripts: `after-047/`.
- **What comes after 0.48.0:** option 1 is done with 0.49.0. A new memory after orbit: done with 0.50.0. A higher sap ceiling: done with 0.52.0. Numbers: https://claude.ai/artifact/28Q1Nqh4YCkNg6eJ9joQZP; scripts: `after-048/`.
- **What comes after 0.49.0:** option 1 is done with 0.50.0. The others, with numbers, are still open: https://claude.ai/artifact/CsxNBEystRYqMMSGorH8Fq; scripts: `after-049/`.
- **What comes after 0.58.0:** option 3 is done with 0.59.0. The plan for Act III is picked (section 5). Still open, with numbers: sap past 1.3e600: https://claude.ai/artifact/DQ6SPAshGwM6LCH1YahED2; scripts: `after-058/`.
- **Growth marks** (a growth works ×1.2 at 10, 25, 50 and 100 bought in a life): measured for 0.33.0 and not picked; the shared folder, `first-hour/`.
- **A newly opened root** in "Like last life": closed (owner, 2026-12-26), at most 11 minutes. **A mark in each save:** done with 0.62.1.
- **Ideas from other incremental games:** the round of reading the owner allowed for later.

### 4. Act II
Owner's pick "A: five sections with wintering" (2026-12-23). One push after another:
- **Done in 0.23.0:** the five sections, their story, the unlocks spread over them, the K-7 limit, "Like last return" for K-7s.
- **Done in 0.24.0:** wintering, the second kind of return, from the Long Dark on.
- **Done in 0.27.0:** the Eddy in place of wintering, with a page of its own and a full reset.
- **Done in 0.25.0:** the watch and the hive ship, the arrival in orbit (1e173 sap in one life since 0.26.0), pictures for the Long Current, the Long Dark, Turnover and the Contested Boughs.
- **Done in 0.28.0:** redistributing the K-7s in the Gardens, and the Ship log from oldest to newest.
- **Waits for Act III: husks for all of Selene** (owner's pick, 2026-12-24; measurements in the shared folder, `husks-selene/`): a category for each tab and resource, with several levels each. Since 0.29.0 husks strengthen the Thorns alone until Tessaly, and the core holds what they gave Selene; upgrades for all of her would come after Tessaly.
- **The long brake:** done with 0.53.0, a story beat alone (owner: no mechanics). **The star charts:** done with 0.54.0 as the chart of the system, without strength (owner: "mapping and scanning the system slowly"). **For Act III:** the boarders can't leave the Eddy, and the anomaly on the chart is unexplained.
- **Done in 0.29.0:** the Eddy with points, its page and pictures, Fire-keeping from the kindling on.
- **Done in 0.29.1:** when the Eddy's hint shows, from step 9 on and then 3 past her furthest.
- **Done in 0.29.2:** Tessaly opens only after three times through the Eddy.
- **Done in 0.34.0:** the Eddy stays open after Tessaly, paid for new steps alone.
- **Short trips before Tessaly** (found for 0.34.0): closed with 0.59.0.
- **Done in 0.35.0 and 0.36.0:** things left alone, five goals, and the full tally.
- **Done in 0.37.0: room above 1e300.** Pick "1. Your rule, three rounds, room first". With 5,000 more core memories sap stood at 1e381 after a week.
- **Challenges, "A. The whole ladder"** (owner's pick, 2026-12-24; plan: https://claude.ai/artifact/2g58hMTF3RJqLY6bqpUTKE). The owner's rule: "the Eddy should be reset, not sealed, to be unlocked and used as normal. autobuyers and everything to be earned like in a fresh new game, with only the other challenge bonuses active", and "the bonuses should be added to the "normal" game again". Four steps, each with its own go:
  1. **Done in 0.38.0:** the frame, and round one of the five pages at half, for a third of each reward.
  2. **Done in 0.39.0:** rounds two and three of each page, with WARDEN and Grafts at a tenth in place of nothing.
     - **Done in 0.40.0:** every round won makes everything 5% stronger. An automation reward: done with 0.47.0, for the first round of each part.
  3. **Done in 0.41.0:** five pairs at a third, then all five parts at 70, 60 and 50%. Options and numbers: https://claude.ai/artifact/QpyZERHVnk5R3u1qL2SeVW. At 45% orbit stayed out of reach for 200 h.
  4. **Done in 0.42.0:** seven more gifts by the times through that count, the last at 60: she never has to go back. Options and numbers: https://claude.ai/artifact/2rjSg3SMQBLiicQ5fu717u.
- **Done in 0.43.0: a shorter ladder** (owner, 2026-12-25: "almost 40 days to max out everything are a bit too much"). Each finished group of turnings adds 1 to how often a pulse counts, from 1 to 12, and the lit fire multiplies it. All 23 turnings take 440 h in place of 867. At home sap then stands at its ceiling within hours, so Act III needs a larger one. Numbers: https://claude.ai/artifact/7LZwECcXPZZsR3UXTWggma; scripts: `shorter-ladder/`.
- **More finds from the games** (owner, 2026-12-24: go on with the research and build the findings): 174 finds in the ideas document, 169 of them still open, with eight more options measured in https://claude.ai/artifact/HX2DHRVWDq9yNYZ6acGfTU; scripts in the shared folder, `next-finds/`.
- **A picture** for Tessaly: done with 0.55.0.
- The voyage's 480 years are used up at Tessaly, so an Act III would play there. It begins with the houses growing, the first site still to pick, and all 3,112 asleep until everything stands (owner, 2026-12-26).
- **For Act III or a later story (owner, 2026-12-23, to be worked out later):** the boarders live in the Eddy, their home system is in it. They are powerful, but cannot leave it and know nothing of the wider universe. If its source were neutralised, or if they overcame its effect, maybe by learning from Selene to use the resets, they would be a massive threat. One way it could happen: Selene is sent back into the Eddy to farm the boarders and use its nature. She has mapped it and does not necessarily start over, and some of them follow her out into the universe.
- **Farming the Eddy, for later chapters (owner, 2026-12-23; the owner decides the structure of Act III first):** once the colony stands, Selene farms the Eddy and grows into its mothership and warship. Its bonuses: more levels to unlock in every upgrade category, one more growth, and maybe a category for weapon systems and a starfighter bay. Husk upgrades should also reach the growths somehow, maybe through a central node that makes everything else more efficient (Act III).

### 5. Act III
Owner's pick "One site, five years" (2026-12-26). Plan: https://claude.ai/artifact/3fkZ3uUeXBjrXBD762PfMj; the owner's words: `act3-plan/owner-ideas.md` in the shared folder.
- **Done in 0.60.0:** seeds, landing, the first two years, the guard, footholds in the Eddy.
- **Done in 0.61.0:** the rest of the voice, no "you" anywhere in the game. `README.md` followed with 0.62.0.
- **Done in 0.62.0:** years three to five; the likeness of the wildlife to the boarders, left as an open question. Options and numbers: https://claude.ai/artifact/JAGCnA35FYefC96mC2JMJN; scripts: `after-061/`.
- **Open, options later:** the colonists wake, now that the site can stand whole; what the likeness means. Learning at 90%: closed (owner, 2026-12-26), scripts: `after-062/`.

### 6. Finish
- **The texts:** rewritten in 0.14.0. New sections bring their texts in the same voice (`handover.md`).
- **Sound.**
- **The number of cuts at the Bark:** repaired in 0.44.0.
- **Two full stores when a stray turning ends:** settled (owner, 2026-12-24): "no growth or any stored time past 48 hours. everything above that is lost." It stays as it is.
- **Five stories of the last single rounds:** new wording in 0.42.0 (Fable, the owner's pick).
- **Two open tabs:** repaired in 0.62.1 for standstills of 3 s or more. Numbers and scripts: `after-062/`.
- **A pass on a real phone:** the owner plays on one; everything is visible and nothing stutters. Battery and heat after 0.29.4, the back button and updating the app are left.
- **Selene's loose tips grow into the ring** (owner, 2026-12-24): done with 0.56.0.

### Order of the open steps (Claude's proposal, 2026-12-24)
Act III was tabled on 2026-12-24 and begun with 0.60.0. Before it, one push each: the first hour (done with 0.33.0), depth (memory tree, Roots), Act II (picture of Tessaly, done with 0.55.0), finish (Selene's loose tips, done with 0.56.0; sound and painted heartwood are left).

### Open, options later
Everything above except the finished steps. Nothing here has been analysed in full yet.

### Looked at and dropped (2026-12-24)
- **Named root setups:** none of four beat sharing evenly. Always open, orbit came 0.9 to 10 h later; with visits the best only came out even.
- **A larger store for time away:** with looks of 10 minutes or more at most 35 of the 72 hours were ever used. Since 0.40.0 it holds 48 (owner).
- **Returns by themselves from the first return on:** they throw lives away before memory can spend itself; the kindling came at 29.7 h in place of 10.2. With the switch for echoes beside it, it pays: done with 0.49.0.
- **Automation that leaves out pulse upgrades** once pulses are at 0.1 s: the kindling comes at the same time, orbit at 19.98 h in place of 19.45, always open. Visits: no difference.
- **Older story moments after the Eddy:** each is told once, and in five test games no moment of Act I came after the first time through. Scripts for both: the shared folder, `open-items/`.
