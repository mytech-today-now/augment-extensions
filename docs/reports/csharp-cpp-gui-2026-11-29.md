# C# and C++ module and terminal integration

Date: 2026-11-29, America/Chicago. Task: bd-1d5q. Repository: Augment Extensions.

## Outcome and design basis

Added one canonical C# module, `coding-standards/csharp`, manifest name
`csharp-standards`, independently versioned 1.0.0. It contains eight flat rules,
synchronized manifests, documentation/changelog and a complete dependency-free
net8.0/C# 12 example project. Its exact self-inclusive count is 49,920 characters.
The existing `coding-standards/cpp` module remains 1.0.0 with seven rules and
49,844 characters. Its content and the existing `ai-prompts/c++.md` are preserved.

The active renderer is Inquirer through `cli.ts -> commands/gui.ts ->
gui-module-manager.ts`, using the existing InteractivePrompt seam. Discovery,
literal metadata search, details/assets and lifecycle services already support
both languages dynamically. C# aliases are tags. No menu registry, renderer,
provider integration, package dependency, workspace version bump or new
architecture was required. Existing terminal-manager, context, export and mirror
contracts govern this extension, so no architectural OpenSpec proposal was added.

Two shared gaps were reproduced and corrected:

1. Context refresh lacked .cs/.csproj and C++ source/header extension hints. Its
   minimum-word filter also discarded C#. Added those hints and short
   letter-plus-# tokens without stripping punctuation. `.C` follows existing
   file-inspection C++ semantics; `.c` and ambiguous `.h` retain their boundaries.
   Configured hooks are still required, and only linked guidance can load.
2. Existing project-agnostic validation omitted .cs/.csproj and NuGet.Config.
   Added those text surfaces to its existing allowlists. No new enforcement
   subsystem was introduced.

## Inspection parity

| Surface | C# before | C++ before | Final contract and evidence |
|---|---|---|---|
| Complete module, inventory, rules and examples | Absent | Present | 19 C# files, 18 C++ files; exact inventories and counts |
| Loading and discovery | Absent | Dynamic | Flat rules, canonical manifest IDs, one module per language |
| Search | No C# result | cpp/C++ worked | Case-insensitive literal tags, names and IDs |
| Details and assets | Absent | Working | Real metadata, README, rules, build files and source assets |
| Link/unlink and persistence | Absent | Working | Existing lifecycle services, scoped selections, refreshed state |
| Catalogs | Absent | Listed | Curated modules.md and generated cli/MODULES.md agree |
| Distribution | Absent | Included | Existing coding-standards allowlist includes both inventories |
| Regressions | No C# coverage | Existing C++ suite | New C# suite and expanded actual packed-consumer verifier |

## Changed files and compatibility

- `augment-extensions/coding-standards/csharp/module.json`, `metadata.json`,
  `README.md`, `CHANGELOG.md`: canonical identity, tags, inventories, count,
  independent version, prerequisites and factual scope.
- Eight `rules/*.md` files cover baselines/organization, naming/types/APIs,
  nullability/contracts, resources/errors, async/concurrency,
  collections/LINQ/performance, reliability/security, and testing/tooling.
- `examples/CSharpExamples.csproj`, `NuGet.Config`, `Quantity.cs`, `BatchReader.cs`,
  `Program.cs`, `Verification.cs`, `README.md`: explicit net8.0/C# 12 target,
  offline reference-pack restore, immutable value/API, bounded parsing, owned
  cleanup, deterministic cancellation, single enumeration and Release-safe checks.
- `.gitattributes`: LF for stable self-inclusive C# counts.
- `cli/src/lib/context-refresh.ts`: language extension and punctuation matching.
- `cli/src/utils/module-system.ts`: C# source/project and NuGet file validation.
- `tests/csharp-module.test.ts`: 32 contract, CLI, real lifecycle/GUI, context,
  export/mirror and negative/boundary checks. Existing valid tests are preserved.
- `scripts/verify-gui-package.cjs`: C# inventory/assets, searches, filtered GUI
  changes, sibling preservation, four-tool exports/mirrors and independent removal.
- `tests/unit/commands/update.test.ts` and
  `cli/src/utils/__tests__/mcp-integration.test.ts`: repair stale child-process
  mocks at the actual process-wrapper boundary so tests cannot invoke npm or
  real MCP executables. `vitest.config.ts` assigns two Jest-only fixtures to
  their existing Jest runner, where all 25 checks pass.
- `README.md`, `modules.md`, `module-development.md`, `cli/MODULES.md`: active
  discovery and authoring documentation/catalogs.
- `.augment/coordination.json` and native-generated `.beads/issues.jsonl`: task
  and file provenance. The two pre-existing settings-file edits are excluded.

Framework/workload guidance stays conditional. The example baseline does not
mandate a consuming project's production runtime or SDK. No root global.json,
NuGet dependency, framework module or automatic analyzer installation is added.
Static Augx usage requires neither a .NET SDK nor a C++ compiler.

```sh
augx link coding-standards/csharp
augx link coding-standards/cpp
augx gui
augx show coding-standards/csharp examples/Program.cs
augx validate coding-standards/csharp
augx validate coding-standards/cpp
```

Search C#, csharp, C sharp or c-sharp for C#; search C++ or cpp for C++. Link,
details and filtered management retain canonical IDs. C and Q# remain separate.

## Acceptance traceability

| Requirement or risk | Test level | Positive or negative path | Expected result | Verification status |
|---|---|---|---|---|
| 1. Complete C# module | Contract, validator | Positive, missing/invalid assets | Eight loaded rules, exact metadata/inventories/count, valid links | PASS |
| 2. Genuine independent C++ module | Existing contract, compiler/CTest | Positive, invalid input | Existing content retained; all executable checks succeed | PASS, 13/13 CTest |
| 3. CLI/GUI discovery, search, assets and lifecycle | CLI, injected real manager, PTY | Positive, repeated/empty/cancelled selections | Literal spellings, truthful metadata, persisted and refreshed independent links | PASS |
| Pinned, custom and unavailable sibling records | Real lifecycle/GUI | Positive, filtered removal | Python/C++ and unknown records/settings survive C# changes | PASS |
| Invalid config, escaped/missing assets, partial failure | New and existing GUI suites | Negative | No false success or unwanted configuration mutation; recoverable menu | PASS for scoped suites |
| C/Q#, Java/Spring/Python, exclusions, collections, decision isolation | Existing/new suites, packed verifier | Positive and negative | Existing behavior retained; no optional SDK/provider invocation for guidance | PASS for scoped suites |
| 4. Catalog and actual package contents | Catalog, dry-run and installed consumer | Positive | Both inventories shipped and usable independently of checkout | PASS for both pre-rebase artifacts; synchronized artifact result recorded below |
| 5. Compiled C# behavior | Release compiler, Linux/Windows runtime | Success, invalid/null/range/overflow/cancellation/cleanup | Correct outputs, exits, single enumeration and deterministic cleanup | PASS |
| Context inference and validation gaps | Before/after regression, integration | Missing/short/literal terms, source extensions | Original misses; correction loads/scans only intended guidance/files | PASS |
| File-symlink escape boundary on Windows | Existing context suite | Negative | Fixture can create link before containment assertion | Environment failure: EPERM, bd-c932 |
| Equivalent real symlink/traversal containment | Linux Node container | Positive and negative | Current rule loads; traversal and escaping link reveal no secret | PASS, three checks |
| Terminal usability and shutdown | Automated real PTY | Keyboard navigation, restart, cancellation, removal | Readable labels, linked badges, usable prompts, exit 0 | PASS at default width and reported 50 columns; human TTY NOT RUN |
| 6. Broader regressions and evidence limits | Jest/Vitest, static checks | Positive and negative | Actual outcomes retained separately from scoped acceptance | Initial full runs failed; focused repairs pass; final totals recorded below |
| Unsafe stale process mocks and mixed test runners | Fixture regressions, owning runners | Negative | No real npm/MCP subprocesses; Jest fixtures run under Jest | PASS, 22 Vitest and 25 Jest checks after repair; bd-nbei |
| Module-search performance repeatability | Full and isolated Jest | Timing boundary | Median below unchanged 100 ms limit | Full run 120.71 ms FAIL; isolated 97.55 ms PASS; bd-nxjn remains open |
| 7. Tracking and delivery | Native bd, coordination, Git | Positive | Focused commit, native sync, push and verified remote parity | Final delivery recorded in handoff |
| Other compilers/platforms and live hosts | Native/platform/provider | Not exercised | No unsupported claims | Native Windows SDK/MSVC, macOS, Clang, manual host activation and live providers NOT VERIFIED |
| Existing .augment budget conflict | Exact prescribed full-folder count | Boundary | Retain provenance and unrelated local state | 589,788 characters before final record closure; existing bd-ssmx remains open |

## Verification and reproducibility

Evidence files live under ignored `test-artifacts/csharp-cpp-2026-11-29/`;
compiler artifacts are outside shipped module directories. Source commands use
the checkout-local built CLI, not the global augx executable.

- `npm run build`: PASS. `npm run lint`: PASS.
- Initial C# tests demonstrate the missing module; test-authoring mistakes in
  hook-event setup and export/mirror ordering were corrected before final runs.
  No valid existing assertion was weakened.
- `context-before-after.json`: three checks load the original HEAD context
  implementation through an isolated in-memory compiled module. .cs, .cpp and
  C# all miss before the change and match their canonical linked module afterward.
  No source checkout rollback was used for that comparison.
- `node node_modules/vitest/vitest.mjs run tests/csharp-module.test.ts -t
  'includes .* existing project-agnostic' --maxWorkers=1 --reporter=dot`: all
  three expected failures before the scanner allowlist correction.
- First corrected C# suite: 29/29 PASS before the three additional validation
  regressions. Affected final group: 17 files, 297/297 PASS before those additions.
  The final language and broad-run totals are recorded below.
- GUI Jest suites: 2 suites, 14/14 PASS.
- Final language checks before synchronization: 2 files, 49/49 PASS, including
  all 32 C# cases and 17 existing C++ inspection cases.
- Initial full Jest: 26 suites/343 tests PASS, one module-search performance
  test FAIL at 120.71 ms against 100 ms. Its unchanged isolated suite then
  passed 5/5 at 97.55 ms. This does not establish repeatability; bd-nxjn tracks it.
- Initial full Vitest: 67 files/1105 tests PASS, seven files/nine tests FAIL,
  plus one unhandled error. Failures: two Jest-only files were discovered by
  Vitest; stale process mocks caused five MCP assertions and one update assertion
  to fail; the new multi-session C# GUI test and existing decision doctor exceeded
  5000 ms; the existing Windows file-symlink fixture raised EPERM. The two Jest
  files are now assigned to their actual runner. Wrapper-mock repairs pass all
  22 owning Vitest checks; both Jest-only files pass 25/25 in Jest. The long C#
  multi-session integration test now declares 30 seconds, consistent with its
  multiple real discovery/lifecycle sessions; no assertions changed. Existing
  decision-doctor timeout remains unchanged under bd-zqy2.
- The earlier 16-file focused group: 257 PASS, one existing EPERM failure at
  `tests/automatic-module-context.test.ts:200` creating a file symlink. Native
  Windows cannot execute that fixture under current permissions. Its equivalent
  real Linux behavior passes without weakening containment or changing host policy.

The C# build uses official `mcr.microsoft.com/dotnet/sdk:8.0`, digest
`sha256:1b955f179b02df4f0eb5fadedaa898cbe44d620a64aab52eec72c8e91d1355b5`.
SDK 8.0.428, MSBuild 17.11.71, Debian 12 linux-x64; explicit target net8.0 and
LangVersion 12.0. The SDK image was downloaded for this isolated build, not
installed globally. Source is mounted read-only and build execution has network
disabled. The NuGet configuration clears remote feeds.

```sh
dotnet build /src/CSharpExamples.csproj -c Release --artifacts-path /work/artifacts --disable-build-servers
dotnet /work/artifacts/bin/CSharpExamples/release/CSharpExamples.dll --verify
```

Both commands ran inside disposable containers using external mounted artifacts.
Build: zero warnings/errors. Runtime harness: `verification passed`. The same
net8.0 DLL ran on Windows x64 with Microsoft.NETCore.App 8.0.34: eight exact
output/exit checks passed for --verify, 42, 1, 1000, invalid, empty, 1001 and 42x.
Compilation in a native Windows SDK was NOT RUN because no host SDK is installed.

C++ compilation reuses the existing official gcc:14-bookworm image, GCC 14.3.0
and CMake/CTest 3.31.6 in Debian 12 x86_64. Source is read-only, network disabled,
and the external build path is `/work/csharp-session-release`:

```sh
/work/cmake-3.31.6-linux-x86_64/bin/cmake -S /src -B /work/csharp-session-release -DCMAKE_BUILD_TYPE=Release
/work/cmake-3.31.6-linux-x86_64/bin/cmake --build /work/csharp-session-release
/work/cmake-3.31.6-linux-x86_64/bin/ctest --test-dir /work/csharp-session-release --output-on-failure
```

PASS, 13/13 tests. Sanitizers were NOT RUN in this session; existing TSan
environment follow-up bd-a1o2 is unchanged. No race-freedom claim is made.

Real Windows PTY, Node 24.14.1: arrows, Space and Enter searched and linked C#
and C++, read C# README and C++ CMake assets, cancelled a blank search, exited
cleanly, restarted, observed both persisted checked states, and removed each
independently. Final configuration contains only the original pinned Python
record and custom settings. The second session overrides reported terminal size
to 50 columns/16 rows for Inquirer wrapping/pagination; physical PTY width is
unchanged. Existing automated small-terminal tests exercise 40 columns/12 rows.
This is automated keyboard/PTY evidence, not a human-operated TTY review.

The Linux containment probe uses official node:24-bookworm-slim, Node 24.22.3,
digest `sha256:873f586f3794f52281bd039bf02c048a0be08fde619338f9941bad1eb6b34530`.
It runs actual compiled context-refresh code with a real file symlink, isolated
fixtures and network disabled. It is distinct from a full Linux test-suite run.

`npm pack --dry-run --json --ignore-scripts` and an actual
`npm pack --json --ignore-scripts --pack-destination
test-artifacts/csharp-cpp-2026-11-29` contain all 49 discovered manifests and both
complete language inventories, with no language bin/obj/CMake build trees.
The first installed artifact passed 47 checks on Node 24.14.1 and 46 on Node
16.20.2 in a separate temporary npm installation. Its manager, modules and source
assets resolve from the installed package, including a newly added disposable
future-module fixture with a duplicate display name. No package was published.

## Limits, rollback and follow-up

The initial broad update test had a real host side effect: its obsolete
execSync mock did not intercept the current spawnCommandSync implementation,
so it ran a successful global Augx reinstall. A repeat audit was stopped when
the same real npm install was identified. The installed package is 3.6.1; its
pre-run version was not recorded, so exact restoration is NOT VERIFIED. No
global SDK/compiler was installed. The fixture now mocks the actual wrapper,
asserts exactly one registry-view operation and forbids an install by call count.
Further npm-capable test runs use an isolated NPM_CONFIG_PREFIX as an additional
guard. This side effect is retained here rather than described as an isolated
or fully side-effect-free broad run.

Historical reports, source prompts, unrelated modules and pre-existing settings
are preserved. No stashes or branches may be discarded to complete delivery.
The full local .augment measurement includes generated help, coordination and
ignored state. Its already conflicting limit is tracked by bd-ssmx; deleting
unrelated provenance to meet that limit would violate this task's preservation
requirements.

Rollback consumer links with `augx unlink coding-standards/csharp`; keep C++ when
still needed. Respect edited-mirror warnings, then review/regenerate combined
exports. A normal source revert can remove the C# addition and focused context
and scanner changes; regenerate cli/MODULES.md afterward. No database migration,
toolchain installation or version rollback is required. Do not restore Beads
state by editing its compatibility JSONL.

This focused follow-up was refined once using the current
[prompt-refinement template](https://raw.githubusercontent.com/mytech-today-now/prompt-refined/refs/heads/main/highest-quality-most-effective-prompt-possible.md),
with the request inserted at its SOFTWARE DEVELOPMENT REQUEST markers. It
addresses the existing bd-c932 boundary rather than expanding this module task:

```prompt
You are a Windows/Node test engineer working in the active Augment Extensions
repository. Resolve bd-c932: the context-refresh containment test cannot create
its file-symlink fixture under restricted Windows permissions.

Inspect repository instructions, native Beads state, tests/automatic-module-context.test.ts,
and the realpath containment implementation. Preserve dirty work and existing
assertions. Evidence: on 2026-11-29, the test failed at line 200 with EPERM from
fs.symlinkSync before its escape assertion ran. An equivalent Linux Node 24.22.3
probe loaded the real compiled code and passed current-rule, traversal, and real
file-symlink escape checks. That is not native Windows fixture coverage.

Find the smallest repository-consistent way to exercise the real containment
boundary on Windows without enabling Developer Mode, elevating, changing system
policy, weakening assertions, replacing containment with a mock, or claiming
that a skipped fixture passed. Use isolated fixtures and capability checks.
If native real-link coverage genuinely requires a privileged environment,
represent that boundary explicitly and retain an executable supported-platform
check. Ask only before a required host-policy change; continue all safe work.

Verify valid contained reads, rejected traversal, escaping symlinks or supported
reparse points, missing targets, unchanged configuration, cleanup and truthful
platform reporting. Run focused context tests and relevant regressions. Record
exact Windows/Node versions and permissions. Update bd-c932 and coordination,
then follow the repository's focused commit, native sync, push and remote-parity
workflow. Report commands and actual outcomes; separate native Windows evidence
from Linux/container evidence. Do not use em dashes in generated output.
```
