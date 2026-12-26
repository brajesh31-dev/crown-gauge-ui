# Crown Dial: typed API

[Live independent demo](https://brajesh31-dev.github.io/crown-gauge-ui/crown-dial/) · [Developer guide](README.md) · [Type declaration](types.d.ts)

The native custom element `cg-crown-dial` is an independent signed integer control. The brass crown rotates by eleven degrees per click; its text, native range, visual state and form submission share one numeric value. It is a fictional preference control, not a calibrated physical device.

## Registration and first use

```html
<script type="module" src="./crown-dial/standalone.js"></script>
<form id="calibration">
  <cg-crown-dial name="offset" value="-4"></cg-crown-dial>
  <button type="reset">Restore initial setting</button>
</form>
```

The standalone browser module contains the stylesheet and original default artwork. Editable source `crown-dial.js` resolves CSS and art relative to itself. Do not load multiple conflicting definitions for the same tag; the module's registration guard avoids redefining an existing tag but cannot guarantee version compatibility. The TypeScript declaration provides a global element interface; plain JavaScript consumers do not need a build step.

## Attributes and properties

| API | Accepted values | Effect |
| --- | --- | --- |
| `value` attribute | numeric string | Converts through Number; absent defaults to 0; sets reset baseline |
| `value` property | finite number | Round to nearest integer, clamp to −12…12; non-number or non-finite becomes 0 |
| `disabled` attribute/property | Boolean presence / Boolean | Prevents native interaction; form-disabled ancestors also apply |
| `name` attribute | caller's field name | Includes the signed value as a string in native form submission |

Changing `el.value` does not rewrite the attribute. For a new reset baseline, set the attribute explicitly. A property string such as `"4"` is not a numeric value under this contract; use the numeric property form or a string attribute. For example, assigning 14 gives 12, −13 gives −12, 2.6 gives 3, and Infinity gives 0. A value of zero disables the Return to zero button.

## Interaction and event contract

| Action | Input | Change |
| --- | --- | --- |
| Move native range | each changed setting | native range commit |
| Drag crown | each changed setting | once on release if final setting differs from start |
| Cancel pointer, Escape or lost capture during drag | restoration may emit if value changed | no commit |
| Return to zero | when prior value was nonzero | immediately |
| Set property / attribute when idle | none | none |
| Form reset or restore when idle | none | none |

Both events are bubbling, composed CustomEvents with `detail: { value: number }`. A programmatic write or disconnection during an active gesture can cancel that gesture, including its restoration input event. Listen to change if application state should be committed only after a successful gesture. Use input for reversible previews.

```js
await customElements.whenDefined('cg-crown-dial');
const form = document.querySelector('#calibration');
const dial = form.querySelector('cg-crown-dial');
dial.value = 7; // silent while idle
dial.addEventListener('input', ({detail}) => {
  console.log('Preview', detail.value);
});
dial.addEventListener('change', ({detail}) => {
  console.log('Commit', detail.value);
});
console.log(new FormData(form).get('offset')); // "7"
form.reset(); // restores -4
```

## Keyboard, accessibility and lifecycle

The native range provides Arrow, Home and End interaction and exposes its value in clicks. Dragging the visual crown focuses the equivalent range; upward and rightward movement increases the setting. The Return to zero action is a real button. Its disabled state follows the actual value. Form reset restores the declared attribute; the native state restoration callback converts the stored string to a number. Each instance owns its own shadow tree, state and pointer tracking; detachment cancels a pending drag.

A disabled fieldset disables interaction and excludes the named value from FormData under the browser's native form-associated custom-element behavior. When re-enabled, the prior setting is retained. Keep the visible native control and its focus indication intact; CSS that hides or removes focus from the fallback range defeats keyboard access.

## Host responsibilities and limits

Values are in fictional clicks, not degrees, distance or physical calibration. Do not treat them as authenticated measurements. App-level validation should decide whether negative settings are accepted and how settings are persisted. The component does not submit a network request and does not define a persistence protocol. Shadow DOM isolates presentation, not permissions. Do not place secrets in the element's markup.

See the collection's [accessibility guide](../docs/ACCESSIBILITY.md), [test approach](../docs/TESTING.md), [distribution boundary](../docs/DISTRIBUTION.md) and [software/artwork notice](../NOTICE.md) before repackaging.
