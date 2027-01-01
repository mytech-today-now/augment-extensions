# Augment Extensions Module Catalog

This curated catalog lists the reusable coding standards, domain rules, workflows, and examples maintained in this repository. Use `augx` to link modules into projects and to mirror or export them for supported AI coding tools, as described in the [cross-platform guide](README.md#cross-platform-distribution).

## Quick Start

```bash
# List all modules
augx list

# Show module details
augx show <module-name>

# Link a module to your project
augx link <module-name>
```

Use `augx gui` to search canonical module metadata, inspect guidance and templates, and manage links in the selected project. Jev/TypeSafe operations are available in the separate Decision Workflow menu. Setup previews before installation; offline fixtures and live actions are explicitly distinguished. See [terminal workflows](cli/docs/GUI_CONFIGURATION.md).

## Coding Standards

### Access Control Coding Standards
- **Module**: `coding-standards/access-control`
- **Version**: 1.0.0
- **Character Count**: ~48,524
- **Description**: Cross-language guidance for RBAC, ABAC, ReBAC, policy-as-code, object and tenant access, privilege boundaries, and revocation.
- **Contents**: Authorization foundations, role and attribute models, relationships, policy lifecycle, object checks, privileged actions, caching, revocation, review, and tests.

**Usage**:

```sh
augx search authorization
augx show coding-standards/access-control
augx link coding-standards/access-control
```

### Angular Coding Standards
- **Module**: `coding-standards/angular`
- **Version**: 1.0.0
- **Character Count**: ~47,946
- **Description**: Version-aware Angular application guidance for components, templates, dependency injection, state, forms, HTTP, security, accessibility, testing, and rendering.
- **Contents**: Eight focused rules and static examples for signal-owned state, validated HTTP responses, cancellable searches, and accessible loading and error states. Targets Angular 21 and 22, with API boundaries documented.

**Usage**:

```sh
augx search Angular
augx show coding-standards/angular
augx link coding-standards/angular
```

### Appium Coding Standards
- **Module**: `coding-standards/appium`
- **Version**: 1.0.0
- **Character Count**: ~38,784
- **Description**: Project-agnostic Appium guidance for server and client compatibility, sessions, locators, waits, native and hybrid contexts, isolation, accessibility, diagnostics, and CI.
- **Contents**: Six focused rules, official sources checked on 2026-12-26, static JSON capabilities, and an optional Python Android session example with local prerequisites.

**Usage**:

```sh
augx search Appium
augx show coding-standards/appium
augx link coding-standards/appium
```

### Ansible Coding Standards
- **Module**: `coding-standards/ansible`
- **Version**: 1.0.0
- **Character Count**: ~47,877
- **Description**: Project-agnostic Ansible automation guidance for playbooks, roles, variables, safe execution, secrets, validation, and maintenance.
- **Contents**: Seven focused rules, official documentation checked on 2026-12-20, synchronized metadata, and static `ansible.builtin` examples for a role, inventory, failure handling, and secret references.

Search Ansible, ansible-core, ansible-standards, or ansible playbooks in `augx gui`. The generic manager browses sources and examples as text. No playbook or managed host is contacted by browsing or linking.

**Usage**:

```sh
augx link coding-standards/ansible
augx show coding-standards/ansible README.md
```

### Assembly Coding Standards
- **Module**: `coding-standards/assembly`
- **Version**: 1.0.0
- **Character Count**: ~42,151
- **Description**: Project-agnostic low-level guidance scoped to x86-64 NASM, Linux ELF64, and the System V AMD64 ABI.
- **Contents**: Seven focused rules, synchronized metadata, official references, and offline C interoperability examples with explicit pointer and length contracts.

**Usage**:

```sh
augx search NASM
augx show coding-standards/assembly README.md
augx link coding-standards/assembly
augx gui
```

In `augx gui`, search for Assembly, asm, NASM, or x86-64, then browse `Browse Coding Standards & Tools`. Suffixes such as `.asm`, `.s`, and `.S` add only generic Assembly relevance; consult the module guide before applying any target-specific rule.

### C# Coding Standards
- **Module**: `coding-standards/csharp`
- **Version**: 1.2.0
- **Character Count**: ~49,924
- **Description**: Version-aware C# and .NET guidance for baselines, types, nullability, resource lifetime, async cancellation, LINQ, reliability, security, and testing, with runnable net10.0 and net11.0 examples.
- **Contents**: Eight flat rules, synchronized metadata, changelog, complete net10.0/C# 14 and net11.0/C# 15 examples and a dependency-free behavior harness.

**Usage**:

```sh
augx link coding-standards/csharp
augx show coding-standards/csharp
augx gui
```

Search C#, csharp, C sharp or c-sharp in the terminal manager. C++ remains independently linkable through `coding-standards/cpp`. See the [C# module guide](augment-extensions/coding-standards/csharp/README.md) for example prerequisites, commands and limitations. Static guidance requires no .NET SDK.

### C++ Coding Standards
- **Module**: `coding-standards/cpp`
- **Version**: 1.0.0
- **Character Count**: ~49,844
- **Description**: Version-aware C++ guidance for ownership, APIs, errors, standard-library use, templates, concurrency, builds, testing, security, and performance, with runnable C++17 examples.
- **Contents**: Seven flat rules, synchronized manifests, changelog, and dependency-free C++17 ownership, value/algorithm, and concurrency examples with CMake/CTest validation.

**Usage**:

```bash
augx link coding-standards/cpp
augx show coding-standards/cpp
```

See the [module guide](augment-extensions/coding-standards/cpp/README.md) for prerequisites, validation, and the relationship to the independently linkable C module. Guidance linking does not install tools or run checks.

### HTML Standards
- **Module**: `coding-standards/html`
- **Version**: 1.0.0
- **Character Count**: ~32,477
- **Description**: Comprehensive HTML coding standards for semantic, accessible, and modern web development
- **Contents**:
  - Semantic HTML
  - Accessibility (ARIA, WCAG)
  - Forms and validation
  - SEO best practices
  - Performance optimization

**Usage**:
```bash
augx link coding-standards/html
```

### CSS Standards
- **Module**: `coding-standards/css`
- **Version**: 1.0.0
- **Character Count**: ~30,556
- **Description**: Modern CSS coding standards including CSS Grid, Flexbox, custom properties, and responsive design
- **Contents**:
  - Modern CSS features (Grid, Flexbox, Custom Properties)
  - Responsive design
  - CSS architecture (BEM, SMACSS)
  - Performance optimization
  - Browser compatibility

**Usage**:
```bash
augx link coding-standards/css
```

### JavaScript Standards
- **Module**: `coding-standards/js`
- **Version**: 1.0.0
- **Character Count**: ~101,818
- **Description**: ES6+ JavaScript coding standards including async patterns, DOM manipulation, and modern tooling
- **Contents**:
  - ES6+ features
  - Async patterns (Promises, async/await)
  - DOM manipulation
  - Error handling
  - Performance optimization
  - Modern tooling (ESLint, Prettier)

**Usage**:
```bash
augx link coding-standards/js
```

### HTML/CSS/JavaScript Standards (DEPRECATED)
- **Module**: `coding-standards/html-css-js`
- **Version**: 1.0.0
- **Character Count**: ~165,097
- **Status**: ⚠️ **DEPRECATED** - Use individual modules or the `collections/html-css-js` collection instead
- **Description**: Legacy monolithic module. Replaced by individual HTML, CSS, and JS modules for better flexibility.
- **Migration**: Use `augx link collections/html-css-js` or link individual modules

**Usage** (not recommended):
```bash
augx link coding-standards/html-css-js  # Deprecated
```

### Java Coding Standards
- **Module**: `coding-standards/java`
- **Version**: 1.0.0
- **Character Count**: ~19,105
- **Description**: Version-aware Java development guidance for project structure, language features, APIs, reliability, testing, tooling, and secure coding.
- **Contents**:
  - Project JDK baseline, language and API design
  - Reliability, exceptions, resource management, and concurrency
  - Testing, Maven and Gradle tooling, documentation, and secure coding
  - Illustrative Java 17 immutable request example

**Usage**:
```bash
augx link coding-standards/java
```

### Jenkins Pipeline Coding Standards
- **Module**: `coding-standards/jenkins`
- **Version**: 1.0.0
- **Character Count**: ~37,386
- **Description**: Project-agnostic Jenkins Pipeline standards for secure Jenkinsfiles, agents, shared libraries, artifacts, and delivery.
- **Contents**: Eight focused rules, official Jenkins documentation references checked on 2026-12-24, and static Declarative Pipeline, shared-library, and placeholder credential examples.
- **Baseline policy**: The consuming project defines Jenkins LTS, Java, plugins, agents, operating systems, and toolchains. The module makes no universal support promise and requires no live controller to browse.

**Usage**:
```sh
augx search Jenkins
augx link coding-standards/jenkins
augx show coding-standards/jenkins README.md
```

See the [Jenkins module guide](augment-extensions/coding-standards/jenkins/README.md) for prerequisites, example limits, and source links.

### Kotlin Coding Standards
- **Module**: `coding-standards/kotlin`
- **Version**: 1.0.0
- **Character Count**: 39,081
- **Description**: Project-agnostic Kotlin guidance for baselines, nullability, API and data modeling, collections, errors, structured concurrency, testing, security, performance, and platform boundaries.
- **Contents**: Seven focused rules, synchronized manifests, dated official references, and deterministic examples for validated values, exhaustive state modeling, JVM resource handling, and scoped coroutine aggregation.
- **Baseline policy**: The consuming project's configured compiler, language/API versions, target, dependencies, and platform support remain authoritative. Android, Kotlin/JVM, and Kotlin Multiplatform guidance is conditional.

**Usage**:
```sh
augx search kotlin
augx link coding-standards/kotlin
augx show coding-standards/kotlin README.md
```

See the [Kotlin module guide](augment-extensions/coding-standards/kotlin/README.md) for prerequisites, example commands, and platform limits. Linking supplies static guidance and does not install a Kotlin toolchain.

### Lua Coding Standards
- **Module**: `coding-standards/lua`
- **Version**: 1.0.0
- **Character Count**: 42,892
- **Description**: Project-agnostic standard Lua 5.4 and 5.5 guidance for scope, tables, modules, errors, coroutines, security, embedding, testing, and performance, with separate LuaJIT compatibility notes.
- **Contents**: Eight focused rules, synchronized metadata, official versioned references, and dependency-free examples targeting the Lua 5.4-compatible subset shared with Lua 5.5.
- **Compatibility**: LuaJIT 2.1 is a separate compatibility track; Luau is outside scope. Consumer runtime and build configuration remain authoritative.

**Usage**:
```sh
augx search lua
augx link coding-standards/lua
augx show coding-standards/lua README.md
```

See the [Lua module guide](augment-extensions/coding-standards/lua/README.md) for exact prerequisites and commands. Linking supplies static guidance and does not install or run a Lua runtime.

### Lean Coding Standards
- **Module**: `coding-standards/lean`
- **Version**: 1.0.0
- **Character Count**: 31,870
- **Description**: Project-agnostic Lean 4 guidance for toolchains, Lake projects, declarations, proofs, elaboration, recursion, testing, and soundness, with optional Mathlib-specific practices.
- **Contents**: Seven focused rules, synchronized metadata, current Lean and Mathlib references, and a dependency-free Lake example pinned to Lean 4.37.1.
- **Compatibility**: The consumer's selected Lean toolchain and dependencies remain authoritative. Mathlib-specific practices are clearly separated; linking does not install Lean, Lake, or Mathlib.

**Usage**:
```sh
augx search Lean 4
augx link coding-standards/lean
augx show coding-standards/lean README.md
```

See the [Lean module guide](augment-extensions/coding-standards/lean/README.md) for exact prerequisites and commands. The example uses the standalone Lean toolchain and does not depend on Mathlib.

### MATLAB Coding Standards
- **Module**: coding-standards/matlab
- **Version**: 1.0.0
- **Character Count**: ~41,849
- **Description**: Project-agnostic MATLAB guidance for release baselines, functions, data contracts, numerical correctness, file safety, testing, and measured performance.
- **Contents**: Nine focused rules, MathWorks references checked on 2026-12-20, and built-in-only `.m` examples. MATLAB and GNU Octave are treated as separate implementations.

Search `MATLAB`, `matlab-language`, or `matlab-standards` in `augx gui`. Browsing is static and does not install MATLAB or Octave, execute examples, or activate a license.

**Usage**: augx search MATLAB, augx show coding-standards/matlab, augx link coding-standards/matlab.

### NestJS Coding Standards
- **Module**: `coding-standards/nestjs`
- **Version**: 1.0.0
- **Character Count**: 46,530
- **Description**: Project-agnostic NestJS guidance for modules, dependency injection, request pipelines, validation, security, persistence boundaries, lifecycle, testing, and operations.
- **Contents**: Seven focused rules, synchronized manifests, official NestJS references checked on 2026-12-17, and a static Orders feature with an optional end-to-end test.
- **Compatibility**: The consuming project's supported NestJS, TypeScript, Node.js, package manager, HTTP adapter, deployment, and test stack remain authoritative. Optional integrations are not module dependencies.

**Usage**:
```sh
augx search NestJS
augx show coding-standards/nestjs
augx link coding-standards/nestjs
augx gui
```

Search NestJS, Nest.js, nest-js, or nestjs-standards. Node.js and Next.js remain separate results. The examples are static and require no NestJS installation to browse.

### Next.js Coding Standards
- **Module**: `coding-standards/nextjs`
- **Version**: 1.0.0
- **Character Count**: 47,362 characters
- **Description**: Version-aware Next.js application guidance for routing, server rendering, request security, accessibility, performance, and testing.
- **Contents**: Nine focused rules, synchronized manifests, official Next.js and React references checked on 2026-12-10, and static App Router examples. Consumer toolchains remain authoritative.

**Usage**:

```sh
augx search Next.js
augx show coding-standards/nextjs
augx link coding-standards/nextjs
augx gui
```

The examples are static guidance. Validate them with the consuming project's configured Next.js, React, TypeScript, and runtime versions.

### Node.js Coding Standards
- **Module**: `coding-standards/nodejs`
- **Version**: 1.0.0
- **Character Count**: 38,144 characters
- **Description**: Project-agnostic Node.js runtime and server-side guidance for packages, asynchronous work, process lifecycle, I/O, security, testing, and operations.
- **Contents**:
  - Runtime compatibility, package formats, exports, and dependency management
  - Asynchronous work, event-loop behavior, errors, configuration, and shutdown
  - Filesystem, streams, child processes, safe input handling, testing, diagnostics, and measured performance
  - Official Node.js sources and dependency-free static examples

**Usage**:

```sh
augx search Node.js
augx show coding-standards/nodejs
augx link coding-standards/nodejs
augx gui
```

The examples are static guidance and use only built-in Node.js modules.

### OWASP Secure Coding Standards
- **Module**: `coding-standards/owasp`
- **Version**: 1.0.0
- **Character Count**: ~45,475 characters
- **Description**: Project-agnostic implementation guidance mapped to OWASP Top 10:2025 and version-qualified ASVS 5.0.0 requirements.
- **Contents**: Ten actionable secure coding rules, a complete category coverage map, official source record, and illustrative TypeScript, JavaScript, and Python boundary patterns. The module is static guidance and does not claim certification or security proof.

**Usage**:

```sh
augx search owasp
augx show coding-standards/owasp
augx link coding-standards/owasp
augx gui
```

See the [OWASP coding standards guide](augment-extensions/coding-standards/owasp/README.md) for its boundaries, ASVS review cross-reference, source versions, and validation limits.

### Playwright Testing Standards
- **Module**: `coding-standards/playwright`
- **Version**: 1.0.0
- **Character Count**: 38,966
- **Description**: Project-agnostic Playwright guidance for TypeScript and JavaScript: locators, web-first assertions, fixtures, browser projects, authentication, network/API testing, CI and debugging.
- **Contents**: Five focused rules, synchronized metadata and version, official references, and runnable local TypeScript/JavaScript examples with four browser/device projects.

**Usage**:

```sh
augx link coding-standards/playwright
augx show module coding-standards/playwright README.md
augx gui
```

Search `playwright`, `e2e`, `browser-testing`, or `web-first-assertions` in the terminal manager. See the [Playwright guide](augment-extensions/coding-standards/playwright/README.md) for example prerequisites and coverage boundaries. Linking supplies static guidance and installs no dependencies or browsers.

### Jest Testing Standards
- **Module**: `coding-standards/jest`
- **Version**: 1.0.0
- **Character Count**: 41,565
- **Description**: Version-aware Jest guidance for configuration, behavior tests, async work, mocks, timers, TypeScript, environments, coverage, CI and diagnosis.
- **Contents**: Five focused rules, synchronized metadata, changelog, official references, and isolated JavaScript/TypeScript Jest 30.5.2 examples.

**Usage**:

```sh
augx link coding-standards/jest
augx show module coding-standards/jest README.md
augx gui
```

See the [Jest guide](augment-extensions/coding-standards/jest/README.md) for prerequisites, executable examples and version boundaries. Linking supplies static guidance.

### Swift Coding Standards
- **Module**: `coding-standards/swift`
- **Version**: 1.0.0
- **Character Count**: ~39,759
- **Description**: Project-version-aware Swift guidance for APIs, values, ownership, errors, concurrency, testing, security, and performance across supported platforms.
- **Contents**: Five focused rules, synchronized metadata, changelog, official references, and two dependency-free Swift 6 examples for validated values and actor-isolated cancellation.
- **Platform policy**: Consuming toolchain, language mode, deployment targets, and platforms govern adoption. Apple framework guidance is conditional.

**Usage**:
```bash
augx link coding-standards/swift
augx show coding-standards/swift README.md
```

### Rust Coding Standards
- **Module**: `coding-standards/rust`
- **Version**: 1.0.0
- **Character Count**: ~26,599
- **Description**: Project-agnostic Rust guidance for editions, ownership, APIs, errors, unsafe code, concurrency, testing, tooling, security, and performance.
- **Contents**: Five focused rules, synchronized metadata, changelog, official references, and a dependency-free Cargo example using Rust 2021 with a Rust 1.70 MSRV.
- **Baseline policy**: The consuming project's configured edition, compiler, target, and MSRV remain authoritative.

**Usage**:
```bash
augx link coding-standards/rust
augx show coding-standards/rust README.md
```

### AWS Coding Standards
- **Module**: `coding-standards/aws`
- **Version**: 1.0.0
- **Character Count**: ~35,195
- **Description**: Cross-language AWS guidance for identity, SDK usage, data protection, resilience, infrastructure changes, operations, and cost.
- **Contents**: Six focused rules, synchronized metadata, primary AWS references, a scoped IAM policy, and a static CloudFormation S3 example. AWS is a platform and is not mapped to a source extension.

**Usage**:
```bash
augx link coding-standards/aws
augx show coding-standards/aws README.md
```

### Azure Coding Standards
- **Module**: `coding-standards/azure`
- **Version**: 1.0.0
- **Character Count**: ~42,857
- **Description**: Cross-language Azure guidance for Microsoft Entra identity, Azure RBAC, SDK reliability, data and network protection, resilience, infrastructure changes, observability, and cost.
- **Contents**: Six focused rules, synchronized metadata, current Microsoft Learn references, a scoped Azure RBAC role, and a static ARM storage account example.

Azure is a cloud platform, not a programming language. Pair it with the consuming project's actual language and framework standards. Search Azure, Microsoft Azure, Azure SDK, Azure RBAC, or Azure security in `augx gui`.

**Usage**:
```sh
augx link coding-standards/azure
augx show coding-standards/azure README.md
```

### Data Protection Coding Standards
- **Module**: `coding-standards/data-protection`
- **Version**: 1.0.0
- **Character Count**: ~43,116
- **Description**: Project-agnostic, cross-language guidance for classifying data and protecting it across storage, transit, access, retention, deletion, and logs.
- **Contents**: Seven focused rules for classification and handling, encryption at rest and in transit, key management, tokenization, retention and secure deletion, and logging hygiene. Includes static review examples and source references.

Apply the consuming project's own security policy and supported controls. Search Data Protection, data classification, encryption at rest, or secure deletion in `augx gui`.

**Usage**:
```sh
augx link coding-standards/data-protection
augx show coding-standards/data-protection README.md
```

### Google Cloud Coding Standards
- **Module**: `coding-standards/google-cloud`
- **Version**: 1.0.0
- **Character Count**: ~38,983
- **Description**: Cross-language Google Cloud platform guidance for resource hierarchy, IAM and workload identity, API reliability, data protection, resilience, infrastructure changes, observability, and cost.
- **Contents**: Six focused rules, synchronized metadata, current Google Cloud references, a scoped IAM example, and a private Cloud Storage example. Google Cloud is a platform and has no programming-language mapping.

Search Google Cloud, Google Cloud Services, GCP, or GCS in `augx gui`. GCS is a search alias here; Cloud Storage is only one example service in the broader module.

**Usage**:
```sh
augx link coding-standards/google-cloud
augx show coding-standards/google-cloud README.md
```

### GraphQL Coding Standards
- **Module**: `coding-standards/graphql`
- **Version**: 1.0.0
- **Character Count**: 45,788
- **Description**: Framework-neutral guidance for GraphQL SDL and operation contracts, resolver and request-context boundaries, input coercion, null propagation, execution controls, compatibility, transports, testing, and observability.
- **Contents**: Nine focused rules, dated primary references, and static schema, operation, resolver-boundary, and testing examples. No server framework, runtime dependency, parser, or automatic context mapping is required.

Search GraphQL, graphql-standards, GraphQL schema, SDL, or gql in `augx gui`.

**Usage**:
```sh
augx link coding-standards/graphql
augx show coding-standards/graphql README.md
```

### Haskell Coding Standards
- **Module**: `coding-standards/haskell`
- **Version**: 1.0.0
- **Character Count**: ~39,370
- **Description**: Project-agnostic Haskell guidance for compiler baselines, type-driven APIs, laziness, errors, effects, concurrency, testing, packaging, and maintenance.
- **Compatibility**: The example package uses Haskell 2010 syntax. The consuming project's compiler, language settings, package constraints, targets, and CI remain authoritative.
- **Contents**: Seven focused rules, official Haskell, GHC, Cabal, and Haddock references, and a static Cabal example package.

Search `Haskell`, `Haskell 2010`, or `haskell-standards` in `augx gui`. Browsing displays static files and does not compile or execute examples.

**Usage**:
```sh
augx search Haskell
augx show coding-standards/haskell README.md
augx link coding-standards/haskell
```

### Apache Cordova Coding Standards
- **Module**: `coding-standards/cordova`
- **Version**: 1.0.0
- **Character Count**: ~42,298
- **Description**: Project-agnostic Apache Cordova guidance for CLI workflows, platform compatibility, bridge and lifecycle behavior, plugin permissions, WebView security, testing, and signing.
- **Contents**: Seven focused rules, dated official references, a lifecycle example, and a platform validation matrix. Cordova is a framework and has no programming-language mapping.

Search Apache Cordova, Cordova, cordova-android, cordova-ios, or cordova-browser in `augx gui`. The static examples require no Cordova installation, native SDK, account, or device.

**Usage**:
```sh
augx link coding-standards/cordova
augx show coding-standards/cordova README.md
```

### Dart Coding Standards
- **Module**: `coding-standards/dart`
- **Version**: 1.0.0
- **Character Count**: ~37,902
- **Description**: Project-agnostic Dart guidance for SDK compatibility, types, APIs, collections, asynchronous code, package security, testing, and maintenance.
- **Contents**: Eight focused rules and Dart 3.0-compatible, dependency-free examples for records, validated JSON, streams, and isolates.
- **Baseline policy**: The consuming project's SDK, language version, runtime, dependencies, and platform support remain authoritative.

Search `Dart`, `dart-standards`, `dart-sdk`, `records`, or `isolates` in `augx gui`. Examples require a Dart 3.0 or later SDK and make no network requests.

**Usage**:
```sh
augx search dart
augx show coding-standards/dart README.md
augx link coding-standards/dart
```

### Svelte Coding Standards
- **Module**: `coding-standards/svelte`
- **Version**: 1.0.0
- **Character Count**: ~45,027
- **Description**: Project-agnostic Svelte component guidance for compiler-aware components, runes, accessibility, security, rendering, and testing.
- **Compatibility**: No consumer version is imposed. Static examples use Svelte 5 syntax. SvelteKit and other ecosystem packages remain optional.
- **Contents**: Eight focused rules, official Svelte, OWASP, and W3C sources, and complete static examples for typed component APIs and accessible asynchronous search.

Search Svelte, svelte-standards, svelte-framework, svelte-components, or svelte-runes in augx gui. The module remains separate from JavaScript, TypeScript, React, and SvelteKit choices.

**Usage**:
```sh
augx search Svelte
augx show coding-standards/svelte README.md
augx link coding-standards/svelte
```

### Scala Coding Standards
- **Module**: `coding-standards/scala`
- **Version**: 1.0.0
- **Character Count**: ~43,969
- **Description**: Project-agnostic Scala guidance for version baselines, type-safe APIs, collections, errors, resources, concurrency, testing, security, and maintenance.
- **Compatibility**: Covers Scala 2.13 and Scala 3. The consuming project's pinned compiler, build, runtime, and supported matrix remain authoritative; the examples label version-specific syntax.
- **Contents**: Seven rules, dated official references, a shared Scala 2.13-compatible example, and a separate Scala 3 example.

Search `Scala`, `scala-standards`, `Scala 2.13`, or `Scala 3` in `augx gui`. Browsing is static and does not install a compiler or execute examples.

**Usage**:
```sh
augx search Scala
augx show coding-standards/scala README.md
augx link coding-standards/scala
```

### Flutter Coding Standards
- **Module**: `coding-standards/flutter`
- **Version**: 1.0.0
- **Character Count**: ~51,692
- **Description**: Project-agnostic Flutter framework guidance for widgets, application architecture, adaptive UI, accessibility, platform integration, testing, and performance.
- **Contents**: Ten focused rules for project baselines, widgets, state, layout, forms, asynchronous work, accessibility, performance, platform security, and testing, with static examples.

**Usage**:
```bash
augx link coding-standards/flutter
```

### Fortran Coding Standards
- **Module**: `coding-standards/fortran`
- **Version**: 1.0.0
- **Character Count**: ~38,849
- **Description**: Project-agnostic Fortran guidance for organization, numerical correctness, reliability, interoperability, testing, and performance.
- **Contents**:
  - Language baseline, source form, modules, interfaces, and visibility
  - Kinds, arrays, allocation ownership, floating-point behavior, and reproducibility
  - Input validation, error reporting, and checked file I/O
  - C interoperability, optional parallel models, and measured optimization
  - Testing, compiler diagnostics, reproducible builds, and API documentation
  - Runnable Fortran 2008 examples for array operations and checked input

**Usage**:
```bash
augx link coding-standards/fortran
```

### F# Coding Standards
- **Module**: `coding-standards/fsharp`
- **Version**: 1.0.0
- **Description**: Project-agnostic F# guidance for language and SDK baselines, functional design, state, errors, collections, asynchronous .NET interop, security, and testing.
- **Contents**: Seven flat rules, synchronized manifests, official Microsoft references, and a dependency-free .NET example project.
- **Baseline policy**: The consuming project's SDK, target framework, language version, runtime, packages, and platform support remain authoritative.

**Usage**:
```sh
augx link coding-standards/fsharp
augx show coding-standards/fsharp README.md
```

Search `F#`, `fsharp`, `F sharp`, or `f-sharp` in the terminal manager. See the [F# guide](augment-extensions/coding-standards/fsharp/README.md) for example requirements and supported CLI, GUI, and context-refresh behavior.

### Django Coding Standards
- **Module**: `coding-standards/django`
- **Version**: 1.0.0
- **Character Count**: ~46,660
- **Description**: Django framework guidance for use across projects, covering settings, models, ORM, views, forms, security, async, testing, and deployment.
- **Contents**:
  - Project configuration and routing
  - Models, migrations, and ORM safety and performance
  - Views, forms, templates, uploaded files, and admin
  - Authentication, authorization, CSRF, and secure configuration
  - Async boundaries, caching, background tasks, translations, and time zones
  - Django testing, optional tools, deployment checks, and observability
  - Small app examples with access scoped to the owner, a migration, and tests

**Usage**:

```bash
augx link coding-standards/django
```

### Flask Coding Standards
- **Module**: `coding-standards/flask`
- **Version**: 1.0.0
  - **Character Count**: ~45,997
- **Description**: Project-agnostic Flask framework guidance for application setup, request handling, contexts, security, testing, and WSGI operations.
- **Contents**: Eight focused rules, official Pallets references checked on 2026-12-24, and static examples for a factory, blueprint, Jinja template, and test client. The consuming project's Flask and Python versions, extensions, and deployment model remain authoritative.

Search `Flask`, `flask-standards`, or `flask-framework` in `augx gui`, or link the module directly:

```sh
augx link coding-standards/flask
augx show coding-standards/flask README.md
```

### Spring Framework and Spring Boot Standards
- **Module**: `coding-standards/spring`
- **Version**: 1.0.0
- **Character Count**: ~24,030
- **Description**: Practical Spring Framework and Spring Boot guidance for dependency injection, configuration, web APIs, transactions, testing, security, and operations.
- **Contents**:
  - Dependency injection, bean lifecycle, Boot structure, and configuration
  - MVC and WebFlux choice, web validation, errors, and Spring Security
  - Persistence boundaries, transaction semantics, and Spring testing
  - Production configuration, observability, health, and Actuator exposure
  - Illustrative Spring Boot MVC endpoint using Jakarta Validation

**Usage**:
```bash
augx link coding-standards/spring
```

### Python Coding Standards
- **Module**: `coding-standards/python`
- **Version**: 1.1.0
- **Character Count**: ~116,868
- **Description**: Comprehensive Python coding standards including naming conventions, type hints (PEP 484, 585, 604), and error handling
- **Contents**:
  - Async patterns
  - Best practices
  - Code organization
  - Documentation
  - Error handling
  - Naming conventions
  - Testing
  - Tooling
  - Type hints

**Usage**:
```bash
augx link coding-standards/python
```

### Python ML and AI Coding Standards
- **Module**: `coding-standards/python-ml-ai`
- **Version**: 1.0.0
- **Character Count**: ~44,312
- **Description**: Python guidance for machine learning, data pipelines, model evaluation, LLM inference, operations, security, and privacy.
- **Contents**:
  - Project setup, environment isolation, dependency policy, provenance, and reproducibility limits
  - Array and tensor shapes, axes, dtypes, devices, memory, and data-boundary validation
  - Schema handling, preprocessing, leakage-resistant evaluation, and group or temporal splits
  - Model baselines, training, metrics, uncertainty, experiment records, and profiling
  - LLM inference, context budgets, structured outputs, retrieval, and prompt-injection boundaries
  - Testing, serving contracts, monitoring, drift, privacy, licensing, and artifact security
  - Offline synthetic tabular and fake-client examples with optional dependencies declared

**Usage**:
```bash
augx link coding-standards/python-ml-ai
augx show coding-standards/python-ml-ai README.md
```

### TensorFlow Coding Standards
- **Module**: `coding-standards/tensorflow`
- **Version**: 1.0.0
- **Character Count**: ~41,834
- **Description**: TensorFlow and Keras guidance for framework baselines, tensor contracts, model APIs, `tf.data`, execution, performance, serialization, and artifact safety.
- **Contents**: Seven focused rules, version-aware official references, synchronized manifests, and an optional CPU example using inline synthetic data and a local `.keras` round trip. The example pins TensorFlow 2.16.1; this is not a consumer support promise.

Search TensorFlow, Keras, `tf.data`, or tensorflow-standards in `augx gui`. Static browsing does not install TensorFlow or execute the example. The module complements the separate Python and Python ML and AI guidance.

**Usage**:

```sh
augx link coding-standards/tensorflow
augx show coding-standards/tensorflow README.md
```

### SQL Coding Standards
- **Module**: `coding-standards/sql`
- **Version**: 1.0.0
- **Character Count**: ~48,896
- **Description**: Project-agnostic SQL guidance for dialect-aware query construction, secure parameter binding, schema changes, performance, transactions, and testing across PostgreSQL, MySQL/MariaDB, SQL Server, SQLite, and Oracle.
- **Contents**: Nine flat rules, synchronized metadata, official vendor references, and static query, parameter binding, migration, and dialect examples. This complements `domain-rules/database`, which covers broader database design and data-system topics.

**Usage**:

```sh
augx link coding-standards/sql
augx show coding-standards/sql
augx gui
```

Search SQL or a dialect name in the terminal manager. Linking this module supplies static language guidance and does not require or connect to a database.

### Terraform Coding Standards
- **Module**: `coding-standards/terraform`
- **Version**: 1.0.0
- **Character Count**: 43,340
- **Description**: Provider-neutral Terraform and HCL guidance for module design, versions, state and secrets, reviewed plans, safe refactoring, testing, and operations.
- **Contents**: Six focused rules, dated HashiCorp references, synchronized manifests, and static provider-free examples. Terraform is not a cloud provider or application programming language.

Search Terraform, HashiCorp Terraform, HCL, or terraform-standards in `augx gui`. Automatic context recognizes .tf, .tfvars, .tf.json, and .tfvars.json paths when this module is linked. Ordinary JSON files do not identify Terraform. Browsing examples does not execute Terraform or contact a provider.

**Usage**:

```sh
augx link coding-standards/terraform
augx show coding-standards/terraform README.md
```

### React Patterns
- **Module**: `coding-standards/react`
- **Version**: 1.0.0
- **Character Count**: ~32,000
- **Description**: Modern React patterns including component design, hooks, and state management best practices
- **Contents**:
  - Component patterns
  - Hooks best practices
  - Performance
  - State management
  - Typescript react

**Usage**:
```bash
augx link coding-standards/react
```

### React Native Testing Library Standards
- **Module**: `coding-standards/react-native-testing-library`
- **Version**: 1.0.0
- **Character Count**: 39,555
- **Description**: Project-agnostic, version-aware guidance for RNTL setup, queries, interactions, async behavior, accessibility assertions, and component-test boundaries.
- **Contents**: Eight focused rules, synchronized metadata, dated first-party references, and synthetic component-test examples.

```bash
augx search RNTL
augx link coding-standards/react-native-testing-library
augx show coding-standards/react-native-testing-library README.md
```

See the [React Native Testing Library guide](augment-extensions/coding-standards/react-native-testing-library/README.md) for its compatibility snapshot and usage boundaries.

### TypeScript Standards
- **Module**: `coding-standards/typescript`
- **Version**: 2.1.0
- **Character Count**: 77,076 characters
- **Description**: Project-agnostic TypeScript guidance for type semantics, runtime boundaries, compiler configuration, APIs, and testing.
- **Contents**:
  - Nine topic-focused rules and official TypeScript references
  - Dependency-free type-system and runtime-boundary examples
  - Optional TypeScript project-reference example

**Usage**:
```bash
augx link coding-standards/typescript
```

### Vue Coding Standards
- **Module**: `coding-standards/vue`
- **Version**: 1.0.0
- **Character Count**: 40,919 characters
- **Description**: Project-agnostic Vue framework guidance for SFCs, state tracking, component contracts, accessibility, security, rendering, and testing.
- **Contents**: Eight focused rules, official Vue and W3C references, and static component, lifecycle-aware composable, and accessible form examples. Consumer versions and optional ecosystem tools remain project-specific.

**Usage**:
```sh
augx search Vue
augx show coding-standards/vue
augx link coding-standards/vue
augx gui
```

### PHP Coding Standards
- **Module**: `coding-standards/php`
- **Version**: 1.0.0
- **Character Count**: ~186,539
- **Description**: Comprehensive PHP coding standards following PSR standards and modern PHP best practices across various project types including web applications, APIs, CLI tools, CMS integrations, e-commerce systems, and legacy migrations
- **Contents**:
  - PSR standards (PSR-1, PSR-12, PSR-4, PSR-7, PSR-11)
  - Naming conventions
  - Type declarations
  - Error handling
  - Security (OWASP guidelines)
  - Performance optimization
  - Testing standards
  - Documentation (PHPDoc)
  - Code quality tools
  - Category configuration
  - Web applications
  - API development
  - CLI tools
  - CMS integration (WordPress, Drupal)
  - E-commerce (WooCommerce)
  - Legacy migration

**Usage**:
```bash
augx link coding-standards/php
```

### Perl Coding Standards
- **Module**: `coding-standards/perl`
- **Version**: 1.0.0
- **Character Count**: 9,217
- **Description**: Project-agnostic Perl guidance for naming, formatting, modules, errors, security, testing, and tooling across Perl 5 codebases.
- **Contents**:
  - Project layout, naming, formatting, and documentation
  - Modern language features and regular expressions
  - Error handling, security, testing, and performance
  - Perl developer tooling

**Usage**:
```bash
augx link coding-standards/perl
```

### Ruby Coding Standards
- **Module**: `coding-standards/ruby`
- **Version**: 1.0.0
- **Character Count**: 49,421
- **Description**: Project-agnostic Ruby guidance for compatibility, idiomatic code, APIs, errors, security, concurrency, testing, tooling, and performance.
- **Contents**:
  - Ruby version baselines, code organization, naming, and formatting
  - Object design, collections, blocks, exceptions, and public gem APIs
  - Testing, optional tooling, concurrency, security, resource lifecycle, performance, and observability
  - Dependency-free examples using Ruby standard libraries

**Usage**:
```bash
augx search ruby
augx show coding-standards/ruby README.md
augx link coding-standards/ruby
```

### R Coding Standards
- **Module**: `coding-standards/r`
- **Version**: 1.0.0
- **Character Count**: ~41,035
- **Description**: Project-agnostic R guidance for data, functions, packages, testing, reproducibility, security, and performance.
- **Contents**:
  - Eight focused base R rules covering the language, data, APIs, conditions, packages, tests, imports, and security
  - Six offline base R examples for validation, data import, closures, conditions, reproducibility, and measurement
  - Dated R Core and optional tidyverse references, with no imposed minimum R version

Search `r-language`, `base-r`, or `r-standards` in `augx gui`. Link `coding-standards/r`; the GUI browses the module as static text and does not execute R code or install a runtime.

**Usage**:
```bash
augx search r-language
augx show coding-standards/r README.md
augx link coding-standards/r
```

### Rails Coding Standards
- **Module**: `coding-standards/rails`
- **Version**: 1.0.0
- **Character Count**: 49,931
- **Description**: Project-agnostic Rails guidance for application structure, routing, controllers, Active Record, views, security, testing, optional components, operations, and maintenance.
- **Contents**:
  - Rails structure, compatibility, routing, controller and request boundaries
  - Active Record queries, migrations, transactions, and data integrity
  - Views, safe rendering, authentication boundaries, and security
  - Testing, optional Rails components, performance, operations, and maintenance
  - Static examples and dated official Rails documentation references

Search `Rails`, `rails-standards`, or `active-record`; Ruby language guidance remains in `coding-standards/ruby`. Link the Rails module with `augx link coding-standards/rails`.

**Usage**:
```bash
augx search Rails
augx show coding-standards/rails README.md
augx link coding-standards/rails
```

### Go Coding Standards
- **Module**: `coding-standards/go`
- **Version**: 1.0.0
- **Character Count**: ~270,991
- **Description**: Comprehensive Go coding standards for professional, maintainable, and idiomatic Go code across web services, microservices, CLI tools, cloud-native applications, distributed systems, DevOps tooling, and API development
- **Contents**:
  - Universal rules (naming conventions, error handling, concurrency, testing, code organization, documentation, performance)
  - Category-specific rules for 7 project types
  - AI prompt templates for code generation
  - Production-ready code examples
  - Configuration schema (.augment/go-config.json)
  - Static analysis integration (golangci-lint, staticcheck, govet, gosec)
  - Testing patterns and best practices
  - **Categories**:
    - Web Services (HTTP servers, middleware, routing, graceful shutdown)
    - Microservices (gRPC, service discovery, distributed tracing, metrics)
    - CLI Tools (Cobra, Viper, cross-platform compatibility)
    - Cloud-Native (Kubernetes operators, cloud SDKs, 12-factor apps)
    - Distributed Systems (consensus, event sourcing, CQRS, message queues)
    - DevOps Tooling (infrastructure automation, CI/CD, monitoring)
    - API Development (REST, GraphQL, versioning, authentication)

**Usage**:
```bash
augx link coding-standards/go
```

**Configuration** (`.augment/go-config.json`):
```json
{
  "categories": ["web"],
  "rules": {
    "enabled": true,
    "severity": "error"
  },
  "staticAnalysis": {
    "golangci-lint": true,
    "staticcheck": true,
    "govet": true,
    "gosec": true
  }
}
```

**Documentation**:
- [Module README](coding-standards/go/README.md)
- [Configuration Guide](coding-standards/go/docs/CONFIGURATION.md)
- [Category Details](coding-standards/go/docs/CATEGORIES.md)
- [Troubleshooting](coding-standards/go/docs/TROUBLESHOOTING.md)

### PowerShell Coding Standards
- **Module**: `coding-standards/powershell`
- **Version**: 1.1.0
- **Character Count**: 172,721
- **Description**: Comprehensive PowerShell coding standards for professional, maintainable, and secure PowerShell code across automation, modules, DSC, cloud orchestration, administrative tools, cross-platform scripts, and legacy migrations
- **Contents**:
  - Universal standards (naming, error handling, security, performance, testing)
  - Configuration schema documentation (.augment/powershell-config.json)
  - Automation scripts (scheduled tasks, event-driven automation)
  - PowerShell modules and advanced functions
  - Desired State Configuration (DSC)
  - Cloud orchestration (Azure, AWS)
  - Administrative tools (Active Directory, Exchange, SQL Server)
  - Cross-platform scripts (PowerShell Core compatibility)
  - Legacy migrations (Windows PowerShell to PowerShell Core)
  - Category configuration system
  - PSScriptAnalyzer integration
  - Pester 6 guidance for test discovery, setup, isolation, assertions, mocks, CI, and version migration
  - Offline Pester examples for HTTP-boundary mocks, invalid input, and provider failures

**Usage**:
```bash
augx link coding-standards/powershell
```

**Configuration** (`.augment/powershell-config.json`):
```json
{
  "powershell_categories": ["automation", "modules", "cloud"],
  "powershell_version": "7.4",
  "strict_mode": true,
  "static_analysis": {
    "tool": "PSScriptAnalyzer",
    "severity": "Warning"
  },
  "testing": {
    "framework": "Pester",
    "version": "6.x"
  }
}
```

### Bash Coding Standards
- **Module**: `coding-standards/bash`
- **Version**: 1.0.0
- **Character Count**: ~TBD
- **Description**: Comprehensive Bash coding standards for professional, maintainable, and secure Bash scripts across automation, CI/CD, CLI tools, configuration, data processing, system administration, and cross-platform development
- **Contents**:
  - Universal standards (shebang, strict mode, quoting, error handling, logging)
  - Naming conventions (variables, constants, functions)
  - Error handling (set -euo pipefail, traps, exit codes)
  - Security practices (input sanitization, injection prevention, privilege checks)
  - Performance optimization (subshells, loops, pipes)
  - Testing guidelines (Bats, shunit2 integration)
  - Automation scripts (idempotency, dry-run mode, task scheduling)
  - CI/CD pipelines (environment validation, secret management, debugging)
  - CLI tools (getopts, help output, exit status)
  - Configuration files (sourcing, conditional loading, no side effects)
  - Data processing (stream processing, awk/sed/grep patterns)
  - System administration (privilege checks, service control, logging)
  - Cross-platform (OS detection, portable commands, path handling)
  - Category configuration system
  - shellcheck integration
  - Bats testing framework

**Usage**:
```bash
augx link coding-standards/bash
```

**Configuration** (`.augment/bash-config.json`):
```json
{
  "bash_categories": ["automation", "cicd"],
  "bash_version": "4.0",
  "strict_mode": true,
  "static_analysis": {
    "tool": "shellcheck",
    "severity": "warning"
  },
  "testing": {
    "framework": "bats",
    "version": "1.x"
  },
  "posix_compliance": false
}
```

## Writing Standards

### Screenplay Writing Standards
- **Module**: `writing-standards/screenplay`
- **Version**: 1.0.0
- **Character Count**: ~163,500
- **Description**: Comprehensive screenplay writing and crafting standards for AI-driven content creation across AAA Hollywood films, independent films, TV series, web content, news broadcasts, commercials, streaming content, and live TV productions
- **Contents**:
  - Universal formatting (AMPAS standards)
  - Narrative structures (Field, Snyder, Campbell)
  - Character development and arcs
  - Dialogue writing and subtext
  - Screen continuity (180-degree rule, match cuts)
  - Pacing and timing
  - Diversity and inclusion
  - AAA Hollywood films
  - Independent films
  - TV series (episodic/serialized)
  - Web content (YouTube, TikTok, social media)
  - News broadcasts (SPJ Code of Ethics)
  - Commercials (15/30/60 second formats)
  - Streaming content (Netflix, Amazon, Disney+)
  - Live TV productions
  - Fountain format support
  - Export to Final Draft, PDF, HTML

**Usage**:
```bash
augx link writing-standards/screenplay
```

**File Organization**:
- Automatically creates `screenplays/` directory in repository root
- Projects named from OpenSpec spec or Beads epic (with timestamp fallback)
- All screenplay files organized in project subdirectories
- Preserved during cleanup operations (tracked in git)

**Configuration** (`.augment/screenplay-config.json`):
```json
{
  "categories": ["aaa-hollywood-films", "tv-series"],
  "universalRules": true,
  "fountainFormat": true,
  "exportFormats": ["fdx", "pdf"],
  "fileOrganization": {
    "rootDir": "screenplays",
    "conflictResolution": "append-number",
    "autoCreateDirectories": true
  }
}
```

## Collections

Collections bundle multiple related modules together for easier installation.

### HTML/CSS/JS Frontend Collection
- **Collection**: `collections/html-css-js`
- **Version**: 1.0.0
- **Description**: Complete frontend development standards bundle including HTML, CSS, and JavaScript modules
- **Included Modules**:
  - `coding-standards/html` (v1.0.0) - HTML standards
  - `coding-standards/css` (v1.0.0) - CSS standards
  - `coding-standards/js` (v1.0.0) - JavaScript standards
- **Total Character Count**: ~6,801,660
- **Backward Compatibility**: Replaces the deprecated `coding-standards/html-css-js` module

**Usage**:
```bash
augx link collections/html-css-js
```

**Or link individual modules**:
```bash
augx link coding-standards/html
augx link coding-standards/css
augx link coding-standards/js
```

## Domain Rules

### Access Control and Authorization Guidance
- **Module**: `domain-rules/access-control`
- **Version**: 1.0.0
- **Character Count**: 46,824
- **Description**: Project-agnostic guidance for authorization policy design, threat modeling, zero-trust access, session and token security, enforcement, testing, and operations.
- **Contents**:
  - Six numbered rules for authorization foundations, threat modeling, zero-trust patterns, session lifecycle, token binding, and enforcement operations
  - Dated primary sources from OWASP, NIST, IETF RFCs, and USENIX
  - Synthetic multi-tenant threat notes, a policy decision table, and an authorization test matrix

**Usage**:
```bash
augx search authorization
augx show domain-rules/access-control
augx link domain-rules/access-control
augx gui
```

See the [Access Control and Authorization guide](augment-extensions/domain-rules/access-control/README.md) for scope, examples, sources, and limitations. Use it with broad security, API, and database guidance where those boundaries apply.

### Visual Design System
- **Module**: `visual-design`
- **Version**: 1.1.0
- **Character Count**: ~420,099
- **Description**: Design guidance, vendor palettes, source-based web-page style references, and responsive validation for interfaces across web, mobile, desktop, print, film, and image generation.
- **Contents**:
  - Indexed design rules, progressive guidelines, and task skills
  - Basic, intermediate, and advanced guidance for general design, color, typography, and layout
  - Responsive validation from 256 through 7680 CSS pixels with breakpoint neighbors and orientation cases
  - Existing vendor style selection and domain design references
  - A separate typed catalog for all 41 Provider Hub CSS web-page style IDs

**Usage**:
```bash
augx link visual-design
augx show visual-design rules/index.md
```

### API Design Guidelines
- **Module**: `domain-rules/api-design`
- **Version**: 1.0.0
- **Character Count**: ~35,000
- **Description**: Comprehensive API design guidelines including REST, GraphQL, versioning, and best practices
- **Contents**:
  - Authentication
  - Documentation
  - Error handling
  - Graphql api
  - Rest api
  - Versioning

**Usage**:
```bash
augx link domain-rules/api-design
```

### AI Development
- **Module**: `domain-rules/ai-development`
- **Version**: 1.0.0
- **Character Count**: ~49,843
- **Description**: Cross-language guidance for RAG architecture, Hugging Face model workflows, embeddings, fine-tuning, inference, evaluation, and safe AI systems.
- **Contents**:
  - Data loading, chunking, embeddings, vector indexes, retrieval, citations, and grounded generation
  - Transformers, Datasets, Tokenizers, Accelerate, PEFT, LoRA, QLoRA, Diffusers, and Hub model cards
  - Fine-tuning, inference, evaluation, privacy, prompt injection, testing, and operations
  - Offline standard-library Python RAG reference with tests and evaluation fixtures

**Usage**:
```bash
augx link domain-rules/ai-development
augx search "hugging face"
```

See the [AI Development guide](augment-extensions/domain-rules/ai-development/README.md) for baselines, limitations, and primary references.

### Database Design Guidelines
- **Module**: `domain-rules/database`
- **Version**: 1.0.0
- **Character Count**: ~449,449
- **Description**: Comprehensive database design guidelines including schema design, normalization, indexing, and best practices
- **Contents**:
  - Flat databases
  - Nosql databases
  - Nosql document stores
  - Nosql graph databases
  - Nosql key value stores
  - Performance optimization
  - Relational databases
  - Relational indexing
  - Relational query optimization
  - Relational schema design
  - Relational transactions
  - Security standards
  - Universal best practices
  - Vector databases
  - Vector embeddings
  - Vector indexing

**Usage**:
```bash
augx link domain-rules/database
```

### Privacy Engineering and Data Protection
- **Module**: `domain-rules/data-protection`
- **Version**: 1.0.0
- **Character Count**: ~40,313
- **Description**: Project-agnostic privacy engineering and data-governance guidance for purpose, data flows, minimization, personal-data handling, retention, third-party and cross-border review, rights workflows, breach readiness, and evidence.
- **Contents**:
  - Seven lifecycle rules for privacy by design, inventories, minimization, classification, access, retention, sharing, rights workflows, incidents, and governance
  - Dated official legal, regulator, framework, and technical sources with scoped status and applicability notes
  - Static fictional examples with synthetic identifiers and no executable actions

**Usage**:
```sh
augx search privacy engineering
augx show domain-rules/data-protection
augx link domain-rules/data-protection
augx gui
```

The module complements [`coding-standards/data-protection`](augment-extensions/coding-standards/data-protection/README.md), `domain-rules/security`, and `domain-rules/database`. It covers privacy purpose and governance without setting legal requirements, retention durations, or incident deadlines for consuming projects.

### OWASP ASVS Review Guidance
- **Module**: `domain-rules/owasp-asvs`
- **Version**: 1.0.0
- **Character Count**: ~34,982
- **Description**: Project-agnostic guidance for scoped, evidence-based application security reviews using version-qualified OWASP ASVS references.
- **Contents**:
  - Scope the review, select a stable release and verification level, and record applicability decisions
  - Map version-qualified expectations to evidence with explicit verified, needs-evidence, not-applicable, and not-reviewed outcomes
  - Use a v5.0.0 chapter navigation map, synthetic worksheets, and actionable finding records without asserting compliance

**Usage**:
```sh
augx search ASVS
augx show domain-rules/owasp-asvs
augx link domain-rules/owasp-asvs
augx gui
```

See the [OWASP ASVS review guide](augment-extensions/domain-rules/owasp-asvs/README.md) for the current checked stable-release record, sources, and review limits.

### MongoDB Guidance
- **Module**: `domain-rules/mongodb`
- **Version**: 1.0.0
- **Character Count**: ~45,836
- **Description**: Project-agnostic MongoDB Server guidance for BSON modeling, schema validation, queries, indexes, concurrency, security, migrations, topology, recovery, and operations.
- **Contents**:
  - Eight focused rules for BSON and document design, validators, queries, indexes, transactions, concerns, security, topology, backup, recovery, and diagnostics
  - Static mongosh-style examples and migration checklists with fictional identifiers and explicit state-change cautions
  - Official MongoDB Server and Atlas references checked 2026-12-19, with separate compatibility boundaries for other products

**Usage**:
```bash
augx search MongoDB
augx search mongosh
augx show domain-rules/mongodb
augx link domain-rules/mongodb
augx gui
```

See the [MongoDB guidance](augment-extensions/domain-rules/mongodb/README.md) for scope, examples, references, and validation limits.

### PostgreSQL Guidance
- **Module**: `domain-rules/postgresql`
- **Version**: 1.0.0
- **Character Count**: ~48,858
- **Description**: Project-agnostic PostgreSQL guidance for version-aware schema design, security, concurrency, query planning, migrations, connections, recovery, and operations.
- **Contents**:
  - Nine focused rules for PostgreSQL types, roles and row security, MVCC and locking, query plans and vacuum, connection behavior, migrations, recovery, PostgreSQL features, and diagnostics
  - Static SQL and rollout examples with fictional identifiers and explicit operational cautions
  - Official PostgreSQL references checked 2026-12-17, with version-aware adoption guidance

**Usage**:
```bash
augx search PostgreSQL
augx search Postgres
augx show domain-rules/postgresql
augx link domain-rules/postgresql
augx gui
```

See the [PostgreSQL guidance](augment-extensions/domain-rules/postgresql/README.md) for scope, examples, and version limits.

### Redis Guidance
- **Module**: `domain-rules/redis`
- **Version**: 1.0.0
- **Character Count**: ~49,919
- **Description**: Project-agnostic Redis Open Source guidance for data modeling, expiry, atomicity, clients, security, persistence, topology, and operations.
- **Contents**:
  - Nine focused rules for key design, TTLs, eviction, concurrency, client behavior, security, persistence, topology, common patterns, and observability
  - Nested static command, Lua, and ACL examples using fictional data with explicit state-change warnings
  - Official Redis references checked 2026-12-17, with product, version, and topology limits

**Usage**:
```bash
augx search Redis
augx search redis-cache
augx show domain-rules/redis
augx link domain-rules/redis
augx gui
```

See the [Redis guidance](augment-extensions/domain-rules/redis/README.md) for scope, examples, and version limits.

### Docker and Compose Guidance
- **Module**: `domain-rules/docker`
- **Version**: 1.0.0
- **Character Count**: ~34,653
- **Description**: Project-agnostic Dockerfile, image build, runtime security, process lifecycle, and Docker Compose guidance scoped to the consuming project's configured versions and platform.
- **Contents**:
  - Six focused rules for Dockerfile baselines, context and cache, image trust, runtime behavior, Compose state, validation, and operations
  - Static Dockerfile, dockerignore, Compose, and development override examples
  - Current official Docker documentation references and explicit daemon, registry, and platform limits

**Usage**:
```bash
augx search Dockerfile
augx show domain-rules/docker
augx link domain-rules/docker
augx gui
```

See the [Docker and Compose guide](augment-extensions/domain-rules/docker/README.md) for supported version boundaries and example prerequisites.

### Elasticsearch Guidance
- **Module**: `domain-rules/elasticsearch`
- **Version**: 1.0.0
- **Character Count**: ~59,145
- **Description**: Project-agnostic Elasticsearch guidance for document modeling, text analysis, mappings, indices, data streams, Query DSL, indexing, security, migrations, reliability, and operations.
- **Contents**:
  - Ten focused rules for version and product boundaries, document models, analysis, mapping changes, index lifecycle, queries, pagination, writes, shards, security, migrations, recovery, and monitoring
  - Static REST API and migration review examples, including explicitly optional vector and hybrid search
  - Official Elastic source list checked 2026-12-25 with dated version context and compatibility limits

**Usage**:
```bash
augx search Elasticsearch
augx show domain-rules/elasticsearch
augx link domain-rules/elasticsearch
augx gui
```

See the [Elasticsearch guidance](augment-extensions/domain-rules/elasticsearch/README.md) for scope, examples, and source update policy.

### Kubernetes Guidance
- **Module**: `domain-rules/kubernetes`
- **Version**: 1.0.0
- **Character Count**: ~41,003
- **Description**: Project-agnostic guidance for Kubernetes APIs, workloads, networking, security, storage, validation, and operations, scoped to the consuming project's cluster versions and policies.
- **Contents**:
  - Nine focused rules for API and manifest baselines, controllers, rollouts, probes, resources, scheduling, scaling, networking, identity, security, storage, validation, and operations
  - Static YAML examples for a Deployment, Service, service account, disruption budget, and NetworkPolicy
  - Dated official Kubernetes, Helm, and Kustomize references with explicit cluster and tool boundaries

**Usage**:
```bash
augx search Kubernetes
augx show domain-rules/kubernetes
augx link domain-rules/kubernetes
augx gui
```

See the [Kubernetes guidance](augment-extensions/domain-rules/kubernetes/README.md) for version scope, examples, and validation limits.

### Model Context Protocol (MCP) Guidelines
- **Module**: `domain-rules/mcp`
- **Version**: 1.0.0
- **Character Count**: ~219,130
- **Description**: Comprehensive guidelines for designing and implementing Model Context Protocol systems including token-based, state-based, vector-based, hybrid, graph-augmented, and compressed MCP
- **Contents**:
  - Universal rules (context optimization, error handling, security, monitoring, testing, documentation)
  - Token-based MCP (compression, chunking, budgeting)
  - State-based MCP (persistence, state machines, concurrency)
  - Vector-based MCP (RAG, embeddings, semantic search)
  - Hybrid MCP (multi-memory coordination, context orchestration)
  - Graph-augmented MCP (knowledge graphs, entity relationships, graph traversal)
  - Compressed MCP (multi-stage compression, mobile optimization)
  - Configuration system (JSON schema, validation, override semantics)
  - Testing framework (unit, integration, synthetic testing)
  - 6 complete implementation examples with code

**Usage**:
```bash
augx link domain-rules/mcp
```

### Security Guidelines
- **Module**: `domain-rules/security`
- **Version**: 1.0.0
- **Character Count**: ~38,000
- **Description**: Comprehensive security guidelines including OWASP best practices, authentication, encryption, and secure coding
- **Contents**:
  - Authentication security
  - Encryption
  - Input validation
  - Owasp top 10
  - Secure coding
  - Web security

**Usage**:
```bash
augx link domain-rules/security
```

### SEO Guidance
- **Module**: `domain-rules/seo`
- **Version**: 1.0.0
- **Character Count**: ~36,901
- **Description**: Project-agnostic guidance for useful search content, crawlability, indexing, canonicalization, structured data, rendering, and evidence-based SEO verification.
- **Contents**:
  - Eight focused rules for scope, intent, crawl and index controls, canonical URLs, structured data, rendering, local and regional search, and measurement
  - Three static examples with fictional values and reserved `.invalid` URLs
  - Official Google Search Central references checked 2026-12-18, with explicit platform limits and no outcome guarantees

**Usage**:
```bash
augx search SEO
augx show domain-rules/seo
augx link domain-rules/seo
augx gui
```

See the [SEO Guidance module](augment-extensions/domain-rules/seo/README.md) for scope, examples, and source update policy.

### SEO, Sales, and Marketing Content Standards
- **Module**: `domain-rules/seo-sales-marketing`
- **Version**: 1.0.0
- **Character Count**: ~288,256
- **Description**: Comprehensive marketing and sales content standards for AI-driven content creation including SEO optimization, social media marketing, email campaigns, PPC advertising, content marketing, and direct sales
- **Status**: Legacy combined module. For current SEO guidance use SEO Guidance; for new marketing or sales work use Marketing Standards or Sales Standards.
- **Contents**:
  - Universal marketing standards (audience targeting, messaging frameworks, metrics)
  - Brand consistency (voice, colors, logos, typography)
  - Asset management (programmatic handling of colors, logos, fonts, media)
  - Legal compliance (FTC, CAN-SPAM, GDPR, WCAG)
  - Conversion optimization (CTAs, A/B testing, funnel optimization)
  - SEO optimization (keyword research, on-page SEO, technical SEO, schema markup)
  - Content marketing (blog posts, long-form content, case studies, storytelling)
  - Social media marketing (platform-specific strategies, engagement, influencer marketing)
  - Email marketing (campaigns, automation, segmentation, deliverability)
  - PPC advertising (Google Ads, Facebook Ads, bidding strategies, ad copy)
  - Affiliate and influencer marketing (partnerships, tracking, compliance)
  - Direct sales (sales copy, objection handling, closing techniques)
  - 8 complete examples (SEO blog post, social media campaign, email newsletter, landing page, PPC ads, brand kit, campaign brief, content calendar)
  - 5 JSON schemas for validation (brand kit, color palette, campaign brief, content template, asset inventory)

**Usage**:
```bash
augx link domain-rules/seo-sales-marketing
```

### Marketing Standards
- **Module**: `domain-rules/marketing`
- **Version**: 1.0.0
- **Character Count**: 49,890
- **Description**: Marketing-only guidance for brand positioning, SEO, content, social, email, paid media, conversion optimization, analytics, asset management, and compliance. Sales guidance is out of scope.
- **Contents**:
  - Universal marketing principles, audience research, message frameworks, evidence, and consent
  - Brand voice, positioning, and message architecture
  - SEO, technical discovery, content strategy, social, and email
  - Paid media specifications, conversion optimization, and analytics
  - Legal compliance, accessibility, and campaign asset management
  - 6 reusable examples, including a brand-kit JSON schema

**Usage**:
```bash
augx search marketing
augx link domain-rules/marketing
```

**Scope**: Marketing only; direct sales copy and sales-process guidance are out of scope.

### Sales Standards
- **Module**: `domain-rules/sales`
- **Version**: 1.0.0
- **Character Count**: 49,850
- **Description**: Sales-only guidance for discovery, qualification, needs analysis, solution selling, objections, negotiation, closing, account management, CRM operations, metrics, forecasting, and ethical conduct. Marketing guidance is out of scope.
- **Contents**:
  - Universal standards and adaptable sales stages
  - Discovery, qualification, needs analysis, and solution fit
  - Objection handling, negotiation, proposals, demos, and closing
  - Account management, CRM hygiene, pipeline management, and forecasting
  - Ethics, privacy, compliance boundaries, and professional conduct
  - 6 practical scripts, checklists, templates, and a JSON process schema

**Usage**:
```bash
augx link domain-rules/sales
```

### Pricing Standards
- **Module**: `domain-rules/pricing`
- **Version**: 1.0.0
- **Character Count**: 49,911
- **Description**: Pricing-only guidance for strategy, models, value metrics, packaging, price comparisons, discounts, experimentation, operations, measurement, and transparency. Marketing and sales guidance are out of scope.
- **Contents**:
  - Pricing strategy and model selection
  - Billing units, packaging, and entitlements
  - Competitive price evidence and discount governance
  - Ethical price presentation and controlled experiments
  - Pricing operations, metrics, and compliance transparency
  - 5 reusable Markdown templates and a JSON pricing schema

**Usage**:
```bash
augx link domain-rules/pricing
```

### Software Architecture Design
- **Module**: `domain-rules/software-architecture`
- **Version**: 1.0.0
- **Character Count**: 508,000
- **Description**: Comprehensive software architecture design patterns, principles, and best practices covering monolithic, microservices, event-driven, serverless, and industry-specific architectures
- **Contents**:
  - **Fundamentals**: Core architectural elements (ISO/IEC 42010), definitions and terminology, architectural views (4+1 model), quality attributes
  - **Principles**: Modularity, separation of concerns, coupling, cohesion, SOLID principles, DRY, KISS
  - **Architecture Patterns**:
    - Monolithic architecture patterns and modular monoliths
    - Microservices patterns, service discovery, API gateways, distributed systems
    - Event-driven architecture, pub/sub, CQRS, event sourcing, saga pattern
    - Serverless patterns, FaaS, stateless functions, cloud-native
    - Layered architecture, MVC, hexagonal architecture, pipe-and-filter
  - **Quality Attributes**: Performance, reliability, maintainability, scalability, security
  - **Security Architecture**: Threat modeling, zero-trust, RBAC, defense in depth (OWASP)
  - **Scalability & Performance**: Horizontal/vertical scaling, caching strategies, load balancing, database sharding
  - **Best Practices**:
    - Tools and methodologies (TOGAF, CI/CD, DDD frameworks)
    - Modeling and documentation (4+1 views, UML, C4 model, ADRs)
    - Evaluation and testing (ATAM, chaos engineering, architecture reviews)
  - **Specialized Architectures**: IoT, AI/ML systems, blockchain, edge computing
  - **Migration & Challenges**: Strangler Fig Pattern, technical debt management, monolith-to-microservices migration
  - **Skills Development**: Technical and soft skills for architects
  - **Examples**:
    - E-commerce microservices platform
    - IoT event-driven sensor network
    - Stock trading event-driven system
    - Serverless image processing pipeline
    - Banking layered architecture application
    - Monolith-to-microservices migration strategy

**Usage**:
```bash
augx link domain-rules/software-architecture
```


### Supabase Guidance
- **Module**: `domain-rules/supabase`
- **Version**: 1.0.0
- **Character Count**: ~45,061
- **Description**: Project-agnostic guidance for Supabase platform architecture, authentication, authorization, Storage, Realtime, Edge Functions, and safe development workflows.
- **Contents**:
  - Nine focused rules for platform boundaries, local migrations, Auth and JWT claims, Data API grants and row security, client trust boundaries, Storage, Realtime, Edge Functions, testing, observability, and compatibility
  - Static client, Edge Function, SQL policy, policy test plan, and release review examples with explicit safety boundaries
  - Official Supabase and PostgreSQL references checked 2026-12-24

**Usage**:
```bash
augx search Supabase
augx show domain-rules/supabase
augx link domain-rules/supabase
augx gui
```

See the [Supabase guidance](augment-extensions/domain-rules/supabase/README.md) for scope, examples, official references, and validation limits.
### WordPress Development Standards
- **Module**: `domain-rules/wordpress`
- **Version**: 1.0.0
- **Character Count**: ~0
- **Description**: Comprehensive WordPress development guidelines including themes, plugins, blocks, and best practices
- **Contents**:
  - Coding standards
  - Directory structure
  - File patterns
  - Gutenberg blocks
  - Performance
  - Plugin development
  - Project detection
  - Rest api
  - Security
  - Theme development
  - Woocommerce

**Usage**:
```bash
augx link domain-rules/wordpress
```

### WordPress Plugin Development
- **Module**: `domain-rules/wordpress-plugin`
- **Version**: 1.1.0
- **Character Count**: ~344,186
- **Description**: Comprehensive WordPress plugin development guidelines covering plugin structure, architecture patterns, admin interfaces, frontend functionality, Gutenberg blocks, REST API, AJAX, database management, security, performance, WooCommerce integration, testing patterns, and WordPress.org submission.
- **Contents**:
  - Activation hooks
  - Admin interface
  - Ajax handlers
  - Asset management
  - Context providers
  - Cron jobs
  - Database management
  - Documentation standards
  - Frontend functionality
  - Gutenberg blocks
  - Internationalization
  - Migration
  - Performance optimization
  - Plugin architecture
  - Plugin structure
  - Rest api
  - Scaffolding workflow
  - Security best practices
  - Testing patterns
  - Testing
  - Vscode integration
  - Woocommerce integration
  - Wordpress org submission

**Usage**:
```bash
augx link domain-rules/wordpress-plugin
```

## Workflows

### ADR Support Module
- **Module**: `workflows/adr-support`
- **Version**: 1.0.0
- **Character Count**: ~166,894
- **Description**: Automatic Architecture Decision Record management with decision detection, lifecycle tracking, templates, and integration with OpenSpec and Beads workflows.
- **Contents**: Decision detection, creation, lifecycle tracking, validation, superseding, conflict detection, and workflow integrations.

**Usage**:
```bash
augx link workflows/adr-support
```

### Cross-Platform Distribution Workflow
- **Module**: `workflows/cross-platform`
- **Version**: 1.0.0
- **Character Count**: ~43,582
- **Description**: Static guidance for project instruction and Agent Skill exports, existing per-module mirrors, drift protection, preview-first GUI actions, project-scoped hooks, and host-managed Ollama compatibility.
- **Contents**: Seven export targets, four mirror targets, supported host paths, preview and drift recovery, and the MCP-first task-context contract.

**Usage**:
```bash
augx link workflows/cross-platform
augx show workflows/cross-platform README.md
```

### Database Design and Development Workflow
- **Module**: `workflows/database`
- **Version**: 1.0.0
- **Character Count**: ~126,548
- **Description**: Comprehensive workflow for database design, schema development, migration management, optimization, and testing across relational, NoSQL, vector, and flat databases.
- **Contents**: Database selection, schema design, migrations, implementation, testing, optimization, and maintenance.

**Usage**:
```bash
augx link workflows/database
```

### Decision Layer Workflow
- **Module**: `workflows/decision-layer`
- **Version**: 1.3.0
- **Character Count**: ~177,691
- **Description**: Optional TypeSafe judgments with staged init onboarding, a saved first-chat connection check, provider consent and budgets, isolated setup, typed contracts, and bounded host diagnostics.
- **Contents**: Indexed trust and operation rules, runtime-only offline setup, synthetic live-probe consent, automatic Codex/Claude Code chat judgments, first-chat hooks and diagnostics, eleven capabilities, durable workers, independent verification, and matched evaluation.

**Usage**:
```bash
augx link workflows/decision-layer
augx decision setup --dry-run
```

### Local AI Stack Workflow
- **Module**: `workflows/local-ai-stack`
- **Version**: 1.0.0
- **Character Count**: 32,304
- **Description**: Project-agnostic guidance for selecting, configuring, maintaining, and safely removing local model tools such as Ollama, Continue.dev, and ComfyUI.
- **Contents**: Six lifecycle rules, two synthetic examples, and current official source links covering setup, provider roles, model and workflow dependencies, recovery, troubleshooting, privacy, and host safety.
- **Boundaries**: Static guidance only. It does not install tools, download models, change user settings, start services, run workflows, or contact providers. A local label does not prove privacy or offline behavior.

**Usage**:
```bash
augx search "local AI stack"
augx show workflows/local-ai-stack README.md
augx link workflows/local-ai-stack
```

### AI Workload Cost Control Workflow
- **Module**: `workflows/cost-control`
- **Version**: 1.0.0
- **Character Count**: ~46,000
- **Description**: Project-agnostic guidance for monitoring AI workload costs, investigating anomalies, and applying explicitly authorized throttling or model-routing policies.
- **Contents**: Eight lifecycle and operations rules, a generic policy record template, and a synthetic anomaly investigation covering estimates, provider-reported usage, invoice reconciliation, stale data, service requirements, privacy, audit, and recovery.
- **Boundaries**: Static guidance only. It does not collect billing data, connect to provider accounts, change production settings, prescribe prices or thresholds, or rank models.

**Usage**:
```bash
augx search "cost anomaly"
augx show workflows/cost-control README.md
augx link workflows/cost-control
```

### Code Review Workflow
- **Module**: `workflows/code-review`
- **Version**: 1.0.0
- **Character Count**: 20,566
- **Description**: Project-agnostic guidance for evidence-based AI-assisted and human code review against repository requirements and applicable rules.
- **Contents**: Seven sequenced rules for scope, applicable rules, safe AI review, risk, findings, human validation, and current evidence, plus one synthetic review record.
- **Boundaries**: Static guidance only. It does not run reviews, execute checks, approve changes, block commits, or verify fixes.

**Usage**:
```bash
augx search "code review"
augx show workflows/code-review README.md
augx link workflows/code-review
```

### Agent Observability Workflow
- **Module**: `workflows/observability`
- **Version**: 1.0.0
- **Character Count**: 23,201
- **Description**: Project-agnostic guidance for privacy-conscious structured logs, concise AI decision traces, and honest usage and cost records for agents and long-running harnesses.
- **Contents**: Four focused rules, a rule index, an examples index, one synthetic JSON Lines run, and one synthetic missing-usage and estimate review.
- **Boundaries**: Static guidance only. It does not collect telemetry, enforce schemas, connect to providers, run agents, install tools, or automatically monitor systems.

**Usage**:
```bash
augx search observability
augx show workflows/observability README.md
augx link workflows/observability
```


### Agent Engineering Workflow
- **Module**: `workflows/agent-engineering`
- **Version**: 1.0.0
- **Character Count**: ~87,100
- **Description**: Create scoped agents, protected harnesses, bounded loops, and durable dependency graphs with validated contracts and deterministic local examples.
- **Contents**:
  - 01 adoption
  - 02 agents
  - 03 contracts
  - 04 loops
  - 05 graphs
  - 06 improvement

**Usage**:
```bash
augx link workflows/agent-engineering
```

### Agent Memory Workflow
- **Module**: `workflows/agent-memory`
- **Version**: 1.0.0
- **Character Count**: ~20,574
- **Description**: Project-agnostic guidance for durable agent memory: what to store, how to retrieve and verify it, and when to update, summarize, expire, or forget it.
- **Contents**: Five rules for memory boundaries, provenance, retrieval, compaction, retention, and forgetting; an illustrative template and two fictional examples.
- **Boundaries**: Static guidance only. It does not define a storage API, universal retention period, provider behavior, or deletion guarantee.

**Usage**:
```bash
augx search "agent memory"
augx show workflows/agent-memory README.md
augx link workflows/agent-memory
```

### Agent Self-Critique Workflow
- **Module**: `workflows/agent-self-critique`
- **Version**: 1.0.0
- **Character Count**: 20,742
- **Description**: Structured self-review for checking an agent result against the active request, project rules, and observable evidence before presenting it.
- **Contents**: Three rules for defining criteria, checking evidence, and bounding corrections, plus two fictional examples for code and content review.
- **Boundaries**: Static guidance only. Self-review supplements required tests, independent review, security review, and approval gates.

**Usage**:
```bash
augx search "agent self-review"
augx show workflows/agent-self-critique README.md
augx link workflows/agent-self-critique
```

### AI Content Pipeline Workflow
- **Module**: `workflows/ai-content-pipeline`
- **Version**: 1.0.0
- **Character Count**: ~67,742
- **Description**: A bounded, evidence-backed content workflow from an approved brief through independent review and human-approved handoff.
- **Contents**: Six stage rules, six schemas and templates, a deterministic validator, and synthetic approved and escalation examples.
- **Boundaries**: Static guidance only. It does not call providers, retain source content, publish, or send content. Agent Engineering and Decision Layer are optional companions.

**Usage**:
```bash
augx show workflows/ai-content-pipeline README.md
augx link workflows/ai-content-pipeline
```

### Brand Consistency Workflow
- **Module**: <code>workflows/brand-consistency</code>
- **Version**: 1.0.0
- **Character Count**: ~33,195
- **Description**: Project-agnostic workflow for locating and applying documented brand guidance, then reviewing human-created and AI-assisted interfaces and content.
- **Contents**: Seven lifecycle rules, a reusable brief, a fictional review record, and an AI generation and review checklist.
- **Boundaries**: Static guidance only. The consuming project remains authoritative for its brand sources, requirements, owners, and approval process.

**Usage**:
```bash
augx search "brand consistency workflow"
augx show workflows/brand-consistency README.md
augx link workflows/brand-consistency
```

### Security Incident Response Workflow
- **Module**: `workflows/incident-response`
- **Version**: 1.1.0
- **Character Count**: ~31,605
- **Description**: Project-agnostic guidance for preparing for, recognizing, triaging, containing, eradicating, and recovering from cybersecurity incidents, including incidents involving AI systems and agents.
- **Boundaries**: Static guidance only. It does not monitor systems or detect incidents, disable agents, revoke access, execute commands, notify people, restore services, determine legal duties, or provide an incident-response service. Authorized people use controls available in their environment.
- **Contents**:
  - 00 index
  - 01 recognize and open
  - 02 contain activity
  - 03 impact and evidence
  - 04 eradicate the cause
  - 05 recovery
  - 06 communication and records
  - 07 post incident review

**Usage**:
```bash
augx search "cybersecurity incident response"
augx show workflows/incident-response README.md
augx link workflows/incident-response
```
### Experimentation Workflow
- **Module**: `workflows/experimentation`
- **Version**: 1.0.0
- **Character Count**: 25,441
- **Description**: Project-agnostic guidance for comparing prompts, agent strategies, and rule sets with controlled evaluations, predefined outcomes, relevant guardrails, and evidence-aware decisions.
- **Contents**: Six focused lifecycle rules, a rule index, an examples index, and a self-contained synthetic prompt comparison.
- **Boundaries**: Static guidance only. It does not run experiments, authorize production exposure, install tools, or collect telemetry.

**Usage**:
```bash
augx search "prompt experiment"
augx show workflows/experimentation README.md
augx link workflows/experimentation
```

### Human-in-the-Loop Workflow
- **Module**: `workflows/human-in-the-loop`
- **Version**: 1.0.0
- **Character Count**: ~19,271
- **Description**: Project-agnostic guidance for proportionate risk triage, pausing for consequential or materially ambiguous actions, requesting bounded human decisions, waiting safely, and revalidating before acting.
- **Contents**: Six focused rules, a reusable decision request template, and five fictional scenarios for proceeding, pausing, clarification, an unavailable reviewer, and changed approval scope.
- **Boundaries**: Static guidance only. It does not provide an approval service, define project policy or authority, or grant permissions and capabilities.

**Usage**:
```bash
augx search "human-in-the-loop"
augx show workflows/human-in-the-loop README.md
augx link workflows/human-in-the-loop
```

### Information Architecture Workflow
- **Module**: `workflows/information-architecture`
- **Version**: 1.0.0
- **Character Count**: 40,360
- **Description**: Project-agnostic guidance for framing information needs, inventorying content, modeling concepts and labels, proposing navigation structures, and validating findability before substantial UI work.
- **Contents**: Eight focused rules, a reusable project brief template, and a clearly synthetic learning-resource example.
- **Boundaries**: Static guidance only. It does not run research, implement a product interface, approve decisions, or claim usability without appropriate evidence.

**Usage**:
```bash
augx search "information architecture"
augx show workflows/information-architecture README.md
augx link workflows/information-architecture
```

### Interaction Design Workflow
- **Module**: `workflows/interaction-design`
- **Version**: 1.0.0
- **Character Count**: 39,638
- **Description**: Project-agnostic guidance for specifying user interaction states, transitions, feedback, accessibility, asynchronous behavior, and recovery.
- **Contents**: Seven focused rules, a reusable interaction specification template, and fictional examples for profile saving and reversible archive behavior.
- **Boundaries**: Static guidance only. It does not prescribe a framework, visual treatment, universal timing, platform control, or accessibility conformance claim.

**Usage**:
```bash
augx search "interaction states"
augx show workflows/interaction-design README.md
augx link workflows/interaction-design
```

### UI Design Review Workflow
- **Module**: `workflows/ui-design-review`
- **Version**: 1.0.0
- **Character Count**: ~24,647
- **Description**: Project-agnostic guidance for reviewing UI changes against user goals, established design systems, applicable accessibility expectations, interaction behavior, and observed evidence.
- **Contents**: Six focused review rules and a synthetic review record covering scope, authority, accessibility, interface states, evidence, findings, and human validation.
- **Boundaries**: Static review guidance only. It does not run visual or accessibility audits, set a universal conformance target, approve designs, or claim human validation that did not occur.

**Usage**:
```bash
augx search "ui design review"
augx show workflows/ui-design-review README.md
augx link workflows/ui-design-review
```

### Component Design Workflow
- **Module**: `workflows/component-design`
- **Version**: 1.0.0
- **Character Count**: 43,613
- **Description**: Project-agnostic guidance for reusable component boundaries, public APIs, variants, applicable states, accessibility behavior, and implementation handoff.
- **Contents**: Six focused rules, a reusable component specification template, and an illustrative Topic Filter contract.
- **Boundaries**: Static guidance only. It does not generate, render, test, enforce, or ship components, prescribe a framework, or establish product or accessibility policy.

**Usage**:
```bash
augx search "component specification"
augx show workflows/component-design README.md
augx link workflows/component-design
```

### Design Critique Workflow
- **Module**: <code>workflows/design-critique</code>
- **Version**: 1.0.0
- **Character Count**: 38,336
- **Description**: Project-agnostic guidance for preparing, facilitating, documenting, synthesizing, and following up on design critiques with evidence-based, actionable feedback.
- **Contents**: Five session-stage rules, a reusable critique record, and a fictional account setup critique.
- **Boundaries**: Static guidance only. It does not run sessions, inspect designs, conduct user research, set product policy, enforce standards, or prove usability, accessibility, or visual quality.

**Usage**:
```bash
augx search "design critique"
augx show workflows/design-critique README.md
augx link workflows/design-critique
```

### Design Debt Workflow
- **Module**: <code>workflows/design-debt</code>
- **Version**: 1.0.0
- **Character Count**: 43,244
- **Description**: Project-agnostic guidance for finding, assessing, prioritizing, resolving, verifying, and preventing design debt and harmful product inconsistency with evidence and local decision authority.
- **Contents**: Seven lifecycle rules, a reusable finding template, and two synthetic examples distinguishing a supported mismatch from an intentional responsive variation.
- **Boundaries**: Static guidance only. It does not inspect products, conduct research, prescribe a score, approve decisions, install a tool, or perform remediation.

**Usage**:

```sh
augx search "design debt"
augx show workflows/design-debt README.md
augx link workflows/design-debt
```
### Design System Workflow
- **Module**: <code>workflows/design-system</code>
- **Version**: 1.0.0
- **Character Count**: 34,378
- **Description**: Project-agnostic guidance for governing shared design tokens, reusable components, interface patterns, accessibility review, and evolution.
- **Contents**: Six focused rules and two illustrative records for a shared change proposal and token migration.
- **Boundaries**: Static guidance only. It does not choose a consuming project's tools, technology, tokens, components, owners, approvals, or accessibility policy.

**Usage**:
```bash
augx search "design system"
augx show workflows/design-system README.md
augx link workflows/design-system
```

### Knowledge Sync Workflow
- **Module**: `workflows/knowledge-sync`
- **Version**: 1.0.0
- **Character Count**: 34,518
- **Description**: Project-agnostic workflow for mapping authoritative knowledge sources, reviewing change impact, reconciling evidence, preserving decision history, updating generated records safely, and reviewing linked Augment modules.
- **Contents**: Seven focused rules, a synthetic partial review, and a reusable synchronization record template.
- **Boundaries**: Static guidance only. It does not scan or modify project files, refresh linked modules, or synchronize external services.

**Usage**:
```bash
augx search knowledge-sync
augx show workflows/knowledge-sync README.md
augx link workflows/knowledge-sync
```

### Documentation Workflow
- **Module**: `workflows/documentation`
- **Version**: 1.0.0
- **Character Count**: 19,387
- **Description**: Project-agnostic workflow for authoring and validating READMEs, module guides, examples, and decision records against verified evidence.
- **Contents**: Five focused rules and a synthetic documentation change review.
- **Boundaries**: Static guidance only. It does not scan, generate, synchronize, approve, or enforce documentation. Knowledge Sync covers broader source mapping and cross-record reconciliation.

**Usage**:
```bash
augx search documentation
augx show workflows/documentation README.md
augx link workflows/documentation
```

### Data Protection Lifecycle Workflow
- **Module**: `workflows/data-protection`
- **Version**: 1.0.0
- **Character Count**: ~36,110
- **Description**: Project-agnostic workflow for assigning data ownership, applying an approved classification scheme, mapping data flows, selecting and verifying safeguards, and escalating suspected data leaks.
- **Contents**: Five focused rules for ownership and classification, purpose and flow mapping, control selection, verification, and suspected data leaks.
- **Boundaries**: Static guidance only. It does not monitor data flows, enforce safeguards, or provide incident response.

**Usage**:
```bash
augx search data-protection
augx show workflows/data-protection README.md
augx link workflows/data-protection
```

### Migration Workflow
- **Module**: `workflows/migration`
- **Version**: 1.0.0
- **Character Count**: 47,865
- **Description**: Project-agnostic guidance for planning framework migrations, language or runtime upgrades, and AI coding-tool changes with compatibility evidence, staged validation, owner decisions, and recovery gates.
- **Contents**: Six focused rules, official references checked on 2026-12-30, and synthetic Cursor-to-Claude-Code and Next.js Pages-Router-to-App-Router examples.
- **Boundaries**: Static guidance only. It does not run migrations, install tools, change project or provider settings, claim feature parity, or report fictional checks as completed.

**Usage**:
```bash
augx search migration
augx show workflows/migration README.md
augx link workflows/migration
```

### Beads Workflow
- **Module**: `workflows/beads`
- **Version**: 1.0.0
- **Character Count**: 23,655
- **Description**: Project-agnostic guidance for durable Beads task tracking, dependency-aware work, agent handoffs, and safe synchronization.
- **Contents**: Four rules for inspection and issue authoring, dependency ordering, progress and handoffs, and synchronization, recovery, and privacy. Includes two synthetic review examples and upstream source links.
- **Boundaries**: Static guidance only. It does not install Beads, change a consuming project, execute tasks, or synchronize task data. Follow the consuming project's installed CLI and storage configuration.

**Usage**:
```bash
augx search beads
augx show workflows/beads README.md
augx link workflows/beads
```

### OpenSpec Workflow
- **Module**: `workflows/openspec`
- **Version**: 1.0.0
- **Character Count**: ~28,080
- **Description**: Spec-driven change planning from a scoped proposal through delta specifications, implementation gates, verification, and closeout.
- **Contents**:
  - Change lifecycle and decision gates
  - Proposal and delta specification authoring
  - Task breakdown, Beads, and coordination
  - Implementation gates, verification, and closeout

**Usage**:
```bash
augx link workflows/openspec
```

### Performance Testing Workflow
- **Module**: `workflows/performance-testing`
- **Version**: 1.0.0
- **Character Count**: ~33,639
- **Description**: Load, stress, and soak testing workflow with clear pass/fail criteria and regression detection.
- **Contents**: Six focused rules, an examples index, and a synthetic decision record distinguishing normal-load acceptance, stress capacity discovery, and inconclusive soak evidence.
- **Boundaries**: Static guidance only. It does not run workloads, set project targets, authorize tests, or guarantee a performance result.

**Usage**:
```bash
augx search "performance testing"
augx show workflows/performance-testing README.md
augx link workflows/performance-testing
```

### Prompt Engineering Workflow
- **Module**: `workflows/prompt-engineering`
- **Version**: 1.0.0
- **Character Count**: ~37,680
- **Description**: Project-agnostic workflow for prompt contracts, evaluation, regression, version control, and multi-tool rule maintenance.
- **Contents**: Five linked rules, a reusable prompt contract, and two fictional examples covering evaluation cases, change control, rollback, and target adaptation.
- **Boundaries**: Static guidance only. It does not execute prompts, call providers, run evaluation suites, or approve changes.

**Usage**:
```bash
augx search "prompt evaluation"
augx show workflows/prompt-engineering README.md
augx link workflows/prompt-engineering
```

### Quality Gates Workflow
- **Module**: `workflows/quality-gates`
- **Version**: 1.0.0
- **Character Count**: 22,450
- **Description**: Project-agnostic evidence-based checks for linting, tests, type checking, security scanning, and compliance with project rules before commit or export.
- **Contents**: Seven focused rules and a fictional gate record covering applicability, evidence, failures, skipped checks, changes after verification, and existing exceptions.
- **Boundaries**: Static guidance only. It does not run scans, add CI or Git hooks, or technically block commit and export.

**Usage**:
```bash
augx search workflows/quality-gates
augx show workflows/quality-gates README.md
augx link workflows/quality-gates
```

### Test Review Workflow
- **Module**: `workflows/test-review`
- **Version**: 1.0.0
- **Character Count**: 24,721
- **Description**: Project-agnostic guidance for reviewing specific human-written and AI-generated tests for behavior coverage, assertion strength, flakiness risk, and maintainability.
- **Contents**: Seven focused rules, an examples index, and a synthetic test review showing a weak assertion and plausible timing risk without claiming execution or observed flakiness.
- **Boundaries**: Static guidance only. It does not run tests, inspect repositories automatically, enforce approvals, block commits, change project policy, or decide test portfolio and gate requirements. Test Strategy, Code Review, and Quality Gates keep their separate purposes.

**Usage**:
`@bash
augx search workflows/test-review
augx show workflows/test-review README.md
augx link workflows/test-review
```

### Test Strategy Workflow
- **Module**: `workflows/test-strategy`
- **Version**: 1.0.0
- **Character Count**: 28,455
- **Description**: Project-agnostic guidance for risk-based testing choices, rationale, lifecycle ownership, safe environments, and evidence review.
- **Contents**: Four rules and a fictional reservation-flow strategy mapping risks to test type, purpose, owner role, activity, data, environment, and evidence.
- **Boundaries**: Static guidance only. It does not install tools, run checks, configure CI, enforce commit or export gates, or approve a release. Quality Gates remains responsible for guidance on configured pre-action checks.

**Usage**:
```bash
augx search workflows/test-strategy
augx show workflows/test-strategy README.md
augx link workflows/test-strategy
```

### Software Supply-Chain Security Workflow
- **Module**: `workflows/supply-chain-security`
- **Version**: 1.0.0
- **Character Count**: ~55,143
- **Description**: Project-agnostic guidance for generating and validating SBOMs, verifying build provenance and signatures, managing dependency findings, assessing suppliers, and operating evidence-based release gates.
- **Contents**:
  - 00 index
  - 01 scope roles and risk
  - 02 sbom lifecycle
  - 03 build provenance
  - 04 signing and verification
  - 05 dependency scanning and exceptions
  - 06 vendor risk assessment
  - 07 release operations and evidence

**Usage**:
```bash
augx link workflows/supply-chain-security
```

### Test Generation Workflow
- **Module**: `workflows/test-generation`
- **Version**: 1.0.0
- **Character Count**: 26,546
- **Description**: Project-agnostic guidance for planning and drafting observable unit, integration, and property-based tests from requirements and risks.
- **Contents**: Six focused rules and a fictional coverage matrix that maps acceptance criteria and material risks to scenarios, test levels, assertions, and expected results.
- **Boundaries**: Static guidance only. It does not run tests, generate test code automatically, add tools, configure CI, enforce coverage, or approve releases. Follow the consuming project's requirements, test policies, and thresholds.

**Usage**:
```bash
augx search "coverage matrix"
augx show workflows/test-generation README.md
augx link workflows/test-generation
```

### Mutation Testing Workflow
- **Module**: `workflows/mutation-testing`
- **Version**: 1.0.0
- **Character Count**: ~25,496
- **Description**: Project-agnostic guidance for scoping safe mutation assessments and interpreting tool-defined results as limited evidence about test effectiveness.
- **Contents**: Eight rules covering scope, baseline, tool choice, safe runs, outcome categories, score denominators, survivor review, retesting, and reporting, plus a synthetic run record and reusable template.
- **Boundaries**: Static guidance only. It does not install a mutation tool, execute tests, inspect a consumer, enforce a quality gate, or approve a release.

**Usage**:
```bash
augx search "mutation score"
augx show workflows/mutation-testing README.md
augx link workflows/mutation-testing
```



### Network Security Workflow
- **Module**: `workflows/network-security`
- **Version**: 1.0.0
- **Character Count**: ~40,096
- **Description**: Project-agnostic workflow for reviewing network flows, segmentation, firewall policy, and service-to-service controls with bounded evidence.
- **Contents**:
  - 00 index
  - 01 scope authorization and evidence
  - 02 network map and flow inventory
  - 03 segmentation and trust boundaries
  - 04 firewall policy lifecycle
  - 05 service to service controls
  - 06 validation and implementation evidence
  - 07 operations and continuous review

**Usage**:
```bash
augx link workflows/network-security
```

### Coverage Enforcement Workflow
- **Module**: `workflows/coverage-enforcement`
- **Version**: 1.0.0
- **Character Count**: 32,093
- **Description**: Project-agnostic guidance for measuring line, branch, and mutation coverage and applying project-owned thresholds with reviewable evidence.
- **Contents**: Six focused rules, a tool-neutral policy record template, and a synthetic policy example with explicitly illustrative values.
- **Boundaries**: Static guidance only. It does not install coverage tools, run tests, configure CI, enforce a consuming project's threshold, or approve a release.

**Usage**:
```bash
augx search "coverage thresholds"
augx show workflows/coverage-enforcement README.md
augx link workflows/coverage-enforcement
```

### Flaky Test Workflow
- **Module**: workflows/flaky-test
- **Version**: 1.0.0
- **Character Count**: 24,917
- **Description**: Project-agnostic guidance for triaging intermittent failures, recording evidence and uncertainty, using a bounded quarantine, and verifying evidence-backed fixes.
- **Contents**: Four rules, an examples index, and a fictional synthetic incident covering evidence capture, quarantine review, root-cause investigation, remediation, verification, and closure.
- **Boundaries**: Static guidance only. It does not detect flaky tests, run checks, change CI or project policy, enforce quarantine, or approve releases. Test Strategy covers broader portfolio planning, and Quality Gates covers configured pre-action checks.

**Usage**:
~~~bash
augx search workflows/flaky-test
augx show workflows/flaky-test README.md
augx link workflows/flaky-test
~~~

### End-to-End Test Orchestration Workflow
- **Module**: `workflows/e2e-orchestration`
- **Version**: 1.0.0
- **Character Count**: 43,739
- **Description**: Project-agnostic guidance for planning, stabilizing, and maintaining focused end-to-end browser and API test suites.
- **Contents**: Six focused rules, a test plan template, and fictional browser, API, and flake-triage examples. The examples are tool-neutral and were not executed.
- **Boundaries**: Static guidance only. It does not install a runner, execute tests, connect to a service, configure CI, or approve a release. Test Strategy, Test Review, Flaky Test, and Quality Gates remain complementary.

**Usage**:
```bash
augx search "end-to-end testing"
augx show workflows/e2e-orchestration README.md
augx link workflows/e2e-orchestration
```

### Release Pipeline Workflow
- **Module**: `workflows/release-pipeline`
- **Version**: 1.0.0
- **Character Count**: ~23,842
- **Description**: Project-agnostic guidance for AI-assisted release readiness, CI gates, SemVer and changelog decisions, artifact verification, Augx exports, approvals, and recovery.
- **Contents**: Five rules for readiness, versioning, artifact integrity, cross-platform exports, and approval and recovery, plus two static examples.
- **Boundaries**: Static guidance only. It does not execute CI, create tags, publish packages, or deploy services.

**Usage**:
```bash
augx link workflows/release-pipeline
augx show workflows/release-pipeline README.md
```

### Release Notes Workflow
- **Module**: `workflows/release-notes`
- **Version**: 1.0.0
- **Character Count**: 25,193
- **Description**: Project-agnostic guidance for evidence-based release-note drafts, local version policy, human review, changelog consistency, and configured export artifacts.
- **Contents**: Four focused rules, an examples index, and fictional examples for a successful review and a blocked draft.
- **Boundaries**: Static guidance only. It does not generate releases, change versions, replace exports, create tags, publish, or deploy.

**Usage**:
```bash
augx search "release notes"
augx show workflows/release-notes README.md
augx link workflows/release-notes
```

### Responsive Design Workflow
- **Module**: <code>workflows/responsive-design</code>
- **Version**: 1.0.0
- **Character Count**: 28,424
- **Description**: Project-agnostic workflow for planning and verifying layouts and components across content-driven breakpoints, interaction modes, and variable content.
- **Contents**: Four focused rules, a synthetic layout decision, and a verification matrix for content variation, breakpoint boundaries, accessibility, and common failure modes.
- **Boundaries**: Static guidance only. It does not inspect projects, change CSS, run browser checks, or certify accessibility.

**Usage**:

~~~bash
augx search "responsive design"
augx show workflows/responsive-design README.md
augx link workflows/responsive-design
~~~

### Security Review Workflow
- **Module**: `workflows/security-review`
- **Version**: 1.0.0
- **Character Count**: 16,783
- **Description**: Project-agnostic review guidance for lightweight threat modeling, secret-scanning gates, dependency changes, and AI-generated code.
- **Contents**: Four focused rules and a fictional review-record example, with review outcomes and evidence boundaries.
- **Boundaries**: Static guidance only. It does not run scanners, require new tools, set risk scores, or define approval roles.

**Usage**:
```bash
augx search "security review"
augx show workflows/security-review README.md
augx link workflows/security-review
```

### Access Control Review Workflow
- **Module**: `workflows/access-control-review`
- **Version**: 1.0.0
- **Character Count**: ~23,279
- **Description**: Project-agnostic workflow for authorization design, implementation review, automated and manual assessment, monitoring, and reassessment.
- **Contents**: Five lifecycle rules, a synthetic authorization decision and review record, and optional OWASP references.
- **Boundaries**: Static guidance only. It does not enforce authorization, change permissions, run scanners, monitor live services, or guarantee security or compliance.

**Usage**:
```bash
augx search authorization
augx show workflows/access-control-review README.md
augx link workflows/access-control-review
```

### Accessibility Design Workflow
- **Module**: <code>workflows/accessibility-design</code>
- **Version**: 1.0.0
- **Character Count**: 38,726
- **Description**: Project-agnostic guidance for integrating accessibility and inclusion into discovery, requirements, interface design, handoff, and evidence-based review.
- **Contents**: Five focused rules, a reusable accessibility design record template, and a fictional appointment flow example.
- **Boundaries**: Static guidance only. It does not choose a project's policy, standard, conformance target, platform, or review process, and it does not evaluate or certify a product.

**Usage**:
```bash
augx search "accessibility design"
augx show workflows/accessibility-design README.md
augx link workflows/accessibility-design
```

### Token Budget Workflow
- **Module**: `workflows/token-budget`
- **Version**: 1.0.0
- **Character Count**: ~26,794
- **Description**: Project-agnostic guidance for token-aware planning, usage tracking, context compaction, safe stops, scope reduction, and budget-aware review.
- **Contents**: Four rules and three static examples covering uncertain estimates, explicit limits, task ledgers, resumable handoffs, graceful degradation, and risk-based review.
- **Boundaries**: Static guidance only. It does not measure provider usage, enforce runtime limits, control billing, or guarantee savings.

**Usage**:
```bash
augx search "token budgeting"
augx show workflows/token-budget README.md
augx link workflows/token-budget
```

### Tool Calling Workflow
- **Module**: `workflows/tool-calling`
- **Version**: 1.0.0
- **Character Count**: ~36,954
- **Description**: Project-agnostic guidance for safe AI agent tool calling: contracts, trusted validation and authorization, bounded execution, recovery, privacy-aware observability, and evaluation.
- **Contents**: Six indexed rules and a synthetic in-memory example covering contracts, validation, authorization, safe control flow, recovery, privacy, and evaluation.
- **Boundaries**: Static guidance only. It does not provide an executor, provider integration, permissions, universal limits, or production safety proof.

**Usage**:
```bash
augx search "function calling"
augx show workflows/tool-calling rules/00-index.md
augx link workflows/tool-calling
```

### Visual Design Workflow
- **Module**: <code>workflows/visual-design</code>
- **Version**: 1.0.0
- **Character Count**: ~26,461
- **Description**: Project-agnostic workflow for applying and reviewing visual design against goals, constraints, project design systems, and available evidence.
- **Contents**: Context and evidence, spacing and layout, typography, color, visual hierarchy, evidence-based review, and a synthetic report example.
- **Boundaries**: Static guidance only. It does not render designs, run browser checks, validate accessibility automatically, or enforce project policy.

**Usage**:
~~~bash
augx search "workflows/visual-design"
augx show workflows/visual-design README.md
augx link workflows/visual-design
~~~

### WordPress Plugin Development Workflow
- **Module**: `workflows/wordpress-plugin`
- **Version**: 1.2.0
- **Character Count**: ~287,482
- **Description**: Complete workflows for WordPress plugin development including scaffolding, development, testing, and WordPress.org submission, with OpenSpec and Beads integration.
- **Contents**: Plugin scaffolding, development, testing, submission, and task templates.

**Usage**:
```bash
augx link workflows/wordpress-plugin
```

## Examples

### Agent Harness Example
- **Module**: <code>examples/agent-harness</code>
- **Version**: 1.0.0
- **Character Count**: ~16,467
- **Description**: Minimal, deterministic agent harness with bounded loops, validated contracts, and dependency graph (pairs with workflows/agent-engineering).
- **Contents**: A runnable local example for task contracts, bounded attempts, stable graph order, and dependency failure behavior.
- **Boundaries**: Educational reference only. It uses fixed in-memory handlers and does not call providers, networks, credentials, or production tools.

**Usage**:
~~~bash
augx link examples/agent-harness
augx show examples/agent-harness README.md
~~~

### Agent Loop Demo
- **Module**: <code>examples/agent-loop-demo</code>
- **Version**: 1.0.0
- **Character Count**: ~12,936
- **Description**: Small, deterministic bounded-loop agent that shows harness patterns, contract validation, and graceful failure.
- **Contents**: A runnable offline example with explicit input, agent-response, and result contracts; a five-iteration maximum; and structured completion, exhaustion, validation, and execution-failure cases.

**Usage**:
~~~bash
augx link examples/agent-loop-demo
augx show examples/agent-loop-demo README.md
~~~

### OWASP Vulnerable and Fixed Examples
- **Module**: <code>examples/owasp-vulnerable-fixed</code>
- **Version**: 1.0.0
- **Character Count**: ~20,127
- **Description**: Static, source-backed vulnerable and fixed comparisons for SQL injection, OS command injection, broken object-level access control, and cross-site scripting.
- **Contents**: Four synthetic-context examples with safety boundaries, mitigation limits, verification cases, and OWASP references.
- **Boundaries**: Educational Markdown only. The examples do not provide a deployable vulnerable service and are not an OWASP completeness or compliance claim.

**Usage**:
~~~bash
augx link examples/owasp-vulnerable-fixed
augx show examples/owasp-vulnerable-fixed README.md
~~~

### Design Patterns Examples
- **Module**: `examples/design-patterns`
- **Version**: 1.0.0
- **Character Count**: ~42,000
- **Description**: Common design patterns with TypeScript/JavaScript implementations and use cases

**Usage**:
```bash
augx link examples/design-patterns
```

### Gutenberg Block Plugin Examples
- **Module**: `examples/gutenberg-block-plugin`
- **Version**: 1.0.0
- **Character Count**: ~15,889
- **Description**: Complete Gutenberg block plugin examples with block.json, React components, InspectorControls, RichText, MediaUpload, and build process

**Usage**:
```bash
augx link examples/gutenberg-block-plugin
```

### MCP Server Examples
- **Module**: <code>examples/mcp-server</code>
- **Version**: 1.0.0
- **Character Count**: ~44,789
- **Description**: Safe JavaScript server and client examples for tools, resources, prompts, local stdio, and remote Streamable HTTP.
- **Contents**: A synthetic-data server skeleton, bounded tool and prompt contracts, local process client, remote client safety helpers, and deterministic SDK tests.
- **Boundaries**: Linking does not install the SDK or start a service. The included server uses stdio only; the remote client needs a separately operated endpoint.

**Usage**:
```bash
augx link examples/mcp-server
augx show examples/mcp-server README.md
```

### REST API Plugin Examples
- **Module**: `examples/rest-api-plugin`
- **Version**: 1.0.0
- **Character Count**: ~40,367
- **Description**: Complete REST API plugin examples with custom endpoints (GET, POST, PUT, DELETE), authentication, validation, error handling, and JavaScript client examples

**Usage**:
```bash
augx link examples/rest-api-plugin
```

### WooCommerce Extension Examples
- **Module**: `examples/woocommerce-extension`
- **Version**: 1.0.0
- **Character Count**: ~24,196
- **Description**: Complete WooCommerce extension examples with custom product fields, checkout customization, payment gateway, order hooks, and WooCommerce best practices

**Usage**:
```bash
augx link examples/woocommerce-extension
```

## Skills System

### Overview
- **Location**: `skills/`
- **Version**: 1.0.0
- **Total Skills**: 4
- **Description**: Token-efficient skill-based system for on-demand AI context injection. Skills are lightweight, focused definitions that replace full modules for specific tasks.

### Key Features
- **Token Reduction**: 97.18% average reduction vs full modules
- **Dynamic Loading**: Load only what you need, when you need it
- **Dependency Resolution**: Automatic dependency management
- **CLI Integration**: Wrap MCP servers and external tools
- **Caching**: Intelligent caching for performance

### Skill Categories

#### Retrieval Skills
- **sdk-query**: Query SDK documentation and code examples
- **context-retrieval**: Retrieve code context using semantic search

#### Analysis Skills
- **code-analysis**: Analyze code for quality and patterns

#### Generation Skills
- **add-mcp-skill**: Generate new MCP-based skills

### Usage

```bash
# List available skills
augx skill list

# Show skill details
augx skill show sdk-query

# Inject skill into context
augx skill inject sdk-query

# Load multiple skills
augx skill load sdk-query context-retrieval

# Validate a skill
augx skill validate skills/retrieval/my-skill.md

# Cache management
augx skill cache-clear
augx skill cache-stats
```

### Token Budget Guidelines
- **Micro skills**: 500-1000 tokens (single focused task)
- **Small skills**: 1000-2000 tokens (simple functionality)
- **Medium skills**: 2000-5000 tokens (moderate complexity)
- **Large skills**: 5000-10000 tokens (complex functionality)

### Performance Benchmarks

Based on `benchmarks/results.json`:

| Scenario | Baseline Tokens | Skill Tokens | Reduction |
|----------|----------------|--------------|-----------|
| SDK Query | 27,706 | 804 | 97.10% |
| Context Retrieval | 27,706 | 1,021 | 96.31% |
| Multiple Skills | 27,706 | 1,825 | 93.41% |
| Workflow Task | 8,804 | 8 | 99.91% |
| Coding Standards | 1,440 | 12 | 99.17% |
| **Average** | - | - | **97.18%** |

### Creating New Skills

See `skills/README.md` for detailed instructions on creating new skills.

**Quick Start**:
1. Choose appropriate category
2. Create skill file: `skills/<category>/<skill-id>.md`
3. Follow skill.md schema
4. Keep within token budget (500-10k tokens)
5. Test with `augx skill validate <skill-id>`

**Automated MCP Skill Creation**:
```bash
# Create a new MCP skill automatically
augx skill create-mcp \
  --name "GitHub MCP" \
  --description "GitHub repository management" \
  --category "integration" \
  --package "@modelcontextprotocol/server-github" \
  --token-budget 2500 \
  --tags "github,repository"
```

### MCP Integration

The skills system integrates with Model Context Protocol (MCP) servers:

```bash
# List MCP servers
augx mcp list

# Add MCP server
augx mcp add github-mcp "npx -y @modelcontextprotocol/server-github"

# Execute MCP tool
augx mcp exec github-mcp search-repos --args '{"query": "augment"}'

# Generate skill wrapper for MCP tool
augx mcp wrap github-mcp search-repos github-search --category retrieval
```

### Meta-Skills

**Meta-skills** are skills that help create or manage other skills:

- **add-mcp-skill**: Automates onboarding of new MCP integrations
  - Generates skill files from templates
  - Validates skill structure
  - Updates documentation
  - Reduces skill creation time from 30+ minutes to < 1 minute

---

## Statistics

- **Total Modules**: 155
- **Coding Standards**: 60
- **Domain Rules**: 37
- **Visual Design**: 1 (included in Domain Rules)
- **Workflows**: 47
- **Legacy Workflow Manifests**: 3
- **Examples**: 8
- **Total Skills**: 4
- **Total Character Count**: ~7,910,341
