# Topology, replication, and clustering

Select and test Redis topology based on availability, data-loss tolerance, scale, and client support. Standalone, replicated, Sentinel-managed, clustered, and hosted deployments do not have interchangeable semantics.

## Describe the actual topology

Record whether the application connects to one standalone server, a primary with replicas, Redis Sentinel, Redis Cluster, or a product-specific managed topology. Also record how the client discovers endpoints, handles redirects, chooses replica reads, authenticates, and reconnects after failover.

Before selecting a topology, verify:

- Client discovery, authentication, reconnect, and redirect support for the target version.
- Replica staleness and the application's tolerance for acknowledged write loss.
- Same-slot design for multi-key commands and the risk of hot slots from hash tags.
- Failover, resharding, backup, and restore behavior using isolated tests.

For primary and replica deployments, consider asynchronous propagation, replica lag, split-brain or partition behavior, promotion, and the possibility of losing acknowledged writes. A successful read from a replica may be stale. Use a replica for reads only when the application accepts that behavior.

## Redis Sentinel

Redis Sentinel provides monitoring and automatic failover for non-clustered Redis deployments. Clients must use Sentinel-aware discovery or another documented service endpoint and handle address changes. Validate quorum, failure detection, network partitions, promotion, and recovery against the deployed version and operations model.

Sentinel failover does not make replication strongly consistent. Review the data-loss window and recovery behavior for writes acknowledged before failover.

## Redis Cluster

Redis Cluster distributes keys across 16,384 hash slots in the Redis Open Source cluster model. Clients need cluster-aware routing and redirect handling, including `MOVED` and `ASK` behavior. Multi-key operations generally require keys to share a slot. Hash tags can deliberately colocate related keys, but can create uneven distribution or hot slots when overused.

Cluster has topology and command constraints beyond standalone Redis. The Redis Open Source Cluster specification states that it does not support multiple logical databases. Multi-key behavior can be restricted during resharding. Test redirection, slot mapping, cross-slot errors, resharding, failover, and client reconnection with the exact supported server and client versions.

## Verify the deployment product

Redis Software, Redis Cloud, Valkey, and managed Redis services may add, remove, constrain, or change operational capabilities. Do not carry over Redis Open Source configuration, cluster, backup, persistence, or ACL assumptions without confirming the product documentation and contract. A client accepting a command does not prove a managed service supports its semantics.

See the official [replication guide](https://redis.io/docs/latest/operate/oss_and_stack/management/replication/), [Sentinel guide](https://redis.io/docs/latest/operate/oss_and_stack/management/sentinel/), and [Redis Cluster specification](https://redis.io/docs/latest/operate/oss_and_stack/reference/cluster-spec/).

Hash tags can place related fictional keys in one slot. The following command changes data and is only an illustration of key syntax.

```text
MSET {demo:user:42}.profile sample {demo:user:42}.status active
```
