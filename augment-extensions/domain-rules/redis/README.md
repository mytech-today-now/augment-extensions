# Redis Guidance

Project-agnostic Redis Open Source guidance for applications that model data, cache state, coordinate atomic updates, manage connections, and assess Redis security and operations. Canonical module ID: `domain-rules/redis`.

## Overview

Use this module with the exact Redis Open Source server version, enabled features, client behavior, and topology used by the consuming project. Redis command availability and behavior can vary by release and topology. Official Redis documentation was checked on 2026-12-17 and uses rolling `latest` URLs. Match each feature to the manual for the project's supported server release before relying on it.

This module describes Redis Open Source. It does not guarantee that Redis-compatible products, Redis Software, Redis Cloud, or managed services implement the same commands, limits, persistence, clustering, security, or failover behavior. Confirm those details with the specific product documentation.

## Key benefits

- Choose a Redis data type and key layout that fit access patterns, size, expiration, and compatibility needs.
- Review memory limits, eviction, caching freshness, and application behavior when Redis is unavailable.
- Distinguish command atomicity, transactions, optimistic concurrency, scripts, and Functions.
- Design bounded client behavior and retry policies for ambiguous network outcomes.
- Evaluate ACLs, network exposure, TLS, persistence, replication, backups, failover, and cluster limits.
- Select cache, session, rate-limit, queue, stream, or Pub/Sub patterns based on their actual guarantees.

## Module boundaries

- [`domain-rules/database`](../database/README.md) covers broad relational, document, graph, key-value, and vector database concepts. This module covers Redis-specific commands, types, expiry, concurrency, and operations.
- [`domain-rules/security`](../security/README.md) covers broader application and system security. This module focuses on Redis access control, network boundaries, and Redis-specific operational exposure.
- [`domain-rules/software-architecture`](../software-architecture/README.md) covers system-level architecture choices. Use it when deciding whether Redis should be a cache, coordination service, queue, or system of record.

Link the adjacent modules when their separate guidance is needed. Redis guidance does not replace them or determine whether Redis is appropriate for a particular workload.

## Installation

```sh
augx search Redis
augx search redis-cache
augx show domain-rules/redis
augx show domain-rules/redis README.md
augx validate domain-rules/redis
augx link domain-rules/redis
augx list --linked
augx unlink domain-rules/redis
```

## Usage

In `augx gui`, search for Redis, open the canonical module details, and browse its README, rules, and examples. The generic GUI displays those files as static text and uses the existing link and unlink workflow. Linking supplies guidance to Augx workflows that load linked modules. It does not connect to, configure, or inspect a Redis server.

Before applying a rule, identify the deployed Redis product and version, client library and version, enabled modules or features, topology, and operational requirements. Choose only the rules needed for the change, then verify any version-sensitive behavior against matching official documentation.

## Contents

### Rules

- [Version scope, data types, and key design](rules/01-version-scope-types-and-keys.md): product boundaries, data structures, key namespaces, values, serialization, and compatibility.
- [Expiration, cache behavior, and eviction](rules/02-expiration-cache-and-eviction.md): TTLs, freshness, memory limits, eviction, and failure behavior.
- [Atomicity, transactions, scripts, and retries](rules/03-atomicity-transactions-and-retries.md): command boundaries, `MULTI` and `WATCH`, Lua, Functions, cluster slots, and safe retry design.
- [Clients, connections, and timeouts](rules/04-clients-connections-and-timeouts.md): lifecycle, pools or multiplexing, Pub/Sub connections, timeout budgets, and ambiguous outcomes.
- [Security and access control](rules/05-security-and-access-control.md): network boundaries, authentication, ACLs, TLS, secrets, and restricted commands.
- [Persistence, backups, and recovery](rules/06-persistence-backups-and-recovery.md): RDB, AOF, restore evidence, replication, and durability limits.
- [Topology, replication, and clustering](rules/07-topology-replication-and-clustering.md): standalone, Sentinel, Redis Cluster, slot constraints, and product-specific differences.
- [Application patterns and delivery guarantees](rules/08-application-patterns-and-delivery.md): caches, sessions, rate limits, Lists, Streams, and Pub/Sub.
- [Performance, observability, and testing](rules/09-performance-observability-and-testing.md): measurement, memory, diagnostics, isolated tests, and operational verification.

### Examples

The [examples guide](examples/README.md) identifies the static sample files and their prerequisites. Examples use fictional keys and data. Redis commands and ACL examples can change state if applied to a server, so review them and use only an approved disposable environment.

## Operational and compatibility limits

The examples teach, but are not production configuration. The module does not choose a version, client, provider, topology, eviction, persistence, or recovery policy. Redis is not automatically durable, and replication or failover can lose acknowledged writes. Decide these matters for the actual deployment.

No Redis instance, container, provider, or database is required to read or validate this module. The repository tests check static content and Augx discovery, browsing, linking, and packaging only.

## Official references

Official Redis documentation links and the 2026-12-17 check date are recorded in [sources.md](sources.md). Its `latest` URLs can move as Redis documentation changes. Consult the documentation for the exact deployed release and product before relying on a version-sensitive claim.

## Character count

The verified recursive character count is 49919 characters. It includes every file in this module, including both manifests, this README, the version file, changelog, rules, source list, and examples. Both manifests record the same value. LF line endings are pinned for this directory to keep the count stable across Windows checkouts.

## Version

1.0.0. See [CHANGELOG.md](CHANGELOG.md) for the initial contents.
