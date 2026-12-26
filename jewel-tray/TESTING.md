# Jewel Tray verification guide

## Independent demo and form fixture

Serve from repository root, open [the demo](index.html), then embed a second named tray in a local form. Interacting with one tray must not affect another. Inspect actual property and FormData alongside artwork, selected checkboxes and textual count.

| Scenario | Operation | Expected |
| --- | --- | --- |
| Default | omit selected attribute | empty set and count 0 of 3 |
| Attribute normalization | selected="gear, ruby,gear, unknown" | canonical ruby,gear |
| Property | assign ['balance','ruby','balance','bad'] | canonical ruby,balance; duplicates and unknown removed |
| Non-array | assign 'ruby' or null | empty selection, no user events |
| Keyboard | Tab among parts and Space each | independently toggled parts, input/change, true count |
| Multiple selections | choose all three | three repeated entries with same form name |
| Empty tray | click button while nonempty | all clear, input/change, button becomes disabled |
| Snapshot isolation | mutate returned array | current selection unchanged |
| Reset | set a default via selected, choose others, reset | original attribute selections restored silently |
| Disabled | disable fieldset or host | checkbox and clear action unavailable; form omits fields |
| Independent instances | change first tray only | separate sets, counts and event targets |
| Reduced motion | toggle a part under reduce | state, text and form correct without animation |

Use `new FormData(form).getAll('part')` to confirm all identities; `get` only exposes one. If a field is unnamed, or no items selected, no repeated field entries are contributed. Check exact canonical order and event detail. Native form restoration parses stored selection JSON; malformed data becomes empty.

## Visual and accessibility inspection

Art represents each part separately; check its selected/unselected positions rather than treating all art as interchangeable decoration. Confirm textual labels, visible focus on each checkbox, unobstructed targets at narrow widths, and an explanatory count independent of art and color. The [API](API.md) defines the state; the [collection testing guide](../docs/TESTING.md) describes automation. Record manual results separately from hosted checks. The tray does not verify or control real stock or watch repair.
