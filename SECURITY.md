# Security policy

## Scope and supported source

Crown & Gauge is a browser-local collection of nine native custom elements. Its instruments model fictional state, not calibrated physical hardware or trusted authorization. The historical 284-component target is not a supported runtime inventory. The source preview and exact independently verified release revisions are distinct. Consult the actual [releases](https://github.com/brajesh31-dev/crown-gauge-ui/releases) and [distribution guide](docs/DISTRIBUTION.md) before relying on a version. The development manifests are private; a tag, staged archive or initial preview does not imply long-term support.

## Application responsibility

The library supports bounded preference, selection, image pan and zoom, elapsed-time, simulated modeling and local data-cursor operations. It does not authenticate a user, enforce server-side permissions, prove equipment state, retain remote data, store credentials or validate business policy. Treat all values, events, FormData and browser-restored state as untrusted at the application's trusted boundary.

Validate signed numeric values and allowed identifiers, parse structured JSON defensively, enforce application-specific bounds and permissions, and do not use these fields as authenticated measurement evidence. Form disabled state is a UI and submission behavior, not access control. Shadow DOM is encapsulation, not a security boundary. Caller-supplied Optic Bench images must follow the hosting application's allowed-origin, scheme, CSP and privacy policies. Static default images are original and do not require external requests in standalone mode.

## Private vulnerability reporting

Use [GitHub private vulnerability reporting](https://github.com/brajesh31-dev/crown-gauge-ui/security/advisories/new) when enabled. If unavailable, contact the maintainer through the repository owner profile with a minimal description and a means for private follow-up. Do not post a working exploit against a real deployment, credentials, personal information or private application images in a public issue.

Include:
- affected exact commit, component, browser and package version if independently confirmed;
- reproduction with fictional data and non-sensitive asset URLs;
- expected versus observed result and the security impact;
- whether the issue involves runtime, dependency workflow, published archive, origin policy or documentation.

The maintainer should acknowledge the report, reproduce against the affected revision in an isolated environment, coordinate a correction and discuss disclosure with the reporter. No fixed response or remediation deadline is guaranteed. Ordinary usage problems can follow [Support](SUPPORT.md).

## Dependency, build and release assurance

Original standalone runtime uses browser APIs, scoped CSS and original embedded images with no third-party runtime imports. Development and hosted checks still use external build infrastructure. Prefer least-privilege workflow token permissions, verified pinned Actions, no persistent checkout credentials, exact Git revision and deterministic runtime reconstruction. Never include credentials, private configuration, temporary provider tokens or unrelated artifacts in a release archive.

At the initial enhanced security checkpoint, the built-in CodeQL default setup run [51882457734](https://github.com/brajesh31-dev/crown-gauge-ui/actions/runs/51882457734) successfully analyzed JavaScript/TypeScript and GitHub Actions. This is a point-in-time result, not proof that every later revision is vulnerability-free. Review current security and dependency alerts, and distinguish a scanner run from a resolved finding. Existing browser verification and deterministic standalone build are separate checks. The [testing guide](docs/TESTING.md) explains these limits.

Before an authorized package release, inspect exact contents, artwork boundary, license/notice, integrity, installation and registry destination; see [distribution](docs/DISTRIBUTION.md). Do not append embedded assets to a supposedly code-only release or silently change the original runtime to meet a release format. Report publication problems honestly and keep unpublished or staged versions clearly labeled.
