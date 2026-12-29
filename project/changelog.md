# Changelog

Newest first. Past 20,000 bytes the oldest entries move word for word to `changelog-2.md`.

## 0.92.0 (2026-12-29): the log in chapters, four words, small repairs
Pick: "A. Log, four words, all repairs" of https://claude.ai/artifact/Tmyr3KMuaSNMP8X4VopKF1; texts by Fable, "Waking A, chapter names 1" after a first look (https://claude.ai/artifact/9pjAudMh5Fvxo4c7ZGp3VX). No rule, no balance number and no save format changed.
- **The Ship log** is one line a story, opened by a tap: 6,915 px in place of 38,922 with 78 stories. Five chapters (First roots, Under way, The Eddy, The ground, Stray turnings), each once it holds a story. The sections of Selene stand below it. What nobody has read stands open and marked, now also a story told into the log alone.
- **Tessaly's own years** (W36): "Tessaly, year 1" to "year 5", worked out from the order of the log; the save holds nothing of it.
- **Four words** (V10) have an answer in the FAQ: core memories, boarders, attuned, footholds.
- **"Turned at the edge":** a waking for going back from Tessaly before orbit.
- **The browser's Back button** goes a step back inside the game and leaves from a main page, as in the app.
- **The keyboard's place** stays on a button through a redraw; 25 of 98 lost it.
- **A choice is saved at once** (0.3 ms), so closing right after a standstill loses none.
- **Cold review:** nothing wrong in saving. Fixed before the push: Back never left a new game on a wide screen, nor the question about time without room; a story folded shut while it was read; the waking could be told of a turning that began elsewhere; the bar about a full store came back at every tap.
- **Tests:** a new browser group, `chapters`; two in `rules.test.js`. In `js/rules.js` only the build number changed. Two faults planted in the part that saves were missed, both on an older line and harmless (`tests/README.md`).
- **The full check:** 422 quick checks and 3,848 in the browser in 467 s, no halt. Ten in two groups failed on the first run: they held the old number of questions and the old first line of the Log. Those two groups were run again after the correction, all green. 48 hours away took 19 s.

## Notes and a test alone, still 0.91.0 (2026-12-29): a new order for everything open
Pick: "1. Groundwork, then new play" of https://claude.ai/artifact/WyWXawvp2mJmaFQhzPa8J2. The game is the same.
- **The roadmap:** ten steps before the colonists wake, then Act IV, whose shape is open. 72 of the 110 open finds from other games fit today's game and have a step; 38 are ideas, each with what it waits for.
- **Nothing is closed for lack of a gain today** (owner). Eleven finds closed earlier are ideas again: Q36, Q38, Q39, N30, N32, N52, N55, N57, N60, N62, N64.
- **Items that had no place** have one: the browser's Back button, keyboard focus, the cheapest memory first, the 174 places without a planted fault and others.
- **Measured:** 72 h at home from orbit on, every switch on. In the Bark, studies and memory only New bark (33 to 39), The remainder (0 to 5) and All hands (0 to 6) rise; 1.4 billion husks lie unused.
- **The test on the finds** also asks that each is named in the text of its step or among the ideas. The old order stands word for word in `roadmap-done.md`.

## 0.91.0 (2026-12-29): checks before the next big save change
Pick: "1. Close the gaps in saving" of https://claude.ai/artifact/4hXZWc3JNisyqBxFYxQL5v; the line in What is new after a first look. No rule, no balance number and no save format changed.
- **A story still unread when its stray turning ends** goes with the turning. Before, it was offered at home once more and stood in no log. One that is open on the screen stays open to be read to its end.
- **`tools/pastsaves.js`** has every past build play its test saves on by its own rules, and loads what they wrote: 3,276 saves from 101 builds, all load, none different from 0.90.0 (54 s at 2 minutes each). With version 5 refused in a copy it names 14 that do not load.
- **`tools/mutateapp.js`** plants faults in the part of `js/app.js` that keeps saves: 24 of 198 possible, 18 caught at once. Three more are caught by new checks: a game begun without its save is not called saved, the game that stopped is still the one in the details, and a copy that can't be opened can be taken along as a text. The other three change wording and marks alone (`tests/README.md`).
- **A browser group that halts** without a failed check is run once more, alone, and the report always names it. Halting twice, or failing, is red. Measured on 0.90.0: 2 of 189 group runs halted, both groups passed in the other rounds.
- **Tests:** the time left on every building and every foothold at Tessaly come through a save (six entries no test held; 12 of 12 planted losses there are caught now); the tab that wakes after a standstill while another plays; the story that goes with its turning; the halts; both tools.
- **Planted faults:** in `js/rules.js` only the build number changed. The new checks each fail on a copy without what they check.
- **The full check:** all green in 466 s: 420 quick checks, 3,823 in the browser, no halt. 48 hours away took 19 s.

## Notes and a tool alone, still 0.90.0 (2026-12-28): why three old saves are behind
Pick: "Write the cause down". The game is the same.
- **The cause:** K-7s come sooner, so sections open and returns come at slightly other moments, and the switch for echoes then buys other memories. No fault was found in the rules.
- **`v2-full-bark`:** the first section of Act II opens 20 s before the second, in place of both within 5 s. Clean cuts gets 4 levels (3 before) and Close planting 1 (2). Its returns are off, so that stays. With them on the lead changes hands, and 0.90.0 is ahead after 12 h.
- **`v4-turning`:** at the return after 6.2 h Close planting gets a level more, Sweeter sap and Warm hands one less each. **`v1-door`:** at the return after 4.6 h Louder echoes gets one more, Sweeter sap and Shared thought one less each.
- **Checked by exchange:** with the memories of 0.89.0 put in, 0.90.0 reaches 1e185.29, 1e172.68 and 1e53.51 sap after 8 h, where 0.89.0 has 1e185.22, 1e172.66 and 1e53.51.
- **It goes both ways:** in 0.89.0 itself, K-7s 0.5% slower bring `v4-turning` 0.95 powers of ten further after 8 h.
- **Not built:** buying the cheapest memory first. After 12 h `v1-door` and `v4-turning` have 1.2 and 3.0 powers of ten more, `v2-full-bark` the same; orbit comes after 6.23 h in place of 6.16 always open, and at the same time with looks of 10 minutes (one run each; the 23 turnings not measured).
- **`tools/oldsaves.js`** names the memories that differ, with a test.

## 0.90.0 (2026-12-28): upgrades after orbit
Pick: "1. Listening roots, even third row" of https://claude.ai/artifact/T127TSA6p95WsESDrhLGJq; the words after a first look.
- **The listening roots** also make the next K-7 grow 4% faster with each K-7 there, as the sap lines and the root beds do since 0.79.0.
- **Three third turnings hold a second part back:** Bare trunk leaves 75% of the root points, No memory 50% of the studies, No studies 50% of the memories. A turning already won stays won, with its reward. Whoever is inside one of the three at the update loses the levels it no longer allows; root points come back to be placed, as far as 75% reach.
- **Measured, always open:** orbit after 4.91 h in place of 5.09, all 23 turnings 5.70 days in place of 5.84 (mean of three runs), with visits 6.61 in place of 6.88. The third turnings take 8.2, 5.9, 5.8, 5.9 and 5.9 h in place of 8.2, 6.2, 4.9, 4.2 and 4.1. A day at home in orbit reaches the same sap. Today's order of the third round is still the best of all 120.
- **Closed:** a bonus for unspent points (N52), because spending stayed better in every case, and buying in steps (Q32), which the growths have.
- **Pinned bot times** moved with the pick, all in `tests/pacing.test.js` with old and new. By hand and always open, three times through the Eddy now reach orbit in place of four, after 6.16 h in place of 6.42. Without a return the Ember Crown opens after 5.37 h in place of 5.67.
- **Saves:** same version and format.
- **Old test saves,** 8 hours on: all 47 load, 33 come out different, as K-7s come sooner. Three are behind, by up to a factor of six: `v1-door` is ahead again after 9 hours, `v2-full-bark` and `v4-turning` stay behind by 0.1 to 1.1 powers of ten up to 14 hours, with as many returns and K-7s. The cause, traced afterwards: the entry above.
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

