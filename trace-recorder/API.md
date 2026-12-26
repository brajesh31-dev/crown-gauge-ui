# Trace Recorder API

Import the standalone module and use `cg-trace-recorder`.

| API | Meaning |
|---|---|
| `samples: number[]` | Up to 64 finite local values. Setter filters non-finite entries and clamps index; getter returns a copy. |
| `value: number` | Zero-based integer sample index, clamped to the array. |
| `reading: number|null` | Read-only selected sample; null for empty data. |
| `index` attribute | Reset default, absent defaults to 8, clamped to samples. |
| `disabled` | Reflects Boolean attribute and native form-disabled state. |
| `name` | Native form field name; value serializes selected zero-based index. |

Component emits bubbling composed input/change events with detail `{index,reading}`. Pointer movement emits input as index changes; release commits change once. Cancellation restores the prior cursor without committing. Native range emits input and change using normal input semantics. Programmatic setting of samples or index is silent.

The SVG rendering is only a visualization of actual local sample data. Vertical scaling is computed from min/max, and constant arrays use the middle line. The selected index shifts the trace beneath a fixed paper inspection mark. Empty data disables interaction and omits form participation. Native reset uses the declared index while preserving caller-owned samples.

## Integration: local caller-owned samples

```html
<script type="module" src="./trace-recorder/standalone.js"></script>
<form id="trace-form">
  <cg-trace-recorder name="sample" index="1"></cg-trace-recorder>
</form>
```

```js
await customElements.whenDefined('cg-trace-recorder');
const form = document.querySelector('#trace-form');
const trace = form.querySelector('cg-trace-recorder');
trace.samples = [10,20,30,25,17];
trace.value = 2;
console.log(trace.reading); // 30
console.log(new FormData(form).get('sample')); // '2'
trace.addEventListener('change', ({detail}) => {
  console.log('Selected sample', detail.index, detail.reading);
});
trace.samples = [];
console.log(trace.reading); // null
console.log(new FormData(form).has('sample')); // false
```

The form stores the cursor, not all samples and not the reading. Persist the relevant underlying caller data separately if the sample index must have stable meaning. Nonfinite samples are filtered, so indices refer to normalized data rather than original array offsets. The getter returns a copy and the value property clamps to existing data. Native keyboard range and feed knob operate the data cursor, not an independent decorative position. Empty data is a meaningful safe state; no reading is invented. The trace is an illustrative local chart, not a physical recording instrument. See [test plan](TESTING.md), [making-of](MAKING-OF.md), [integration](../docs/INTEGRATION.md).
