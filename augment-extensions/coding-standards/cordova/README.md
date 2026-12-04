# Apache Cordova Coding Standards

Project-agnostic guidance for building and reviewing Apache Cordova applications that run web code inside a native WebView and use plugins to reach device capabilities.

## Overview

Use this module for Cordova project structure and CLI workflow, platform compatibility, the JavaScript-to-native bridge, lifecycle events, plugins and permissions, WebView trust boundaries, testing, accessibility, diagnostics, release configuration, and signing.

Cordova is a hybrid application framework, not a JavaScript or TypeScript language standard. Pair this module with the consuming project's actual language, framework, UI, security, and native platform guidance. Ionic, Capacitor, browser applications, and native Android or iOS applications have different contracts. Do not apply Cordova plugin or configuration advice to them without checking their own documentation.

Inspect the project's `config.xml`, `package.json`, lockfile, installed platforms, plugins, build scripts, and supported OS matrix first. This module does not assume a Cordova CLI, Node.js, JavaScript, TypeScript, Android, iOS, plugin, WebView, Gradle, Java, Kotlin, or Xcode version.

## Installation

```sh
augx link coding-standards/cordova
augx show coding-standards/cordova
```

## Usage

The canonical module ID is `coding-standards/cordova`. Search terms include Cordova, Apache Cordova, Cordova CLI, `cordova-android`, `cordova-ios`, `cordova-browser`, and Cordova plugins. These aliases resolve to the same module.

```sh
augx search "Apache Cordova"
augx gui
```

In `augx gui`, search `cordova`, `Apache Cordova`, or `coding-standards/cordova` to inspect metadata, read the README, rules, and examples, or manage the link. GUI browsing and linking read static module files. They do not install Cordova, execute examples, build an app, or access a device.

## Contents

1. [Project structure and CLI workflow](rules/01-project-structure-and-cli.md)
2. [Platform compatibility and builds](rules/02-platform-compatibility-and-builds.md)
3. [Bridge events and lifecycle](rules/03-bridge-events-and-lifecycle.md)
4. [Plugin selection and permissions](rules/04-plugin-selection-and-permissions.md)
5. [WebView content security](rules/05-webview-content-security.md)
6. [Testing, accessibility, and diagnostics](rules/06-testing-accessibility-and-diagnostics.md)
7. [Release and signing](rules/07-release-and-signing.md)

The [example guide](examples/README.md) describes a dependency-free lifecycle illustration and a fillable platform verification matrix. Examples are reference material. Review and adapt them to the consuming project; Augx never executes them.

## Version-sensitive snapshot

Sources were checked on **2026-12-04**. These values describe the linked documentation at that date. They are not a support promise or a default for any consuming project:

- Apache Cordova's platform-pinning guide says Cordova CLI 12 and later no longer maintain the old built-in platform version list. `cordova platform add <platform>` fetches the current registry version unless a version is specified. Inspect the installed package versions and lockfiles.
- The Cordova CLI 13.0.0 release notes specify Node.js `>=20.17.0 || >=22.9.0` and record that `cordova serve` was removed. Older tutorials may show commands or flags that a current CLI no longer supports. Check the installed CLI's own help.
- The Android platform guide lists `cordova-android` 15.0.x with Android API levels 24 through 36 and JDK 17. It also lists its Gradle, Android Gradle Plugin, Kotlin, and Build Tools versions. Recheck the table for the exact platform package in the project.
- The iOS platform guide lists the 8.x line with minimum iOS 13.0, Node.js `>=20.17.0`, and Xcode `>=15.0`. The Cordova iOS 8.2.0 release note describes an Xcode 27 deployment target constraint while retaining the minimum on older Xcode versions. Use the current guide and release notes for the installed `cordova-ios` version.

## Primary sources

See [sources.md](sources.md) for Apache Cordova, Android, Apple, and W3C references, including the source-check date. The security rule calls out a difference between the wording in Cordova's security and allow-list pages about default navigation. Do not rely on either page's default summary alone. Inspect the project's effective configuration and test each target platform.

## Character count

The verified recursive character count is 42,298 characters.

## Version

This module is version 1.0.0. See [CHANGELOG.md](CHANGELOG.md) for its initial scope.
