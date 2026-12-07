# Proposal

## Why

Python projects that build machine learning and AI systems need guidance for data boundaries, evaluation, inference, and model security that does not belong in general Python standards. A separately discoverable module lets teams opt into that guidance while continuing to use the existing Python fundamentals.

## What Changes

- Add `coding-standards/python-ml-ai` as a self-contained module with synchronized metadata, rules, safe offline examples, and documentation.
- Cover data preparation and leakage, numerical and tensor contracts, model evaluation and reproducibility, LLM inference boundaries, ML testing and operations, and privacy and artifact security.
- Keep terminal-manager discovery data driven; update its canonical coding-standards inventory and installed-package regression checks for the new module.
- Update generated module catalogs and module/spec indexes using their existing conventions.

## Capabilities

### New Capabilities

- `coding-standards/python-ml-ai`: Standalone Python machine learning and AI coding guidance and examples.

### Modified Capabilities

- `terminal-manager`: The canonical coding-standards inventory and packaged search, browse, and link contract include the new module while preserving the existing Python module.

## Impact

Adds module assets under `augment-extensions/coding-standards/python-ml-ai/`, a focused module integration test, generated catalog and coding-standards index entries, a terminal-manager spec delta, and the package verifier inventory. No CLI runtime dependency or GUI registry change is expected because module discovery and GUI operations already use valid manifests and canonical IDs.
