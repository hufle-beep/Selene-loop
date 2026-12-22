# Changelog

Newest first. Past 20,000 bytes the oldest entries move word for word to `changelog-2.md`.

## 0.2.0 (2026-12-22): the Roots page, the web address, the Android app
Owner's picks and asks: Roots page A (LC + MT + CC + GH), "create the android app and the game link too", "look to ST-Shared and Ash and Bone" for app, structure and workflow, "establish a roadmap".
- **Roots page:** the loop console, root memory as a tree of hexagons with levels and a panel for now and next, green, yellow and red cost colours, and grafts as a honeycomb (moved here from Ship). Balance and saves unchanged.
- **Android app** (`android/`, `.github/workflows/android.yml`), adapted from Bone and Ash: finds its own updates, shares a save as a file, keeps the last five builds.
- **Web version:** plays offline after the first visit (`sw.js`), installable (`manifest.webmanifest`).
- **Structure as in Bone and Ash:** `js/`, `css/`, `icons/`, `project/`, `tools/`, `tests/`; a restore point on each of the newest five commits; `tools/onefile.js` packs a single-file copy.
- **Tests:** `tests/project.test.js` (shipped files, versions, ids, app key, no secrets, doc sizes); browser checks for the Roots page, the app and offline play. The browser checks now run over http: Chrome can drop a file:// page's storage on a reload, which made "time away is reported" fail now and then.

## 0.1.0 (2026-12-22): the core loop
Owner's pick B: CH + RR + GR + DW + AU (`project/options-core.md`).
- Six growths, pulses, sap and pulse rings, returns, echoes and eight root memories.
- Seedling Vaults, Taproot Galleries (five grafts), The Shattered Bark (80 wounds, four upgrades), up to the Heartwood's door.
- Growths and grafts by themselves from the fifth return; time away for up to seven days.
- 22 story moments, Ship log, options, three save slots, save as text, help.
