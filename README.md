# Crown & Gauge UI

**The instrument room.** Original tactile precision-workshop controls by Brajesh Kumar.

[Interactive gallery](https://brajesh31-dev.github.io/crown-gauge-ui/) · [Source](https://github.com/brajesh31-dev/crown-gauge-ui) · [Deployment checks](https://github.com/brajesh31-dev/crown-gauge-ui/actions) · [Design architecture](docs/DESIGN.md) · [Gallery visual identity](docs/GALLERY-DESIGN.md) · [Artwork provenance](docs/ARTWORK.md)

![Original precision workbench field study](gallery-art/precision-workbench.webp)

![Original contemporary optical instrument](optic-bench/art/bench.webp)

![Original photographic-style specimen](optic-bench/art/specimen.webp)

Crown & Gauge explores how a physical object can serve as the actual interface rather than being an illustration behind an ordinary button. It draws on two related material studies: contemporary ceramic, petrol-blue detailing and polished nickel; and traditional bronze, blued steel and walnut. Real separate parts, genuine state changes, and deliberate movement remain the center of the experience. The gallery is the complete art-bearing browser demonstration of the currently implemented controls; the source, gallery, and any versioned registry archive are verified as distinct deliverables.

## Contents

- [Project status](#project-status)
- [Interactive instruments](#interactive-instruments)
- [Use the components](#use-the-components)
- [State and interaction contract](#state-and-interaction-contract)
- [Independent module design](#independent-module-design)
- [Developer guidance and project upkeep](#developer-guidance-and-project-upkeep)
- [Native form integration](#native-form-integration)
- [Visual design and motion](#visual-design-and-motion)
- [Verification and deployment](#verification-and-deployment)
- [Packaging and artwork](#packaging-and-artwork)
- [Verified v0.0.1 preview distribution](#verified-v001-preview-distribution)
- [Contributing](#contributing)

## Project status

The collection has a target of **284 distinct components**, selected once from the requested 30–300 range. **Nine distinct components** exist in source and were verified live at the baseline checkpoint, with [Pages run 51877101978](https://github.com/brajesh31-dev/crown-gauge-ui/actions/runs/51877101978) successful. The latest source count and live deployment may differ while a run is pending; consult the exact workflow revision. No target count has been presented as completed. This enhancement preserves all nine original mechanisms, their runtime files and artwork. Versioned registry publication is a separate process; look to the [distribution guide](docs/DISTRIBUTION.md) and actual registry evidence, not this development manifest.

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

- [Native application integration](docs/INTEGRATION.md): worked form example, event lifecycle and data responsibilities.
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

## Native form integration

The instrument room is not an HTML theme that a host must adopt in full. The module registers an independent element, its own shadow scope and platform-native form association. Register one or several entries, name controls like other form fields, and handle an application-specific workflow.

```mermaid
flowchart LR
  A[User operates mechanism] --> B[Bounded per-instance model]
  B --> C[Original artwork motion]
  B --> D[Native form value]
  B --> E[Readable state and native focus]
  B --> F[Input and committed change]
  F --> G[Host validation and persistence]
```

The visual mechanism, native value and event contract derive from the same state; the host stays responsible for trusted validation and storage. For example, two Crown Dials can maintain independent signed settings, while a Jewel Tray's multiple selected parts produce repeated field names. A Balance Station's totals and beam motion derive from the same four exclusive assignments. The Chronograph measures local elapsed time rather than an animation counter. The Trace Recorder renders user-provided sample data rather than inventing a reading.

```html
<script type="module" src="./crown-dial/standalone.js"></script>
<script type="module" src="./jewel-tray/standalone.js"></script>
<form id="instrument-settings">
  <cg-crown-dial name="offset" value="-3"></cg-crown-dial>
  <cg-jewel-tray name="part" selected="gear"></cg-jewel-tray>
  <button type="submit">Inspect settings</button>
</form>
```

```js
await customElements.whenDefined('cg-crown-dial');
await customElements.whenDefined('cg-jewel-tray');
const form = document.querySelector('#instrument-settings');
form.addEventListener('submit', e => {
  e.preventDefault();
  const data = new FormData(form);
  console.log({offset: data.get('offset'), parts: data.getAll('part')});
});
```

For actual event detail, default attribute vs current property, native reset, optional input constraints, and keyboard behavior, refer directly to each verified contract:

| Instrument | Developer API | Verification |
| --- | --- | --- |
| Crown Dial | [API](crown-dial/API.md) | [Tests](crown-dial/TESTING.md) |
| Escapement Latch | [API](escapement-latch/API.md) | [Tests](escapement-latch/TESTING.md) |
| Jewel Tray | [API](jewel-tray/API.md) | [Tests](jewel-tray/TESTING.md) |
| Movement Assembly Jig | [API](movement-jig/API.md) | [Tests](movement-jig/TESTING.md) |
| Optic Bench | [API](optic-bench/API.md) | [Tests](optic-bench/TESTING.md) |
| Micrometer Bench | [API](micrometer-bench/API.md) | [Tests](micrometer-bench/TESTING.md) |
| Chronograph Station | [API](chronograph-station/API.md) | [Tests](chronograph-station/TESTING.md) |
| Balance Station | [API](balance-station/API.md) | [Tests](balance-station/TESTING.md) |
| Trace Recorder | [API](trace-recorder/API.md) | [Tests](trace-recorder/TESTING.md) |

The [native forms and lifecycle handbook](docs/INTEGRATION.md) provides a complete integration pattern and explains which native values are strings, structured JSON or repeated fields, how cancellation differs from commitment and when the host should manage caller data separately. The complete runtime contains original images and works without another runtime library. A manually adapted code-only excerpt cannot be called equivalent to the full visual mechanism.

## State and interaction contract

Native semantic controls supply focus, Enter/Space and arrow-key behavior where relevant. Visual objects are bound to actual instance state. The status text exposes the value clearly; disabled controls reject new interactions, and form reset returns the declared starting value. Pointer movement is not a substitute for committed application input. Programmatic writes remain distinct from user action. Form-associated elements participate in native `FormData`.

When designing a new component, start with the application state and reversible action, then determine what physical mechanism expresses that operation. Design from the object outward: touch area, motion path, visual response, state feedback, focus, keyboard alternative, local value, and reset. Avoid presenting an animation as functionality when the component has no independently configurable value.

## Visual design and motion

The original visual layers use coherent materials, separate moving parts, registration to an actual pivot or receiving cradle, and restrained contact shadows. The gallery prioritizes the object and its interaction, not repetitive ornamental cards. Full visual inspection still matters: image loading and browser tests alone do not show whether the mechanism looks convincingly assembled. [Design principles](docs/DESIGN.md) and [asset inventory](docs/ARTWORK.md) record the approach and image origin. Reduced-motion preferences retain all state operations while removing unnecessary interpolation.

## Verification and deployment

```sh
node tools/verify.cjs
node tools/check-distribution.cjs
node tools/assemble.cjs
```

The first checks actual registered components, required files and genuine WebP assets. The distribution-integrity check deterministically regenerates the standalone files and compares their hashes, verifying independent demos and repository guidance. The last assembles the static gallery under `_site`. GitHub Actions checks the source, runs browser interaction tests with pinned Playwright and Chromium on desktop and narrow screens, assembles the Pages artifact and deploys only after the verification job succeeds. Separate movement-pilot and optic-pilot workflows exercise the independent components. See [Actions history](https://github.com/brajesh31-dev/crown-gauge-ui/actions) for the actual result of each run, including failures. [Testing guide](docs/TESTING.md) describes the checks and what they do not establish.

## Packaging and artwork

Development archive inspection is possible without a public registry installation:

```sh
npm pack ./crown-dial --offline --ignore-scripts
npm pack ./escapement-latch --offline --ignore-scripts
npm pack ./jewel-tray --offline --ignore-scripts
npm pack ./movement-jig --offline --ignore-scripts
npm pack ./optic-bench --offline --ignore-scripts
npm pack ./micrometer-bench --offline --ignore-scripts
npm pack ./chronograph-station --offline --ignore-scripts
npm pack ./balance-station --offline --ignore-scripts
npm pack ./trace-recorder --offline --ignore-scripts
```

These are archive development commands, not claims that public npm or GitHub Packages releases exist. The current local preview manifests remain private. The standalone files embed actual original artwork. An archive using those complete files is art-bearing; any separate package publication must accurately preserve the applicable artwork notice and authorization, verify the exact archive and install contract, and distinguish staged from public versions. A package archive dry-run is not publication. The [distribution guide](docs/DISTRIBUTION.md) documents source, CDN, Pages, Packages, Releases and npm as independent delivery routes.

The [MIT license](LICENSE) applies to original software. The original generated images are separately described in [NOTICE](NOTICE.md) and the [artwork inventory](docs/ARTWORK.md); the software license does not grant additional rights in artwork or unrelated assets. No external brand, music or copied product media is included.

## Verified v0.0.1 preview distribution

The umbrella library and nine individual controls have distinct public GitHub Packages and [named preview releases](https://github.com/brajesh31-dev/crown-gauge-ui/releases). The release workflow verified the actual archives and separately preserved the original embedded illustration notice. Each release contains an independently checked archive, evidence inventory and SHA-256 checksum. [Public package inventory](https://github.com/brajesh31-dev?tab=packages&repo_name=crown-gauge-ui).

| Delivery route | Verified result |
| --- | --- |
| GitHub Pages | Nine original interactive controls, browser tests and hosted deployment passed |
| GitHub Packages | Ten public v0.0.1 packages: one umbrella, nine individual |
| GitHub Releases | Ten v0.0.1 preview tags; each has archive, hash, evidence |
| npm personal / organization | 20 submitted and hash-verified stage records; registry validation and separate owner approval required; not yet public npm versions |
| GitHub-backed jsDelivr | Nine immutable standalone modules matched byte-for-byte |
| npm-backed jsDelivr | Available only after the corresponding npm stage is approved and published |

Use the [delivery matrix](docs/DISTRIBUTION.md#scoped-preview-delivery-matrix-v001) to locate the individual scope names, tags and installation guidance. Public GitHub Packages has its own registry access requirements; the npm stages are not yet publicly installable. Examples include:

~~~sh
npm install --registry=https://npm.pkg.github.com @brajesh31-dev/crown-gauge-crown-dial@0.0.1
npm install --registry=https://npm.pkg.github.com @brajesh31-dev/crown-gauge-ui@0.0.1
~~~

Individual consumer: `import "@brajesh31-dev/crown-gauge-crown-dial";`. Umbrella consumer: `import "@brajesh31-dev/crown-gauge-ui/crown-dial";`. Other slugs follow the documented matrix. The pinned direct standalone path for Crown Dial is [immutable jsDelivr source](https://cdn.jsdelivr.net/gh/brajesh31-dev/crown-gauge-ui@fcba34cecaf856ff17bda47fef9b5503da38bff5/crown-dial/standalone.js). MIT covers original software only; embedded original illustration layers remain under the separate artwork notice.

## Contributing

Read [CONTRIBUTING](CONTRIBUTING.md) for project conventions and [SECURITY](SECURITY.md) for reporting. A meaningful component must have a coherent original mechanism, independent state, usable keyboard equivalents, docs and tests. Submit visual and interaction evidence rather than a screenshot alone.
