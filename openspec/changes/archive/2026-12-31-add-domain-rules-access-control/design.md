# Design

## Context

See [proposal.md](proposal.md) for motivation and [the capability deltas](specs) for required behavior. The repository discovers modules from manifests, validates explicit file inventories and metadata, searches canonical IDs and tags, and enumerates contained README, rules, examples, and declared GUI assets as static text. Existing generic browsing and link management already serve domain-rules modules. The package includes `augment-extensions/`, while the installed-consumer verifier exercises those generic flows.

The separate `coding-standards/access-control` scope is implementation-focused. This module provides authorization architecture, threat analysis, zero-trust patterns, and session and token security guidance while keeping code-level patterns outside the domain rules.

## Goals / Non-Goals

**Goals:**

- Provide actionable guidance across policy design, abuse analysis, identity and workload boundaries, sessions, tokens, enforcement, and operations.
- Keep evidence, examples, metadata, catalogs, OpenSpec records, Beads tracking, and package checks aligned.
- Prove source and installed-consumer behavior through existing CLI and GUI mechanisms.
- Preserve the existing linked-module configuration when Windows briefly denies an atomic rename during package lifecycle checks.

**Non-Goals:**

- Implement authorization enforcement, a policy engine, identity provider, application adapter, or protocol client in Augx.
- Choose a policy language, vendor, deployment architecture, or authorization model for consuming projects.
- Add a special GUI path, new dependency, or live-service example.

## Decisions

1. **Use six numbered rules organized around the requested decisions.** The files cover policy foundations, threat modeling, zero-trust access, sessions, tokens, and enforcement and operations. This keeps the module navigable and avoids copying broad security, API, database, PostgreSQL, or Supabase guidance.
2. **Make policy inputs and missing-data behavior explicit.** Decisions use trusted subject, action, resource, tenant, and context. RBAC, ABAC, and ReBAC are presented as tradeoffs. Missing, conflicting, stale, or untrusted inputs cannot expand access.
3. **Describe protocol protections conditionally.** Sources are primary standards and guidance checked on 2026-12-31. DPoP and certificate-bound access tokens are presented only when both sides support the mechanism, with prerequisites and compromise limits. Version-sensitive adoption requires a fresh check against current support.
4. **Use generic `guiAssets` and explicit inventories.** The manifest and metadata declare all files and browsable assets. No code branch is needed. The focused test covers source discovery, search, validation, static browsing, and consumer-state preservation; the installed-package verifier repeats the behavior from a disposable package consumer.
5. **Generate the CLI catalog through Augx.** Keep the curated root index maintained according to its existing conventions, use the built CLI catalog command for `cli/MODULES.md`, and rely on the existing npm package inventory for module files.
6. **Keep the module optional and dependency-free.** Linking supplies static guidance only. It does not configure a provider, execute examples, or change a consuming identity system.
7. **Retry only transient Windows config replacement failures.** A package consumer reproduced `EPERM` from `rename` under repeated link and unlink operations. Retry `EACCES`, `EBUSY`, and `EPERM` up to five times with a bounded increasing delay, then surface persistent failures with the original configuration intact.

## Risks / Trade-offs

- **Protocol and platform support changes.** Conditional wording and direct dated sources reduce the chance that an old practice is presented as current; consuming teams still verify their actual versions and capabilities.
- **Policy examples can be mistaken for complete security.** Synthetic examples show assumptions and expected results, while the README and rules state that only consuming-system enforcement and tests establish runtime behavior.
- **Search terms can blur neighboring modules.** Tags stay specific to authorization, policy models, zero trust, sessions, and token binding; tests assert focused neighboring-module results.
- **Recursive character counts are sensitive to final metadata and line endings.** Recalculate only after all files and inventories are settled, then verify the count with the repository helper and package verifier.
- **Windows file locks can persist.** The retry is bounded and only covers rename contention codes on Windows; persistent failures still preserve prior bytes and report failure.

## Migration Plan

The module is optional and requires no consumer migration. Consumers can search, inspect, and link `domain-rules/access-control` through current Augx commands. Unlinking uses the ordinary reversible module lifecycle. A rollback removes only this module and its catalog, specification, test, and coordination records in a reviewed change.
