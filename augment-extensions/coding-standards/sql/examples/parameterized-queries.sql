-- Each block is an alternative for a particular engine or client API.
-- app_user is a fictional table. Bind email with the driver's prepared API.
-- Never append the value into the SQL text.

-- PostgreSQL native protocol uses a numbered value marker.
SELECT user_id, email
FROM app_user
WHERE email = $1;

-- MySQL and MariaDB client prepared APIs commonly use a positional marker.
SELECT user_id, email
FROM app_user
WHERE email = ?;

-- SQL Server uses named parameters. This server-side example is executable
-- when app_user exists and @email_value is supplied by the calling batch.
DECLARE @email_value nvarchar(320) = N'ada@example.test';
EXEC sys.sp_executesql
    N'SELECT user_id, email FROM app_user WHERE email = @email',
    N'@email nvarchar(320)',
    @email = @email_value;

-- SQLite supports named parameters when the client binds :email by name.
SELECT user_id, email
FROM app_user
WHERE email = :email;

-- Oracle clients commonly bind :email by name.
SELECT user_id, email
FROM app_user
WHERE email = :email;
