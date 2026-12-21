# 01. Project baselines and compatibility

## Follow the consuming project's framework matrix

Before changing TensorFlow code, inspect the project's Python version, TensorFlow and Keras pins, operating systems, deployment targets, package lock, accelerator requirements, and CI matrix. Make the consuming project authoritative. This module does not set a universal minimum or promise that one wheel works on every platform.

Use the official [pip installation guide](https://www.tensorflow.org/install/pip) for the current wheel and platform requirements. For source builds, consult the release-specific [tested build configurations](https://www.tensorflow.org/install/source#tested_build_configurations). TensorFlow, Python, CUDA, cuDNN, GPU driver, compiler, and operating-system combinations must match an official supported path. Do not infer a compatible CUDA environment from a nearby release number.

Record the selected framework and accelerator versions in the project's dependency and deployment configuration. Confirm the installed runtime from inside the target environment, for example with `python -c "import tensorflow as tf; print(tf.__version__)"`. A successful import does not prove that an optional accelerator is available; query and test the device explicitly when the application requires one.

## Keep Keras API generations deliberate

TensorFlow 2.16 made Keras 3 the default implementation behind `tf.keras`. TensorFlow 2.15 and earlier commonly use Keras 2 behavior. Projects on TensorFlow 2.16 and later can opt into the legacy Keras 2 package, but the `TF_USE_LEGACY_KERAS` environment variable must be configured before TensorFlow is imported. See the official [TensorFlow 2.16 release notes](https://blog.tensorflow.org/2024/03/whats-new-in-tensorflow-216.html) and the [Keras migration guide](https://keras.io/guides/migrating_to_keras_3/).

Choose one Keras API family that matches the project. Do not mix standalone `keras`, `tf.keras`, and `tf_keras` objects in one model graph unless the project's pinned compatibility guide explicitly supports that boundary. Check migration notes before relying on saving formats, custom-object registration, optimizer behavior, or backend support.

## Make optional hardware optional in software

Keep ordinary tests and the application startup path usable on CPU unless the product explicitly requires an accelerator. Put GPU, TPU, XLA, mixed-precision, and distribution setup behind project-owned configuration. Fail with a clear diagnostic when required hardware is absent. Do not silently fall back to a different numerical or performance mode if that changes the contract.

Keep TensorFlow out of Augx CLI dependencies. Framework examples and tests use their own isolated optional environment described in [examples/README.md](../examples/README.md).
