# Design

## Context

Valid workflow modules are discovered from `module.json`. The manifest declares the complete `files` inventory and the contained Markdown paths that the GUI may browse through `guiAssets`. The current CLI, workflow listing, search, asset browsing, and link lifecycle already use this metadata. See the proposal and capability spec for the intended behavior.

The existing guidance has adjacent but distinct scopes: threat modeling identifies risks and trust boundaries, security review evaluates changes, vulnerability management handles findings, observability covers application and agent telemetry, and incident response guides confirmed incident handling. The new module will link to those workflows at the relevant decision points.

## Goals / Non-Goals

**Goals:**

- Define a practical monitoring lifecycle with explicit ownership, evidence, privacy, uncertainty, and local policy boundaries.
- Keep all examples fictional and non-operational while showing a detection through validation, triage, response, and reassessment.
- Verify source discovery and GUI behavior separately from installed-package contents and behavior.
- Preserve existing user work in the current shared checkout.

**Non-Goals:**

- Add a monitoring provider, SIEM configuration, scanner, agent, data ingestion, alert delivery, or response executor.
- Select universal thresholds, severities, retention periods, approval roles, or vendor settings.
- Change generic CLI or GUI behavior when manifest discovery already provides the required paths.

## Decisions

1. **Use the existing manifest-driven module path.** Declare every module file in `files`, expose only contained static guidance in `guiAssets`, and omit `module.json` from GUI assets. A dedicated registry or GUI menu is unnecessary because the generic manager discovers workflow manifests and handles their assets and links.

2. **Organize the content by lifecycle decisions.** Provide an index followed by focused rules for scope and authority, telemetry, detection design, validation and tuning, triage and escalation, response playbooks, and measurement and maintenance. Use an adaptable record template and one clearly synthetic lifecycle example.

3. **Keep policy local.** Require teams to identify and record missing decisions with the responsible project owner. The module will not set severity models, alert thresholds, retention periods, deadlines, approvers, or provider configuration.

4. **Separate static guidance from operational evidence.** The source test will cover the inventory, metadata, recursive count, project-agnostic content, cross-links, search, CLI display, GUI browsing, and reversible linking. The installed-package verifier will cover the packaged manifest and declared assets and exercise generic GUI search, browse, link, and unlink behavior.

5. **Maintain current catalogs with their established tools.** Add the workflow to the maintained README and curated catalog, regenerate `cli/MODULES.md` with the repository catalog command, and add a module-scoped LF rule so the self-inclusive count is stable on Windows.

6. **Track only task-owned records.** Record the new capability and its owned files in OpenSpec, Beads, and `.augment/coordination.json`. Do not rewrite or claim ownership of unrelated active records in the shared checkout.

## Risks / Trade-offs

- [Teams may collect excessive telemetry or expose sensitive content] -> Require source-level minimization, bounded access, reliability review, and adherence to the consuming project's retention and deletion policies.
- [Alert fatigue can lead to missed activity] -> Record signal quality and operational load, validate tuning changes, and document possible lost coverage rather than optimizing noise alone.
- [A playbook can imply authority to act] -> Require explicit local operator and approval boundaries, prerequisites, risk, verification, rollback where feasible, and handoff; keep examples non-executable.
- [Successful validation may be mistaken for complete coverage] -> Record scope, coverage limits, blind spots, evidence, and residual uncertainty; do not claim guaranteed detection or security.
- [The full installed-package verifier can fail in unrelated existing fixtures] -> Keep focused source and package evidence separate and report any earlier unrelated failure without relabeling it as a pass.

## Migration Plan

No migration is required. The module is opt-in and changes no consumer configuration. Rollback removes the module and its task-owned catalog, test, verifier, specification, coordination, and line-ending entries.
