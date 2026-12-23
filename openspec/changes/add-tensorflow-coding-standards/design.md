# Design

## Context

See proposal.md for motivation and the spec deltas for observable behavior. The current CLI discovers module manifests from the shipped tree, searches actual metadata and tags, and validates safe relative `files` and `guiAssets` paths. The GUI exposes README files, rules, examples, and declared additional assets as static text. No TensorFlow-specific scanner or menu behavior is needed because the module uses supported Markdown and Python assets.

## Goals / Non-Goals

**Goals:**

- Provide framework-specific rules without copying general Python, data science, model evaluation, or AI safety fundamentals.
- Make the module discoverable and browseable from source and a fresh installed package.
- Keep example dependencies outside the Augx CLI package and use only local synthetic data.
- Tie version-sensitive claims to dated official TensorFlow and Keras references.

**Non-Goals:**

- Select a universal TensorFlow, Keras, Python, CUDA, accelerator, or platform support matrix for consumers.
- Install TensorFlow during Augx CLI installation or add framework-specific GUI architecture.
- Claim runtime or hardware performance results from documentation examples.

## Decisions

1. **Use the canonical manifest ID and Python framework metadata.** The path and ID are `coding-standards/tensorflow`; the manifest display name is TensorFlow Coding Standards. Metadata identifies Python as the language and TensorFlow as the framework. The tags focus on TensorFlow, Keras, `tf.data`, and deep learning, while the README links to the Python and Python ML and AI modules for shared guidance. A separate Keras module or alias is not created.

2. **Keep the GUI path manifest-driven.** Declare every shipped file in `files`, and declare root documentation such as `sources.md` and `examples/README.md` in `guiAssets`. Existing rules and examples directories remain browseable through the standard GUI path. No source changes to discovery or menu rendering are expected unless a focused behavior test reveals a real gap.

3. **Use one pinned CPU-capable example baseline.** The optional example environment pins TensorFlow 2.16.1, whose official release made Keras 3 the default `tf.keras` implementation. The local example uses a tiny in-memory dataset and exercises model fit, finite outputs, and a `.keras` save/load round trip. Documentation explains that this is an example baseline, not a project support promise. Runtime execution is conditional on TensorFlow already being available; the framework will not be installed as part of this repository task.

4. **Maintain independent catalogs and package evidence.** Add a narrow entry to curated `modules.md`, regenerate `cli/MODULES.md` with the existing CLI catalog command, and update explicit coding-standards inventories and coordination tracking. Source tests check manifest shape, exact files, counts, search separation, validation and GUI lifecycle. The package verifier checks the packed installed consumer and its GUI lifecycle.

5. **Use the canonical self-inclusive counter.** `calculateModuleCharacterCount` counts decoded text from all files recursively, normalizing CRLF to LF. Reconcile both metadata files and the README after all module content, then verify the same count from source and from the installed package.

## Risks / Trade-offs

- TensorFlow is a heavyweight optional dependency. Static checks can validate the documented files and Python syntax without installing it; actual model execution remains unverified when no compatible environment is already present.
- TensorFlow and Keras documentation evolves. The module records an access date, uses a versioned TensorFlow 2.16.1 example context, and tells consumers to follow their pinned dependencies and official release documentation.
- Shared catalogs and package assertions contain unrelated in-progress module work. Updates must be additive and preserve those existing entries and tests.

## Migration Plan

No consumer migration is needed. Users can search for or link `coding-standards/tensorflow` independently. Existing Python and Python ML and AI links remain valid and continue to supply their general guidance.
