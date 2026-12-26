# Chronograph Station API

| Attribute | Type and default | Behavior |
|---|---|---|
| elapsed | milliseconds, default 0 | Sets the initial paused duration; values normalized to 10ms |
| name | string | Standard native form field name |
| disabled | boolean presence | Stops timing, disables input, excludes from submission |

`value`: `{elapsed:number, running:boolean, laps:Array<{total:number,split:number}>}`. Reads produce fresh objects. Writes restore a normalized paused snapshot, discarding invalid/non-increasing laps, and deriving splits from valid cumulative totals. A running state supplied to a setter is intentionally not resumed: external restoration must explicitly start the timer.

`elapsed` and `running` are read-only values. Methods return Boolean success:
- `start()`: begins/resumes a connected, enabled paused instance.
- `pause()`: freezes current elapsed time.
- `lap()`: records a positive split only while running, up to 20.
- `reset()`: clears a paused instance; no change during active measurement.

Milliseconds are quantized to 10 ms, bounded to 35,999,990 ms. The needle rotates once per minute. Display minutes can exceed 59; the reading is a duration, not time of day.

The component dispatches bubbling composed input and change with an independent snapshot of actual state after accepted operations. No events for rendering-only frames or rejected operations. Disabled state and detachment safely stop the animation loop. Form reset restores its attribute default, and native form state restoration restores a paused snapshot. This avoids a surprising background timer after navigation.

