# Design

## Context

The CLI discovers module manifests under `augment-extensions/` and reads each manifest's contained file and GUI asset inventories. Existing workflow modules use static Markdown, while the terminal manager and package verifier already provide manifest-driven browsing and linking. See [proposal.md](proposal.md) and [the release-notes capability delta](specs/workflows/release-notes/spec.md) for scope and requirements.

## Goals / Non-Goals

**Goals:** Keep release-note drafting complementary to `workflows/release-pipeline`, point to `workflows/cross-platform` for export mechanics, and verify the canonical module through existing source and packaged paths.

**Non-Goals:** Add a generator, publisher, release automation, version-bumping logic, CI step, module-specific GUI behavior, or provider integration.

## Decisions

- Use a Markdown-only module with one README, a rule index, four focused rules, an examples index, and two fictional examples. This is sufficient to cover evidence, version policy, drafting and review, artifact consistency, and blocked outcomes without duplicating release-readiness procedures.
- Declare every module file in `files` and only readable documentation in `guiAssets`. Use the existing `workflows` metadata shape, calculate the recursive character count with Augx, and add a module-scoped LF rule because the checkout uses `core.autocrlf=true` and neighboring counted modules pin line endings.
- Reuse the generic CLI and GUI path. Add source-level assertions and a packaged-consumer check for canonical discovery, search, show, safe browsing, and reversible linking. Do not edit production GUI code unless those checks reveal a real gap.
- Regenerate `cli/MODULES.md` with `augx catalog --output cli/MODULES.md`; update the maintained root `README.md` and `modules.md` inventories using their existing entry formats.

## Risks / Trade-offs

- [Risk] Release-pipeline guidance could be duplicated or contradicted. Mitigation: keep this module focused on evidence and note review, and link to the release-pipeline and cross-platform workflows for their existing decisions and mechanics.
- [Risk] Fictional version or check outcomes could be copied as facts. Mitigation: label all example data and decisions illustrative and state that no real action occurred.
- [Risk] A valid source test alone could miss package omissions. Mitigation: extend the installed-package verifier and report source and packaged results separately.

## Migration Plan

No migration is required. The new module is opt-in through `augx link workflows/release-notes` and can be removed through the existing unlink command.
