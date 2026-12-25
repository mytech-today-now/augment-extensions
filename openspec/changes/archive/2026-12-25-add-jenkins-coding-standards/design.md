# Design

## Context

Module discovery is recursive and manifest driven. The terminal manager browses static content from module trees, but inspection showed that it could expose files missing from an explicit inventory and could show modules with incomplete display metadata. The new module requires declared inventory boundaries, so the generic GUI will honor explicit inventories and omit incomplete display records while preserving older README behavior. The existing Go standards mention Jenkins as one CI provider; that material is scoped to Go applications and does not replace Jenkins Pipeline standards.

## Goals / Non-Goals

**Goals:** Add one canonical Jenkins standards module, verify that the existing generic CLI and GUI use it, and keep metadata, catalogs, tests, and package contents synchronized.

**Non-Goals:** Add a Jenkins GUI menu or registry, infer Jenkins from `.groovy` or another extension, change general Groovy or Go guidance, install or contact Jenkins, add Jenkins packages to Augx, or change the root package version.

## Decisions

- Use `augment-extensions/coding-standards/jenkins/` and the canonical ID `coding-standards/jenkins`. The module has no language or framework mapping, so discovery does not claim that arbitrary Groovy files are Jenkinsfiles.
- Store applicable support policy as a dated documentation snapshot and a consumer-baseline policy. Rule text directs users to check their own Jenkins LTS, Java, agents, plugins, and tools.
- Declare every module file in both metadata inventories and expose `sources.md` as a GUI asset. The generic browser already exposes README, rules, and examples from the module manifest.
- Add assertions to the existing source integration suite and installed-package verifier. Exercise search and generic GUI lifecycle with disposable project configuration that contains an unrelated pinned link.
- When a module declares `files`, constrain its GUI assets to those paths and filter incomplete display metadata. Keep fallback discovery for older manifests without an explicit inventory and preserve the conventional README entry for older inventories.
- Keep the Go CI/CD reference intact. Jenkins-specific lifecycle, security, plugin, shared-library, SCM, artifact, and testing practices belong in the new module.
- Use only current official Jenkins documentation links reviewed on 2026-12-24. Static examples use placeholders and do not contact a controller or external provider.

Alternatives considered: a Jenkins-specific GUI branch would duplicate manifest discovery; mapping `.groovy` files would select Jenkins rules for unrelated Groovy work; adding Jenkins details to Go CI rules would make language-neutral Pipeline guidance depend on a Go module. These alternatives are rejected because the existing manifest-driven flow can serve the independent module directly.

## Risks / Trade-offs

- [Jenkins documentation and supported lines change] → Record the review date, avoid fixed support promises, and require consumer-specific checks.
- [Pipeline steps vary with installed plugins] → Label optional integrations and keep examples explicit about prerequisites.
- [A Jenkins keyword overlaps with broader CI searches] → Use Jenkins-specific tags and test exact, case, punctuation, and short-term behavior against neighboring modules.
- [Generated catalog or coordination changes may include concurrent edits] → Regenerate only the documented catalog, inspect every diff, and use native Beads and Augx coordination commands.

## Migration Plan

No consumer migration is required. Consumers can link `coding-standards/jenkins` directly. Rollback consists of removing the module and its catalog, test, package assertion, specification, and coordination entries in a follow-up change; no persisted consumer configuration is changed by this repository update.
