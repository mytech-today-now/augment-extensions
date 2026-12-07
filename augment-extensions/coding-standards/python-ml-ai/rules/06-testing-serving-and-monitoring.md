# Testing, serving, and monitoring

## Test transformations and model contracts

- Use small synthetic fixtures with known schema, edge cases, and expected transformation properties. Test shape, dtype, category behavior, null policy, units, and deterministic feature ordering.
- Test preprocessing on fit and transform boundaries. Verify that fitting on training data only is possible, that unseen categories follow the documented policy, and that the serving path applies the same transformation as training.
- Test model wrappers with known input and output shapes, allowed ranges, missing fields, batch and single-record calls, and empty or oversized requests. Prefer invariants and contract tests to exact floating-point snapshots when small numeric differences are valid.
- Keep test fixtures small and local. Stub providers, model stores, and remote data sources. Do not download real weights or private records in ordinary unit tests.
- Keep a few integration checks for serialization, framework and device compatibility, request deadlines, and error mapping in an isolated environment. Make optional accelerator checks conditional and report when hardware was not exercised.

Test stable transformation properties instead of a full external model run:

```python
def test_transform_preserves_batch_size(sample_batch):
    transformed = transform_batch(sample_batch)
    assert transformed.shape[0] == sample_batch.shape[0]
    assert transformed.dtype == expected_dtype
```

Use the actual framework's array, tensor, and tolerance APIs in executable tests.

## Serve an explicit contract

Version the request schema, feature contract, preprocessing, model artifact, and output schema together. Reject incompatible model and feature versions instead of guessing. Bound request bytes, batch size, queue time, execution time, memory, and concurrency. Define behavior for missing models, timeouts, partial batches, and provider rate limits.

Separate model initialization from request handling where the runtime allows it. Avoid loading or compiling a model on every request. Use safe rollout and rollback steps, compare canary and baseline behavior, and verify model provenance before deployment. Never put private training examples or raw prompts in routine logs.

## Monitor operational and model behavior

Measure latency, throughput, resource use, error categories, timeouts, queue depth, and cost alongside model quality. Monitor input schema violations and distributions only for features approved for telemetry. Check performance by relevant subgroup only when privacy, sample-size, and fairness requirements permit it.

Distinguish data drift, label or concept drift, changes in traffic mix, and a broken upstream pipeline. Input drift alone does not establish a quality decline, and unchanged inputs do not establish that quality remains good. Use a plan for delayed labels, review data retention, and define alert owners and rollback triggers before deployment.

## References checked 2026-12-07

- [scikit-learn model evaluation](https://scikit-learn.org/stable/modules/model_evaluation.html)
- [Python logging guidance](https://docs.python.org/3/howto/logging.html)
