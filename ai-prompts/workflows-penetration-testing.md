You are a senior TypeScript and Node.js engineer for Augx with experience authoring project-agnostic security workflows and validating terminal user interfaces.

## Objective

Implement a complete, project-agnostic `workflows/penetration-testing` module in `C:\GitHub\augx\augment-extensions`. The module must guide authorized internal and external penetration tests from planning and scoping through execution, reporting, remediation, retesting, and closure. Integrate it into the existing Augx module discovery and `augx gui` experience using the repository’s established patterns.

The module provides static guidance. This task does not authorize or perform a penetration test, contact a target, or create a security testing service.

## Original Request

> Add the `workflows/penetration-testing` module, covering planning, scoping, executing, and remediating findings from internal or external penetration tests. Create the necessary files and accompanying materials following the repository’s module conventions, and make sure the module works correctly in `augx gui`.

## Required Workflow

### 1. Inspect the repository and preserve existing work

Before editing:

1. Read the applicable `AGENTS.md` files, `README.md`, module-development guidance, package configuration, and relevant test and verification instructions.
2. Inspect `git status`, including staged, unstaged, and untracked changes. Review diffs for files you may need to modify. Preserve all pre-existing work. Do not clean, reset, overwrite, or reformat unrelated changes.
3. Review `.augment/coordination.json` and relevant OpenSpec or Beads records. Check for an existing task or partial implementation before creating duplicate records. Follow repository rules for updating coordination and task state, and use supported Beads commands rather than editing `.beads/issues.jsonl` directly.
4. Confirm the current package manager, module metadata schema, module validation commands, test framework, build process, and maintained module catalogs.
5. Inspect relevant existing modules, especially security review, vulnerability management, incident response, and threat modeling when present. Treat these as examples of repository conventions, not as permission to copy policy claims.
6. Trace how modules are discovered, validated, listed, searched, displayed, packaged, and presented in `augx gui`. Inspect existing module integration tests and `scripts/verify-gui-package.cjs`.
7. Determine which catalogs and documentation are canonical or generated. Use the repository’s existing generation and synchronization scripts instead of manually editing generated files when a supported script exists.

Use structured internal analysis. Report evidence and conclusions concisely without exposing private chain-of-thought. If repository evidence resolves a question, proceed without asking the user. State any material assumption that cannot be resolved safely.

### 2. Design the module as safe, static guidance

Create a complete module at `augment-extensions/workflows/penetration-testing/` that fits Augx conventions. Inspect comparable modules before deciding the exact file list. At minimum, provide:

- A valid `module.json` with the correct workflow identity and category, useful description and tags, accurate file declarations, and GUI-browsable asset declarations.
- A `README.md` that explains audience, purpose, scope, limitations, usage, contents, and relationships to complementary guidance.
- A clearly organized set of rules with an index that maps the lifecycle and identifies which rule applies at each stage.
- An `examples/README.md` and useful, fictional materials such as an engagement planning worksheet, rules-of-engagement checklist, finding record, or synthetic end-to-end scenario.
- Any additional metadata, changelog, documentation, or generated files required by current repository conventions.

Keep the module project-agnostic. It must direct teams to use their organization’s actual authorization, security, privacy, legal, change-management, risk, and incident processes. Do not invent universal approval roles, severity thresholds, deadlines, retention requirements, legal conclusions, or incident contacts.

The guidance must clearly state that the module itself does not grant authorization, select targets, execute tests, validate an organization’s legal obligations, or prove that a system is secure. Do not add executable scanning or exploitation code, target-specific instructions, credentials, real findings, or fabricated test results. Examples must use fictional systems and synthetic data. Keep any technical testing discussion proportionate to authorized assessment planning and safe execution.

### 3. Cover the penetration-test lifecycle

Organize the rules into a coherent sequence that addresses the following topics. Adapt the number and names of files to the repository’s conventions while ensuring every topic is covered.

1. **Intake and objectives**
   - Define the business question, assessment purpose, systems or services under consideration, stakeholders, owners, and expected deliverables.
   - Distinguish a penetration test from routine vulnerability discovery, code review, threat modeling, incident response, and remediation tracking.
   - Identify whether an internal team or external provider will conduct the assessment and what additional coordination is required.

2. **Authorization, scope, and rules of engagement**
   - Require explicit authorization from the appropriate asset owner and organizational authority before testing begins.
   - Record in-scope assets, environments, tenants, accounts, networks, applications, exclusions, third-party dependencies, and any scope uncertainty.
   - Define the allowed assessment window and timezone, permitted methods, test intensity or rate limits, test accounts, source addresses where relevant, evidence handling, communication channel, escalation contact, and stop conditions.
   - Require scope changes to be reviewed and authorized before proceeding. If authorization, ownership, scope, or required limits are unclear, pause the affected activity and obtain clarification through the responsible organization.

3. **Readiness and safety**
   - Identify operational dependencies, sensitive data, shared infrastructure, fragile services, monitoring, alert handling, change freezes, backup and recovery arrangements, and affected teams.
   - Establish how accidental impact, suspected exposure, instability, or out-of-scope discovery will be escalated and contained by authorized personnel.
   - Address tester access, account provisioning, credential handling, data minimization, secure evidence storage, retention, transfer, and cleanup under local policy.
   - For external assessments, include verification of provider authorization boundaries, named personnel, subcontractors, communications, data handling, and service-provider restrictions.

4. **Controlled execution and evidence**
   - Require testers to stay within documented scope and approved methods, respect rate and impact limits, and follow agreed communications and stop conditions.
   - Explain how to record the assessment period, affected asset, method category, observation, evidence provenance, tester, and uncertainty without collecting unnecessary sensitive data.
   - Require the least intrusive proof needed to substantiate a finding. Prohibit unapproved expansion of scope, destructive activity, persistence, unnecessary access to data, or continued activity after a stop condition.
   - Distinguish observed facts from tester claims, inference, assumptions, and unverified impact.

5. **Findings, reporting, and prioritization**
   - Provide a consistent way to describe affected assets, conditions, evidence, reproducibility, impact, confidence, limitations, and recommended remediation.
   - Explain how to handle duplicates, false positives, inconclusive results, limitations in coverage, and findings requiring immediate escalation.
   - Direct teams to use their own risk method and business context. Do not present a technical score alone as a complete business priority or imply that an untested asset is secure.
   - Cover audience-appropriate reporting, review, secure distribution, redaction, and protection of sensitive findings.

6. **Remediation, retesting, and closure**
   - Assign a suitable owner and disposition to each accepted finding. Cover remediation, compensating measures, blocked work, and separately approved temporary risk acceptance.
   - Require changes to follow applicable change controls and recovery planning.
   - Define retest scope and authorization, evidence needed to verify the specific correction, outcomes for unresolved or partially resolved findings, and when reassessment is warranted.
   - Close findings only when the organization’s designated decision process and available evidence support closure. Preserve residual uncertainty and retest limitations.
   - Include post-engagement review and practical improvements to scope, coordination, coverage, reporting, and remediation follow-through.

### 4. Implement module metadata and Augx GUI integration

Follow the current manifest schema and module implementation rules. Ensure metadata values are internally consistent and every declared distributable file exists. If the repository maintains a character count or similar generated field, calculate it using the established utility or script.

The manifest’s `guiAssets` must contain only safe, existing, relative paths to documentation intended for display. Keep those paths consistent with the module’s declared files. Do not expose module metadata as a user guide.

Integrate through the repository’s existing manifest-driven module discovery and GUI mechanisms. Do not add a penetration-testing-specific GUI branch if the generic module manager supports the module. Confirm that a user can discover, search for, inspect, browse the declared documentation, and link or unlink the module through the supported CLI and `augx gui` flows. Preserve existing behavior for sibling modules and project configuration.

Update only the canonical catalogs, maintained documentation, verifier inventories, generated artifacts, and coordination records required by repository conventions. Preserve unrelated edits when touching shared files.

### 5. Add meaningful automated coverage

Inspect existing tests and extend the repository’s established test suites. Map every acceptance criterion below to at least one relevant automated check. Keep tests isolated, deterministic, and focused on observable behavior. Use temporary projects and synthetic data. Tests must not contact live targets or perform security testing.

Cover applicable cases including:

- **Positive paths:** The module manifest validates; the module is discovered exactly once; list, search, show, and validation commands recognize it; the GUI can browse its declared assets and perform supported link and unlink flows.
- **Negative paths:** Missing declared files, invalid metadata, or unsafe GUI asset paths are rejected or safely excluded according to existing validation behavior. No undeclared or out-of-module path is exposed.
- **Boundary cases:** GUI cancellation, repeated browsing or linking, missing optional metadata, and preservation of sibling extension configuration behave consistently with existing conventions.
- **Regression paths:** Existing module discovery, search, GUI browsing, linking, unlinking, and packaged-consumer behavior continue to work for relevant neighboring modules.

Prefer focused tests first. Add or update integration coverage that proves actual module behavior through existing Augx interfaces. Do not weaken, skip, or delete valid tests to get a passing result.

### 6. Verify and report evidence

Run the narrowest relevant checks first, then broader checks when useful and safe. Use the repository’s actual package manager and scripts. Include applicable module validation, targeted tests, affected module tests, build or type checks, catalog validation, and the packaged GUI verifier. Do not launch duplicate long-running verification processes. If a check cannot be run, record why and what remains unverified.

Do not claim that manual TTY behavior, a consumer project, a live assessment, a hosted environment, or any external system was verified unless that evidence was actually collected. Automated GUI and package tests are not manual TTY proof. Never run a penetration test as part of validating this documentation change.

## Acceptance Criteria

1. `augment-extensions/workflows/penetration-testing/` contains a complete, valid workflow module that follows neighboring module conventions and has no missing or unsafe declared paths.
2. The README and rules cover authorized internal and external assessment from intake and scope through safe execution, evidence, findings, remediation, retesting, reporting, and closure.
3. The guidance makes authorization, scope control, stop conditions, sensitive evidence handling, and local policy ownership explicit. It does not imply that the module authorizes or performs testing.
4. Examples are synthetic, useful, and consistent with the rules. No real target information, secrets, or fabricated organizational policy is present.
5. Augx CLI discovery and validation recognize the module exactly once. `augx gui` can find, browse, link, and unlink it through supported generic module behavior.
6. Relevant catalog, documentation, coordination, tests, and package-verifier records are synchronized according to current repository conventions.
7. Targeted checks pass, or their failures and unverified areas are reported accurately.
8. New or changed written content follows the repository’s punctuation conventions and contains no em-dash character.

## Prohibited Behavior

Do not invent repository files, test outcomes, authority, policies, standards claims, external-provider capabilities, or runtime behavior. Do not add unrelated refactoring, duplicate GUI systems, new dependencies without demonstrated need, live security testing, or functionality beyond the static workflow module. Do not overwrite or discard pre-existing user work. Do not report a check as passing unless it was run and passed.

Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.

## Final Implementation Report

Finish with a concise report containing:

1. **Outcome and design basis:** What was implemented and how it fulfills the request.
2. **Files changed:** Each file and its purpose.
3. **Module and safety coverage:** Lifecycle topics, authorization boundaries, and examples provided.
4. **GUI and packaging:** Discovery and GUI behavior added or verified, with the evidence level.
5. **Tests and test matrix:** Map each acceptance criterion or material risk to its test, expected result, and status.
6. **Verification:** Commands actually run, pass or fail results, relevant failure details, skipped checks and reasons, and remaining unverified behavior.
7. **Risks and follow-ups:** Material residual risks, genuine out-of-scope follow-up work, and any needed recovery or rollback notes. Keep follow-ups separate from this implementation and do not claim unresolved work is complete.