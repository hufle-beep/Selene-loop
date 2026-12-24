# Cold review checklist

For a reviewer who has not seen the build. Read the diff, this list and `handover.md`; run what you like, change nothing. Give each finding a severity (high, medium, low), the place, and how to see it. Each review adds what it found new here. Stays under 16,000 bytes.

- **Rules:** can anything be bought twice, for less than its price, or go below zero? Does time away still equal time played? Does a return keep and clear what the texts say?
- **Saves:** does every fixture still load with nothing lost? What does a tampered or half-written save do? Is any id or storage key gone?
- **Balance:** did the pinned bot times move without a pick? Is there a wait far longer than the ones before it?
- **Texts:** do numbers on the screen match the rule behind them? Lore wording as in `CLAUDE.md`.
- **Tests:** would the new tests fail if the change were undone?
- **Outside world:** any new address, permission or data that leaves the device?

## Found so far
- 0.33.0 (cold review): a short word on the screen that a second one replaces within a pulse, so the result of a return can't be read; a count of what is new that starts after the first pulses have been played.
- 0.32.0 (cold review): an error on the way on from an error, which closes the only pop-up; a page that says nothing was changed when it can't know; a second clock (event times) trusted without a way out; a copy of an object with a getter, which freezes its text; a guard with no test that fails without it.
- 0.31.0 (cold review): one safety copy that every change of game overwrites is gone after the second change; a pop-up that stops the game and closes without a way on; a test that moves the clock while the game's own tick puts it back; a read that fails taken for "nothing there", in every place that reads, and not only the first.
- 0.29.3 (cold review): a rule that only copies the last life leaves out for good what that life could not have yet, or what was closed in it; points that used to be placed again at once and now wait: a tap that lays things out anew then loses the player's work, and a question asked at every pulse finds nothing for hours.
- 0.29.2 (cold review): a gate put in front of a section lets what lies behind it be reached first, so look for every rule that took "past this number" to mean "past this section"; a state read from this life that a return wipes while its reason stands.
- 0.29.1 (cold review): a help line that gives a rule and leaves out its lower limit.
- 0.29.0 (cold review and the full check): a list that finds "the next one" and meets an entry not everyone can get; a value inside a built page that its key does not name; an old limit in the save that a raised goal now passes; story tied to a number that converting an old save fills at once (left: it tells such a player why Selene is suddenly larger and the goals are higher); a drawing that fails when a caller leaves out a new part of the state; a new factor asked for many times a pulse, which made a week away a third slower.
- 0.30.0 (cold review): a page keyed to a count that only the player used to change is now rebuilt while it is read, folds shut and jumps to the button that had the focus; automation that ends lives early cuts a remembered order to its shortest life; a switch's text names what is still closed or already over.
- 0.28.0 (cold review and the full check): again a comment that swallows the rest of its line, this time another button's handler; a new name in the rules that a browser check already used for its own.
- 0.27.0 (cold review): story written for one order of events that play mostly takes the other way round; a kept choice that points at something the reset has closed; controls hidden by a count the reset puts back to 0 while what they set goes on; a bar tied to "was done once" when the work can start again; an open question whose premise ends behind it; a measuring script that kept a clock and reset what counts from it.
- 0.26.0 (cold review): a goal raised for new games takes it back from an older save that had half made it; more levels on something that was full close what its fullness had opened, and the bar still named the old next thing; a reset of a new counter that no fast test noticed.
- 0.25.0 (cold review and the redraw): a picture redrawn after its text was approved can contradict it (broad Thorns, a mind no bigger than two fists); a pop-up that lists what stays and forgets the newest thing; a check that counts every tab and trips over a hidden one.
- 0.24.0 (cold review): a new reset makes every older "for good" untrue, also in `README.md` and in story already told; a story line that boasts a number which fell; an open question whose numbers go stale while the game runs on behind it; a reset in the middle of a catch-up, whose report then counts backwards.
- 0.23.0 (cold review): a rule that takes its own result as its next target drifts, and a test with one round misses it; a choice that looks taken while the switch it needs is off; story that announces what an older save has had for long.
- 0.22.0 (cold review): something that rests for a while and wakes again is forgotten by what copies the last life; a text rewritten for a new rule never reaches players who were told the old one; a help entry tied to a state that can now end again.
- 0.21.0 (cold review): a new branch that returns before an older safeguard further down (points stuck on a root that does nothing any more); a remembered list wiped by an empty life; a list that names what is still closed.
- 0.20.0 (cold review): a snapshot taken for an open question and put back after another pop-up changed the same number; a save made before the answer that forgets what the question was about; pop-up buttons that still work during a catch-up; an Escape handler that serves only some pop-ups; a switch that a short absence forgets; a comment that swallows the rest of its line.
- 0.17.0 (cold review and the full check): a page that works out an upgrade's effect with its own copy of the number; a test that divides out just what makes a text wrong; a whole number that the number format still shows with decimals.
- 0.15.0 (cold review): a number worked out anew at each look, from a table of when things happen, can move after it was shown; a test that fills a list all at once hides the order play fills it in; old saves hold moments told under older rules.
- 0.12.0 (cold review): a new use for something one post brings makes a loop that sharing out hides, so measure every post; a panel that opens half behind the bottom bar, which a check for sideways overflow lets pass.
- 0.11.0 (cold review): a longer line in the fixed top bar that wraps on phones, which the layout check lets pass; a help sentence missing from the key that rebuilds its page.
- 0.10.0 (cold review): averages over start times that hide a jump at the evening's edge; players who do almost nothing at the start, whom no bot plays.
- 0.9.0 (cold review): automation that goes on paying for something that has stopped working; a story text that names a switch some players don't have yet; a new factor shown in one place and tested only there.
- 0.8.0 (cold review): a switch that only adds and never moves is beaten by taking all back by hand; a rule that only runs on an action misses saves that already meet it; a goal tied to one section number when a game can skip past it.
- 0.5.0 (cold review): a switch that vanishes when it is turned off; help that names sections still closed; a switch whose look depends on the page being rebuilt, with no test for it.
- 0.4.1 (cold review): medians that hide new outliers; a check that something is absent, made on a page where it could never show; a floor that stronger bonuses reach sooner.
- 0.4.0 (cold review): a word on the page that only a rebuild changes; two changes in one push whose numbers were credited to one of them; what an older build does with a newer save.
- 0.3.5 (cold review): a time on the screen that doesn't say whether it is the whole or what is left; a bot number that only holds for one early choice (Boughs or none).
- 0.2.0 (planted faults): a memory's effect text, the switch to scientific numbers at 1e36 and the rounding of a tampered save had no test; neither had a return at exactly the rings needed.
- 0.3.0 (cold review): inherited names such as `constructor` in id lists of a tampered save, "off by default" against "chosen off" in old saves, and the root `README.md` when a rule changes.
- 0.3.1 (cold review): lives saved under older amounts can show an overfull ring until the next pulse; `tools/bot.js` must still play older rules (`JS=<folder>`).
- 0.3.3 (cold review): single bot runs and averages side by side without saying which is which; keyboard focus is lost when a tap rebuilds the page (left as it is).
- 0.3.2 (cold review): switches saved as on before the player could see them; a story text that names one way to reach a moment when there are two.
