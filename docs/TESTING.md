# Verification guide

This repository is a development preview. Passing a build is not the same as production security certification, visual acceptance, or a registry release.

## Local source inventory

Run `node tools/verify.cjs` from the repository root. The command verifies the actual registered components and their required independent files and WebP assets. `node tools/assemble.cjs` copies the gallery and each registered route into the static Pages build. A successful source check does not prove that the object is usable or correctly aligned in a browser.

## Browser checks in GitHub Actions

The Pages workflow installs pinned Playwright 1.56.0 and the matching Chromium headless runtime in an isolated runner directory. It runs the interactive suites without executing package lifecycle scripts. The original three-control suite exercises:

- True numeric, Boolean and multiple selection values.
- Keyboard input, actual pointer drag, selection changes and reset.
- Native form data, disabled behavior and independently instantiated controls.
- Decoded local artwork, gallery search, result count and absence of horizontal overflow.
- Browser errors and failed responses.

The independent movement assembly suite opens the actual standalone route and checks incorrect layer order, native keyboard selection, pointer drag to the receiving cradle, ordered installed identities, exact progress, undo, form data, reset, disabled and bounded assignments. It also checks decoded artwork and viewport overflow. The test asserts that the elevated arm does not overlap the surrounding component header.

All standalone suites run at 1280, 390 and 320 pixels; the narrowest viewport uses reduced motion. The autonomous movement-pilot and optic-pilot workflows additionally verify their independent instruments without publishing a site. The optical checks exercise real image decoding, actual pointer pan, objective switching and rendered turret angle, keyboard field navigation, form data, reset, disabled behavior, independent instances and event payloads. The gallery checks both text and category filtering.

## Recorded test evidence

The [December 26 four-control verification run](https://github.com/brajesh31-dev/crown-gauge-ui/actions/runs/51864358420), source `62bc5ffd2f82714ae146964d464504c9b8898e09`, passed the source inventory, both three-width browser suites, four-route assembly, and GitHub Pages deployment. The preceding run detected a real responsive search defect: the mobile featured layout could override a hidden search result. The stylesheet was corrected, the existing assertion was kept, and the rerun passed.

The live deployed standalone movement jig was also opened in Chrome and the mainplate, bridge and rotor were dragged to their cradle, in order. The displayed progress reached 100% and the three photographic-style layers visually registered in the cradle. The inspection revealed a separate placement defect: the raised arm extended into surrounding page labels. The subsequent source change reserves layout space and adds a browser assertion for that geometry. Check the [current run history](https://github.com/brajesh31-dev/crown-gauge-ui/actions) for its verification status.

## Manual review checklist

1. In the gallery, inspect the scene at rest: material coherence, alignment, unobstructed surrounding content, labels and visible focus.
2. Drag the first part from the carrier to the cradle, observing the real part move and the exact progress.
3. Try the wrong sequence; the committed state must not change.
4. Complete the remaining two layers. Inspect the installed stack, carrier and exact status.
5. Undo and reset, then operate by keyboard. Repeat with reduced motion.
6. Search for the original Jewel Tray at a narrow width; the featured jig must be hidden.
7. Distinguish a passed functional test from the subjective visual quality target. Seek a design review before multiplying the same patterns.

## Remaining work

The current preview is not a public package archive. Code-only registry installation, expanded documentation, additional component families, production release, and any dependency advisory or static-analysis work must be separately verified. No security guarantee is implied by the UI tests.
