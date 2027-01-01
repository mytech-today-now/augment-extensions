# Design

## Context

See [proposal.md](proposal.md) for the motivation and capability boundary. Augx discovers workflow modules from their manifests, and the generic GUI browses only contained Markdown assets declared by each manifest. The repository maintains a curated root catalog and generates `cli/MODULES.md` from discovered modules; its installed-package verifier has explicit cases for workflow modules.

Security Architecture Review covers architecture-level principles, Threat Modeling covers threat enumeration, Access Control Review covers authorization design and reassessment, Security Review covers change-level code and dependencies, and Security Monitoring and Incident Response cover operational detection and response. Network Security will focus on the flow and rule lifecycle and link these neighboring workflows where their work applies.

## Goals / Non-Goals

**Goals:**

- Give consuming teams a concise, navigable lifecycle and adaptable flow and rule records.
- Keep reachability, service identity, authentication, and operation-level authorization as separate decisions that work together.
- Make examples useful for review while clearly synthetic and unsuitable as deployed configuration.
- Exercise canonical CLI and GUI behavior without changing shared GUI code unless a regression proves a generic gap.

**Non-Goals:**

- Configure a consuming project or operate a host, firewall, cloud account, network, service mesh, gateway, or production environment.
- Run scans, probes, packet captures, or connectivity checks against real systems.
- Select one topology, provider, rule format, approval path, threshold, or compliance scheme for all projects.
- Reproduce the full content of adjacent architecture, threat, access-control, data-protection, monitoring, or incident workflows.

## Decisions

1. **Add one manifest-discovered workflow.** Place the module at `augment-extensions/workflows/network-security/` with a README, index, focused lifecycle rules, examples, and sources. Keep its canonical name `workflows/network-security`. This follows existing workflow modules and avoids a new registry or runtime branch.
2. **Treat each flow and rule as a decision with evidence.** The guidance uses adaptable records for purpose, endpoints, direction, protocol and port, ownership, decision, enforcement point, evidence, validation, and review. Teams select locally useful fields and local vocabularies. This gives reviewers traceability without imposing a universal policy.
3. **Separate network reachability from service authorization.** A network allow is only a path decision. The service still needs appropriate identity, authentication, authorization, and transport protections. Segments and gateways are evaluated as context-dependent controls, not security guarantees.
4. **Keep validation non-operational in this module.** Recommend authorized design and configuration review, staged changes, policy-as-code checks, and synthetic fixtures. A consuming team owns any live validation under its authorization and change process. Examples state their expected results and residual uncertainty without claiming production enforcement.
5. **Use fictional names and documentation-only addresses.** The scenario and template contain no real topology, credentials, personal data, or customer information. Any illustrative IPv4 addresses use RFC 5737 documentation ranges. Examples are explicitly not policy, approval, evidence, or deployable configuration.
6. **Record dated primary references.** Cite NIST, CISA, and IETF publications by title and version or publication date, identify their explanatory role, and note that the firewall publication is older background. For current implementation details, teams must verify their own applicable standards and official platform documentation.
7. **Keep GUI integration manifest-driven.** Do not add a workflow registry or menu branch. A focused malformed-manifest check showed that the generic asset resolver could return `module.json` when it was listed as a GUI asset. The generic resolver now hides `module.json` and `metadata.json` for all modules, so neither can be presented as guidance.
8. **Verify source and packaged behavior separately.** A focused Jest integration test covers manifest contracts, discovery, CLI paths, GUI browse/link/unlink, metadata-file exclusion, and preservation of unrelated fixture state. The packaged GUI verifier adds an installed-consumer case. The catalog generator refreshes `cli/MODULES.md`; maintain `modules.md` and the README inventory consistently.

## Risks / Trade-offs

- [A fictional policy example could be copied into a real network] → Label every example as illustrative, include no production claims, and require project-specific design and authorization before use.
- [Standards and provider behavior can change] → Date the source review, identify publication versions, avoid hard-coding platform behavior, and direct consuming teams to current official sources.
- [A complete template may collect more information than a project needs] → State that fields are optional and limited by local authorization, classification, retention, and privacy policy.
- [Shared catalogs and coordination contain concurrent work] → Apply narrow edits to the current dirty files, preserve unrelated entries, and review staged paths before landing.
- [The full installed GUI verifier has broad unrelated coverage] → Run the focused test and module checks first; report a timeout or unrelated failure as a failure, not as a pass.

## Migration Plan

There is no runtime migration. Add the manifest and static assets, register the catalog and coordination records, and verify source and packaged Augx behavior. A rollback removes this module's manifest, assets, catalog entries, verifier case, spec/task records, and coordination mapping through their owning workflows; it does not change a consuming project's network.
