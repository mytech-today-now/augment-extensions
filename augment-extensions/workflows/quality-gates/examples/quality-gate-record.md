# Quality Gate Record Template and Example

Use the consuming repository's established task or review record when available. This format is optional. Replace all bracketed fields with current evidence. Do not include sensitive output.

## Blank template

- Change or revision: [identifier or local scope]
- Changed files and behavior: [paths and concise summary]
- Instructions reviewed: [request, repository rules, linked guidance, policy]
- Commit or export target: [what the gate record will support]

| Gate | Required and applicable? | Command or evidence and scope | Outcome | Failure, skipped work, or reason |
| --- | --- | --- | --- | --- |
| Lint and formatting | [yes/no] | [exact configured command and covered files] | [PASS / FAIL / NOT RUN / NOT APPLICABLE] | [details or policy-based reason] |
| Tests | [yes/no] | [exact configured command and selected suites] | [PASS / FAIL / NOT RUN / NOT APPLICABLE] | [details or policy-based reason] |
| Type checking | [yes/no] | [exact configured command and affected code] | [PASS / FAIL / NOT RUN / NOT APPLICABLE] | [details or policy-based reason] |
| Security scanning | [yes/no] | [scanner, exact command, paths or dependencies covered] | [PASS / FAIL / NOT RUN / NOT APPLICABLE] | [findings or policy-based reason] |
| Rule compliance | [yes/no] | [acceptance criteria and inspected evidence] | [PASS / FAIL / NOT RUN / NOT APPLICABLE] | [unmet criterion or policy-based reason] |

- Existing approved exception, if any: [policy path and approval evidence; otherwise none]
- Stale results rerun after changes: [gates and new evidence]
- Commit or export decision: [eligible only when all required gates pass or an existing exception applies]

## Fictional example

This example describes a fictional repository and fictional results. The commands and outcomes are illustrative only. They are not universal commands and do not prove a scan or test ran in another project.

- Change: fictional-service health response update
- Changed files: src/health.ts and tests/health.test.ts
- Policy: fictional CONTRIBUTING.md requires lint, tests, type checking, and secret scanning before commit.

| Gate | Required and applicable? | Example command or evidence and scope | Fictional outcome | Reason |
| --- | --- | --- | --- | --- |
| Lint and formatting | Yes | npm run lint, changed source and test files | PASS | Fictional output reports no diagnostics. |
| Tests | Yes | npm test -- --runInBand tests/health.test.ts | PASS | Fictional focused test output reports 4 passed. |
| Type checking | Yes | npm run typecheck, service package | NOT RUN | The configured compiler was unavailable in the fictional environment. |
| Secret scan | Yes | fictional security policy record for the changed files | PASS | Fictional record shows the required scan completed with no unresolved findings. |
| Dependency audit | No | No dependency files changed; fictional policy scopes this audit to dependency changes | NOT APPLICABLE | Scope and policy support the decision. |
| Rule compliance | Yes | Compare the request and fictional repository rules with the diff and test evidence | PASS | Fictional acceptance criteria have recorded evidence. |

**Fictional decision: STOP.** The required type check is NOT RUN, so the change is not eligible for commit or export under the fictional policy. The other fictional outcomes do not compensate for that missing gate.
