# Roadmap

Last updated: 2026-12-28 (0.90.0, upgrades after orbit; the three slower old saves are explained in `changelog.md`). **The game runs at double speed for now: see the end of this page.** Finished steps: `roadmap-done.md`. **Order (owner, 2026-12-26):** everything else is finished and polished first. The waking, the likeness, farming the Eddy, husks for all of Selene and the boarders are the finishing beats of Act III and the first of Act IV. **The places of all open items** are the owner's pick "Yes, but close nothing" (2026-12-28): https://claude.ai/artifact/Gi4tUMjBt1ebXXJtAkGKGk; script: `after-085/` in the shared folder. Every step starts with its own options and is built only after a pick. Numbers older than the build of the day are measured again first.

**Direction (owner, 2026-12-22):** unfold towards full automation, as in CIFI, and never reward playing by hand.

**Standing rule (owner, 2026-12-22):** each new section adds one upgrade to every menu before it, more with every step.

## For the owner, at any time
- **Registering the app with Google.** From January 2027 Google checks worldwide who made an app, first with seven app stores, then over several months for every source. No date is known for apps downloaded directly, as ours is. An unregistered app can then be installed and updated only through the phone's "advanced flow" (a restart and one day of waiting, once) or from a computer. Google's free hobby account takes only app names never seen on Android before, so ours can't use it; the full one costs 25 dollars and an identity check. **Picked (owner, 2026-12-27):** allow the app on the owner's phone through the advanced flow, only once an update is refused. No code change. Sources: https://developer.android.com/developer-verification/guides/faq and https://www.helpnetsecurity.com/2026/11/20/android-developer-verification-power-users/
- **The test on a real phone:** battery and heat after 0.29.4, one try of Back and of opening a save from the phone's files (0.87.0), how loud the sounds and the music are, also at both ends of the volume sliders (0.72.0). Updating the app works (owner, 2026-12-27). The look ahead of 0.69.0 needs the battery part most. Until 0.29.4 everything was visible and nothing stuttered.

## Before the story goes on
### 1. New things are seen
Done with 0.86.0 but for what the owner did not pick (numbers: https://claude.ai/artifact/Woo9T9WuY86nYHiC4T4oC6):
- **Chapters in the Ship log** (Q31): 80 stories are 39,311 px; a chapter would be 4,404 to 9,543.
- **Headings inside the FAQ:** 35 of 39 questions would move down.
- **One line about a word at a tap** (V10): the FAQ's search finds each of 13 words; four have no question of their own.
- **More stops in time away:** nine more gain 0.16 h.
- **What closed things ask for** (Q22): goes against the owner's wish that closed things stay out of sight.

### 2. The app and the screen
Done with 0.87.0 but for what the owner did not pick (numbers: https://claude.ai/artifact/RLuVbPpS2UMEikbGfwHbWV):
- **A choice between smooth and saving** (Q34): waits for the battery test on the owner's phone.
- **A switch for each sound:** seven more switches; with the choice above Settings gets over 400 px longer.
- **Android 16 and the back button:** once the app names Android 16 (`targetSdk` 36) as its own, Android stops asking it at Back (`onBackPressed`), so that step needs the newer way. A test holds the number until then.

### 3. Story and advice, the rest
Done with 0.88.0 but for what the owner did not pick (numbers: https://claude.ai/artifact/T9xhWwsAdYWzUswUubLdsS):
- **Advice to return at once in orbit too:** when to return hardly matters there; the fire differs by one step at most after 24 h, whatever is done.
- **Moments missed while away after orbit** are not measured. They are noted in time away like all others.

### 4. The other numbers explained
Done with 0.89.0 but for what the owner did not pick (numbers: https://claude.ai/artifact/AzePXD8ZuLufwBP7Lrejr4):
- **A list for the fire:** the Ember page already shows all its sources.
- **All lists on one page:** 1,803 to 2,029 px, about two and a half screens.
- **What is behind the length of a pulse and its counts, husks, and the materials on Tessaly:** not measured, open, options later.

### 5. Upgrades after orbit
Done with 0.90.0 but for what the owner did not pick (numbers: https://claude.ai/artifact/T127TSA6p95WsESDrhLGJq):
- **Level decks that strengthen everything:** a day at home would reach 1e283 sap in place of 1e275.
- **The pairs** take less from one to the next, 4.6 to 2.3 h: open, options later.
- **Half the roots,** the second turning, takes 7.3 or 10.4 h, always open, depending on when she goes through the Eddy (7.8 until 0.89.0): open, options later.

### 6. Checks before the next big save change
- **The browser checks on GitHub:** only the quick tests run there. The time they would take is unknown.
- **48 hours away worked out at once** take 23 to 36 s here (40 allowed) and 22 to 52 s on GitHub (80 allowed, owner's pick; 0.87.0; 18 s at 0.77.0, before the double speed).
- **Two tabs opened in the same moment** both stop 9 of 10 times, never when 0.1 s apart, and one has to be told "Play here instead" (0.81.0). Nothing is lost.
- **Rare halts of the full check:** two at 0.74.0 (`outgrown`, `autos`), not seen again in 20 runs; at 0.72.0 a page that was not there after a reload, in `saves`; at 0.78.0 a pop-up in `act2` that never stood still, not seen again in 7 runs. With the group `tabs` five times at once, 0.86.0 fails in 2 of 15 runs (the newer game goes on; R after a standstill).
- **A story of a turning that is gone:** one waiting to be read when the turning is won in time away is offered once more, and stands in no log (0.88.0, cold review; older than that build).
- **Planted faults for the code that saves the game:** done by hand twice (`after-074/`, `after-081/`); `tools/mutate.js` covers the rules alone.
- **Checks for balance** (U2-U4, U6): a table of first times (script: `after-081/firsts.js`), a check for idle upgrades (`after-081/ban.js`), the way without each system, prices worked back from hours.

## The end of Act III and the start of Act IV
Act III so far (0.60.0 to 0.62.0): owner's pick "One site, five years"; plan: https://claude.ai/artifact/3fkZ3uUeXBjrXBD762PfMj; the owner's words: `act3-plan/owner-ideas.md` in the shared folder. The voyage's 480 years are used up at Tessaly, and all 3,112 sleep until everything stands (owner, 2026-12-26).

### 7. The colonists wake
Now that the site can stand whole. To look at there: their own small stories, a calendar for the years after landing, one great work that takes a long time.
- **Room for a new page:** Selene's bar has ten buttons of 36 to 39 px on a phone (0.74.0), so an eleventh needs another way.
- **Music for each act,** and music that changes with the game.
- Finds: names that change with mastery (V9), one trait that never starts over (N50), a garden that asks when to pick (N33), strands that need care (N34). The last two reward playing by hand, against the direction above.

### 8. What the likeness means
The likeness of the wildlife to the boarders is an open question since 0.62.0. To look at there: a page of what is known and what is still a question.

### 9. Farming the Eddy
- **Farming the Eddy, for later chapters (owner, 2026-12-23; the owner decides the structure of Act III first):** once the colony stands, Selene farms the Eddy and grows into its mothership and warship. Its bonuses: more levels to unlock in every upgrade category, one more growth, and maybe a category for weapon systems and a starfighter bay. Husk upgrades should also reach the growths somehow, maybe through a central node that makes everything else more efficient (Act III).
- **Sap past 1.3e600 first:** it needs a new save version. The ceiling matters only with all 23 turnings won, after about five days at home (0.63.0).
- To look at there: depths with a rule each, the hull with places for weapons, patrols, standing orders for WARDEN.
- **The trial of 2026-12-24:** eight depths, each harder than the last. The easiest setting mapped all in 1.6 h, a harder one took 44 h (0.29.3, always open); the next try lies between. Numbers and scripts: `act3-structure/`.
- Finds new here: N16, N17, N29, N35, N37, N39, N43, N49, N51, N54, N68, and a clock that wears down (N46), which would punish time away.

### 10. Husks for all of Selene
- **Waits for Act III: husks for all of Selene** (owner's pick, 2026-12-24; measurements in the shared folder, `husks-selene/`): a category for each tab and resource, with several levels each. Since 0.29.0 husks strengthen the Thorns alone until Tessaly, and the core holds what they gave Selene; upgrades for all of her would come after Tessaly.
- **Pictures first:** every painted place in the menus is taken, so new upgrades need new pictures, drawn on the owner's computer. Core memories that let an old upgrade work twice (N72) need none.
- Categories for pulse speed, K-7 growth, study points and echoes did almost nothing after Tessaly (0.29.3).

### 11. The boarders
- **For Act III or a later story (owner, 2026-12-23, to be worked out later):** the boarders live in the Eddy, their home system is in it. They are powerful, but cannot leave it and know nothing of the wider universe. If its source were neutralised, or if they overcame its effect, maybe by learning from Selene to use the resets, they would be a massive threat. One way it could happen: Selene is sent back into the Eddy to farm the boarders and use its nature. She has mapped it and does not necessarily start over, and some of them follow her out into the universe.
- The boarders can't leave the Eddy, and the anomaly on the chart of the system is unexplained (0.54.0).
- To look at there: traits, warnings, regions to guard.
- **To settle there:** an early idea of the owner's (2026-12-23) had invaders reach the planet from a direction the Eddy does not touch. Later the same day the owner decided that boarders can't leave the Eddy.

## The 169 finds from other games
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

## Looked at and dropped
Closed on 2026-12-27 (owner), numbers from 0.63.0, https://claude.ai/artifact/5GwDCb1i9PcUsp6xUVV3Uu:
- **The Eddy sooner in the stray turnings:** gains nothing any more, 21.0 and 20.8 days with and without it.
- **Growth marks** (a growth works ×1.2 at 10, 25, 50 and 100 bought in a life): orbit 1.0 to 3.7 h sooner, and most pass unseen because growths buy themselves.
- **Roots that remember:** a life starts with a quarter of its deepest roots; orbit at 15.2 h in place of 16.6 always open. It mostly shortens the way.
- **More levels for Level decks and Guarded coals:** all 23 turnings take the same time.
- **Pictures for the 15 single turnings:** five pictures would come three times each.
- **Painted heartwood, a larger memory tree, the Roots page:** done. Every page and button is painted, there are 14 memories (0.63.0), and the Plumb root takes spare points (0.51.0).

Closed on 2026-12-26 (owner): wildlife that learns up to 90%, and a newly opened root going to its old place at once; numbers: `changelog.md`, 0.62.1.

Dropped on 2026-12-24:
- **Named root setups:** none of four beat sharing evenly. Always open, orbit came 0.9 to 10 h later; with visits the best only came out even.
- **A larger store for time away:** with looks of 10 minutes or more at most 35 of the 72 hours were ever used. Since 0.40.0 it holds 48 (owner).
- **Returns by themselves from the first return on:** they throw lives away before memory can spend itself; the kindling came at 29.7 h in place of 10.2. With the switch for echoes beside it, it pays: done with 0.49.0.
- **Automation that leaves out pulse upgrades** once pulses are at 0.1 s: the kindling comes at the same time, orbit at 19.98 h in place of 19.45, always open. Visits: no difference.
- **Older story moments after the Eddy:** each is told once, and in five test games no moment of Act I came after the first time through. Scripts for both: the shared folder, `open-items/`.

## When the game is finished: back to normal speed
Owner, 2026-12-28: everything goes twice as fast while the game is in development, so that test plays take days instead of months. **It is to be set back to normal when the game is finished**; the long times may be good for the final version.
1. In `js/rules.js`, `FAST` from 2 to 1. That sets the pulses (5 s at the start, 0.1 s at the shortest), Tessaly and the wait before the landing (10 minutes) back together.
2. In the tests: the line in `rules.test.js` that holds `FAST`, the pulse lengths in `browser.js`, and the times in `pacing.test.js` (at normal speed as of 0.77.0: commit `47f120f`; measure what was built since).
3. "Quickest" and the times of turnings won keep what was reached at double speed. Whether they are cleared is a question for then.
4. Numbers in the notes from 0.78.0 on are at double speed, older ones at normal speed.
5. The Eddy's switch turning itself on: the owner left it off (0.79.0). At double speed, orbit with visits from 22:00 comes after 12.9 h, and after 5.8 h with it (0.81.0). Nights weigh differently at normal speed, so ask again then.
6. The Watch and the chart of the system were never doubled, so their share of the way changes again.
7. "Quickest" also keeps times won before 0.77.0, when eight turnings were easier.
