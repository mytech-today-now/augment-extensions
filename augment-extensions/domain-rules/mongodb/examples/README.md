# MongoDB Examples

These files are static teaching examples written in `mongosh`-style JavaScript or Markdown. They use fictional collection names and values. No MongoDB process, driver package, Atlas account, credential, or connection string is required to read them or validate this module.

## Files

- [`query-and-index.js`](query-and-index.js): demonstrates a bounded filter, projection, stable sort, index shape, and explain request. Creating the index changes the target deployment.
- [`schema-validation.js`](schema-validation.js): demonstrates a JSON Schema collection validator and a valid synthetic document. It creates a collection and inserts data if run.
- [`transaction-session.js`](transaction-session.js): illustrates a transaction that updates two existing collections. It requires a compatible replica set or sharded cluster and changes documents if run.
- [`migration-and-recovery-checklist.md`](migration-and-recovery-checklist.md): review prompts for compatible schema changes, provider boundaries, and restore exercises.

## Safety and prerequisites

Read an example before adapting it. For executable command snippets, use only a disposable isolated deployment with synthetic data and confirm that its MongoDB Server version, FCV, edition, topology, and tools support the operations. A successful read of these files does not establish product compatibility or prove the commands against a live server.

Do not add real hosts, credentials, customer data, or provider identifiers when adapting examples. The transaction sample assumes both collections already exist and writes both synthetic documents. The query sample creates an index. The schema sample creates a collection and a document. These side effects are not performed by Augx validation or the repository tests.

## Validation

Repository checks validate the module inventory, static text, metadata, character count, and CLI and GUI access. They do not execute these examples, install a MongoDB driver, connect to MongoDB, or verify Atlas or compatible-product behavior.
