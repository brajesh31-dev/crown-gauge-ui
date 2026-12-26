# Contributing to Crown & Gauge

Welcome to the instrument room. Respect the distinct tactile mechanisms already in this collection and the independently reusable native element architecture. The current repository has nine completed mechanisms at its documented source checkpoint; historical targets are planning context, not reasons to manufacture changes.

## Set up and inspect

```sh
git clone https://github.com/brajesh31-dev/crown-gauge-ui.git
cd crown-gauge-ui
node tools/verify.cjs
node tools/check-distribution.cjs
node tools/assemble.cjs
python3 -m http.server 8000 --bind 127.0.0.1
```

Run deterministic regeneration on a clean or disposable working copy; check the resulting diff instead of accepting accidental source drift. Open the independent component demo and gallery before proposing a change. Read [design](docs/DESIGN.md), [gallery identity](docs/GALLERY-DESIGN.md), [native integration](docs/INTEGRATION.md) and [testing](docs/TESTING.md).

## Change quality

Maintain main as the sole maintained branch. A contribution should solve a reproducible defect or improve a genuine consumer contract. Do not manufacture issues, pull requests, commit counts or control variants. Where maintainer updates are authorized directly on main, prefer a single genuine logical file change per commit with a clear message and checks. Do not bypass required checks or approval. A submitted pull request should be independently reviewed on its merits, with related issues closed only once addressed.

For runtime maintenance, state the affected input domain and observe the real element's property, events, form value and feedback. Compare behavior with keyboard, pointer, disabled, reset and reduced-motion paths. Preserve unique visual choreography and original art; do not replace a real control with an illustration or re-skin an unrelated one. A change to the editable JS/CSS or default assets must regenerate the standalone and preserve correspondence. Tests should assert the state, not just screenshot existence. No claim of browser verification unless actually run.

For documentation, verify exact names and attributes against code, use working relative paths, distinct examples, meaningful test matrices and accessible captions. Explain the difference between default attributes, current properties and data passed to the host. Avoid implying a numerical target is complete or a published package exists when only a staging or private manifest exists.

## Artwork and licensing

MIT licensing applies to original software only; keep the [NOTICE](NOTICE.md) and [provenance](docs/ARTWORK.md) intact. Maintain registered separate image layers and exact source identity. Do not introduce copyrighted external assets, trademarks, protected recordings, or unverified media. Embedded artwork remains artwork; authorization for a separate registry package must match actual archive contents and destination. Development manifests remain private, and release staging must not be presented as public publication.

## Review and reporting

Use the issue templates for a reproducible bug or a documentation gap and provide exact version/source revision, browser, reproduction and observed results. Include screenshots only when they improve diagnosis and contain no sensitive data. Private vulnerabilities belong in the [security process](SECURITY.md). Follow the [code of conduct](CODE_OF_CONDUCT.md) and [support guide](SUPPORT.md).

A change is ready when relevant static checks, native interaction tests and docs links pass, exact Pages or release outcome is verified when applicable, and unresolved conditions are explicitly reported. Do not require artificial test or commit totals. The project accepts thoughtful fixes and documentation that serves actual users.
