# Crown & Gauge UI

**Time, tension, and tolerances.** Original tactile precision-workshop controls by Brajesh Kumar.

[GitHub](https://github.com/brajesh31-dev/crown-gauge-ui) · [Gallery (after first verified deployment)](https://brajesh31-dev.github.io/crown-gauge-ui/) · [Design and component architecture](docs/DESIGN.md)

## Status

A new collection targeting 284 distinct functional components, selected once from the requested 30–300 range. The first development batch is being authored and checked; a target is not a shipped count. The project uses locally rendered original parts, not a collection of decorated generic buttons.

## What makes a control

Every instrument represents an actual application value or operation. Separate original photographic-style WebP layers are aligned to a native semantic control, animated from genuine state, and usable with keyboard and pointer. The visual surface is the mechanism; no animation is used as a substitute for data, progress, or validation.

Only original software is licensed under MIT. Artwork is original project-generated material documented in NOTICE.md. No public package or production release is asserted until verified.

## Planned first instruments

- Crown Dial: a bounded numeric preference turned by a brass crown, with a native range and keyboard access.
- Escapement Latch: an independent Boolean preference with a physical lever and contrasting jewels.
- Jewel Tray: choose any subset of three distinct components by seating them in an actual tray, with separate native checkboxes.

## Design, verification and distribution

Read the component-specific guides and source. Each standalone component uses its own artwork, module, stylesheet, HTML example and original API contract. The gallery will be deployed via GitHub Actions after actual interaction tests. Package manifests remain private during development, and public code-only releases are gated separately.
