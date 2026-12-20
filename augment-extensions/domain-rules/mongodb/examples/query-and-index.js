// Illustrative mongosh commands for a disposable deployment and synthetic data.
// Creating this index changes the target deployment and can use resources.
db.sample_orders.createIndex({ tenantId: 1, status: 1, createdAt: -1 });

// Use bounded filters, a projection, a stable sort, and a result limit.
db.sample_orders.find(
  { tenantId: "tenant-demo", status: "open" },
  { _id: 0, tenantId: 1, status: 1, createdAt: 1, total: 1 }
).sort({ createdAt: -1 }).limit(20).explain("executionStats");

// Review the chosen plan and examined documents and keys. Explain output and
// execution time are not a substitute for application latency measurements.
