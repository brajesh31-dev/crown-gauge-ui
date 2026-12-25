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
