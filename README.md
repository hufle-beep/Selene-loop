# Selene Loop

An idle incremental game aboard *Selene*, a colony ship grown from living wood. Its core mechanics are inspired by CIFI (Cell: Idle Factory Incremental); its story and setting come from [Long Patience](https://github.com/hufle-beep/Long-patience) (*Selene: Tidelocked*).

You are K-7, a seedling grown for a single task. Year 120 of 480: a meteor shower has torn the hull, the sap has stopped and 3,112 sleepers know nothing about it. Put down a root. When this life ends, what you learned seeps back through the roots into the next K-7.

*Made with AI: programmed with the help of Claude by Anthropic. The texts are placeholders for now.*

## Play

- **In the browser:** https://hufle-beep.github.io/Selene-loop/ (on a phone or a PC; after the first visit it also works offline).
- **Android app:** [SeleneLoop.apk](https://github.com/hufle-beep/Selene-loop/releases/download/android-latest/SeleneLoop.apk). Open the file on the phone to install it. The app finds its own updates under **More**.

The game saves by itself, in the browser or the app you play in. The two don't share saves; **More → Copy this save** moves one or keeps it safe.

## How it works

Each part gets its own page once it opens; the bar at the top shows what comes next.

- **Growths** make sap and each other, once every **pulse** of the Heartwood.
- **Rings** close as a seedling makes sap and lives through pulses. With enough of them it can **return to the roots** for **echoes**.
- Echoes buy **root memory**, which is kept for good.
- **Taproot Galleries:** every ring gives a **graft** to place, until the next return.
- **The Shattered Bark:** mended wounds give **deadwood** for permanent upgrades.
- **The Heartwood:** once WARDEN is remembered, pulses give points for its **studies**, which are kept for good.
- **The Canopy Gardens:** seedlings grow up there one after another, and each works for good at the post you choose.
- Pulses get shorter with every section, every remembered growth and the upgrades that say so.
- Each section opens automation for the one before it: the Galleries for growths, the Bark for grafts and root memory, the Heartwood for deadwood. The dearest affordable goes first, and grafts follow your order. You choose what, with a switch for each. Selene also grows while the game is closed.

## Working on it

`CLAUDE.md` holds the rules, `project/handover.md` how it is built and where it stands, `project/roadmap.md` what comes next. `bash tools/check.sh` runs every check.
