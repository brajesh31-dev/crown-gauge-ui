# Interaction and accessibility contract

Crown & Gauge instruments use real HTML controls with independent visual layers. The custom elements are form-associated where their state represents input. Keyboard and pointer actions operate the same domain model.

## Native alternatives

- Crown Dial and Micrometer Bench expose native ranges as an alternative to the physical rotating or sliding part.
- Escapement Latch exposes a real native switch; Jewel Tray provides native independent options.
- Movement Assembly Jig allows selection and commit through native buttons; drag is an alternate action.
- Optic Bench has native objective radios and a keyboard-capable image field. It is meaningful before any optional image is supplied.
- Chronograph Station uses genuine labeled buttons for its timer and lap controls, with a non-announcing rapidly changing timer display.
- Balance Station provides a native assignment select per mass and a selected-mass action group; direct drag is optional.
- Trace Recorder uses a native range that moves through caller-supplied samples, plus a keyboard-capable physical feed knob.

Each independent state must be available in text or accessible native form semantics, not only color or motion. Pointer cancellation restores pre-gesture state where a gesture previews an uncommitted value. Discrete operations emit documented events; application-originated changes do not fabricate user input.

## Focus and forms

Focus remains visible through the component stylesheet. Controls use actual disabled attributes and native disabled-state callbacks. Form reset restores declared defaults, keeping application-owned data when documented. A disabled control is excluded from FormData. Public getters do not leak mutable internal arrays or objects.

Tests exercise the keyboard path, actual state, submitted value, independent instances, and pointer geometry. A screenshot is not sufficient evidence.

## Reduced motion and rendering

Short transitions communicate movement between physical states, and reduced-motion disables interpolation while leaving state transitions intact. A functional indication, such as the chronograph needle, still updates to represent elapsed time. No soundtrack or external resource is required. The standalone module contains styles and original imagery, so embedding does not depend on network requests.

## Review procedure

Load the independent demo and tab through all actionable controls. Attempt the same task using the alternate keyboard path. Reset after a change, disable the control, then restore it. Verify displayed state and native form data match. At narrow phone widths check label wrapping, focus outlines and meaningful hit targets; run the exact hosted regression checks before claiming completion.
