# Design

## Module boundary

The canonical module is `workflows/design-debt`. It provides written guidance only. The consuming project remains authoritative for product goals, design sources, implementation conventions, privacy rules, ownership, severity terms, approval routes, and required verification.

Design debt is a mismatch between an observed product experience and an applicable, current expectation that creates a supported user, accessibility, functional, maintenance, or delivery cost. A difference alone is not debt. The module must distinguish harmful drift from intentional variation, approved exceptions, platform constraints, experiments, and product evolution.

The guidance will not prescribe a universal numeric score, tool, metric, organization chart, audit coverage claim, or remediation. It will instruct agents to inspect local sources, record unknown information as unknown, and seek an owner decision only when authority is needed to proceed safely.

## Content structure

- `README.md` introduces the static workflow and routes five common entry points to the rule index.
- `rules/00-index.md` orders the lifecycle and describes boundaries and stop conditions.
- Rules `01` through `06` cover scope and discovery, evidence records, assessment, decisions, remediation, and verification and prevention.
- `examples/design-debt-record-template.md` provides reusable fields with explicit unknown placeholders.
- Synthetic examples show an evidence-backed mismatch and an intentional, locally accepted variation. They make no claims about a real product, user research, analytics, or stakeholder approval.
- `module.json` declares the complete file inventory and the safe static assets the GUI may browse.

All local links must resolve within the module. The recursive character count includes the manifest and README and must match after content is final. Module files use LF endings for stable counts.

## Integration

The current scanner discovers `module.json` files recursively. The GUI filters valid workflow manifests, uses their declared browseable assets, searches generic metadata, and delegates link and unlink operations to existing project-scoped code. Tests will prove those behaviors for the exact canonical ID. A source test and the installed-package verifier will cover manifest and inventory integrity, CLI display and search, GUI browse and link/unlink, and preservation of unrelated linked-module configuration.

The package already includes `augment-extensions/`; no packaging exception is needed. The curated catalog and generated catalog will include the module, with counts recalculated from the repository's current discoveries.

## Privacy and evidence

Records should reference evidence locations and summarize observations without copying personal, customer, confidential, or secret data. Screenshots and logs require the consuming project's access and redaction rules. Examples use invented labels and paths and are explicitly not product evidence.
