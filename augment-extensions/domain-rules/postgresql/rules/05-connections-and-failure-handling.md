# Connections and Failure Handling

## Budget connections across the whole deployment

- Size client pools from the server's connection budget and the total number of application instances, workers, migrations, administrative sessions, and monitoring clients. A per-process pool size that looks small can exceed the server limit when multiplied by replicas.
- Bound the pool and the wait queue. Define acquisition timeouts, connection lifetime policy, health checks, and a failure response that does not create an unbounded connection storm.
- Keep pooling optional and select it for the deployment. A pooler in transaction mode can change assumptions about session state, temporary tables, session-level settings, and prepared statements. Confirm the chosen driver and pooler contract before relying on those behaviors.
- Reserve capacity for approved maintenance and recovery access where the deployment supports it. Do not assume that a server setting has the same value or mutability on every managed service.
- Use encrypted transport and certificate verification according to the project security policy. Keep credentials in the approved secret mechanism and rotate them without logging connection strings.

## Set timeouts and classify failures

- Set request, pool-acquisition, statement, and lock-wait timeouts at the narrowest suitable layer. Database-side timeouts can interrupt work, but values that are too short can cancel valid transactions and increase retry pressure.
- Use the driver API to bind values. Use controlled allowlists and proper identifier quoting for dynamic identifiers because ordinary value parameters do not substitute table or column names. Refer to [SQL coding standards](../../../coding-standards/sql/README.md) for shared construction rules.
- Distinguish a cancelled statement, constraint violation, connection exhaustion, serialization failure, deadlock, and transport loss. Emit SQLSTATE and safe operation context without exposing sensitive parameter values.
- A disconnect during a transaction can leave commit status unknown. Use idempotency keys, durable request records, or a read-after-failure check before repeating a write.
- Make shutdown behavior drain or cancel in-flight work according to the service contract, then close pooled connections. Do not let application shutdown hide incomplete transactions.

```text
Connection review:
- compute the total maximum from all processes and deployment replicas
- include migrations, background jobs, and operator sessions in that budget
- bound acquisition waits and active queries
- verify TLS and certificate checks with the chosen client
- test connection loss before, during, and after commit
```

Poolers, drivers, and hosted connection limits are deployment choices, not PostgreSQL requirements. See [connection settings](../sources.md#queries-concurrency-and-maintenance) and the relevant client and provider documentation.
