# Beads Sources

The command patterns in this module were checked against the installed `bd` 1.3.4 help in the authoring environment and the upstream Beads documentation below on 2026-12-26. That installed help exposed `bd sync` as a pull, conflict check, blocking-state repair, and push cycle with bounded retries, as well as `bd dolt pull` and `bd dolt push`. Its default sync path can adopt the Git origin as a Beads remote. The linked upstream sync guide describes the Dolt pull and push commands. This version difference is why the rules require checking a consuming project's local help and configuration. Upstream documentation can change independently of the installed CLI.

- [Beads quickstart](https://github.com/gastownhall/beads/blob/main/docs/getting-started/quickstart.md): issue lifecycle, dependency argument order, and ready work.
- [Dependencies and gates](https://github.com/gastownhall/beads/blob/main/docs/core-concepts/dependencies.md): blocking direction, `bd dep add`, ready work, and dependency inspection.
- [Sync concepts](https://github.com/gastownhall/beads/blob/main/docs/core-concepts/sync-concepts.md): Dolt as task storage, remote synchronization, and JSONL exports.
- [Create command reference](https://github.com/gastownhall/beads/blob/main/docs/cli-reference/create.md): current create options including dry-run and dependency argument semantics.
- [Beads documentation index](https://github.com/gastownhall/beads/blob/main/docs/index.md): current command and configuration documentation entry point.

No project database, task issue, remote, or Beads example command from this module was used as a test fixture.
