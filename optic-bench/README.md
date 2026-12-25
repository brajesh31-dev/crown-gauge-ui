# Optic Bench

A contemporary ceramic and nickel optical instrument where the viewer, lens turret and specimen stage are the interface. Unlike a static magnifier illustration, the circular viewing field displays the actual pixels of a caller-provided image. The physical turret rotates between independently selected 1×, 2× and 4× objectives, the specimen moves across the plane as its field origin changes, and the readout is derived from the exact local value.

[Standalone demo](index.html) · [API](API.md) · [Making of](MAKING-OF.md) · [Verification](TESTING.md)

## Integrate

Copy the component directory intact or include its private development archive after inspecting it locally. Assets resolve relative to the module; no network service or external asset is required for the sample.

```html
<script type="module" src="./optic-bench/optic-bench.js"></script>
<form>
  <cg-optic-bench name="inspection" magnification="2" x="50" y="50"></cg-optic-bench>
</form>
```

Provide an image you have permission to display with the optional `src` and `alt` attributes. The local specimen is an original generated watch movement, not an authentic manufacturer's product or a calibrated scientific photograph. The caller is responsible for the accessibility and authorization of any replacement image.

```js
const bench = document.querySelector('cg-optic-bench');
bench.value = { magnification: 4, x: 60, y: 35 };
bench.addEventListener('change', event => {
  console.log(event.detail); // actual field and objective
});
```

## Gestures and accessible alternatives

- Drag directly on the visible optical field to inspect different image regions. Click a position to center the field at its corresponding normalized coordinates.
- Press arrow keys on the focused optical field to move five percentage points. Home centers the image.
- Click the actual objective turret to cycle 1×, 2× and 4×. The focused turret supports directional keys and Home/End; the real radio choices provide direct access to each objective.
- Center restores the origin without changing magnification. Native form reset restores the original attributes. Disabled prevents user changes.
- At 1× the entire specimen is visible and moving the field origin does not change the fully visible picture. At higher magnification the origin determines the portion drawn into the actual circular viewer.

`npm pack ./optic-bench --offline --ignore-scripts` is a local archive development command, not a public registry installation. Future code-only registry release must separately verify how to supply licensed assets.
