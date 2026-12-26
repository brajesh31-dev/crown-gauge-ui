# Escapement Latch: typed API

[Live demo](https://brajesh31-dev.github.io/crown-gauge-ui/escapement-latch/) · [Developer guide](README.md) · [Types](types.d.ts)

`cg-escapement-latch` represents a local Boolean preference. The lever pivots and the active jewel reflects the same checked state announced by its native checkbox with switch role. No physical equipment is controlled.

## Setup

```html
<script type="module" src="./escapement-latch/standalone.js"></script>
<form id="latch-settings">
  <cg-escapement-latch name="latch" checked></cg-escapement-latch>
  <button type="reset">Restore</button>
</form>
```

Registration, scoped styles and artwork are included in the art-bearing standalone browser module. The editable JS source loads its associated CSS and original images using module-relative paths.

## Public attribute and property contract

| API | Type | Behavior |
| --- | --- | --- |
| checked attribute | Boolean presence | Initial/reset state; absence releases; checked="false" still means present |
| checked property | Boolean | Sets current native checkbox state silently |
| value property | "engaged" or "released" | Reads derived string; only exact "engaged" sets checked |
| disabled attribute / property | Boolean | Disables switch; honours form-disabled ancestor |
| name attribute | string | Form field name; native submission contains the state string |

Programmatic assignments do not change the reset attribute. A checked attribute of any text means true under HTML Boolean semantics. Set `checked = false` to release immediately or remove the attribute if the released state should also be the reset default.

```js
await customElements.whenDefined('cg-escapement-latch');
const form = document.querySelector('#latch-settings');
const latch = form.querySelector('cg-escapement-latch');
latch.checked = false;
console.assert(latch.value === 'released');
latch.value = 'engaged';
console.assert(new FormData(form).get('latch') === 'engaged');
```

## State transitions and events

The native checkbox handles pointer activation and the Space key. Each native input/change is stopped inside the shadow tree and a corresponding bubbling composed CustomEvent dispatches at the custom element. Its detail is a fresh object `{checked:boolean, value:'engaged'|'released'}`. The change event is useful for committing a setting, while input is appropriate for immediate previews. Updating either property, changing checked attribute, resetting a form or restoring session state does not emit user events.

```js
latch.addEventListener('change', event => {
  const {checked, value} = event.detail;
  console.log(checked, value);
});
```

The value is never omitted simply because it is released: a named enabled control submits the explicit string "released", unlike a plain unchecked checkbox. A disabled fieldset or disabled element is excluded from submission. The form restoration callback reads the serialized string; reset restores checked attribute presence. Distinct instances retain independent checkbox values.

## Accessibility and safe integration

Keep the switch focusable and its visible focus style. Native Space activation is the reliable keyboard counterpart to clicking the lever. The text readout distinguishes Engaged from Released without relying solely on red or green. Disabled preserves the current value; enable it again to permit activation. Do not use the simulated setting to represent a confirmed physical latch state or a security entitlement. The host owns permissions, validation, persistence and any communication with actual services.

Read [accessibility](../docs/ACCESSIBILITY.md), [testing](../docs/TESTING.md), and [artwork notice](../NOTICE.md).
