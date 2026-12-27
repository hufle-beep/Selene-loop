# Changelog

Newest first. Past 20,000 bytes the oldest entries move word for word to `changelog-2.md`.

## 0.74.0 (2026-12-27): the wait shown, one store, no holding
Pick: "1. All four" of the options for the owner's four points, https://claude.ai/artifact/UgygFsv6XH8nSCUjWoERZr; the words and the look after a first look.
- **The wait before the landing** stands in the bar at the top, "Tessaly: the way down opens", with the minutes left (`seedsLeft`). It was there before, 10 minutes after orbit, and nothing said so.
- **Tessaly** is the last button of the bottom bar, the tenth, once the way down is open. Buttons are then 36 to 39 pixels wide in place of 40 to 43, every name fits, and the bar keeps its height.
- **One store of stored time** for the normal game and the turnings. It goes along into a turning, on into the next one, and home again. Before, each had its own: with 10 h at home and 5 in a turning, a held turning kept its 5, and the next turning by itself began with 0.
- **No holding a turning.** The way out is orbit or giving it up. "Call the core home" and "Send the core again" are gone.
- **Saves:** the same format, ids and version. A save with a turning on hold opens inside it, and the two stores become one, up to 48 hours; a store that is larger already is kept. All test saves load as before.
- **Balance:** no number changed, no pinned time moved.
- **Tests:** new ones for the one store, the wait and the ten buttons; 388 and 2,624 browser checks. No complete run was green: of 3,012 checks the five passed all but one or two, at another place each time, or stopped halfway. Every cause was in the checks. "Halls wait for the fourth year" looked after the site had gone on into year four; "every picture is there", open since 0.73.0, failed when a picture in the Log had begun to move (15 of 15 on a loaded machine before, 0 of 15 after); "two wins" counted on a pulse that the standstill rule leaves out. All are repaired, and their groups pass. Two runs before it stopped in `outgrown` and `autos`, which passed alone twice each: most likely a tap left out after a standstill of 3 s on the busy machine, as in 0.72.0. A tap on a tab that opened nothing now comes again in every group. Another failed on one check: a test save with a turning on hold now opens inside it, where that check wants Selene at home in orbit. It uses another save now and passed on its own, as did its group. The check for the width of a button counts the buttons there are.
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

## 0.67.0 (2026-12-27): more sound
Pick: "A. Great moments and quiet rings" of the options for step 3, with other sounds, https://claude.ai/artifact/UDTGcz4iG7M5LJZizD7RkH; the lines after a first look.
- **Four new sounds:** a ground won on the Watch, every tenth step of the fire, a time through the Eddy, and a ring that closes once nothing has sounded for ten minutes. A story pop-up or a return by hand in the same moment is heard in their place. What came in time away stays silent, and so do returns she makes by herself.
- **All seven sounds are new and organic:** branches, a campfire, a breath through a hollow tree, a drop in a forest pool, a tree that lies down in leaves, a leaf that unfolds, a seed pod. The first set rang too much like metal (owner). Made on the owner's PC with Stable Audio 3.0 Medium; takes picked by ear, https://claude.ai/artifact/TCtgW2BkEsz8pXe5hEJGFg. The share of the higher tones that hum on fell from 93% to under 1% for a won ground, 67% to under 1% for the fire, 60% to 1% for a story.
- **Return and story** no longer lie below what a small speaker plays. Worked out for one that ends at 500 Hz: a return 10 dB louder than in 0.66.0, a story 6. No phone was measured.
- **On the way to orbit,** always open: 134 sounds in place of 73, the longest silence 21 minutes in place of 78 (test games with the candidate rules, before the build).
- **Size:** seven files, 101 KB together, 51 before.
- **Tests:** the check that failed once in 0.66.0, "a return that brings a story moment", had a gap in its timing: a look of the game between two steps told the story first. Closed; the game was right.
- **Rules, balance and saves:** no change.

## 0.66.0 (2026-12-27): healed wood and quiet news
Pick: "A. Healed wood and quiet news" of the options for step 2, https://claude.ai/artifact/NM4AZS7TAQUoxviR5uvEft; the lines and the pictures after a first look.
- **The Shattered Bark** shows healed wood while the hull holds, on its card in the Log and on its page, with the picture the story "The hull holds" already had. The hull is open for only 0.7 of the 15.6 hours the card is there on the way to orbit, always open, and 0.8 of 27.2 with visits of 10 minutes. The Eddy opens the wounds again, and the pictures with them. The words on the page got a dark shade.
- **What is new:** a list at the top of More with the newest five builds, one to three short lines each, and a dot on More after an update until it has been opened. No pop-up. A line about a section not reached yet stays out of sight.
- **Already repaired,** still on the roadmap by mistake: the help on the lights and the Plumb root's texts (0.55.0), the falls of the Thorns and the Long Current in a turning (0.49.0), "Said first" (0.62.0). Checked again on 0.65.0; no fall can be lost any more, because in all 23 turnings the Watch is still closed at the first time through the Eddy.
- **Rules, balance, pace and saves:** no change. The device settings hold one new entry, `news`.

## 0.65.0 (2026-12-27): story and advice
Picks: "A. All of it" of the options for step 1, https://claude.ai/artifact/XvSFy3HPGi364H6SA5y284; the pop-up and the lines after a first look.
- **When to return:** on the way to orbit the advice comes as soon as the button is lit, and names Return by itself while it is off. Hours to orbit for who follows it, 0.64.0 first: always open 20.4 and 16.5; visits of 10 minutes 36.1 and 28.0, 45.0 and 28.0, 44.5 and 37.0; of 5 minutes 47.5 and 42.9. Two stray turnings, always open and with visits, came 4 to 11 h sooner too. In orbit the hint on slow rings stays, and under ward-lock there is none.
- **Move on by itself:** the page says what it is worth while it is off. Off, visits of 10 minutes take 8 to 15 h longer with the cheapest study picked anew all through each visit, 24 h with one study kept until it is full.
- **Moments told before orbit,** 12 games with visits (by hand, by the advice, by themselves): "An unexpected yield" 12, "A question of number" 12, "Cause found" 10. The first two also come from the second and third return on once the Ember Crown is open, the last after one return.
- **She grows more slowly:** full size at 235 core memories in place of 110. "More of her" and "Like a bud" never came in the same moment in these 12 games; in 0.64.0 they did in 10 of 16.
- **A pile of stories is one pop-up:** from three on a list, read in order, one by one or later. Up to 17 opened in a row before. Those put off are marked New in the Ship log, with a button that leads to the first.
- **No story is lost when the app closes:** each slot keeps the unread ones beside the save (`seleneloop.tales.N`), and they come again.
- **Settled:** the app keeps updating by allowing it on the owner's phone, done only once an update is refused; no code change. Updates install clean (owner), so that part of the phone test is done. Google's free account takes new app names only.
- **Balance and save:** no change. One pinned bot time moved with the advice: the bot that follows it reaches the Ember Crown after 6.33 h in place of 6.93.
- **Cold review:** nothing high, 2 medium, 11 low. Fixed: "Cause found" waited for six returns more after a late "An unexpected yield", now three; the Log's dot could light with nothing new to find; the list of stories came before the report on time away; a story counted as read behind the bottom bar; the order after a reopening; an earlier state of the same game lost its marks; "It remembers lying down" could follow "Cause found"; the help ignored the ward-lock. **Different from the options:** who has heard "Like a bud" keeps seeing her full-grown, so the picture never contradicts it.
- **Planted faults:** 5, 4 caught, the other is the known harmless one at `SLOW_MS`.

## Notes alone, still 0.64.0 (2026-12-27): a place for every open item
Pick: "Yes, all as proposed", after https://claude.ai/artifact/Q8C9KbPpe4oGUCj6xFep6s.
- **The roadmap** holds only what is open: two things for the owner, six steps before the story goes on, then the five story beats in the owner's order. All 169 finds from other games have a place. The old roadmap moved word for word to `roadmap-done.md`.
- **New on it:** registering the app with Google (worldwide from January 2027), and loose items from the cold reviews and the ideas document.
- **Closed,** with their numbers under "Looked at and dropped": seven items and 25 finds.
- **Measured on 0.64.0** with 21 test games: two of WARDEN's moments are never told before orbit with returns by hand and visits, she is full-grown in one moment with returns by themselves, and the hint when to return costs up to 11 h.
- **The handover:** "Stored time" moved word for word to `measured.md`; 33,700 characters in place of 34,995.
- **Tests:** one new, so that no find can get lost. The game, its balance and its saves are untouched.
