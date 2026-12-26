# Escapement Latch verification guide

## Test the independent entry

Open [the demo](index.html) served from a local HTTP origin. Check that switch artwork, lever, red/green jewel, native accessibility role and readable text are coherent in both states. Then create two separate named controls in a form and inspect native FormData.

| Scenario | Action | Expected observation |
| --- | --- | --- |
| Default | no checked attribute | text Released; checked false, value released |
| Boolean presence | set checked="false" | true, engaged because presence matters |
| Property | set checked false; value engaged | silent state transitions, property follows input and text |
| Keyboard | Tab to switch, press Space | change state and emit input/change with checked and value |
| Pointer | press visual lever label once | same transition, not double-toggle |
| Form submission | compare released and engaged | explicit string is present in both enabled states |
| Reset | checked attribute present then set checked=false; form.reset() | checked true, no user events |
| Form disabled | disable enclosing fieldset | cannot toggle; missing FormData field |
| Restore enabled | re-enable fieldset | previous state retained |
| Isolation | toggle only one of two instances | second value and image unchanged |
| Reduced motion | toggle while system asks to reduce animation | state and text update without relying on lever transition |

## Accessibility and evidence

Test with keyboard focus visible, pointer and a narrow touch viewport. Ensure the state is discoverable through switch checked semantics and text even without distinguishing the two colors. Keep the switch's native semantics; do not replace it with a generic clickable image. Check the exact event detail and event order rather than assuming that changing an attribute represents a user action.

Record expected vs actual state, browser version, pointer or keyboard path, and whether the test was manual or automated. The [collection testing guide](../docs/TESTING.md) describes existing regression gates, and [API](API.md) describes actual form semantics. This guide is a manual verification contract, not a claim every case ran during the current deployment.
