// Illustrative mongosh commands for a disposable deployment.
// This creates a collection and inserts one synthetic document.
db.createCollection("sample_inventory", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["sku", "quantity", "unitPrice"],
      properties: {
        sku: { bsonType: "string", minLength: 1 },
        quantity: { bsonType: "int", minimum: 0 },
        unitPrice: { bsonType: "decimal", minimum: 0 }
      }
    }
  },
  validationLevel: "strict",
  validationAction: "error"
});

db.sample_inventory.insertOne({
  sku: "sku-demo-01",
  quantity: NumberInt(12),
  unitPrice: NumberDecimal("19.95")
});

// A validator checks future inserts and updates according to its level. It
// does not repair or rewrite existing documents when it is added.
