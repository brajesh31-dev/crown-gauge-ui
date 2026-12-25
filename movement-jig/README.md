# Movement Assembly Jig

A three-stage ordered local item placement control built from six original three-quarter-view product-render layers. The receiving cradle is the actual drop target: a blue steel mainplate, an openwork brass gear bridge and a nickel winding rotor are installed in order, not just shown beside a conventional progress bar. The precision handling arm responds to the selected layer, the progress indicator represents the exact committed count, and Undo returns the last layer to the carrier.

[Standalone demo](index.html) · [Typed API](API.md) · [Making of](MAKING-OF.md) · [Testing](TESTING.md)

## Integration

```html
<script type="module" src="./movement-jig/movement-jig.js"></script>
<form><cg-movement-jig name="layers" value="0"></cg-movement-jig></form>
```

The browser-local value is a bounded integer 0–3. A part click selects it, the cradle commits the selected layer only when it is the next required layer. Drag a physical part from its carrier and release over the cradle, or use keyboard Tab and Space/Enter to select and seat. An invalid order leaves the committed value unchanged and reports the required layer. Undo restores the last exact step. Reset returns to zero; native form reset restores the declared value. Programmatic assignments do not masquerade as user actions. The component does not instruct real watch repair or operate equipment.

The development archive command is `npm pack ./movement-jig --offline --ignore-scripts`; it is not a public package installation.

## Independent registered artwork

The fixture, arm, mainplate, bridge, rotor and carrier were rendered specifically for this interface, with matching ceramic, bronze and steel materials in a three-quarter camera. Each actual part translates from its own location to the same registered cradle with layer-specific sizes. Reduced-motion preferences disable interpolation without altering commit semantics. Original artwork hashes are listed in [ARTWORK](../docs/ARTWORK.md).
