# Design

## Context

See [proposal.md](proposal.md) and the [flaky-test capability delta](specs/workflows/flaky-test/spec.md). The existing workflow modules use `module.json` file and GUI asset inventories. The CLI discovers modules from manifests and applies the same search, details, static browsing, and link lifecycle to each workflow. The installed-package verifier maintains an explicit expected module inventory.

## Goals and non-goals

**Goals:**

- Provide a practical triage path that keeps uncertainty and competing explanations visible.
- Cover safe, reproducible evidence and evidence-backed investigation leads.
- Treat quarantine as a narrow, visible, owned exception with a review or expiry point and removal criteria.
- Guide permanent remediation and project-selected verification without universal thresholds.
- Verify source and installed consumer behavior while preserving unrelated checkout changes.

**Non-goals:**

- Build a runtime flake detector, CI service, retry system, quarantine mechanism, or policy enforcer.
- Set a universal attempt count, confidence threshold, retry count, quarantine duration, or pass threshold.
- Replace the consuming project's test strategy, quality gates, release policy, or approval process.
- Add a module-specific GUI path or change CLI behavior.

## Decisions

### Keep investigation focused and uncertainty explicit

Organize guidance around classification, evidence, diagnostic hypotheses, quarantine, remediation, and closure. Intermittency is a trigger to investigate, not evidence that the failure is harmless. Compare controlled conditions and report incomplete or substituted evidence honestly.

### Treat quarantine as temporary and visible

Require a narrow test scope, reason, owner, tracking item, review or expiry point, removal criteria, and preserved failure visibility when local policy permits quarantine. A quarantine is not a fix or a pass. The example labels every identity, environment, outcome, count, and date as synthetic.

### Reuse generic manifest and GUI behavior

Declare the complete module file inventory and readable static assets in the manifest. Exercise source discovery, search, details, validation, GUI browsing, and link and unlink preservation. Extend the installed-package verifier for the module and its declared assets. Add no special GUI branch because existing workflow discovery is manifest-driven.

## Risks and mitigations

- **A later pass could be misread as proof of product safety.** Preserve the initial failure, compare conditions, and retain product-defect and infrastructure hypotheses until evidence addresses them.
- **Example values could be mistaken for policy.** Label the record fictional and state that counts, dates, and criteria are project-selected.
- **Quarantine could hide risk.** Require visibility, ownership, tracking, a review or expiry point, and removal criteria; keep release decisions with the consuming project.
- **Artifacts could expose sensitive information.** Require review and sanitization, restricted access, and local retention controls.
- **Content or package inventories could drift.** Verify manifest parity, character count, internal links, source behavior, and installed assets.

## Migration and rollback

No consuming-project migration is required. Rollback removes only this module, its focused verifier and source-test additions, its catalog entries, the capability, and its task coordination records. Preserve all unrelated work in shared files.
