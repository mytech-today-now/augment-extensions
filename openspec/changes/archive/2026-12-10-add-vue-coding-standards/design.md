# Design

## Context

The existing CLI discovers module manifests from `augment-extensions/`; the GUI searches their metadata and browses contained README, rules, and examples. The context refresh derives prompt terms from module metadata and file suffixes. Its current `.vue` mapping contributes `javascript`, while `.js` and `.ts` have separate mappings. The repository has no local Vue runtime or SFC compiler, so module examples must remain optional static assets and validation must report compiler availability separately.

## Goals / Non-Goals

**Goals:**

- Follow current flat coding-standard module conventions with complete inventories and synchronized metadata.
- Add a narrowly scoped Vue term to `.vue` context matching while retaining JavaScript relevance for Vue SFCs.
- Prove search separation, static GUI browsing, cancellation, repeated link operations, preservation of pinned and unrelated records, and packaged asset parity.
- Keep official source references dated and make optional tools and version-specific APIs conditional.

**Non-Goals:**

- Add a Vue application, project configuration, compiler, runtime dependency, or package manager change.
- Add a second module registry, Vue-specific GUI flow, or general Vue extension mappings for `.js` or `.ts`.
- Run example code in the GUI, call live services, publish a package, or change the workspace version.

## Decisions

- Use canonical path `coding-standards/vue`, manifest name `vue-standards`, display name `Vue Coding Standards`, and module version `1.0.0`, following framework module conventions.
- Store `framework: "vue"` and Vue-specific tags in both synchronized metadata files. Keep Vue out of general language tags so `.ts` context matching remains unchanged. Do not add generic tags such as `components`, `typescript`, or `javascript` that would broaden unrelated searches.
- Keep a project-agnostic framework module with numbered rules and complete static SFC and TypeScript examples. Examples state their Vue and toolchain assumptions; the module itself imposes no consumer version or ecosystem dependency.
- Add `vue` alongside the existing `javascript` term only to the `.vue` suffix in `EXTENSION_TERMS`. Test `.vue`, `.js`, and `.ts` selections with a consumer that links Vue, JavaScript, and TypeScript to detect both intended selection and regressions.
- Extend the existing module integration test and installed GUI package verifier. Use isolated consumer manifests for mutation tests and assert existing pins, sibling links, settings, and unrelated files are preserved.
- Update the generated CLI catalog through its existing command, the curated module catalog, coding-standards index, terminal-manager inventory, and coordination records. Keep source and packaged module discovery tied to manifests.

## Risks / Trade-offs

- [The repository does not install Vue or an SFC compiler] -> Avoid adding a dependency. Run syntax or behavior verification only with already available tools and report example compilation as not run if no compatible compiler is present.
- [Vue references change over time] -> Record official Vue documentation checked on 2026-12-10, avoid unverified release or support claims, and mark version-gated APIs explicitly.
- [A shared suffix mapping could select extra context] -> Add only the `vue` term to `.vue`, preserve its current `javascript` term, and prove `.js` and `.ts` selections remain unchanged.
- [Search aliases can overlap other framework modules] -> Use Vue-specific names and tags, then assert queries return one canonical Vue result and exclude React, Angular, and TypeScript.

## Migration Plan

No consumer migration is needed. The manifest becomes discoverable from the existing module tree. After implementation and verification, merge the delta specifications into their canonical specs, archive the completed OpenSpec change, and close the Beads task after repository delivery.
