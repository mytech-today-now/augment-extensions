# Spec Delta

## Purpose

Provides TensorFlow and Keras framework-specific coding guidance for projects that already choose and pin their own Python, framework, platform, and accelerator support matrix.

## ADDED Requirements

### Requirement: TensorFlow standards remain distinct from general Python guidance

The module SHALL be discoverable as the single canonical `coding-standards/tensorflow` module. It SHALL cover TensorFlow and Keras framework practices while directing readers to the general Python and Python ML and AI modules for guidance those modules already own.

#### Scenario: Select TensorFlow guidance without replacing Python ML guidance
- **WHEN** a user searches for TensorFlow, Keras, or the canonical module ID
- **THEN** the canonical TensorFlow module appears exactly once with a clear framework-specific identity
- **AND** the general Python and Python ML and AI modules remain distinct choices

### Requirement: Framework guidance is version-aware

The module SHALL qualify TensorFlow and Keras behavior with official documentation context and SHALL direct each consuming project to its pinned dependency and platform matrix instead of declaring a universal supported matrix.

#### Scenario: Apply guidance to a pinned project
- **GIVEN** a project declares its supported TensorFlow, Keras, Python, and accelerator versions
- **WHEN** a developer applies a framework recommendation
- **THEN** the recommendation can be checked against official documentation for that project’s pinned versions and supported environment

### Requirement: Examples use local data and optional runtime dependencies

Examples SHALL use small synthetic or inline inputs, state exact optional dependencies and run commands, and remain runnable without network access, credentials, downloaded data or weights, or accelerator hardware.

#### Scenario: Run the example on a CPU environment
- **GIVEN** a developer installs the documented optional example dependency in a compatible Python environment
- **WHEN** the developer runs the documented example and tests
- **THEN** they use only local synthetic data and CPU-capable framework operations
- **AND** the module does not claim an unmeasured benchmark or performance result

### Requirement: Module metadata describes the shipped assets accurately

The module SHALL declare its complete file inventory and keep its version and recursive character count synchronized across the canonical manifest, metadata, and README.

#### Scenario: Validate the complete module inventory
- **WHEN** the module is validated from source or an installed package
- **THEN** every declared file exists within the module, every shipped module file is declared, and the metadata and recursive character count agree
