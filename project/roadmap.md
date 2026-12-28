# Roadmap

Last updated: 2026-12-28 (0.85.0). **The game runs at double speed for now: see the end of this page.** Finished steps: `roadmap-done.md`. **Order (owner, 2026-12-26):** everything else is finished and polished first. The waking, the likeness, farming the Eddy, husks for all of Selene and the boarders are the finishing beats of Act III and the first of Act IV. **The places of all open items** are the owner's pick "Yes, all as proposed" (2026-12-27): https://claude.ai/artifact/Q8C9KbPpe4oGUCj6xFep6s; scripts: `after-064/` in the shared folder. Every step starts with its own options and is built only after a pick. Numbers older than the build of the day are measured again first.

**Direction (owner, 2026-12-22):** unfold towards full automation, as in CIFI, and never reward playing by hand.

**Standing rule (owner, 2026-12-22):** each new section adds one upgrade to every menu before it, more with every step.

## For the owner, at any time
- **Registering the app with Google.** From January 2027 Google checks worldwide who made an app, first with seven app stores, then over several months for every source. No date is known for apps downloaded directly, as ours is. An unregistered app can then be installed and updated only through the phone's "advanced flow" (a restart and one day of waiting, once) or from a computer. Google's free hobby account takes only app names never seen on Android before, so ours can't use it; the full one costs 25 dollars and an identity check. **Picked (owner, 2026-12-27):** allow the app on the owner's phone through the advanced flow, only once an update is refused. No code change. Sources: https://developer.android.com/developer-verification/guides/faq and https://www.helpnetsecurity.com/2026/11/20/android-developer-verification-power-users/
- **The test on a real phone:** battery and heat after 0.29.4, the back button, how loud the sounds and the music are, also at both ends of the volume sliders (0.72.0). Updating the app works (owner, 2026-12-27). The look ahead of 0.69.0 needs the battery part most. Until 0.29.4 everything was visible and nothing stuttered.

## Before the story goes on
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

## The end of Act III and the start of Act IV
Act III so far (0.60.0 to 0.62.0): owner's pick "One site, five years"; plan: https://claude.ai/artifact/3fkZ3uUeXBjrXBD762PfMj; the owner's words: `act3-plan/owner-ideas.md` in the shared folder. The voyage's 480 years are used up at Tessaly, and all 3,112 sleep until everything stands (owner, 2026-12-26).

### 7. The colonists wake
Now that the site can stand whole. To look at there: their own small stories, a calendar for the years after landing, one great work that takes a long time.

### 8. What the likeness means
The likeness of the wildlife to the boarders is an open question since 0.62.0. To look at there: a page of what is known and what is still a question.

### 9. Farming the Eddy
- **Farming the Eddy, for later chapters (owner, 2026-12-23; the owner decides the structure of Act III first):** once the colony stands, Selene farms the Eddy and grows into its mothership and warship. Its bonuses: more levels to unlock in every upgrade category, one more growth, and maybe a category for weapon systems and a starfighter bay. Husk upgrades should also reach the growths somehow, maybe through a central node that makes everything else more efficient (Act III).
- **Sap past 1.3e600 first:** it needs a new save version. The ceiling matters only with all 23 turnings won, after about five days at home (0.63.0).
- To look at there: depths with a rule each, the hull with places for weapons, patrols, standing orders for WARDEN.

### 10. Husks for all of Selene
- **Waits for Act III: husks for all of Selene** (owner's pick, 2026-12-24; measurements in the shared folder, `husks-selene/`): a category for each tab and resource, with several levels each. Since 0.29.0 husks strengthen the Thorns alone until Tessaly, and the core holds what they gave Selene; upgrades for all of her would come after Tessaly.

### 11. The boarders
- **For Act III or a later story (owner, 2026-12-23, to be worked out later):** the boarders live in the Eddy, their home system is in it. They are powerful, but cannot leave it and know nothing of the wider universe. If its source were neutralised, or if they overcame its effect, maybe by learning from Selene to use the resets, they would be a massive threat. One way it could happen: Selene is sent back into the Eddy to farm the boarders and use its nature. She has mapped it and does not necessarily start over, and some of them follow her out into the universe.
- The boarders can't leave the Eddy, and the anomaly on the chart of the system is unexplained (0.54.0).
- To look at there: traits, warnings, regions to guard.

## The 169 finds from other games
The numbers are those of "Finds from the games" in https://claude.ai/artifact/Sm9bRTYu1zb87CusqaZj9j. A place at a step means the find is looked at there, and says nothing about building it. A test holds that none gets lost: a find that is built or closed moves to that line.

| Place | Finds |
|---|---|
| Built, some in another form | Q3, Q4, Q8, Q9, Q21, Q41, U7, N5-N7, N21, N23, N25, N38, N45, N67, W1, W13 |
| Step 1 | V2 |
| Step 4 | Q7, Q10-Q12, Q15, Q17, Q18, Q20, Q22 |
| Step 6 | U2-U6, U8 |
| Step 7 | N41, N53, V6, V11, V12, W36 |
| Step 8 | V5, W11 |
| Step 9 | Q2, Q5, Q6, Q16, Q19, Q23-Q28, Q30, Q33, N4, N14, N15, N18, N22, N24, N26, N27, N31, N36, N40, N47, N70, W2, W3, W5, W7, W10, W16, W18-W20, W26, W27, W29, W30, W33, W35, V1, V3, V4, V7, V8, U1 |
| Step 10 | N19, N20, W14, W17 |
| Step 11 | Q14, N8-N13, N42, N48, N71, W4, W6, W8, W9, W12, W15, W21-W25, W28, W31, W32, W34 |
| Open, no step yet | Q29, Q31, Q32, Q34, N16, N17, N28, N29, N33-N35, N37, N39, N43, N44, N46, N49-N52, N54, N68, N69, N72, V9, V10 |
| Closed | Q35-Q40, N30, N32, N55-N66, W37-W41 |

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
