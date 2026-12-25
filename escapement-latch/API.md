# Escapement Latch: typed API

Tag: `cg-escapement-latch`.

Boolean local preference. A separate lever pivots and one of the glass jewels lights.

Properties: `checked: boolean; value: "engaged" | "released"; disabled: boolean;`

The `disabled` attribute reflects the disabled property, and the disabled form callback handles disabled fieldsets. Events `input` and `change` are emitted by actual native user interaction, not programmatic assignment. Use `FormData` to read the caller-owned form.
