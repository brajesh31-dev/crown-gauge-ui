# Crown & Gauge UI

**Time, tension, and tolerances.** Original tactile precision-workshop controls by Brajesh Kumar.

[Interactive gallery](https://brajesh31-dev.github.io/crown-gauge-ui/) · [Source](https://github.com/brajesh31-dev/crown-gauge-ui) · [Deployment checks](https://github.com/brajesh31-dev/crown-gauge-ui/actions) · [Design architecture](docs/DESIGN.md) · [Artwork provenance](docs/ARTWORK.md)

![The original three-quarter-view movement assembly fixture](movement-jig/art/fixture.webp)

Crown & Gauge explores how a physical object can serve as the actual interface rather than being an illustration behind an ordinary button. It draws on the material language of finely machined workshop instruments: restrained bronze, nickel, blue steel, ceramic and walnut, real-looking separate pieces, functional feedback, and deliberate movement. The source is a development preview, not a released package.

## Contents

- [Project status](#project-status)
- [Interactive instruments](#interactive-instruments)
- [Use the components](#use-the-components)
- [State and interaction contract](#state-and-interaction-contract)
- [Visual design and motion](#visual-design-and-motion)
- [Verification and deployment](#verification-and-deployment)
- [Packaging and artwork](#packaging-and-artwork)
- [Contributing](#contributing)

## Project status

The collection has a target of **284 distinct components**, selected once from the requested 30–300 range. Four components currently exist in source. The gallery reflects the last verified GitHub Actions Pages deployment; the source count and the live count need not be equal while a run is pending. No target count has been presented as completed. The four current mechanisms are a quality pilot: they establish independent APIs and compare physical interactions before scaling. No public registry or production version has yet been published.

## Interactive instruments

| Instrument | Real application state | How to operate |
| --- | --- | --- |
| [Movement Assembly Jig](movement-jig/) | Bounded integer representing the committed assembly layers, zero to three | Select or drag mainplate, bridge and rotor to the cradle in order. Invalid order is rejected; undo returns the most recent layer. |
| [Crown Dial](crown-dial/) | Signed integer setting, minus twelve to plus twelve | Drag the actual brass crown or use the native range with keyboard arrows. Return to zero explicitly. |
| [Escapement Latch](escapement-latch/) | Independent engaged/released Boolean | Operate a physical lever using the native switch. The active jewel reflects the state. |
| [Jewel Tray](jewel-tray/) | Ordered set of selected part identifiers | Select or unselect the three independent components, seat them in the tray, or empty the tray. |

### Movement Assembly Jig

![Separate original handling arm](movement-jig/art/arm.webp)

The ceramic and nickel fixture, sculpted handling arm, steel mainplate, brass openwork bridge, nickel rotor, and carrier are six individually registered assets for one scene. Drag the required piece from its carrier to the receiving cradle, or activate the corresponding native button and then the cradle. Installation is a commit, not a preview selection. The state is an ordered assembly, so a bridge cannot be placed before its mainplate. The readout is derived from the committed count; undo is a real reversal. Consult its [API](movement-jig/API.md), [making-of](movement-jig/MAKING-OF.md), and [test guide](movement-jig/TESTING.md) for precise embedding and test behavior.

The instrument is a browser-local creative interface, not instructions for the repair or operation of real equipment.

## Use the components

Run a local HTTP server from the repository root; relative ES module and artwork URLs resolve against these source files.

```sh
git clone https://github.com/brajesh31-dev/crown-gauge-ui.git
cd crown-gauge-ui
python3 -m http.server 8000 --bind 127.0.0.1
```

Open the root gallery on localhost:8000, or use the individual instrument folders as standalone demonstrations.

For a project that copies the component directory intact, register the element once and use the tag with standard form attributes:

```html
<script type="module" src="./movement-jig/movement-jig.js"></script>
<form>
  <cg-movement-jig name="layers" value="0"></cg-movement-jig>
</form>
```

Keep the component's stylesheet and `art/` folder alongside its JavaScript when copying a development demo. Module-relative paths allow another deployment subdirectory without hard-coded absolute site paths.

### Independent APIs

Each folder contains the module, styling, a standalone HTML demo, local artwork, typed contract and integration documentation. A host can create multiple independent instances, set them programmatically, and read valid values without scraping rendered text. Read the component's API document before relying on exact event payloads or value constraints.

## State and interaction contract

Native semantic controls supply focus, Enter/Space and arrow-key behavior where relevant. Visual objects are bound to actual instance state. The status text exposes the value clearly; disabled controls reject new interactions, and form reset returns the declared starting value. Pointer movement is not a substitute for committed application input. Programmatic writes remain distinct from user action. Form-associated elements participate in native `FormData`.

When designing a new component, start with the application state and reversible action, then determine what physical mechanism expresses that operation. Design from the object outward: touch area, motion path, visual response, state feedback, focus, keyboard alternative, local value, and reset. Avoid presenting an animation as functionality when the component has no independently configurable value.

## Visual design and motion

The original visual layers use coherent materials, separate moving parts, registration to an actual pivot or receiving cradle, and restrained contact shadows. The gallery prioritizes the object and its interaction, not repetitive ornamental cards. Full visual inspection still matters: image loading and browser tests alone do not show whether the mechanism looks convincingly assembled. [Design principles](docs/DESIGN.md) and [asset inventory](docs/ARTWORK.md) record the approach and image origin. Reduced-motion preferences retain all state operations while removing unnecessary interpolation.

## Verification and deployment

```sh
node tools/verify.cjs
node tools/assemble.cjs
```

The first checks actual registered components, required files and genuine WebP assets. The second assembles the static gallery under `_site`. GitHub Actions checks the source, runs browser interaction tests with pinned Playwright and Chromium on desktop and narrow screens, assembles the Pages artifact and deploys only after the verification job succeeds. The separate movement-pilot workflow also exercises the independent assembly component. See [Actions history](https://github.com/brajesh31-dev/crown-gauge-ui/actions) for the actual result of each run, including failures. [Testing guide](docs/TESTING.md) describes the checks and what they do not establish.

## Packaging and artwork

Development archive inspection is possible without a public registry installation:

```sh
npm pack ./crown-dial --offline --ignore-scripts
npm pack ./escapement-latch --offline --ignore-scripts
npm pack ./jewel-tray --offline --ignore-scripts
npm pack ./movement-jig --offline --ignore-scripts
```

These are archive development commands, not claims that public npm or GitHub Packages releases exist. The current local preview manifests remain private. A future public code-only release must explicitly separate code from artwork and verify its install contract.

The [MIT license](LICENSE) applies to original software. The original generated images are separately described in [NOTICE](NOTICE.md) and the [artwork inventory](docs/ARTWORK.md); the software license does not grant additional rights in artwork or unrelated assets. No external brand, music or copied product media is included.

## Contributing

Read [CONTRIBUTING](CONTRIBUTING.md) for project conventions and [SECURITY](SECURITY.md) for reporting. A meaningful component must have a coherent original mechanism, independent state, usable keyboard equivalents, docs and tests. Submit visual and interaction evidence rather than a screenshot alone.
