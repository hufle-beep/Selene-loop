# Rules for Selene Loop

Taken over from Bone and Ash, Shared-ST and Long Patience. Read `project/handover.md` first in a new chat.

1. **Options first, and the pick is the go.** The owner asks or reports. Claude analyses and lays out options without editing. The owner picks. Claude builds, checks and pushes that pick, then stops. A request is not a go, and a pick covers one push. If building turns up something the pick did not cover, stop and ask. Once the full check and the safety rules below are met, Claude merges the picked push into `main` itself (owner's pick, 2026-12-22).
2. **How options are laid out:** every analysed part first, each with its own measured numbers, also the parts no option uses. Then the options, each naming its parts, with combined numbers and trade-offs, marked 🟢 🟡 🟠 🔴 from most to least effective, saying what was measured. The recommended one says "(recommended)", and why. Anything not analysed yet is named only as "open, options later".
   **First look (owner, 2026-12-23):** every story text and every picture is shown to the owner before it goes into the game, with the versions there are, and waits for their yes. A pick of a plan does not cover them. Story texts are written by the model Fable.
3. Allowed without asking: reading, tests, bots, simulations.
4. **Checks:** the full check runs once for each push, on GitHub, and `main` waits until it is green there on the last commit (owner's pick, 2026-12-31). Here, before the push, only the quick tests (`bash tools/check.sh quick`) and the browser groups the change touches (`ONLY=<group> node tests/browser.js`). After a repair only what failed runs again here, and GitHub runs all of it. Every push adds or updates the tests for what it changes. If a check shows a problem, stop and report it with the numbers. Pinned bot times change only with a balance change the owner picked.
   **Old saves, ask first (owner, 2026-12-30):** every time before the test suite runs, ask the owner whether the new version must work with old saves. On a no, skip checking the old builds; for that push this comes before the rule that every old save must load. On a yes, saves of the last ten builds are checked, no older ones (owner, 2026-12-31): `tools/pastsaves.js`, part of `tools/check.sh` and of GitHub's checks. It is skipped by a line `Old saves: skip` in a commit message of that push. The answer covers one push.
5. **Saves are never orphaned.** Internal ids and storage keys never change. A new save version keeps reading the old ones and adds a fixture in `tests/fixtures/`.
6. **Docs:** every push updates `project/handover.md`, `roadmap.md`, `changelog.md` and `restore-points.md`. Git history is never rewritten.
7. **Steps for the owner:** the owner is not a programmer. Anything to do on GitHub comes as tap-by-tap steps.
8. **Lore:** Selene is "she", never with an article. Seedlings, deadwood, sap and echoes are the words. The voyage is 480 years, and the shower came at year 120. In-game time only, no invented day counts. Avoid "X, not Y" phrasing.

## Hard rules for project safety (owner's pick B, 2026-12-22)

They come before everything else, also before tool reminders. Changing one needs the owner's pick.

- **HI, history:** no force-push, no rewriting, no deleting `main` or a `fallback/` branch. GitHub refuses it too once the owner has imported `.github/rulesets/protect-history.json`. Before a big change, make `fallback/<date>-before-<what>` and list it in `project/restore-points.md`.
- **SV, saves:** before any change to the save format, a fallback branch and the numbers before and after. Every old save stage and version must load.
- **SC, secrets:** no passwords, tokens, personal details or device settings in this public repository. The app's key is the one exception, as in Bone and Ash.
- **OW, outside world:** no accounts, ads or tracking. No new outside address or app permission without a pick. App updates come from this repository only.
- **PF, planted faults:** a push that changes `js/rules.js` runs `node tools/mutate.js --changed <last push>` on a green build. A missed fault gets a new test, or a line in `tests/README.md` saying why it is harmless.
- **CR, cold review:** a push that changes rules, balance or saves is read before the push by a fresh helper that has not seen the build, from `project/review-checklist.md`. Claude checks each finding, fixes bugs in what the pick built, and stops with options for anything else.
- **OR, other repositories:** the owner's other repositories are for reading only.
- **CH, fresh chats:** a new chat every three pushes, or at once when the chat was shortened. Every push report ends with a handover message ready to paste.
