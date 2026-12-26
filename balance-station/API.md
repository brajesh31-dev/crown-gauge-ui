# Balance Station API

`cg-balance-station` is a native form-associated custom element imported using the standalone module. Its value is a four-key record:
```js
{w1:'tray',w2:'left',w3:'right',w5:'tray'}
```
Each ID denotes a distinct mass in simulated grams, and each accepts exactly tray, left, or right. Missing/unknown assignments fall back to tray; extra keys are ignored. Assigning value replaces the mapping silently. The getter produces a fresh copy. The read-only `masses` getter returns `{left:number,right:number}`, computed from the mapping.

Attributes: `placements` accepts a JSON object in the same shape as value, `name` is the native form field name, and `disabled` is Boolean presence. Malformed placement JSON normalizes to tray. Form reset restores the attribute value. Native form restoration accepts its serialized JSON without generating user events.

User assignment by direct select, pan command or pointer drag dispatches composed bubbling input and change events with fresh detail `{placements,masses}`. Dragging alone is a preview; cancel or release outside every valid receiving location does not commit. Clear pans moves every weight back to tray.

Totals are bounded by the defined 11 g of model weights. Angle = clamp((right-left)×2°, -14°, +14°); the pan positions derive from the same deflection by trigonometric endpoint projection. Model values and the illustrated mechanical response are fictional and not for calibration or real equipment operation.

The component maintains fully independent instances and does not make calls to any service.

## Integration: exclusive assignment of known masses

```html
<script type="module" src="./balance-station/standalone.js"></script>
<form id="compare"><cg-balance-station name="placement"></cg-balance-station></form>
```

```js
await customElements.whenDefined('cg-balance-station');
const form = document.querySelector('#compare');
const balance = form.querySelector('cg-balance-station');
balance.value = {w1:'left',w2:'right',w3:'tray',w5:'left'};
console.log(balance.masses); // {left:6,right:2}
console.log(JSON.parse(new FormData(form).get('placement')));
balance.addEventListener('change', ({detail}) => console.log(detail.placements,detail.masses));
```

A weight occupies exactly one zone at any time. Supplying incomplete mappings replaces—not merges—the record; omitted IDs go to tray. The beam and derived totals cannot be set independently of assignments. Rendered pan tilt is not itself the stored value. An invalid drop or a same-zone action does not change the record. Native assignment selects offer access without drag, and clear returns all weights to the tray. Disabled state preserves the current allocation and excludes it from native form data. Treat the grams and angles as model units; never claim a real measurement. Review [verification](TESTING.md), [making-of](MAKING-OF.md), [integration](../docs/INTEGRATION.md).
