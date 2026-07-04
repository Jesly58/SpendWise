SELECT
    category,
    SUM(amount) AS total_spent
FROM expenses
GROUP BY category
ORDER BY total_spent DESC;

SELECT
    strftime('%Y-%m', date) AS month,
    SUM(amount) AS total_spent
FROM expenses
GROUP BY month
ORDER BY month;

SELECT
    strftime('%Y-%m', date) AS month,
    SUM(amount) AS total_spent,
    5000 AS budget,
    CASE
        WHEN SUM(amount) > 5000 THEN 'Exceeded'
        ELSE 'Within Budget'
    END AS status
FROM expenses
GROUP BY month;

SELECT
    strftime('%Y-%m', date) AS month,
    5000 - SUM(amount) AS savings,
    RANK() OVER (
        ORDER BY (5000 - SUM(amount)) DESC
    ) AS ranking
FROM expenses
GROUP BY month;

SELECT
    date,
    amount,
    SUM(amount) OVER (
        ORDER BY date
    ) AS running_total
FROM expenses
ORDER BY date;

