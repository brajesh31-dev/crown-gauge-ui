# Application integration and native forms

This reference covers the **nine existing controls**, not the historical target of 284. Every tag registers as a platform custom element, with its own shadow root, native semantic controls and instance state. You can include one complete standalone runtime without importing the gallery. See the [live collection](https://brajesh31-dev.github.io/crown-gauge-ui/) and [distribution policy](DISTRIBUTION.md) for the distinction between live art-bearing files and registry delivery.

## Choose the application boundary first

| Host need | Tag | Native submission |
| --- | --- | --- |
| Signed fine setting | cg-crown-dial | integer string |
| On/off preference | cg-escapement-latch | engaged or released |
| Independent finite options | cg-jewel-tray | repeated part identifiers |
| Ordered assembly | cg-movement-jig | count 0–3 as string |
| Image inspection position | cg-optic-bench | JSON magnification/x/y |
| Simulated constrained measurement | cg-micrometer-bench | JSON specimen/gap/captured |
| Local timer and lap record | cg-chronograph-station | JSON elapsed/running/laps snapshot |
| Simulated weighted allocation | cg-balance-station | JSON four assignments |
| Cursor into provided data | cg-trace-recorder | zero-based numeric index as string or omitted when empty |

A custom element's value is not necessarily the value stored in FormData. Some fields store strings, Jewel Tray contributes a FormData entry for each selected part, and structured values are serialized. The application must understand the exact contract before storing or validating data.

## Minimal form example

Serve the complete standalone files from a local static directory. The following example assumes they were copied from the corresponding repository folders at a pinned source revision.

```html
<script type="module" src="./crown-dial/standalone.js"></script>
<script type="module" src="./jewel-tray/standalone.js"></script>
<script type="module" src="./trace-recorder/standalone.js"></script>

<form id="preferences">
  <cg-crown-dial name="offset" value="-2"></cg-crown-dial>
  <cg-jewel-tray name="part" selected="gear"></cg-jewel-tray>
  <cg-trace-recorder name="cursor" index="2"></cg-trace-recorder>
  <button type="submit">Read sample preference</button>
  <button type="reset">Restore defaults</button>
</form>
```

```js
await Promise.all([
  customElements.whenDefined('cg-crown-dial'),
  customElements.whenDefined('cg-jewel-tray'),
  customElements.whenDefined('cg-trace-recorder')
]);
const form = document.querySelector('#preferences');
const trace = form.querySelector('cg-trace-recorder');
trace.samples = [3.2, 4.1, 1.9, -0.3, 2.6];
form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  const rawOffset = data.get('offset');
  const rawIndex = data.get('cursor');
  if (rawOffset === null || rawIndex === null) return;
  const result = {
    offset: Number(rawOffset),
    parts: data.getAll('part'),
    index: Number(rawIndex)
  };
  // Validate these values at the application's trusted boundary before use.
  console.log(result);
});
```

Register modules before assigning custom properties. Awaiting whenDefined avoids creating an own-property shadow on an element that has not upgraded. Values inferred from a local interface are not authenticated, even when a component clamps its own state.

## Form lifecycle and reset

Most controls distinguish declarative starting/reset attributes from live property values. A programmatic assignment to a property generally changes the current value without rewriting the reset baseline. This is intentional: a Reset button should restore defaults, not the most recent assignment. Trace Recorder is a special case that keeps the caller-supplied samples and restores the declared cursor index, clamped to those samples. Chronograph restoration returns a paused snapshot rather than silently resuming a timer. Optic Bench's reset rehydrates declared coordinates and magnification. Consult its API for the exact default names.

A disabled form-associated element is excluded under native browser rules. Disabling an ancestor fieldset also invokes its form-disabled callback. Disabling one instance does not disable the others. A named enabled Escapement Latch contributes a released state even when unchecked; unlike an ordinary checkbox, its string is explicit. Empty Jewel Tray has no repeated entries. Trace Recorder with empty samples omits its cursor value.

## Interaction and persistence

```mermaid
flowchart TD
  A[Native keyboard or pointer operation] --> B[Normalize and check allowed state]
  B --> C[Current model and form serialization]
  C --> D[Render mechanism and text]
  C --> E[Input preview]
  E --> F{Gesture committed?}
  F -->|Yes| G[Change event]
  F -->|No or cancelled| H[Restore prior state if applicable]
  G --> I[Host validates and persists]
```

Not every operation uses a preview gesture. Discrete checkbox, select, button and radio interactions usually emit input and change immediately. Dragging Crown Dial or Trace Recorder can emit intermediate input and commit only on release. Cancellation may restore a prior state with an input event but no committed change. Programmatic updates are generally silent when idle; inspect the specific API when an active gesture is interrupted. The timer's paint frames are not user input events.

For controlled framework wrappers, pass a ref to the upgraded HTMLElement and write properties in a lifecycle hook. Never serialize arrays and structured values into arbitrary attributes without checking the attribute contract. Subscribe directly to the native composed custom events and remove listeners at teardown. Avoid deriving state from shadow DOM text or CSS transforms. A native range, select or button can be the equivalent keyboard operation rather than a separate feature.

## Optional inputs and failure modes

Optic Bench allows a caller-selected image URL; host policy must decide permitted origins and schemes. It will not grant an application permission to fetch a protected source or make an image trustworthy. Trace samples are local finite values, up to 64 retained after normalization; pass a plain numeric array and handle an empty array explicitly. The Chronograph's duration is local and bounded, not an authenticated work log. Simulated Micrometer and Balance values are models rather than physical measurements. The assembly model does not repair or control real machinery.

For debugging, load one module and one instance under HTTP, check customElements.get, inspect the element's public properties, then check FormData. Confirm module URLs, MIME type, CSP and the complete artwork availability if using editable modules. Compare behavior with the independent live demo before reporting a reproducible bug. Never expose private application data in a bug report.

## Reference

- [Crown Dial](../crown-dial/API.md), [Escapement Latch](../escapement-latch/API.md), [Jewel Tray](../jewel-tray/API.md)
- [Movement Assembly Jig](../movement-jig/API.md), [Optic Bench](../optic-bench/API.md), [Micrometer Bench](../micrometer-bench/API.md)
- [Chronograph Station](../chronograph-station/API.md), [Balance Station](../balance-station/API.md), [Trace Recorder](../trace-recorder/API.md)
- [Accessibility](ACCESSIBILITY.md), [testing](TESTING.md), [artwork](ARTWORK.md), [security reporting](../SECURITY.md)
