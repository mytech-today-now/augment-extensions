# Proposal

## Why

Teams need accessibility decisions while product goals, requirements, content, and interface patterns are still being shaped. A reusable workflow can make those decisions reviewable and carry them into implementation without selecting a conformance target or claiming results for an adopting project.

## What Changes

- Add a project-agnostic `workflows/accessibility-design` module with focused rules, a reusable design record, and a fictional worked example.
- Guide teams through project requirements, people and contexts, discovery, acceptance criteria, design decisions, handoff, review evidence, and unresolved issues.
- Cite current W3C WCAG and WAI sources accurately while leaving the adopting project's standard, conformance target, platforms, policy, and review process authoritative.
- Use the existing manifest-driven GUI discovery, search, asset browsing, link, and unlink flow.
- Update module inventories, coordination records, and installed-package verification using established repository tools.

## Capabilities

### New Capabilities

- `workflows/accessibility-design`: Static guidance for making accessibility and inclusion part of product discovery, requirements, interface design, handoff, and evidence-based review.

### Modified Capabilities

None. Existing terminal-manager requirements already cover generic manifest discovery, browsing, search, linking, unlinking, and installed-package verification.

## Impact

The change adds Markdown guidance and examples under `augment-extensions/workflows/accessibility-design/`, focused source integration coverage, installed-package assertions, maintained catalog entries, an OpenSpec capability, and coordination metadata. It does not change production GUI behavior, select a project's accessibility policy, add dependencies, or claim product conformance.
