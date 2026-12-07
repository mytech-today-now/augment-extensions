# Design

## Context

See [proposal.md](proposal.md) for motivation. The terminal manager discovers module manifests from the installed module tree and derives canonical IDs from their paths. GUI filtering, metadata display, static asset browsing, and link management already operate on discovered IDs. The current terminal-manager spec and installed-package verifier keep a separate canonical inventory that must be updated when a new coding-standards module is added.

The existing `coding-standards/python` module covers general Python practices. Newer modules record complete file inventories in `module.json` and `metadata.json`, and use the shared character-count utility.

## Goals / Non-Goals

**Goals:**

- Add a self-contained module with a distinct canonical ID and synchronized manifest, metadata, documentation, rules, examples, and character count.
- Keep framework dependencies optional and examples usable offline with synthetic inputs.
- Prove discovery, search, static browsing, and linking preserve both Python modules.
- Update only the maintained inventories and indexes that need an explicit canonical entry.

**Non-Goals:**

- Change the existing Python module or general CLI discovery and GUI runtime code.
- Add Python or ML dependencies to the Augx CLI package.
- Set a universal Python or framework version for downstream projects.
- Download or execute third-party models, datasets, prompts, or remote code.

## Decisions

1. **Use the filesystem path as the canonical ID.** Place the module at `augment-extensions/coding-standards/python-ml-ai/`; set its manifest name to `python-ml-ai-standards` and a display name that distinguishes ML and AI work. Add searchable Python, ML, and AI tags. Do not add a loader alias or GUI registry entry because the current loader derives IDs from module paths.

2. **Follow the complete-inventory module format.** Include `module.json`, `metadata.json`, `README.md`, `CHANGELOG.md`, `VERSION`, a rule index, an examples index, and explicit `files` inventories. Calculate the recursive character count with the existing utility after all content is final, then write the same value to both metadata files and the README. Start the independent module at version 1.0.0 with no Augx CLI dependency.

3. **Keep guidance framework-neutral and qualify framework examples.** Organize rules by project/reproducibility, numerical contracts, data and leakage, model evaluation and accelerators, LLM and retrieval boundaries, testing and serving, and security/privacy. Link to official project documentation for behavior that depends on scikit-learn, NumPy, PyTorch, or Transformers versions.

4. **Use small local examples.** Provide a leakage-resistant synthetic tabular pipeline, a local evaluation example, and an LLM interface example backed by a deterministic fake. Declare optional dependencies and runtime assumptions in the examples index. Do not add external assets, credentials, downloads, or live service calls.

5. **Keep integration data driven.** Update the terminal-manager spec inventory, package verifier IDs, integration tests, generated catalog, and coding-standards index. Retain both Python IDs in test project configurations. Do not edit GUI production code unless a targeted test demonstrates that manifest discovery cannot satisfy the requested behavior.

## Risks / Trade-offs

- **Framework documentation changes over time** -> Prefer stable engineering principles, include direct official documentation links, and state the verification date for version-dependent notes.
- **A second Python result could look redundant** -> Use a clear display name and description and test the `Python` search results for distinct canonical IDs.
- **Manifest inventories or recursive counts can drift** -> Derive lists from the actual module tree and run the repository's module validators after writing the files.

## Migration Plan

No migration is required. Existing module links and configuration remain valid. Consumers can link the new module independently by its canonical ID. If it must be withdrawn, remove its manifest and generated catalog entry while preserving `coding-standards/python` and all unrelated links.
