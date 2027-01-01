# Design

## Context

The existing module system discovers `module.json` files, exposes declared `guiAssets`, and provides generic workflow filtering and link management. Existing modules separately cover design-system governance, visual principles, accessibility, responsive behavior, UI review, information architecture, interaction design, and AI content processing. The marketing domain also contains brand-consistency guidance focused on marketing channels. See proposal.md for the motivation and the capability spec for the guidance contract.

## Goals / Non-Goals

**Goals:** Add a self-contained static workflow that coordinates project-specific brand decisions across interfaces and content, works for human and AI-assisted artifacts, and integrates through existing module metadata and package checks.

**Non-Goals:** Set a brand identity, replace marketing or design guidance, change generic CLI behavior, inspect an adopting project, enforce policy, or approve and publish work.

## Decisions

- Keep `workflows/brand-consistency` focused on finding authority, applying documented voice and visual identity, reviewing artifacts, recording decisions, and maintaining references. Leave detailed marketing channel practices with the marketing module and implementation-specific visual, accessibility, responsive, interaction, information architecture, design-system, and content pipeline practices with their respective modules.
- Use a numbered rule index and short lifecycle rules. Provide a template, a review record, and an AI brief and review checklist with fictional data or explicit placeholders. Examples will be labeled illustrative and will not establish approved policy.
- Declare every module file in `files`; declare readable Markdown files in `guiAssets` and exclude `module.json`. Apply a module-scoped LF rule, calculate the self-inclusive character count with the repository helper, and keep the README and manifest synchronized.
- Rely on generic CLI discovery, search, details, GUI workflow filtering, browsing, linking, and unlinking. Add no special menu entry or production code unless a focused test proves a generic gap.
- Extend the source integration test and installed-package verifier for the canonical ID, metadata, searchable terms, static assets, and state-preserving link lifecycle. Update the curated catalog, generated CLI catalog, root README inventory, and alphabetized name list using their existing ownership conventions.

## Risks / Trade-offs

- Static guidance cannot confirm that a consuming project's source is current or that an artifact follows it. The rules require source references, clear unknowns, and project-owner review.
- Existing neighboring modules overlap with parts of this workflow. The index will identify their optional roles and keep this module focused on brand-specific authority and review decisions.
- A packaged consumer check does not establish a manually operated TTY session or published npm behavior. Report those boundaries separately from automated local coverage.
