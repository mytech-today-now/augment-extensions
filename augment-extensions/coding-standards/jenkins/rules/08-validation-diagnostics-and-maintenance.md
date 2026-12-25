# Validation, Diagnostics, and Maintenance

## Test Pipeline code at several levels

Use the consumer controller's Pipeline linter or equivalent to catch supported syntax errors. A linter uses that controller's Jenkins and plugin installation; an offline parser may not recognize plugin-provided syntax. A syntax check does not prove an agent label exists, a credential is authorized, a step behaves correctly, or a deployment succeeds.

Test shared-library logic separately from Jenkins execution where practical. Use the team's chosen unit or Pipeline test framework only when it is already approved and maintained. Add integration coverage for Jenkins-specific behavior that cannot be established by pure Groovy tests, such as plugin steps, agent selection, or SCM trust configuration.

Examples in this module are static and are not executed by Augx. Do not report a read, parse, or source-level check as a successful Jenkins build.

## Make failures observable and safe

Let failed build and test steps produce a failing build status. Do not catch an error and mark the build successful unless the failure is explicitly classified, reported, and safe to continue. Use stable stage labels and concise messages that identify the revision and failed operation.

Keep console logs useful without printing credentials, full environments, sensitive command arguments, or private files. Record bounded timings, queue delay, agent identity at the permitted level, and tool versions when they help diagnose slow or flaky builds. Use measured evidence before increasing executors, retries, or parallelism.

## Maintain controller and pipeline changes deliberately

Review Jenkins LTS notes, Java support, plugin advisories, and relevant plugin release notes before an upgrade. Test representative jobs with the intended plugin set and agent image. Deploy controller configuration changes through the administrator-owned process and preserve a restore point.

When changing Jenkinsfile behavior, state which branches, pull requests, agents, credentials, artifacts, status checks, and delivery environments are affected. Identify checks not exercised in the current environment. Roll back a failed change by restoring a known-good Jenkinsfile, library revision, plugin set, or controller configuration rather than weakening security to restore a green badge.
