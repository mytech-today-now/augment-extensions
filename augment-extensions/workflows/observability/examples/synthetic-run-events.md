# Synthetic Run Events

Every value in this example is fabricated. The provider, model, identifiers, counts, duration, date, outcome, and amount do not describe an actual service or current price. The records illustrate one possible JSON Lines format, not a required schema.

```jsonl
{"synthetic":true,"event":"run.started","timestamp":"2030-03-14T12:30:00Z","severity":"info","component":"harness","run_id":"run-demo-0042","outcome":"started"}
{"synthetic":true,"event":"model.call.completed","timestamp":"2030-03-14T12:30:03Z","severity":"info","component":"model-adapter","stage":"draft","run_id":"run-demo-0042","request_id":"req-demo-0001","attempt":1,"provider":"example-provider","model":"demo-model-v0","outcome":"completed","duration_ms":1800,"usage":{"input_tokens":1200,"output_tokens":340,"cached_input_tokens":300,"source":"provider-reported"},"cost":{"amount":0.0042,"currency":"USD","kind":"estimate","rate_source":"fictional-demo-rates-v1","pricing_date":"2030-03-01"}}
{"synthetic":true,"event":"decision.recorded","timestamp":"2030-03-14T12:30:04Z","component":"reviewer","stage":"review","run_id":"run-demo-0042","decision_id":"decision-demo-0003","action":"request_source_check","rationale_summary":"The draft cites a source whose date is not present in the fixture.","evidence_refs":["synthetic-fixture:case-17/check-3"],"outcome":"follow_up_required"}
{"synthetic":true,"event":"run.completed","timestamp":"2030-03-14T12:30:07Z","severity":"info","component":"harness","run_id":"run-demo-0042","outcome":"completed","duration_ms":7000}
```

The `cost` fields refer to a fictional local rate table. They do not state a provider's current price. A consuming project would define its field types, sources, and accounting rules and would record only evidence it is authorized to retain.
