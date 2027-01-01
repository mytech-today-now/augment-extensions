# Maintain Suites in CI

An end-to-end suite needs an owner, a clear purpose, a bounded cost, and a decision process for failures and stale coverage. Let the consuming project choose its tools, release rules, and required gates.

## Assign ownership and review coverage

Record who maintains the scenario, who reviews behavior changes, who operates the environment, and who decides whether a failure blocks a release. Roles may be combined under local policy, but each responsibility should have an identifiable owner.

Review the suite when requirements, products, APIs, permissions, or environments change. Retain scenarios that cover a valuable journey or distinct integration risk. Update or retire scenarios whose purpose is stale, whose behavior is covered more clearly elsewhere, or whose setup no longer represents supported product use. Record the decision and any gap created by retirement.

## Manage runtime and reliability budgets

Agree on runtime and reliability targets that fit the release cycle. Track suite duration and recurrence of failure or retry, and use comparable time periods and denominators. A percentage alone does not explain whether product behavior or infrastructure changed.

- Keep setup small and focused on the scenario's risk.
- Run high-value smoke journeys on the cadence the project needs; keep broad or costly coverage on an appropriate schedule.
- Parallelize or shard only when accounts, records, namespaces, and downstream effects are isolated.
- Avoid ordering dependencies between tests. A shard must be independently reproducible.
- Investigate budget regressions and repeated quarantine rather than increasing thresholds without evidence.

Record the CI contract in a project-owned format, for example:

```text
Trigger: project-defined pull request or scheduled run
Environment and revision: identify the actual isolated target and build
Scope and concurrency: list journeys, shards, and shared resources
Artifacts: list approved sanitized failure evidence and retention
Gate and owner: record local release policy and the accountable role
```

## Decide how CI failures affect delivery

For every CI job, record its trigger, environment, scope, owner, evidence to retain, and local gate decision. The project decides which failures block a change, which are advisory, and what temporary exception process applies. Consider risk, reproducibility, and available evidence rather than applying one policy to every suite.

Separate likely product failures from harness, environment, and infrastructure failures using observed logs, service status, timing, request details, and setup diagnostics. If evidence is insufficient, report an unresolved or unavailable result instead of silently passing or broadly retrying the job.

## Retain useful, sanitized artifacts

Keep only artifacts that help reproduce or localize a failure, such as a trace, relevant screenshot, redacted request summary, console excerpt, build revision, and test data key. Do not upload raw credentials, tokens, personal information, payment data, full environment dumps, or unrestricted response bodies. Apply access and retention rules from the consuming project.

## Gate, quarantine, or retire deliberately

Use local release policy to decide whether a scenario is required, advisory, temporarily quarantined, or no longer useful. If quarantined, require a visible reason, owner, issue or record, review date or exit condition, and a clear statement of remaining risk. If retired, record the rationale and where the important behavior is now covered. Neither retries nor a green unrelated suite replace a required approval.

For configured checks and pre-action decisions, see the separate [Quality Gates workflow](../../quality-gates/README.md). This module does not configure or enforce gates.
