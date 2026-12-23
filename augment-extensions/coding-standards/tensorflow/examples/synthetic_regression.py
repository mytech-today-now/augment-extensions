"""Train a small TensorFlow model on inline values and verify a local round trip."""

from pathlib import Path
from tempfile import TemporaryDirectory
from typing import Tuple

import numpy as np
import tensorflow as tf


def make_dataset() -> tf.data.Dataset:
    """Create a finite dataset with explicit shapes, shuffle, batches, and prefetch."""
    features = tf.constant(
        [
            [-1.0, 0.0],
            [-0.5, 1.0],
            [0.0, -1.0],
            [0.0, 1.0],
            [0.5, -1.0],
            [0.5, 1.0],
            [1.0, -0.5],
            [1.0, 0.5],
        ],
        dtype=tf.float32,
    )
    labels = tf.constant(
        [[-1.0], [-0.5], [1.5], [0.5], [2.5], [1.5], [3.25], [2.75]],
        dtype=tf.float32,
    )
    return (
        tf.data.Dataset.from_tensor_slices((features, labels))
        .shuffle(buffer_size=8, seed=7, reshuffle_each_iteration=False)
        .batch(4)
        .prefetch(tf.data.AUTOTUNE)
    )


def build_model() -> tf.keras.Model:
    """Build a small Keras model with a two-feature input and one output."""
    return tf.keras.Sequential(
        [
            tf.keras.Input(shape=(2,), name="features"),
            tf.keras.layers.Dense(8, activation="relu"),
            tf.keras.layers.Dense(1, name="prediction"),
        ],
        name="synthetic_regression",
    )


def train_and_round_trip(output_dir: Path) -> Tuple[Path, np.ndarray, np.ndarray]:
    """Train on CPU, save a Keras v3 file, and compare reloaded predictions."""
    tf.keras.utils.set_random_seed(7)
    output_dir.mkdir(parents=True, exist_ok=True)
    model_path = output_dir / "synthetic_regression.keras"

    with tf.device("/CPU:0"):
        model = build_model()
        model.compile(
            optimizer=tf.keras.optimizers.Adam(learning_rate=0.01),
            loss=tf.keras.losses.MeanSquaredError(),
        )
        model.fit(make_dataset(), epochs=8, verbose=0)

        features = tf.constant([[-0.25, 0.75], [0.75, -0.25]], dtype=tf.float32)
        expected = model(features, training=False)
        tf.debugging.assert_shapes([(expected, (2, 1))])
        tf.debugging.assert_all_finite(expected, "predictions must be finite")

    model.save(model_path)
    restored = tf.keras.models.load_model(model_path, safe_mode=True)
    with tf.device("/CPU:0"):
        actual = restored(features, training=False)
        tf.debugging.assert_near(expected, actual, atol=1e-6, rtol=1e-6)

    return model_path, expected.numpy(), actual.numpy()


def main() -> None:
    """Run the example in a temporary directory and print its local assertions."""
    with TemporaryDirectory(prefix="tensorflow-example-") as temporary:
        model_path, expected, actual = train_and_round_trip(Path(temporary))
        np.testing.assert_allclose(expected, actual, atol=1e-6, rtol=1e-6)
        print("CPU training and .keras round trip passed")
        print("Output shape:", actual.shape)
        print("Temporary model:", model_path)


if __name__ == "__main__":
    main()
