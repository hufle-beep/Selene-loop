# Changelog

Newest first. Past 20,000 bytes the oldest entries move word for word to `changelog-2.md`.

## 0.77.0 (2026-12-28): a ladder that rises
Pick: "3B. Ladder rises, all eight" of https://claude.ai/artifact/5TBUhE2zqsUy1PXN8krDiF; the words after a first look ("Yes, the starred mix").
- **The last eight stray turnings are harder.** Faint hands and Thin findings leave a quarter, Few answers, Faint roots and Sparse wood a fifth, in place of a third. The three with all five parts leave 50, 45 and 40%, in place of 70, 60 and 50%. Rewards are the same. "Half of everything" is called "Struck hardest" now; its id stays `all3`.
- **Measured,** hours each: 9.1, 8.7, 7.2, 6.8, 8.6, 6.9, 15.8 and 31.0, in place of 1.4 to 6.0. All 23 take 14.9 days always open in place of 12.2, and with visits 15.7 in place of 13.0 (three start times). From the fifth turning on visits make no difference.
- **The remainder and All hands** cost 1e15 points and 1e17 echoes for the first level, in place of 1e20 each; every level is still ten times dearer. After three days in orbit with no turning won they stand at 5 and 4 levels, in place of 0 and 1.
- **Found while building:** the prices tried for the options (each level three times dearer) brought a game with all 23 won to the sap ceiling of 1.3e600 after 72 h. As built it stands at 1e555 then, 1e552 before.
- **Saves:** same format and version. Points an older save has paid into The remainder buy their levels on loading; cut to the new price they would have been lost. A turning under way in one of the eight loses the levels above its new share, and its K-7s past it go from the posts to the beds. Halfway through the last one, 3.0 h to go become 16.3.
- **Texts** by Fable: the short lines, rules and flavours, six stories worded so that they stay true for a turning won before, the help.
- **What is new** can hold a line back until orbit now (number 11); Tessaly comes before it.
- **Old saves,** 8 hours each: 34 of 46 the same, 11 a little ahead through the cheaper upgrades, and the one inside a pair behind (1e130 in place of 1e142), as it should be.
- **Planted faults:** 13 of 13 places, 9 caught; the other 4 are caught by a new test. **Cold review:** nothing high; its points on the news and on three untested guards are done. Known and left: "Quickest" keeps times won at the old shares, and the K-7s sent to the beds leave the fullest post first.
- **Tests:** 400 and 2,656 browser checks. The first complete run caught a real fault: inside a turning the new rule for the news read an entry the laid-away game does not have, and the fault bar covered the page. It reads the log now, with a test. Later runs had one check red in `fresh`: on a busy machine the first rings close before it looks, and since 0.75.0 Roots place themselves, so the pulse was at 2.35 s in place of 4.00. It looks without the Heartbeat root now.
- **Pinned times** moved with the pick: Faint hands 3.2 to 9.05 h, Struck all over 1.37 to 6.85; the last one is pinned now, 30.95.

## 0.76.0 (2026-12-27): checks to trust
Pick: "2. Checks to trust" of the options after 0.75.0, https://claude.ai/artifact/UAoPnc9JmLTfMBDCeemb4W.
- **No tap is lost in the browser.** After a standstill of 3 s the game asks whose the slot is, and the first tap did nothing meanwhile (0 of 5 tries opened a page). It now counts once the answer is there. Several taps meanwhile count as the last one alone, none reaches under a pop-up that has come since, and none acts once another tab has the slot. The Android app never had the fault.
- **Tests before a merge:** `.github/workflows/tests.yml` runs the quick tests for every pull request; until now a merge published the game within 75 s without one. The rule that makes GitHub refuse a merge without them is `.github/rulesets/tests-before-merge.json`; the owner sets it.
- **Old saves, compared:** `tools/oldsaves.js <commit>` plays all 46 test saves on for 8 hours under two sets of rules and lists each that differs. GitHub runs it when the rules changed. It fails only when a save no longer loads.
- **The longest wait:** a test holds that on the way to orbit something new comes at least every 2 h, feats left out, for four ways of playing. Measured 1.4 to 1.9 h. Under the rules of 0.74.0 it fails, as it should: 9.18 h for visits from 22:00.
- **Two gaps in the tests about saves** are closed: what was set aside before can't be read, and another slot that can't be read. Both planted faults are caught now.
- **The group about two tabs** no longer hangs on fixed waits. Its 30 s halt is explained: when one tab saves in the moment another opens, both stop and say "Play here instead". Nothing is lost by it.
- **Saves, rules, balance:** nothing changed but the build number; no pinned time moved.
- **Tests:** 399 and 2,644 browser checks. The complete run had 2 browser checks red, in `whatsNew`: they still expected the news of 0.71.0, which has left the list, and no open line in this build. Corrected, and that group alone run again, green.
- **Planted faults:** the rules have no new place for one. In the code of the tap, 4 were planted by hand: 3 caught, and the fourth was a question asked twice, which is gone.

## 0.75.0 (2026-12-27): switches that turn themselves on
Pick: "1. Switches turn themselves on" of the options for what is left of steps 4 to 6, https://claude.ai/artifact/Ffvi5X2g54Kpk8joyoZKa7; the words after a first look.
- **Seven switches turn themselves on in the pulse they open in:** Roots, deadwood, moving on from study to study, sharing out K-7s, returns, echoes, husks. Once for each game: one turned off stays off, through returns, the Eddy and a reload. In a stray turning those the core brings along stand as at home, and the others turn themselves on there. The Eddy's switch and the one for the next turning start off as before.
- **"Return by itself" turned on by hand** turns on "Spend by itself" for echoes as well. Returns without echoes made less sap than no returns.
- **The four pop-ups about new switches are gone;** What is new says it. Nine story texts have new words by Fable (the starred mix).
- **Measured,** visits of 10 minutes every 3 hours, six start times: orbit after 15.4 h on average in place of 20.1. Always open 11.2 h as before. A visitor of 3 minutes reaches orbit after 13.35 h in place of 27.87.
- **Found while building:** a return in the very pulse its switch came left the Echo root empty, so the first return brought less and the kindling came 0.15 h later. It waits a pulse now.
- **Good to know:** a game always open has enough rings at the tenth K-7, so the first return follows its story at once.
- **Saves:** no new entry, the same format and version. Games under way keep their switches as they were.
- **Balance:** no number changed. The pinned times with visits moved with the pick, listed in `pacing.test.js`; no pinned time always open moved.
- **Tests:** new ones for every switch, for older saves, the Eddy, the turnings and the pages; 394 and 2,629 browser checks, green in the second complete run. The first stopped because three groups (`fresh`, `grafts`, `chart`) still expected switches that start off.
- **Planted faults:** 9 possible, all caught.
- **Cold review:** no wrong rule. Fixed: the news forgot that the switch for the next turning starts off; a very old game with the echo switch turned off early gets it back turned on, and the note says so now.

## 0.74.0 (2026-12-27): the wait shown, one store, no holding
Pick: "1. All four" of the options for the owner's four points, https://claude.ai/artifact/UgygFsv6XH8nSCUjWoERZr; the words and the look after a first look.
- **The wait before the landing** stands in the bar at the top, "Tessaly: the way down opens", with the minutes left (`seedsLeft`). It was there before, 10 minutes after orbit, and nothing said so.
- **Tessaly** is the last button of the bottom bar, the tenth, once the way down is open. Buttons are then 36 to 39 pixels wide in place of 40 to 43, every name fits, and the bar keeps its height.
- **One store of stored time** for the normal game and the turnings. It goes along into a turning, on into the next one, and home again. Before, each had its own: with 10 h at home and 5 in a turning, a held turning kept its 5, and the next turning by itself began with 0.
- **No holding a turning.** The way out is orbit or giving it up. "Call the core home" and "Send the core again" are gone.
- **Saves:** the same format, ids and version. A save with a turning on hold opens inside it, and the two stores become one, up to 48 hours; a store that is larger already is kept. All test saves load as before.
- **Balance:** no number changed, no pinned time moved.
- **Tests:** new ones for the one store, the wait and the ten buttons; 388 and 2,624 browser checks, green in the seventh complete run. The six before it failed on one or two browser checks or stopped halfway; no fault was found in the game. **Shown and repaired:** a test save with a turning on hold now opens inside it; "halls wait for the fourth year" looked after the site had gone on; "every picture is there", open since 0.73.0, failed once a picture had begun to move (15 of 15 on a loaded machine, 0 of 15 after); "at 5 four fifths come from the store", open since 0.73.0, and most likely "two wins" met a page that had stood still for 3 to 4 s (`awake`; both pass with such a pause now). **Open:** two halts, in `outgrown` and `autos`, perhaps a lost tap, which could not be brought about; a tap on a tab that opened nothing now comes again. The check for the width of a button counts the buttons there are.
- **Planted faults:** 9 possible, all caught.
- **Cold review:** no stored time lost or doubled, no old save that loads wrongly. Fixed: a dot led to a list with nothing new for whoever has not reached the section, so it now waits, and the list stays folded. WARDEN's "It can be called home at any pulse" in the story `trials` has new words by Fable (owner's pick).

## 0.73.0 (2026-12-27): all about sap
Pick: "1. All about sap" of the options for the last part of step 4, https://claude.ai/artifact/3wshF7K7RoNCGymkPVf4zU; the words and the look after a first look.
- **A tap on the sap number** at the top opens a page with every source of sap, multiplied line by line to the sap made a second, then what feeds the growths, then the upgrades that can still grow, page by page. It follows the game while it is open. What does nothing yet is not named.
- **Measured** on 0.72.0: 6 sources when the Heartwood opens, 8 at the Ember Crown, 13 in orbit. They multiply to the game's own number in all test saves, and a test holds that. In orbit 6 of 44 upgrades can still grow. The header keeps its size to the pixel at four screen sizes.
- **Found on the way:** in the browser the first tap after a standstill of 3 s is ignored (5 of 5 after 3.5 s, 0 of 5 after 2 s). In the roadmap, step 4, beside the hidden wait before the landing.
- **Tests:** a new group, `sources`; 386 and 2,626 browser checks, green in one complete run. The three before it failed on one or two checks each: the sap number of a new game was too narrow to tap (fixed), a new check did not wait for the page (fixed); the speeds of stored time and a picture in the Log failed once each and passed alone, cause open.
- **Rules, balance, saves:** no change, so no planted faults and no cold review.

## 0.72.0 (2026-12-27): stored time and Pause in reach, and volume
Picks: "1. Both over Selene, on every page", a volume slider each for sounds and music (owner's words), and the look; the words after a first look.
- **"Use stored"** over Selene opens the slider, and **Pause** is one tap, on every page and when it is scrolled. Before, the slider was under More alone and Pause took two taps on a scrolled page.
- **Time away used at once** has a Pause too, from 5 minutes on. What is left goes into the store up to its 48 hours; what has no room is played, so nothing is lost. A full store shows no Pause for time away.
- **Volume** under More, from 10 to 100% in steps of 10, shown while Sounds or Music is on. Sounds start at 100, their loudness until now, and can only get quieter, as louder would distort. Music starts at 50, its loudness until now. Letting go of the slider for sounds plays one. Nobody has listened to it yet.
- **Tests:** new ones in `halts`, `sounds` and `music`; 386 and 2,570 browser checks, green in one complete run. The three complete runs before it stopped: a check looked for the old label; a page was not there after a reload (not seen again in over 100 reloads, cause open); a tap left out after a standstill of 3 s, which `panels` now repeats.
- **Rules, balance, saves:** no change, so no planted faults and no cold review. The volume is kept with the options of the device.

## 0.71.0 (2026-12-27): the switches choose better
Pick: "1. The switches choose better" of the options for step 5, https://claude.ai/artifact/3SWxzXY7FrDTvfJMHpoiDq; the words after a first look.
- **Roots that place themselves** fill the Sapwood and Deep root last (`late`, `rootKey`). **K-7s that share themselves out** keep the sap lines and the root beds 4 behind the other posts (`BEHIND`). **Husks that spend themselves** go to Thorn hooks first, about nine levels ahead (`HOOK_FIRST`). A chosen post, Like last return and Like last life are as before. Anyone who follows the last life or has all K-7s at posts keeps that layout; Move all lays the K-7s out anew.
- **Measured,** orbit from the start: always open 16.45 to 11.21 h, by hand 18.67 to 15.11, over six start times with looks 6.5 h sooner on average.
- **What got slower:** the Heartwood, by 0.06 to 0.08 h with looks of 3 and 10 minutes and 0.25 h with 2. Sap a day after orbit is 1e255 in place of 1e257, as the sap posts end with 18 K-7s in place of 20. By hand and always open she goes through the Eddy four times in place of three.
- **Cold review:** no wrong rule. Fixed: the dot on Watch stayed lit 56% of the time, as husks are now kept for the next hook; the first news line promised a shorter way, untrue before the Heartwood; three texts still told the old order.
- **Tests:** 386 and 2,555 browser checks. Three of them asked for old wording and were set to the new texts. "At normal speed nothing is used" failed twice on a slow machine: it counted the seconds its own pictures took. It now starts its clock after them.
- **Rules and balance:** the three orders alone. Nearly every pinned time from the Bark on moved with the pick, listed in `pacing.test.js`. **Saves:** no change.
- **Planted faults:** 18, 15 caught. One has a new test (two strengths at the same price), two change nothing (`tests/README.md`, known).

## 0.70.0 (2026-12-27): stored time that stops
Pick: "1. Stop at something new", https://claude.ai/artifact/D4KW4F6uHKs2inNEpJgc4r, with a pause button and a slider (owner, same day); the texts and the look after a first look.
- **Stored time stops** when a section opens for the first time ever, and when returns open for the first time, at once and at a speed. What is left stays stored. Switches that come then would stay off for the rest of it.
- **Measured,** most sap in one life after 8 stored hours, all at once / as built: from the Heartwood 1e59 / 1e125, the Ember Crown 1e176 / 1e217, the Long Current 1e181 / 1e238, with 4 or 5 stops. From the Long Dark on at most 50 times more, with 1 to 3 stops. Starting as returns open it is less, 1e164 / 1e142: the Eddy comes sooner. After the Eddy a section stops nothing again: 2 stops in place of 8 for nearly the same sap.
- **It runs on** in a stray turning, while automatic buying is off, and for time away used at once.
- **A slider** under More: how much is used at once, by 30 minutes. **Pause:** a button while stored time is used at once; at a speed the button for 1x turns into it.
- **Closed while stored time is used at once,** the rest is stored again. Before, it ran on at the next start.
- **Cold review:** 1 high, 3 middling and 3 small findings, all fixed: a turning won stopped stored time at home as if something had opened; stopping with a very full store lost what was over 72 hours; closing in between lost the stop; stored time asked for while time away is played now waits its turn.
- **Rules:** stored time alone. **Balance:** no change, no pinned time moved. **Saves:** the same format and ids; loading allows up to 120 stored hours in place of 72, so that nothing put back is lost. New time still stops at 48.
- **Planted faults:** 18, 17 caught; the last one, a stop told at normal speed, has a new test.
- **Tests:** a new group, `halts`. The check of the list of what is new takes the oldest build from the list itself. "The return switch" failed once on a busy machine and passed alone and in the next full run.

## 0.69.0 (2026-12-27): the way ahead
Pick: "1. The way ahead" of the options for step 4, https://claude.ai/artifact/G5BSYsWkWzup6D1s5ht6EP; the texts and the look after a first look.
- **A time below the bar at the top:** how long the next goal takes if nothing is changed. The game plays a copy of itself ahead, up to 6 hours. In test games it was right within 20% in 319 of 352 looks. With no end in sight the line names the pages where something waits for a tap.
- **A tap on the bar** shows the goal, its time, what takes longest or is still missing, what waits for a tap and which switches are off. A tap on a line opens its page.
- **The report after time away** ends with the same.
- **The bar is 23 to 27 px taller** on a phone held upright; beside the numbers the time stands in the goal's own line.
- **What it costs:** 0.09 to 0.49 s of work for an hour ahead on Claude's machine, done once and then counted down. No phone was measured.
- **Tests:** a new group, `ahead`. An older check, "nothing moves on at home", failed once in the full check: it counted the seconds at home before the turning began. It now counts from the moment the turning begins; the game was right.
- **Rules, balance and saves:** no change.

## 0.68.0 (2026-12-27): music
Pick: "A. A long loop with rests", with long loop 1, https://claude.ai/artifact/TCtgW2BkEsz8pXe5hEJGFg; the lines after a first look.
- **Music** with a switch of its own under Options, off at first: one loop of 2 min 14, two rounds, then five quiet minutes. Calm minimal techno with plucked notes, leaves and drops. It fades in and out over 4 s, and stops while the game is out of sight. The music of other apps goes on beside it.
- **How loud:** in its loudest moment 12 dB under the sounds on a small speaker, about 5 dB on headphones. Worked out; no phone was measured.
- **What it costs:** 1.6 MB, fetched only once it is switched on (the Android app carries it), 47 MB of memory while on, 1.7% of a processor core on Claude's machine while it plays. It plays 47% of the time.
- **Made** on the owner's PC with Stable Audio 3.0 Medium.
- **Rules, balance and saves:** no change. The device settings hold one new entry, `music`.
