# Roadmap

Last updated: 2027-01-01 (0.117.0; every open and loose item put in a suggested order, asked for by the owner). Finished steps: `roadmap-done.md`. **Order (owner, 2026-12-29):** "The colonists waking come as the last stretch of act III before act IV. everything else should be done before that. And the return to previous speed should be erased. The current tempo should stay the default." Parts and options: https://claude.ai/artifact/XHt4CseNd7J1T8VQMC1y91. **Nothing is closed for lack of a gain today;** one not picked at its step goes to the ideas. Every step starts with its own options and is built only after a pick. Numbers older than the build of the day are measured again first.

**Direction (owner, 2026-12-22):** unfold towards full automation, as in CIFI, and never reward playing by hand.

**Standing rule (owner, 2026-12-22):** each new section adds one upgrade to every menu before it, more with every step. **It meets a newer one (owner, 2026-12-29):** Selene stops growing until Act IV. To settle with the owner at steps 11 and 12.

## For the owner, at any time
- **The finished work branches:** 112 were deleted on 2026-12-31. Ten have come since, all in `main`, and need another press of "Delete finished branches" on GitHub's page Actions; Claude's own machine may not delete branches there. `main`, `saves` and the fallback branches stay.
- **Registering the app with Google.** From January 2027 Google checks worldwide who made an app, first with seven app stores, then over several months for every source. No date is known for apps downloaded directly, as ours is. An unregistered app can then be installed and updated only through the phone's "advanced flow" (a restart and one day of waiting, once) or from a computer. Google's free hobby account takes only app names never seen on Android before, so ours can't use it; the full one costs 25 dollars and an identity check. **Picked (owner, 2026-12-27):** allow the app on the owner's phone through the advanced flow, only once an update is refused. No code change. Sources: https://developer.android.com/developer-verification/guides/faq and https://www.helpnetsecurity.com/2026/11/20/android-developer-verification-power-users/
- **The test on a real phone:** battery and heat after 0.101.0, one try of Back and of opening a save from the phone's files (0.87.0), how loud the sounds and the music are, also at both ends of the volume sliders (0.72.0), how one tune changes to the next (0.114.0). Updating the app works (owner, 2026-12-27). Holding the button for roots and K-7s works (owner, 2026-12-31). The look ahead of 0.69.0 needs the battery part most. Until 0.29.4 everything was visible and nothing stuttered.
- **A playthrough from the beginning** (owner, 2026-12-30), with free speeds (0.102.0). What feels slow, dull or unclear becomes options.

## The steps, in order
Steps 1 to 9, the loose ends B2 to B6, the tempo (0.100.0) and the checks are done or closed. **Before the colonists: step 10.** Its order is Claude's suggestion (2027-01-01), and each part waits for a pick. The places in steps 12 to 16 are agreed; how each part of Act IV works is the owner's to decide.

### 10. Everything left before the colonists
**10a. The owner's phone test** (above), at any time; nothing else waits for it but 10d.

**10b. Tessaly, built with fewer waits.** First, because it is the largest gain measured and the colonists move into these homes. Hours until the site is whole: always open / visits of 10 minutes from 8:00 / from 17:00, one run each on 0.117.0, `roadmap-2027-01-01/`:
- Today 9.8 / 38.5 / 44.5. **Rows that pay as they go** (a started row takes its seeds as material comes in; needs a new entry in the save) 9.8 / 32.5 / 40.0.
- **X4, homes in five rows,** each with a name, a line and one thing it helps: 2% a home 8.6 / 38.0 / 44.1, 5% 7.6 / 34.4 / 43.6. Both together: 8.5 / 32.0 / 39.9 at 2%, 7.2 / 31.4 / 39.8 at 5%.
- To look at beside it, not measured: **X8** K-7s at work and finished homes seen in the picture, **X7** one slow tree that gives nothing.

**10c. X3, two more texts in each of the other 18 turnings** (36 by Fable, each read by the owner). The first five have theirs (0.117.0). With all 23 the longest stretch without a text of its own falls from 5.5 to 4.1 h on average. Can go in three parts: rounds two and three, pairs, all five struck.

**10d. Phone and sound, after the phone test.** Parts and numbers: https://claude.ai/artifact/LbezVKvFR8yKQXWZuFuNtt; scripts: `phone-sound/`.
- **Own refresh rate** (Q34): Smooth, Calm, Saving. Saving with a rest after 15 seconds: 2.4% of the processor in five untouched minutes, in place of 9.0; 155 px in Settings.
- **Music:** smaller files (64k, 6.5 in place of 9.7 MB; needs the ear), a choice of tune in Settings, a second tune for Act I, muffled in the Eddy (costs nothing measurable; needs the ear). One switch for each of the seven sounds would take 406 px.
- **Outside the game,** not measured: **X5** a widget, **X6** a notification when a hand is needed (a new permission from Android 13 on, so the owner's pick), **X9** a picture of Selene to save.
- **Android 16 and the back button:** nothing presses while `targetSdk` is 34, which can be installed up to Android 17. From 36 on Android stops asking at Back (`onBackPressed`) and forces the page under the status bar. A test holds the number until then.

**10e. Which place of the core is worth most in orbit.** With all memories laid anew: the Seedling Vaults, the Ember Crown and the one that strengthens everything; kept 4 to 6 levels ahead they gave 4 to 12 powers of ten. Last, because Selene stops growing until Act IV.

**Beside any push, the tests:**
- `ahead`, "with the same time" (once on GitHub, 0.115.0): it reads the time in the bar and in the pop-up one after the other; a minute turning between them is the likely cause, not proven.
- Planted faults in the rest of `js/app.js`: 2,186 places, about 2 minutes each, 66 tried. The 33 loops over screen sizes inside other browser groups, not measured for doubles.

### 11. The colonists wake, the last stretch of Act III
Act III so far: owner's pick "One site, five years"; plan: https://claude.ai/artifact/3fkZ3uUeXBjrXBD762PfMj; the owner's words: `act3-plan/owner-ideas.md` in the shared folder. The voyage's 480 years are used up at Tessaly, and all 3,112 sleep until everything stands (owner, 2026-12-26).
- **Four options, measured on 0.98.0 and not picked yet:** https://claude.ai/artifact/8Bos1CPprQLwwFZJcvFAFK; scripts: `colonists-wake/0.98.0/`. The waking takes 6.8 to 29.6 h by length. **To measure again first:** the ground took two steps a second then (one since 0.100.0), and Tessaly is built by hand since 0.109.0. Recommended there: they wake home by home and live there, 8 story texts; five colonists with talks of their own (15 texts) can follow. After the site only 4 new things came in 96 h (0.114.0), the thinnest stretch of the game. Trades to choose from and a market (N64) bring nearly nothing.
- **Life in the colony, after the waking:** rules of the house (N41; on 0.91.0 one rule was always right), mood of the crew (N62), a plan for the day (Q39), a choice that asks nothing (V12), hands for WARDEN (N24; one hand, orbit 4.37 to 4.82 h), names that change with mastery (V9; 39 names, up to 93 places in other texts). Stories while she waits in orbit with every turning won.

### 12. Selene grows again (Act IV)
- **Planned (owner, 2026-12-29):** Selene stops growing until then. The awakened colonists devise ways to let her grow bigger, into a warship or mother ship, or grow others based on her. The exact shape is not decided. A wonder (N53) could be their plans for her, kept by the core (measured with step 11: two days of all homes, 53.1 h).
- **The owner's bonuses (2026-12-23):** more levels to unlock in every upgrade category, one more growth. Husks for every page, with a centre (W17; the owner's pick of 2026-12-24, `husks-selene/`; 1.4 billion lie unused, more need fights).
- Measured on 0.95.0 (https://claude.ai/artifact/4DMzbkPCXwoFqaGNXKZKGj): **old sections open again** (N18: a second ring of levels in the old bowls was the only part that kept the pages busy), growth with two keys (N19), sap, deadwood and echoes combined (N20), lasting copies of a slot (N72), a board of memories (N15), companions who remember (N22), a slot board for gifts (N27), powers with a store (N26), working modes of the fire (N40), growth by strangeness (N49), a trait that never starts over (N50), a bonus for breadth (N70).
- **Level decks that strengthen everything:** 1e284 sap in place of 1e275 after a day in orbit. Five upgrades save less than a minute on the way to orbit (Level decks, Banked beds, Guarded coals, plates, salve).
- **Needs first:** new pictures (every painted place is taken), a new save version, sap past 1.3e600 (the ceiling matters with all 23 turnings won, after about five days at home, 0.63.0).

### 13. Back into the Eddy (Act IV)
- **Farming the Eddy (owner, 2026-12-23):** once the colony stands, Selene farms it and grows into its mothership and warship. She has mapped it and does not necessarily start over. Depths with a rule each; the trial of 2026-12-24: the easiest of eight took 1.6 h for all, a harder one 44 h (0.29.3, always open), the next try lies between; `act3-structure/`.
- **Trips deeper:** W2, W5, W7, W18, W26, W30, W35, faster until she is where she was (N30), the faster passage pays more (N32), routes that play again (N47; 5.65 h for Roots, 4.89 for K-7s), the calendar of a trip beside the last and the quickest (Q33, W33; a new save version, 4 to 39% more save).
- **Every passage different** (measured on 0.95.0, https://claude.ai/artifact/2QVtJnhkv4HHkTZSHUfYDS): weather of the current (N43), a relic of the last voyage (N36), planting for the next passage (N35), compost (N37), pairs where one closes the other (N16), free new order at each reset (N17), goals from a small list (N54), hard feats in one passage (N4), hints that open with time (N68).
- **Open, options later:** several strengths at once, a strength for the trips in orbit, colours for turnings with several parts struck, changing the strength for turnings that begin by themselves. The third turnings of four parts take 4.7 to 5.2 h, less than the second (6.4 to 7.3). The cheapest memory first: all 23 turnings in 121.2 h in place of 122.2 (0.97.0).

### 14. A ship with weapons (Act IV)
- **The owner's words (2026-12-23):** maybe a category for weapon systems and a starfighter bay. The hull with places for weapons, patrols, standing orders for WARDEN.
- W3, W10, W16, W19, W20, W27, merging (N39), kept layouts (Q6; 12 for Roots 4.85 to 6.15 h, 13 for K-7s 4.74 to 5.39).

### 15. The boarders follow her out (Act IV)
- **Planned as a story beat (owner, 2026-12-29):** the boarders are confined to the Eddy, their home, and cannot leave it, until they follow Selene out and finally learn of the wider universe. **The owner's first words (2026-12-23):** they are powerful and know nothing outside. If its source were neutralised, or if they overcame its effect, maybe by learning from Selene to use the resets, they would be a massive threat.
- **To settle there:** an early idea had invaders reach the planet from a direction the Eddy does not touch; later the same day the owner decided that boarders can't leave the Eddy. Open: the anomaly on the chart (0.54.0), what the likeness means (L2, that Selene does it too, is the next step whenever one is wanted).
- Measured on 0.95.0 (https://claude.ai/artifact/P8iTpdDf3VwPR6tEeon6DM), no patrols and no remembered fights before that (owner): traits (N8), stances (N9), a warning before a heavy blow (N10), preparing for a fight (N11), a foe met often is easier (N12), a gentler fall (N13), patrols with the result known (N14), falling teaches (N48), a passage without a fall (N71), a place gives two things (W14), pacts (N42), difficulty in words (Q30), the weakest point before a big step (Q14). Regions to guard, W4, W6, W8, W11, W15, W21-W23, W28, W34.

### 16. The end, and finishing
- **The end of the story:** W9, W24, W25, W31, W32, meanwhile elsewhere (V6: year 120 alone is safe to tell), her own chronicle (V8: 17,400 characters more in the save), a line at a crossing (V7).
- **X14, publishing it for other players:** real feedback, and a step into the outside world that needs the owner's pick.

## Ideas without a step
Kept, tied to no act (owner, 2026-12-29). They reward playing by hand, brought little when measured, or need the owner's word.
- **A form without hand play:** N33 and N34 if WARDEN tends them, N46 if it spares time away, unspent points (N52), rare finds in a fixed order (N55), side games (N57), one of five events (N60). **More kinds of lasting points:** N31.
- **The owner's word:** what closed things ask for (Q22). **Other players in a browser:** keyboard shortcuts (Q36). **Many layouts:** own notes (Q38). **A choice that can block a goal:** a warning before it (Q27).
- **Measured on 0.94.0:** something to save for (Q16; none of 26 upgrades held first helps), take back the last choice (Q23), a trial copy (Q24; 12 h ahead take 6.4 s). The Eddy’s order given ahead: orbit with visits 5.57 h in place of 6.87 or 12.85, but the game would name the Eddy early.
- **The same page before every reset** (Q5): one form for the three questions. **Old moments told again** (V1): 1,238 entries in the turnings are word for word those from home.
- **From the ideas X1 to X14** (https://claude.ai/artifact/KrMtDE6ctqQPuVk76gdRE2; X1 and X2 are built, the others stand at steps 10 and 16), not measured: a feat with a deadline shown from the start (X10), a K-7 that retires and leaves a lasting gift (X11), slots side by side (X12), colour and contrast settings (X13; all texts pass already).
- **Small ones:** headings inside the FAQ (35 of 39 questions move down), more stops in time away (nine gain 0.16 h), all lists on one page (1,803 to 2,029 px), a list for the fire or for husks, advice to return at once in orbit, one line for all stray turnings in the log (1,062 px once all are won).

## The 169 finds from other games
The numbers are those of "Finds from the games" in https://claude.ai/artifact/Sm9bRTYu1zb87CusqaZj9j. A place at a step means the find is looked at there, and says nothing about building it. A test holds that none gets lost: a find that is built, or goes to the ideas, moves to that line.

| Place | Finds |
|---|---|
| Built, some in another form | Q2-Q4, Q7-Q12, Q15, Q17-Q21, Q25, Q26, Q28, Q29, Q31, Q32, Q41, U1-U8, V2-V5, V10, V11, N5-N7, N21, N23, N25, N28, N29, N38, N44, N45, N51, N67, N69, W1, W12, W13, W29, W36 |
| Step 10 | Q34 |
| Step 11 | N24, N41, N62, N64, Q39, V9, V12 |
| Step 12 | N15, N18-N20, N22, N26, N27, N40, N49, N50, N53, N70, N72, W17 |
| Step 13 | N4, N16, N17, N30, N32, N35-N37, N43, N47, N54, N68, Q33, W2, W5, W7, W18, W26, W30, W33, W35 |
| Step 14 | N39, Q6, W3, W10, W16, W19, W20, W27 |
| Step 15 | N8-N14, N42, N48, N71, Q14, Q30, W4, W6, W8, W11, W14, W15, W21-W23, W28, W34 |
| Step 16 | V6-V8, W9, W24, W25, W31, W32 |
| Ideas | N31, N33, N34, N46, N52, N55, N57, N60, Q5, Q16, Q22-Q24, Q27, Q36, Q38, V1 |
| Closed | Q35, Q37, Q40, N56, N58, N59, N61, N63, N65, N66, W37-W41 |

## Looked at and dropped
Closed on 2026-12-27 (owner), numbers from 0.63.0, https://claude.ai/artifact/5GwDCb1i9PcUsp6xUVV3Uu:
- **The Eddy sooner in the stray turnings:** gains nothing any more, 21.0 and 20.8 days with and without it.
- **Growth marks** (a growth works ×1.2 at 10, 25, 50 and 100 bought in a life): orbit 1.0 to 3.7 h sooner, and most pass unseen because growths buy themselves.
- **Roots that remember:** a life starts with a quarter of its deepest roots; orbit at 15.2 h in place of 16.6 always open. It mostly shortens the way.
- **More levels for Level decks and Guarded coals:** all 23 turnings take the same time.
- **Pictures for the 15 single turnings:** five pictures would come three times each.
- **Painted heartwood, a larger memory tree, the Roots page:** done. Every page and button is painted, there are 14 memories (0.63.0), and the Plumb root takes spare points (0.51.0).

Closed on 2026-12-26 (owner): wildlife that learns up to 90%, and a newly opened root going to its old place at once; numbers: `changelog-2.md`, 0.62.1.

Dropped on 2026-12-24:
- **Named root setups:** none of four beat sharing evenly. Always open, orbit came 0.9 to 10 h later; with visits the best only came out even.
- **A larger store for time away:** with looks of 10 minutes or more at most 35 of the 72 hours were ever used. Since 0.40.0 it holds 48 (owner).
- **Returns by themselves from the first return on:** they throw lives away before memory can spend itself; the kindling came at 29.7 h in place of 10.2. With the switch for echoes beside it, it pays: done with 0.49.0.
- **Automation that leaves out pulse upgrades** once pulses are at 0.1 s: the kindling comes at the same time, orbit at 19.98 h in place of 19.45, always open. Visits: no difference.
- **Older story moments after the Eddy:** each is told once, and in five test games no moment of Act I came after the first time through. Scripts for both: the shared folder, `open-items/`.

## Known issue, left for the end (owner, 2026-12-30)
- **Two browser tabs on one save:** the checks in `tabs` fail now and then, another one each time. In the full check of 0.102.0 three did: "the first tab stops", "right after it took the slot, a tab takes over what the other one saved last", "and it is taken over as well". In that of 0.104.0 one in `saves`: "a second tab stops the first" (then green 12 times out of 12). Whether the game or only the check is at fault is not known. The owner's word: ignore it. In 0.109.0 `tabs` was red in 2 of 4 full runs here and green on GitHub: that check has 5 seconds (`JUST`) for word from the other tab, the likely cause; not proven. The app has no tabs.
