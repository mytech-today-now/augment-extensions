# Ruby Sources

Official Ruby, RubyGems, and Bundler sources checked on 2026-12-08. Refresh release status when revising the module. Tool references are optional.

## Ruby release and language references

- [Ruby releases](https://www.ruby-lang.org/en/downloads/releases/): current stable and individual release history. Ruby 4.0.10 was the latest stable release listed when checked.
- [Ruby maintenance branches](https://www.ruby-lang.org/en/downloads/branches/): normal maintenance, legacy maintenance, and EOL status. The 3.3 EOL date is identified as expected by the source.
- [Ruby 4.0 method syntax](https://docs.ruby-lang.org/en/4.0/syntax/methods_rdoc.html): method definitions and arguments.
- [Ruby 3.0 release notes](https://www.ruby-lang.org/en/news/2020/12/25/ruby-3-0-0-released/): keyword argument separation.
- [Ruby 3.2 Data class](https://docs.ruby-lang.org/en/3.2/Data.html): value containers, missing member writers, and shallow immutability.
- [Ruby Enumerable](https://docs.ruby-lang.org/en/4.0/Enumerable.html): collection operations and iteration.
- [Ruby File](https://docs.ruby-lang.org/en/4.0/File.html) and [Ruby IO](https://docs.ruby-lang.org/en/4.0/IO.html): file access and block-based lifecycle.

## Errors, processes, and concurrency

- [Ruby Exception](https://docs.ruby-lang.org/en/4.0/Exception.html), [Kernel](https://docs.ruby-lang.org/en/4.0/Kernel.html), and [Open3](https://docs.ruby-lang.org/en/4.0/Open3.html): failures, eval, process launch, and captured streams.
- [Ruby Thread](https://docs.ruby-lang.org/en/4.0/Thread.html), [Mutex](https://docs.ruby-lang.org/en/4.0/Thread/Mutex.html), [Queue](https://docs.ruby-lang.org/en/4.0/Thread/Queue.html), and [Ractor](https://docs.ruby-lang.org/en/4.0/Ractor.html): synchronization, messaging, and object isolation.

## Security and dependencies

- [Ruby Security](https://docs.ruby-lang.org/en/4.0/security/security_rdoc.html): unsafe deserialization, eval, regular-expression anchors, and other Ruby security pitfalls.
- [Ruby security advisories](https://www.ruby-lang.org/en/security/): official vulnerability and advisory information.
- [RubyGems specification reference](https://guides.rubygems.org/specification-reference/): gem metadata, dependency declarations, and required_ruby_version.
- [Bundler Gemfile guide](https://guides.rubygems.org/gemfile/): dependency declarations and lockfiles.

## Optional community tooling

These sources describe optional tool behavior. The consuming project chooses whether to use them.

- [RuboCop documentation](https://docs.rubocop.org/rubocop/): optional linting and formatting.
- [RuboCop style guide](https://rubystyle.guide/): a community style guide, not a Ruby language specification.
- [RBS project](https://github.com/ruby/rbs): optional Ruby signature language.
- [Sorbet documentation](https://sorbet.org/docs): optional static type checking.
- [Steep project](https://github.com/soutaro/steep): optional RBS-based type checking.
