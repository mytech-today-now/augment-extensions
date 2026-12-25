# Elasticsearch Guidance

Project-agnostic guidance for teams building and operating systems that use Elasticsearch. Canonical module ID: `domain-rules/elasticsearch`.

## Overview and version scope

This module covers the Elasticsearch search and analytics engine and its REST API. It does not set a minimum server version or promise compatibility with every distribution, license, deployment, language client, or provider. At the documentation check on 2026-12-25, Elastic Docs' current Elasticsearch reference was on the 9.6 line. Elastic's legacy reference pages cover 8.19 and earlier and are no longer updated. This is a dated research snapshot, not a support policy. Check the exact deployed version, release notes, support matrix, feature availability, license, and provider documentation before applying version-sensitive guidance.

Elasticsearch is distinct from Kibana, Logstash, Beats, Elastic Agent, Elastic integrations, and Elastic Cloud services. Some management procedures use Kibana, and some ingestion behavior comes from a separate product or client. OpenSearch is a separate product with its own APIs and compatibility policy. Do not transfer Elasticsearch defaults, license terms, features, or operational guarantees to these products without checking their own documentation.

## Key benefits

- Design documents, mappings, analyzers, aliases, data streams, and lifecycle policies around real access and retention requirements.
- Build bounded, safe Query DSL searches with measured relevance, aggregation, sorting, and pagination behavior.
- Handle bulk indexing, refresh visibility, retries, conflicts, and ambiguous outcomes without silently losing writes.
- Review shard topology, security boundaries, client behavior, migrations, snapshots, recovery, and operations for the actual deployment.
- Assess vector and hybrid search as optional, version and product dependent capabilities.

## Module boundaries

- [`domain-rules/database`](../database/README.md) covers general database selection and cross-engine concepts. This module covers Elasticsearch-specific behavior.
- [`domain-rules/security`](../security/README.md) covers broader security design. This module focuses on Elasticsearch roles, credentials, transport, and data access.
- [`domain-rules/software-architecture`](../software-architecture/README.md) covers system-level trade-offs when choosing a search or storage component.

Link adjacent guidance when its separate scope is relevant. This module does not decide whether Elasticsearch is the right system of record or search platform for a workload.

## Installation and usage

```sh
augx search Elasticsearch
augx search elastic search
augx show domain-rules/elasticsearch
augx show domain-rules/elasticsearch README.md
augx validate domain-rules/elasticsearch
augx link domain-rules/elasticsearch
augx list --linked
augx unlink domain-rules/elasticsearch
```

In `augx gui`, search for Elasticsearch or Elastic Search, open the canonical module details, then browse its README, rules, examples, or official source list. The generic GUI reads these files as static text. It does not execute examples, install Elasticsearch, or connect to a cluster. Linking makes the guidance available to workflows that read linked modules; it does not configure a project or deployment.

Before applying a rule, identify the server release, distribution, deployment type, client and client version, enabled features and license, index topology, workload, and recovery requirements. Consult the matching official documentation for that combination.

## Contents

### Rules

- [Product, version, and document modeling](rules/01-product-version-and-document-modeling.md): product boundaries, release context, stable identifiers, field types, and mapping controls.
- [Text analysis and mapping evolution](rules/02-text-analysis-and-mapping-evolution.md): analyzers, language behavior, multi-fields, and reindex requirements for mapping changes.
- [Indices, aliases, and lifecycle](rules/03-indices-aliases-and-lifecycle.md): index and data stream selection, templates, aliases, rollover, retention, and lifecycle choices.
- [Query design and pagination](rules/04-query-design-and-pagination.md): Query DSL, relevance, filters, aggregations, safe construction, sorting, and deep pagination.
- [Indexing, bulk operations, and concurrency](rules/05-indexing-bulk-and-concurrency.md): bulk results, refresh, idempotency, retries, conflicts, and concurrent updates.
- [Shards, topology, and capacity](rules/06-shards-topology-and-capacity.md): shard and replica trade-offs, routing, allocation, capacity, and workload measurement.
- [Security and client lifecycle](rules/07-security-and-client-lifecycle.md): least privilege, TLS, network exposure, secrets, tenant isolation, clients, timeouts, and retry boundaries.
- [Reindexing, migrations, and upgrades](rules/08-reindex-migrations-and-upgrades.md): compatibility checks, reindex planning, validation, cutover, rollback, and cluster upgrades.
- [Snapshots, monitoring, and testing](rules/09-snapshots-monitoring-and-testing.md): recovery objectives, snapshot contents, restore drills, diagnostics, performance tools, and validation.
- [Optional vector and hybrid search](rules/10-optional-vector-and-hybrid-search.md): version-gated dense and sparse retrieval, model consistency, ranking, licensing, and evaluation.

### Examples

The [examples guide](examples/README.md) documents the static files, request format, and safety boundaries. The examples use fictional names and values. They are not executed when viewed or linked. Several requests change index state and should only be adapted after review for an approved disposable environment.

## Examples and operational limits

The REST snippets use Elasticsearch Console request syntax and follow the documentation context recorded in [sources.md](sources.md). They contain no endpoint, credentials, or client library. A Console request may require Kibana's Console interface to run, but Kibana is not part of the module's product scope. No Elasticsearch service is required to read or validate the files.

The module does not prescribe a provider, client, shard count, retention duration, license, topology, security policy, or production configuration. Examples are teaching material, not production-ready procedures. Review state-changing requests, compare them with the deployed release, and test in an approved isolated environment before any use.

## Official references

Official Elastic documentation and the 2026-12-25 check date are recorded in [sources.md](sources.md). Some 9.x reference URLs are rolling documentation. Their recorded check date describes the research snapshot only. Use version selectors, matching release notes, the current support matrix, and provider documentation for the consumer's actual versions and capabilities.

## Character count

The verified recursive character count is 59,145 characters. It includes every file in this module, including both manifests, this README, the version file, changelog, rules, source list, and examples. Both manifests record the same count.

## Version

1.0.0. See [CHANGELOG.md](CHANGELOG.md) for the initial contents.
