# Design

## Context

See proposal.md for the motivation and spec delta for the accessibility-design capability. The current module system discovers manifests recursively. Workflow manifests can separate shipped `files` from browsable `guiAssets`, and the generic GUI path already supports search, details, static browsing, linking, and unlinking. The npm package includes the module tree, while `scripts/verify-gui-package.cjs` maintains an explicit installed-module inventory and tests installed GUI flows.

## Goals / Non-Goals

**Goals:** Provide a readable sequence for early accessibility decisions, preserve those decisions through handoff, and make the module discoverable and usable through existing CLI, GUI, catalog, and package workflows.

**Non-Goals:** Change GUI production behavior, choose a project policy or conformance target, implement or evaluate a product, prescribe a platform, or treat a checklist as certification.

## Decisions

- Use `workflows/accessibility-design` with an index and focused rules for project scope and people, requirements and acceptance, design decisions, handoff, and evidence. This keeps the lifecycle navigable without reproducing the full content of responsive-design, interaction-design, design-system, UI review, or coding-standard modules.
- Include a reusable blank design record and a fictional worked example. Label assumptions and open owner decisions, and make clear that the example reports no real research or evaluation.
- Identify WCAG 2.2 as a versioned W3C Recommendation for web content, link its published source and relevant criterion references, and direct readers to verify criterion wording, level, scope, and exceptions. Avoid making it the default for other platforms or overriding an adopting project's policy.
- Declare every module file in `files` and each readable Markdown document in `guiAssets`. Rely on generic discovery and GUI code unless focused tests show a gap.
- Extend the existing source integration test and installed-package verifier to cover metadata, inventory, search, browsing, linking, unlinking, and preservation of consumer configuration. Keep simulated prompt flows distinct from manual TTY evidence.
- Update maintained catalogs and regenerate the CLI catalog with the repository command. Maintain coordination metadata additively so the existing worktree changes in those files remain intact.

## Risks / Trade-offs

- Accessibility sources and project obligations can change. Link to W3C source material, name versions, and require adopting projects to check current applicable policy before use.
- Static instructions cannot establish how a consuming product works. Require evidence from the actual design and implementation and leave unsupported states marked unverified.
- The pre-existing checkout contains unrelated edits and untracked modules. Limit source changes to this capability and preserve all other files and content.
- Beads CLI commands returned correctly when run in an interactive terminal. The task was created and tracked through the native CLI; generated issue exports remain CLI-managed.
