# Design

## Context

The CLI discovers modules from manifests. `guiAssets` controls the static files shown by the generic GUI, and the existing terminal-manager contract already covers search, browsing, linking, unlinking, and installed-package behavior. Neighboring workflow modules provide the content and test conventions. See `proposal.md` for motivation and the spec delta for required behavior.

## Goals / Non-Goals

**Goals:**

- Give each lifecycle stage a focused rule file and a clear entry point.
- Keep examples and templates safe to copy by using fictional placeholders and authorized evidence references.
- Validate module discovery, metadata, inventories, links, counts, and GUI behavior through existing generic commands.

**Non-Goals:**

- Change the CLI or GUI implementation, add a second registry, or connect to evidence systems or providers.
- Select a control framework, decide applicability, certify compliance, or define organization-wide handling rules.

## Decisions

- Organize the module as `README.md`, `rules/00-index.md` through focused lifecycle rules, `examples/README.md`, a planning template, and one synthetic review scenario. This follows the nearby workflow modules while keeping scope, planning, collection, review, handling, gaps, and reporting distinct.
- Use a manifest `files` inventory for all module content and a `guiAssets` inventory for the readable Markdown only. Exclude `module.json` from GUI assets.
- Use local policy references and role names as inputs. Do not add version-specific external standards or publisher claims, which could be mistaken for universal legal advice.
- Keep the GUI generic. Source integration tests exercise CLI commands and disposable GUI flows. The packaged verifier checks the same module through installed discovery, filtering, browsing, and reversible linking.
- Generate `modules.md` and `cli/MODULES.md` with the existing catalog command. Update the README's maintained module inventory using its current format.

## Risks / Trade-offs

- **Catalog counts can drift while other modules are being added:** recalculate from current manifests and run the canonical generator after module files are complete.
- **A template can be mistaken for a real record:** label every example as synthetic, use no real operational values, and state that it establishes no approval or control result.
- **Static guidance can be mistaken for an assessment:** state its limits in the README and rules, and require reports to describe scope, uncertainty, and evidence limitations.

## Migration Plan

No migration is required. Consumers opt in by linking the static workflow module. They can unlink it with the existing Augx command.
