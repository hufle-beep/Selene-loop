# Changelog

Newest first. Past 20,000 bytes the oldest entries move word for word to `changelog-2.md`.

## 0.90.0 (2026-12-28): upgrades after orbit
Pick: "1. Listening roots, even third row" of https://claude.ai/artifact/T127TSA6p95WsESDrhLGJq; the words after a first look.
- **The listening roots** also make the next K-7 grow 4% faster with each K-7 there, as the sap lines and the root beds do since 0.79.0.
- **Three third turnings hold a second part back:** Bare trunk leaves 75% of the root points, No memory 50% of the studies, No studies 50% of the memories. A turning already won stays won, with its reward. Whoever is inside one of the three at the update loses the levels it no longer allows; root points come back to be placed, as far as 75% reach.
- **Measured, always open:** orbit after 4.91 h in place of 5.09, all 23 turnings 5.70 days in place of 5.84 (mean of three runs), with visits 6.61 in place of 6.88. The third turnings take 8.2, 5.9, 5.8, 5.9 and 5.9 h in place of 8.2, 6.2, 4.9, 4.2 and 4.1. A day at home in orbit reaches the same sap. Today's order of the third round is still the best of all 120.
- **Closed:** a bonus for unspent points (N52), because spending stayed better in every case, and buying in steps (Q32), which the growths have.
- **Pinned bot times** moved with the pick, all in `tests/pacing.test.js` with old and new. By hand and always open, three times through the Eddy now reach orbit in place of four, after 6.16 h in place of 6.42. Without a return the Ember Crown opens after 5.37 h in place of 5.67.
- **Saves:** same version and format.
- **Old test saves,** 8 hours on: all 47 load, 33 come out different, as K-7s come sooner. Three are behind, by up to a factor of six: `v1-door` is ahead again after 9 hours, `v2-full-bark` and `v4-turning` stay behind by 0.1 to 1.1 powers of ten up to 14 hours, with as many returns and K-7s; the cause was not traced.
- **Tests:** the shares, switches, rewards and the cut on loading of the three turnings, the listening roots, both pages in the browser. Planted faults: 2 of 2 caught. The full check (660 s) failed on four tests alone: two expected old words, one of them at two widths, and one a shorter `restore-points.md`; corrected and run again, all green: 415 quick checks, 3,815 in the browser.
- **Cold review:** no fault in the rules, seven small findings. Done: notes that said too much or too little. Left: the line in What is new shows from the Gardens on, a little before the tenth K-7 brings the post; and "Quickest" on the three cards keeps times won under the easier rules.

## 0.89.0 (2026-12-28): the other numbers explained
Pick: "1. Four numbers, Everything stronger" of https://claude.ai/artifact/AzePXD8ZuLufwBP7Lrejr4; the words and the look after a first look.
- **A tap on deadwood, study points, K-7s or the echoes on return** opens a list of every source, multiplied line by line to the game's own number, with the upgrades that would raise it. In orbit 10 sources for echoes, 8 for deadwood, 7 for study points; K-7s have 6 at the Long Dark, and their number is plain again once the last one is up. What does nothing yet is not named.
- **Everything stronger,** a line in all of these and in the list for sap, opens what is behind it: 8 sources in orbit. Back returns to the list it came from.
- **Measured:** at 360 by 740 the lists are 427 to 619 px tall, so none scrolls. Each number is at least 64 by 44 px to tap, and no row is taller than before. They follow the game while open; only the words change, so a tap on a line is not lost to a new pulse.
- **Tests:** a new group, `numbers`: the lists match the rules in all 47 test saves, and what can still grow is what raises the number. The first full check failed on ten browser checks: they counted the FAQ, which has a new question, or named a line of 0.84.0 that left What is new. The second passed: 414 quick checks and 3,803 in the browser, 554 s.
- **Rules, balance, saves:** nothing changed but the build number, so there was no place to plant a fault and no cold review.

## 0.88.0 (2026-12-28): no story missed, and its year kept
Pick: "Moments and years (A, B)" of https://claude.ai/artifact/T9xhWwsAdYWzUswUubLdsS.
- **Story moments are noted while time away is played,** every 10 s of it, also for stored time used at once. Before, the game looked once at the end, and what had come and gone by then was lost. In 32 test games with irregular visits 3 missed a moment ("It remembers lying down", "Downhill", "A stranger it knows"), now none. Of up to 68 entries 4 to 7 stood out of order, now 0 or 1. The stories wait for the end of the time away, as before.
- **Ten seconds in place of the minute named in the options:** late on, 240 years can pass within a minute, so a minute still gave "Cause found" a wrong year in 1 of 16 games. Six hours take as long as before, within what this machine varies.
- **The Ship log keeps each story's year** (`S.years`, in steps). A game that goes back once after orbit and then wins turnings had 12 entries in 240 in place of 480: five gifts of the core and seven stories of turnings won. "A second storey" was up to 90 years off in all 32 games. Entries told before this build keep the year they show, because the right one is not known.
- **Saves:** same version. The new entry is written only once a story has been told with this build; in orbit it takes about 600 bytes (4,258 to 4,871), at most 1,600 with every story told. The options said 155, for a bare list; the entry holds each story's name too, so that it can't slip against the log. An older build loads the save, works the years out as before and drops the entry. All 46 older test saves load, are the same to the byte after loading, and show the same years; 0.87.0 reads all of them back from this build. After 2 hours each has the same best sap and section.
- **Tests:** a new group `noted` in the browser, a new fixture `v2-years.json`, the years in the rules and in saves. 24 faults planted in all 24 places, 21 caught; two more are caught by new tests, one is harmless (`tests/README.md`). In the first full check `halts` broke off: it slows the game down by steps that are 10 s long now. The second passed: 414 quick checks, 3,562 in the browser, 567 s.
- **Cold review:** nothing high or medium. Done: three places in `measured.md` told the old rule. Left, as before this build: a story of a turning won meanwhile that was already waiting to be read is still offered once.

## 0.87.0 (2026-12-28): the app and the wide screen
Pick: "1. App and wide screen" of https://claude.ai/artifact/RLuVbPpS2UMEikbGfwHbWV.
- **Three columns from 1,200 px on:** the growths and two columns of the page itself, with the panel beside the picture. Ten pages together, late in the game: 8,973 px at 1,920 wide (15,164 before) and 9,171 at 1,366 (15,165). Empty sides: 13% (42) and none (18). The Log and More keep one column of 720 px. Below 1,200 px every place is the same to the pixel.
- **Back in the app goes one step up:** out of a pop-up with the answer that changes nothing, from a page of More to More, from More and the Log to the page before. From every other page the app goes to the background as before; so it does when the game has stopped, or when time away would be lost.
- **Saves open from the phone's files,** and can be shared to the game: the same question as for a file chosen under More, up to 5 MB, packed or not. No new permission. The app keeps to one window.
- **Tests for the app's own code:** 21, run by GitHub on a simulated Android at every pull request (job `app`), and the app is built there too. 16 of 16 faults planted by hand were caught. The simulated Android is fetched in a step of its own, tried up to four times: at the first run Maven Central answered "too many requests", and no test could begin.
- **The speed test** (48 h away) may take 80 s on GitHub, 40 here as before (owner's pick): two slow machines there took 52 and 47 s, seven before them 22 to 31.
- **Browser tests:** three new groups, `back`, `opened`, `columns`. The first full check found a fault of this build before it went out: a class name taken twice (`two`) made some buttons on phones tighter, and at 360 px with large letters "Return to Selene" was 7 px too wide. The class is `cols` now, and `columns` compares every part of ten pages with and without the columns. Two checks of What is new named 0.82.0, which left the list; they ask for 0.83.0. An older check there failed once on a busy machine, because its game opens a new FAQ question after 4 s of play; time stands still in it now. One in `tabs` gave two tabs 0.3 s to settle, and gives them 1.5 s now. The fourth full check passed in one run on the final code: 412 quick checks and 3,549 in the browser, 592 s.
- **Saves, rules, balance:** nothing changed but the build number, so there was no place to plant a fault and no cold review.

## 0.86.0 (2026-12-28): new things are seen
Picks: "1. Light and one stop" of https://claude.ai/artifact/Woo9T9WuY86nYHiC4T4oC6, and the owner's wish for a yellow outline in place of the amber drop.
- **A ring at a page's tab** until that page is opened, and "New" on the thing itself as long as the page stays open: upgrades, growths, posts, core places, husk upgrades, switches, and the buildings at the site. With visits 64 of 74 such things open while nobody looks, on 7 to 9 pages at a time. The device keeps the list for each slot (`seleneloop.seen.N`), outside the save. What is there when a game is first opened with this build is not new, nor is anything in a stray turning or after the Eddy.
- **The yellow outline** stands round every bowl that can be had now, or that points and K-7s go to; the drop is gone, also the green one on the Eddy's page. The glow inside stays. On the Bark the ring that shows the level is blue-green now, so yellow means one thing.
- **One stop in time away**, when the Long Dark opens for the first time, because the Eddy's switch comes with it and starts off: orbit after 5.82 h in place of 6.87 (visits from 8:00) and 12.85 (from 22:00), if the switch is turned on there. What is left is stored. If the store has no room for it, or automatic buying is off, time runs on as before.
- **Saves, rules, balance:** nothing changed but the build number, so there was no place to plant a fault and no cold review.
- **Tests:** two new groups, `lights` and `farStop`. Five older checks play their absence in a game that has seen the Long Dark, or it would stop there. The full check passed in one run before the merge: 410 quick checks and 3,359 in the browser, 480 s. Four full runs before it each had failures: first the five checks above and two of the notes, then timing gaps in older tests that a busy machine shows (`grafts`, `plumb`, `fresh`, and three places in `tabs`). Each gap was closed in the test, and no check was loosened. The game's code did not change after the first of those runs.

## Notes alone, still 0.85.0 (2026-12-28): new places for the open items
Pick: "Yes, but close nothing", after https://claude.ai/artifact/Gi4tUMjBt1ebXXJtAkGKGk.
- **The roadmap:** steps 1 to 6 hold what is really left, in a new order: new things are seen, the app and the screen, the rest of story and advice, the other numbers explained, upgrades after orbit, checks. Steps 7 to 11 keep their order and get what was missing there. The old steps stand word for word in `roadmap-done.md`.
- **New on it:** nine loose notes, such as no tests for the app's own code, no room for an eleventh page in the bar, and the trial of Act III from 2026-12-24.
- **The 169 finds:** none is without a step any more; 13 more count as built. Nothing was closed.
- **The handover:** feats and the larger unit for sap moved word for word to `measured.md`, so it has room again.
- **Tests:** the one for the finds also refuses a find without a step. The game, its balance and its saves are untouched.

## 0.85.0 (2026-12-28): More becomes a menu
Picks: "1. All behind tiles" of https://claude.ai/artifact/H4fuvvH6QZKuYEmom8aiud; the two new lines after a first look ("Version A").
- **More is a menu of tiles:** Saves, Time, FAQ, Settings, What is new, and App in the app. Late in the game it was 4,000 px long on a phone of 390 px and is 389 now. The tiles say which slot is open, how much time is stored, how many questions are new. Every switch and button of the old page is still there, one tap further in. If the game can't save, the menu itself says so.
- **The FAQ** has a search, and marks what has come during play as New until it is opened, as in Bone and Ash; the tile counts them, and More gets its dot. The first new one opens by itself, and so does the question for the page More was opened from. What is known and read is kept on the device (`seleneloop.faq`), outside the saves. A game already under way, and one that is loaded, brings nothing marked.
- **What is new** no longer unfolds by itself: a dot leads to More, a mark to its tile. Its dot goes once that page is opened.
- **Seven lines** that said "under More" name the page now.
- **Display size:** on the shorter page the button tapped can move when the page ends there.
- **Saves, rules, balance:** nothing changed but the build number.
- **Tests:** 410 and 3,285 browser checks; the new group `pages` has 114. The full check took 518 s; four groups failed in it, each because it still looked for the old page (three for help or saves behind a tile, one for a page long enough to scroll). They were mended and pass; the game's code did not change after that run.

## 0.84.0 (2026-12-28): faster checks, safer saves
Picks: "1. Faster checks, safer saves" of https://claude.ai/artifact/L59BXdbhyHcT6h54jyQPcT; the two new lines after a first look ("Yes, the starred versions").
- **The full check runs side by side:** the four quick test files at once, then 55 groups of browser checks, four at once, each in a process of its own. It took 594 and 658 s here, against 18 to 20 minutes in a row (8 minutes were expected). A group that breaks off, hangs or checks nothing fails the check, and so does one missing from the list.
- **GitHub's tests** run in five jobs side by side, the old saves in four parts. The last job, `tests`, is green only when all of them are, also when one is skipped or cancelled.
- **Keys 1 to 6 and R** right after a standstill of 3 seconds count in the browser, like taps since 0.76.0. Before, 0 of 5 did.
- **The Ember Crown in No studies** says that no study can take a level there.
- **Tests for the code that saves:** a save set aside twice leaves the older damaged one alone; the second safety copy keeps its half hour; a kept game of a later version, or one the rules fail on, is never pushed out. Each planted fault is now caught. The fourth place, `known` when a slot opens, turned out harmless: both ways give the same. A test for a false "Open somewhere else" there is in all the same.
- **Tests:** 410 and 3,157 browser checks. The full check ran twice; one group failed in each run, and each time only the test was at fault: one leaned on old lines of What is new, one tapped before a story pop-up had come, which can take a second. Both were mended, and those groups pass (the second 8 times out of 8).
- **Saves and rules:** unchanged, so there was no place to plant a fault in the rules and no cold review.

## 0.83.0 (2026-12-28): won stray turnings are grey
Owner: "can we grey out or indicated on the challenge buttons too once they grant no more rewards? still clickable, but indicated somehow". Picks: "A. Grey with a check mark" after a first look, and line B for What is new.
- **A turning won** has a grey tab that says "✓ won", "✓ Reward earned" before its reward, and a grey button "Steer in again". The turnings with two parts say "✓ won" beside their name. How often it was won stays on the card.
- **Grey means the lasting reward is hers.** Core memories can still come. Measured with all 23 won, each repeated once: 19 brought 32 to 536 more, 4 brought none (script: `won-turnings/` in the shared folder).
- **Tests:** the grey tab can be read (contrast 4.5 or more), tapped and steered into again. The group for What is new no longer hangs on lines of old builds.
- **Saves and rules:** unchanged, so there was no place to plant a fault and no cold review.

## 0.82.0 (2026-12-28): one card a part for the stray turnings
Owner: "disambiguate the names, or make them Share a card, please", and "it says round 1, done 3 times... that is confusing too". Picks: "1. Tabs and plain names", "A. No rounds, say what is left"; the words and the look after a first look.
- **One card for each part,** with a tab for each of its three turnings: Half, Quarter, None, and under it how often it was won. It opens on the first one not won yet. The three with all five parts share a card too (50, 45, 40%); the pairs keep one each.
- **Twelve plain names,** such as Half the roots and Quarter of the roots. The ids are the same, so nothing won is lost.
- **The word "round" is gone** from all texts about them: "Turnings won: 7 of 23", "Won 3 times".
- **Measured,** list on a phone 411 wide: 2,478 long in place of 4,596 with six won, 5,376 in place of 9,799 with all 23.
- **The first upload to GitHub** (0.80.0) worked on the owner's phone; the file holds the whole save.
- **Cold review:** rules, rewards and saves unchanged. Fixed: the frame round a tab was cut off, a chosen tab went along into another save slot, three help texts were loose, heading levels.
- **Planted faults:** 2 of 2 places, both caught.
- **Tests:** 407 and 3,136 browser checks, all green in one run, 0.81.0 included. New: tabs, their focus, another slot, and that no text there says "round".
- **Saves:** same format and version; the rules are the same.

## 0.81.0 (2026-12-28): weak places later, round 3 harder
Picks: "1. Weak places later, round 3 harder" of https://claude.ai/artifact/95hR3twyEDcWrpCATHzTBn; the words after a first look ("Yes, the starred versions"); "Returns rest there, the button stays" for the turning No memory.
- **The core's button,** and the core that fills itself, keep the Taproot Galleries, the Heartwood and Turnover 4 levels behind the other places. By hand every place is open as before.
- **The last two turnings of round 3,** No studies and No memory, leave nothing of their part (a tenth before).
- **In No memory** a return brings no echoes, so returns by themselves rest there and the hint doesn't advise one. The button stays.
- **Measured:** all 23 turnings 5.85 days always open (6.04), with visits from 8:00, 14:00 and 22:00 6.84, 6.92 and 6.77 (7.03, 7.16, 7.08). Orbit after 5.08 h always open (5.20). Round 3 takes 8.2, 6.2, 4.9, 4.2 and 4.1 h (8.4, 6.4, 5.1, 3.3, 3.3).
- **Close planting and Resin salve** need no change since 0.79.0: without Close planting orbit comes 0.13 h later, and the fight without Resin salve takes 1.10 h in place of 0.58.
- **Cold review:** returns by themselves only cost time in No memory (put to the owner, see the picks); WARDEN's page contradicted itself with no study open (fixed). Left: the Ember Crown's page still says "Every study is finished" in No studies.
- **Planted faults:** 13 of 13 places, 12 caught; the other one, the core's button stopping at a full place, is caught by a new test.
- **Saves:** same format and version. All 46 test saves load; after 8 hours 42 come out the same and 4 are ahead. A game saved inside No studies loses the study levels above 0 there, and what was paid towards the next; at home nothing changes.
- **Tests:** 407 and 3,130 browser checks. In the full run 4 browser checks failed, and only the tests were at fault: three looked for a line of 0.76.0 that What is new no longer shows, and one read the height of Selene's picture 0.15 s after scrolling, before it was drawn (it now waits up to 2 s). Both groups were run again and pass. **Pinned times** moved with the pick.
