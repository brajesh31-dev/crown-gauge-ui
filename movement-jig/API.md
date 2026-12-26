# Movement Assembly Jig API

Tag `cg-movement-jig`. Numeric `value` property (0–3 integer) reflects how many ordered layers are installed; assigning it silently normalizes the number. Readonly `installed` is a fresh array of IDs `mainplate`, `bridge`, and `rotor` in committed order. Boolean `disabled` reflects the disabled attribute and the form-disabled callback is also honored.

User install, undo and reset emit composed bubbling `input` and `change` with details `{value, installed}`. Selecting a candidate and invalid drops do not emit committed events. Named native FormData stores the count as a string. The value attribute sets the reset baseline; form-disabled controls do not submit. Escape cancels selection without changing the committed value.

## Integration: ordered committed state

```html
<script type="module" src="./movement-jig/standalone.js"></script>
<form id="assembly"><cg-movement-jig name="layers" value="1"></cg-movement-jig></form>
```

```js
await customElements.whenDefined('cg-movement-jig');
const form = document.querySelector('#assembly');
const jig = form.querySelector('cg-movement-jig');
jig.value = 2;
console.log(jig.installed); // ['mainplate', 'bridge']
console.log(new FormData(form).get('layers')); // '2'
form.reset(); // restores 1
jig.addEventListener('change', ({detail}) => {
  console.log('Committed layers', detail.value, detail.installed);
});
```

The installed list is derived from the committed count; the property getter returns a fresh array. Use a count for storage, not a list of arbitrary part identifiers from the caller. A selected candidate is a temporary UI state, not a committed value. Choosing an out-of-order layer cannot skip earlier work; failed drops and Escape must not progress the count. The native selection and cradle buttons supply the same ordered operation as drag, so focus and button labels must remain accessible. A disabled fieldset omits the field from form submission. Review [actual test cases](TESTING.md), [making-of](MAKING-OF.md) and [collection integration](../docs/INTEGRATION.md).
