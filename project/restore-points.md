# Restore points

Nothing is ever deleted from the git history, so every past version can be brought back. Three ways, quickest first:

1. **The app:** the newest five builds stay on the [releases page](https://github.com/hufle-beep/Selene-loop/releases) as `android-build-N`. A newer app cannot be installed over with an older one without uninstalling, so copy the save first (More → Saves → Copy this save).
2. **The code:** every push puts a tag `restore/<date>-<commit>` on each of the newest five commits (`.github/workflows/restore-points.yml`).
3. **Fallback branches**, made before a big change and never deleted without the owner's word.

**The notes and checks of 2026-12-27 to 2026-12-30** (new roadmaps, still 0.64.0, 0.85.0, 0.91.0, 0.95.0 with steps 5 and 6 closed, and 0.98.0; the slower old saves, still 0.90.0; the checks for saves, still 0.100.0; the shorter wait for checks, still 0.104.0) changed nothing in the game. What stood there before is word for word in `roadmap-done.md`.

**Going back past 0.105.0:** nothing is lost. The save is the same; studies go on after a level again, and a return clears waiting points.

**Going back past 0.104.0:** nothing is lost. The save is the same; a paused game goes on at 1×, and what was stored stays.

**Going back past 0.103.0:** nothing of the game is lost. The save has the same version; an older build drops the automations bought, and everything opens with its sections again. Back in 0.103.0 the game has what ran by itself there at the first level; further levels are bought anew.

**Going back past 0.102.0:** nothing is lost. The save is the same; free speeds are gone, and 20× and 50× open with their sections again.

**Going back past 0.101.0:** nothing is lost. The save is the same; the volume sliders keep their places, and below 50% they are quieter again.

**Going back past 0.100.0:** nothing is lost. The save is the same; on Tessaly what is under way takes half as long there, once. The Eddy's switch stays as it stands, and in a new game it starts off again.

**Going back past 0.99.0:** nothing is lost. The save is the same.

**Going back past 0.98.0:** nothing of the game is lost. The save is the same; the root beds hurry the next K-7 by 4% again, and six late turnings leave as much as before. In one of those still under way levels can be bought again, but those 0.98.0 cut on loading stay gone.

**Going back past 0.97.0:** nothing of the game is lost. The save has the same version; an older build drops the looks met and the moment the site was whole. The new stories stay in the save and are not shown there. Back in 0.97.0 the first look and the one of the day are there again, and the hour until the forest comes begins anew if it had not come yet.

**Going back past 0.96.0:** nothing of the game is lost. The save has the same version; an older build drops what WARDEN leans on, so a turning under way goes on without its strength, and the page keeps its brown.

**Going back past 0.95.0:** nothing of the game is lost. The save has the same version; an older build drops the Eddy’s order and the switch for planting, so the Eddy waits for its button and only attuned kinds plant themselves.

**Going back past 0.94.0 or 0.93.0:** nothing is lost. The save is the same.

**Going back past 0.92.0:** nothing is lost. The save is the same; the log stands in full again, and an older build leaves out the waking “Turned at the edge”.

**Going back past 0.91.0:** nothing is lost. The save is the same; a story left unread in a turning that ended is offered at home once more.

**Going back past 0.90.0:** nothing is lost. The save is the same; the listening roots bring only echoes again, and three third turnings hold only their own part back. In one of those still under way the second part may be filled again, but levels that 0.90.0 cut on loading stay gone.

**Going back past 0.89.0:** nothing is lost. The save is the same.

**Going back past 0.88.0:** nothing of the game is lost. The save has the same version; an older build shows the years in the Ship log as it did before and drops those kept, and they don't come back.

**Going back past 0.87.0:** nothing is lost. The save is the same; a wide screen has two columns again, Back leaves from everywhere, and the app is no longer offered for save files.

**Going back past 0.86.0:** nothing is lost. The save is the same; the list of what has been seen stays on the device unused.

**Going back past 0.85.0:** nothing is lost. The save is the same; the list of questions already read stays on the device unused.

**Going back past 0.84.0, 0.76.0, 0.67.0, 0.66.0 or 0.64.0:** nothing is lost. The save is the same.

**Going back past 0.83.0:** nothing is lost. The save is the same; won stray turnings look like the others again.

**Going back past 0.82.0:** nothing is lost. The save is the same; the stray turnings have their old names and a card each.

**Going back past 0.81.0:** nothing is lost. The save is the same; the core’s button fills every place evenly again, and the last two turnings of round 3 leave a tenth.

**Going back past 0.80.0:** nothing is lost. The save is the same; older builds can't read a packed save (it begins with `SEL1:`), and show everything at full size.

**Going back past 0.79.0:** nothing is lost. The save is the same; the bonuses go, and the next turning comes in the old order.

**Going back past 0.78.0:** nothing is lost. The save is the same; everything goes at normal speed again.

**Going back past 0.77.0:** nothing is lost. The save is the same; the last eight turnings are easier again, and levels of The remainder and All hands stay.

**Going back past 0.75.0:** nothing is lost. The save is the same; switches that turned themselves on stay on. One of the old pop-ups about a new switch can come once more.

**Going back past 0.74.0:** nothing is lost. The save is the same; a turning under way goes on, with the stored time in it.

**Going back past 0.65.0, 0.63.0 or anything older:** `restore-points-2.md`.

## Fallback branches
| Branch | What it holds |
|---|---|
| `fallback/2026-12-30-before-library` | 0.104.0 (`8fb8ee0`), before studies like a library |
| `fallback/2026-12-30-before-automations-later` | 0.102.0 (`31c31d2`), before the automations bought with sap in the save |
| `fallback/2026-12-29-before-one-step` | 0.99.0 (`f42eb20`), before one step a second on Tessaly, which halves what is under way on loading |
| `fallback/2026-12-29-before-root-beds` | 0.97.0 (`cc842b2`), before stronger root beds and less left in six late turnings, which cuts levels on loading |
| `fallback/2026-12-29-before-known` | 0.96.0 (`4703e1b`), before the looks met and the moment the site was whole in the save |
| `fallback/2026-12-29-before-strengths` | 0.95.0 (`95b2ad9`), before what WARDEN leans on in the save |
| `fallback/2026-12-29-before-orders` | 0.94.0 (`a6c370f`), before the Eddy’s order and the switch for planting in the save |
| `fallback/2026-12-28-before-story-years` | 0.87.0 (`424b28b`), before each story keeps its year in the save |
| `fallback/2026-12-28-before-three-columns` | 0.86.0 (`04cbee3`), before the third column, Back and opening saves |
| `fallback/2026-12-27-before-switches` | 0.74.0 (`059a2a3`), before the switches turn themselves on |
| `fallback/2026-12-27-before-one-store` | 0.73.0 (`55aeb6a`), before the one store of stored time and the end of held turnings |
| `fallback/2026-12-22-before-folders` | 0.1.0 (`6c16342`), the game as one file, before it was split into folders |
| `fallback/2026-12-22-before-studies` | 0.3.5 (`e87f6bb`), before the studies and save format 2 |
| `fallback/2026-12-22-before-slow-pulse` | 0.4.0 (`7334aa2`), before the 5-second first pulse |
| `fallback/2026-12-22-before-section-automation` | 0.4.1 (`dbc29ec`), before automation per section and its two new switches in the save |
| `fallback/2026-12-22-before-menu-redesign` | 0.5.0 (`92f8b99`), before the new menu |
| `fallback/2026-12-22-before-gardens` | 0.6.0 (`afee5bb`), before the seedlings in the save and the new pulse speed |
| `fallback/2026-12-22-before-returns-last` | 0.7.0 (`fb93899`), before returns moved to the end of Act I's core |
| `fallback/2026-12-22-before-ember-crown` | 0.8.0 (`7b6738c`), before the Ember Crown's fire and its entries in the save |
| `fallback/2026-12-22-before-growth-chain` | 0.9.0 (`7a74eac`), before growths buy the ones before them and the new first prices |
| `fallback/2026-12-22-before-smooth-start` | 0.10.0 (`4fbbed4`), before the second way to the Galleries |
| `fallback/2026-12-23-before-living-trunk` | 0.11.0 (`c738664`), before the trunk page and the two new entries in the save |
| `fallback/2026-12-23-before-painted-wood` | 0.12.0 (`2aae353`), before the painted look |
| `fallback/2026-12-23-before-text-rewrite` | 0.13.0 (`30d0be7`), before the story was rewritten |
| `fallback/2026-12-23-before-ship` | 0.15.0 (`e64110b`), before the turning ship and the drifting rooms |
| `fallback/2026-12-23-before-clean-numbers` | 0.16.0 (`93e9865`), before the clean final numbers |
| `fallback/2026-12-23-before-menu-pictures` | 0.18.0 (`45d9a28`), before the painted menus and the light |
| `fallback/2026-12-23-before-stored-time` | 0.19.0 (`2adad7f`), before stored time and its five entries in the save |
| `fallback/2026-12-23-before-roots-follow` | 0.20.0 (`a717617`), before Roots that follow the last life and their two entries in the save |
| `fallback/2026-12-23-before-kindling` | 0.21.0 (`2eebee7`), before the kindling and its three new entries in the save |
| `fallback/2026-12-23-before-act2` | 0.22.0 (`8816916`), before Act II's sections and three new entries in the save |
| `fallback/2026-12-23-before-wintering` | 0.23.0 (`abfc5e3`), before wintering and its two new entries in the save |
| `fallback/2026-12-23-before-fight` | 0.24.0 (`2f7c056`), before the watch and its two new entries in the save |
| `fallback/2026-12-23-before-ring-rise` | 0.25.0 (`2716087`), before the growing ring rise, the slower bonuses and the new entry in the save |
| `fallback/2026-12-23-before-the-eddy` | 0.26.0 (`900efcf`), before the Eddy, its full reset and the new entry in the save |
| `fallback/2026-12-23-before-moving-k7s` | 0.27.0 (`ddd884f`), before K-7s can be moved and the new entry in the save |
| `fallback/2026-12-23-before-eddy-points` | 0.28.0 (`800364c`), before the Eddy's points and their three new entries in the save |
| `fallback/2026-12-24-before-returns-by-themselves` | 0.29.4 (`e59bedd`), before returns by themselves and their new entry in the save |
| `fallback/2026-12-24-before-surviving-errors` | 0.31.0 (`822007a`), before the game survives its own errors and two new entries in the save |
| `fallback/2026-12-24-before-feats` | 0.32.0 (`027a8a0`), before even steps, feats and their new entry in the save |
| `fallback/2026-12-24-before-open-eddy` | 0.33.0 (`78305d3`), before the Eddy stays open after Tessaly |
| `fallback/2026-12-24-before-things-left-alone` | 0.34.0 (`f0fbc44`), before things left alone and six new entries in the save |
| `fallback/2026-12-24-before-k7s-left-alone` | 0.35.0 (`bf68784`), before the K-7s left alone and the statistics in the tally |
| `fallback/2026-12-24-before-bigger-sap` | 0.36.0 (`6ff8ca4`), before sap in a larger unit and save format 3 |
| `fallback/2026-12-24-before-fresh-challenges` | 0.37.0 (`864d3a4`), before the challenges and save format 4 |
| `fallback/2026-12-24-before-harder-rounds` | 0.38.0 (`5c6a541`), before rounds two and three and save format 5 |
| `fallback/2026-12-24-before-pairs` | 0.40.0 (`5062813`), before several parts struck at once and save format 6 |
| `fallback/2026-12-25-before-outgrown-eddy` | 0.41.0 (`6b987f8`), before the seven gifts of the Eddy |
| `fallback/2026-12-25-before-stronger-pulses` | 0.42.0 (`32ee6d6`), before finished groups make each pulse count more |
| `fallback/2026-12-25-before-more-feats` | 0.43.0 (`ea6aa7f`), before the feats from the fire to the hive ship |
| `fallback/2026-12-25-before-feats-after-orbit` | 0.44.0 (`6a2d97f`), before the feats after orbit and the New bark rule |
| `fallback/2026-12-25-before-eddy-by-itself` | 0.45.1 (`1dbcb0c`), before the Eddy by itself and its new entry in the save |
| `fallback/2026-12-25-before-earned-switches` | 0.46.0 (`054d1e8`), before switches that come along and the next turning by itself |
| `fallback/2026-12-25-before-earlier-switches` | 0.48.0 (`7e11932`), before both switches of the Grafts page with the first return |
| `fallback/2026-12-25-before-turning-returns` | 0.47.0 (`96e3c58`), before returns by themselves in the turnings |
| `fallback/2026-12-25-before-lasting-memory` | 0.49.0 (`7ff5180`), before the memory after orbit and its new entry in the save |
| `fallback/2026-12-25-before-lasting-root` | 0.50.0 (`c42e0f9`), before the root after orbit and its new entry in the save |
| `fallback/2026-12-25-before-higher-ceiling` | 0.51.0 (`9202fb3`), before the raised unit for sap, save format 7 and the study after orbit |
| `fallback/2026-12-25-before-long-brake` | 0.52.0 (`4c6011c`), before the long brake; made for an upgrade that became story alone |
| `fallback/2026-12-25-before-hive-first` | 0.53.0 (`090c01d`), before the hive comes before Tessaly and the chart's new entry in the save |
| `fallback/2026-12-26-before-earlier-roots-and-eddy` | 0.56.0 (`7941693`), before the earlier switch for Roots and the Eddy by itself |
| `fallback/2026-12-26-before-the-landing` | 0.59.0 (`8117578`), before the ground and save version 8 |
| `fallback/2026-12-26-before-years-three-to-five` | 0.61.0 (`7d8c4e5`), before years three to five and save version 9 |
| `fallback/2026-12-26-before-tab-repair` | 0.62.0 (`bbc7890`), before a tab asks whose the slot is and the mark in each save |
| `fallback/2026-12-26-before-five-memories` | 0.62.1 (`37630fb`), before the five memories of Act II and their new entries in the save |
| `fallback/2026-12-28-before-rising-ladder` | 0.76.0 (`52687f0`), before the harder turnings, the cheaper upgrades after orbit and what loading makes of older saves |
| `fallback/2026-12-28-before-double-speed` | 0.77.0 (`47f120f`), before everything went twice as fast |

## Known-good versions, newest first
All with the full check, unless it says otherwise.

| Version | What it is |
|---|---|
| 0.103.0 (`4855e64`) | automations bought with sap |
| 0.102.0 (`31c31d2`) | free speeds behind a hidden switch |
| 0.77.0 | the last eight stray turnings are harder, The remainder and All hands cheaper |
| 0.76.0 (`52687f0`) | checks to trust, no tap lost |
| 0.75.0 (`dd29ec2`) | switches turn themselves on |
| 0.74.0 (`059a2a3`) | the wait before the landing shown, one store of stored time, no holding a turning |
| 0.73.0 (`55aeb6a`) | all about sap |
| 0.72.0 (`eae6d6c`) | stored time and Pause on every page, volume |
| 0.71.0 (`6f4a6cc`) | the switches choose better |
| 0.70.0 (`37a2073`) | stored time that stops, a pause button and a slider |
| 0.69.0 (`0193b9f`) | the way ahead |
| 0.68.0 (`4bd43cd`) | music |
| 0.67.0 (`60946b7`) | more sound |
| 0.66.0 (`6ebbf3a`) | healed wood on the Bark, what is new after an update |
| 0.65.0 (`b3e1f96`) | story and advice |
| 0.64.0 (`79fc6c6`) | pictures in the Log and in 14 more stories |
| 0.62.0 (`bbc7890`) | the whole site on Tessaly |
| 0.59.0 (`8117578`) | quick trips through the Eddy before Tessaly gain nothing |
| 0.58.0 (`6d4e643`) | the first sounds |
| 0.57.0 (`9967cdb`) | Roots place themselves sooner, the Eddy by itself until Tessaly |
| 0.56.0 (`7941693`) | Selene's tips grow into the ring |
| 0.55.0 (`2091198`) | how Act II ends |
| 0.54.0 (`613e7e1`) | the hive before Tessaly, and the chart of the system |
| 0.53.0 (`090c01d`) | the long brake, told |
| 0.52.0 (`4c6011c`) | The remainder, a study after orbit; sap up to 1.3e600 |
| 0.51.0 (`9202fb3`) | the Plumb root, a root after orbit |
| 0.50.0 (`c42e0f9`) | All hands, a memory after orbit |
| 0.49.0 (`7ff5180`) | both switches of the Grafts page with the first return |
| 0.48.0 (`7e11932`) | returns by themselves in the turnings, a fuller away report |
| 0.47.0 (`96e3c58`) | switches that come along, the next turning by itself |
| 0.45.1 (`1dbcb0c`) | one root point back at a time |
| 0.45.0 (`e3306ba`) | 24 feats after orbit, New bark no longer waits for Ash glaze |
| 0.44.0 (`6a2d97f`) | 24 more feats, up to the hive ship |
| 0.43.0 (`ea6aa7f`) | finished groups make each pulse count more |
| 0.42.0 (`32ee6d6`) | she outgrows the Eddy |
| 0.41.0 (`6b987f8`) | several parts struck at once |
| 0.40.0 (`5062813`) | every round won 5% for everything, 48 hours for time away |
| 0.39.0 (`52f6aac`) | rounds two and three of the stray turnings; all but the speed of a week away (22 s of 20), owner's pick |
| 0.38.0 (`5c6a541`) | the stray turnings, a fresh game beside the normal one |
| 0.37.0 (`864d3a4`) | sap in a larger unit from orbit on |
| 0.36.0 (`6ff8ca4`) | K-7s left alone, and the full tally |
| 0.35.0 (`bf68784`) | things left alone, a tally of the times through the Eddy |
| 0.34.0 (`f0fbc44`) | the Eddy stays open after Tessaly |
| 0.33.0 (`78305d3`) | even steps and feats |
| 0.32.0 (`027a8a0`) | the game survives its own errors |
| 0.31.0 (`822007a`) | saves that can't be lost |
| 0.30.0 (`ff3e013`) | returns by themselves, faster stored time |
| 0.29.4 (`e59bedd`) | a calmer picture that rests, for battery and heat |
| 0.29.3 (`06c8a1e`) | Roots follow the last life alone, echoes buy one of each |
| 0.29.2 (`e18fd91`) | Tessaly waits for three times through the Eddy |
| 0.29.1 (`7d24ef1`) | the Eddy's hint waits for a higher fire |
| 0.29.0 (`cabe804`) | the Eddy as a return with points, a Selene who grows |
| 0.28.0 (`800364c`) | K-7s that can be moved, the Ship log from oldest to newest |
| 0.27.0 (`ddd884f`) | the Eddy: core memories, three gifts, a full reset of Act II |
| 0.26.0 (`900efcf`) | rings that rise by more and more, slower bonuses |
| 0.25.0 (`2716087`) | the watch, and the arrival in orbit |
| 0.24.0 (`2f7c056`) | wintering, the second kind of return |
| 0.23.0 (`abfc5e3`) | Act II's five sections, K-7s like the last return |
| 0.22.0 (`8816916`) | the kindling and the end of Act I |
| 0.21.0 (`2eebee7`) | Roots that follow the last life |
| 0.20.0 (`a717617`) | stored time |
| 0.19.0 (`2adad7f`) | a picture for each menu, light that grows with every level |
| 0.18.0 (`45d9a28`) | Selene in the header on every page |
| 0.17.0 (`3062742`) | clean final numbers at the same pace |
| 0.16.0 (`93e9865`) | the turning ship, drifting rooms, no blue circle |
| 0.15.0 (`e64110b`) | the voyage's year in the Ship log |
| 0.14.0 (`653c479`) | the texts in one voice, mending then pruning on the Bark |
| 0.13.0 (`30d0be7`) | painted heartwood: pictures, buttons, moving parts |
| 0.12.0 (`2aae353`) | the Bark as a living trunk, New bark and Nurse logs |
| 0.11.0 (`c738664`) | a smoother start, automatic Roots on the lit tree |
| 0.10.0 (`4fbbed4`) | growths buy the ones before them, new first prices |
| 0.9.0 (`7a74eac`) | the Ember Crown: a fire that makes every pulse count more often |
| 0.8.0 (`7b6738c`) | returns last, Roots and Grafts change places, upgrades that grow with every section |
| 0.7.0 (`fb93899`) | the Canopy Gardens, pulses that shorten with progress |
| 0.6.0 (`afee5bb`) | the menu redesign |
| 0.5.0 (`92f8b99`) | automation per section |
| 0.4.1 (`dbc29ec`) | 5-second first pulse |
| 0.4.0 (`7334aa2`) | WARDEN's studies, save format 2 |
| 0.3.5 (`e87f6bb`) | the hint when pulse rings get slow |
| 0.3.4 (`ac75243`) | the rings countdown on the return button |
| 0.3.3 (`aae29eb`) | the Spend echoes button |
| 0.3.2 (`f823619`) | automation from the first Runner, by choice |
| 0.3.1 (`01b09e9`) | pulse rings fill from 0 |
| 0.3.0 (`9f5edb6`) | no bonus for buying, early automation |
| 0.2.0 (last commit `ffac81b`) | Roots page A, web version, Android app |
| 0.1.0 (`6c16342`) | the core loop |
