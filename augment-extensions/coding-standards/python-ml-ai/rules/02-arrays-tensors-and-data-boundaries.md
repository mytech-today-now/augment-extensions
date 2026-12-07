# Arrays, tensors, and data boundaries

## Make array contracts visible

- Document the meaning of each axis at the boundary. Common conventions include `[batch, feature]`, `[batch, time, feature]`, and `[batch, channel, height, width]`; library defaults differ, so do not guess.
- Check rank, expected dimensions, dtype, finite-value policy, and device before expensive operations. Validate labels separately from features. Reject a mismatched feature count or unexpected category rather than allowing silent column alignment.
- State whether an operation reduces an axis and whether it keeps the dimension. A reduction over the batch axis must not accidentally remove a feature axis required downstream.
- Treat broadcasting as a semantic operation. Check right-aligned dimensions and use explicit reshaping when row and feature dimensions would otherwise align ambiguously. Broadcasting can avoid a copy, but a large result can still consume substantial memory.
- Choose integer and floating dtypes intentionally. Check overflow, precision loss, sentinel values, and the conversion path at ingestion. Avoid casting identifiers or class labels into floating point without a reason.

## Validate before crossing boundaries

At data ingestion and serving boundaries, check required fields, units, valid ranges, null policy, category vocabulary or unknown-category behavior, and maximum payload sizes. Validate the output shape and dtype after custom transforms. Fail with a useful error that identifies the contract violation without including sensitive row contents.

For example, a two-dimensional model boundary can reject an unexpected rank or feature count:

```python
def validate_batch(batch, feature_count: int) -> None:
    if batch.ndim != 2:
        raise ValueError("expected [batch, feature] input")
    if batch.shape[1] != feature_count:
        raise ValueError("unexpected feature count")
```

Adapt the checks to the selected array or tensor API, including its missing-value and device semantics.

Do not repair malformed inputs by silently dropping columns, filling arbitrary constants, clipping values, flattening dimensions, or converting units. Make each repair an explicit, documented transform and test it on representative edge cases.

## Keep placement and memory deliberate

- Make CPU or accelerator placement explicit at data and model boundaries. Tensors involved in the same operation generally need compatible device placement. Avoid moving every intermediate between host and accelerator.
- Use vectorized operations when they make the shape contract clearer and improve measured throughput. A Python loop may be easier to review for small, irregular work; profile before replacing it with a more complex vectorized expression.
- Estimate the memory cost of batches, copies, temporary arrays, activations, optimizer state, and retained outputs. Stream or chunk data when the full working set does not fit the resource budget.
- Avoid retaining computation graphs or large tensors in metrics and history structures. Detach or convert only at a deliberate boundary, and preserve needed precision.

## Framework notes

NumPy's broadcasting rules compare dimensions from the trailing axis; dimensions must match or one must be 1. Write small shape assertions around non-obvious broadcasting. PyTorch and other tensor frameworks have their own layout, device, gradient, and conversion semantics. Verify behavior against the pinned framework documentation instead of assuming NumPy behavior transfers unchanged.

## References checked 2026-12-07

- [NumPy broadcasting](https://numpy.org/doc/stable/user/basics.broadcasting.html)
- [PyTorch tensor basics](https://docs.pytorch.org/tutorials/beginner/basics/tensorqs_tutorial.html)
