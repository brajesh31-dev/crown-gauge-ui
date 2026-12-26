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
