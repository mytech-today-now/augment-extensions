# Coding Standards Specifications

This directory contains OpenSpec specifications for coding standards modules in Augment Extensions.

## Overview

Coding standards modules provide comprehensive guidelines for writing clean, maintainable, and consistent code across different programming languages and frameworks.

### [Jenkins Pipeline Coding Standards](./jenkins/spec.md)
- **Module**: `augment-extensions/coding-standards/jenkins/`
- **Canonical ID**: `coding-standards/jenkins`
- **Version**: 1.0.0
- **Scope**: Project-agnostic Jenkins Pipeline guidance for compatibility, Jenkinsfiles, agents, credentials, plugins, shared libraries, SCM delivery, artifacts, validation, and maintenance.
- **Compatibility**: The consuming project's Jenkins, Java, plugins, agents, and toolchain remain authoritative.
- **Examples**: Static Declarative Pipeline and shared-library examples with placeholders; no live controller or credentials required.

## Specifications

### [Access Control Coding Standards](./access-control/spec.md)
- **Module**: `augment-extensions/coding-standards/access-control/`
- **Canonical ID**: `coding-standards/access-control`
- **Version**: 1.0.0
- **Scope**: Project-agnostic cross-language guidance for authorization foundations, RBAC, ABAC, ReBAC, policy-as-code, object and tenant checks, privileged actions, caching, and revocation.
- **Compatibility**: The consuming project's identity, policy, framework, provider, and authorization engine remain authoritative. The module adds no Augx enforcement.
- **Examples**: Static fictional review material with labeled pseudocode and both permitted and denied cases.

### [OWASP Secure Coding Standards](./owasp/spec.md)
- **Module**: `augment-extensions/coding-standards/owasp/`
- **Canonical ID**: `coding-standards/owasp`
- **Version**: 1.0.0
- **Scope**: Project-agnostic secure implementation guidance mapped to OWASP Top 10:2025 and version-qualified ASVS 5.0.0 requirements.
- **Compatibility**: The consuming project's supported technologies, deployment settings, and security policy remain authoritative. The module adds no runtime enforcement or certification claim.
- **Examples**: Static TypeScript, JavaScript, and Python examples for parameterized queries, process arguments, and safe output boundaries.

### [MATLAB Coding Standards](./matlab/spec.md)
- **Module**: `augment-extensions/coding-standards/matlab/`
- **Canonical ID**: `coding-standards/matlab`
- **Version**: 1.0.0
- **Scope**: Project-agnostic MATLAB guidance for release baselines, functions, array and data contracts, numerical correctness, safe resources, testing, performance, security, and portability.
- **Compatibility**: Sets no universal MATLAB release, toolbox, platform, or deployment baseline. GNU Octave is a separate implementation and is not implied as a supported substitute.
- **Examples**: Built-in-only static MATLAB files for validated row scaling, tolerance comparisons, function-based tests, and exact temporary-file cleanup.

### [Ansible Coding Standards](./ansible/spec.md)
- **Module**: `augment-extensions/coding-standards/ansible/`
- **Canonical ID**: `coding-standards/ansible`
- **Version**: 1.0.0
- **Scope**: Project-agnostic Ansible automation guidance for playbooks, roles, variables, inventory targeting, safe execution, secrets, validation, and maintenance.
- **Baseline policy**: The consuming project's supported Ansible Core and Python versions, collections, platforms, inventory, execution environment, security policy, and deployment process remain authoritative.
- **Examples**: Static `ansible.builtin` examples with a role interface, handler, representative inventory, failure handling, and external secret reference. No real hosts or credentials are included.

### [MATLAB Coding Standards](./matlab/spec.md)
- **Module**: augment-extensions/coding-standards/matlab/
- **Canonical ID**: coding-standards/matlab
- **Version**: 1.0.0
- **Scope**: Project-agnostic MATLAB guidance for release baselines, functions, array and data contracts, numerical correctness, safe resources, testing, performance, security, and portability.
- **Compatibility**: Sets no universal MATLAB release, toolbox, platform, or deployment baseline. GNU Octave is a separate implementation and is not implied as a supported substitute.
- **Examples**: Built-in-only static MATLAB files for validated row scaling, tolerance comparisons, function-based tests, and exact temporary-file cleanup.

### [F# Coding Standards](./fsharp/spec.md)
- **Module**: `augment-extensions/coding-standards/fsharp/`
- **Canonical ID**: `coding-standards/fsharp`
- **Version**: 1.0.0
- **Scope**: Baseline-aware F# language guidance for functional design, types, state, validation, collections, async and task interoperation, .NET APIs, security, testing, and tooling.
- **Examples**: Dependency-free .NET console project demonstrating domain modeling, `Result`, sequences, and cancellation-aware task interoperation.
- **Baseline policy**: The consuming project's selected SDK, target framework, language version, runtime, packages, and platforms remain authoritative.

### [Angular Coding Standards](./angular/spec.md)
- **Module**: `augment-extensions/coding-standards/angular/`
- **Canonical ID**: `coding-standards/angular`
- **Version**: 1.0.0
- **Scope**: Version-aware Angular application practices for components, templates, dependency injection, state, forms, routing, HTTP, security, accessibility, testing, and rendering.
- **Compatibility**: Targets supported Angular 21 and 22. Examples use APIs available in Angular 21; Signal Forms are identified as a version-specific Angular 22 option.
- **Examples**: Static signal-state and validated, cancellable search examples. General TypeScript guidance remains in the separate TypeScript module.

### [Appium Coding Standards](./appium/spec.md)
- **Module**: `augment-extensions/coding-standards/appium/`
- **Canonical ID**: `coding-standards/appium`
- **Version**: 1.0.0
- **Scope**: Project-agnostic Appium guidance for client and server compatibility, driver responsibilities, sessions, locators, waits, contexts, gestures, isolation, diagnostics, accessibility, and CI.
- **Compatibility**: No universal Appium, client, driver, OS, SDK, device, or provider baseline is imposed. Consumer project configuration and current official compatibility documentation remain authoritative.
- **Examples**: Static JSON capabilities and an optional Python Android smoke example with explicit local server, driver, SDK, emulator, and synthetic app prerequisites. No environment is provisioned or contacted by the module.

### [Assembly Coding Standards](./assembly/spec.md)
- **Module**: `augment-extensions/coding-standards/assembly/`
- **Canonical ID**: `coding-standards/assembly`
- **Version**: 1.0.0
- **Scope**: Project-agnostic low-level engineering with target-specific guidance for x86-64 NASM, Linux ELF64, and the System V AMD64 ABI.
- **Compatibility**: MASM, GNU AT&T syntax, Microsoft x64, other processor families, kernel, firmware, and direct system-call code are outside this module's scope.
- **Examples**: Offline NASM functions and a standard C11 harness with explicit memory and overflow contracts.

### [Dart Coding Standards](./dart/spec.md)
- **Module**: `augment-extensions/coding-standards/dart/`
- **Canonical ID**: `coding-standards/dart`
- **Version**: 1.0.0
- **Scope**: Project-agnostic Dart guidance for SDK compatibility, types, APIs, collections, asynchronous code, package security, testing, and maintenance.
- **Compatibility**: Uses a Dart 3.0 baseline. The consuming project's declared SDK, language version, runtime, dependencies, and platform targets remain authoritative.
- **Examples**: Dependency-free Dart SDK examples for records and patterns, JSON validation, stream cleanup, and native isolate work.

### [Flutter Coding Standards](./flutter/spec.md)
- **Module**: `augment-extensions/coding-standards/flutter/`
- **Canonical ID**: `coding-standards/flutter`
- **Version**: 1.0.0
- **Scope**: Project-agnostic Flutter framework guidance for widget composition, lifecycle, application architecture, adaptive UI, accessibility, platform integration, testing, and performance.
- **Compatibility**: No fixed minimum. The checked example baseline is Flutter 3.50.3 with Dart 3.14.3; the consuming project's declared Flutter and Dart SDK constraints remain authoritative.
- **Examples**: Complete local Flutter app examples for adaptive navigation, validated forms, asynchronous task states, resource disposal, and accessibility testing.

### [Haskell Coding Standards](./haskell/spec.md)
- **Module**: `augment-extensions/coding-standards/haskell/`
- **Canonical ID**: `coding-standards/haskell`
- **Version**: 1.0.0
- **Scope**: Project-agnostic Haskell guidance for compiler baselines, types and API design, purity, laziness, errors, IO, resources, concurrency, testing, packaging, and security.
- **Compatibility**: No fixed GHC minimum. The examples use Haskell 2010 syntax and declare a sample `base` bound; the consuming project's compiler and package configuration remain authoritative.
- **Examples**: A small Cabal package with an abstract validated quantity type, a command-line IO boundary, and dependency-free tests.

### [TensorFlow Coding Standards](./tensorflow/spec.md)
- **Module**: `augment-extensions/coding-standards/tensorflow/`
- **Canonical ID**: `coding-standards/tensorflow`
- **Version**: 1.0.0
- **Scope**: Project-agnostic TensorFlow and Keras guidance for compatibility baselines, tensor contracts, models and training, `tf.data`, execution, performance, serialization, testing, and artifact safety.
- **Compatibility**: Sets no universal TensorFlow, Keras, Python, platform, CUDA, or accelerator matrix. The optional CPU example pins TensorFlow 2.16.1 and is not a consumer support promise.
- **Examples**: Inline synthetic regression values, CPU training, shape and finite-value checks, and a local `.keras` save/load round trip.

### [Kotlin Coding Standards](./kotlin/spec.md)
- **Module**: `augment-extensions/coding-standards/kotlin/`
- **Canonical ID**: `coding-standards/kotlin`
- **Version**: 1.0.0
- **Scope**: Project-agnostic Kotlin guidance for type and nullability contracts, APIs, data modeling, collections, errors, resources, structured concurrency, Flow, testing, security, performance, and interoperability.
- **Compatibility**: The consuming project's compiler, language/API versions, target, dependencies, and platform support remain authoritative. Android, Kotlin/JVM, and Kotlin Multiplatform guidance is conditional.
- **Examples**: Dependency-free common and JVM examples plus a `kotlinx.coroutines` example with explicit prerequisites and commands.

### [Svelte Coding Standards](./svelte/spec.md)
- **Module**: augment-extensions/coding-standards/svelte/
- **Canonical ID**: coding-standards/svelte
- **Version**: 1.0.0
- **Scope**: Project-agnostic Svelte component guidance for component contracts, Svelte 5 reactivity, accessibility, security, SSR, and maintenance.
- **Compatibility**: No consumer version is imposed. Static examples use Svelte 5 syntax; SvelteKit and other ecosystem tools are optional.
- **Examples**: Static component contracts and accessible asynchronous search using local sample data.

### [Scala Coding Standards](./scala/spec.md)
- **Module**: `augment-extensions/coding-standards/scala/`
- **Canonical ID**: `coding-standards/scala`
- **Version**: 1.0.0
- **Scope**: Project-agnostic Scala language guidance for baselines, type-safe APIs, collections, errors, resources, asynchronous work, testing, security, and maintenance.
- **Compatibility**: Covers Scala 2.13 and Scala 3. The consumer's pinned compiler, build, runtime, supported versions, and targets remain authoritative; the examples are labeled by version line.
- **Examples**: A shared Scala 2.13-compatible domain example and a separate Scala 3 enum and opaque type example.

### [Lua Coding Standards](./lua/spec.md)
- **Module**: `augment-extensions/coding-standards/lua/`
- **Canonical ID**: `coding-standards/lua`
- **Version**: 1.0.0
- **Scope**: Project-agnostic standard Lua guidance for source organization, lexical scope, tables, modules, errors, resources, coroutines, security, testing, C API boundaries, and measured performance.
- **Compatibility**: Targets standard Lua 5.4 and 5.5; examples use their common Lua 5.4-compatible subset. LuaJIT 2.1 is a separate optional track, and Luau is outside scope.
- **Examples**: Dependency-free Lua examples for a validated catalog, command-line file counting, and cooperative coroutines, with exact local commands.

### [Lean Coding Standards](./lean/spec.md)
- **Module**: `augment-extensions/coding-standards/lean/`
- **Canonical ID**: `coding-standards/lean`
- **Version**: 1.0.0
- **Scope**: Lean 4 language guidance for project baselines, declarations, proof construction, elaboration, recursion, testing, and trust boundaries.
- **Compatibility**: The consuming project's Lean toolchain and dependencies remain authoritative. Mathlib-specific recommendations are identified separately from Lean language guidance.
- **Examples**: Dependency-free Lake library pinned to Lean 4.37.1, using core Lean with no Mathlib dependency.

### [NestJS Coding Standards](./nestjs/spec.md)
- **Module**: `augment-extensions/coding-standards/nestjs/`
- **Canonical ID**: `coding-standards/nestjs`
- **Version**: 1.0.0
- **Scope**: Project-agnostic NestJS guidance for feature modules, dependency injection, request boundaries, validation, authorization, security, persistence, lifecycle, testing, and operations.
- **Compatibility**: The consuming project's supported NestJS, TypeScript, Node.js, package manager, HTTP adapter, deployment, and test stack remain authoritative. Optional ecosystem packages are conditional.
- **Examples**: Static Orders feature module, controller, provider, runtime DTO, repository token, bootstrap configuration, and optional end-to-end test.

### [Next.js Coding Standards](./nextjs/spec.md)
- **Module**: `augment-extensions/coding-standards/nextjs/`
- **Canonical ID**: `coding-standards/nextjs`
- **Version**: 1.0.0
- **Scope**: Project-agnostic Next.js guidance for router selection, Server and Client Components, rendering, caching, route handlers, Server Actions, security, accessibility, assets, performance, testing, and maintenance.
- **Compatibility**: Consumer framework, React, TypeScript, Node.js, router, build, and test versions remain authoritative. The dated support snapshot and version-specific behavior are linked to official documentation.
- **Examples**: Static App Router patterns for a server-rendered page, bounded client filter, validated route, and accessible loading and error states. Generic JavaScript and TypeScript suffixes do not select Next.js automatically.

### [Node.js Coding Standards](./nodejs/spec.md)
- **Module**: `augment-extensions/coding-standards/nodejs/`
- **Canonical ID**: `coding-standards/nodejs`
- **Version**: 1.0.0
- **Scope**: Project-agnostic Node.js runtime and server-side guidance for package interfaces, asynchronous work, process lifecycle, configuration, I/O, security, testing, diagnostics, and performance.
- **Compatibility**: The consumer's declared Node.js, package manager, platform, CI, deployment, and native dependency baselines remain authoritative. The official release snapshot is dated and linked to primary Node.js documentation.
- **Examples**: Static CommonJS and ESM entry points, validated non-secret configuration, and bounded fixed-argument child-process invocation. No external dependency or live service is required.

### [Vue Coding Standards](./vue/spec.md)
- **Module**: `augment-extensions/coding-standards/vue/`
- **Canonical ID**: `coding-standards/vue`
- **Version**: 1.0.0
- **Scope**: Project-agnostic Vue guidance for SFCs, component contracts, TypeScript integration, reactivity, async flows, accessibility, security, rendering, SSR, testing, and maintenance.
- **Compatibility**: The consumer's declared Vue, TypeScript, SFC compiler, runtime, build, test, and platform baselines remain authoritative. Nuxt, Pinia, Vue Router, and other ecosystem tools are conditional.
- **Examples**: Static Vue 3.3+ component contract, lifecycle-aware search composable, and accessible async form examples for inspection and validation in a configured consumer project.

### [AWS Coding Standards](./aws/spec.md)
- **Module**: `augment-extensions/coding-standards/aws/`
- **Version**: 1.0.0
- **Scope**: Cross-language guidance for AWS identity, SDK use, data protection, resilience, infrastructure changes, operations, and cost.
- **Contents**: Six focused rules and static IAM and CloudFormation examples. AWS remains a platform capability with no programming-language mapping.

### [Azure Coding Standards](./azure/spec.md)
- **Module**: `augment-extensions/coding-standards/azure/`
- **Version**: 1.0.0
- **Scope**: Cross-language guidance for Microsoft Entra identity, Azure RBAC, managed identities, SDK reliability, data and network protection, resilience, infrastructure changes, observability, and cost.
- **Contents**: Six focused rules and static Azure RBAC and ARM examples. Azure remains a platform capability with no programming-language mapping.

### [Data Protection Coding Standards](./data-protection/spec.md)
- **Module**: `augment-extensions/coding-standards/data-protection/`
- **Canonical ID**: `coding-standards/data-protection`
- **Version**: 1.0.0
- **Scope**: Project-agnostic cross-language guidance for data classification, encryption at rest and in transit, key management, tokenization, retention, secure deletion, and logging hygiene.
- **Policy**: The consuming project's classification scheme, legal obligations, approved cryptography, key custody, retention schedule, and deletion controls remain authoritative.
- **Examples**: Static review scenarios use synthetic identifiers and contain no credentials, real personal data, or live provider configuration.

### [Google Cloud Coding Standards](./google-cloud/spec.md)
- **Module**: `augment-extensions/coding-standards/google-cloud/`
- **Version**: 1.0.0
- **Scope**: Cross-language Google Cloud guidance for resource hierarchy, IAM, workload identity, API reliability, data protection, resilience, infrastructure changes, observability, and cost.
- **Contents**: Six focused rules and static Terraform examples for scoped project IAM and private Cloud Storage. Google Cloud remains a platform capability with no programming-language mapping. GCS is a search alias, not a separate Storage-only module.

### [GraphQL Coding Standards](./graphql/spec.md)
- **Module**: `augment-extensions/coding-standards/graphql/`
- **Canonical ID**: `coding-standards/graphql`
- **Version**: 1.0.0
- **Scope**: Framework-neutral GraphQL guidance for SDL, operation and input contracts, resolver and request-context boundaries, errors and null propagation, execution safety, compatibility, transport distinctions, testing, and observability.
- **Compatibility**: The consuming server, GraphQL implementation, schema composition model, transport, and runtime remain authoritative. The module distinguishes core specification requirements from recommendations and transport-specific behavior.
- **Examples**: Static SDL, operation, resolver-boundary, and testing examples. No GraphQL runtime or parser is required.

### [Terraform Coding Standards](./terraform/spec.md)
- **Module**: `augment-extensions/coding-standards/terraform/`
- **Canonical ID**: `coding-standards/terraform`
- **Version**: 1.0.0
- **Scope**: Provider-neutral HCL and Terraform guidance for configuration, dependencies, state, safe change review, refactoring, testing, and operations.
- **Contents**: Six focused rules, reviewed HashiCorp references, and static provider-free examples. Terraform is not a cloud provider or application programming language.

### [Apache Cordova Coding Standards](./cordova/spec.md)
- **Module**: `augment-extensions/coding-standards/cordova/`
- **Version**: 1.0.0
- **Scope**: Project-agnostic Cordova CLI and project structure, platform and toolchain compatibility, native bridge and app lifecycle, plugins and permissions, WebView content security, testing and diagnostics, and signing.
- **Contents**: Seven focused rules, official references checked on 2026-12-04, a lifecycle code example, and a platform validation matrix. Cordova is a framework with no programming-language mapping.

### [Django Coding Standards](./django-standards.md)
- **Module**: `augment-extensions/coding-standards/django/`
- **Version**: 1.0.0
- **Contents**:
  - Version-aware project configuration, apps, URL routing, and WSGI or ASGI selection
  - Models, validation, constraints, migrations, transactions, safe ORM access, and query performance
  - Views, forms, templates, static and uploaded files, and admin customization
  - Authentication, authorization, CSRF, sessions, output safety, secrets, and deployment settings
  - Conditional async, caching, background work, localization, and time-zone practices
  - Django testing and project-selected optional tooling

### [Flask Coding Standards](./flask/spec.md)
- **Module**: `augment-extensions/coding-standards/flask/`
- **Canonical ID**: `coding-standards/flask`
- **Version**: 1.0.0
- **Scope**: Project-agnostic Flask guidance for application setup, routing, contexts, request and response behavior, security boundaries, testing, and WSGI operations.
- **Compatibility**: No consumer version or optional integration is required. Official Flask 3.1.x documentation and the upstream 3.1.3 release were checked on 2026-12-24 as a dated reference only.
- **Examples**: Static factory, blueprint, JSON, Jinja autoescaping, and test-client examples with synthetic data.

### [Python Coding Standards](./python-standards.md)
- **Module**: `augment-extensions/coding-standards/python/`
- **Version**: 1.0.0 (planned)
- **Target Size**: ~15,000-25,000 characters
- **Contents**:
  - Naming conventions (PEP 8)
  - Type hints (PEP 484, 585, 604)
  - Code organization (imports, classes, modules)
  - Error handling (exceptions, context managers)
  - Async patterns (async/await, asyncio)
  - Documentation (docstrings, Google/NumPy style)
  - Testing (pytest, fixtures, parametrize)
  - Code quality tools (Black, Ruff, mypy, isort)

### [Python ML and AI Coding Standards](./python-ml-ai/spec.md)
- **Module**: `augment-extensions/coding-standards/python-ml-ai/`
- **Canonical ID**: `coding-standards/python-ml-ai`
- **Version**: 1.0.0
- **Contents**:
  - Reproducible project and dependency setup, numerical boundaries, and data pipelines
  - Leakage-resistant evaluation, model development, experiment records, and profiling
  - LLM inference and retrieval contracts, testing, serving, monitoring, security, and privacy
- **Examples**: Small local Python examples with optional pandas and scikit-learn dependencies; no downloads or provider calls.

### [React Coding Standards](./react-standards.md)
- **Module**: `augment-extensions/coding-standards/react/`
- **Version**: 1.0.0 (planned)
- **Target Size**: ~20,000-30,000 characters
- **Dependencies**: `typescript-standards`
- **Contents**:
  - Component patterns (functional components, composition)
  - Hooks best practices (useState, useEffect, custom hooks)
  - TypeScript integration (props typing, event handlers)
  - State management (local state, global state, Context API)
  - Performance optimization (React.memo, useMemo, code splitting)
  - Testing (React Testing Library, user behavior)
  - Accessibility (semantic HTML, ARIA, keyboard navigation)
  - Styling (CSS Modules, Styled Components, Tailwind)
  - Error handling (Error Boundaries, async errors)

### [React Native Testing Library Standards](./react-native-testing-library/spec.md)
- **Module**: `augment-extensions/coding-standards/react-native-testing-library/`
- **Canonical ID**: `coding-standards/react-native-testing-library`
- **Type**: `coding-standards`
- **Scope**: Project-agnostic, version-aware RNTL setup, rendering, accessible queries, interactions, asynchronous behavior, isolated mocks, and component-test boundaries.
- **Compatibility**: Follow the consuming project's lockfile and current official guidance. The dated RNTL 14.1.1 snapshot requires React 19 or newer, React Native 0.78 or newer, a Test Renderer version matching the React minor, and Node.js `^22.13.0 || >=24`; Jest >=29 is an optional peer.

### [Ruby Coding Standards](./ruby/spec.md)
- **Module**: `augment-extensions/coding-standards/ruby/`
- **Canonical ID**: `coding-standards/ruby`
- **Version**: 1.0.0
- **Scope**: Project-agnostic Ruby compatibility, idioms, object design, collections, resource lifecycle, errors, gems, testing, concurrency, security, performance, and observability.
- **Examples**: Dependency-free Ruby examples for a validated catalog, block-based file handling, and fixed-argument process execution.
- **Baseline policy**: The consuming project's pinned Ruby version and support matrix remain authoritative. The examples use Ruby 3.4-compatible syntax.

### [R Coding Standards](./r/spec.md)
- **Module**: `augment-extensions/coding-standards/r/`
- **Canonical ID**: `coding-standards/r`
- **Version**: 1.0.0
- **Scope**: Project-agnostic base R guidance for data types, transformations, function contracts, lexical scope, conditions, package APIs, testing, reproducibility, imports, security, and measured performance.
- **Compatibility**: Does not impose a minimum R version. The latest stable release checked is R 4.6.2, released 2026-10-29; the consuming project's declared baseline remains authoritative.
- **Examples**: Six offline, dependency-free base R examples. Posit and tidyverse references are optional; the module does not require them.

### [Rails Coding Standards](./rails/spec.md)
- **Module**: `augment-extensions/coding-standards/rails/`
- **Canonical ID**: `coding-standards/rails`
- **Version**: 1.0.0
- **Scope**: Project-agnostic Ruby on Rails guidance for compatibility, application structure, routing, controllers, Active Record, views, security, testing, optional Rails components, performance, operations, and maintenance.
- **Examples**: Static Rails source examples and tests using synthetic records; no Rails runtime or database is installed or invoked by the module.
- **Baseline policy**: The consuming project's pinned Ruby and Rails support matrix remains authoritative. The examples use Rails 8.1 APIs and Ruby 3.4-compatible syntax.

### [HTML/CSS/JavaScript Coding Standards](./html-css-js-standards.md)
- **Module**: `augment-extensions/coding-standards/html-css-js/`
- **Version**: 1.0.0 (planned)
- **Target Size**: ~25,000-35,000 characters
- **Contents**:
  - HTML standards (semantic HTML, accessibility, structure)
  - CSS standards (naming conventions, BEM, organization)
  - CSS modern features (Grid, Flexbox, custom properties)
  - JavaScript standards (ES6+, const/let, arrow functions)
  - Code organization (modules, imports, structure)
  - DOM manipulation (queries, event handling, delegation)
  - Async patterns (async/await, Fetch API, promises)
  - Performance (debounce, lazy loading, critical CSS)
  - Tooling (ESLint, Prettier, Stylelint)
  - Browser compatibility (feature detection, polyfills)

## Implementation Plan

### Phase 1: Python Coding Standards
1. Create module directory structure
2. Write `module.json` with metadata
3. Create `README.md` with overview
4. Write rule files:
   - `naming-conventions.md`
   - `type-hints.md`
   - `code-organization.md`
   - `error-handling.md`
   - `async-patterns.md`
   - `documentation.md`
   - `testing.md`
5. Create example files:
   - `best-practices.py`
   - `async-examples.py` (optional)
   - `type-hints-examples.py` (optional)
6. Calculate character count
7. Update `MODULES.md` catalog

### Phase 2: React Coding Standards
1. Create module directory structure
2. Write `module.json` with metadata (include typescript-standards dependency)
3. Create `README.md` with overview
4. Write rule files:
   - `component-patterns.md`
   - `hooks-best-practices.md`
   - `typescript-integration.md`
   - `state-management.md`
   - `performance.md`
   - `testing.md`
   - `accessibility.md`
   - `styling.md`
   - `error-handling.md`
5. Create example files:
   - `component-examples.tsx`
   - `hooks-examples.tsx`
   - `testing-examples.tsx` (optional)
6. Calculate character count
7. Update `MODULES.md` catalog

### Phase 3: HTML/CSS/JS Coding Standards
1. Create module directory structure
2. Write `module.json` with metadata
3. Create `README.md` with overview
4. Write rule files:
   - `html-standards.md`
   - `css-standards.md`
   - `css-modern-features.md`
   - `javascript-standards.md`
   - `dom-manipulation.md`
   - `async-patterns.md`
   - `performance.md`
   - `tooling.md`
5. Create example files:
   - `html-examples.html`
   - `css-examples.css`
   - `javascript-examples.js`
   - `responsive-layout.html` (optional)
6. Calculate character count
7. Update `MODULES.md` catalog

## Common Patterns

All coding standards modules MUST:
- Follow the standard module structure (`module.json`, `README.md`, `rules/`, `examples/`)
- Use semantic versioning starting at 1.0.0
- Include comprehensive examples
- Calculate and document character count
- Be cataloged in `MODULES.md`
- Be project-agnostic and reusable

All coding standards modules SHOULD:
- Target 15,000-35,000 characters depending on scope
- Include both positive (✅) and negative (❌) examples
- Provide clear, actionable guidelines
- Reference official style guides and standards
- Include tooling recommendations

## Dependencies

- **React Standards** depends on **TypeScript Standards** (React + TypeScript is the recommended approach)
- **Python Standards** has no dependencies
- **HTML/CSS/JS Standards** has no dependencies

## Related Specifications

- [Augment Extensions Specification](../augment-extensions/spec.md) - Overall module system
- [TypeScript Standards](../../augment-extensions/coding-standards/typescript/) - Existing TypeScript module

## Success Criteria

Each coding standards module is considered complete when:
- ✅ All required files are created
- ✅ Character count is within target range
- ✅ Examples are comprehensive and working
- ✅ `MODULES.md` is updated
- ✅ Module is tested with AI agents
- ✅ Documentation is clear and actionable

