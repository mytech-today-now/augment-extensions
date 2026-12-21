# MongoDB Guidance

Project-agnostic MongoDB guidance for teams that model, query, secure, migrate, diagnose, and operate MongoDB-backed systems. Canonical module ID: `domain-rules/mongodb`.

## Overview

Apply these rules to the MongoDB Server version, feature compatibility version (FCV), edition, topology, driver, and deployment used by the project. The current MongoDB Server Manual identifies the 9.0 series as the stable release series and lists 9.0.10, dated 2026-12-16, as its latest patch when checked on 2026-12-19. This is a documentation baseline, not a compatibility promise. Check version-sensitive behavior against the exact deployment and the release notes for its version.

MongoDB Atlas is a managed service with separate edition, tier, region, and feature availability. Atlas capabilities and defaults must be checked in Atlas documentation. Other products that support MongoDB APIs are separate implementations. Check each provider's compatibility matrix and operational guidance. Do not assume identical query behavior, limits, transaction guarantees, indexes, backup features, or upgrade paths.

## Contents

- [Module boundaries](#module-boundaries)
- [Key benefits](#key-benefits)
- [Rules](#rules)
- [Examples](#examples)
- [Official references](#official-references)
- [Validation limits](#validation-and-operational-limits)

## Module boundaries

- [`domain-rules/database`](../database/README.md) covers broad database and document-store design. This module covers MongoDB-specific behavior.
- [`coding-standards/sql`](../../coding-standards/sql/README.md) covers SQL language and multi-dialect practices. This module does not define portable SQL behavior.

Use the adjacent module when its separate guidance is needed. MongoDB guidance does not determine whether MongoDB is appropriate for a workload.

## Key benefits

- Model documents and relationships around bounded access patterns, BSON types, atomic updates, and document limits.
- Review schema validators, query and aggregation shapes, indexes, execution plans, and concurrent writes.
- Understand transaction boundaries, read and write concerns, retries, and ambiguous network outcomes.
- Assess authorization, connection pools, schema changes, replication, sharding, backup, recovery, monitoring, and tests.
- Keep Server, Atlas, and compatible-product behavior clearly separated.

## Installation

The module is distributed through Augx. Linking it makes the guidance available to workflows that load linked modules. It does not install MongoDB software or connect to a deployment.

## Usage

```sh
augx search MongoDB
augx search mongosh
augx show domain-rules/mongodb
augx show domain-rules/mongodb README.md
augx validate domain-rules/mongodb
augx link domain-rules/mongodb
augx list --linked
augx unlink domain-rules/mongodb
```

In `augx gui`, search MongoDB, open its canonical details, and browse the README, rules, and examples. The generic GUI displays those assets as static text and uses the existing link and unlink flow. Use `augx show domain-rules/mongodb sources.md` to inspect the official source list. Linking does not configure project code.

## Rules

- [Version scope, BSON, and document design](rules/01-version-scope-bson-and-document-design.md): product boundaries, version and FCV checks, BSON types, embedding, referencing, and document limits.
- [Schema validation and compatible changes](rules/02-schema-validation-and-compatible-changes.md): validators, existing data, versioned schema changes, and safe rollout planning.
- [Queries, aggregation, indexes, and plans](rules/03-queries-aggregation-indexes-and-plans.md): bounded queries, pipeline design, index trade-offs, and measured explain output.
- [Atomicity, transactions, concerns, and retries](rules/04-atomicity-transactions-concerns-and-retries.md): single-document updates, transactions, consistency settings, and ambiguous outcomes.
- [Security, drivers, and connections](rules/05-security-drivers-and-connections.md): authentication, roles, network and encryption controls, client lifecycle, pools, and timeouts.
- [Replication, sharding, and topology](rules/06-replication-sharding-and-topology.md): replica sets, elections, read preference, shard keys, and routing.
- [Backups, recovery, and migration](rules/07-backups-recovery-and-migration.md): backup method limits, restore exercises, cross-version changes, and recovery evidence.
- [Monitoring, diagnostics, and testing](rules/08-monitoring-diagnostics-and-testing.md): operational signals, safe diagnostics, isolated fixtures, and evidence boundaries.

## Examples

The [examples guide](examples/README.md) lists static `mongosh`-style examples. These snippets illustrate MongoDB command and query shapes without choosing an application driver. Commands that create collections, indexes, documents, or transactions change database state if run. Review the prerequisites and use only a disposable deployment with fictional data. None of the examples contains a host, connection string, credential, or provider identifier.

## Validation and operational limits

Ordinary validation checks files, metadata, inventories, character counts, discovery, and static browsing. It does not execute examples or connect to MongoDB Server, Atlas, or a compatible product. Automated GUI checks do not prove behavior in a manually operated terminal or in a live deployment.

The module does not choose a server version, driver, ORM, provider, edition, topology, sharding key, durability policy, backup schedule, or recovery target. Select those from project requirements and verify them against the target product's current documentation.

## Official references

The [source list](sources.md) records official references, the date checked, and the Server, Atlas, and compatible-product boundaries used in this module. The MongoDB Manual and product documentation evolve. Re-check version-sensitive claims before applying them.

## Character count

The verified recursive character count is 45,836 characters. It includes every file in this module, including both manifests, this README, the version file, changelog, rules, sources, and examples. Both manifests record the same value. LF line endings are pinned for this directory so the count remains stable across Windows checkouts.

## Version

1.0.0. See [CHANGELOG.md](CHANGELOG.md) for this release.
