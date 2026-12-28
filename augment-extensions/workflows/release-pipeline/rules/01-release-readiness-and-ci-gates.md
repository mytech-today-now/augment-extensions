# Release Readiness and CI Gates

## Purpose

Decide whether a change is eligible for a release candidate using evidence from the consuming repository. Define its required CI quality gates from that repository's policy. A planned check is not a passed check. A skipped, missing, canceled, or unavailable required gate blocks promotion until its owner resolves the gap.

## Resolve the Required Checks

Before naming a command or requiring a job:

1. Read the repository's contributor and release policy, package scripts, build configuration, and CI workflows.
2. Record the exact checks that apply to the affected code and artifact. Include formatting, lint, type checking, unit tests, integration tests, builds, package contents, compatibility, security scans, or signing only when the repository requires them.
3. Use the documented script or CI job. Do not invent a release-only command or assume a familiar tool is installed.
4. Identify checks that need a platform, service, credential, device, or protected environment. Keep those distinct from local offline verification.
5. Map every acceptance criterion to a test, a review, or a named policy check. Record exceptions and their authorized owner.

Use the same gate set on the exact candidate that will be promoted. A green run for a different commit, artifact, configuration, or dependency lock does not prove the candidate.

## Treat AI-Assisted Changes Like Other Changes

AI-generated code, documentation, version edits, changelog text, and exports receive the repository's ordinary review and validation. Preserve the link from the original request and acceptance criteria to changed files, tests, and release notes. Review generated output for incorrect claims, missing files, unsafe commands, secrets, and drift.

An agent cannot approve its own change or waive a required human review. Do not hide a failed gate, relabel it as a warning, or infer that generated output is correct because it was produced automatically.

## Gate Record

Use a record like this, populated from the consuming repository and the actual run:

```text
Gate: <required check from project policy>
Command or job: <exact documented command or workflow job>
Candidate commit: <full commit identifier>
Result: PASS | FAIL | NOT RUN | CANCELED
Evidence: <run link, log location, or local artifact digest>
Reviewer: <authorized person or role>
```

- Stop when any required record is `FAIL`, `NOT RUN`, or `CANCELED`.
- Investigate platform-specific failures; do not silently skip a matrix lane.
- Re-run only after recording what changed and confirming the new run covers the same candidate.
- Request release approval after the required evidence and independent review are complete.

## Keep Repository Policy in Control

Repositories may use different gate names, languages, tools, and review rules. Follow their documented policy and code-owner settings. If a requirement is ambiguous, ask its owner or keep the candidate blocked. Do not import a CI provider or workflow from this module.
