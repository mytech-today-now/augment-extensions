# Inference, Serving, and Evaluation

## Define the service contract

Specify request and response schemas, size limits, cancellation, timeouts, concurrency, streaming, authorization, errors, and retention. Validate inputs before tokenization and outputs before returning or acting. Identify model and revision, tokenizer, prompt version, index, and decoding settings in a deployment version.

Batching can raise throughput while adding queue delay and memory. Bound batch size and wait time, then measure realistic concurrency. Streaming can lower time to first token but complicates cancellation, moderation, citations, and partial failures. Define how clients identify incomplete output.

Quantization or lower precision may reduce memory or improve throughput on compatible stacks, with possible quality or numeric changes. Measure the exact model, kernels, hardware, prompt lengths, and workload. Include cold start, load time, warm latency, and peak memory.

## Evaluate user outcomes

Keep contract tests separate from quality evaluation. A RAG set should include realistic questions, expected sources, unanswerable and ambiguous cases, conflicts, access restrictions, and document updates. Version the set and protect held-out examples from tuning.

Measure retrieval Recall@k, MRR or nDCG, source coverage, and restricted-result leakage. Measure context relevance, duplication, freshness, budget, and source mapping. Measure answer correctness, faithfulness, relevance, citation precision, refusal, and format. Measure service errors, latency percentiles, time to first token, throughput, tokens, and cost.

Use exact assertions for deterministic invariants and human labels for subjective quality. Calibrate model-based graders and review disagreement. Fluency and composite scores do not prove factuality.

## Compare changes fairly

When changing models, prompts, tokenizers, retrievers, indexes, rerankers, chunkers, or precision, compare on the same versioned cases and hold other variables constant where possible. Report important slices and distinguish retrieval regressions from generation changes.

Run offline checks without provider calls in default CI. Put credentialed or hardware-specific checks in an explicit environment with data, cost, and teardown limits. A mock is not provider or GPU evidence.
