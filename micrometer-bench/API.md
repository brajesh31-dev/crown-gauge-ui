# Micrometer Bench API

## Element and module
Import `MicrometerBench` from `micrometer-bench.js` or register the custom element by loading the module once. The element tag is `cg-micrometer-bench`.

## Default attributes
| Attribute | Values | Initial meaning |
| --- | --- | --- |
| `specimen` | empty, shim, spacer, collar | empty jaws when absent/invalid |
| `gap` | number | 10 mm by default; rounded to 0.05 mm and clamped |
| `name` | any form field name | standard native form submission name |
| `disabled` | Boolean presence | prevents UI changes and submission |

Specimen dimensions are fixed fictional values: empty 0, shim 1.25, spacer 2.80, collar 4.50 mm. Any attempted travel less than the specimen thickness is clamped to that value. The upper boundary is 10 mm. Invalid values normalize safely to defaults.

## Properties and events

`value` is a fresh object with keys `gap`, `specimen`, and `captured`. The last key is null or an object containing the held specimen identifier and numeric reading. Writing the value normalizes the state silently; reading it returns independent copies. A valid held reading must belong to the current non-empty specimen and equal its defined dimension.

`disabled` reflects the disabled attribute and obeys disabled ancestors. The native form reset callback restores the attributes and clears the held reading. Session state restoration accepts the serialized JSON value. User changes emit bubbling, composed `input` events; a discrete action or released changed drag also emits `change`. Detail is a fresh value object. Holding a reading is a discrete action. Programmatic writes do not dispatch events. A cancelled pointer gesture restores the pre-gesture state.

## Application pattern

Use the held reading as a deliberate selection in a prototype, not as proof of actual sensor accuracy. You can validate a form by inspecting its `captured` key, or require a specimen before accepting a reading. The interface does not contact any external service, store persistent data, or control equipment.

## Integration: separate held reading from an opening

```html
<script type="module" src="./micrometer-bench/standalone.js"></script>
<form id="measurement">
  <cg-micrometer-bench name="reading" specimen="shim" gap="10"></cg-micrometer-bench>
</form>
```

```js
await customElements.whenDefined('cg-micrometer-bench');
const form = document.querySelector('#measurement');
const mic = form.querySelector('cg-micrometer-bench');
mic.value = {specimen:'shim',gap:0,captured:null};
console.log(mic.value.gap); // 1.25, minimum for the shim
mic.addEventListener('change', ({detail}) => {
  if (detail.captured !== null) console.log('Held model value', detail.captured);
});
console.log(JSON.parse(new FormData(form).get('reading')));
```

Contact is a boundary of the model, not an external sensor: values cannot pass through a specimen. A host should read captured explicitly and distinguish a current moving opening from a committed held reading. Changing specimen clears the capture; restoring a state with a nonmatching specimen or wrong reading cannot manufacture a valid held reading. Use Tab, the native range and the real capture button for keyboard operation. The range and readout are essential, not incidental gallery labels. Review [test guide](TESTING.md), [making-of](MAKING-OF.md), [native integration](../docs/INTEGRATION.md).
