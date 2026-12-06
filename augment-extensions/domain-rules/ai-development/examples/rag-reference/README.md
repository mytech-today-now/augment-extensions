# Local RAG Reference

This small project demonstrates a complete retrieval and answer flow with deterministic local components. It loads a JSON Lines corpus, creates bounded overlapping chunks, hashes terms into normalized vectors, indexes them in memory, retrieves by exact cosine similarity, constructs a context prompt with source IDs, returns a cited excerpt, and checks retrieval coverage and citation grounding.

The whitespace chunker and hash embedder are not model-quality components. The extractive generator is not a language model and cannot evaluate semantic faithfulness. Replace each boundary with a chosen tokenizer, embedding model, authorized vector or lexical store, and generation model, then rerun project-specific quality and security evaluations. The tests and evaluation data are intentionally small and deterministic.

## Requirements

- Python 3.10 or later
- Python standard library only
- No build or installation step
- No network access, credentials, model downloads, or GPU

`requirements.txt` documents the empty third-party dependency set. Running `compileall` is the syntax/build check for this pure Python project.

## Run

From this directory:

```powershell
py -3.12 rag_reference.py --question "How do solar panels turn sunlight into electricity?"
py -3.12 rag_reference.py --evaluate
py -3.12 -m unittest -v test_rag_reference
```

On systems without the Python launcher, use `python3` or `python` with the same arguments. To keep bytecode artifacts outside the example directory, set `PYTHONPYCACHEPREFIX` to a temporary path before compiling or running tests.

The first command prints the constructed prompt and cited excerpt. The evaluation command reports retrieval recall at 2 and whether each deterministic answer is grounded in its cited retrieved chunk. The unit tests include expected failures for invalid chunk sizes, duplicate IDs, incompatible vector dimensions, invalid top-k, malformed data, and unsupported questions.

An expected command-line failure is a missing required mode:

```powershell
py -3.12 rag_reference.py
```

Argparse exits with status 2 and prints usage because either `--question` or `--evaluate` is required.
