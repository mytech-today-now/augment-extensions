# Packages and public APIs

## Declare the real support range

Keep the `environment.sdk` constraint in `pubspec.yaml` aligned with syntax, APIs, dependencies, CI, and deployment. The lower bound selects a package's default language version. Do not raise the lower bound for convenience without reviewing the compatibility effect.

Choose dependency constraints that allow supported upgrades while communicating the versions the package actually works with. Test the lowest supported SDK and the dependency resolutions your project promises. Application packages generally commit `pubspec.lock` for repeatable deployment; reusable packages generally let consumers resolve compatible versions.

```yaml
environment:
  sdk: '>=3.0.0 <4.0.0'
dependencies:
  # Add a package here only when shipped code needs it.
```

## Keep dependency ownership clear

Use a regular dependency for packages imported by shipped library or executable code. Keep test-only and development tools in the project's development dependency set. Avoid dependency overrides as a permanent compatibility fix; they affect only the current root package and may hide an unsupported dependency combination.

Review direct and transitive dependencies for maintenance, licenses, platform support, release integrity, and available alternatives. Prefer a small dependency surface, especially for security-sensitive or widely consumed libraries. Remove dependencies that are no longer used.

## Treat public APIs as versioned contracts

Document public declarations with `///` comments that explain behavior, nullability, ownership, error conditions, and important constraints. Avoid exposing `src/` files as package API. Keep package exports intentional and use a changelog and semantic versioning policy when changing public contracts.

Before publishing, inspect the package contents and metadata. Keep generated files, credentials, local configuration, and private test data out of the published archive. A pub.dev verified-publisher badge provides publisher identity context; it does not replace review of the code or its dependencies.

## Review package security notices

When the installed pub client surfaces dependency advisories, review the linked advisory and decide whether the affected code path applies. Prefer an upstream fix or a supported non-affected version. Do not blanket-ignore advisories; record a specific reason and revisit any ignored advisory during dependency maintenance.

## Review checklist

- Does the SDK constraint match the minimum tested syntax, APIs, and dependencies?
- Are runtime and development dependencies classified correctly?
- Are overrides, ignored advisories, and package contents reviewed and temporary where possible?
- Are public API changes documented and versioned according to the package's policy?
