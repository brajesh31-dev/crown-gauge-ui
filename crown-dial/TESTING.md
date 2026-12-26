# Crown Dial verification guide

## Run the real entry

From the repository root serve HTTP locally and open [the independent demo](index.html). The gallery and standalone test should both show the installed artwork, native range, current value and a Return to zero button. Do not run from a file URL, which can prevent module loading. The [collection test guide](../docs/TESTING.md) explains the hosted test and build.

## Contract cases

| Case | Setup and action | Expected observation |
| --- | --- | --- |
| Reset baseline | element with value="-4"; assign value 6; reset form | property and native range become -4; FormData contains "-4" |
| Normalize | assign 15, -15, 2.6, NaN, "4" | 12, -12, 3, 0, 0 respectively |
| Native range | focus and press ArrowRight from zero | +1 and one input plus one committed change |
| Keyboard endpoints | press End then Home | +12 then -12 |
| Drag | pointer down on crown, move up/right several steps then release | intermediate input only on changed integer; one change if final differs |
| Cancellation | move crown and cancel pointer, or press Escape | gesture restores initial value; possible restoration input, no change |
| No movement | pointer down/up without final change | no changed-drag commit |
| Zero | press Return to zero from nonzero | zero, input then change; button disabled |
| Disabled | set disabled or place within disabled fieldset | no keyboard/pointer change, omitted from FormData; enable preserves value |
| Two independent instances | change first to -5, leave second at 0 | independent native values and form entries |
| Disconnect | begin drag then remove element | pending gesture cancelled, no committed change |
| Reduced motion | OS or emulation setting reduce | same state transitions, no reliance on interpolation |

## Instrument inspection

The value must not visually outrun the permitted range. Check alignment of the crown over the face, legibility of the signed output, focus outline reachable without pointer, and readable native range on a narrow screen and keyboard-only navigation. Compare the position to the state, not just a screenshot. Images are illustrative; the control is not a calibrated instrument. A successful static verification or build does not establish that these manual cases passed; record browser, viewport, input modality and observed result.

Use the [API](API.md) to distinguish attribute defaults from current values and restoration input from committed change.
