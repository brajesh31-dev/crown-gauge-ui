# Escapement Latch

Boolean local preference. A separate lever pivots and one of the glass jewels lights.

## Try it

[Standalone browser demo](index.html). The component runs locally, has no external services, and uses original separate WebP assets (housing, lever, green, red).

## Install from this checkout

The package is a private development manifest; no public registry version is claimed.

```sh
npm pack ./escapement-latch --offline --ignore-scripts
```

## One-file usage

Copy just `standalone.js`. It includes its own scoped CSS and original image layers, and does not import separate artwork or dependencies. The editable original source and image files remain available for maintenance.

```html
<script type="module" src="./escapement-latch/standalone.js"></script>
<form><cg-escapement-latch name="latch" checked></cg-escapement-latch></form>
```

Use the actual element properties. User input and change events are composed, bubble, and contain actual state. Programmatic assignment is silent. The native form value reflects state; disabled controls do not participate, and reset restores the declared initial state.

## Visual choreography

The moving artwork aligns with the native hit area and actual state. Keyboard focus is visible; reduced motion removes interpolation without preventing any state changes. Images are decorative and have empty alt text because the native semantic control supplies the action and accessible name. This is fictional application UI, not equipment calibration.

## Verification

The browser suite checks actual state, keyboard behavior, independent form serialization, disabled/reset, and visual asset loading at desktop and mobile sizes.
