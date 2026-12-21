# 04. tf.data pipelines

## Define the data split before fitting transformations

Keep the split boundary outside the reusable input pipeline. Derive vocabulary, normalization statistics, imputation values, sampling decisions, and any other learned transform from training data only. Apply the fitted transform to validation and test data without refitting it. Follow the project ML module for group, temporal, and leakage-resistant split design.

Make `tf.data` element structure and `element_spec` part of the pipeline contract. Name feature and label components, set static shapes where useful, and validate the first batches before a long run. Avoid changing tuple or dictionary structure between training, validation, and serving without an explicit adapter.

## Order transformations deliberately

A common finite training pipeline decodes and validates records, maps deterministic preprocessing, optionally caches a bounded result, shuffles training examples, batches, and prefetches. Match this order to the data and memory budget. Shuffle only the training split unless the evaluation protocol says otherwise. Set buffer size and seed explicitly; a shuffle buffer smaller than the dataset is not a uniform full-dataset permutation.

Cache after expensive deterministic work only when the cached representation fits in memory or the chosen file cache has enough disk. Put random augmentation after a cache when it must vary by epoch. Version persistent cache paths by source data and transformation configuration so stale records do not silently survive a change.

Use parallel `map` or `interleave` and `prefetch` when profiling shows input work can overlap model execution. `tf.data.AUTOTUNE` may tune resources dynamically, but it does not remove memory, CPU, file-descriptor, or storage limits. Start with bounded inputs and measure before increasing concurrency.

## Make determinism a stated choice

Control shuffle seeds and reshuffling behavior. Stateful random operations inside parallel transformations can produce nondeterministic values even when output ordering is constrained. Use stateless random operations or a clearly seeded per-example strategy when example-level repeatability matters. Check the pinned API's `deterministic` behavior.

TensorFlow's global op determinism option can constrain pipeline parallelism and reduce throughput. Enable it for a defined reproducibility need, not as a free performance or correctness setting. A fixed seed does not promise bitwise-identical results across framework releases, kernels, hardware, or distributed topologies.

## Avoid hidden Python and unbounded input behavior

Prefer TensorFlow-native parsing and transforms on performance-critical paths. Python callbacks such as `tf.py_function` and `tf.numpy_function` can constrain portability, graph behavior, and parallel execution. Keep them at deliberate boundaries and test behavior in the actual execution mode.

Do not use `repeat` or an infinite generator without a step budget. Check dataset cardinality and termination. Bound prefetch, cache, shuffle, and batch memory for the largest expected element shape. Make corrupt or missing records visible through a measurable error policy instead of silently dropping them.

See the official [`tf.data` performance guide](https://www.tensorflow.org/guide/data_performance) and profiler analysis guide before changing a pipeline for speed.
