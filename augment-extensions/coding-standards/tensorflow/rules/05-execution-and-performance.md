# 05. Execution and performance

## Keep eager execution as the debugging baseline

Start with eager execution for clear Python debugging. Add `tf.function` around stable tensor computations when graph execution addresses a measured cost or is needed by a deployment path. Graph compilation is not a universal optimization and can add tracing, compilation, specialization, or debugging complexity.

TensorFlow traces functions for combinations of input structure, dtype, shape, and Python arguments. Frequent retracing wastes time and may increase memory. Use `TensorSpec` signatures with `None` only for dimensions that should vary. Pass changing numeric values as tensors when appropriate. Keep Python side effects and mutable global state out of a traced function.

AutoGraph converts supported Python control flow when arguments are tensors. Verify control flow and variable creation with the pinned version and execution path. Use TensorFlow debugging tools and small representative inputs to understand graph behavior; do not use `.numpy()` or ordinary Python inspection inside compiled tensor computation.

## Make device and distribution requirements explicit

CPU remains a valid baseline for correctness tests. Keep placement and host-to-device transfers deliberate. Check device discovery before executing accelerator-specific tests and skip those tests with a clear reason when optional hardware is absent.

Use `tf.distribute` strategies only when the workload and target topology benefit from distribution. Create model and optimizer state within the strategy scope, define whether batch size is global or per replica, and use the loss reduction expected by the strategy. Verify metric aggregation and short-run correctness with the intended number of replicas before scaling up.

## Treat mixed precision and XLA as measured options

Select a mixed-precision policy based on the project's hardware and numerical requirements. Compare finite losses, gradients, outputs, convergence, and task metrics to a full-precision run. Ensure numerically sensitive outputs and reductions use a suitable dtype. For custom loops, follow the loss-scaling API for the selected Keras and TensorFlow versions.

Enable XLA or other compilation options only where the pinned runtime supports the model operations. Measure compilation overhead separately from steady-state execution and test graph failures, unsupported operations, dynamic shapes, and output tolerance. Do not infer speed from a successful compile.

## Profile before optimizing

Use the TensorFlow Profiler to separate input wait, data transformation, host-to-device copy, kernel execution, synchronization, and postprocessing costs. Record TensorFlow/Keras versions, hardware, device count, batch size, warm-up policy, input shape, precision mode, and synchronization method with benchmark results. Compare equivalent workloads and include variability.

Do not report an improvement from a toy dataset, one timing, another machine, or unsynchronized asynchronous work. Keep the unoptimized path available until evidence shows the change improves the target workload without violating correctness, memory, or portability constraints.
