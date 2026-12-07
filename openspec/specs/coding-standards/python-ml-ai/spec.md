# Python ML and AI Coding Standards Specification

## Purpose

Provides optional, practical Python guidance for machine learning and AI systems, complementing the general Python coding standards module with data, model, inference, operations, and safety practices.

## Requirements

### Requirement: Independent Python ML and AI module

The module SHALL be discoverable and linkable as `coding-standards/python-ml-ai`, with its own clear display name, description, search tags, documentation, rules, and examples. It SHALL complement `coding-standards/python` and link to that module for shared Python fundamentals.

#### Scenario: Select the specialized module
- **WHEN** a user searches for Python coding standards
- **THEN** both canonical Python module IDs appear as separate choices with clear display names

### Requirement: ML data and model engineering guidance

The module SHALL explain reproducible project environments, numerical shape and dtype contracts, data-boundary validation, preprocessing, leakage-resistant splits, training, evaluation, baselines, uncertainty, and provenance.

#### Scenario: Choose a valid data and evaluation path
- **WHEN** an agent builds an ML pipeline
- **THEN** the guidance directs it to fit transformations on training data, select splits that match group or time structure, and evaluate against an untouched holdout with suitable metrics

### Requirement: AI inference and operational safety guidance

The module SHALL cover optional accelerator use, testing and serving contracts, monitoring and drift, LLM context and output validation, bounded retries and costs, retrieval evaluation, prompt-injection boundaries, privacy, licensing, secrets, and model-artifact safety.

#### Scenario: Integrate an external model safely
- **WHEN** an agent adds model or LLM inference to an application
- **THEN** the guidance requires explicit input and output boundaries, resource limits, data handling, evaluation, and safe artifact loading appropriate to the selected framework or service

### Requirement: Safe, qualified module examples

Examples SHALL use small synthetic or inline inputs, declare optional dependencies and runtime assumptions, and require no credentials, downloads, or network access. Conceptual examples SHALL be labeled. Release-dependent framework claims SHALL identify their version context and link to authoritative project documentation.

#### Scenario: Browse examples without external side effects
- **WHEN** a user reads or validates an example in the module
- **THEN** the example can be understood offline and does not fetch datasets, model weights, or executable code
