# Pipeline Structure and Jenkinsfiles

## Keep the pipeline with the source

For a project using Pipeline as Code, keep the Jenkinsfile in the source repository and review it with application changes. Treat changes to the Jenkinsfile, build scripts, and dependency manifests as executable changes. Require the same review and branch protections that apply to other code capable of affecting build credentials or deployments.

Use stage names that show a meaningful path such as Validate, Build, Test, Package, or Deploy. Give each stage one purpose. Prefer a small, readable Jenkinsfile that calls project scripts over embedding large build programs in Groovy strings.

## Choose Pipeline syntax for the job

Declarative Pipeline supplies a structured form with explicit sections and constrained placement for common behavior. It is a reasonable default for straightforward pipelines that fit those sections. Scripted Pipeline allows more Groovy control flow and can suit workflows that need that flexibility. Neither syntax is correct for every project. Use the form that fits the job and the team's ability to test and maintain it.

Avoid moving a simple sequence into Scripted Pipeline only to compress it. When Scripted Pipeline is justified, keep branching and iteration bounded, keep state small, and document any non-obvious CPS or serialization constraints. Do not put Pipeline steps inside `@NonCPS` methods.

## Make configuration reviewable

Keep shared constants and environment values near the Pipeline or in an approved shared library. Avoid duplicating a long pipeline across branches when a small, explicit condition would preserve the same trust and release behavior.

Parameters are user input. Define a narrow set of values, validate them against an allowlist, and use fixed deployment targets and credentials selected by trusted configuration. A free-form string must not choose an arbitrary agent label, credential ID, shell fragment, URL, or production destination.

Use branch or change-request conditions only with the SCM source that defines the variables. Provider-specific variables and pull-request discovery depend on source plugins and configuration. Document those dependencies rather than treating one provider's behavior as Pipeline core behavior.

## Use conditions and manual gates carefully

Put a condition close to the stage it governs and make the branch or environment rule visible. Keep release and deployment decisions on trusted branches, with approval steps and credentials controlled by the repository's release policy. Do not rely on a hidden UI-only job setting when a source-controlled condition is part of the delivery contract.

Manual `input` steps can pause a build and may require plugin-provided behavior or configured permissions. State who can approve, which environment is affected, and how an abandoned input is handled. Never pass the approval as a substitute for validating the requested artifact or target.

## Keep shell boundaries safe

Pass literal command strings to shell steps when parameters or credentials are involved. Let the shell expand an environment variable only where required, after validation. Do not construct command strings by interpolating untrusted Groovy values. Use fixed arguments, explicit quoting, and tools that accept argument arrays when the project script can do so.

For long scripts, keep them in the consuming repository and invoke the reviewed file. This makes the script independently lintable and reviewable, and avoids turning a Jenkinsfile into an undocumented shell program.
