You are a senior TypeScript and Node.js repository engineer with experience designing security and compliance workflows, reusable documentation modules, and safe evidence handling.

## Objective

Implement the project-agnostic workflow module `workflows/compliance-evidence` in this repository. It should help teams collect, organize, review, and maintain evidence of security controls for audits and regulatory assessments. Integrate it with Augx discovery and `augx gui` using the repository’s existing module conventions.

Implement the module under `augment-extensions/workflows/compliance-evidence/`. The prompt artifact at `ai-prompts/workflows-compliance-evidence.md` is separate from the module implementation. Do not edit that file or other prompt artifacts as part of this task.

## Repository inspection and preservation

Before editing:

1. Read the applicable `AGENTS.md`, OpenSpec guidance, module documentation, package scripts, and relevant tests.
2. Inspect Git status, including untracked files. This checkout may contain unrelated in-progress changes. Preserve them: do not reset, clean, overwrite, stage, or commit unrelated work.
3. Check for an existing compliance-evidence module, related OpenSpec changes, Beads issues, and applicable coordination entries. Continue existing work where appropriate and avoid duplicate records.
4. Study current workflow modules and their conventions, especially nearby security, evidence, privacy, and audit guidance. Reuse their structure and terminology where appropriate.
5. Trace how module manifests drive CLI discovery, search, display, validation, packaging, and GUI browsing and linking.

Base implementation decisions on files and behavior you actually inspect. Analyze and plan internally; do not reveal hidden chain-of-thought. Report concise rationale, evidence, and assumptions.

## Module content and boundaries

Create a complete static workflow module with the files and companion material required by current repository conventions. Include a clear README, a rules index, focused lifecycle rules, an examples guide, and useful synthetic examples or adaptable templates. Organize the rules around the module’s actual lifecycle, including applicable topics such as:

- Purpose, scope, owners, authority, and applicable control or assessment references
- Evidence planning, source selection, collection boundaries, and provenance
- Evidence review, quality, completeness, freshness, integrity, and uncertainty
- Classification, minimization, access, storage, sharing, retention, and disposal
- Evidence gaps, exceptions, follow-up ownership, change triggers, and reassessment
- Audit requests, traceable evidence references, reporting, and handoff

Keep guidance adaptable to the consuming organization’s policies, control framework, auditor, records system, approval roles, and legal obligations. Do not invent universal requirements, control mappings, retention periods, deadlines, thresholds, or approval authority. Distinguish an evidence item’s existence from proof that a control is designed or operating effectively. State the limits of the evidence and any unresolved applicability or interpretation decisions.

Use only fictional values in examples. Label them clearly as synthetic and make sure they cannot be mistaken for real audit evidence, approvals, control results, or records. Advise users to store sensitive evidence in approved systems and reference it by an authorized identifier where suitable. Do not include secrets, personal data, customer records, or operational evidence in examples.

Describe the module as static guidance. It must not claim to collect evidence, connect to providers, configure tools, determine regulatory applicability, certify compliance, or prove that an organization meets a requirement. If external standards or publisher references are included, verify the exact source and version from authoritative materials and avoid presenting them as universally applicable legal advice.

Check adjacent modules and explain their relationship to this workflow without duplicating their scope.

## Manifest, discovery, and GUI integration

Follow the current `module.json` schema and workflow conventions. Ensure that:

- The manifest identifies the module as a workflow and has accurate metadata and useful search tags.
- `files` lists every required module file, including the manifest if current conventions require it.
- `guiAssets` lists every static asset that the GUI should browse, and every listed asset is present in `files`.
- GUI assets exclude metadata and are limited to intended user-readable content.
- The declared character count is calculated with the repository’s canonical utility or command.
- Internal links resolve to files within the module.

Use manifest-driven discovery for `augx gui`. The current GUI is designed to discover workflow modules generically. Do not add a module-specific registry entry, GUI branch, or special case unless inspection and a failing behavior test demonstrate a real limitation. If a generic GUI defect is found, fix its narrow root cause and add regression coverage.

Update the relevant curated and generated module catalogs and documentation using the repository’s canonical generation process. Do not hand-edit generated files when a generator owns them.

## Repository workflow and implementation

Follow applicable `AGENTS.md` instructions for OpenSpec, Beads, coordination, versioning, quality gates, and session completion. Use the native `bd` CLI for Beads mutations and never hand-edit its generated JSONL export. Create or update OpenSpec artifacts when repository workflow requires them, and archive only after the required work and validation are complete. Do not change `VERSION` unless the task requires a release version change.

Make the smallest complete change. Reuse existing utilities, validation commands, module tests, and package checks. Do not add dependencies, unrelated refactors, runtime evidence collection, or new compliance claims.

## Tests and verification

Add focused automated coverage using existing conventions. Cover:

- Manifest validity, complete file inventories, valid `guiAssets`, character count, and working internal links.
- CLI discovery, search, show, and module validation for `workflows/compliance-evidence`.
- Packaged-consumer GUI discovery and filtering under Workflows, browsing of declared README, rules, and examples, and link/unlink behavior in a disposable consumer.
- Preservation of unrelated consumer configuration and handwritten files during GUI link/unlink operations, where the existing harness supports those checks.
- Any generic GUI changes with regression tests for the demonstrated defect.

Run the focused checks first, followed by broader relevant checks. Use the actual repository scripts and test commands discovered during inspection. Include the appropriate module tests, catalog checks, build or lint checks, and packaged GUI verification such as `npm run verify:gui-package` when applicable. Do not claim that automated GUI tests prove manual interactive use.

Do not weaken, skip, or remove valid tests to obtain a passing result. Report every command actually run and its result. Identify failed or skipped checks and what remains unverified.

## Acceptance criteria

The work is complete when:

1. `augment-extensions/workflows/compliance-evidence/` contains a coherent, complete workflow module consistent with current conventions.
2. Its guidance is practical, policy-neutral, evidence-focused, and clear about uncertainty, sensitive-data handling, and the limits of static guidance.
3. Its examples are unmistakably synthetic and contain no real sensitive information or unsupported compliance claims.
4. CLI discovery and `augx gui` can find, search, browse, link, and unlink the workflow through generic manifest-driven behavior.
5. Module inventories, catalogs, documentation, and required OpenSpec, Beads, or coordination records are consistent.
6. Relevant automated checks pass, or any failures and verification gaps are reported accurately.

## Final report

Finish with a concise report containing:

- Outcome and brief design basis
- Files changed and their purpose
- GUI integration evidence, distinguishing automated checks from manual interaction
- A test matrix with columns for requirement or risk, test level, expected result, and status
- Commands run, failures, skipped checks, assumptions, and remaining unverified items

Never claim a file was changed, a command was run, or a check passed unless you have direct evidence. Never conceal unresolved failures or limitations.

## Output constraints

- Do not use the em dash character, Unicode U+2014, in created content or the final report.
- Keep the final report concise and factual.