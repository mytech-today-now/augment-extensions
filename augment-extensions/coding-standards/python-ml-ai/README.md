# Python ML and AI Coding Standards

Practical Python guidance for building, evaluating, serving, and securing machine learning and AI systems.

## Overview

Use this module when implementing data pipelines, classical ML, deep learning, LLM applications, or production inference in Python. It is intended for application engineers, data scientists, ML engineers, and coding agents working in those codebases.

This module complements [`coding-standards/python`](../python/README.md). Link both when useful. The general module remains the source for naming, typing, ordinary error handling, async, documentation, and Python tooling. This module covers ML and AI specific data, model, inference, evaluation, operational, and safety concerns. It links to the general module instead of copying its fundamentals.

## Installation

```bash
augx search "Python ML"
augx show coding-standards/python-ml-ai
augx show coding-standards/python-ml-ai README.md
augx link coding-standards/python-ml-ai
augx gui
```

## Usage

Search by a phrase such as `Python ML`, then inspect or link the canonical ID. The general module remains separately available as `coding-standards/python`.

The independent general Python module remains available as `coding-standards/python`. The ML and AI module has the distinct display name **Python ML and AI Coding Standards** and canonical ID `coding-standards/python-ml-ai`.

## Contents

### Rules

- [01. Project setup and reproducibility](rules/01-project-setup-and-reproducibility.md): project layout, supported versions, environments, dependency policy, provenance, and limits of deterministic runs.
- [02. Arrays, tensors, and data boundaries](rules/02-arrays-tensors-and-data-boundaries.md): shapes, axes, dtypes, broadcasting, devices, memory, and input validation.
- [03. Data preparation and splitting](rules/03-data-preparation-and-splitting.md): schemas, missing values, preprocessing pipelines, leakage, and group or temporal splits.
- [04. Modeling, training, and evaluation](rules/04-modeling-training-and-evaluation.md): baselines, metrics, uncertainty, experiment records, batching, checkpoints, and profiling.
- [05. LLM inference and retrieval](rules/05-llm-inference-and-retrieval.md): context budgets, contracts, timeouts, retries, cost controls, retrieval evaluation, and untrusted input.
- [06. Testing, serving, and monitoring](rules/06-testing-serving-and-monitoring.md): transformation tests, deterministic fixtures, API contracts, production checks, and drift.
- [07. Security, privacy, and supply chain](rules/07-security-privacy-and-supply-chain.md): sensitive data, secrets, licensing, artifact provenance, unsafe serialization, and remote code.

### Examples

See [examples/README.md](examples/README.md) for runtime assumptions and commands.

- `examples/tabular_pipeline.py` is a conceptual, executable-style example with a small inline dataset and an optional scikit-learn pipeline. Transformations are fitted inside the training pipeline; confirm APIs against project-pinned versions before adoption.
- `examples/llm_boundary.py` puts model access behind an interface, validates structured output, and runs against a deterministic fake client only.
- `examples/test_llm_boundary.py` checks the local boundary behavior with the Python standard library.

Examples do not download data or weights, contact a provider, or require credentials. The tabular example requires optional pandas and scikit-learn packages. It demonstrates a workflow, not a meaningful benchmark or performance claim.

## Compatibility assumptions

The module does not set a universal Python, NumPy, PyTorch, scikit-learn, or provider version. A consuming project must declare its supported Python versions and select compatible framework versions in its own dependency and deployment policy. The examples use Python 3.10 or newer syntax. The tabular example uses common scikit-learn estimator, preprocessing, pipeline, split, and metric interfaces; confirm compatibility with the versions pinned by the project.

Framework-specific notes and source links identify the documentation checked on 2026-12-07. Treat current release documentation and the project's pinned environment as authoritative when APIs or security defaults change.

## Character count

The verified recursive character count is 44,312 characters. It covers every visible file in this module directory, including manifests, documentation, rules, and examples. Hidden files are excluded by the canonical Augx module counter. The same count is recorded in `module.json` and `metadata.json`.

## Version

1.0.0
