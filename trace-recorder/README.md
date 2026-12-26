# Trace Recorder

Trace Recorder is an original strip-chart inspection control. Its paper feed isn't just decoration: turning the knob moves the actual data trace through a shared sample cursor. A local readout and highlighted plotted point update from the same selected array index.

[Interactive demonstration](https://brajesh31-dev.github.io/crown-gauge-ui/trace-recorder/) · [API](API.md) · [Visual design](MAKING-OF.md) · [Verification](TESTING.md)

![Original precision strip recorder](art/recorder.webp)

## Copy one file

Copy only `standalone.js` into your served project. This single ES module embeds its original WebP hardware, dynamic SVG plot, scoped CSS and native interaction logic. There are no external runtime assets or dependencies.

```html
<script type="module" src="./trace-recorder/standalone.js"></script>
<form>
  <cg-trace-recorder name="sample" index="2"></cg-trace-recorder>
</form>
```

The default fictional array demonstrates seventeen finite supplied values. Replace it with application-owned data using the `samples` property. Use its actual numeric index and selected reading rather than interpreting the graphic as measured telemetry.

```js
const trace = document.querySelector('cg-trace-recorder');
trace.samples = [2,5,3,8,13,11,9];
trace.value = 4;
trace.addEventListener('change', e => console.log(e.detail.index,e.detail.reading));
```

Keyboard, native range, previous/next controls and physical paper feed are independent operation methods. Pointer capture tracks the horizontal drag through discrete sample steps; cancellation restores the original selection. The plotted line derives from actual sample values, and the selected point follows the chosen position. The native form value is the selected zero-based index, or omitted if no finite samples remain. Disabled state prevents edits and form submission.

The chart automatically normalizes vertical bounds to the supplied values; a constant series remains centered. The control copies its array on read, limits it to 64 items and filters invalid numbers. It never connects to any sensor or external endpoint.

The development manifest is private until code-only release verification. MIT covers the original software; the separately described original artwork is not licensed as software.
