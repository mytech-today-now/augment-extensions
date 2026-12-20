// Illustrative mongosh pattern for an isolated replica set or sharded cluster.
// Both collections must already exist. This changes their synthetic documents.
const session = db.getMongo().startSession({ readPreference: { mode: "primary" } });
const orders = session.getDatabase("sample_app").orders;
const inventory = session.getDatabase("sample_app").inventory;

try {
  session.startTransaction({
    readConcern: { level: "snapshot" },
    writeConcern: { w: "majority" }
  });

  try {
    orders.updateOne(
      { _id: "order-demo-01", status: "pending" },
      { $set: { status: "reserved" } }
    );
    inventory.updateOne(
      { _id: "item-demo-01", available: { $gt: 0 } },
      { $inc: { available: -1 } }
    );
  } catch (error) {
    session.abortTransaction();
    throw error;
  }

  // A commit error can leave the outcome unknown. Do not infer rollback from a
  // timeout; use the selected driver's documented commit retry behavior.
  session.commitTransaction();
} finally {
  session.endSession();
}
