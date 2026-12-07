"""Conceptual leakage-resistant tabular pipeline with a synthetic fixture.

Optional dependencies: pandas and scikit-learn.
No external data or model artifacts are used.
"""

from __future__ import annotations

from pandas import DataFrame
from sklearn.compose import ColumnTransformer
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, confusion_matrix
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler


def main() -> None:
    rows = [
        {"age": 22, "region": "north", "label": 0},
        {"age": 27, "region": "south", "label": 0},
        {"age": 35, "region": "east", "label": 0},
        {"age": 41, "region": "west", "label": 0},
        {"age": 48, "region": "north", "label": 0},
        {"age": None, "region": "south", "label": 0},
        {"age": 53, "region": "east", "label": 1},
        {"age": 59, "region": "west", "label": 1},
        {"age": 63, "region": "north", "label": 1},
        {"age": 68, "region": "south", "label": 1},
        {"age": 74, "region": "east", "label": 1},
        {"age": 81, "region": "west", "label": 1},
    ]
    frame = DataFrame(rows)
    labels = frame.pop("label")
    features = frame

    x_train, x_test, y_train, y_test = train_test_split(
        features,
        labels,
        test_size=0.25,
        random_state=7,
        stratify=labels,
    )

    numeric = Pipeline(
        steps=[
            ("impute", SimpleImputer(strategy="median")),
            ("scale", StandardScaler()),
        ]
    )
    categorical = Pipeline(
        steps=[
            ("impute", SimpleImputer(strategy="most_frequent")),
            ("encode", OneHotEncoder(handle_unknown="ignore")),
        ]
    )
    preprocessing = ColumnTransformer(
        transformers=[
            ("numeric", numeric, ["age"]),
            ("categorical", categorical, ["region"]),
        ]
    )
    estimator = Pipeline(
        steps=[
            ("preprocess", preprocessing),
            ("classifier", LogisticRegression(random_state=7, max_iter=200)),
        ]
    )

    # The pipeline fits every data-dependent transform using x_train only.
    estimator.fit(x_train, y_train)
    predictions = estimator.predict(x_test)

    score = accuracy_score(y_test, predictions)
    matrix = confusion_matrix(y_test, predictions, labels=estimator.classes_)
    assert matrix.shape == (2, 2)
    print(f"Synthetic holdout accuracy: {score:.3f}")
    print("Synthetic holdout confusion matrix:")
    print(matrix)


if __name__ == "__main__":
    main()
