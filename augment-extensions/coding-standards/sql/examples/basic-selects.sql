-- Illustrative current SQL syntax. Verify CTE and window-function support
-- against the target database version before adapting this query.
WITH ranked_orders AS (
    SELECT
        o.order_id,
        o.customer_id,
        o.ordered_at,
        ROW_NUMBER() OVER (
            PARTITION BY o.customer_id
            ORDER BY o.ordered_at DESC, o.order_id DESC
        ) AS row_number
    FROM sales_order AS o
    WHERE o.status = 'paid'
)
SELECT
    c.customer_id,
    c.display_name,
    r.order_id AS most_recent_paid_order_id,
    r.ordered_at AS most_recent_paid_order_at
FROM customer AS c
LEFT JOIN ranked_orders AS r
    ON r.customer_id = c.customer_id
   AND r.row_number = 1
WHERE c.status = 'active'
ORDER BY c.customer_id;
