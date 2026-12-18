# Design

## Context

See [proposal.md](proposal.md) for motivation and [specs](specs/) for the behavior contract. The CLI discovers modules from valid manifests and the generic GUI exposes README, rule, and example assets. The terminal-manager coding-standards inventory and package verifier also contain explicit module lists. The current checkout has unrelated PostgreSQL edits in shared catalogs and the verifier; NestJS additions must be additive.

## Goals / Non-Goals

**Goals:**

- Follow the manifest and metadata contract used by current framework modules.
- Keep framework and adapter behavior conditional on the consuming project's supported versions.
- Prove exact file inventory, discovery, search, static browsing, and reversible GUI linking in source and packaged consumers.

**Non-Goals:**

- Add NestJS-specific CLI or GUI code, automatic context mappings, runtime dependencies, or a workspace version change.
- Prescribe a database, ORM, adapter, authentication package, test runner, or deployment platform.
- Complete or revise the separate PostgreSQL work already present in the checkout.

## Decisions

1. **Use manifest-driven discovery.** Set the canonical path and ID to `coding-standards/nestjs`, expose bounded aliases through manifest tags, and leave production GUI code unchanged. A special case would duplicate the existing discovery contract.
2. **Declare the full module file inventory.** Keep `module.json`, `metadata.json`, `VERSION`, README, rules, examples, and source references synchronized. Calculate the recursive count with the repository utility after the final edits.
3. **Use one static feature example.** Demonstrate a module, controller, service, DTO, repository token, in-memory example adapter, bootstrap validation, and an optional Vitest/Supertest end-to-end test. Label the in-memory adapter as illustrative and the test packages as optional; do not imply production persistence or add root dependencies.
4. **Update explicit inventories and test generic behavior.** Add the canonical ID to current maintained catalogs and the terminal-manager requirement. Extend the installed GUI verifier and focused Jest coverage for supported aliases, static assets, cancellation, repeated link actions, and sibling configuration preservation.
5. **Reference existing standards at their boundaries.** Link broad TypeScript, Node.js, API design, and security topics to their existing modules. Keep this module focused on Nest-specific composition and runtime behavior.

## Risks / Trade-offs

- **NestJS docs and APIs evolve.** Record official documentation links and the date checked, avoid fixed framework support claims, and mark optional or version-specific APIs.
- **Examples reference packages that are not repository dependencies.** List the prerequisites and treat examples as static guidance. The module and CLI must remain usable without installing NestJS packages.
- **Shared files already contain PostgreSQL edits.** Make only NestJS additions and inspect the full diff before staging or committing.

## Migration Plan

No runtime migration is required. Adding the manifest makes the module available to source checkouts and packages that include the existing module tree. A consumer opts in by linking `coding-standards/nestjs`; removing that link uses the existing generic unlink flow.

## Open Questions

None. The repository patterns and official NestJS documentation resolve the integration and content boundaries.
