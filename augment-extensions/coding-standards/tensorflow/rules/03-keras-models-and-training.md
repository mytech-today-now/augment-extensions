# 03. Keras models and training

## Select the simplest model API that states the contract

Use `Sequential` for a plain ordered stack. Use the Functional API for branched graphs, shared layers, multiple inputs or outputs, and explicit named boundaries. Subclass `Layer` or `Model` when a layer needs custom behavior or state that those APIs do not express clearly. Avoid subclassing only to shorten a Functional model.

Build custom layers from tracked `Layer` attributes, define input and output contracts, and implement `call` with the correct `training` behavior when dropout, normalization, or other train/inference operations depend on it. Define serializable configuration for custom components that must round-trip. Confirm method names and registration APIs against the project's Keras generation.

## Prefer built-in training and evaluation first

Use `compile`, `fit`, validation data, and `evaluate` when they express the required training loop. Keep the final test set outside tuning, callback decisions, and repeated model selection. Fit learned preprocessing only on training data. For broader split, baseline, and evaluation methodology, use [`coding-standards/python-ml-ai`](../../python-ml-ai/README.md).

Select a loss whose expected label encoding and output contract match the model. For logits, configure the loss to consume logits. Separate metrics that use training batch state from metrics that aggregate validation or test behavior. Test sample weights, masks, reduction behavior, and uneven final batches when the task uses them.

Use callbacks for standard checkpointing and stopping behavior. Configure monitored quantities and validation sources explicitly. If restoring the best validation weights is required, set and test that behavior rather than assuming that the final training epoch is best.

## Add custom optimization only for a concrete need

Override `train_step` when the update logic is unusual but the project still benefits from Keras callbacks and `fit`. Use a fully custom `GradientTape` loop only when step scheduling, gradient accumulation, multiple optimizers, or another concrete need cannot be expressed cleanly through the built-in loop. See the official [custom training step guide](https://keras.io/guides/custom_train_step_in_tensorflow/).

In a custom step, compute loss under the tape, request gradients for the intended trainable variables, check disconnected gradients deliberately, and apply updates through the optimizer. Keep regularization losses, masks, sample weights, metric state, and distribution-aware reductions explicit. Avoid retaining tensors that keep an entire training graph alive.

## Separate train, evaluation, and inference behavior

Call the model with `training=True` only for training behavior and `training=False` for validation or inference when invoking it directly. Keras `evaluate` and prediction methods establish their own documented mode. Test custom layers with both modes, particularly when they contain dropout, batch normalization, random augmentation, or stateful behavior.

Save checkpoints with enough state to resume the intended training process. Depending on the workflow this can include optimizer state, step or epoch, callbacks, learning-rate state, random state, and the data iterator. Test a short save and restore cycle. Checkpoint file layout and restoration matching depend on how variables are tracked and built.
