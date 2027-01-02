# Design

## Context

See `proposal.md` for motivation and `specs/workflows/security-awareness/spec.md` for the behavior contract. Module manifests are discovered from `augment-extensions/`; `files` and contained `guiAssets` drive generic CLI and GUI discovery. `guiAssets` must be a subset of `files`. Module documentation and declared character count are checked by the existing validators. The current worktree contains staged and unstaged changes for other modules and generated catalogs, so edits to shared files must preserve those changes.

## Goals / Non-Goals

**Goals:**

- Add the static awareness module under its canonical workflow path.
- Make the README, rules, and synthetic examples available through existing Augx browsing.
- Verify metadata, inventory, content boundaries, failure handling, GUI behavior, and packaged delivery.

**Non-Goals:**

- Add GUI-specific discovery, campaign sending, recipient tracking, training software, monitoring, or provider integrations.
- Choose organizational policy, training cadence, legal requirements, retention, or employment consequences.

## Decisions

### Use manifest-driven discovery

The manifest will declare the exact module identity, all files, and Markdown GUI assets. Existing `discoverModules`, CLI list/search/show/validate, and GUI asset resolution remain the execution path. A new GUI branch or registry would duplicate behavior and is not needed for this module.

### Keep guidance in a small, navigable lifecycle

Use an index plus separate rules for ownership and objectives, audience and learning design, simulation planning, safe operation, privacy and fairness, reporting and reinforcement, and measurement and revision. Keep deeper implementation, incident response, and data protection in linked neighboring modules.

### Use synthetic, no-send examples

Provide an adaptable planning template and a fictional scenario card with no working link, credential prompt, external recipient, or service dependency. Examples will state that they are not authorization, policy, or evidence of a real exercise.

### Extend existing verification rather than runtime behavior

Add a focused CLI integration test that checks canonical discovery, search and show behavior, asset containment, GUI browsing, and malformed or missing content behavior. Update the package verifier's expected module inventory and packaged browse coverage. Update maintained listings directly and regenerate `cli/MODULES.md` with the canonical catalog command.

## Risks / Trade-offs

- **Generic advice may be mistaken for local policy** → State throughout the module that owners must use local approval, privacy, employment, accessibility, records, and legal processes.
- **A synthetic scenario may resemble a real lure when copied** → Keep it visibly fictional, omit links and collection mechanics, and frame it as a discussion card rather than a message to send.
- **Shared catalogs contain other in-progress work** → Make targeted edits against the current worktree, inspect staged and unstaged diffs, and do not stage or commit unrelated changes.
- **Package verification may be lengthy** → Run the focused integration test first, then the installed package verifier once and wait for its result.

## Migration Plan

No runtime or data migration is needed. The package gains a new static module, OpenSpec capability, catalog entry, and tests. Rollback before archive removes those additions. Any later removal of the canonical module requires a separate decision about linked consumers and the archived capability spec.
