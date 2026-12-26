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
