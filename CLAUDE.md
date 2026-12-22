# Rules for Selene Loop

Taken over from Bone and Ash, Shared-ST and Long Patience. Read `project/handover.md` first in a new chat.

1. **Options first, and the pick is the go.** The owner asks or reports. Claude analyses and lays out options without editing. The owner picks. Claude builds, checks and pushes that pick, then stops. A request is not a go, and a pick covers one push.
2. **How options are laid out:** every analysed part first, each with its own measured numbers, also the parts no option uses. Then the options, each naming its parts, with combined numbers and trade-offs, marked 🟢 🟡 🟠 🔴 from most to least effective, saying what was measured. The recommended one says "(recommended)", and why. Anything not analysed yet is named only as "open, options later".
3. Allowed without asking: reading, tests, bots, simulations.
4. **Checks:** `bash tools/check.sh` before every push that changes the game. Every push adds or updates the tests for what it changes. If a check shows a problem, stop and report it with the numbers. Pinned bot times change only with a balance change the owner picked.
5. **Saves are never orphaned.** Internal ids and storage keys never change. A new save version keeps reading the old ones and adds a fixture in `tests/fixtures/`.
6. **Docs:** every push updates `project/handover.md`, `roadmap.md`, `changelog.md` and `restore-points.md`. Git history is never rewritten.
7. **Lore:** Selene is "she", never with an article. Seedlings, deadwood, sap and echoes are the words. The voyage is 480 years, and the shower came at year 120. In-game time only, no invented day counts. Avoid "X, not Y" phrasing.
