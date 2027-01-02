# terminal-manager Specification

## Purpose

Provide canonical module discovery, scoped link management, static guidance browsing and explicit isolated decision operations through the existing terminal manager.

## Requirements

### Requirement: MATLAB stays distinct from GNU Octave in the module manager

The manager SHALL discover the canonical MATLAB coding-standards manifest, return it once for MATLAB-specific identifiers, and show its declared static assets. It SHALL support reversible GUI and CLI linking. MATLAB searches SHALL exclude GNU Octave and unrelated languages, and browsing SHALL display static text without executing MATLAB code.

#### Scenario: Search and browse MATLAB

- **GIVEN** the installed package includes the MATLAB manifest
- **WHEN** a user searches for MATLAB, matlab-language, matlab-standards, or coding-standards/matlab and opens the result
- **THEN** the single result is coding-standards/matlab with its own metadata and declared static assets
- **AND** an Octave-only query does not return MATLAB

#### Scenario: Link and unlink MATLAB without changing sibling settings

- **GIVEN** a project has existing module links and unrelated settings
- **WHEN** a user links and then unlinks coding-standards/matlab through the GUI or CLI
- **THEN** MATLAB is linked at most once and is removed on unlink
- **AND** all pre-existing links, pins, and settings are retained

### Requirement: Canonical module browsing and search

The terminal manager SHALL discover every valid module manifest in the installed module tree regardless of supported type, retain canonical IDs, show real metadata and linked versions, and search IDs, manifest/display names, descriptions and actual tags case-insensitively. It SHALL provide static access to canonical guidance, templates and examples without executing module content. Collection filtering SHALL retain only collections whose modules are available.

#### Scenario: Future module becomes available
- **GIVEN** a valid module manifest is added under a supported module tree, including a module type that was previously hidden
- **WHEN** the terminal manager discovers modules
- **THEN** the module is available for browsing, search and scoped linking without a registry edit

#### Scenario: Installed package preserves the source inventory
- **GIVEN** a package is built from a source tree containing valid module manifests
- **WHEN** the installed-package verification compares module discovery
- **THEN** every source manifest is discoverable in the installed manager under the same canonical ID

#### Scenario: Provider alias remains searchable
- **WHEN** a user searches Jev
- **THEN** the provider tag finds `workflows/decision-layer`

### Requirement: Privacy engineering domain rules use generic module management

The terminal manager SHALL discover `domain-rules/data-protection` from its manifest and use the existing CLI and GUI search, details, static asset browsing, link, and unlink behavior without a data-protection-specific registry or provider connection. It SHALL preserve the distinct identity of `coding-standards/data-protection` and unrelated consumer state.

#### Scenario: Search distinguishes privacy engineering from coding standards

- **GIVEN** both data-protection manifests are available with their own metadata
- **WHEN** a user searches for `domain-rules/data-protection` or a privacy-specific term and selects the domain-rules result
- **THEN** the domain-rules canonical ID appears exactly once with its own metadata
- **AND** the coding-standards counterpart remains a distinct module

#### Scenario: Browse declared module assets as static text

- **GIVEN** a user opens the domain-rules module details through `augx gui`
- **WHEN** the user browses the README, rules, sources, or examples
- **THEN** each declared GUI asset is displayed as text without execution
- **AND** `module.json` and undeclared files are not exposed as guidance assets

#### Scenario: Link and unlink without changing unrelated state

- **GIVEN** a disposable consumer project has an unrelated module, version pin, and custom settings
- **WHEN** a user cancels a link, links the domain-rules module more than once, and then unlinks it through the generic GUI flow
- **THEN** cancellation makes no configuration change and repeated linking creates no duplicate module
- **AND** unlinking removes only `domain-rules/data-protection` and preserves unrelated records and settings

#### Scenario: Verify installed module assets

- **GIVEN** the installed package contains the domain-rules manifest and declared inventory
- **WHEN** the installed-package verifier discovers the module and browses its declared assets
- **THEN** the canonical ID, metadata, README, rules, sources, and examples remain available through the generic manager

### Requirement: Scoped reversible module management

The manager SHALL use existing lifecycle services, preserve unrelated and pinned configuration, limit checkbox changes to displayed IDs, offer cancellation, refresh after actions, and report partial failures without terminating the menu.

#### Scenario: Filtered selection
- GIVEN Python is linked and Java is the only search result
- WHEN Java is selected
- THEN Python remains linked and Java appears linked after refresh.

### Requirement: Explicit decision operations

The manager SHALL expose setup, doctor, decide, run, resume, evaluate, examples, inventory and remove through the authoritative isolated command bridge. Setup SHALL show its concrete plan before installation. Live mode SHALL require explicit activation and a positive bounded request budget. Resume SHALL pass the exact user-supplied persisted review digest without deriving or changing it. Runtime policy, ownership, budgets, deadlines and verification SHALL remain authoritative.

#### Scenario: Browse without optional software
- WHEN guidance is browsed, searched or linked
- THEN no SDK installation, worker or provider request occurs.

#### Scenario: Failed or cancelled operation
- WHEN a subprocess fails or is cancelled
- THEN its exit status is reported, listeners are cleaned up and the menu remains recoverable without claiming success.

### Requirement: Terminal and packaged compatibility

The manager SHALL resolve project scope using the existing ancestor resolver, use structured subprocess arguments with shell disabled, preserve optional SDK/runtime isolation and provide truthful non-TTY diagnostics. Packaged consumers SHALL contain module assets and the compiled manager.

#### Scenario: Missing configuration or runtime
- WHEN configuration is malformed or optional runtime assets are unavailable
- THEN mutation fails without corrupting configuration and diagnostics identify a recoverable next step.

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

### Requirement: Svelte is distinct and browseable in the module manager

The installed module manager SHALL discover the canonical coding-standards/svelte manifest once, return it for its unambiguous Svelte aliases, and keep unrelated JavaScript, TypeScript, React, and SvelteKit choices distinct. Svelte detail browsing SHALL expose README.md, rules, sources.md, and examples as static text. GUI link and unlink operations SHALL preserve existing module records and project settings.

#### Scenario: Search Svelte terms

- **GIVEN** the Svelte standards module is available
- **WHEN** a user searches for Svelte, svelte-standards, svelte-framework, svelte-components, svelte-runes, or coding-standards/svelte
- **THEN** the result contains coding-standards/svelte exactly once with the manifest description and version
- **AND** a SvelteKit-only query and unrelated language or framework searches do not select the Svelte module

#### Scenario: Browse Svelte source as static content

- **GIVEN** a user opens Svelte module details
- **WHEN** the user selects README.md, a rule, sources.md, or an example
- **THEN** the manager displays the file contents and does not execute the selected source

#### Scenario: Link and unlink Svelte through the GUI

- **GIVEN** a project has unrelated linked modules, version pins, and settings
- **WHEN** a user links Svelte and later unlinks it through the module manager
- **THEN** the Svelte link is present exactly once while linked
- **AND** unlinking restores the original unrelated module records and settings

### Requirement: Node.js standards use the canonical GUI module flow

The GUI SHALL discover `coding-standards/nodejs` from its valid manifest and use the existing coding-standards browse, search, details, static asset, selection, link, and unlink paths. It SHALL not add a Node-specific registry or menu branch.

#### Scenario: Search, inspect, and manage Node.js standards
- **GIVEN** the source tree or installed Augx package contains the Node.js module manifest
- **WHEN** a user searches for `Node.js`, `nodejs`, or `coding-standards/nodejs`, opens its details and assets, selects it for linking, and later unlinks it
- **THEN** the canonical module appears once with its manifest metadata and declared static assets
- **AND** the normal link and unlink flows preserve unrelated and pinned modules

### Requirement: Redis guidance uses canonical GUI discovery and management

The GUI SHALL discover Redis from its canonical manifest, show its metadata and declared static assets, and use the existing search, browse, link, and unlink workflows without a Redis-specific branch.

#### Scenario: Search and browse Redis guidance
- **GIVEN** the source tree or installed Augx package contains `domain-rules/redis` and `domain-rules/database`
- **WHEN** a user searches for Redis or a declared Redis alias, opens the Redis result, and browses its README, rules, and examples
- **THEN** Redis appears once with its canonical ID and metadata, every declared GUI asset is readable, and broad database guidance remains a separate module

#### Scenario: Link and unlink Redis guidance
- **GIVEN** a disposable project has an unrelated module link and custom configuration
- **WHEN** a user links and then unlinks `domain-rules/redis` through the GUI
- **THEN** only the Redis link is added or removed and the unrelated link and custom configuration remain unchanged

### Requirement: SEO guidance uses canonical GUI discovery and management

The GUI SHALL discover `domain-rules/seo` from its valid manifest and expose its metadata and declared static assets through the existing search, browse, detail, link, and unlink workflows without an SEO-specific registry or branch.

#### Scenario: Search, inspect, and link SEO guidance
- **GIVEN** the source tree or installed package contains `domain-rules/seo` and the legacy combined SEO module
- **WHEN** a user searches for SEO, opens `domain-rules/seo`, browses its declared assets, and links it
- **THEN** the SEO module appears exactly once with its canonical ID and metadata, every declared asset is readable, and the legacy module remains a separate result
- **AND** linking the SEO module preserves unrelated project links and settings

#### Scenario: Unlink SEO guidance
- **GIVEN** a disposable project has `domain-rules/seo` linked with unrelated links and settings
- **WHEN** a user unlinks the SEO module through the GUI
- **THEN** only the SEO link is removed and unrelated links and settings remain unchanged

### Requirement: MongoDB guidance uses canonical GUI discovery and management
The GUI SHALL discover `domain-rules/mongodb` from its manifest, expose its metadata and declared assets as static text, and use the existing generic search, browse, link, and unlink flows without a MongoDB-specific registry or branch.

#### Scenario: Search and browse MongoDB guidance
- **GIVEN** the source tree or installed package contains `domain-rules/mongodb` and `domain-rules/database`
- **WHEN** a user searches for MongoDB or a declared MongoDB alias, opens its details, and browses its README, rules, and examples
- **THEN** MongoDB appears once under its canonical ID, every declared asset is readable as static content, and broad database guidance remains a separate module

#### Scenario: Link, unlink, and cancel MongoDB management
- **GIVEN** a disposable project has an unrelated linked module and custom settings
- **WHEN** a user links and later unlinks MongoDB through the GUI, or cancels a management action
- **THEN** only the MongoDB link changes after confirmation, cancellation writes nothing, and unrelated links and settings remain unchanged

### Requirement: Ansible standards are a canonical static module

The terminal manager SHALL discover the Ansible coding-standards module from its manifest, preserve its canonical identity, search its metadata without matching unrelated standards, and expose declared guidance as static text through the existing browsing and lifecycle flow.

The maintained package and terminal-manager inventories SHALL include each supported canonical coding-standards ID exactly once and remain synchronized with the packaged manifests.

#### Scenario: Search and manage Ansible standards

- **GIVEN** the installed Augx package contains the `coding-standards/ansible` manifest and declared assets
- **WHEN** a user searches for an Ansible alias, browses module details, and chooses to link or unlink it
- **THEN** the canonical module appears once with its manifest metadata and README, rules, sources, and examples
- **AND** content is read as text without executing Ansible code
- **AND** link, unlink, and cancellation preserve unrelated and pinned project configuration
- **AND** unrelated Python, Terraform, and general YAML searches do not return the Ansible module

\n

### Requirement: Jenkins standards use canonical GUI discovery and management

The terminal manager SHALL discover `coding-standards/jenkins` from its valid manifest and use the generic search, details, static asset browsing, link, and unlink flows without a Jenkins-specific registry or menu branch.

#### Scenario: Search, inspect, and manage Jenkins standards
- **GIVEN** source or installed Augx contains the Jenkins manifest and declared README, rules, sources, and examples
- **WHEN** a user searches for Jenkins guidance, opens its assets, links it, repeats the link, cancels an unlink, and confirms an unlink
- **THEN** the canonical result appears once, browsing does not execute content, repeated linking remains idempotent, cancellation writes nothing, and confirmed unlinking preserves unrelated and pinned project configuration

### Requirement: Supabase guidance uses canonical GUI discovery and management
The GUI SHALL discover `domain-rules/supabase` from its manifest, display its metadata and static guidance assets through existing generic workflows, and preserve unrelated project configuration during link, unlink, and cancellation.

#### Scenario: Search Supabase guidance without merging adjacent modules
- **GIVEN** the Supabase, PostgreSQL, SQL, and general database modules are available
- **WHEN** a user searches for Supabase aliases or `domain-rules/supabase`
- **THEN** the canonical Supabase module appears exactly once with its manifest metadata
- **AND** distinguishable PostgreSQL, SQL, and general database searches remain mapped to their own modules

#### Scenario: Browse Supabase assets as static text
- **GIVEN** a user opens Supabase module details through the generic GUI
- **WHEN** the user browses its README, rules, or examples
- **THEN** every intended asset is shown as text without executing it or contacting Supabase

#### Scenario: Link, unlink, and cancel Supabase management
- **GIVEN** a disposable project has unrelated module links and custom settings
- **WHEN** a user links and later unlinks Supabase through the generic GUI, or cancels a change
- **THEN** only a confirmed Supabase link is added or removed and cancellation writes nothing
- **AND** unrelated links and settings remain unchanged

#### Scenario: Verify Supabase in a packaged consumer
- **GIVEN** the Augx package contains the Supabase manifest and declared assets
- **WHEN** the installed GUI consumer searches, browses, links, and unlinks the module
- **THEN** it exposes the same canonical module and static assets as the source tree
- **AND** it preserves the consumer's original unrelated configuration

### Requirement: Appium standards use canonical manifest discovery

The terminal manager SHALL discover `coding-standards/appium` from its manifest and expose its canonical metadata through existing CLI and GUI search, detail, and coding standards browse flows. Appium search terms SHALL resolve to that module without merging it with Playwright or unrelated mobile and WebDriver guidance.

#### Scenario: Search and inspect Appium guidance
- **GIVEN** the source tree or installed package contains the valid Appium manifest
- **WHEN** a user searches for Appium or an Appium-specific alias and opens the result
- **THEN** the canonical module SHALL appear exactly once with its manifest metadata
- **AND** a Playwright-specific search SHALL continue to resolve the Playwright module

### Requirement: Appium guidance assets are browsed as static text

The terminal manager SHALL expose the Appium README, declared rules, sources, and examples from the manifest inventory as static text and SHALL NOT execute their content.

#### Scenario: Browse declared Appium assets
- **GIVEN** a user opens Appium module details in the terminal manager
- **WHEN** the user chooses a declared README, rule, source, or example asset
- **THEN** Augx SHALL display that asset's text and reject paths outside the module inventory
- **AND** browsing SHALL not start Appium or contact a device or provider

### Requirement: Appium link and unlink preserve project configuration

The CLI and GUI SHALL use existing module lifecycle behavior for Appium linking and unlinking, including repeat operations and cancellation, while preserving unrelated and pinned modules and project settings.

#### Scenario: Link and unlink Appium guidance
- **GIVEN** a disposable project contains sibling links and custom settings
- **WHEN** a user links Appium, repeats the link, cancels an unlink, and then confirms an unlink
- **THEN** Appium SHALL be linked at most once and removed only after the confirmed unlink
- **AND** sibling links, pins, and settings SHALL remain unchanged

### Requirement: Packaged consumers retain Appium discovery and assets

Package verification SHALL confirm that the Appium manifest and every declared browsable asset are included and usable through the installed module manager.

#### Scenario: Browse Appium from an installed package
- **GIVEN** the built Augx package contains the Appium module
- **WHEN** package verification discovers the module and resolves its declared browse assets
- **THEN** each Appium asset SHALL be readable under the canonical module ID
- **AND** the verified package SHALL preserve the same manifest-driven behavior as the source tree

### Requirement: RNTL standards use canonical terminal-manager flows

The terminal manager SHALL discover the RNTL module from its manifest and expose its declared documentation and examples through generic search, detail, static browsing, and reversible link flows.

#### Scenario: Search RNTL without merging adjacent standards
- **GIVEN** React, Jest, Appium, and RNTL manifests are available
- **WHEN** a user searches for React Native Testing Library, RNTL, the package name, or the RNTL canonical ID
- **THEN** the canonical RNTL module SHALL appear exactly once with its own metadata
- **AND** RNTL-specific queries SHALL not return the React, Jest, or Appium modules

#### Scenario: Browse RNTL assets without execution
- **GIVEN** a user opens RNTL module details
- **WHEN** the user selects its README, declared rules, sources, or examples
- **THEN** the terminal manager SHALL display each declared asset as static text
- **AND** browsing SHALL not execute examples, install testing dependencies, or launch a React Native runtime

#### Scenario: Link and unlink RNTL while preserving project settings
- **GIVEN** a disposable project contains a sibling module, a version pin, and custom settings
- **WHEN** a user links RNTL, repeats the link, cancels an unlink, and confirms an unlink through the GUI, CLI, or both
- **THEN** RNTL SHALL be linked at most once and removed only after confirmed unlink
- **AND** cancellation SHALL write nothing and all unrelated records and settings SHALL remain unchanged

#### Scenario: Verify RNTL in an installed package
- **GIVEN** the installed Augx package contains the RNTL manifest and declared assets
- **WHEN** the package verifier discovers the module and opens each declared browse asset
- **THEN** the canonical ID, metadata, and every declared asset SHALL remain available to the generic manager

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

### Requirement: Access-control guidance has one canonical manifest-discovered identity

The terminal manager SHALL discover `domain-rules/access-control` from its manifest and search its focused authorization metadata without a module-specific registry. Access-control searches SHALL retain the distinct results for general security, API design, database, PostgreSQL, and Supabase guidance.

#### Scenario: Search access-control guidance and adjacent modules

- **GIVEN** the access-control and neighboring module manifests are available
- **WHEN** a user searches for access control, authorization, RBAC, ABAC, ReBAC, zero trust, session management, token security, or the canonical ID
- **THEN** the canonical module appears exactly once with its own metadata
- **AND** focused searches for security, API design, database, PostgreSQL, and Supabase continue to resolve to their existing modules

### Requirement: Access-control assets are browsed as static text

The terminal manager SHALL expose the access-control README, rules, sources, and examples as declared static assets and SHALL NOT execute or interpret their contents.

#### Scenario: Browse the module in the GUI

- **GIVEN** a user opens access-control module details
- **WHEN** the user selects the README, a rule, a source list, or an example
- **THEN** Augx displays the selected declared file as text
- **AND** module metadata and undeclared files are not offered as guidance assets

### Requirement: Access-control link management preserves consumer state

The terminal manager SHALL use its generic link and unlink flow for the access-control module and SHALL preserve unrelated module records, pins, settings, and user-authored configuration.

#### Scenario: Cancel, repeat, and confirm access-control link changes

- **GIVEN** a disposable consumer has an unrelated linked module, a version pin, and custom settings
- **WHEN** a user cancels a link, confirms a link twice, cancels an unlink, and confirms an unlink
- **THEN** cancellation writes nothing and the module is never linked more than once
- **AND** confirmed unlink removes only `domain-rules/access-control`

### Requirement: Installed consumers retain access-control search and assets

The packaged Augx consumer SHALL expose the same access-control manifest, inventory, metadata, static assets, and generic link behavior as the source checkout.

#### Scenario: Verify access-control through an installed consumer

- **GIVEN** the package includes the access-control manifest and every declared file
- **WHEN** the packaged verifier searches, browses, links, cancels, and unlinks the module in a disposable consumer
- **THEN** the canonical module and each declared asset are available through the installed manager
- **AND** cancellation and confirmed unlink preserve the consumer's original unrelated configuration

### Requirement: Retry transient Windows linked-config rename failures

The shared module lifecycle SHALL retry atomic `.augment/extensions.json` replacement up to five times on Windows when rename reports `EACCES`, `EBUSY`, or `EPERM`, using a bounded increasing delay. Persistent failures SHALL leave the previous configuration intact and return a recoverable save diagnostic.

#### Scenario: Transient rename contention clears

- **GIVEN** a valid existing linked-module configuration and a Windows rename that temporarily returns `EPERM`
- **WHEN** a module link or unlink retries the atomic replacement and a later attempt succeeds
- **THEN** the complete new configuration is committed and no temporary files remain

#### Scenario: Rename contention persists

- **GIVEN** a valid existing linked-module configuration and repeated Windows rename failures
- **WHEN** all bounded replacement attempts fail
- **THEN** the original configuration remains byte-for-byte intact
- **AND** temporary files are removed and the operation reports a recoverable save failure

### Requirement: Data-protection lifecycle workflow uses generic module management

The terminal manager SHALL discover `workflows/data-protection` from its manifest and use the existing CLI and GUI search, details, static asset browsing, link, and unlink behavior without a data-protection-specific registry or provider connection. It SHALL preserve the distinct identities of `coding-standards/data-protection`, `domain-rules/data-protection`, and unrelated consumer state.

#### Scenario: Search distinguishes the lifecycle workflow

- **GIVEN** the coding standards, domain rules, and workflow manifests are available with their own metadata
- **WHEN** a user searches for `workflows/data-protection` or a workflow-specific term
- **THEN** the lifecycle workflow appears exactly once with its own metadata
- **AND** the coding standards and domain rules remain distinct modules

#### Scenario: Browse declared workflow assets as static text

- **GIVEN** a user opens the workflow details through `augx gui`
- **WHEN** the user browses its README, rules, or examples
- **THEN** every declared GUI asset is displayed as text without execution
- **AND** the manifest, undeclared files, missing files, and paths outside the module are not exposed as guidance assets

#### Scenario: Link and unlink through generic management

- **GIVEN** a disposable consumer project has an unrelated module, version pin, and custom settings
- **WHEN** a user cancels a link, links the workflow through the GUI or CLI, and then unlinks it
- **THEN** cancellation makes no configuration change and linking does not duplicate the workflow
- **AND** unlinking removes only `workflows/data-protection` and preserves unrelated records and settings

#### Scenario: Installed package preserves workflow assets

- **GIVEN** the package is built from a source tree containing the workflow manifest and inventory
- **WHEN** the installed-package verifier discovers and browses the workflow
- **THEN** its canonical ID, metadata, README, rules, and examples remain available through the generic manager
