# Changelog

Newest first. Past 20,000 bytes the oldest entries move word for word to `changelog-2.md`.

## 0.62.1 (2026-12-26): two open tabs, and a mark in each save
Pick: "Tabs and mark", option 1 of the options for the small technical repairs after 0.62.0.
- **Two open tabs on one slot:** a tab that stood still for 3 s or more could wake up, still read the old save and write it over the newer game of the other tab. It now asks the browser which tab the slot belongs to before it plays or saves (Web Locks). Without locks it waits 1.5 s for the messages on their way. The Android app has only one page and never asks.
- **Measured** with one tab held up on purpose: the newer game was lost in 8 of 16 tries in 0.62.0, in 3 of 16 with the wait alone, and in 0 of 12 with the repair as built, half of them on a busy computer.
- **A mark in each save:** `by`, the version that wrote it. It changes nothing in the game, and loading drops it.
- **Save:** 14 characters more, 9,532 in place of 9,518 for the fullest site. All 45 test saves load to the same game as in 0.62.0, and 0.61.0, 0.55.0, 0.45.0, 0.30.0 and 0.20.0 treat them alike with and without the mark. The save version stays 9.
- **Closed without a change:** wildlife that learns up to 90% (20.2 h in place of 20.0 with the Thorns shared out evenly, 88.6 in place of 50.8 all on one way), and a newly opened root going to its old place at once (orbit at most 11 minutes sooner).
- **Left as it is:** a standstill under 3 s is not asked about. Leaving the page right after a longer one skips its last save, at most about 15 s of taps. A browser without locks takes no taps for the 1.5 s it waits.
- **Cold review:** nothing high. Fixed: an answer from before a second standstill was trusted; a game that stopped with an error while a question was open stood still until a reload. Both have a test now.
- **Planted faults:** the changed lines of the rules have no place for one.
- **Balance and pace:** no change.

## 0.62.0 (2026-12-26): the whole site on Tessaly
Pick: "The whole site, with the likeness", parts A, B, C, E and F of the options after 0.61.0. Texts by Fable and the pictures, after a first look.
- **Years three to five:** room for 50 of a kind and 60 fights in all. Year three opens nurseries (everything grows quicker), year four halls (more forage, crystals and wood). Prices and the wildlife grow more slowly from the third year on, or the site would have taken about 190 h.
- **Pace, hours to the end of year 1 to 5:** always open 1.8, 4.2, 8.3, 13.7 and 20.0; visits of 10 minutes 4.7, 10.0, 15.8, 21.8 and 28.2; visits of 3 minutes 8.7, 15.4, 20.0, 27.1 and 33.4. A site finished in 0.61.0 goes on where it stands, 15.8 h more always open. The first two years are as they were, and no pinned bot time moved.
- **Footholds:** 20 steps in place of 8, 210 in place of 36.
- **The likeness:** WARDEN compares the wildlife with the boarders and leaves the question open. Seven new story moments, a new ending for "Empty rooms, kept", four pictures. The sleepers sleep on.
- **Ship log:** "Said first" showed year 480 where it belongs in 240. Repaired, also in older saves. The core's gifts can still show a wrong year: they can be told in 240 or in 480, and the save does not hold which.
- **`README.md`** says "you" no more.
- **Cold review:** 3 middling and 4 small findings. Fixed: a story that told the last fight and the last row in the wrong order, "Said first" for games whose core already keeps the fire (there year 480 is right), two story moments no test held to their year, a restore note, the order of the hive's finds. Left: whoever finished the site in 0.61.0 has read "Empty rooms, kept" and gets no pop-up for the third year; the dot, the bar and the page say it.
- **Save:** version 9 for a site past its second year; every other game is written as before. The same landed game takes 9,267 characters in place of 9,213, for the two new kinds. Every older fixture still loads as before.
- **Planted faults:** 38, 37 caught, the other is the known harmless one in `logYears`.
- **Tests:** six older browser checks failed by timing on a slow machine, four of them seen in 0.61.0 as well: the Eddy went by itself, a game was still working out its time away, or a pulse or a story came in between. All repaired, and the sounds are checked alone.

## 0.61.0 (2026-12-26): nobody says "you"
Pick: "Yes, all of them", after a first look at 211 texts. Story texts by Fable.
- **The voice:** no text in the game speaks to a "you": 65 story moments, 37 feats, turnings and posts, 121 places in the help, pages and pop-ups. Selene feels, WARDEN thinks, the K-7s work, and after the kindling the one that remembers is Tally.
- **Four new moments for Tally,** at home, after the first turning: "A stranger it knows", "It remembers lying down", "Cause found", "Said first". A game that is past one of them may not hear it.
- **From the cold review of 0.60.0:** the last gift no longer says "nothing new", the second landing speaks of no homes that may not have stood, the help says that only steps past her furthest set footholds, and that stores and wells also bring wood.
- **Rules, balance, saves:** nothing moved; four new story ids in the log.
- **Cold review:** 3 medium and 7 low findings. Fixed: an entry of WARDEN’s that could open and close in the same look, moments told long after what they tell of, a page naming a button that was not there, two checks that could no longer fail, a gap in the new test, "Keep my game". Left: the Ship log can give "Said first" the year of the entry before it, as with the gifts; `README.md`.
- **Planted faults:** 6, all caught.
- **Tests:** two new ones, one of them over every text; the browser checks follow the new words.

## 0.60.0 (2026-12-26): the landing on Tessaly
Picks: "First two years, guard and learning", with a hearth tree as the core of the site, and "Tally, landing first". Texts by Fable and the pictures, each with the owner's yes.
- **The site:** ten minutes into orbit the houses fold into seeds, and a third button at the top leads to Tessaly. She lands at the coast, the river or the high ground, none stronger than another. K-7s gather forage and, from year two, crystals, Selene sends her wood. The hearth tree comes first, then homes, stores, hedges and wells, 10 of each in the first year and 20 in the second. Five of a kind attune it: from then on it plants itself.
- **The guard:** the wildlife comes 12 times a year. The Thorns always hold. It learns the way they stand and takes up to 80% off it, so sharing out evenly works best.
- **The Eddy takes the site.** Attuned kinds stay, and each quarter of a year past her furthest sets footholds: 1, 2, 3 and so on, for five places at +30% a level.
- **Pace:** both years 4.07 h always open, about 10 h with visits of 10 minutes, about 16 h with 3. No pinned bot time moved. A trip through the Eddy on the way makes it 4.41 to 5.44 h.
- **Tally:** the K-7 that remembers gives its name at the kindling. The new texts speak to no "you"; the older ones follow in the next push.
- **Save:** version 8 once she has landed, with 488 more characters on about 8,300 for a full site. All other games are written as before, and every older save loads.
- **Cold review:** 4 middling and 5 small findings. Fixed: a reload shortened a building under way, the first ten wells counted for no step, "nothing new" in the Eddy's question, page and help, older help that left out the ground, "it has met nothing" after it had. Left for the next push, because the texts are approved as they stand: three help lines and two story lines, see the roadmap.
- **Planted faults:** 48, 39 caught. Seven more are caught by new tests, two are harmless (`tests/README.md`).

## 0.59.0 (2026-12-26): quick trips through the Eddy gain nothing
Pick: "Close the Eddy gap alone", option 3 of the options after 0.58.0. Texts by Fable, "A. Plain".
- **The rule:** until she has reached Tessaly, only the first time through the Eddy sets core memories at any step. After that the core sets them only when the page names a good time: 3 steps past her furthest, never before step 9, or at any step while only times through keep her from Tessaly. Going in sooner sets none, and her furthest step stays where it was. After Tessaly nothing changes.
- **Why:** every trip was paid whole. 82 quick ones brought 148,099 core memories and 1e543 sap at orbit, where normal play has 243 and 1e230, and the ceiling a day later.
- **Pace:** no pinned bot time moved. Orbit 16.82 h always open and 27.93 with looks from 8:00, as before. In the stray turnings too: 82 quick trips brought 257,647 core memories home from "all five at 70%", now 678, as in normal play.
- **Who goes in too early** is told so on the page, in the question before it and in the help. A test player who went at every new step all the same never reached orbit in 60 h.
- **Core memories already earned stay,** however they were earned.
- **Save:** no new entry and no new version.
- **Cold review:** 1 medium and 4 low findings. Fixed: a save from the wintering days (0.24 to 0.26) got nothing for its first time through; the Eddy's page and the help called a step her furthest after a trip that set nothing had gone past it; the Ember page promised core memories at any time; the handover contradicted itself. Left: the count towards the seven gifts follows the furthest step that set core memories, and catches up with the next one that does.
- **Planted faults:** 6, all caught.
- **Tests:** two browser checks for the sounds failed by chance of timing, also possible in 0.58.0. A feat could sound before the return they wait for; repaired.

## 0.58.0 (2026-12-26): the first sounds
Pick: first sounds, made with a sound model on the owner's computer, "Living wood", "take three on all", with a switch that is off at first. First look of the words: "A. Plain".
- **Three sounds:** a creak of old wood for a return made by hand, a low bowl for a story moment that pops up, a seed pod for a feat. Returns she makes by herself, pulse rings, the Eddy and feats met while away stay silent, and so do story moments that go into the log alone.
- **Never two at once:** a return comes before a story moment, that before a feat, and what is asked for while one sounds is left out.
- **The switch** is under More, off at first, for this device and all slots. Off, nothing is fetched. No new app permission and no outside address; the files are in the offline list and in the app.
- **Evened:** the greatest momentary loudness of the three was 10.3 LU apart in the drafts and is 0.7 now, peaks at -3 dB or under. 51 KB together.
- **Battery:** the browser's sound part rests between two sounds.
- **Not heard on a phone yet.**
- **Rules, balance, pace and saves:** no change. The choice is a new entry, `sound`, in the options of the device.

## 0.57.0 (2026-12-26): Roots place themselves sooner, and the Eddy by itself on the way to Tessaly
Pick: "Roots switch and the Eddy", option 3 of the options after 0.56.0. Texts by Fable, "Version A, plain". It makes two exceptions to rules of the owner: Roots do not wait for the next section, and the Eddy need not be the player's choice.
- **The switch for Roots comes with the Taproot Galleries** in the normal game, off at first. Before, it came with the Shattered Bark. In a stray turning it still does, or comes along with Roots won.
- **The Eddy by itself:** from the Long Dark on, its page has a switch, off at first. On, the Eddy takes her as soon as the page names a good time, also while the player is away, and the core memories place themselves evenly. Once she has reached Tessaly the switch is gone, and going back is the player's choice alone.
- **Pace, orbit in a new game:** 28.2 h with visits in place of 30.9 with the Roots switch alone and 31.5 in 0.56.0 (average of seven bot runs). Always open 16.8, as before.
- **Pinned bot times that moved with the pick,** all with looks of 10 minutes: the Heartwood 4 to 2.82 h, the gardens 7.08 to 4.92, the Ember Crown 11.4 to 9.67. New: orbit with the Eddy by itself, 25.92 h with looks of 10 and of 3 minutes from 8:00.
- **Story:** "The Taproot Galleries" names the switch for Roots in place of "The Shattered Bark", and "Where the stars keep still" the one for the Eddy. In a stray turning, and once Tessaly has been reached, both read as before.
- **Told once:** a game that had heard of either moment before this build gets a short word about the new switch, in the words of the approved texts.
- **Cold review,** no serious finding, seven smaller ones. Fixed: games past those moments never heard of the switches; with the switch on, core memories set by the button, or waiting when it was switched on, did not place themselves; three lines of `README.md` and one of the help were untrue; a test and a test title that proved or said the wrong thing. Left as it is: "Where the stars keep still" still ends on core memories that "are yours to place", which holds while the switch is off.
- **Planted faults:** 12, 11 caught; the twelfth is the known harmless one in `eddyGoes`.
- **Save:** no new entry and no new version. The switch is `autoEddy`, the one of the turnings: no turning can be won before Tessaly is reached, so it never means both at once. If it is on when the first turning is won, it is on in the next ones too.

## 0.56.0 (2026-12-26): Selene's tips grow into the ring
Pick: option 1 of the options after 0.55.0, "Selene's tips and ring", which the owner had asked for on 2026-12-24 with four tips marked. First look: approved ("yes").
- **The four tips meet:** fully grown, they end in one spot inside the ring's wood. Before, they stopped 3 to 4% of her length away from it.
- **The ring is whole:** the two arms crossed as she grew and tore a hole where they meet, seen from behind, half grown too. Their ends now move and never turn.
- **The wood at that spot:** both arms' wood runs on and passes into the other's, in place of a hard line and a dark patch, at every stage of her growth. While wounds near there are open it is taken from close by, or a wound would show twice.
- **Tests:** two new ones, both on her shape. The first fails with the shape of 0.55.0.
- **Rules, balance, pace and saves:** no change. Her file stays the same size, 210 KB.

## 0.55.0 (2026-12-26): how Act II ends
Pick: option 1 of the options after 0.54.0, "Finish Act II's story", with the owner's ending: "The story ends with Selene starting to grow the prefabricated houses and buildings for the colony, and preparing to pick the initial colony site. Not waking the sleepers before everything is established so they wake to ready homes." First look: version A of both texts (Fable), the view "from the Crown", drawn again in a more realistic look.
- **"Grown to be carried",** a new last moment of Act II, in orbit, also for games that were there before. "Here Act II ends" moved to it from the entry of year 480.
- **"Kept for the ground",** a new moment in the Long Dark at step 5 of the kindled fire. In the always open test game that was the longest stretch without a new one, 2.1 h, and falls to about 1.3. It is also told after an absence that went on past Turnover. A game already past Turnover hears of it after its next time through the Eddy.
- **The sleepers stay asleep:** the kindling, the entry of year 480 and the first turning won with Roots had them waking.
- **A picture for Tessaly,** in its story and in the Log. All five sections of Act II have one now.
- **Repairs:** Tessaly's text also names WARDEN's look at the system as a condition for orbit; the Plumb root's help and story say that a point can give more than 1%; the help on the lights names nothing whose page is closed after the Eddy.
- **Rules, balance, pace and saves:** no change. The Ship log can hold two new entries, `far` and `homes`.

## 0.54.0 (2026-12-25): the hive first, then the chart of the system
Pick: "Hive first, then she scans the system", option 1 of the options for the hive and the star charts. The owner: "The point is that the boarders don't and can't leave the Eddy." First look: version B, then more planets and an anomaly on the owner's word: "A: the bent light", with five hundred light-years and 1,200 years. Texts by Fable.
- **The hive before Tessaly:** the edge of the system opens only once the hive is cut loose, also for those who have been there before, and in the stray turnings. Before, all eight test games reached Tessaly with the hive still attached, with visits 0.6 to 1.1 h before it went. The Eddy's hint rests while only the hive is missing, because the fight would start over. A game already at Tessaly stays there.
- **The switch for husks** comes with the Watch in place of Tessaly. Without that the way to orbit took 39.1 h with visits. A game past that moment is told of it once.
- **The chart of the system:** from the edge of the system on WARDEN scans it by itself, on its page and also while nobody plays: eleven parts from the outside in, seven planets, a belt, a moon, ice and the anomaly, 45 minutes in all. She settles into orbit once it is done and there is sap enough. It is made once, gives no strength, and the turnings have none. The report on time away counts the scans.
- **Story:** two new moments, "One line at a time" and "Nothing there to bend it"; "Line T-3", "Tessaly" and the entry of year 480 are changed to fit.
- **Hours to orbit, eight new games, 0.53.0 and 0.54.0:** 31.23 and 31.49 with visits (average of seven), 16.07 and 16.82 always open. Pinned bot times moved with the pick; `tests/pacing.test.js` lists them.
- **Save:** one new entry, `scan`, written only while a chart is under way, so all others are written as before; no new version. All 42 older test saves load to the same text as in 0.53.0. Played on for three hours, 38 of them are the same to the last digit, three at Tessaly differ only in the chart, and one that comes to Tessaly later only in that mark of its tally. Whoever was in orbit has the whole chart. New fixture: `v2-chart.json`. Fallback branch: `fallback/2026-12-25-before-hive-first`.
- **Cold review:** 1 high, 2 medium and 6 low findings. Fixed: both new story moments were lost to whoever was away until the chart was done; the Eddy's page still named a good time while only the hive was missing; "Tessaly" spoke of the hive cut loose in older games that still have it; the switch for husks was not announced to games past the Watch; help lines, `README.md` and the report.
- **Planted faults:** 52, all there was room for on the changed lines. 50 caught; the two missed, both at exactly the sap needed, have tests now.
- **Full check:** one old browser check read a word that shows for 2.6 s, too late on a slow machine. It now notes every word there was.
