# TensorFlow Coding Standards

Version 1.0.0 provides focused TensorFlow and Keras guidance for projects that have already selected their own framework, Python, platform, and accelerator versions.

## Overview

Use this module for TensorFlow and Keras API contracts, tensor shapes and dtypes, `tf.data`, eager and graph execution, training and evaluation through Keras, profiling, model saving, testing, and framework-specific artifact safety.

This module complements [`coding-standards/python`](../python/README.md) and [`coding-standards/python-ml-ai`](../python-ml-ai/README.md). The Python module remains authoritative for Python language, typing, organization, errors, and tooling. Python ML and AI remains authoritative for general experiment design, data splitting, evaluation, serving, privacy, and model supply-chain fundamentals. This module covers how those concerns meet TensorFlow and Keras APIs instead of repeating their general guidance.

## Installation

This is a static guidance module. Linking it does not install TensorFlow or run its examples.

## Usage

Search `TensorFlow` or `Keras` for framework-specific guidance. Searching `deep learning` returns both this module and the broader Python ML and AI module so users can choose the scope they need.

```bash
augx search tensorflow
augx search "deep learning"
augx show coding-standards/tensorflow
augx show coding-standards/tensorflow README.md
augx link coding-standards/tensorflow
augx gui
```

The standard `augx gui` coding-standards browse, search, details, link, and unlink flows expose this module. Its README, rules, examples, source list, and example instructions are shown as static text. The CLI does not install TensorFlow or execute module files.

Link the general Python or Python ML and AI module separately when their guidance is also useful. The three modules have distinct canonical IDs and responsibilities.

## Contents

### Rules

- [01. Project baselines and compatibility](rules/01-project-baselines-and-compatibility.md): pinned dependency matrices, Keras version boundaries, platforms, accelerators, and environment setup.
- [02. Tensor contracts and numerics](rules/02-tensor-contracts-and-numerics.md): shape, rank, dtype, device, conversion, broadcasting, and numerical checks.
- [03. Keras models and training](rules/03-keras-models-and-training.md): model API selection, layer contracts, losses, metrics, callbacks, custom steps, gradients, and evaluation separation.
- [04. tf.data pipelines](rules/04-tf-data-pipelines.md): transform order, leakage boundaries, batching, shuffling, caching, parallel mapping, determinism, and memory.
- [05. Execution and performance](rules/05-execution-and-performance.md): eager execution, `tf.function`, tracing, distribution strategies, mixed precision, XLA, profiling, and measured benchmarks.
- [06. Model lifecycle and serialization](rules/06-model-lifecycle-and-serialization.md): checkpoints, `.keras` files, inference export, custom objects, compatibility, and load safety.
- [07. Testing, security, and supply chain](rules/07-testing-security-and-supply-chain.md): CPU-first tests, tolerances, gradients, failure cases, dependency provenance, private data, and remote artifacts.

### Examples

See [examples/README.md](examples/README.md) for the optional TensorFlow version pin, exact installation and run commands, and execution limits. The synthetic example trains a small model on inline values and checks a local save/load round trip. It downloads no data or weights and makes no performance claim.

## Compatibility assumptions

This module does not select a universal TensorFlow, Keras, Python, CUDA, accelerator, or operating-system matrix. Each consuming project must pin and test its own compatible combinations. TensorFlow 2.16 changed the default `tf.keras` implementation to Keras 3; older TensorFlow releases and projects that select `tf-keras` have different APIs and serialization behavior. Check the project's exact imports and pins before applying version-specific guidance.

The optional example is pinned to TensorFlow 2.16.1. The official tested-build table lists Python 3.9 through 3.12 for that version on Linux; the official installation page remains the source for current platform and wheel support. This example pin is deliberately narrower than any consumer support policy.

## Official documentation

Framework references were checked on 2026-12-21. The TensorFlow 2.16.1 example APIs use versioned TensorFlow references where available. Other official pages are rolling documentation. Recheck the page for the consuming project's pinned framework release when APIs, security behavior, or accelerator support change. The full source list is in [sources.md](sources.md).

## Version

1.0.0

## Character count

The verified recursive character count is 41,834 characters. It includes every visible file in this module, including the manifests, documentation, rules, and examples. The same canonical count is recorded in `module.json` and `metadata.json`.
