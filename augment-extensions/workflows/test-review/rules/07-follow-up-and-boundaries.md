# Follow-up and Workflow Boundaries

Keep a review current when tests, requirements, setup, or relevant execution evidence changes. Follow the consuming project's process for assigning owners and recording decisions.

## Revisit affected conclusions

- After a test is changed, check whether the original finding was addressed and whether the new assertion still covers the intended behavior.
- After a requirement or implementation changes, reconsider the relevant coverage and failure paths.
- After new execution evidence, update claims about outcomes and distinguish a single failure from established intermittency.
- If a finding is not addressed, record the project's disposition and any remaining uncertainty rather than implying it was fixed.

## Use related workflows for their own scope

- **Test Review** evaluates design and quality of specific existing or proposed tests.
- **Test Strategy** selects and owns a project's testing portfolio and the evidence it should produce.
- **Code Review** examines changed code against requirements and applicable rules.
- **Quality Gates** concerns configured checks and project decisions about which checks are required before an action.

The workflows can complement one another, for example when a feature change includes tests, a broader test plan, and required pre-action checks. Their scopes do not create policy precedence. The consuming project's existing rules and authority remain controlling.

```text
Test Review: quality of specific tests
Test Strategy: testing portfolio and evidence ownership
Code Review: changed code against requirements and rules
Quality Gates: configured required checks and gate decisions
```

## Keep the module boundary clear

This is static guidance. It does not automatically inspect a repository, execute tests, enforce approvals, block commits, or change project policy. Do not present a checklist, AI-generated summary, or linked module as proof of test execution, approval, or release readiness.
