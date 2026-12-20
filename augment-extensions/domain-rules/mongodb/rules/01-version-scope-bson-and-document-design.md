# 01. Version Scope, BSON, and Document Design

## Establish the target first

Record the MongoDB product, Server version, feature compatibility version (FCV), edition, topology, and driver version before relying on an engine feature. A Server release number and FCV are related but distinct. During an upgrade, FCV can temporarily leave features unavailable even after binaries change. Check the matching release notes, compatibility notes, and upgrade path.

The Server Manual is authoritative for MongoDB Server behavior. Atlas is a managed service with version, edition, tier, region, and feature availability rules of its own. A product with a MongoDB-compatible API can implement storage, query planning, transactions, indexes, limits, and administration differently. Use that product's compatibility matrix and operational documentation.

## Model BSON documents around access patterns

- Identify the application's read and write patterns, cardinality, growth, consistency needs, and retention before choosing collections and fields.
- Treat BSON types as part of the data contract. Keep identifiers, numbers, dates, strings, and null or missing fields consistent. Use Decimal128 where decimal precision is required and the consuming driver maps it correctly. Do not assume that JSON serialization preserves BSON type distinctions.
- Use UTC instants for BSON dates and keep a separate timezone identifier when business rules require local civil time.
- Keep field names stable and avoid duplicate field names or ambiguous dotted names. Check case and naming behavior in the selected driver and product.
- Documents are limited to 16 MiB and 100 nested levels in the cited Server documentation. GridFS is a separate file storage convention, not a way to make a document unbounded. Check current limits for the target product.
- Build indexes for observed query and sort patterns. An unbounded array or frequently growing embedded history can increase document size, update cost, and index fan-out.

## Embed or reference

Embed data when it is bounded, commonly read with its parent, and benefits from single-document atomic updates. Embedding can duplicate values, so define how duplicated values are refreshed and what staleness is acceptable.

Reference data when the relationship is high-cardinality, unbounded, independently queried or changed, or would make the parent grow without limit. References avoid duplicating the related record but can require more queries or an aggregation `$lookup`. A reference does not enforce relational integrity by itself.

Use a bounded subset or summary when a screen needs a small frequently-read portion of a larger relationship. Keep the authoritative history in a shape that can grow without making one parent document the write hotspot. Do not embed merely to avoid every join-like lookup.

## Keep guarantees explicit

Single-document writes are atomic, but a multi-document operation is not one atomic unit unless it uses a transaction. A document model should reflect the consistency requirement, not an assumption that MongoDB will enforce cross-document relationships.

References: [BSON types](../sources.md), [limits](../sources.md), [schema design](../sources.md), [embedded data](../sources.md), [referenced data](../sources.md), and [atomicity](../sources.md).
