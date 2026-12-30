# Synthetic Missing Usage and Cost Estimate

Every value and result below is fabricated for illustration. The amount and date do not describe any provider's current price or a real run.

## Scenario

A synthetic harness makes two attempts. The first call fails before usage is returned. The second call completes and reports usage. A local fictional rate table supports an estimate for the completed call only.

```json
{
  "synthetic": true,
  "run_id": "run-demo-0043",
  "attempts": [
    {
      "request_id": "req-demo-0101",
      "attempt": 1,
      "outcome": "failed",
      "usage": { "state": "unavailable", "source": "provider did not return usage" },
      "cost": { "state": "unknown" }
    },
    {
      "request_id": "req-demo-0102",
      "attempt": 2,
      "outcome": "completed",
      "usage": {
        "input_tokens": 900,
        "output_tokens": 220,
        "source": "provider-reported"
      },
      "cost": {
        "amount": 0.0031,
        "currency": "USD",
        "kind": "local estimate",
        "rate_source": "fictional-demo-rates-v1",
        "pricing_date": "2030-03-01"
      }
    }
  ],
  "known_estimate_usd": 0.0031,
  "unpriced_attempts": 1,
  "aggregate_scope": "completed attempt with reported usage only"
}
```

## Interpretation

`known_estimate_usd` is not a complete run total. The first attempt remains visible with unavailable usage and unknown cost. The example does not assume that the failed attempt was free. A project would consult its authoritative billing or usage source and define how provider charges and retries are handled.
