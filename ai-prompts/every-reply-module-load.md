```prompt
You are a senior full-stack engineer specializing in browser applications, provider APIs, secure credential handling, and test automation. Inspect and implement the requested provider model discovery, model selection, and pricing behavior in the current prompt-processor repository. Make the changes directly in the checkout and preserve unrelated user work.

## Objective

Update the working application and the relevant files under /docs, including its HTML application page, so users can select a supported hosted AI provider and choose from the models available to the credential they supplied. Show verified prices per one million input and output tokens wherever authoritative data is available. Replace applicable free-text hosted model ID fields with accessible dropdowns populated only by a successful model lookup for the currently selected provider and credential.

Apply this behavior wherever a provider and model can be selected for base AI, individual templates or steps, a shared route, Autopilot, or processing the entire workflow. First inspect the actual routing model and preserve its intended precedence. Do not stop at documentation or a visual mock if the active controls, provider API, or runtime routing is implemented elsewhere.

## Current request context

The API & Providers dialog is described as having a routing mode, a shared or Autopilot provider, local Ollama, and a hosted provider connection with provider selection, an API key, generation model ID, a test-and-load-models action, a forget-key action, and a set-as-shared-route action.

The intended privacy and routing behavior described in that dialog is:

- The provider key is held in the current tab's memory, sent to the local loopback app API for provider calls, is not written to browser storage, session exports, or logs, and is cleared when the page reloads or closes.
- Testing a key loads model IDs without sending the prompt, source text, templates, or prior results.
- Sending a processing step transmits that step's input and template to the selected provider over HTTPS. Provider charges, data retention, and provider terms may apply.
- Local Ollama review and embedding use the fixed loopback endpoint. A local failure never switches processing to a hosted provider. A hosted failure never silently switches to another provider.

The reported UI error is: “The key was not saved. Unexpected token '<', "<!DOCTYPE "... is not valid JSON”. Reproduce or trace this exact path and identify the actual failing request and response. Do not guess which endpoint returned HTML, claim the key was saved, or treat an HTML response as JSON.

## 1. Inspect the repository and establish evidence

Before editing:

1. Read all applicable AGENTS.md files, README and contributor guidance, package configuration, relevant docs, and any linked Augment Extension guidance. Follow the repository's task-tracking instructions when applicable.
2. Inspect git status and diffs, including staged, unstaged, untracked, and ignored user work. Preserve it. Do not reset, clean, overwrite, stage, or reformat unrelated work.
3. Confirm the current runtime, UI architecture, provider adapters, server routes, model configuration fields, data flow, and test tools. Starting points in the inspected checkout include docs/sales-marketing.html, src/server/hosted-provider.ts, src/server/index.ts, tests/server-security.test.mjs, tests/app.spec.mjs, and the docs describing implementation and product behavior. Verify these paths and their current roles before relying on them.
4. The inspected provider catalog lists OpenAI, Anthropic, Google Gemini, xAI Grok, OpenRouter, and Venice. Re-read the current provider catalog and UI choices. Support every provider the current app actually supports, and do not add unrelated providers.
5. Find every applicable base AI, per-template or per-step, shared-route, Autopilot, and all-processing model control. Trace provider and model selections through the UI, API, and final request.
6. Reproduce the reported JSON parsing failure when practical. Use the browser network panel, controlled fixtures, request tracing, response status, content type, and server behavior to find its source. Separate verified facts from assumptions.

## 2. Discover the complete usable model list

Extend the existing provider adapter and local application API rather than adding a competing provider system.

- For each supported hosted provider, use its documented model-list API and authentication method to retrieve models available to the submitted credential.
- Follow pagination or continuation tokens so the list is complete. Do not assume the first page contains every model.
- Include only models usable for the generation role in this workflow. Use provider-supplied capability metadata where available. Do not infer capabilities from model names. Preserve model IDs exactly as required by the provider's generation API.
- Keep provider-specific response parsing and headers inside the existing adapter pattern. Validate upstream status, content type, response shape, size, timeouts, and error handling.
- A successful empty list must be distinguishable from an invalid response or failed request.
- Do not replace credential-specific discovery with a hard-coded list, sample IDs, cached results from another credential, or an unrelated catalog.

## 3. Make every applicable model selection trustworthy

- Replace applicable hosted model ID text fields with accessible dropdowns. Use an existing searchable select pattern if the repository has one. Show the exact provider model ID. Add a display name or capability detail only when returned reliably by the provider or another verified source.
- Populate choices only after a successful model lookup for the currently selected provider and credential. Clearly show loading, empty, error, and retry states.
- Provider or credential changes must immediately invalidate incompatible model choices and selections. Prevent an earlier in-flight response from overwriting results for a newer provider or credential.
- A model absent from the latest successful list for that provider and credential must not remain selectable or be submitted. Validate the provider/model pair at the appropriate boundary.
- Keep controls for base AI, per-template steps, the shared provider route, Autopilot, and all-processing behavior consistent with actual product semantics. A selection must affect only its intended scope. Do not let changing one scope overwrite another unless the established behavior explicitly shares that route.
- Verify the selected provider/model pair is the pair used at runtime. Preserve existing route precedence and template behavior.
- Preserve local Ollama's installed-model discovery and capability checks. Hosted model choices must not replace local generation or embedding choices where local routing is selected.

## 4. Show accurate model pricing

Display provider pricing per 1M tokens for each selectable hosted model when an authoritative price can be verified.

- Clearly label currency, input-token rate, and output-token rate. Preserve distinct published rates such as cached input, batch, or tier-dependent rates when relevant to the application's estimate.
- Prefer official provider pricing sources or an existing repository catalog whose provenance and currency are verifiable. Record source or last-verified date in the UI or documentation where it fits the design.
- If pricing is absent, ambiguous, or cannot be verified, keep the API-returned model selectable and display “Pricing unavailable” or equivalent. Never hide an available model because its price is unknown. Never fabricate, infer, or silently reuse another model's rate.
- If the application estimates run cost, trace its token and rate assumptions and keep estimates consistent with the displayed rates. Explain when a displayed estimate is incomplete or unavailable.
- Pricing changes over time. Verify current values from authoritative sources during implementation. Do not claim current prices based only on memory or an unverified third-party page.

## 5. Diagnose and safely handle API and UI errors

Trace the reported “Unexpected token '<'” error from the initiating UI action through the local API and provider response. Fix the underlying request or response contract, not only the message.

- Check HTTP status and content type before parsing JSON on both local and provider boundaries. Handle redirects, HTML error pages, malformed JSON, empty responses, timeouts, aborts, authentication failures, rate limits, and unsupported provider responses explicitly.
- Application API errors should use a consistent structured JSON shape and correct status codes where appropriate. The client must not display upstream HTML, raw credentials, or sensitive provider details.
- A failed lookup must clear or invalidate stale choices, preserve an accurate unsaved or in-memory key state, and provide an actionable retry message. It must never claim success or persistence that did not occur.
- Provide clear loading, success, empty, unauthorized, network-failure, malformed-response, and retry states. Keep status changes announced to assistive technology and keep the dialog keyboard accessible with visible labels and correct focus behavior.

## 6. Preserve credential, privacy, and routing guarantees

Treat tab-only, non-persistent key handling described in the requested dialog as the required product contract. Inspect the actual implementation. If active code or documentation persists the key in localStorage, session exports, logs, or another durable surface, correct that discrepancy within the focused scope and align all active copy with verified behavior. Do not claim tab-only handling until the code and tests prove it.

- Keep key handling in the established in-memory flow; do not add browser storage, profile/session export, analytics, or logs for credentials. Clear the key on reload or tab close.
- Send model discovery through the existing local loopback application boundary, then to the selected provider over HTTPS, unless repository evidence establishes a different intended secure boundary.
- Prove model discovery transmits no prompt, source text, template, result, or unrelated data.
- A model-list error or local Ollama failure must never cause an unrequested hosted fallback. A hosted error must never silently select another provider.
- Match privacy, cost, route, and persistence notices in the dialog and documentation to the behavior that the code and tests verify.

## 7. Update only relevant documentation

Find canonical and active duplicates before editing. Update the necessary /docs Markdown and HTML files so labels, model choices, price display, failure behavior, route scopes, credentials, privacy claims, and operating instructions match the implemented behavior. Include the active HTML application page. Do not rewrite every document or alter unrelated historical artifacts without evidence that they are active and affected.

## 8. Tests and verification

Use the repository's existing test frameworks and deterministic fixtures or mocks. Do not use real API credentials, make live paid requests, download models, or change machine configuration. Add or update focused tests that map every acceptance criterion and material risk to observable behavior.

Cover at least:

- Successful model discovery for each supported provider adapter, including pagination and generation-capability filtering where applicable.
- Correct population of every applicable dropdown and correct behavior for base AI, individual templates, shared routing, Autopilot, and all-processing scopes.
- Empty results, malformed and unsupported responses, unauthorized keys, provider errors, rate limits, timeouts, network failures, and non-JSON HTML responses.
- Provider or credential changes during an in-flight lookup, proving stale results cannot replace current options.
- Preventing submission of a model ID absent from the latest successful list.
- Correct input and output price display, special rates when supported, unavailable or unverifiable prices, and keeping models selectable when prices are missing.
- Exact diagnosis and safe handling of the reported JSON parsing failure.
- Proof that model discovery sends no prompt, source, template, or result content.
- Proof that credentials are not persisted, exported, or logged by the affected paths.
- Regression coverage for local Ollama behavior, hosted processing, route precedence, template behavior, and no unintended fallback.
- Accessible names, keyboard selection, focus handling, and announced loading and error states.

Run the narrowest relevant tests first, followed by affected suites, type checking, linting, build, and browser or end-to-end validation when supported by the repository. Inspect package scripts to choose valid commands. Report only commands actually run and their results. Distinguish fixture-based tests from live provider access and automated browser checks from manual browser testing. Do not weaken or remove valid tests to make checks pass.

## Acceptance criteria

The work is complete only when:

1. Every applicable hosted model field for base AI, templates or steps, shared routing, Autopilot, and all-processing is an accessible dropdown backed by a successful, complete model lookup for the selected provider and credential.
2. Provider or credential changes invalidate stale choices, and unavailable IDs cannot be selected or submitted.
3. Every usable returned model remains selectable. It displays verified input and output price per 1M tokens, or an explicit unavailable-pricing state without a fabricated value.
4. The HTML/JSON error is diagnosed from request and response evidence and handled with a clear, accurate UI state.
5. Model discovery sends no prompt or template data. Credential privacy, selected-route behavior, local Ollama isolation, and no-fallback guarantees are maintained and verified.
6. The active interface and relevant /docs files agree with verified behavior.
7. Focused tests cover success, failure, boundary, accessibility, privacy, and regression paths, and the requirement-to-test matrix shows each acceptance criterion.

## Constraints

- Make the smallest complete change that follows the existing architecture and style. Avoid unrelated refactoring, new dependencies, schema changes, or broad redesign unless evidence proves they are necessary.
- Do not invent repository contents, provider capabilities, model availability, prices, test results, logs, commands, or runtime behavior. State material assumptions and limitations.
- Do not silently change requirements, weaken security, disable checks, skip or delete valid tests, or overwrite unrelated user work.
- Do not commit, push, publish, use live credentials, or perform live provider operations unless separately authorized.
- Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.

## Final report

Provide a concise report with:

1. Outcome and whether each acceptance criterion is complete.
2. Evidence-based cause of the JSON parsing error, or the exact reason it could not be reproduced.
3. Changed files and their purpose, plus key design and compatibility decisions.
4. Tests added or updated, covering positive, negative, edge, accessibility, privacy, and regression behavior.
5. A requirement-to-test matrix with columns: Requirement or risk, Test level, Path, Expected result, Status.
6. Every verification command and its actual result. Mark skipped checks and live-provider or manual-browser behavior as not verified.
7. Remaining risks, limitations, and rollback considerations where relevant.

If genuine follow-up work remains, write a specific follow-up prompt for each issue. Post-process each follow-up prompt using https://raw.githubusercontent.com/mytech-today-now/prompt-refined/refs/heads/main/highest-quality-most-effective-prompt-possible.md by replacing “Insert the user's prompt here”, then return the resulting refined prompt. Do not invent follow-up issues or present them as completed.
```
