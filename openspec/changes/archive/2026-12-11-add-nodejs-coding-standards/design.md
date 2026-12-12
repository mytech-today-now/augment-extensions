# Design

## Context

The repository discovers coding standards through module manifests and reuses that inventory in the CLI, package, and GUI. The Node.js module can therefore integrate as content without adding a separate runtime registry or GUI implementation. See `proposal.md` for motivation and `specs/` for behavioral requirements.

The root package's Node.js engine range describes the Augx CLI. It is not an authoritative compatibility baseline for consuming projects. The module must keep those two concerns distinct.

## Goals / Non-Goals

**Goals:**

- Add an independently discoverable Node.js module that follows the repository's existing module layout and metadata contracts.
- Exercise discovery and user-facing management through the existing CLI and packaged GUI flow.
- Keep package compatibility claims tied to the consuming project's declared baseline and dated official sources.

**Non-Goals:**

- Change the global module schema, CLI runtime support, dependency graph, or GUI architecture.
- Merge Node.js runtime guidance into browser JavaScript, TypeScript, Jest, or framework-specific modules.
- Execute examples, install packages, contact external providers, or change a consuming project's files during discovery checks.

## Decisions

### Use the existing module contract

Add `coding-standards/nodejs` with synchronized `module.json` and `metadata.json`, a pinned module version, an explicit shipped-file inventory, and a recursive character count. The existing manifest-driven discovery and GUI paths remain the integration surface.

Alternative considered: add a Node.js-specific GUI category or dispatch path. This duplicates existing module-manager behavior and would require ongoing registry synchronization, so it is not used.

### Keep Node runtime policy separate from the CLI engine

State that consumer projects own their Node.js baseline. Document a dated Node release snapshot and use official Node.js documentation for runtime behavior. Do not infer a baseline from the Augx package engine field.

Alternative considered: prescribe the root package's minimum version or one fixed Node release to all consumers. That would conflate the CLI's support contract with downstream applications and become stale across projects.

### Separate overlapping standards by runtime scope

Cover server and runtime concerns in focused rules, while linking to the JavaScript, TypeScript, Jest, and Next.js modules for their own scopes. Keep the alias set specific enough that searches for `nodejs` and `node.js` resolve without broad JavaScript matches.

Alternative considered: duplicate browser JavaScript and test-runner guidance for completeness. Duplicated rules would drift and blur module ownership.

### Use inert examples and disposable package fixtures

Examples demonstrate CommonJS, ECMAScript modules, configuration validation, and argument-array child-process invocation without executing commands during inspection. Integration tests and the package verifier use isolated temporary consumer directories and synthetic GUI input to cover browse, preview, link, unlink, cancellation, idempotency, and preservation behavior.

Alternative considered: rely only on source-level manifest checks. That would not show that the installed package exposes the module through the actual consumer CLI and GUI management path.

## Risks / Trade-offs

- **Official runtime guidance changes over time** -> date the release snapshot and retain direct official source links for refresh.
- **Generic GUI coverage is automated rather than a manual interactive session** -> test the package's GUI state transitions and report that boundary explicitly.
- **The repository's project-agnostic URL validator may flag official Node.js links** -> preserve authoritative source URLs and record those specific false-positive warnings in verification output.

## Migration Plan

No consumer migration is required. Package and catalog consumers discover the module from its manifest. Existing links and configuration formats remain unchanged. Rollback removes the module files and its catalog/test entries without data migration.
