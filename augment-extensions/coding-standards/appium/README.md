# Appium Coding Standards

Project-agnostic guidance for building and maintaining mobile automation with Appium across client languages and platform drivers.

## Overview

Use this module when writing or reviewing Appium tests that create WebDriver sessions against mobile applications or browsers. It covers compatibility checks, setup boundaries, session capabilities and cleanup, resilient locators, synchronization, native and hybrid contexts, gestures, isolation, diagnostics, accessibility, performance, and CI.

Appium is a client-server automation system. The server, client library, selected driver, operating system, SDK, device, and provider have separate versions and responsibilities. The consuming project's support matrix and the current official compatibility documentation remain authoritative. This module does not set a universal version, require a language or test runner, install tooling, or provide device access.

Appium guidance is distinct from Playwright browser testing, Cordova application development, and general WebDriver standards. It applies Appium concepts only when the project uses Appium and the selected driver supports the feature.

## Installation

```sh
augx link coding-standards/appium
augx show coding-standards/appium
```

Linking exposes static guidance. It does not install an Appium server, client library, driver, Android or Apple SDK, emulator, application, device, or device-cloud service.

## Usage

Start with the compatibility rule and identify the exact client, server, driver, platform, and device targets used by the project. Then apply the rules that match the changed test. Confirm capabilities, commands, locators, contexts, gestures, and reset behavior in documentation for the selected client and driver.

```sh
augx search appium
augx show coding-standards/appium
augx gui
```

GUI browsing displays declared module files as text. It does not execute examples or contact an Appium server or device.

## Contents

- [Baseline, compatibility, and setup](rules/01-baseline-and-compatibility.md)
- [Sessions, capabilities, and lifecycle](rules/02-sessions-capabilities-and-lifecycle.md)
- [Locators, waits, and test design](rules/03-locators-waits-and-test-design.md)
- [Native, web, hybrid, and accessibility](rules/04-contexts-gestures-and-accessibility.md)
- [Isolation, test data, and parallel execution](rules/05-isolation-and-parallel-execution.md)
- [Diagnostics, privacy, performance, and CI](rules/06-diagnostics-privacy-performance-and-ci.md)
- [Optional examples and prerequisites](examples/README.md)
- [Authoritative sources](sources.md)

## Compatibility boundary

Appium server releases, client libraries, drivers, platform toolchains, devices, and providers can evolve independently. Verify a complete supported combination before changing a project. The Python client example is optional and does not define the language or version baseline for other consumers.

Sources were checked on **2026-12-26**. The links and dated example pin are review snapshots, not future compatibility guarantees. See [sources.md](sources.md) for authority and checked dates.

## Character count

The verified recursive character count is 38,784 characters.

## Version

This module is version 1.0.0. See [CHANGELOG.md](CHANGELOG.md) for its initial scope.
