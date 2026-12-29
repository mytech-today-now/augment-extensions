# Type Checking Gate

## Run the project's type checks

Find the type-check command and configuration that the consuming repository uses for the affected code. Use its pinned compiler and project references where specified.

1. Check the files and packages the project's policy requires.
2. Record the compiler or configured target when available.
3. Compare the result with the repository's documented success criteria.
4. Keep type-check evidence separate from runtime test evidence.

Type checking and runtime tests establish different facts. A passing type check does not validate external data, runtime branches, persistence, or integration behavior. Do not describe compilation as a test unless the repository's command actually runs tests.

Example evidence entry, with values taken from the consuming repository:

```text
Gate: Type checking
Command: [exact configured type-check command]
Scope: [affected code and compiler configuration]
Outcome: [PASS, FAIL, NOT RUN, or NOT APPLICABLE]
```

If the project has no type checker for the changed language or files, mark the gate NOT APPLICABLE with that repository-based reason. If a required checker is missing or unavailable, mark it NOT RUN and stop before commit or export. Do not install a new dependency or introduce a new type check unless the request and repository policy authorize it.
