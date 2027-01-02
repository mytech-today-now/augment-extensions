# Synthetic Fixtures

Prefer data generated specifically for the test. Synthetic fixtures reduce dependence on real records, but they still need controlled destinations, safe logging, and cleanup when they create state.

## Make fixtures useful without copying real data

Derive fixture shape from the behavior under test, such as required fields, relationships, boundary values, invalid input, empty results, concurrency, and failure cases. Use invented values that cannot be mistaken for personal information, secrets, live account numbers, session identifiers, or customer records. Never copy a real row and replace only its name.

Use conspicuous namespaces such as `SYNTHETIC-CUSTOMER-001` and reserved example domains such as `example.invalid` where a string field needs an address. These markers do not prevent a test from sending data to a real destination. Disable or isolate outbound email, messaging, payment, and other external effects using the consuming project's approved test controls.

Represent only the relationships and volume needed for the test. Include realistic structure and edge cases without reproducing rare combinations from real people or organizations. State fixture assumptions, required relationships, expected behavior, and fields that must never contain a live secret.

## Make generation reproducible and distinct

When repeatability matters, record a fixture version and a non-sensitive seed or deterministic input. Keep the generator, schema assumptions, and test behavior in version control only when they contain no protected source material or secrets. Avoid dependence on mutable shared fixtures.

Give each test or parallel run a distinct namespace or generated identifier. Check uniqueness within the approved target and avoid collisions with other tests or persistent data. Make the same inputs reproduce the same fixture when deterministic behavior is useful; keep generated identifiers scoped to the run when uniqueness is more important.

Before use:

1. Tie each fixture field and relationship to the behavior under test.
2. Generate from documented synthetic inputs and record a safe version or seed when replay matters.
3. Give each concurrent run a distinct identifier in the approved target.
4. Review the fixture and its destinations for live identifiers, secrets, and external side effects.

## Check assumptions before adapting examples

An example or fixture can become unsafe when connected to live endpoints, populated from real data, or written into a shared environment. Review the actual destination and side effects before reuse. If a fixture needs realism that would require real personal information, secrets, or live identifiers, stop and seek an approved synthetic design or explicitly authorized source.
