# Spec Delta

## MODIFIED Requirements

### Requirement: GUI can search and link the requested coding standards

The GUI SHALL support searching, selecting, static browsing, and project linking for valid modules of type `coding-standards`. It SHALL provide a category browse entry derived from discovered modules, without maintaining a second module registry. Entries with missing or malformed display metadata SHALL be omitted. When a manifest declares a file inventory, browsable content SHALL be limited to that inventory, with README fallback retained for older inventories that omit README.

#### Scenario: Incomplete manifest does not create a partial GUI entry

- **GIVEN** the module tree contains a module manifest with an empty required display field or malformed tags, files, or GUI asset metadata
- **WHEN** the manager builds search, browse, or link choices
- **THEN** the incomplete module SHALL be omitted from GUI choices
- **AND** directories without a module manifest SHALL remain undiscovered

#### Scenario: GUI browsing respects declared files

- **GIVEN** a module declares its browseable files in `files`
- **WHEN** an additional file is placed under its `rules` or `examples` directory without being added to the manifest
- **THEN** the extra file SHALL not appear in GUI browse choices
- **AND** focused inventory checks SHALL report that the on-disk files do not match the declared inventory

#### Scenario: Duplicate manifest file paths are rejected

- **GIVEN** a module manifest declares the same file path more than once, including case or separator variants that resolve to the same path
- **WHEN** Augx validates the manifest or builds GUI choices
- **THEN** validation SHALL report the duplicate inventory entry
- **AND** the GUI SHALL not expose duplicate browse entries for that path

#### Scenario: Browse all discovered coding standards

- **GIVEN** the installed Augx package contains valid manifests for the 58 canonical modules listed in the search scenario
- **WHEN** a user opens `Browse Coding Standards & Tools`
- **THEN** the category list contains each canonical module for browsing and linking

#### Scenario: Search and link every requested coding standard

- **GIVEN** the installed Augx package contains all 58 requested module manifests
- The canonical IDs are `coding-standards/angular`, `coding-standards/ansible`, `coding-standards/appium`, `coding-standards/assembly`, `coding-standards/aws`, `coding-standards/azure`, `coding-standards/bash`, `coding-standards/c`, `coding-standards/cordova`, `coding-standards/cpp`, `coding-standards/csharp`, `coding-standards/css`, `coding-standards/data-protection`, `coding-standards/dart`, `coding-standards/django`, `coding-standards/flask`, `coding-standards/flutter`, `coding-standards/fortran`, `coding-standards/fsharp`, `coding-standards/go`, `coding-standards/google-cloud`, `coding-standards/graphql`, `coding-standards/haskell`, `coding-standards/html`, `coding-standards/html-css-js`, `coding-standards/java`, `coding-standards/jenkins`, `coding-standards/jest`, `coding-standards/js`, `coding-standards/kotlin`, `coding-standards/lua`, `coding-standards/lean`, `coding-standards/matlab`, `coding-standards/nodejs`, `coding-standards/nestjs`, `coding-standards/nextjs`, `coding-standards/perl`, `coding-standards/php`, `coding-standards/playwright`, `coding-standards/powershell`, `coding-standards/python`, `coding-standards/python-ml-ai`, `coding-standards/q`, `coding-standards/r`, `coding-standards/rails`, `coding-standards/react`, `coding-standards/react-native-testing-library`, `coding-standards/ruby`, `coding-standards/rust`, `coding-standards/scala`, `coding-standards/spring`, `coding-standards/sql`, `coding-standards/svelte`, `coding-standards/swift`, `coding-standards/tensorflow`, `coding-standards/terraform`, `coding-standards/typescript`, and `coding-standards/vue`.
- **WHEN** a user searches for each canonical module ID and selects it for linking
- **THEN** each module is linked under its canonical ID exactly once and unrelated existing links remain intact

#### Scenario: Search distinguishes Angular from TypeScript and React

- **GIVEN** the Angular, TypeScript, and React manifests are available
- **WHEN** a user searches for `Angular`, `angular-standards`, or the Angular canonical ID
- **THEN** the Angular module is discoverable by its own metadata
- **AND** TypeScript and React remain separate coding-standards choices

#### Scenario: Search distinguishes both Python modules

- **GIVEN** both Python manifests are available and `coding-standards/python` is already linked
- **WHEN** a user searches for `Python` and selects `coding-standards/python-ml-ai` to link
- **THEN** both canonical IDs remain separate choices and both links remain present after the manager refreshes

#### Scenario: Search distinguishes F# from other languages

- **GIVEN** the F#, C#, Q#, and Fortran manifests are available
- **WHEN** a user searches for `F#`, `fsharp`, `F sharp`, or `f-sharp`
- **THEN** the F# module is returned exactly once under `coding-standards/fsharp`
- **AND** C#, Q#, and Fortran are not returned as F# modules

#### Scenario: Search distinguishes Ruby from unrelated standards

- **GIVEN** the Ruby and other language or framework manifests are available
- **WHEN** a user searches for ruby, ruby-standards, or another Ruby-specific tag
- **THEN** the Ruby module is returned exactly once under `coding-standards/ruby`
- **AND** unrelated languages and framework modules are not merged into the Ruby result

#### Scenario: Search distinguishes Rails from Ruby

- **GIVEN** the Rails framework and Ruby language manifests are available
- **WHEN** a user searches for Rails, rails-standards, or `coding-standards/rails`
- **THEN** the Rails module is returned exactly once under `coding-standards/rails`
- **AND** the Ruby module is not returned for the Rails-specific query
- **AND** Ruby-specific searches continue to return `coding-standards/ruby` exactly once

#### Scenario: Search distinguishes Dart from unrelated standards

- **GIVEN** the Dart and other language or framework manifests are available
- **WHEN** a user searches for `Dart`, `dart-standards`, `dart-sdk`, or another Dart-specific tag
- **THEN** the Dart module is returned exactly once under `coding-standards/dart`
- **AND** unrelated languages and framework modules are not merged into the Dart result

#### Scenario: Search distinguishes Flutter from Dart

- **GIVEN** the Flutter framework and Dart language modules are available
- **WHEN** a user searches for `Flutter`, `flutter-standards`, `flutter-ui`, or `coding-standards/flutter`
- **THEN** the Flutter module is returned exactly once under `coding-standards/flutter`
- **AND** the Dart module remains a separate language-focused choice and is not returned as Flutter guidance

#### Scenario: Search distinguishes Svelte from framework and language choices

- **GIVEN** Svelte, JavaScript, TypeScript, and React manifests are available
- **WHEN** a user searches for Svelte, svelte-standards, svelte-framework, svelte-components, svelte-runes, or coding-standards/svelte
- **THEN** the Svelte module is returned exactly once under coding-standards/svelte
- **AND** a SvelteKit-only query and JavaScript, TypeScript, and React searches do not select the Svelte module

#### Scenario: Browse Svelte source documentation as static text

- **GIVEN** a user opens Svelte module details in the GUI
- **WHEN** the user selects README.md, a rule, sources.md, or an example
- **THEN** the selected file is displayed as text without being executed

#### Scenario: Search distinguishes R from unrelated standards

- **GIVEN** the R and other language or framework manifests are available
- **WHEN** a user searches for `coding-standards/r`, `r-standards`, `r-language`, or `base-r`
- **THEN** the R module is returned exactly once under `coding-standards/r`
- **AND** unrelated languages and framework modules remain separate choices

#### Scenario: Search distinguishes Kotlin from Java and Spring

- **GIVEN** the Kotlin, Java, and Spring manifests are available
- **WHEN** a user searches for `Kotlin`, `kotlin-standards`, `kotlin-lang`, or `kotlin-language`
- **THEN** the Kotlin module is returned exactly once under `coding-standards/kotlin`
- **AND** Java and Spring remain separate coding-standards choices

#### Scenario: Lua search finds the standard Lua module

- **GIVEN** the standard Lua module manifest is available
- **WHEN** a user searches for `Lua`, `lua-standards`, `lua-language`, or `coding-standards/lua`
- **THEN** the result is the single `coding-standards/lua` module with its actual metadata and tags
- **AND** an unrelated language search does not return the Lua module

#### Scenario: Search distinguishes Vue from adjacent frameworks

- **GIVEN** the Vue, TypeScript, React, and Angular manifests are available
- **WHEN** a user searches for `Vue`, `Vue.js`, `vuejs`, `Vue 3`, `vue-3`, `Vue SFC`, `vue-sfc`, or `coding-standards/vue`
- **THEN** the Vue module is returned exactly once under `coding-standards/vue`
- **AND** TypeScript, React, and Angular remain separate coding-standards choices

#### Scenario: Search distinguishes Next.js from React and TypeScript

- **GIVEN** the Next.js, React, TypeScript, and Angular manifests are available
- **WHEN** a user searches for `Next.js`, `NextJS`, `nextjs`, or `coding-standards/nextjs`
- **THEN** the Next.js module is returned exactly once under `coding-standards/nextjs`
- **AND** React, TypeScript, and Angular remain separate coding-standards choices

#### Scenario: Search distinguishes GraphQL coding standards from API design guidance

- **GIVEN** both `coding-standards/graphql` and `domain-rules/api-design` are available
- **WHEN** a user searches for GraphQL, graphql-standards, GraphQL schema, SDL, or gql and inspects the GraphQL coding-standards module
- **THEN** `coding-standards/graphql` is shown once with its manifest metadata and declared README, rules, and examples
- **AND** `domain-rules/api-design` remains a separate module
- **AND** the existing generic GUI browse and link flow is used

#### Scenario: Search distinguishes NestJS from Node.js and Next.js

- **GIVEN** the NestJS, Node.js, and Next.js manifests are available
- **WHEN** a user searches for `NestJS`, `Nest.js`, `nestjs-standards`, or `coding-standards/nestjs` and opens the result
- **THEN** `coding-standards/nestjs` appears exactly once with its manifest metadata and declared README, rules, and examples
- **AND** the Node.js and Next.js modules remain separate choices
- **AND** the existing generic GUI browse, link, and unlink flow is used

#### Scenario: Search distinguishes Lean from Q#

- **GIVEN** the Lean and Q# manifests are available in the installed Augx package
- **WHEN** a user searches for `Lean`, `Lean 4`, `lean4`, `lean-standards`, or `coding-standards/lean` and opens the Lean result
- **THEN** `coding-standards/lean` appears exactly once with its manifest metadata and declared README, rules, and examples
- **AND** Q# remains a separate module
- **AND** browsing, linking, and unlinking use the generic GUI flow and preserve unrelated project configuration

#### Scenario: Search Scala without merging language versions

- **GIVEN** valid Scala, Java, and Kotlin standards manifests are available
- **WHEN** a user searches for `Scala`, `scala-standards`, `Scala 2.13`, `Scala 3`, or `coding-standards/scala`
- **THEN** the single Scala result is `coding-standards/scala`, with Scala 2.13 and Scala 3 kept as version tracks within that module
- **AND** Java and Kotlin remain separate coding-standards choices
- **AND** the user can browse, link, and unlink Scala through the generic GUI flow

#### Scenario: Search distinguishes Haskell standards

- **GIVEN** the Haskell module manifest is available in the installed Augx package
- **WHEN** a user searches for `Haskell`, `haskell-standards`, `Haskell 2010`, `GHC`, or `coding-standards/haskell`
- **THEN** the single Haskell result is `coding-standards/haskell` with its own manifest metadata and declared README, rules, and examples
- **AND** the user can browse, link, and unlink the static module through the generic GUI flow

#### Scenario: Search distinguishes MATLAB from GNU Octave

- **GIVEN** the MATLAB manifest is available in the installed Augx package
- **WHEN** a user searches for `MATLAB`, `matlab-language`, `matlab-standards`, or `coding-standards/matlab`
- **THEN** the single MATLAB result is `coding-standards/matlab` with its manifest metadata and declared static assets
- **AND** an Octave-only search does not select the MATLAB module
- **AND** browsing, linking, and unlinking use the generic GUI flow and preserve unrelated project configuration

#### Scenario: Search and browse Flask standards

- **GIVEN** the installed Augx package contains the valid `coding-standards/flask` manifest and its declared assets
- **WHEN** a user searches for `Flask`, `flask-standards`, `flask-framework`, or `coding-standards/flask`, opens the module, and browses its README, rules, sources, and examples
- **THEN** the Flask module appears exactly once with its manifest metadata and every declared asset is shown as static text
- **AND** the generic GUI link and unlink flow preserves unrelated modules, pins, and project settings

#### Scenario: Flask discovery preserves Python and Django identities

- **GIVEN** the Python, Django, and Flask standards manifests are available
- **WHEN** a user searches for `Python`, `Django`, and `Flask`
- **THEN** the Python and Django modules remain available under their existing canonical IDs
- **AND** the Flask-specific search returns `coding-standards/flask` exactly once

#### Scenario: Search and browse Jenkins standards

- **GIVEN** the installed Augx package contains the valid `coding-standards/jenkins` manifest and its declared assets
- **WHEN** a user searches for Jenkins, Jenkinsfile, Jenkins Pipeline, a Jenkins-specific CI/CD tag, or the canonical ID, then browses the README, rules, sources, and examples
- **THEN** the module appears exactly once with its metadata and each declared asset is displayed as static text
- **AND** generic Groovy searches do not select Jenkins guidance
- **AND** generic GUI link, repeat-link, cancellation, and unlink operations preserve unrelated module records, pins, and settings

## ADDED Requirements

### Requirement: Data Protection standards use the canonical GUI module flow

The terminal manager SHALL discover `coding-standards/data-protection` from its manifest and use existing category browsing, search, details, static asset browsing, and reversible link workflows. It SHALL preserve this module's identity alongside general security and provider-specific modules without a special-case registry.

#### Scenario: Search and inspect Data Protection standards

- **GIVEN** the Data Protection, general security, and cloud-specific manifests are available
- **WHEN** a user searches for the canonical ID or a Data Protection-specific alias and opens the result
- **THEN** `coding-standards/data-protection` appears once with its own metadata in the coding-standards category
- **AND** general security and provider-specific modules remain distinct

#### Scenario: Browse module guidance as static text

- **GIVEN** a user opens Data Protection module details through `augx gui`
- **WHEN** the user browses the README, rules, sources, and examples
- **THEN** each declared GUI asset is displayed as text without being executed
- **AND** the manifest is not exposed as guidance content

#### Scenario: Link and unlink while preserving project configuration

- **GIVEN** a disposable consumer project contains unrelated module records, pins, settings, and user-authored files
- **WHEN** a user links Data Protection, repeats the link, cancels an unlink, and confirms a later unlink through the GUI
- **THEN** the module is linked at most once and removed only after confirmation
- **AND** cancellation and completed unlink preserve all unrelated project data

#### Scenario: Verify Data Protection in an installed package

- **GIVEN** the Augx package contains the Data Protection manifest and declared inventory
- **WHEN** package verification searches, validates, shows, browses, links, and unlinks the module in a disposable consumer
- **THEN** the canonical ID and every declared asset remain available through the installed generic manager
- **AND** unrelated consumer configuration remains unchanged
