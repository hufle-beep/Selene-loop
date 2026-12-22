# Core mechanics: options (2026-12-22)

Nothing is built yet. Numbers come from a rough pacing model with two bots, not from a game: **open** keeps the game open all the time; **check-in** looks in every 3 hours between 8:00 and 23:00. Reproduce with `TH=1e6,1e12,1e22,1e36,1e54,1e75 node pacing-cases.js A`. Halving the model's time step moved the full Act I from 12.8 to 12.2 h (open) and from 70.7 to 65.0 h (check-in), so read the numbers as rough.

## From CIFI to Selene
| CIFI | Here | Story reason (Long Patience) |
|---|---|---|
| Cells | Sap | Selene's sap flow is failing; you restore it |
| Generators MK1-MK8, each making the tier below | Growths, each growing the tier below | She is grown from living wood |
| Ticks | Pulses of the Heartwood | The ship's slow heartbeat |
| Tick Loops and Cell Loops | Pulse rings and sap rings | Growth rings in the wood |
| Loop Reset, minimum loops rising each time | Return to the roots, minimum rings rising | A seedling withers; the next K-7 sprouts |
| Mod Points and Loop Mods | Echoes and root memory | What a seedling learned seeps back through the roots |
| Ships, each opening one mechanic | Sections of Selene, each opening one mechanic | Long Patience's Act I route |
| Ship installs, diminishing returns | Grafts | Boughs grafted into a section |
| Shards from Operations | Deadwood from mended wounds | The Shattered Bark |
| Research | WARDEN's studies | The Heartwood |
| Crew and missions | Tended seedlings | The Canopy Gardens |

## Parts measured (whole Act I; "without it" = hours to the kindling, all other parts in)
All in: 12.8 h open, 70.7 h check-in.

| Part | What it is | Without it: open / check-in |
|---|---|---|
| CH | Growth chain, pulses | the base, not removable |
| RR | Rings, return, echoes, root memory | the base, not removable; first return after 4.7 min |
| GR | Grafts (Taproot Galleries) | 16.8 / 107.5 h |
| DW | Deadwood (Shattered Bark) | 18.1 / 119.5 h |
| ST | WARDEN's studies (Heartwood) | 28.5 / 339.1 h |
| CR | Tended seedlings (Canopy Gardens) | 18.8 / 114.6 h |
| AU | Automatic buying from the 5th return | same hours; 343 -> 46,750 actions (open) |
| HO | Hands-on work, as in Long Patience, x2 to x5 output while open | not used: 12.8 -> 12.4 / 11.2 h only, and further from CIFI |

## Options
Colour: how many of CIFI's core systems are in (the seven parts CH, RR, GR, DW, ST, CR, AU).
- 🟢 **A, all of Act I:** CH + RR + GR + DW + ST + CR + AU (7 of 7). Ends at the kindling: 12.8 h open, 70.7 h check-in. Longest wait for something new when open: 67 min. Most to build and tune before you can play.
- 🟡 **B, the core loop (recommended):** CH + RR + GR + DW + AU (5 of 7). Three sections, ends at the Heartwood's door: 2.4 h open, about 13 to 24 h check-in. Longest wait when open: 11 min. ST and CR come as later pushes, each with its own options.
- 🟠 **C, the smallest loop:** CH + RR (2 of 7). Seedling Vaults only, ends at the Taproot Galleries: 0.3 h open, about 3 h check-in.
- 🔴 Dropped: CH + RR + GR + AU stretched over all of Act I. 156.6 h open, 625.6 h check-in, with one wait of 42 h for something new.

## Tests that come with any pick
Rules in one file without screen access, as in your games. Rule tests, bot runs with pinned times, offline time equal to online time, save round trips and old-save fixtures, a browser check of every tab, and one parallel check script.

## Still open, options later
Game title, repository, Act II, the mechanic of the Ember Crown.

## Sources
- https://cifi.game-vault.net/wiki/Generators
- https://cifi.game-vault.net/wiki/Loops
- https://cifi.game-vault.net/wiki/Loop_Modifiers
- https://cifi.game-vault.net/wiki/The_Demeter
- https://cifi.game-vault.net/wiki/Guide:Beginners_Guide
- https://cifi.game-vault.net/wiki/Guide:The_Zeus_and_Academy_Guide
- https://github.com/hufle-beep/Long-patience and https://github.com/hufle-beep/bone-and-ash
