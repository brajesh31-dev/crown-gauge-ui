# Browser verification

The hosted suite `tools/test-chronograph.cjs` operates the standalone module at desktop and phone breakpoints. The test checks real elapsed progression with monotonic clock time and independently verifies the needle rotation. It starts and pauses with physical and labeled buttons; captures two actual laps and asserts split calculation. It checks that pause prevents drift, resume continues, reset clears, independent form values work, and disabling stops measurement.

All embedded artwork must decode. The standalone page must fetch only the JavaScript file and no separate stylesheet or image assets. Browser console errors or failed HTTP responses fail the test. Rendering checks at 320 CSS pixels verify no horizontal overflow and reduced-motion handling. These are UI verification tests, not certification of timing accuracy.
