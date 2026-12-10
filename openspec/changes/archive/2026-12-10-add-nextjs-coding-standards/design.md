# Design

## Context

Manifest discovery already feeds `augx search`, `show`, `validate`, and the terminal GUI. The manager's source and installed-package tests explicitly list requested coding-standard modules. The automatic-context capability already evaluates linked metadata and specific source suffixes; generic JavaScript and TypeScript suffixes do not identify Next.js. The project-agnostic validator accepts a maintained set of exact official documentation hosts.

## Goals / Non-Goals

**Goals:**

- Add one canonical, static module whose content is directly browseable through existing CLI and GUI asset paths.
- Keep router, runtime, framework, and toolchain compatibility decisions with the consuming project.
- Make explicit module inventories, catalogs, source validation, context behavior, and installed package evidence agree.

**Non-Goals:**

- Add Next.js-specific runtime dependencies, a demo application, a GUI menu, or a source-extension registry.
- Execute examples in the Augx GUI or require consumers to migrate routers or upgrade frameworks.
- Change shared automatic-context selection code unless a focused test proves a current behavior gap.

## Decisions

1. **Use the canonical ID `coding-standards/nextjs`.** Give it a framework-specific manifest name and narrowly scoped Next.js tags. Exact canonical IDs resolve as IDs; aliases come from manifest metadata. Avoid broad `react`, `typescript`, and `next` tags that could create unrelated search matches.
2. **Cover both routers and mark version-sensitive APIs.** At the 2026-12-10 documentation check, the official support policy lists Next.js 16.x as Active LTS and 15.x as Maintenance LTS through 2027-01-31. Use official Next.js and React references for server/client boundaries, route conventions, cache models, server actions, and supported-version changes. Examples use small App Router patterns that avoid version-sensitive request APIs; Pages Router guidance remains conditional and no migration is prescribed.
3. **Keep source selection explicit.** Add Next.js to explicit prompt relevance coverage only. Do not map `.js`, `.jsx`, `.ts`, or `.tsx` to Next.js. Test a named Next.js prompt and generic suffix prompts while preserving React and TypeScript selections.
4. **Trust only exact documentation hosts.** Add `nextjs.org` and `react.dev` to the project-agnostic validator's official host set. Add regression coverage for unrecognized hosts and lookalike subdomains; do not use suffix matching that accepts attacker-controlled hosts.
5. **Reuse module and package flows.** Keep rule files directly under `rules/` and examples within the GUI asset depth. Declare every regular file in both inventories and verify the recursive self-inclusive count with the built module-system helper. Extend the focused source test and `verify:gui-package` consumer flow rather than adding another registry.
6. **Keep examples static and isolated.** Use dependency-free route, server page, client interaction, and loading/error snippets. Validate TypeScript/JSX syntax with the repository's installed parser when available, but report that separately from a Next.js build or runtime.

## Risks / Trade-offs

- **Official APIs and support policy change over time.** Record exact official source URLs and the check date, state important version boundaries in rules, and recheck the docs when updating the module.
- **Static syntax checks can be mistaken for framework validation.** Label them as parser checks and report Next.js compilation/runtime as not verified without a configured consumer project.
- **The recursive count includes its own declaration.** Use module-scoped LF and rerun the count after the final manifest, metadata, README, and inventory edits.

## Migration Plan

No consumer migration is required. Consumers can link the new module when it suits their project and apply only guidance supported by their current configuration.
