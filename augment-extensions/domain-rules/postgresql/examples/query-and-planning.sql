-- STATIC EXAMPLE ONLY.
-- Assumes app.tenant_events from schema-and-security.sql exists in a scratch database.
-- CREATE INDEX changes schema. PREPARE and EXECUTE use one database session.

CREATE INDEX tenant_events_details_gin
    ON app.tenant_events USING GIN (details);

PREPARE tenant_event_by_key (uuid, uuid) AS
SELECT id, occurred_at, details
FROM app.tenant_events
WHERE tenant_id = $1
  AND event_key = $2;

EXECUTE tenant_event_by_key(
    '11111111-2222-4333-8444-555555555555',
    'aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee'
);

-- JSONB containment is an example query shape, not a performance claim.
SELECT id, occurred_at
FROM app.tenant_events
WHERE tenant_id = '11111111-2222-4333-8444-555555555555'
  AND details @> '{"kind": "shipment"}'::jsonb;

-- Plain EXPLAIN plans the query without executing it.
EXPLAIN (COSTS, VERBOSE)
SELECT id, occurred_at
FROM app.tenant_events
WHERE tenant_id = '11111111-2222-4333-8444-555555555555'
  AND details @> '{"kind": "shipment"}'::jsonb;

DEALLOCATE tenant_event_by_key;
