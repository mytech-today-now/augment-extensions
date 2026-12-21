# Official TensorFlow and Keras sources

Documentation was checked on 2026-12-21. The TensorFlow 2.16.1 example baseline uses that release's versioned API documentation. Unversioned TensorFlow and Keras guides are rolling pages, so consumers must verify the equivalent page for their pinned releases.

## Compatibility and release context

- [TensorFlow pip installation guide](https://www.tensorflow.org/install/pip): install and platform guidance, including optional accelerator setup. Use the current page to select a wheel for the project's exact Python and operating-system combination.
- [TensorFlow tested build configurations](https://www.tensorflow.org/install/source#tested_build_configurations): compiler, Python, CUDA, and cuDNN combinations by TensorFlow release. The TensorFlow 2.16.1 row lists Python 3.9 through 3.12 for Linux builds.
- [What's new in TensorFlow 2.16](https://blog.tensorflow.org/2024/03/whats-new-in-tensorflow-216.html): Keras 3 became the default Keras implementation used by `tf.keras` starting with TensorFlow 2.16. The release post also describes the optional `tf-keras` compatibility path.
- [Keras 3](https://keras.io/keras_3/): current Keras 3 migration and compatibility information.

## Tensor operations and execution

- [TensorFlow tensor conversion](https://www.tensorflow.org/api_docs/python/tf/convert_to_tensor): conversion rules and accepted input values.
- [TensorFlow `tf.function` guide](https://www.tensorflow.org/guide/function): tracing, signatures, AutoGraph, Python side effects, and retracing.
- [TensorFlow 2.16.1 `tf.function` API](https://www.tensorflow.org/api_docs/python/v2.16.1/tf/function): versioned decorator and argument reference.
- [TensorFlow `GradientTape` API](https://www.tensorflow.org/api_docs/python/tf/GradientTape): automatic differentiation and tape lifetime.
- [TensorFlow deterministic operations API](https://www.tensorflow.org/api_docs/python/tf/config/experimental/enable_op_determinism): seeded randomness, deterministic operations, and performance trade-offs.

## Keras models and training

- [Keras Functional API](https://keras.io/guides/functional_api/): connected model graphs, input/output contracts, and model API selection.
- [Keras built-in training and evaluation](https://keras.io/guides/training_with_built_in_methods/): `fit`, validation, `evaluate`, and prediction workflows.
- [Customizing `fit` with TensorFlow](https://keras.io/guides/custom_train_step_in_tensorflow/): custom `train_step` and metrics while retaining Keras callbacks and loop behavior.
- [TensorFlow mixed precision guide](https://www.tensorflow.org/guide/mixed_precision): dtype policies, numerical considerations, and hardware-dependent behavior.
- [Distributed training with Keras](https://www.tensorflow.org/tutorials/distribute/keras): distribution strategies with Keras models.

## Input pipelines and performance

- [Better performance with `tf.data`](https://www.tensorflow.org/guide/data_performance): parallel mapping, caching, batching, and prefetching.
- [Analyze `tf.data` performance](https://www.tensorflow.org/guide/data_performance_analysis): input pipeline profiling and bottleneck diagnosis.
- [TensorFlow 2.16.1 `tf.data.Dataset.map` API](https://www.tensorflow.org/api_docs/python/tf/data/Dataset#map): parallel calls, deterministic output ordering, and stateful map behavior.
- [TensorFlow Profiler guide](https://www.tensorflow.org/guide/profiler): profiling model and input pipeline execution.

## Checkpoints, serialization, and artifact safety

- [TensorFlow training checkpoints](https://www.tensorflow.org/guide/checkpoint): tracked variables, optimizer state, and restore validation.
- [Keras save and serialization guide](https://keras.io/guides/serialization_and_saving/): `.keras` files, weights, custom objects, and serialization methods.
- [Keras whole model save and load API](https://keras.io/api/models/model_saving_apis/model_saving_and_loading/): `.keras` loading and the scope and default of `safe_mode`.
- [Keras inference export API](https://keras.io/api/models/model_saving_apis/export/): exporting SavedModel artifacts for inference and loading them through TensorFlow serving APIs.
- [TensorFlow security advisories](https://github.com/tensorflow/tensorflow/security/advisories): official vulnerability notices for the TensorFlow project.
