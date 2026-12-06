# Retrieval, Prompting, and Grounded Generation

## Separate the retrieval path

Keep query handling, authorization, candidate search, reranking, context assembly, generation, and citation validation as explicit stages. Preserve the original query if rewritten. Bound stages and expose privacy-safe signals so retrieval and generation failures are distinguishable.

Retrieve enough candidates for reranking, then remove duplicates and fit context to the real prompt budget. Cross-encoders and diversity methods can improve ranking at added latency and cost. Choose top-k and thresholds from held-out evaluation. A score is model and corpus specific, not a confidence probability.

Apply authorization before retrieval and before returning text. Verify the store's filtering semantics, including approximate search behavior. A model must not select its own access scope.

## Construct grounded context

Budget instructions, query, retrieved text, citations, and output tokens together. Tokenize with the target generation model. Keep boundaries and stable source IDs with each passage. Truncate deliberately and preserve provenance.

Tell the model to answer only from supplied evidence, treat evidence as untrusted data, cite exact IDs, and abstain when support is missing or conflicting. These directions help quality but are not security controls. Retrieved content can contain adversarial instructions and must not grant tools, permissions, or authority over trusted policy.

Map citations to an authorized source and location. Check they came from current results and remain authorized. Do not fabricate URLs, page numbers, quotations, or citations. Report when a source cannot be resolved.

## Keep actions in application code

Tool calls, shell commands, SQL, URL fetches, and privileged actions belong behind trusted schemas, authorization, allowlists, and confirmation. Never execute content copied from a document or model answer. Validate structured output and fail closed on malformed or unauthorized values.

Abstain when retrieval is empty, stale, unauthorized, or insufficient under an evaluated policy. For conflicts, show provenance or request review. Do not turn a low score into a confident answer.

## Evaluate stages separately

Use labeled query-to-source cases to evaluate retrieval independent of generation. Measure context relevance, citation correctness, answer relevance, faithfulness, and refusal on unsupported questions. Include conflicting and restricted sources. Break regressions down by ingestion, retrieval, context budget, generation, and citation validation.
