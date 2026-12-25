# Crown Dial: typed API

Tag: `cg-crown-dial`.

Signed integer from −12 to +12. A separately rendered crown rotates with its actual value.

Properties: `value: number; disabled: boolean;`

The `disabled` attribute reflects the disabled property, and the disabled form callback handles disabled fieldsets. Events `input` and `change` are emitted by actual native user interaction, not programmatic assignment. Use `FormData` to read the caller-owned form.
