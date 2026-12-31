# Proposal

## Why

Teams need a practical way to turn goals, user tasks, content, and constraints into a reviewable information structure before substantial screen design begins. A reusable workflow can make evidence, assumptions, decisions, and validation limits explicit without pretending to perform research or approve a product structure.

## What Changes

- Add a static, project-agnostic workflow module for framing information architecture work, inventorying content, modeling concepts and labels, proposing and comparing structures, planning pre-UI validation, and preparing handoff and maintenance artifacts.
- Include focused rules, a reusable worksheet, and a clearly synthetic example that records a proposed structure and validation plan without inventing participant findings.
- Declare the module files and readable guidance through the existing manifest contract and rely on current CLI and GUI discovery, search, details, static browsing, linking, and unlinking.
- Add focused source integration tests and installed-package verification, and update maintained module catalogs while preserving existing work.
- Keep the separate authoring prompt outside the module and unchanged. Add no module-specific GUI code, research service, product UI, provider integration, or dependency.

## Capabilities

### New Capabilities

- `workflows/information-architecture`: Static guidance for producing and evaluating an evidence-aware information structure and preparing it for design, development, and maintenance.

### Modified Capabilities

None. The existing terminal manager already provides generic manifest-based discovery, search, static browsing, and reversible module lifecycle behavior.

## Impact

The change adds files under `augment-extensions/workflows/information-architecture/`, a focused CLI integration test, installed-package verifier coverage, maintained catalog entries, line-ending configuration for a stable canonical count, and coordination and OpenSpec records. It does not change CLI production behavior or consuming products. Local teams retain authority over user research, product policy, terminology, approval, and usability claims.
