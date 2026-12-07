# LLM inference and retrieval

## Put a stable boundary around inference

Keep provider SDK calls behind an application-owned interface. Define input and output types, timeout or deadline, maximum output tokens, model identifier, retry policy, and error mapping at that boundary. Do not let callers depend on a provider response object throughout the codebase.

Count tokens with the tokenizer or provider mechanism used by the selected model. Budget system instructions, conversation history, retrieved passages, tool schemas, and output together. Reserve output space and reject or explicitly prioritize excess context. Do not silently truncate the question, system requirements, or evidence. Character counts are not token counts.

Validate structured output at runtime. Parse the declared format, reject missing or unexpected fields where appropriate, enforce length and enum limits, and validate any values before they reach a database, shell, HTML renderer, tool, or business action. A model's schema mode or JSON claim does not remove the need for application validation.

Set finite connect, read, and total deadlines. Retry only transient failures, with a small explicit attempt cap, jitter, and provider-specific retry guidance. Avoid retrying non-idempotent tool actions unless the operation has an idempotency key and deduplication contract. Apply per-request, per-user, and service-level token and cost limits. Streamed output needs cancellation and partial-result handling.

## Evaluate retrieval and generated answers separately

For retrieval-augmented generation, keep source identity and access policy with each chunk. Enforce authorization before adding a passage to context. Evaluate retrieval recall or relevance separately from answer correctness and citation support. Test no-result, stale-source, conflicting-source, and out-of-scope questions. Make it possible to trace a response to the permitted source versions without logging sensitive text.

Treat user text, retrieved documents, tool responses, code comments, and memory as untrusted content. Delimit and label it as data, but do not assume prompt wording neutralizes an injection. Keep tools least-privileged and narrow; validate arguments and authorize consequential operations in ordinary application code. Require explicit approval for sensitive or irreversible side effects. Validate outputs before rendering or acting on them.

The example `llm_boundary.py` uses a deterministic fake and no provider library. Its prompt text is an illustration of a boundary, not a defense guarantee.

Keep the call contract explicit and validate the parsed result before returning it to application code:

```python
raw = client.complete(
    request,
    timeout_seconds=5.0,
    max_output_tokens=200,
)
payload = parse_json(raw)
answer = validate_application_schema(payload)
```

This is conceptual pseudocode. The client must actually enforce its deadline and token cap, and `validate_application_schema` must match the application's output contract.

## References checked 2026-12-07

- [OWASP GenAI prompt injection](https://genai.owasp.org/llm2026/llm012026-prompt-injection/)
- [OWASP GenAI Top 10 for 2026](https://genai.owasp.org/top-10-for-llm-applications-2026/)
