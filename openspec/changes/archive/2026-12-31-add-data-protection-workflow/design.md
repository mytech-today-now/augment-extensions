# Design: Data Protection Lifecycle Workflow

## Context

The current module manager discovers valid manifests and derives canonical IDs from category and path. The generic GUI uses declared `guiAssets`, displays their contents as text, and uses existing link and unlink operations. No GUI source change is planned unless focused tests expose a concrete contract gap.

## Content design

The lifecycle is organized around ownership and classification, purpose and data-flow minimization, control selection and exceptions, evidence-based verification, and suspected-leak coordination. Rules assign decisions to consuming-organization authorities, treat missing policy or evidence as an explicit gap, and avoid universal labels, controls, deadlines, or retention durations.

The examples are static and fabricated. The worksheet warns users to follow local records and handling rules. The end-to-end scenario shows a locally approved fictional label, synthetic access and logging checks, an unverified backup deletion question, and a later suspected analytics leak. It does not assert that any real production control exists or works.

## Module boundaries

`coding-standards/data-protection` remains the implementation-level source for code handling practices. `domain-rules/data-protection` covers broader privacy engineering and governance. `workflows/incident-response` supplies the general incident lifecycle. This module coordinates a data-specific review and handoff, without replacing those scopes or requiring their installation.

## Manifest and discovery

The folder path is the canonical ID `workflows/data-protection`. The manifest name is `data-protection-workflow`. Its `files` inventory lists every module file, while `guiAssets` lists only static Markdown intended for browsing. Package inclusion follows the existing module tree and installed-package discovery.

## Verification

Focused Jest coverage checks canonical identity, metadata, complete inventories, links, character count, validation, search, CLI display, safe asset resolution, static GUI browsing, cancellation, and link/unlink preservation. The installed-package verifier checks the packaged canonical ID, metadata, inventory, assets, CLI commands, and generic GUI browse and link behavior from its disposable consumer.

## Sources

No external technical or legal claims are needed for this workflow. Decisions that require organization policy, current provider evidence, or legal interpretation remain with the consuming organization and its designated authorities.
