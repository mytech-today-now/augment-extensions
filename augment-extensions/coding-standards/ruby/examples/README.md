# Ruby examples

These examples use Ruby 3.4-compatible syntax and Ruby standard-library APIs. They should also work on Ruby 4.0. No gem installation, network access, database, framework, or service is required. A Ruby interpreter is required to run them.

From the repository root:

```sh
ruby augment-extensions/coding-standards/ruby/examples/catalog.rb
ruby augment-extensions/coding-standards/ruby/examples/safe_line_count.rb README.md
ruby augment-extensions/coding-standards/ruby/examples/safe_process.rb
```

The catalog example validates value construction and checks a small collection result. The line counter reads only the path supplied by the invoking user and closes the file through a block API. The process example assumes ruby is available on PATH and invokes a fixed version command using separate arguments. It does not accept user input as executable code or as a command string.

These examples are teaching snippets, not production-ready applications. They do not define a complete authorization policy, service contract, deployment model, or operational timeout. Augx browses the source as static text and does not execute it.
