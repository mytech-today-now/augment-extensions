# SCM, Triggers, and Delivery

## Match the repository's SCM model

Use Multibranch Pipeline when branch-specific Jenkinsfiles or branch discovery are part of the repository's delivery model. Pull-request discovery and change-request variables depend on the selected branch-source plugin. Configure trust for forks and internal branches explicitly, then verify it with the provider plugin's documentation.

In a Multibranch Pipeline, use the source checkout associated with the revision that Jenkins discovered. The `checkout scm` behavior is designed to select that revision, including change-request sources supported by the configured SCM plugin. Avoid a second checkout of a hard-coded default branch that silently tests a different commit.

Make build status report the commit and branch being validated. Keep provider-specific status publication, webhook, merge-queue, and check behavior clearly scoped to the installed integration.

## Avoid duplicate and stale work

Choose one authoritative trigger where possible. Coordinate webhooks, periodic scans, polling, upstream triggers, and manual starts so a single commit does not cause unnecessary duplicate work. Multibranch discovery timing and pull-request behavior vary with the source plugin and controller configuration.

Use the available revision metadata to detect stale work before an expensive or privileged stage. Cancel superseded validation only when cancellation is safe. Ensure aborted builds release locks and remove temporary state. Do not assume the newest build finishes last or that an older result describes the current revision.

## Guard delivery actions

Keep build, test, packaging, and deployment stages separate enough to apply different trust and credential policies. Gate deployment on a trusted revision, approved artifact, and explicit target. Do not let a pull-request parameter choose a production URL or reuse a validation credential for release.

Make deploy and rollback operations idempotent when practical. If retrying an operation can create duplicate or partial effects, add a state check or human review instead of blindly retrying it. Put approval requirements and the behavior of cancelled or abandoned approvals in the source-controlled delivery contract.

Before changing triggers or delivery behavior, inspect how the consuming controller starts jobs and publishes results. Static Jenkinsfile review does not verify webhook delivery, branch indexing, permissions, status checks, or production deployment.
