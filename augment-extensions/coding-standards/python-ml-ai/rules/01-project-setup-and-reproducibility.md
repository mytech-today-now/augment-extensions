# Project setup and reproducibility

## Choose and record the supported environment

- Set the supported Python range in the package metadata, not only in prose. Test the lower and upper supported versions in CI. Choose the intersection supported by the Python runtime and every required numerical or model framework.
- Isolate project dependencies in a disposable virtual environment or managed environment. Keep the environment outside source control and recreate it from declared inputs. Python's `venv` documentation describes its package isolation and disposable project use.
- Keep notebooks for exploration. Move reusable transforms, model code, evaluation, and application logic into importable modules with explicit inputs and outputs.
- Separate required runtime dependencies from optional training, accelerator, visualization, and provider integrations. Do not make a CPU-only or non-LLM project install every ML framework.
- Pin or lock direct and transitive dependencies according to the repository's package policy. Record the lockfile, package index or artifact source, Python version, platform, and accelerator runtime where relevant. A requirements range without a resolved environment is not a reproducibility record.

## Keep project boundaries explicit

Use the repository's existing layout and avoid introducing a framework-specific directory tree without a real need. A useful separation is data access, deterministic transformations, model or inference adapters, evaluation, and serving. Make notebooks call these components instead of owning hidden copies of preprocessing or model behavior.

Give every transformation one documented contract: accepted columns or tensor shape, required dtype, missing-value policy, output contract, and whether it is fitted from data. Preserve stable identifiers and provenance separately from feature values. Do not let a model helper silently fetch data, choose a split, or read process-global configuration.

## Record provenance and reproducibility limits

For a training or evaluation run, capture the code revision, Python and dependency versions, dataset snapshot or immutable source reference, split method and seed, preprocessing configuration, model configuration, metrics, and hardware details that affect results. Record model and data licenses or approval references when relevant. Keep private raw examples and credentials out of ordinary run metadata.

Set random generators explicitly at the framework and data-splitting boundaries. A seed makes a particular randomized path repeatable when the same stack and execution conditions support it. It does not guarantee bitwise equality across hardware, framework versions, distributed execution, nondeterministic accelerator kernels, or input order. State the guarantee actually needed, and test statistical stability where bitwise reproducibility is not available.

Do not claim a result is reproducible from a seed alone. Avoid global seeding helpers in reusable libraries because they alter caller state. Pass a generator or random-state parameter where the selected API supports it.

An experiment record can store configuration and provenance without copying training rows:

```python
run_record = {
    "code_revision": code_revision,
    "dataset_snapshot": dataset_snapshot_id,
    "python_version": python_version,
    "dependency_lock_hash": lock_hash,
    "split_strategy": split_strategy,
    "seed": split_seed,
    "model_config": model_config,
}
```

This is a data-shape sketch. Define and validate the record type used by the project.

## References checked 2026-12-07

- [Python virtual environments](https://docs.python.org/3/library/venv.html)
- [scikit-learn randomness and common pitfalls](https://scikit-learn.org/stable/common_pitfalls)
