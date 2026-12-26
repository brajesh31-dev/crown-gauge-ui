# Jewel Tray

Independent multi-select of ruby, gear and balance. Each actual part moves into its assigned physical recess.

## Try it

[Standalone browser demo](index.html). The component runs locally, has no external services, and uses original separate WebP assets (tray, ruby, gear, balance).

## Install from this checkout

The package is a private development manifest; no public registry version is claimed.

```sh
npm pack ./jewel-tray --offline --ignore-scripts
```

## One-file usage

Copy only `standalone.js`: it embeds original visuals and scoped CSS, without requiring any external runtime assets. Original editable source files remain available for maintenance.

```html
<script type="module" src="./jewel-tray/standalone.js"></script>
<form><cg-jewel-tray name="parts" selected="ruby"></cg-jewel-tray></form>
```

Use the actual element properties. User input and change events are composed, bubble, and contain actual state. Programmatic assignment is silent. The native form value reflects state; disabled controls do not participate, and reset restores the declared initial state.

## Visual choreography

The moving artwork aligns with the native hit area and actual state. Keyboard focus is visible; reduced motion removes interpolation without preventing any state changes. Images are decorative and have empty alt text because the native semantic control supplies the action and accessible name. This is fictional application UI, not equipment calibration.

## Verification

The browser suite checks actual state, keyboard behavior, independent form serialization, disabled/reset, and visual asset loading at desktop and mobile sizes.
