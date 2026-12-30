# The painted pictures (css/art/) and how to remake them

Style "painted heartwood" (owner's pick B, 2026-12-23), drawn on the owner's computer with ComfyUI. The set-up is the one of Bone and Ash.

| File | What |
|---|---|
| `recipes.json` | every picture: prompt, seed, size. The same seed gives the same picture |
| `build.py` | cuts the originals to the game's size, evens out their brightness, frees buttons and beads from their background |
| `menus.py` | the pictures the buttons lie on (Roots, WARDEN, Grafts and the Bark's trunk): size, light, and dark bowls at the places in `SPOT` and `KNOT` in `js/app.js` |
| `storey.py` | the Grafts page with a second storey, from the same painting: `bough` from the Long Current on (thirteen bowls, `css/art/menu-bough.webp`), `crown` from orbit on (a fourteenth at the top, `css/art/menu-crown.webp`) |
| `tenth.py` | the Roots page from orbit on: a tenth bowl below the nine, from the same painting (`cradled` is in the game: `css/art/menu-taproot.webp`) |
| `lens.py` | WARDEN's page from orbit on: a ninth lens below the eight, from the same painting (not in the game since 0.105.0, when the page became a library) |
| `guide-*.webp` | the drawn guides those four start from |
| `ship.py` | Selene herself: her shape and wounds (`js/ship-mesh.js`), the closed form she grows into (`bend`), and her skin from three paintings (`css/art/ship.webp`) |
| `eddy/` | the Eddy page's two pictures, drawn in a browser (`arms.html`: `eddy.webp`, `rings.html`: `eddy-rings.webp`), and the Whorls (`whorl.py`: `whorl.webp`) |

**Act II's pictures** (sections, grounds, Thorns, boarders): `python3 -I tools/art/build.py <folder> act2`, with the originals as `watch.png`, `thorn.png` and so on. They lie in the project's shared folder, `act2-sections/final/`.

**Tessaly's later years** (nursery, hall, the whole site, the wildlife that has learned all three ways): `python3 -I tools/art/build.py <folder> years`; originals: `act3-years/pictures/originals/`.

**Tessaly's pictures** (the three places, the hearth tree, the wildlife's four looks): `python3 -I tools/art/build.py <folder> ground`; originals: `act3-landing/pictures/final/`. The looks share a seed and all words but one sentence, so the animal and its pose stay the same.

**A new picture:** start the prompt with the style sentence most recipes share ("Smooth painterly digital illustration, elegant Art Nouveau ornament ..."), draw two or three seeds, compare them with the set side by side, cut with `build.py`, add the file to `sw.js` and the recipe here.

**Rules learnt**
- The style sentence tends towards flat leaves and flat discs. For a more real look (owner, 0.55.0) start as the `tessaly` recipe does: "Realistic detailed digital matte painting for a science fiction film ... heavy sculpted wood with real volume". "Airless black of outer space with thousands of tiny sharp white stars" keeps a sun from turning into a moon over a wood.
- "Scythe blade arms" draws tools held in hands; "scythe claws grow straight out of its shoulders on bent insect limbs" draws limbs. "Pale bone" near a head draws a skull, "heart chamber" a human heart.
- The model takes words literally: "heartwood" draws hearts, "like a carrot" a carrot, "like a bone in its joint" a bone, "an eye of light" a human eye. Describe the shape itself.
- "As large as a cow" draws a cow, "like a bear" a bear. "Shaped like a giant tardigrade" with folds, pads and a blunt dome for a head draws something that lives nowhere on Earth.
- Negatives are ignored. Say what fills the background.
- "Plain dark wood" as a background draws planks; "black-brown darkness" stays empty.
- The rooms drift from a far point (`ROOMS` in `js/ship.js`, share of the width and height): give a new room its own. Pictures that look down a hall work best.
- The ship is painted from three sides over drawn guides at denoise 0.64, evenly lit; higher and the wood no longer fits the shape.
- One object on an even dark background, "large, clearly lit from the upper left", still reads at 60 px.
- Fixed places (the eleven bowls of the trunk): start from a drawn guide with wood-like shading at denoise 0.72. At 0.6 it stays a diagram, at 0.82 the shapes wander. Measure the true places afterwards. The menu pictures: denoise 0.7, best of six seeds each; the buttons' places are in `SPOT` in `js/app.js`.
- The sampler dpmpp_sde / ddim_uniform, praised online, came out flatter than res_multistep / simple here.

## The painted look (0.13.0), moved here word for word from the handover
- `css/art.css` lies over `style.css`; without it the game shows its plain look. Pictures: `css/art/`, recipes and rules learnt: `tools/art/README.md`.
- `.pic` on a page's head puts the picture behind it (`p-roots` and so on; `--p` picture, `--g` place of the glow). `.buy` and `.btn` get their frame from `::before`, so the button's size stays its own; `.ok` lights it.
- The Hearth Tree is the picture `ember.webp` with a flame per step at `TIPS` (percent of the picture). A new tree picture needs new `TIPS`.
- Movement runs only with `data-motion=on` on the page, set from the "Moving trunk" option.
