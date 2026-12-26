# Chronograph Station

An original petrol, brass and ivory chronograph that works as an actual stopwatch. Its separately rendered seconds hand rotates with elapsed time rather than decorative animation; the physical pushers start or pause the timer and collect lap splits. The lap subdial and ledger reflect the record. All of this is contained in one standalone JavaScript module.

[Gallery](https://brajesh31-dev.github.io/crown-gauge-ui/chronograph-station/) · [API](API.md) · [Design](MAKING-OF.md) · [Tests](TESTING.md)

![Original chronograph case](art/case.webp)

## Install into an application

Copy only `standalone.js` to your project's static module directory. It contains all styles and original embedded visuals. It uses no framework, imports, web fonts or external files. A private development manifest is provided; the public package registry is not yet published.

```html
<script type="module" src="./chronograph-station/standalone.js"></script>
<form>
  <cg-chronograph-station name="timing"></cg-chronograph-station>
  <button type="reset">Reset</button>
</form>
```

The separate source module, stylesheet and art folder are retained for maintainers. Running `node tools/standalone.cjs chronograph-station` from the repository rebuilds the standalone module.

## Real interaction

- Start or resume using the brass top pusher or labeled button.
- Press Pause to preserve the elapsed duration without clearing recorded laps.
- The right-side pusher or Lap button stores the current cumulative elapsed value and the split since the previous capture.
- Up to twenty laps are retained per instance. The lap counter remains synchronized with the actual list.
- Reset is available while paused; the enclosing form reset also stops the running timer and restores its initial elapsed attribute.

A monotonic browser clock determines elapsed time, so skipping frames does not increase or decrease the modeled duration. Rendering commits at centisecond precision; it is intended for general application timing, not certified timing or measurement.

## Accessibility

Both illustrated mechanical pushers are real native buttons, with accessible names; a separate clearly labeled action group is provided. Focus indicators do not depend on color alone. The fast elapsed display is a timer with live announcements disabled, avoiding continuous screen-reader chatter. Discrete ready, timing and paused status changes are announced politely. Reduced-motion preference removes decorative transitions; the rotating hand is the functional indication of elapsed time.

## Form data and events

Every instance maintains its own clock, pause state and lap list. FormData serializes the state as JSON, with elapsed and splits measured in milliseconds. Programmatic assignment restores a paused value and validates its lap order. A disabled control stops timing and contributes no value to a form. User operations dispatch composed input and change events; display-only frame updates do not flood listeners.

