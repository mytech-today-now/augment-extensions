# Terminal Manager

## MODIFIED Requirements

### Requirement: GUI can search and link the requested coding standards

The GUI SHALL support searching, selecting, static browsing, and project linking for valid modules of type `coding-standards`. It SHALL provide a category browse entry derived from discovered modules, without maintaining a second module registry.

#### Scenario: Browse all discovered coding standards

- **GIVEN** the installed Augx package contains valid manifests for the 37 canonical modules listed in the search scenario
- **WHEN** a user opens `Browse Coding Standards & Tools`
- **THEN** the category list contains each canonical module for browsing and linking

#### Scenario: Search and link every requested coding standard

- **GIVEN** the installed Augx package contains all 37 requested module manifests
- The canonical IDs are `coding-standards/angular`, `coding-standards/assembly`, `coding-standards/aws`, `coding-standards/azure`, `coding-standards/bash`, `coding-standards/c`, `coding-standards/cordova`, `coding-standards/cpp`, `coding-standards/csharp`, `coding-standards/css`, `coding-standards/dart`, `coding-standards/django`, `coding-standards/fortran`, `coding-standards/fsharp`, `coding-standards/go`, `coding-standards/google-cloud`, `coding-standards/html`, `coding-standards/html-css-js`, `coding-standards/java`, `coding-standards/jest`, `coding-standards/js`, `coding-standards/kotlin`, `coding-standards/perl`, `coding-standards/php`, `coding-standards/playwright`, `coding-standards/powershell`, `coding-standards/python`, `coding-standards/python-ml-ai`, `coding-standards/q`, `coding-standards/r`, `coding-standards/react`, `coding-standards/ruby`, `coding-standards/rust`, `coding-standards/spring`, `coding-standards/sql`, `coding-standards/swift`, and `coding-standards/typescript`.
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

#### Scenario: Search distinguishes Dart from unrelated standards

- **GIVEN** the Dart and other language or framework manifests are available
- **WHEN** a user searches for `Dart`, `dart-standards`, `dart-sdk`, or another Dart-specific tag
- **THEN** the Dart module is returned exactly once under `coding-standards/dart`
- **AND** unrelated languages and framework modules are not merged into the Dart result

#### Scenario: Search distinguishes R from unrelated standards

- **GIVEN** the R and other language or framework manifests are available
- **WHEN** a user searches for `coding-standards/r`, `r-standards`, `r-language`, or `base-r`
- **THEN** the R module is returned exactly once under `coding-standards/r`
- **AND** unrelated languages and framework modules remain separate choices

#### Scenario: Search distinguishes Kotlin from Java and Spring

- **GIVEN** the Kotlin, Java, and Spring manifests are available
- **WHEN** a user searches for `Kotlin`, `kotlin-standards`, `kotlin-lang`, or `kotlin-language`
- **THEN** the Kotlin module is returned exactly once under `coding-standards/kotlin`
- **AND** Java and Spring remain separate choices

#### Scenario: Search distinguishes Assembly from C and C++

- **GIVEN** the Assembly, C, and C++ manifests are available
- **WHEN** a user searches for `Assembly`, `asm`, `NASM`, `x86-64`, or `AMD64`
- **THEN** the Assembly module is returned exactly once under `coding-standards/assembly`
- **AND** C and C++ remain separate choices
- **AND** the search aliases do not imply that other Assembly dialects or processor targets are supported
