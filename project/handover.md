# Handover

**Now:** build 0.1.0, the core loop. Next: the owner plays it; then options for the next push.

## How it is built
- `index.html` is the whole game, with no build step. `<script id="logic">` holds the rules and the story, without screen access or randomness. `<script id="ui">` holds the screen, input and saving.
- Everything happens on a pulse, in whole milliseconds, so time away gives exactly what time played gives.
- Saves: `seleneloop.slot.1` to `.3`, a backup `seleneloop.bak.N` from the last good load, damaged ones kept in `seleneloop.damaged.N`. Options: `seleneloop.set`. `fromSave` cleans everything it reads.
- Balance lives in the tables at the top of the logic script.

## Tests (`bash tools/check.sh`)
- `tests/rules.test.js`: the rules, time away against time played, a week away, story and lore wording.
- `tests/saves.test.js`: round trips, old-save fixtures, tampered and foreign files.
- `tests/pacing.test.js`: two bots (`tools/bot.js`) with pinned times.
- `tests/browser.js`: real taps, every tab at 360, 390 and 1280 px, options, slots, damaged saves, a second tab.

## Bot numbers, build 0.1.0
| | Always open | A look every 3 hours |
|---|---|---|
| First return | 4.6 min | |
| Taproot Galleries | 0.34 h | 0.22 h |
| The Shattered Bark | 1.15 h | 5.37 h |
| The Heartwood's door | 2.42 h, 22 returns | 7.42 h, 5 returns |
| Longest wait for something new | 6.4 min | between looks |

The options promised about 2.4 h always open (met) and about a day with a look every 3 hours. That second one came out at 7.4 h.

## Open, options later
Studies (ST) and tended seedlings (CR), Act II, what the Ember Crown does, sound, a web address for playing, an Android build.
