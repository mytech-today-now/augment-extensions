# Python ML and AI examples

These examples are small static teaching material. They contain no credentials, downloads, network calls, pretrained models, or real user data.

## Files and assumptions

- `tabular_pipeline.py` is a conceptual, executable-style example using Python 3.10 or newer plus optional `pandas` and `scikit-learn`. Install versions selected and locked by the consuming project, then confirm API compatibility. It demonstrates an IID synthetic classification workflow; it is not a benchmark and does not claim model quality.
- `llm_boundary.py` uses only the Python standard library and Python 3.10 or newer. Its `CompletionClient` is an interface and its supplied client is a deterministic fake. Replace it only with an application-owned adapter that enforces provider authentication, model and token limits, deadlines, data policy, and cost budgets.
- `test_llm_boundary.py` uses only `unittest` and the fake client. It makes no external calls.

## Run locally

From the repository root, with optional tabular packages already available:

```bash
python -B examples/tabular_pipeline.py
python -B examples/llm_boundary.py
python -B -m unittest discover -s examples -p "test_*.py"
```

The tabular example prints a metric calculated from its inline fixture. The value is only a smoke-check output and is not an expected score. Unit tests exercise the local LLM boundary and output validation, not an actual model or provider.
