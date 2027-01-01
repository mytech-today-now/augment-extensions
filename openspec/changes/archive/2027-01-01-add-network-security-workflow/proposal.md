# Proposal

## Why

Teams need a repeatable way to decide which network paths are necessary, how they are constrained, and what evidence supports their continued use. Existing architecture, threat-modeling, and security-review workflows cover adjacent concerns, but a focused lifecycle is needed for flow inventories, segmentation decisions, firewall policy, and service-to-service controls.

## What Changes

- Add a project-agnostic static workflow module at `workflows/network-security` with focused rules, an adaptable flow and rule review record, a synthetic scenario, and checked primary sources.
- Cover scope and authority, network flows and trust boundaries, segmentation, firewall policy lifecycle, service identity and authorization, safe validation evidence, and operational review.
- Integrate through the existing manifest-driven Augx discovery, search, show, GUI browsing, link, and unlink behavior, plus catalogs and packaged GUI verification.
- Add OpenSpec and Beads tracking and focused observable behavior coverage without adding a GUI special case, dependency, or runtime network action.

## Capabilities

### New Capabilities

- `workflows/network-security`: Static guidance for designing, implementing through local change controls, reviewing, validating, and maintaining network reachability and service-to-service controls.

### Modified Capabilities

None.

## Impact

The change adds module files under `augment-extensions/workflows/network-security/`, a capability spec, source integration coverage, an installed-package verifier case, the maintained root catalog entry, and a regenerated CLI catalog. It updates repository coordination and workflow documentation. The existing discovery and GUI manager already load declared workflow manifests and Markdown assets, so no production GUI or CLI special case and no new dependency are expected. The module only distributes static guidance; it does not configure, scan, test, monitor, or enforce a consuming network.
