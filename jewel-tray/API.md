# Jewel Tray: typed API

Tag: `cg-jewel-tray`.

Independent multi-select of ruby, gear and balance. Each actual part moves into its assigned physical recess.

Properties: `value: ("ruby" | "gear" | "balance")[]; disabled: boolean;`

The `disabled` attribute reflects the disabled property, and the disabled form callback handles disabled fieldsets. Events `input` and `change` are emitted by actual native user interaction, not programmatic assignment. Use `FormData` to read the caller-owned form.
