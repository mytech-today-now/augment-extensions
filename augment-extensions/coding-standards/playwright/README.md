# Playwright Testing Standards

Practical Playwright Test guidance for TypeScript and JavaScript projects, from reliable selectors to isolated fixtures and CI diagnosis.

## Overview

Use this module when creating or reviewing browser tests, API checks, Playwright configuration, authentication setup, or flaky-test fixes. Inspect the consuming project's package manifest, lockfile, Node version, test scripts, application startup, and supported browsers first. Preserve that project's language and package-manager conventions. This module covers Playwright Test for Node.js; other language bindings have different runners and APIs.

## Key Benefits

- Tests express observable behavior through accessible locators and retrying assertions.
- Fixtures and test data support independent, parallel execution.
- Browser projects reflect the product's actual support policy.
- Authentication, network boundaries, traces, and CI artifacts receive explicit treatment.
- Runnable local examples require no accounts, credentials, or external application.

## Installation

```sh
augx link coding-standards/playwright
augx show module coding-standards/playwright README.md
augx gui
```

In the terminal manager, search `playwright`, `e2e`, `browser-testing`, or `web-first-assertions`. Open the module details to browse the README, individual rules, and example source, or manage its link. Linking supplies static guidance. It does not install Playwright, browsers, or project dependencies, and browsing does not execute examples.

## Usage

1. Establish the project's installed Playwright version and supported Node/browser baseline.
2. Select the smallest useful test boundary and read the matching rule below.
3. Adapt the example to the existing test suite, or copy the entire examples directory to a separate scratch project for a local demonstration.
4. Run the project's type checks and relevant tests. Report the browser projects actually executed and any remaining manual or device checks.

## Contents

| File | Scope |
| --- | --- |
| [Baseline and configuration](rules/01-baseline-and-configuration.md) | Version policy, organization, browser projects, devices, server ownership |
| [Locators and assertions](rules/02-locators-and-assertions.md) | Accessible selectors, auto-waiting, events, assertions, test boundaries |
| [Isolation, fixtures, and design](rules/03-isolation-fixtures-and-design.md) | Contexts, data ownership, teardown, parallelism, page objects |
| [Authentication, network, and API](rules/04-authentication-network-and-api.md) | Protected state, route interception, request contexts, negative cases |
| [CI, debugging, and reliability](rules/05-ci-debugging-and-reliability.md) | Reproducible installs, retries, traces, flake investigation, evidence |
| [Examples guide](examples/README.md) | Prerequisites, runnable TS/JS tests, local server, commands and limits |

The example package contains a loopback-only catalog application, a shared TypeScript fixture, TypeScript UI tests, JavaScript API/UI tests, and a four-project configuration. Its dependency versions are a reproducible demonstration baseline, not a requirement to upgrade another project.

## Version and source policy

Module version: 1.0.0. The example pins `@playwright/test` 1.65.1 and requires Node.js 22 or newer. Check installed-version documentation before adopting newer APIs in an older project. Playwright transforms TypeScript but does not replace a separate compiler check. See the official [TypeScript guide](https://playwright.dev/docs/test-typescript).

Recommendations were checked against official documentation on 2026-11-29. Start with [best practices](https://playwright.dev/docs/best-practices), then the topic references in each rule. Do not infer real-device, accessibility compliance, production, or backend coverage from browser emulation or mocked responses alone.

## Character Count

The recursive, self-inclusive count is 38,966. It includes every file in this directory. `module.json` and `metadata.json` declare the same count; LF line endings keep it stable across checkouts.

## Changelog

See [CHANGELOG.md](CHANGELOG.md). The independent module version is also recorded in [VERSION](VERSION).
