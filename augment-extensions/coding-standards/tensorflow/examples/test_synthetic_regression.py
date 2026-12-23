"""Dependency-backed contract tests for the optional TensorFlow example."""

from pathlib import Path
from tempfile import TemporaryDirectory
import unittest

import numpy as np

from synthetic_regression import make_dataset, train_and_round_trip


class SyntheticRegressionTests(unittest.TestCase):
    def test_dataset_batches_have_the_declared_shapes_and_dtypes(self) -> None:
        batches = list(make_dataset().as_numpy_iterator())

        self.assertEqual(len(batches), 2)
        for features, labels in batches:
            self.assertEqual(features.shape, (4, 2))
            self.assertEqual(labels.shape, (4, 1))
            self.assertEqual(features.dtype, np.float32)
            self.assertEqual(labels.dtype, np.float32)

    def test_predictions_are_finite_and_survive_keras_round_trip(self) -> None:
        with TemporaryDirectory(prefix="tensorflow-test-") as temporary:
            model_path, before, after = train_and_round_trip(Path(temporary))

            self.assertTrue(model_path.is_file())
            self.assertEqual(before.shape, (2, 1))
            self.assertEqual(after.shape, (2, 1))
            self.assertTrue(np.isfinite(before).all())
            self.assertTrue(np.isfinite(after).all())
            np.testing.assert_allclose(before, after, atol=1e-6, rtol=1e-6)


if __name__ == "__main__":
    unittest.main()
