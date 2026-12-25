# Rails Example Guide

These static excerpts show a public, read-only Articles resource using Rails 8.1 documented APIs and Ruby 3.4-compatible syntax. Data is synthetic. No credentials, external services, or additional gems are used.

The migration assumes a Rails app with its normal migration setup. The controller exposes published records only and does not demonstrate authentication. Apply the consuming application's authorization policy to each record and action.

This is not a complete Rails application. It omits boot files, Gemfile, database configuration, layouts, application controller setup, and environment settings. Adapt every excerpt to the consumer's Rails version, schema, routes, test framework, database, and security policy.

| Example | Purpose |
|---|---|
| `config/routes.rb` | Explicit read-only resource routes |
| `app/models/article.rb` | Published scope and model validation |
| `db/migrate/20261225000000_create_articles.rb` | Table, null constraints, and query index |
| `app/controllers/articles_controller.rb` | Published-record lookup and stable ordering |
| `app/views/articles/index.html.erb` | Iterate records and render a partial |
| `app/views/articles/show.html.erb` | Render one record through the shared partial |
| `app/views/articles/_article.html.erb` | Rely on default escaped ERB output |
| `test/fixtures/articles.yml` | Synthetic published and draft records |
| `test/integration/articles_test.rb` | Request tests for published content and hidden drafts |

This example context is not a minimum version. Check APIs against the consuming application's lockfile and Rails Guides. Browsing never runs migrations, tests, Rails, or Ruby.
