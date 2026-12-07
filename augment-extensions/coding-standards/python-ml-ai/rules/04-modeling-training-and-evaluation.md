# Modeling, training, and evaluation

## Design a useful experiment

Write down the prediction target, prediction time, allowed input information, unit of analysis, baseline, primary metric, and deployment constraint before optimizing a model. Compare with a simple baseline such as a constant, rules-based policy, or established model. A more complex model is not useful without evidence that it improves the actual objective at acceptable cost and risk.

Keep model selection separate from final evaluation. Tune against training-only cross-validation or a validation set that follows the intended split. Report the number and purpose of repeated comparisons. Select metrics from the problem: include class-sensitive measures for imbalance, calibration when probabilities drive decisions, and error or ranking measures that reflect downstream impact. Report a confusion matrix or per-group results when aggregate scores could hide failures.

Show uncertainty and variability where sample size or training randomness matters. Describe the sampling unit and interval method; do not treat correlated rows as independent observations. Compare seeds or resamples using a plan chosen before looking at test results. Do not invent metric values or imply that a synthetic example is a useful benchmark.

## Track enough to reproduce or reject a result

Record the split definition, data snapshot, transformation and model configuration, dependency versions, code revision, seed, metric implementation, and execution environment. Store checkpoints and metric history with clear run identity. Separate training metrics from validation and test metrics. Make early stopping and threshold selection use only the permitted development split.

## Deep learning and accelerators

- Make batch size and gradient accumulation explicit. Confirm the loss reduction and normalization when changing batch size, masking padded values, or aggregating per-example losses.
- Reset gradients according to the framework's documented training pattern. Keep model state and input tensors on compatible devices. Use evaluation mode and the framework's inference context for serving, after checking the selected framework's current semantics.
- Treat mixed precision as a measured numerical trade-off. Check finite losses, gradient behavior, and quality against a full-precision baseline on representative data. Do not enable it solely because an accelerator exists.
- Save enough state to resume only when needed: model and optimizer state, step or epoch, scheduler and scaler state where applicable, RNG state if required, and configuration and provenance. Test resume behavior on a small run.
- Profile the data loader, preprocessing, transfer, model, and postprocessing separately. Bound worker count, batch size, memory, time, and accelerator use. Record those limits in shared environments.

For PyTorch, the official save/load guide recommends state-dictionary based checkpoints and requires switching between training and evaluation modes deliberately. Serialization defaults and safe loading options change by release. Follow the current documentation for the pinned version; safe loading reduces some risks but does not make arbitrary artifacts trustworthy.

A basic PyTorch-style training step is shown for orientation. The concrete model, loss, device, and precision policy belong to the consuming project:

```python
model.train()
for features, labels in train_loader:
    optimizer.zero_grad(set_to_none=True)
    loss = loss_function(model(features), labels)
    loss.backward()
    optimizer.step()
```

Evaluation needs a separate loop, the framework's evaluation mode, and a no-gradient or inference context chosen for the task.

## References checked 2026-12-07

- [scikit-learn evaluation and model selection](https://scikit-learn.org/stable/model_selection.html)
- [PyTorch saving and loading models](https://docs.pytorch.org/tutorials/beginner/saving_loading_models.html)
- [PyTorch serialization semantics](https://docs.pytorch.org/docs/stable/notes/serialization.html)
