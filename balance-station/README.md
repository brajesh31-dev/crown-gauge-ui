# Balance Station

A fictional ceramic workshop scale that acts as a weighted assignment interface. Every mass can occupy only one of three locations; the beam and suspension pans respond to actual totals. Each piece and its motion are registered to the instrument's scene, not icons behind ordinary controls.

[Standalone gallery](https://brajesh31-dev.github.io/crown-gauge-ui/balance-station/) · [API](API.md) · [Visual construction](MAKING-OF.md) · [Browser tests](TESTING.md)

![Original miniature balance pedestal](art/base.webp)

## Embed this control

Copy exactly `standalone.js` into a served application. It embeds scoped styles, independently rendered original WebP layers and all interaction logic; there are no runtime dependencies or external fetches. The readable module, CSS and provenance assets are separate only for maintainers.

```html
<script type="module" src="./balance-station/standalone.js"></script>
<form>
  <cg-balance-station name="balance"></cg-balance-station>
  <button type="reset">Reset configuration</button>
</form>
```

## Genuine mass allocation

Four masses, defined as 1, 2, 3 and 5 simulated grams, are individually assigned to the left pan, right pan, or bench tray. The same mass cannot be duplicated or lost. A drag moves the actual illustrated weight, and release over a known location commits only that mass. A release elsewhere does not change assignment. Direct labeled native selects and the selected-mass action group provide alternate, keyboard-friendly methods.

The beam deflects according to the signed difference between the two totals, and the simulated pan geometry follows the beam ends. Equal nonempty mass totals report Balanced, while empty pans are distinguished. The display is a comparison model, not an authentic weighing instrument.

The selected mass is only a local interface selection. The assignment object is the application's actual value; its native form representation is JSON. Each successful move dispatches one input and one change event with fresh state objects. Disabled controls are excluded from forms, and native reset restores declared placement defaults.

## Visual and accessibility details

The original separate illustration layers show a miniature petrol-enamel pedestal, horizontal beam, suspension pan and calibration weight. The weights retain their own identity at each location. Focus outlines remain visible; a text status conveys the difference without relying on animation or color. Reduced motion eliminates interpolation without altering state.

The development manifest is private. No public registry package is claimed. MIT covers original software, not the separate original visual assets.
