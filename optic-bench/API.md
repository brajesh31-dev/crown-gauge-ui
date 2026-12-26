# API: cg-optic-bench

The native custom element is independently form-associated. Import the module once; each element stores its own value.

| Attribute | Default | Meaning |
| --- | --- | --- |
| magnification | 2 | Discrete numeric objective; only 1, 2 and 4 are accepted. |
| x | 50 | Horizontal origin as integer 0–100. |
| y | 50 | Vertical origin as integer 0–100. |
| src | bundled specimen | Caller-provided image URL. |
| alt | Original watch movement specimen | Image text alternative. |
| name | absent | Form field name. |
| disabled | absent | Native disabled semantics; preserves value. |

The `value` getter returns a new object each time; mutate the element through the setter rather than changing the returned object. Partial assignments merge with the current field. Invalid magnifications normalize to 2; invalid origins normalize to 50 and numeric origins clamp within 0–100. Programmatic writes and attribute changes are silent. User changes emit bubbling, composed `input` and committed `change` events with independent copies of the exact value. Pointer drag emits intermediate input and commits once on release; cancellation restores the original state. Directional keys, the turret and radio buttons commit the respective change immediately.

`FormData` serializes the value as JSON with three numeric fields. Disabled instances are excluded from form data; form reset restores the declared attributes. The native image and local CSS coordinate mapping do not claim calibrated magnification of an actual physical device.

## Integration: caller-owned image inspection

```html
<script type="module" src="./optic-bench/standalone.js"></script>
<form id="inspection">
  <cg-optic-bench name="view" magnification="2" x="50" y="50"></cg-optic-bench>
</form>
```

```js
await customElements.whenDefined('cg-optic-bench');
const form = document.querySelector('#inspection');
const optic = form.querySelector('cg-optic-bench');
optic.value = {x: 85}; // partial assignment preserves y and magnification
optic.value = {magnification: 4, y: 20};
console.log(JSON.parse(new FormData(form).get('view')));
optic.addEventListener('change', ({detail}) => {
  // Save a viewing preference, not a physical optical measurement.
  console.log(detail);
});
```

The optional src attribute changes actual image pixels; set it only to a host-approved URL and provide a descriptive alt. Network requests for that optional image are controlled by the browser and host policy, not by the component's absence of runtime libraries. Keep caller images free of sensitive information if shared with others. The default bundled image is original artwork and separately documented. Keyboard directional controls and native objective choices are alternatives to drag; a cancelled drag restores state without a committed change. A host should preserve the accessible text and label of the inspected field and never interpret the illustrated magnification as calibrated optical performance. See [verification](TESTING.md), [making-of](MAKING-OF.md), [integration](../docs/INTEGRATION.md).
