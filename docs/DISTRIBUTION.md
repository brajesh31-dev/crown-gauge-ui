# Runtime distribution, provenance and release gates

Crown & Gauge distinguishes a full original browser runtime, editable development sources and a separately verified registry archive. The nine existing independent mechanisms are the actual supported inventory at this checkpoint, not the historical target of 284.

## Source and runtime structure

Each `<slug>/standalone.js` contains the native custom-element class, scoped CSS and its original default artwork as embedded WebP data URLs. It registers its own tag with no third-party runtime import. The complete standalone file is a fully working mechanism, not interchangeable with a stripped code excerpt.

The editable `<slug>/<slug>.js`, `<slug>/<slug>.css` and `<slug>/art/` form a separate development view. They resolve adjacent files relative to import.meta.url. The registry identifies all nine published demo entries and names. Types, README, API, manual test guides and individual demos express the supported contract. For example, serve the source from a pinned checkout:

```html
<script type="module" src="./optic-bench/standalone.js"></script>
<cg-optic-bench name="inspection" magnification="2"></cg-optic-bench>
```

The default runtime is independent of the gallery, a bundler and an image server. It does not require a runtime dependency. The optional Optic Bench src attribute is an intentional application-supplied resource; loading a remote image uses the browser's network and must obey host privacy and resource policies.

## Verified delivery routes

| Route | Meaning | Verification |
| --- | --- | --- |
| [GitHub source](https://github.com/brajesh31-dev/crown-gauge-ui) | authoritative project, editable code and separate original imagery | exact commit inventory and provenance |
| [GitHub Pages gallery](https://brajesh31-dev.github.io/crown-gauge-ui/) | full art-bearing independent browser demos | hosted browser tests, build and deployment |
| GitHub-backed jsDelivr | immutable source delivery for specific commit and actual path | exact resource bytes verified against the corresponding Git object |
| GitHub Packages | separate versioned, scoped package registry | exact archive, visibility and installed entry verification after publish |
| npm | separate publication or staging workflow | exact package scope/version/archive and owner-approved publication; staged is not public |
| GitHub Releases | versioned source/archives and checksums where available | verify release asset content and tag revision after upload |

The immutable CDN path for Crown Dial at the documented 9-component baseline is:

```text
https://cdn.jsdelivr.net/gh/brajesh31-dev/crown-gauge-ui@3379e5359d4de4bcca93f68a8138331962b61154/crown-dial/standalone.js
```

Use a revision and actual path rather than an unpinned moving branch link; inspect the exact byte comparison before reporting a new CDN checkpoint. Access to public Git source or a working CDN URL does not establish that an npm package name or release exists.

## Artwork is part of the runtime

The default standalone module has real original image bytes, not just code to draw a shape. These bytes are deliberately preserved for the user's visual experience. The MIT license covers original software; the [NOTICE](../NOTICE.md) and [artwork inventory](ARTWORK.md) retain the separate artwork boundary. Do not silently strip artwork and call the result equivalent, claim that an art-bearing archive is code-only, or extend the MIT grant to illustrations. A package carrying the full runtime requires authorization for that exact artwork inclusion and an accurate separately stated notice. A code-only archive, if separately authorized, would require an internally coherent entry and explicit documentation of any images the consumer must provide. It is not the same product.

The private development manifests use the root name `@brajesh31-dev/crown-gauge-ui` and the nine individual names `@brajesh31-dev/crown-gauge-<slug>`, version 0.0.1 for development. These manifests do not themselves publish to a registry. Publication builders, staged archives, and actual registry versions must be verified separately. Use only a confirmed public package name/version for an install command; until then use the source or live gallery. Staging potentially requires owner 2FA and is not a completed public publication. GitHub Packages access also depends on the registry and package visibility.

## Verify deterministic regeneration

The existing compiler `tools/standalone.cjs` uses built-in Node APIs. It embeds the exact adjacent CSS and original assets. Run on a disposable or otherwise tracked checkout:

```sh
node tools/verify.cjs
node tools/check-distribution.cjs
node tools/assemble.cjs
```

The distribution checker regenerates each standalone, compares hashes, verifies independent demos and checks repository guidance. It intentionally confirms the embedded WebP content rather than treating it as absent. A passing check establishes deterministic correspondence to editable sources. It does not establish that an archive has been published, that a release tag exists, or that a license grants additional rights. Browser test workflows separately exercise state, interactions, responsive behavior and native form integration. See [testing](TESTING.md).

## Release checklist

1. Freeze exact source revision and actual component registry.
2. Preserve the exact permitted runtime and original provenance. Verify the package archive inventory and ensure it contains the required license and applicable notice, not unrelated media or secrets.
3. Run source, standalone regeneration, documentation and hosted browser checks; verify Pages from the exact revision.
4. Inspect package scope, version, types, entry exports and installation in a clean consumer.
5. Verify the authorized publication or staging result and independently distinguish private/staged/public artifacts.
6. Confirm release tag, assets and SHA-256 or registry integrity; compare CDN source bytes against Git.
7. Report failures and pending user approval explicitly. Never claim the original target has been reached when only nine controls exist.

For the application's integration model see [native forms](INTEGRATION.md), [accessibility](ACCESSIBILITY.md), [security reporting](../SECURITY.md), and the [source license](../LICENSE).
