# TensorFlow example

This example is optional. It uses a tiny inline regression dataset, runs on CPU, and writes its model only to a temporary directory. It does not download data or weights, contact a provider, require credentials, or report a benchmark.

## Requirements

- Python 3.9 through 3.12 for the pinned TensorFlow 2.16.1 Linux build context recorded in the official tested-build table. Other platforms must check the official installation page for an available wheel.
- `tensorflow==2.16.1`, pinned in `requirements.txt`. TensorFlow is not a dependency of the Augx CLI.
- No GPU, dataset, external service, or extra Python package is required.

## Run

From the module directory, create and use an isolated environment:

```bash
python -m venv .venv
python -m pip install -r examples/requirements.txt
python examples/synthetic_regression.py
python -m unittest discover -s examples -p "test_*.py"
```

On Windows, use `.venv\Scripts\python.exe` in place of `python` if the virtual environment is not activated. Confirm that the Python and platform combination has a TensorFlow 2.16.1 wheel before installing. The official sources are linked from the module README.

The example and tests assert input and output shapes, finite predictions, and approximate predictions after a local `.keras` save/load round trip. They do not assert model quality or execution speed. Run them in the documented environment before adopting or changing the example; static checks do not replace runtime validation.
