# Data preparation and splitting

## Validate source data before modeling

Define the expected schema: names, types, units, allowed ranges, nullability, uniqueness, and label meaning. Validate it at ingestion and again where an external or persisted dataset enters a training or serving job. Make schema changes visible instead of relying on pandas alignment or implicit casts.

Choose a missing-value policy per feature and record it. Measure missingness before imputation, distinguish an unknown category from an absent value where the domain requires it, and fit imputation statistics using training data only. Keep data quality counts separate from sensitive row values.

## Split to match how predictions will be used

- Reserve an evaluation set before fitting data-dependent transforms, selecting features, tuning thresholds, or comparing candidate models.
- Use a random or stratified split only when the observations and deployment setting justify that assumption. Keep all records from one patient, customer, device, household, or source group in one split when those records are dependent.
- For forecasting or any future-facing decision, split by time so training never sees information from the future relative to validation or test. Respect embargo or label windows when events overlap across a temporal boundary.
- Use a validation set or training-only cross-validation for model selection. Use the final test set once after choices are made. Repeatedly checking test results turns it into development data.
- Preserve split membership and the unit being split in run metadata. Check class and group coverage before fitting; a split that omits a required class or group needs an explicit strategy.

## Fit preprocessing inside the training boundary

Fit scalers, imputers, encoders, feature selection, dimensionality reduction, and target-derived transforms using only the current training fold. Apply the fitted transform unchanged to validation, test, and serving inputs. Put preprocessing and the estimator in the same pipeline when the chosen framework supports it, especially during cross-validation and hyperparameter search.

Audit for leakage from post-outcome fields, duplicated rows, stable identifiers, future aggregates, label construction, data collection artifacts, and human annotations created after the prediction time. Compare against a simple baseline and run a label or feature sanity check. A pipeline prevents a class of preprocessing leaks but cannot identify every domain-specific leak.

The included tabular example uses an IID synthetic dataset to demonstrate a scikit-learn `Pipeline` and `ColumnTransformer`. Real data with repeated groups or time ordering needs a matching split strategy instead of copying its random split.

The core fit boundary for an independent and identically distributed example looks like this:

```python
x_train, x_test, y_train, y_test = train_test_split(
    features, labels, test_size=0.25, random_state=7, stratify=labels
)
pipeline.fit(x_train, y_train)
predictions = pipeline.predict(x_test)
```

For grouped or time-ordered data, replace the splitter with one that matches the prediction process. Do not fit a scaler or imputer on `features` before this split.

## References checked 2026-12-07

- [scikit-learn common pitfalls and data leakage](https://scikit-learn.org/stable/common_pitfalls)
- [scikit-learn cross-validation](https://scikit-learn.org/stable/modules/cross_validation.html)
