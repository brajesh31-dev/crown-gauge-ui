# Movement Assembly Jig API

Tag `cg-movement-jig`. Numeric `value` property (0–3 integer) reflects how many ordered layers are installed; assigning it silently normalizes the number. Readonly `installed` is a fresh array of IDs `mainplate`, `bridge`, and `rotor` in committed order. Boolean `disabled` reflects the disabled attribute and the form-disabled callback is also honored.

User install, undo and reset emit composed bubbling `input` and `change` with details `{value, installed}`. Selecting a candidate and invalid drops do not emit committed events. Named native FormData stores the count as a string. The value attribute sets the reset baseline; form-disabled controls do not submit. Escape cancels selection without changing the committed value.
