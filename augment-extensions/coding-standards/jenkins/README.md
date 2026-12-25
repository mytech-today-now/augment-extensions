# Jenkins Pipeline Coding Standards

## Overview

Version 1.0.0 provides project-agnostic guidance for Jenkins Pipeline and Jenkinsfiles. It covers compatibility checks, Pipeline structure, isolated agents, credentials and trust boundaries, shared libraries and plugins, SCM behavior, artifacts, validation, and maintenance.

## Scope

Use this module when creating or reviewing Jenkins Pipeline behavior in a consuming project. The consumer's Jenkins controller, Jenkins LTS or weekly line, Java runtime, agents, operating systems, plugins, tools, repository, and deployment policy remain authoritative.

This is Jenkins guidance, not a general Groovy language module or a general CI/CD module. It does not make arbitrary `.groovy` files Jenkins contexts, prescribe a universal Jenkins or Java version, require a plugin, install tools, configure a controller, or establish a deployment platform.

## Installation

```sh
augx link coding-standards/jenkins
```

## Usage

```sh
augx search Jenkins
augx show coding-standards/jenkins
augx gui
```

Start with the compatibility rule. Then use the rule that matches the Pipeline change. Verify step names and options against the Jenkins version and plugins installed by the consuming controller. Jenkins' built-in Pipeline syntax and step references reflect that controller's installed capabilities.

## Contents

- [Compatibility and project context](rules/01-compatibility-and-project-context.md): Jenkins LTS, Java, agent, plugin, and build-tool baselines.
- [Pipeline structure and Jenkinsfiles](rules/02-pipeline-structure-and-jenkinsfiles.md): Declarative and Scripted choices, stages, configuration, conditions, and parameters.
- [Agents, workspaces, and resources](rules/03-agents-workspaces-and-resources.md): controller isolation, labels, workspaces, cleanup, timeouts, retries, and resource limits.
- [Credentials and trust boundaries](rules/04-credentials-and-trust-boundaries.md): credential scope, shell interpolation, masking limits, sandbox rules, and untrusted changes.
- [Plugins, shared libraries, and configuration](rules/05-plugins-shared-libraries-and-configuration.md): explicit plugin dependencies, library contracts, trust, and optional Configuration as Code.
- [SCM, triggers, and delivery](rules/06-scm-triggers-and-delivery.md): multibranch projects, provider-specific behavior, cancellation, status, and guarded deployment.
- [Tools, artifacts, and provenance](rules/07-tools-artifacts-and-provenance.md): reproducible tools, verified downloads, cache boundaries, artifact metadata, and retention.
- [Validation, diagnostics, and maintenance](rules/08-validation-diagnostics-and-maintenance.md): Pipeline linting, shared-library tests, integration checks, safe diagnostics, and upgrades.
- [Examples](examples/README.md): static Jenkinsfile, shared-library, and placeholder credential examples with prerequisites.
- [Official sources](sources.md): direct Jenkins documentation references checked on 2026-12-24.

## Relationship to other modules

The Go coding-standards module discusses CI/CD for Go applications, including Jenkins as one possible provider. This module covers Jenkins Pipeline behavior for any consuming project. Apply language-specific standards separately when the pipeline builds that language. Neither module claims that a particular Jenkins plugin or service is installed.

## Compatibility and examples

This module does not impose a consumer baseline. Confirm the controller's Jenkins line and Java requirements, the Java version used by each agent process, the project's separate build-tool Java version, required plugin versions, and agent operating system before applying version-sensitive syntax. A dated source review is a snapshot, not a support promise.

Examples are source text. They use placeholder labels and credential IDs, make no external requests, and do not prove that a Jenkins controller can load or run a Pipeline. See the examples README for prerequisites and optional local checks.

## Character count

Character Count: ~37,386 characters. It includes every file under this module, including the manifests, this README, rules, sources, changelog, version, and examples.

## Changelog

See [CHANGELOG.md](CHANGELOG.md).
