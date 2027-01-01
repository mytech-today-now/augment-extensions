# 03. Control software and build inputs

**OWASP Top 10:** A03:2025 Software Supply Chain Failures  
**ASVS:** `v5.0.0-15.1.2`, `v5.0.0-15.2.1`, `v5.0.0-15.2.4`, `v5.0.0-15.2.5`

## Secure behavior

Know the direct and transitive components used to build and run the application. Resolve dependencies from expected, trusted registries. Keep lockfiles and dependency declarations under review, and use available provenance or integrity verification for packages and build artifacts. Define a process and response timeframe for vulnerable or unsupported components.

Review dependency changes as code. Restrict package names and sources where the ecosystem permits, including private namespace rules that prevent dependency confusion. Limit build credentials and script permissions. Isolate components that cannot be promptly replaced or that require elevated exposure.

## Applies when

This rule applies to application libraries, plugins, build tools, container bases, generated artifacts, CI workflows, package registries, and software loaded dynamically at runtime.

## Unsafe behavior

- Installing an unreviewed package because its name appears familiar.
- Allowing a public package with the same name to shadow an internal dependency.
- Relying on an inventory report without a response owner or remediation process.
- Giving arbitrary dependency scripts access to production credentials or unrestricted deployment permissions.
- Assuming a pinned version alone proves the publisher or artifact is trustworthy.

## Verify

Inspect manifests and lockfiles for expected registries, resolved versions, and unexplained changes. Confirm an inventory includes transitive production components and has an owner and remediation path. Review CI permissions, secrets exposure, artifact provenance, and package source configuration. Test that private package names resolve only from approved sources.

Use [OWASP ASVS Review Guidance](../../../domain-rules/owasp-asvs/README.md) for review scoping, evidence dispositions, and findings. These coding rules do not replace that review process.
