# Support and troubleshooting

Crown & Gauge is a collection of original, browser-local interactive instruments. It is not actual calibrated equipment or a safety-critical control. Every standalone component is an ES module containing style and original embedded visual layers.

## Where to start

1. Check the current live gallery and independent demo for the relevant component.
2. Copy only the module named standalone.js into a minimal page served over HTTP or HTTPS. Import it once with a module script. Verify the element tag and documented attributes.
3. Compare the element's actual value and event detail with its API guide. Distinguish live preview from committed state when the component defines that difference.
4. Check native FormData, form reset behavior, and disabled state. A disabled form-associated control intentionally does not submit a value.
5. Use browser developer tools to inspect errors. Report the browser, width, exact source commit and an isolated reproduction.

For documentation errors or a reproducible defect, use the appropriate repository issue template. For a behavior proposal, use the distinct-control form. Avoid posting sensitive information or third-party artwork.

## Packaging and status

A development package manifest may be private, and a live demo does not imply a public registry version. The README and releases are authoritative sources for available distribution. Direct single-file module integration remains supported without a registry. Do not use unofficial repackagings to infer licensing of separate visual assets.

## Accessibility

Report if a control cannot be operated through its native or keyboard pathway, if focus disappears, if reduced motion prevents operation, or if form labels cannot be interpreted. Specify expected behavior instead of only attaching a screenshot.

## Security

Read SECURITY.md. Do not include exploitable details or private information in a public issue. The project is an original local UI demonstration and must not be treated as a real-device security boundary.
