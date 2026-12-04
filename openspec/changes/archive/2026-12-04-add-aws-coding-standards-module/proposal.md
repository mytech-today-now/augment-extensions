# Proposal

## Why

AWS guidance currently appears inside selected language and architecture modules, which makes cross-language identity, security, operations, and infrastructure practices difficult to discover as one coherent capability. A standalone AWS standards module gives teams reusable cloud guidance without prescribing their programming language, SDK, AWS service, or infrastructure tool.

## What Changes

- Add `coding-standards/aws` with synchronized metadata, focused rules, official AWS references, and static IAM and CloudFormation examples.
- Specify the module's cross-language scope, safety boundaries, and normal Augx discovery and management behavior.
- Update curated and generated catalogs, README module listings, the installed GUI package expectations, and coordination records.
- Add behavior-based checks for module metadata, CLI discovery, context matching, static GUI browsing, packaged contents, and safe isolated link management.
- Keep shared CLI and GUI production behavior unchanged unless implementation evidence identifies a real integration gap.

## Capabilities

### New Capabilities

- `coding-standards/aws`: Discoverable, linkable, project-agnostic AWS guidance and examples.

### Modified Capabilities

None. The implementation uses existing manifest-driven behavior and does not change the requirements of the generic module manager or automatic context selector.

## Impact

The change adds one module under `augment-extensions/coding-standards/aws/`, its OpenSpec contract, focused tests, and updates the README, `modules.md`, generated `cli/MODULES.md`, `.gitattributes`, `scripts/verify-gui-package.cjs`, and `.augment/coordination.json`. The root package already includes `augment-extensions/`, so package inclusion needs no allowlist change. No new dependency, root version change, publish, AWS credential access, or cloud operation is required.
