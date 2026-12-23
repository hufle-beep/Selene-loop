# Changelog, older entries

Moved word for word from `changelog.md`. Newest first. The oldest are in `changelog-3.md`.

## 0.13.0 (2026-12-23): painted heartwood
Owner's asks: "smoother and more ornate, more biomechanical and organic/magical wood growth themed"; "B, you can also redraw buttons and animations in this style ... consistency is key". Picks: style B, then "Yes, all of it".
- **Page pictures** for Roots, WARDEN, Gardens, Grafts and Ember, next to the Bark's trunk. **Six growth pictures** in place of the line drawings.
- **Buttons** are carved frames of twined root: dim out of reach, lit when they can be pressed. Hexagons are wood, switches a bead that turns into a pearl, bars sap in a groove.
- **Moving parts:** one flame on the Hearth Tree for each step of the fire, a slow glow on the page pictures, a shine along the bars. The trunk's rings lie on a painted slice of wood. "Moving trunk" off, or the device's own setting, stops all of it.
- Size: 19 new files, about 205 KB, all offline. Load on the Ember page in the test browser: 11.4% with the movement, 9.7% without. Not measured on a phone.
- The page pictures push the content down by 135 to 190 px on a phone. The small icons in the menu stay line drawings: painted ones would blur at 24 px.
- Rules, balance and saves are unchanged. Fallback branch: `fallback/2026-12-23-before-painted-wood`.

## 0.12.0 (2026-12-23): the living trunk, and a use for spare deadwood
Owner's asks: "display the upper limits. for the overflowing deadwood after everything is maxed, there should be a use implemented"; "a new look for the bark menu, themed appropriately"; picks "living trunk for the bark page, please" and "go with your recommendation for deadwood use".
- **The Bark page is a living trunk:** ten bowls grown into the wood round the wound, joined by roots of resin. Tap one to see what it does, then make it. A ring of resin shows its level against its limit, and what can be made glows slowly. The glow rests with "Motion" off.
- **New bark:** every layer doubles all sap. **Nurse logs:** K-7s grow 1.1 times as fast. Both show up once the rest of the Bark is done, cost 20 T deadwood at first and 2.5 times as much each time, and have no last level. "Spend by itself" makes them too. Nurse logs stop at the 99th K-7.
- **The Kiln counts as done once the tree is lit**, where it did nothing more, so its last levels take no more deadwood.
- Bots, after 3 days, always open / 10-minute / 3-minute looks from 8:00: 25 / 6 / 25% of all deadwood unused (was 100%), 78 / 78 / 77 K-7s (was 72 / 72 / 71), best life 1.7e121 / 2.9e128 / 8.4e127 sap (was 3.0e117 / 6.0e123 / 1.6e123). The first level comes after 10.6 / 14.0 / 18.5 h.
- **Price step 2.5** (owner's second pick, "each level costs 2.5 times the last"): the cold review found that at 1.5, sending every K-7 to the breaches beat all else by 25 orders of magnitude. Now the breaches and the sap lines end up equally good.
- Every time up to the lit tree is as in 0.11.0. No pinned time changed.
- A panel opened by a tap now comes fully into view between the bars, also under Roots and Grafts, on small phones and with large text.
- The page is 848 px high on a 390 px phone with everything open. The picture works offline and in the single-file copy.
- Working out a week away takes 15.5 s in the test, was 19.5 on the same machine right after. Prices and powers are kept once worked out; five hours on from the gardens save, every number is the same as in 0.11.0.
- Save format stays 2, two new entries (`bark.newbark`, `bark.log`), 20 more characters. Fallback branch: `fallback/2026-12-23-before-living-trunk`.

## 0.11.0 (2026-12-23): a smoother start, and Roots on the lit tree
Owner's pick: A, after the two weak spots the cold review of 0.10.0 found.
- **The Galleries open after 110 pulses too** (9.2 min), not only at 5,000 sap. Someone who plants one Rootlet and leaves finds Roots after 9 min (was 50), and the Bark after 1.1 h (was 1.5) if they are back by then.
- **Taproots cost 500 sap** (was 1,000). The first one comes about 2 min before the Galleries (was 24 s), and one or two Runners buy themselves before Roots open.
- **Automatic Roots leave out the Ember root once the tree is lit**, where it does nothing, and take its points back. The best life in 2 h after the lit tree makes 4.4e93 sap (was 2.2e93). By hand it can still be placed.
- The bar at the top names both ways to the Galleries and shows how near the nearer one is.
- **Upper limits:** the Bark and WARDEN's studies show each level with its limit, such as "Level 3 of 40" (owner's ask: "display the upper limits").
- 5-second looks, minutes to the Bark / Heartwood: every 30 min 95 / 189 to 77 / 171, every 45 min 118 / 220 to 86 / 189, every hour 104 / 218 to 93 / 212, every 3 h 188 / 379 to 187 / 384.
- Bots, Spend echoes button: every time to the Crown and the lit tree as in 0.10.0, within 0.02 h. No pinned time changed.
- Save format unchanged. An older first life with 110 pulses behind it finds the Galleries open on its next pulse. Fallback branch: `fallback/2026-12-22-before-smooth-start`.

## 0.10.0 (2026-12-22): growths buy the ones before them
Owner's ask: "each generator (growth type) unlocked not only increases, but autobuys the previous ones ... if you have roots, you no longer even have to buy any growths at all ... measure and adjust the relevant numbers so this doesn't lead to a slowdown". Pick A.
- **The chain:** with a Runner, Rootlets buy themselves; with a Taproot, Runners do too. They pay the usual price, dearest affordable first. The newest growth is bought by hand.
- **From the Taproot Galleries on, every growth buys itself**, later ones as soon as Roots open them, in every life. The growth switches are gone.
- **First prices:** Runners 100 sap (was 300), Taproots 1,000 (was 20,000), the Galleries' door 5,000 sap in one life (was 300). At the old numbers the Galleries came before the first Runner, so the chain would never have shown; the chain with the door behind Taproots at the old prices made the Bark and the Crown 8 min later.
- A new game, always open: first Runner after 2.8 min (was 4.3), first Taproot 8.5 (was 13), Galleries 9 (was 3), Boughs bought 28 (was 31).
- Bots, Spend echoes button, hours to the Bark / Heartwood / gardens / returns / Crown, 0.9.0 to 0.10.0: always open 1.06 / 2.14 / 4.16 / 5.32 / 6.89 to 1.04 / 2.13 / 4.16 / 5.31 / 6.88; 10-minute looks 3.10 / 5.58 / 9.49 / 10.64 / 14.85 to 3.08 / 5.55 / 9.47 / 10.62 / 14.84; 3-minute looks 4.58 / 7.83 / 13.44 / 14.90 / 21.34 to 3.23 / 7.37 / 13.15 / 14.66 / 18.68. The big gain with 3-minute looks comes from two of the seven start times (8:00 and 10:00), whose Crown now just makes the evening, 13.5 h instead of 22.5; the other five gain up to 0.6 h. With 1-minute looks the same two start times go the other way, 13.2 to 22.5 h (cold review). The tenth step of the fire stays at 9.6 h. Pinned times changed with this pick.
- **Slower for players who do almost nothing in the first minutes** (cold review): with one Rootlet and then nothing, the Galleries take 50 min instead of 8 and the Bark 90 instead of 66. With 5-second looks every 30 min the Crown takes 9.9 h instead of 9.1. Most other habits are as fast or faster.
- The Taproot's half of the chain hardly shows: the Galleries open 14 to 24 seconds after the first Taproot, before most players see a Runner buy itself.
- Leaving out cheap growths by hand gains 2 min at most, so nothing is lost by letting them buy themselves.
- Running games: open Galleries stay open, growths that were switched off buy themselves now. Of the ten save fixtures from before the Crown's door, 0.8.0 and older, nine reach the Crown as soon as before or sooner; `v1-galleries` takes 4.92 h instead of 4.86.
- Save format stays 2 and no entry is new or gone. `auto` stays in the save, always on, for older builds. Fallback branch: `fallback/2026-12-22-before-growth-chain`.

## 0.9.0 (2026-12-22): the Ember Crown
Owner's asks: "go ember crown"; each new section adds one upgrade to every menu before it. Pick A, "the fire grows with every pulse".
- **The Ember Crown** opens at its door (1e75 sap, unchanged) and has its own page, Ember. The Hearth Tree's fire grows on every pulse, with nothing to press. It has ten steps: the first needs 380,000 heat, each next one 1.8 times as much.
- **Each step makes every pulse count once more**, up to 11 times: growths, sap, pulse rings, wounds, studies, K-7s and the fire itself.
- **Five upgrades that feed it:** Ember root (x1.05, 20 levels), Kiln in the Bark (x1.1, from 100 M deadwood, 12), Hearthfire under WARDEN (x1.2, from 200,000 points, 10), every tended K-7 wherever it works (x1.05), Warm hands in the Grafts (x1.2, from 10 B echoes, 12).
- After the tenth step the tree is lit and the game waits there; the kindling is a later step. Three new story moments, and the Crown's own text is rewritten.
- Bots, Spend echoes button, hours from the Crown's door to the tenth step: always open 2.71 (first step 0.35), 10-minute looks 3.6, 3-minute looks 4.2 (averages of 7 start times). All K-7s placed by hand from the door on: breaches 2.42, sap lines 2.92, root beds 2.93.
- **Nothing before the Crown changed:** all ten older save fixtures reach its door in the same time as in 0.8.0, to the hundredth of an hour, with the same pulse length on loading.
- Games that stood at the door in 0.8.0 are told that it is open. They light the tree in 2.72 h, or in 1.91 and 1.35 h after waiting there for 3 and 8 h.
- Working out a week away takes about 14 s in the test, was 19 s on the same machine: a pulse works out what all growths share only once.
- Save format stays 2: new entries `fire`, `burn`, `life.graft` points in `coal`, `bark.kiln`, `study.hearth`, `mem.warm`, 67 more characters on every save. Saves without them load with the fire cold. Fallback branch: `fallback/2026-12-22-before-ember-crown`.

## 0.8.0 (2026-12-22): returns come last, and every section adds to the ones before
Owner's asks: "switch grafts and roots. follow the Cifi logic more closely"; "push the returns even further back, after the Warden ... available after the crew is awakened ... the number of K-7's able to be used per return"; "with the number of unlocked modules escalating and growing retroactively after each new unlocked section". Pick A.
- **Roots** are now the points for rings (before: grafts), with the ring progress on the same page. They open with the Galleries, which now open at 300 sap (before: the first return, or 1M). Levels of sap, growths, deadwood and study points multiply (x1.1, 1.03, 1.1, 1.12) instead of adding.
- **Growths:** Boughs, Burls and Crowns open for good at 11, 26 and 40 points placed. WARDEN comes with the Heartwood. Neither costs echoes any more.
- **Grafts** are now the returns (before: roots), the last page. They open with the tenth tended K-7. A return needs 60 rings, 0.3 more after each, and brings 10 times the echoes of its rings for every tended K-7. Root memory is called grafted memory.
- **Upgrades that grow:** the Bark adds 1, the Heartwood 2, the gardens 3, returns 4. New: Cradle root, Sounding boards, Cradle beams, Seedling care. Echo root, Marrow lining, Root recall and the listening roots stay out of sight until returns open.
- A tended K-7 takes 4,000 pulses at first (was 1,500).
- **Switches:** Roots with the Bark, always shared out evenly, also when a new root shows up; memory with the Ember Crown.
- Bots, hours to the Heartwood / gardens / Ember Crown, 0.7.0 to 0.8.0: always open 2.38 / 4.61 / 6.97 to 2.14 / 4.16 / 6.89; 10-minute looks 5.7 / 9.9 / 16.3 to 5.6 / 9.5 / 14.8; 3-minute looks 9.5 / 15.6 / 26.0 to 7.8 / 13.4 / 21.3. Pinned times changed with this pick.
- Running games, hours still to go to the Ember Crown, 0.7.0 to 0.8.0: Galleries save 5.81 to 4.82, Bark 4.52 to 3.49, Heartwood door 3.52 to 3.62, with studies 3.34 to 2.35, with every switch 3.21 to 3.20, gardens 0.97 to 0.84, a first life 6.86 to 6.64. Pulse length on loading is unchanged in all seven.
- Save format stays 2: new entries for the four upgrades, and `plan` (the last seedling's order) is gone. A gardens save goes from 3,818 to 3,225 characters, a first life from 1,057 to 1,090. Fallback branch: `fallback/2026-12-22-before-returns-last`.

## 0.7.0 (2026-12-22): the Canopy Gardens, and pulses that shorten with progress
Owner's asks: tended seedlings (CIFI's crew); "revise the speedup of the pulses. Make it escalating instead of one big jump at the beginning"; "as the player advances, the shortening does too, in an escalating manner, like every other upgrade". Pick A.
- **Pulses:** the jump of 2.2 at the first return is gone. Sections speed them up by 1.4, 1.45, 1.5 and 1.55, each remembered growth (Boughs, Burls, Crowns) by 1.4. Quicker heartwood gives 3% a level (was 12%), the Heartbeat graft 3% (was 10%). New: Taut sinews in the Bark (3%) and the study The slow beat (4%). The shortest pulse is 0.1 s (was 0.2 s).
- **Tended seedlings:** once the gardens are open, one grows every 1,500 pulses, each taking 12% longer, up to 99. Each works at one post for good: all sap x2.5, growths made by growths x1.15, echoes x1.3, deadwood x2.2 or study points x1.3. New ones go to a chosen post, or are shared out evenly by a switch; without either they wait. Both start off. WARDEN's desk takes nobody before WARDEN is remembered.
- **A page for the gardens**, and the next door: the Ember Crown at 1e75 sap, closed for now. Saves that had found the gardens as a closed door are told of the opening.
- At 0.1 s the light ring on the small trunk stands still, and pulse upgrades say that they do nothing more.
- Bots, hours to the Heartwood / gardens / Ember Crown with every switch on, 0.6.0 (without seedlings) to 0.7.0: always open 2.68 / 4.53 / 13.1 to 2.38 / 4.61 / 6.97; 10-minute looks 6.2 / 14.8 / 32.6 to 5.7 / 9.9 / 16.3; 3-minute looks 6.8 / 19.8 / 45.1 to 9.5 / 15.6 / 26.0. Pinned times changed with this pick.
- Running games: a pulse goes from 1.05 to 1.48 s after an hour of play, is about the same from two to three hours, longer again from about 3.5 h until the gardens open (0.27 to 0.33 s after 4 hours), and shorter after that.
- Save format stays 2, with new entries (`crew`, `free`, `tp`, `post`, `share`, `bark.sinew`, `study.tempo`), 129 more characters on a save of 3,122. Saves without them load with all of them empty or off. Fallback branch: `fallback/2026-12-22-before-gardens`.

## 0.6.0 (2026-12-22): the menu redesign
Owner's asks: "Each upgrade section gets its own tab ... the sections move out from the ship to the log"; "everything not unlocked stays hidden until it unlocks, but the bar at the top still shows the progress to the next mechanic unlock"; "the growths should be whole pushable buttons". Pick A.
- **Pages:** Growths, Roots, Grafts, Bark and WARDEN in the bottom bar, with icons. Log and More are icons at the top. The Ship page is gone: deadwood is under Bark, the studies under WARDEN, the list of sections in the Log.
- **Out of sight until open:** pages, memories, sealed grafts, later sections, and help about them. Roots comes with the first ring.
- **The bar at the top** also shows the way to the first ring, the first return and WARDEN's 500 echoes.
- **Growths** are whole-card buttons (358 x 72 px at 390 px, were 98 x 48), with the switch below. Their descriptions moved to the help.
- Page heights at 390 px: Roots 1,873 to 1,362 px, with Grafts 625 px on its own; Ship 2,051 px became Bark 779 and WARDEN 880 px. The header is 23 px taller.
- No rule, bot time or save changed. Fallback branch: `fallback/2026-12-22-before-menu-redesign`.

## 0.5.0 (2026-12-22): automation per section
Owner's ask: "gate automation unlocks per section ... unlocking the taproot galleries is what gates the automation for seedling vaults, shattered barks unlocks automation for roots, unlocking the heartwood unlocks automation for the shattered bark"; deadwood "most expensive affordable to cheapest". Pick A.
- **The Taproot Galleries** open the switches for growths (before: the first Runner). The first return now opens the Galleries too, besides 1M sap in one life.
- **The Shattered Bark** opens the switches for grafts and, new, for root memory: it spends the echoes at each return, dearest first, before the next life starts.
- **The Heartwood** opens a new switch for deadwood: the dearest that can be made, looking again after each.
- Every switch starts off. Returns stay by hand, and WARDEN's move-on switch is as before.
- The story, the help, the return dialog and the goal line say so. The help no longer names automation from sections that are still closed.
- Running games: a first life that had its growth switches keeps them, and automatic grafts that are on stay on. Once switched off before the Bark, that switch comes back with the Bark.
- Bots, hours to the Heartwood / to 1e45 sap, 0.4.1 by hand to 0.5.0 with every switch on: always open 2.33 / 4.17 to 2.68 / 4.53; middle of 25 habits 2.79 / 5.03 to 2.82 / 5.79; 10-minute looks 6.1 / 15.6 to 6.2 / 14.8; 3-minute looks 6.8 / 17.3 to 6.8 / 19.8. With root memory left by hand: 2.23 / 4.25, 2.80 / 5.10, 6.0 / 13.3 and 6.8 / 16.6. Pinned times changed with this pick; the player who returns only on the hint goes from 3.46 to 4.33 h.
- Save format stays 2, with two new entries (`autoMem`, `autoBark`), 31 more characters on a save of 3,091. Saves without them load with both off. Fallback branch: `fallback/2026-12-22-before-section-automation`.

## 0.4.1 (2026-12-22): a slower first pulse, woken by the first return
Owner's ask: "The initial pulse should be 5 seconds, not 2, but recalculate the bonuses that reduce the pulse speed, so the overall game takes the same time as now". Picks: A, then A again once the build showed that the Spend echoes button bought the first design's big jump too late.
- A pulse takes 5 seconds in the first life, was 2. The first return wakes the Heartwood: every later life beats 2.2 times as fast.
- The Heartbeat graft gives 10% a level, was 4%. Quicker heartwood stays at 12%.
- The return dialog, the line under the return button, the help and the story after the first return say so.
- Bots, hours before and after, to the Heartwood's door / to 1e45 sap: always open 2.19 / 4.56 to 2.33 / 4.17; middle of 25 habits 2.78 / 5.07 to 2.79 / 5.03; 10-minute looks 5.8 / 12.9 to 6.1 / 15.6; 3-minute looks 7.9 / 17.8 to 6.8 / 17.3. With the Spend echoes button: 2.59 / 4.82 to 2.80 / 4.96, looks 6.5 / 14.7 to 6.5 / 13.9 and 8.3 / 22.6 to 6.8 / 21.8. Pinned times changed with this pick.
- The start is slower: the second Rootlet after 40 seconds (was 16), a return opens after 1.9 minutes (was 0.8). Someone who never returns needs 79.8 h to the door (was 40.4), 3.46 h with the hint. One early return and then none leads to about 25 h if it came within 15 minutes, was 6 minutes. Two of 25 return habits with the Spend echoes button stall the same way, at 28 h; following the hint ends it.
- The shortest pulse stays 0.2 seconds. With ten Heartbeat grafts, Quicker heartwood reaches it at level 16, was 18.
- Save format unchanged. A running game with a return behind it beats 12% slower than before without Heartbeat grafts, and faster with three or more. A game still in its first life beats at 5 seconds from now on.

Older entries, from 0.4.0 down: `changelog-2.md`.
