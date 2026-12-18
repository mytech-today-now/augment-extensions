# Storage

## Declare storage needs and ownership

- Use a PersistentVolumeClaim for durable storage requested by a workload. Select a StorageClass only after confirming the provisioner, performance, topology, encryption, expansion, and reclaim behavior supplied by the cluster.
- Treat access modes as matching and attachment capabilities, not as a general application locking protocol. In particular, ReadWriteOnce can permit multiple Pods on one node; ReadWriteOncePod has CSI and version requirements.
- Do not use hostPath for ordinary application persistence. It couples data to a node and exposes host filesystem paths; use it only for a reviewed node-level workload with constrained paths and permissions.
- Select StatefulSet volume claim templates only when per-replica identity and storage lifecycle are intended. A PVC that survives Pod recreation does not establish a backup, restore point, or application-consistent recovery plan.
- Use emptyDir only for data whose loss with the Pod is acceptable. Set size and memory-backed usage deliberately, and account for ephemeral storage and memory limits.

## Plan recovery and changes

- Document retention, backup, restore, expansion, snapshot, and deletion behavior with the storage owner. Validate restore procedures, not only the existence of a snapshot resource.
- Review reclaim policy and ownership before deleting claims or changing a StatefulSet. Storage may be retained, deleted, or moved according to the StorageClass and provisioner behavior.
- Check the target CSI driver's capabilities and compatibility before relying on snapshots, expansion, topology, access modes, or online filesystem growth. These are not uniform across storage providers.
- Monitor unbound claims, attachment errors, capacity, latency, and filesystem pressure. Do not respond by deleting a claim or forcing a Pod onto another node before understanding data safety.

See [Persistent Volumes](https://kubernetes.io/docs/concepts/storage/persistent-volumes/), [StorageClasses](https://kubernetes.io/docs/concepts/storage/storage-classes/), and [volumes](https://kubernetes.io/docs/concepts/storage/volumes/).
