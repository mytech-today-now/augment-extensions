# 02. Tensor contracts and numerical behavior

## Specify shapes and ranks at boundaries

Describe each model input with its meaning, rank, axis order, feature dimensions, batch behavior, and permitted variable dimensions. A shape such as `[batch, time, feature]` is not interchangeable with `[batch, feature, time]`. Use `None` only for dimensions that are genuinely variable. Validate data at ingestion instead of depending on a later matmul or reshape error to reveal an invalid input.

Use the same contract at Keras inputs, `tf.data` transformations, `tf.function` signatures, checkpoints, and serving endpoints. Make feature counts and label structure explicit. When reshaping, assert the element count and document the semantic axis mapping; do not flatten an unexpected dimension to make the operation fit.

```python
features = tf.convert_to_tensor(features, dtype=tf.float32)
features = tf.ensure_shape(features, [None, expected_feature_count])
tf.debugging.assert_all_finite(features, "features must be finite")
```

Conversion and shape helpers do not replace domain validation. Reject unsupported rank, missing values, invalid ranges, or inconsistent batches with errors that identify the contract without including private row contents.

## Make dtype and conversion decisions visible

Use the dtype expected by the model and loss. Avoid implicit casts between integer labels, floating point inputs, and boolean masks. Convert NumPy or Python values at a named boundary with [`tf.convert_to_tensor`](https://www.tensorflow.org/api_docs/python/tf/convert_to_tensor), then assert the resulting dtype where a wrong conversion could change the result.

Keep data transfer between host and accelerator explicit. Avoid repeated `.numpy()` conversions inside a training path, which force host synchronization and cannot be used as ordinary tensor operations inside a traced graph. Convert to NumPy only at a deliberate reporting, serialization, or interoperability boundary.

## Check broadcasting, devices, and finite values

TensorFlow broadcasting follows its own documented shape rules. When an operation relies on a singleton or trailing dimension, test the resulting shape and include examples with batch size one and greater than one. Do not assume an operation's broadcasting or layout behavior from NumPy or another ML framework.

Keep operands on compatible devices and avoid moving intermediate tensors between CPU and accelerators without a measured reason. Check losses, predictions, gradients, and normalization denominators for NaN and infinity during development. A finite result is a useful invariant, not proof of model correctness.

## Preserve numerical stability

Prefer stable framework operations such as a logits-aware cross-entropy loss over manually applying softmax and logarithms. Match output activation and `from_logits` settings. Choose accumulator and output precision deliberately, especially when mixed precision is enabled. Compare changes in tolerance, loss scale, or reduction against a full precision reference and representative inputs.

Add tests for empty batches, singleton batches, boundary values, extreme finite values, invalid labels, and invalid shapes where those values are possible. Keep tolerance choices tied to the operation, dtype, and pinned environment rather than copying one global epsilon into every test.
