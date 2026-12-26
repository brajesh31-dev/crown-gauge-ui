# Verification plan

The Playwright suite at `tools/test-micrometer.cjs` covers standalone and integration behavior at 1280, 390 and 320 CSS pixels. The narrowest width uses reduced motion.

- All three transparent assets must decode and the stylesheet must apply.
- Keyboard operation, physical pointer drag and fine adjustment must actually change gap and maintain the shared visual registration.
- Specimen selection must clamp the opening rather than permitting penetration.
- Contact enables the hold action only on a non-empty specimen. The capture is a copied stable reading, including after the jaws open; a different specimen clears it.
- Invalid and out-of-range programmatic inputs clamp to the supported domain; no user events should be fabricated.
- Native form submission serializes the value and reset restores the declared attributes. Disabled state suppresses submission.
- Independent instances must retain their own gap and specimen.

The tests assess browser behavior and source integrity, not real mechanical accuracy. A hosted run must pass before deployment is considered verified.
