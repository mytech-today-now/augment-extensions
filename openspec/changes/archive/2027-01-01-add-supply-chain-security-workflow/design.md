# Design

## Context

The module system recursively discovers `module.json` manifests under `augment-extensions/`. A module's `files` inventory and optional `guiAssets` determine validation and static GUI browsing. The npm package includes the full `augment-extensions/` tree. The proposal defines the intended capability; its behavior contract is in `specs/workflows/supply-chain-security/spec.md`.

## Goals / Non-Goals

**Goals:**

- Provide a practical workflow with records and review steps for composition, build evidence, signatures, dependencies, suppliers, and release decisions.
- Keep recommendations adaptable across languages, build systems, registries, signing methods, and organizational policies.
- Make the manifest inventory, GUI assets, source behavior tests, catalogs, and installed package evidence agree.

**Non-Goals:**

- Generate SBOMs, scan dependencies, sign artifacts, verify attestations, contact suppliers, or enforce a consuming project's release gate.
- Select a universal SBOM format, security threshold, review interval, or supplier acceptance score.
- Add a CLI branch, service, runtime dependency, provider integration, hook, or consuming-project configuration.

## Decisions

### Keep the module static and manifest-driven

Add Markdown guidance, examples, and a `module.json` with exact `files` and `guiAssets` inventories. Reuse recursive module discovery and the generic GUI asset selection, detail, link, and unlink behavior. Do not add a registry or special case to the CLI.

**Alternatives considered:** A dedicated command or GUI action could automate security checks, but it would require toolchain, credential, policy, and execution decisions outside this reusable guidance module.

### Tie inventories and attestations to immutable release identity

Guide producers to capture a source revision and the digest of the exact delivered artifact. Review SBOM scope and declared gaps. For provenance and signatures, guide consumers to check the artifact subject, builder or signer identity, relevant inputs, expected process, and their configured trust policy before use. Keep verification results with the reviewed artifact record.

**Alternatives considered:** Relying on a branch name, tag, package name, scanner status, or signature presence alone is simpler but does not establish that the reviewed evidence describes the bytes being consumed or a trusted process.

### Describe standards as interoperable options, not mandatory tools

Explain that teams should select a format supported by both producers and consumers and pin the selected schema version. Cite the official SPDX and CycloneDX specifications for SBOM structures, SLSA for build provenance and artifact verification, in-toto for attestation structure, Sigstore for identity and trust limitations, and NIST SP 800-218 and SP 800-161 for secure development and supply-chain risk guidance. Avoid tool commands and claims that exceed those sources.

**Alternatives considered:** Mandating one format, signing service, scanner, or supplier evidence package would reduce local choice and would not fit the module's cross-tool purpose.

### Keep risk acceptance and control outcomes explicit

Describe how to triage findings with project context, re-scan after changes, and document exceptions with accountable ownership and an expiry or review condition. Treat unavailable, invalid, stale, and uncertain evidence as distinct from a pass. The consuming project remains responsible for gates, risk thresholds, and approvals.

**Alternatives considered:** Universal severity cutoffs, exception durations, or vendor scores would be ungrounded without the consuming project's impact model and authority.

### Verify both source behavior and installed contents

Add a focused integration test for CLI discovery, search, show, GUI browsing, and reversible link management, including malformed or incomplete fixtures. Extend the existing installed-package verifier to assert the module's manifest inventory, static GUI assets, search, validation, and consumer link lifecycle. Keep package inclusion through the existing root allowlist.

**Alternatives considered:** Source-only tests do not show that assets survive npm packing. A package-only smoke test would not cover interactive GUI behavior, so both levels are needed.

## Risks / Trade-offs

- **SBOM and attestation specifications evolve** -> Link to authoritative specifications, name format versions only when supported, and tell consumers to validate against the selected version.
- **A valid signature may identify an untrusted signer** -> Require an independent policy check for expected signer or builder identity and preserve the reason for acceptance.
- **Guidance cannot guarantee local enforcement** -> State that the module is static and require teams to connect its checks to their own controls and authorized release decisions.
- **Security findings may be incomplete or context-dependent** -> Require completeness notes, provenance and source context, named owners, and review after changes instead of treating one scan as assurance.

## Migration Plan

No migration is required. The module is added to the repository catalog and package tree. Consumers can discover it with `augx search supply-chain`, inspect it with `augx show workflows/supply-chain-security`, and link it with the normal `augx link` command. Rollback is removal of the module link through the existing unlink command; repository release and archive follow their normal workflows.
