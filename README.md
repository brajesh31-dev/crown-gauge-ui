# Crown & Gauge UI

**The instrument room.** Original tactile precision-workshop controls by Brajesh Kumar.

[Interactive gallery](https://brajesh31-dev.github.io/crown-gauge-ui/) · [Source](https://github.com/brajesh31-dev/crown-gauge-ui) · [Deployment checks](https://github.com/brajesh31-dev/crown-gauge-ui/actions) · [Design architecture](docs/DESIGN.md) · [Gallery visual identity](docs/GALLERY-DESIGN.md) · [Artwork provenance](docs/ARTWORK.md)

![Original precision workbench field study](gallery-art/precision-workbench.webp)

![Original contemporary optical instrument](optic-bench/art/bench.webp)

![Original photographic-style specimen](optic-bench/art/specimen.webp)

Crown & Gauge explores how a physical object can serve as the actual interface rather than being an illustration behind an ordinary button. It draws on two related material studies: contemporary ceramic, petrol-blue detailing and polished nickel; and traditional bronze, blued steel and walnut. Real separate parts, genuine state changes, and deliberate movement remain the center of the experience. The source is a development preview, not a released package.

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

The collection has a target of **284 distinct components**, selected once from the requested 30–300 range. Nine components currently exist in source. The gallery reflects the last verified GitHub Actions Pages deployment; the source count and the live count need not be equal while a run is pending. No target count has been presented as completed. The first five established the Instrument Room visual direction; the collection now expands with individually modeled controls. No public registry or production version has yet been published.

## Interactive instruments

| Instrument | Real application state | How to operate |
| --- | --- | --- |
| [Optic Bench](optic-bench/) | Discrete objective magnification and normalized two-axis image field | Rotate the three-objective turret, or select an objective; then drag the real pixels inside the circular optical field. |
| [Movement Assembly Jig](movement-jig/) | Bounded integer representing the committed assembly layers, zero to three | Select or drag mainplate, bridge and rotor to the cradle in order. Invalid order is rejected; undo returns the most recent layer. |
| [Crown Dial](crown-dial/) | Signed integer setting, minus twelve to plus twelve | Drag the actual brass crown or use the native range with keyboard arrows. Return to zero explicitly. |
| [Escapement Latch](escapement-latch/) | Independent engaged/released Boolean | Operate a physical lever using the native switch. The active jewel reflects the state. |
| [Jewel Tray](jewel-tray/) | Ordered set of selected part identifiers | Select or unselect the three independent components, seat them in the tray, or empty the tray. |
| [Micrometer Bench](micrometer-bench/) | Constrained spindle opening with specimen and held reading | Select a sample, drag the thimble to contact, and hold the measurement. |
| [Chronograph Station](chronograph-station/) | Monotonic elapsed time, paused/running state and lap splits | The photographed top and side pushers start, pause and record splits; the needle responds to real elapsed time. |
| [Balance Station](balance-station/) | Disjoint mass placements with actual left and right totals | Drag a known mass or use direct native assignments; the physical beam tilts by the derived difference. |
| [Trace Recorder](trace-recorder/) | Native sample index and reading derived from caller-owned local data | Turn the paper feed to scroll a real trace and inspect a selected sample. |

### Trace Recorder

![Original precision strip recorder](trace-recorder/art/recorder.webp)

A local data cursor with a genuinely plotted paper trace and independently rotating paper feed. A fixed inspection line tracks the selected data point. It exposes native form state, configurable samples, bounds and empty state. See the [API](trace-recorder/API.md), [making-of](trace-recorder/MAKING-OF.md) and [test guide](trace-recorder/TESTING.md).

### Balance Station

![Original scale pedestal](balance-station/art/base.webp)

A genuinely weighted allocation input: four mass identities can move to either scale pan or the bench tray. A shared value drives beam and pan geometry. See the [API](balance-station/API.md), [making-of](balance-station/MAKING-OF.md), and [test plan](balance-station/TESTING.md). Like the other original instrument interfaces it models a fictional local value, not real equipment.

### Chronograph Station

![Original chronograph case](chronograph-station/art/case.webp)

An independent one-file control with embedded visuals and CSS, actual monotonic timing and a bounded lap history. The native form state includes elapsed milliseconds and recorded splits. Use the [API](chronograph-station/API.md), [making-of](chronograph-station/MAKING-OF.md) and [test guide](chronograph-station/TESTING.md).

### Micrometer Bench

![Original enamel micrometer frame](micrometer-bench/art/frame.webp)

This new dimensional-measurement control moves its separately illustrated nickel spindle along the actual measuring axis. Three specimen thicknesses impose a real travel limit; contact enables a deliberate hold action. See the [API](micrometer-bench/API.md) and [verification plan](micrometer-bench/TESTING.md). This is a fictional measurement model, not a calibrated instrument.

### Optic Bench

The optical instrument uses an original transparent ceramic-and-nickel housing, separate rotating turret and specimen cartridge, plus its own original macro image. The real pixels of the supplied image are magnified and panned within the registered circular aperture. State remains independent of rendering: magnification, x and y are configurable per instance and submitted through native form data. Use the [standalone demo](optic-bench/index.html), [API](optic-bench/API.md), [making-of](optic-bench/MAKING-OF.md) and [verification guide](optic-bench/TESTING.md). The component is not a calibrated physical microscope.

### Movement Assembly Jig

![Separate original handling arm](movement-jig/art/arm.webp)

The ceramic and nickel fixture, sculpted handling arm, steel mainplate, brass openwork bridge, nickel rotor, and carrier are six individually registered assets for one scene. Drag the required piece from its carrier to the receiving cradle, or activate the corresponding native button and then the cradle. Installation is a commit, not a preview selection. The state is an ordered assembly, so a bridge cannot be placed before its mainplate. The readout is derived from the committed count; undo is a real reversal. Consult its [API](movement-jig/API.md), [making-of](movement-jig/MAKING-OF.md), and [test guide](movement-jig/TESTING.md) for precise embedding and test behavior.

The instrument is a browser-local creative interface, not instructions for the repair or operation of real equipment.

## Independent module design

The public gallery is a set of component demonstrations, not a required application framework. A developer can select one mechanism and copy its standalone entry file. Each runtime contains the original default artwork, internal scoped CSS, interaction, native custom-element registration and form association. The editable source files remain separate for maintenance and provenance. This permits a single control to live inside another application without the gallery, any asset folder or any third-party library.

A physical metaphor is accepted only when it has a real control contract. A movement, text cue, luminous indication or rotating part reflects a bounded state rather than an unrelated decorative animation. The visual scene is intentionally tied to the same input domain used by the form and programmatic property. For example, holding the Micrometer's reading requires sample contact, while the Balance Station's beam deflects according to the actual left/right mass difference. The Chronograph advances according to a monotonic local clock rather than incrementing a counter once per visual frame.

### Interaction matrix and application integration

| Interaction family | Control | Example consumer need |
| --- | --- | --- |
| Signed numeric setting | Crown Dial | Adjust a bounded local preference |
| Boolean switch | Escapement Latch | Change an independent two-state setting |
| Multiple selection | Jewel Tray | Collect a real set of chosen identifiers |
| Ordered assembly | Movement Assembly Jig | Commit sequential state with order constraints and undo |
| Pan and magnification | Optic Bench | Inspect a supplied image with normalized coordinates |
| Bounded constrained opening | Micrometer Bench | Choose a simulated sample and deliberately hold a reading |
| Real elapsed time and laps | Chronograph Station | Record local duration and split values |
| Weighted allocation | Balance Station | Assign distinct finite-weight entities to exclusive groups |
| Supplied-data cursor | Trace Recorder | Navigate actual values in a caller-owned array |

Use an isolated instance for each separate field. The value model belongs to that instance, so placing two elements in the same form does not conflate their state. Read the documented property or the resulting FormData, and handle the composed input/change events to integrate with your own application's state. Programmatic updates should remain silent unless the API explicitly specifies a command that acts like a user operation.

## Developer guidance and project upkeep

- [Accessibility and interaction contract](docs/ACCESSIBILITY.md): actual keyboard alternatives, reduced-motion behavior, focus semantics, forms and practical review procedure.
- [Distribution and artwork boundary](docs/DISTRIBUTION.md): single-file runtime entry, editable sources and code-only registry policy.
- [Support](SUPPORT.md): how to isolate a problem and report actual expected/observed behavior.
- [Community conduct](CODE_OF_CONDUCT.md): respectful critique, private reporting and original-design expectations.
- [Contribution policy](CONTRIBUTING.md) and [security reporting](SECURITY.md): scope and workflow.

The contribution forms and pull request checklist ask for minimal reproducible examples, actual state transitions and honest verification. A new control adds a meaningful independent capability, not a renamed duplicate. Changes to gallery metadata and the registry reflect actual source inventory; a source count becomes live only when the exact hosted deployment succeeds. Package publication is a separate outcome and remains accurately labeled when pending.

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
<script type="module" src="./movement-jig/standalone.js"></script>
<form>
  <cg-movement-jig name="layers" value="0"></cg-movement-jig>
</form>
```

The standalone browser entry `standalone.js` embeds its stylesheet and original default artwork in each independent module. The separate readable source files remain for maintainers. Module-relative paths in the editable source allow another deployment subdirectory without hard-coded absolute site paths.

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

The first checks actual registered components, required files and genuine WebP assets. The second assembles the static gallery under `_site`. GitHub Actions checks the source, runs browser interaction tests with pinned Playwright and Chromium on desktop and narrow screens, assembles the Pages artifact and deploys only after the verification job succeeds. Separate movement-pilot and optic-pilot workflows exercise the independent components. See [Actions history](https://github.com/brajesh31-dev/crown-gauge-ui/actions) for the actual result of each run, including failures. [Testing guide](docs/TESTING.md) describes the checks and what they do not establish.

## Packaging and artwork

Development archive inspection is possible without a public registry installation:

```sh
npm pack ./crown-dial --offline --ignore-scripts
npm pack ./escapement-latch --offline --ignore-scripts
npm pack ./jewel-tray --offline --ignore-scripts
npm pack ./movement-jig --offline --ignore-scripts
npm pack ./optic-bench --offline --ignore-scripts
```

These are archive development commands, not claims that public npm or GitHub Packages releases exist. The current local preview manifests remain private. A future public code-only release must explicitly separate code from artwork and verify its install contract.

The [MIT license](LICENSE) applies to original software. The original generated images are separately described in [NOTICE](NOTICE.md) and the [artwork inventory](docs/ARTWORK.md); the software license does not grant additional rights in artwork or unrelated assets. No external brand, music or copied product media is included.

## Contributing

Read [CONTRIBUTING](CONTRIBUTING.md) for project conventions and [SECURITY](SECURITY.md) for reporting. A meaningful component must have a coherent original mechanism, independent state, usable keyboard equivalents, docs and tests. Submit visual and interaction evidence rather than a screenshot alone.
