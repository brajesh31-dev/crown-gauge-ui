# Verification checklist

Test at 1280, 390, and 320 CSS pixels, with reduced motion at the narrowest width. The standalone demo must load no external CSS or separate image files; embedded artwork must decode.

- Move the 1 g mass using an actual pointer drag into a pan; compare derived totals and beam deflection.
- Assign 2 g and 3 g to opposite sides to produce an exact balance. Verify left/right state and a zero beam angle.
- Move a selected mass using the native choice and action buttons.
- Check invalid value normalization, independent instances, native form serialization and reset.
- Disabled controls do not change state or submit values. Component events report actual placement and mass totals.
- Check no page error, failed response, or horizontal overflow.

Tests validate the local model and interaction, not physical measurement accuracy.
