# Runtime distribution and artwork boundary

Crown & Gauge distinguishes a complete local browser runtime, its human-readable development sources, and any code-only registry distribution.

## One file per instrument

Every standalone.js is a runtime entry containing its original default artwork as embedded data URLs, inline scoped styles and custom-element behavior. Copy that single file into a served application. Browser APIs handle registration, rendering and form participation; there are no third-party runtime imports. Optional caller-supplied data or a caller-chosen image are application inputs, not external runtime dependencies.

The original module, CSS, separate WebP artwork, tests, guides and declaration remain for review and future maintenance. They are optional development files.

## Rebuilding

The deterministic compiler in tools/standalone.cjs uses built-in Node APIs. Run it from the checkout for the relevant component slug. It embeds exact original assets and the original module stylesheet after verifying expected patterns, and emits no external module URL. Review resulting code and provenance, then run the strict browser gates.

## GitHub Pages and code-only packages

GitHub Pages hosts the complete original runtime demo, including original default visual artwork. Package manifests remain private until the distinction between software and artwork can be respected for public GitHub Packages. MIT applies to original software; consult NOTICE and artwork provenance. Do not claim that independent demo images are part of a code-only package or that a registry has published an unverified version.

If a future code-only archive omits artwork, its public entry and documentation must still be internally consistent and accurately describe whether a user must supply images. Verify the archive separately from the live Pages check. Never publish to public npm when the requested destination is GitHub Packages.

## Release checks

Require an exact source commit, inventory match, strict hosted behavioral/responsive tests, typed contract validation where present, and a verified archive allowlist before a release. The package name, version and visibility must be confirmed afterward. Mark a preview as such; a target number is not a completed quantity.
