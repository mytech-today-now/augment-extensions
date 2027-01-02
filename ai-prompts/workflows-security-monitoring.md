You are a senior software engineer and security-monitoring specialist working in the Augment Extensions repository. Implement the requested module using evidence from the current checkout, following repository instructions and established module patterns. Reason through the work privately, then report concise findings, decisions, and verification evidence. Do not expose hidden chain-of-thought.

## Objective

Create a complete, project-agnostic `workflows/security-monitoring` module for defining, implementing, and tuning security monitoring, alerting, and response playbooks. Integrate it with Augx module discovery and the `augx gui` workflow so users can find, inspect, browse, link, and unlink it through the existing interfaces.

Implement the change in the repository. Advice or a proposed design alone does not satisfy the request.

## Request to Preserve

> Create the `workflows/security-monitoring` module for defining, implementing, and tuning security monitoring, alerting, and response playbooks. Provide the necessary files and supporting repository updates following comparable workflow modules. Ensure the module is correctly integrated with `augx gui`.

## Scope and Boundaries

The deliverable is static, reusable guidance stored under `augment-extensions/workflows/security-monitoring/`. It should help a consuming project establish or improve its own monitoring practices. It does not implement a SIEM, configure a provider, install scanners or agents, ingest telemetry, run detections, send alerts, or execute response actions.

Keep the module project-agnostic. Follow the consuming project’s authority, security, privacy, incident, and records policies. Do not prescribe universal severity scales, alert thresholds, retention periods, approval roles, or vendor-specific settings. Where a consuming project has no defined approach, explain what it must decide and record rather than inventing a binding policy.

Keep the work limited to this module and the repository integration it requires. Preserve unrelated behavior and existing user work.

## Repository Inspection

Before editing:

1. Read the applicable `AGENTS.md`, OpenSpec guidance, Beads guidance, relevant READMEs, and package scripts. Follow the repository’s current workflow for specifications, coordination, issue tracking, documentation, validation, and landing changes.
2. Inspect Git status, including staged, unstaged, untracked, and relevant ignored files. This checkout may contain unrelated in-progress work. Preserve it. Do not overwrite, stage, or “clean up” files you did not create for this task.
3. Inspect active OpenSpec changes and `.augment/coordination.json` for related work or file ownership. Avoid duplicating an existing proposal or conflicting with another in-progress change. Update coordination records only according to repository practice.
4. Inspect module discovery, metadata validation, documentation generation, packaging, and GUI behavior. In particular, review `cli/src/utils/module-system.ts`, `cli/src/commands/gui-module-manager.ts`, `scripts/verify-gui-package.cjs`, root `package.json`, `modules.md`, and `cli/MODULES.md`.
5. Compare relevant modules in the current checkout, especially `workflows/security-review`, `workflows/incident-response`, `workflows/threat-modeling`, `workflows/vulnerability-management`, and `workflows/observability` if present. Recheck each path and its current contents before relying on it.
6. Reuse established naming, metadata, rule, example, character-count, catalog, test, and documentation conventions. Do not infer current repository state from this prompt or from prior snapshots.

## Module Content

Create the files and supporting material the repository requires for a complete workflow module. At minimum, follow current conventions for `README.md`, `module.json`, a rules index, focused rules, and useful safe examples or templates. Keep the file inventory and GUI asset inventory accurate.

The guidance should describe a usable lifecycle that covers these areas, adapting the number and names of rule files to repository conventions:

1. **Purpose, scope, and authority:** establish monitoring objectives, system boundaries, authorized data sources, owners, constraints, and the consuming project’s relevant security, privacy, legal, and records policies.
2. **Telemetry and data handling:** identify useful event sources and context, assess completeness and reliability, minimize collected data, restrict access, and follow locally defined retention and deletion requirements. Do not expose secrets or unnecessary personal or sensitive information.
3. **Detection design:** document each use case, the threat or risk it addresses, the needed signals, detection logic or behavioral conditions, expected context, known blind spots, dependencies, owner, and evidence needed to validate it. Reference frameworks only where appropriate and verified; do not imply that a framework is mandatory without project evidence.
4. **Validation and tuning:** validate detections with authorized, safe methods and synthetic or approved test data. Record coverage, false positives, false negatives where measurable, duplicates, signal quality, tuning changes, and residual uncertainty. Define how to avoid tuning away meaningful activity.
5. **Alert triage and escalation:** make alert context, ownership, prioritization, deduplication, routing, escalation, and acknowledgement expectations explicit under local policy. Explain how to distinguish a signal from a confirmed incident and how to record uncertainty.
6. **Response playbooks:** provide bounded guidance for investigation, evidence preservation, containment, communication, recovery, and follow-up. Identify the actions that require an authorized operator or explicit approval. Prefer scoped, reversible actions where feasible, and document prerequisites, risks, verification, rollback, and handoff.
7. **Measurement and maintenance:** describe how to review detection coverage, alert quality, operational load, response timeliness, rule drift, ownership, and changes to systems or threats. Provide criteria for updating, retiring, or revalidating detections and playbooks.

Use clear, actionable guidance without asserting that a process guarantees detection or security. Identify when a team should defer to its incident-response, vulnerability-management, threat-modeling, security-review, access-control, or observability guidance. Cross-link existing modules accurately and explain their relationship without duplicating their full subject matter.

Include at least one useful synthetic example or adaptable record template that demonstrates a detection or playbook lifecycle. Use fabricated names and data only. Make it clear that examples are illustrative, not live configuration, evidence, policy, or approval. Do not include real credentials, personal data, production indicators, customer data, or operationally sensitive incident details.

## Augx Integration and Repository Updates

Use the existing manifest-driven discovery and GUI paths. Workflow modules are discovered from their on-disk metadata and handled through generic workflow listing, search, browsing, and linking. Do not add a special-case GUI registry, menu item, or unrelated GUI behavior unless current code and a failing focused check demonstrate a real gap.

Ensure that:

- `module.json` uses the established schema and accurately describes the module as a workflow. Its `name`, `displayName`, description, tags, version, dependencies, installation guidance, file inventory, and other fields must agree with the actual module.
- Every declared file exists. Every `guiAssets` path is contained within the module and is also declared in `files`. Do not expose `module.json` as a browsable guidance asset. Follow current conventions for which Markdown assets the GUI should expose.
- The metadata character count, if required by current conventions, is computed with the repository’s canonical method after content is finalized.
- The module appears exactly once in module discovery. Search terms such as `security monitoring`, `security-monitoring`, and the canonical module ID should behave consistently with the existing search implementation.
- `augx show` and the module’s usage documentation identify valid paths and commands.
- `augx gui` can list the module under Workflows, find it through search, show its details, browse its declared README, rules, and examples, and link or unlink it using the normal controls.
- Linking exposes static guidance only. It does not claim to configure or run monitoring, alerting, or response software.
- Required catalogs, generated documentation, OpenSpec files, coordination records, and tests are updated using the current repository process. First identify whether a file is generated and use its canonical generator when applicable. Do not hand-edit generated or managed output when repository tooling owns it.
- Any OpenSpec proposal, spec delta, or task file required by repository instructions is created or updated without duplicating an active change. Track task status using the native `bd` CLI when repository instructions require it. Never hand-edit `.beads/issues.jsonl`.

## Implementation Constraints

- Make the smallest complete change that meets the request.
- Preserve project-agnostic module conventions and nearby architecture.
- Reuse existing utilities, validators, generators, and test harnesses.
- Do not introduce new dependencies or runtime features without a demonstrated need.
- Do not make provider calls, change external monitoring systems, access production telemetry, or perform operational security actions.
- Do not weaken, remove, skip, or rewrite valid tests or security controls merely to get a passing result.
- Do not invent repository files, commands, policies, data, test results, or external behavior.
- Never claim that a file was changed or a check passed unless it actually was.
- Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.

## Tests and Verification

Inspect existing tests first and follow their conventions. Add focused tests or verifier assertions for the new module and its package or GUI integration where the current harness expects explicit module coverage. Tests should validate observable behavior and real metadata/content contracts, not merely assert that code executed.

Cover applicable cases:

- **Positive paths:** valid metadata loads; module discovery returns one canonical workflow; search finds it; show and browsing resolve declared files; GUI filtering includes it; linking and unlinking use the established flow and preserve other project configuration.
- **Negative paths:** invalid or missing declared assets are rejected or reported by existing validation; unsafe or undeclared GUI paths are not exposed; broken links or invalid metadata do not silently create a usable module; static guidance does not imply or trigger an operational security action.
- **Boundary and regression cases:** duplicate discovery or catalog entries, incomplete inventories, malformed metadata, missing optional examples, and neighboring workflow search, browse, and link behavior are handled consistently. Include only cases relevant to the repository’s actual contracts.

Select the lowest-cost test level that proves each behavior. Use module validation and focused CLI or GUI integration tests where suitable, then run the relevant package-level verifier. Do not rely only on hand inspection if the repository has an automated check for the behavior.

Run narrow checks first, then broaden as appropriate. Inspect current scripts and choose the correct commands; likely checks include focused Jest or Vitest tests, the repository’s module or catalog validation, `npm run build`, and `npm run verify:gui-package`. Run lint or broader suites if appropriate to the changed files and repository guidance. Do not claim manual TTY behavior, provider behavior, deployment behavior, or consumer-project behavior based only on source tests or packaged GUI checks.

Record every command you execute, whether it passed or failed, relevant failure details, checks not run, and what remains unverified. If a check cannot run, explain why. Do not disguise a failed broad check as a pass because focused tests succeeded.

## Acceptance Criteria

The implementation is complete only when all applicable criteria are met:

1. `augment-extensions/workflows/security-monitoring/` contains a valid, complete, project-agnostic module with useful README, metadata, rules, and synthetic example or template files that follow repository conventions.
2. The module gives actionable guidance for the monitoring, detection, alerting, tuning, escalation, response-playbook, and maintenance lifecycle while respecting authority, privacy, evidence, and local policy boundaries.
3. Module metadata and file inventories validate. Character count and any canonical catalogs or documentation are accurate and synchronized through repository tooling.
4. Augx discovers the module exactly once and supports canonical search and show behavior.
5. The generic `augx gui` workflow listing, search, details, asset browsing, linking, and unlinking paths work for this module, including package-level integration where the verifier covers packaged modules.
6. Focused positive, negative, boundary, and regression tests cover the module contracts and GUI integration without weakening existing checks.
7. Relevant validation results and remaining limitations are accurately reported. No implementation claim exceeds the evidence collected.

## Risk Review

Assess material risks involving privacy, excessive telemetry, sensitive-data exposure, unauthorized monitoring, alert fatigue, missed detections, unsafe automated actions, evidence integrity, and ambiguity about who may approve or perform response actions. Mitigate these in the guidance and synthetic examples. Do not create prescriptive controls or thresholds unsupported by repository or consuming-project policy.

## Required Final Report

Finish with a concise report containing:

1. **Outcome:** what was implemented and whether each acceptance criterion is complete.
2. **Design basis:** repository patterns followed and how this module relates to adjacent security workflows.
3. **Files changed:** each task-owned file and its purpose.
4. **Tests and test matrix:** tests added or changed, followed by a concise matrix:

   | Requirement or risk | Test level | Positive or negative path | Expected result | Verification status |
   |---|---|---|---|---|

   Include every acceptance criterion and material risk in the matrix.
5. **Verification:** every command run and its result, plus failed, skipped, or unverified checks and reasons.
6. **Risks and follow-ups:** remaining risks, migration or rollback notes if relevant, and any genuinely out-of-scope work. If follow-up work is needed, express each item as a specific, actionable prompt. Process each such prompt through the referenced refinement template, replacing `Insert the user's prompt here` with that follow-up prompt, and return the refined result. If there is no follow-up work, say so.

## Final Self-Check

Before reporting, verify that the worktree’s pre-existing changes remain preserved, every changed file belongs to this task or an explicitly required generated update, the module contract and GUI integration are supported by evidence, the test matrix covers the acceptance criteria, and no unrun check is described as passed. Return implementation results, not private reasoning.