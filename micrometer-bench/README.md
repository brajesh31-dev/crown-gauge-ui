# Micrometer Bench

A tactile measuring simulator for interfaces involving a bounded opening, a known specimen and a held reading. The enamel C-frame, nickel spindle, knurled brass thimble and specimen are separate original product-rendered layers. Dragging the thimble actually moves the spindle until it touches the selected specimen; the mechanism cannot pass through the sample.

[Live demonstration](https://brajesh31-dev.github.io/crown-gauge-ui/micrometer-bench/) · [API](API.md) · [Visual construction](MAKING-OF.md) · [Test plan](TESTING.md)

![Original ceramic micrometer frame](art/frame.webp)

## Quick integration

Copy just `standalone.js` to a served application. It contains its original artwork, scoped CSS and all interaction logic; there are no external runtime dependencies. The separate source files and artwork are maintained for readability and provenance. The development manifest is private until a code-only distribution is verified.

```html
<script type="module" src="./micrometer-bench/standalone.js"></script>
<form id="inspection">
  <cg-micrometer-bench name="measurement" specimen="shim" gap="10"></cg-micrometer-bench>
  <button type="reset">Reset</button>
</form>
```

The element participates in HTML forms without an additional hidden input. Read its value directly or decode the JSON value from FormData.

```js
const control = document.querySelector('cg-micrometer-bench');
control.addEventListener('change', ({detail}) => console.log(detail));
control.value = {specimen:'spacer',gap:2.8,captured:null};
```

## Operating sequence

1. Choose empty jaws, thin shim, spacer or collar. Each specimen has a fixed fictional thickness. Selecting a thicker specimen opens the jaws if needed.
2. Move the illustrated knurled thimble to the left to close its opening, or use the native range, fine-adjust buttons, or keyboard.
3. The contact light and status report true contact, calculated from the shared state rather than triggered by appearance.
4. Hold the measurement only when contact is reached. Opening preserves the held reading; changing the specimen clears it.
5. Use the outer form reset to restore the declared initial specimen and gap.

The numeric model uses 0.05 mm increments and a 0–10 mm range. These values represent simulated state; never use this interface as a real-world precision measurement or safety decision.

## Accessibility and state

The physical handle is keyboard-operable with Arrow keys, Page Up/Down, Home and End. It has a separate native range alternative and labeled fine-adjust buttons. Focus stays visible, a textual status accompanies the contact light, and reduced-motion settings disable visual transitions. Disabled form controls prevent interaction and disappear from submitted values. Every element instance maintains independent state.

## Distribution

The original software is MIT licensed. The original artwork is separately described in the repository NOTICE and artwork provenance guide. The development installation can be obtained from the source; no npm registry publication has been claimed. Keep the module-relative assets in place when embedding.

