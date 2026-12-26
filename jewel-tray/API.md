# Jewel Tray: typed API

[Live demo](https://brajesh31-dev.github.io/crown-gauge-ui/jewel-tray/) · [Developer guide](README.md) · [Types](types.d.ts)

`cg-jewel-tray` is an independent finite multi-select. Each checkbox controls one illustrated part moving into a designated physical recess. The native form representation uses repeated field names, not a comma-delimited value.

## Setup

```html
<script type="module" src="./jewel-tray/standalone.js"></script>
<form id="parts-form">
  <cg-jewel-tray name="part" selected="ruby,balance"></cg-jewel-tray>
  <button type="reset">Restore initial selection</button>
</form>
```

The standalone module registers the custom element and embeds its scoped CSS and original visual assets. The editable source uses adjacent CSS and art files relative to its module URL.

## State contract

| API | Accepted value | Meaning |
| --- | --- | --- |
| selected attribute | comma-separated IDs | Whitespace trimmed; sets initial and reset value |
| value property | array of ruby, gear, balance | Replaces selected set; invalid/nonarray inputs normalize to empty |
| disabled | Boolean attribute/property | Disables fieldset/button; native form-disabled callback also applies |
| name | string attribute | Repeated FormData key for each selected part |

The getter builds a fresh ordered array from actual checked inputs. The canonical order is ruby, gear, balance regardless of input order. Duplicates and unknown IDs are ignored; a non-array becomes empty. Assignment is silent and does not rewrite selected. Updating selected reinitializes the current set; resetting restores that attribute. Empty tray clears the actual selections; it is disabled when none are selected.

```js
await customElements.whenDefined('cg-jewel-tray');
const form = document.querySelector('#parts-form');
const tray = form.querySelector('cg-jewel-tray');
tray.value = ['balance', 'ruby', 'ruby', 'unknown'];
console.log(tray.value); // ['ruby', 'balance']
console.log(new FormData(form).getAll('part')); // ['ruby', 'balance']
tray.value = [];
console.log(new FormData(form).getAll('part')); // []
form.reset(); // ['ruby', 'balance']
```

## Event and form semantics

Each native checkbox input/change dispatches a composed bubbling custom event with `detail: {value: Array}`. Empty tray emits input and change after clearing a nonempty set. Property or attribute writes and native reset/restore do not emit these events. Event details and getters expose fresh arrays, so modifying a returned array does not change the element.

Use the native form's `getAll` method rather than `get`: the latter returns only the first selected identity. If no part is selected, the form has no entry for that name. If name is absent, the control has no native submission value. Disabled elements and disabled fieldsets are excluded under native form association. Native restore reads a serialized selection array; malformed restoration falls back to empty.

```js
tray.addEventListener('change', event => {
  const selection = event.detail.value;
  // Application-specific policy can require at least one part.
  const canContinue = selection.length > 0;
  console.log({selection, canContinue});
});
```

## Keyboard, focus and errors

The three labeled native checkboxes support Tab and Space. Each remains independently reachable and the Empty tray button clears all selections explicitly. A textual count accompanies the physical seated appearance. Do not remove the labels or keyboard-focus styles to simplify the artwork. Treat the fixed identities as a fictional selection vocabulary, not inventory data. The host validates required combinations, stores preferences and manages any remote request. The module neither persists selection nor authenticates actual part ownership.

Review [collection accessibility](../docs/ACCESSIBILITY.md), [tests](../docs/TESTING.md) and [original artwork boundary](../NOTICE.md).
