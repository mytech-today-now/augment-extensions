# Proposal

## Why

TensorFlow and Keras projects currently rely on general Python and machine learning guidance for framework-specific APIs, execution behavior, model lifecycle, and serialization boundaries. A dedicated module makes TensorFlow guidance searchable and reviewable while keeping the general modules authoritative for shared Python and ML fundamentals.

## What Changes

- Add the canonical `coding-standards/tensorflow` module with focused rules, static official references, and small CPU-capable examples.
- Document consuming-project compatibility baselines instead of promising one TensorFlow, Keras, Python, CUDA, or accelerator matrix.
- Integrate module discovery, curated and generated catalogs, GUI asset browsing, and installed-package lifecycle verification through existing manifest-driven paths.
- Add source and packaged tests for identity, search separation, metadata, assets, validation, and reversible GUI linking. Do not add TensorFlow to Augx runtime dependencies.

## Capabilities

### New Capabilities

- `coding-standards/tensorflow`: Framework-specific TensorFlow and Keras guidance and examples.

### Modified Capabilities

- `terminal-manager`: Installed manifest discovery, browsing, search, and reversible link management include the canonical TensorFlow module.

## Impact

The module will add files under `augment-extensions/coding-standards/tensorflow/`. Integration updates affect the coding-standards catalogs, explicit module inventories, focused CLI tests, the installed-package verifier, OpenSpec, and coordination tracking. No CLI runtime dependency or framework-specific GUI branch is required.
