# Text analysis and mapping evolution

## Design analysis for the language and query behavior

Elasticsearch analyzers transform text into indexed terms. They can combine character filters, a tokenizer, and token filters. Choose analysis based on the language, scripts, punctuation, product names, identifiers, and query behavior in the application. The standard analyzer is not automatically correct for every language or domain.

- Define an index-time analyzer and, when needed, a separate search analyzer. Confirm that the query analyzer produces terms compatible with those stored in the index.
- Use language analyzers, stemming, stop words, synonyms, n-grams, or edge n-grams only when they solve a demonstrated search requirement. Each can change recall, precision, index size, or ranking.
- Treat normalized exact values separately from full text. A keyword normalizer and a text analyzer have different purposes.
- Test token output with the Analyze API using representative, synthetic text before depending on an analyzer. Include case, accents, punctuation, compound words, whitespace, and values that must remain exact.
- Evaluate analyzer changes against a relevance set containing expected matches and non-matches. A query that returns results is not evidence that users will get useful ranking.

## Plan changes that require new indexed terms

Most field mapping parameters cannot be changed after data has been indexed. In particular, changing the analyzer on an existing text field is not an ordinary update-mapping operation. Adding a multi-field to an existing mapping does not populate that field for documents already in the index.

When a change needs different indexed terms or an incompatible field type, create a new target index with the intended mapping and settings, then reindex or rebuild the data through the approved migration process. Confirm that `_source` is enabled, check every producer and consumer, validate representative queries and aggregations, and plan alias cutover and rollback before migration.

Keep index and search analysis definitions with the mapping or template that creates the index. When templates evolve, verify the effect on existing indices, new indices, and every backing index that will be created by rollover. Do not assume updating a template retroactively changes existing mappings or indexed terms.

## Keep language and synonym behavior observable

Synonym sources and analysis plugins can introduce operational, version, or deployment requirements. Verify plugin availability and configuration in the actual product. Do not assume a Kibana setting, managed-service integration, or third-party plugin is part of Elasticsearch itself.

For synonyms that change over time, choose a refresh or reindex strategy that matches the exact analyzer and release behavior. Record the source, review process, expected impact, and rollback plan. Avoid sending sensitive user content to an external analysis or inference service without an approved data-handling decision.
