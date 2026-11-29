# C++ module implementation and verification

Date: November 29, 2026 (America/Chicago). Main task: `bd-m02e`. Follow-ups: `bd-a1o2` (TSan) and `bd-ssmx` (pre-existing .augment budget conflict).

The canonical `coding-standards/cpp` module is implemented as `cpp-standards` version 1.0.0. Its 18 files contain seven flat rules, matching manifests, documentation, a changelog, and three executable C++17 examples. The workspace remains version 3.6.1. No npm publication or global compiler installation was performed.

## Design basis and compatibility

Inspected root and CLI agent instructions, README, module-development and versioning guides, npm manifests and lockfile, ignore rules, coordination, generated command help, linked modules, OpenSpec records, Java/Python/C/Go module implementations, and the current loader, selector, catalog, validation, count, export, mirror, and packaging consumers. The initial tracked checkout was clean; ignored local state and the existing 13 linked modules were preserved.

Java supplied the working dual-manifest convention. The C and Go scaffolds contain broader runtime/configuration surfaces that are unnecessary for static C++ guidance. The loader enumerates direct `rules/*.md`, while GUI discovery and rule materialization are dynamic. No new catalog registry, rule loader, runtime installer, dependency, or alias was needed. This is a compatible module addition with two focused inspection fixes, not an architectural replacement, so no architectural OpenSpec proposal was required.

The existing inspection mappings now recognize `.cpp`, `.cc`, `.cxx`, `.c++`, `.hpp`, `.hh`, `.hxx`, `.h++`, and case-sensitive `.C`. `.c` stays C; `.h` and `.H` stay context-dependent. The existing project-agnostic scan now includes C++ source/header extensions. No new language detector was introduced.

Examples use C++17 with exceptions, strict warnings, and explicit return-code checks that survive `NDEBUG`. Newer language/library features appear only in version-labeled guidance. CMake 3.20 is the minimum because the documented `ctest --test-dir` option was [introduced in 3.20](https://cmake.org/cmake/help/v3.20/release/3.20.html). The ownership example uses a bounded heap buffer and a counting deleter. This avoids the MSVC [deprecated tmpfile API](https://learn.microsoft.com/en-us/cpp/c-runtime-library/reference/tmpfile?view=msvc-170) without suppressing warnings or requiring temporary-file privileges.

## Changed files and parity checklist

| Surface | Implementation | Verification |
| --- | --- | --- |
| Canonical module and identity | `augment-extensions/coding-standards/cpp/module.json`, `metadata.json`, `README.md`, `CHANGELOG.md` | Manifest parity, inventories, documentation, and CLI validation |
| Rules actually loaded | Seven direct files under `cpp/rules/` | Read every rule through the real CLI and all export/mirror destinations |
| Executable examples | `cpp/examples/ownership.cpp`, `quantity.hpp`, `values.cpp`, `concurrency.cpp` | GCC builds and CTest runtime contracts |
| Reproducible example checks | `cpp/examples/CMakeLists.txt`, `check.cmake`, `README.md` | Exact exit/output checks, strict warnings, invalid sanitizer rejection |
| Inspection and source scanning | `cli/src/commands/show.ts`, `cli/src/utils/module-system.ts` | Header/language boundaries and validation regression tests |
| Permanent tests | `tests/cpp-module.test.ts`, `tests/cpp-file-inspection.test.ts` | Contract, negative, CLI, GUI, export/mirror, and boundary behavior |
| Installed consumer | `scripts/verify-gui-package.cjs` | Installed CLI on Node 24 and Node 16, independent package tree |
| Active inventories | `README.md`, `modules.md`, `module-development.md`, generated `cli/MODULES.md` | Catalog generator/check and package inventory |
| Stable count and tracking | `.gitattributes`, `.augment/coordination.json`, native-generated `.beads/issues.jsonl` | Exact count of 49,844; per-file task provenance |

The root MIT license and existing npm `files` allowlist already cover the module. Module-local license boilerplate and package configuration changes were unnecessary. The generated catalog changed only for C++ and its aggregate statistics.

## Traceability matrix

| Requirement | Evidence or test | Path category | Expected behavior | Result |
| --- | --- | --- | --- | --- |
| Canonical identity, substantive content, exact inventories and links | `cpp-module.test.ts` contract checks | Source/contract | 18 contained files, seven flat rules, synchronized count and metadata, valid local links | PASS |
| Discover/list/search/show/validate | Real subprocess integration tests; queries `cpp` and `C++` | Automated integration | Canonical lookup and all actual rules load | PASS |
| GUI inspection, selection, and link | Injected prompt API through the real manager | Automated interactive path | C++ is listed, readable, selectable, and linkable | PASS; manual TTY NOT RUN |
| Isolated link/unlink, repeated link, C coexistence | Consumer path with spaces and Unicode, pinned Python entry, C and Java links | Automated integration | No duplicates or unrelated state loss | PASS |
| Invalid metadata/content and failed operations | Malformed JSON/tags, missing README/rule, outside-module path, nonexistent link | Negative/boundary | Detect failure and preserve consumer state | PASS |
| All four exports/mirrors and edited-output protection | Real CLI and installed harness, all seven rule headings per tool | Automated integration/package | Actual guidance appears; changed targets are preserved | PASS |
| Beads MCP static-context contract | Declared/absent MCP fixtures and existing MCP tests | Automated integration/package | Snippet includes four operations only when configured; no live IDs | PASS |
| Ownership and invalid-input cleanup | Exact CTest exit/output checks | Compiled examples | One release on success and rejection; reject empty/partial/overflow/out-of-range input | PASS, Release and ASan/UBSan 13/13 |
| Value/API design and algorithms | `values` CTest | Compiled examples | Reject invalid values and produce sorted 2,3,5 with total 10 | PASS, Release and ASan/UBSan 13/13 |
| Deterministic worker lifetime | `concurrency` CTest, no sleeps | Compiled examples | Compute 42 and join before referenced state is released | PASS, Release and ASan/UBSan 13/13 |
| Packed distribution and supported Node boundary | npm inventory plus isolated install, Node 24.14.1 and 16.20.2 | Installed package | Shipped manifests/rules/examples work without checkout modules | PASS, final artifact on both Node runtimes |
| No generated module artifacts or unrelated changes | npm file inventory, diff review, no-em-dash scan | Source/distribution | Clean static module, unchanged workspace release/dependencies | PASS, 18 files and clean patch checks |
| Sanitizer coverage | ASan/UBSan plus separate TSan attempt and minimal program | Compiled/platform | Honest runtime coverage | ASan/UBSan final 13/13; TSan environment failed, `bd-a1o2` open |
| Local `.augment` budget rule | Full-folder count and original tracked coordination length | Pre-existing local state | Meet stated 48,599-49,299 target without discarding records | NOT MET before or after this change; `bd-ssmx` open |

## Commands and observed outcomes

- `npm run build`: PASS. `npm run lint`: PASS.
- `npm run test:vitest -- tests/cpp-module.test.ts tests/cpp-file-inspection.test.ts`: 23/23 PASS after fixture corrections.
- The affected Vitest run covered those two suites plus GUI integration, three mirror suites, export end-to-end, module discovery/loading, list/show/search/link/unlink: 14 suites, 197/197 PASS.
- `npm test -- --runInBand cli/src/__tests__/utils/module-system.test.ts cli/src/commands/__tests__/catalog.test.ts cli/src/commands/__tests__/gui.test.ts`: 3 suites, 26/26 PASS.
- `npm test -- --runInBand cli/src/lib/__tests__/mcp-detection.test.ts`: 1 suite, 2/2 PASS. That Jest-only path is outside the Vitest include set and was run separately.
- `node cli/dist/cli.js validate coding-standards/cpp`: PASS with advisory warnings for public primary-reference URLs. Structure, category, documentation, and exact count pass. The scanner flags public URLs generically; the warnings do not establish project-specific content.
- `node cli/dist/cli.js catalog --output cli/MODULES.md --check`: PASS. Root `modules.md` is the curated index; uppercase `cli/MODULES.md` is generated.
- `npm pack --dry-run --json`: PASS, all 18 C++ files included, no binaries/object files or CMake build trees. `npm pack --ignore-scripts --json --pack-destination test-artifacts` refreshes the final artifact after the prior successful CLI build.
- `node scripts/verify-gui-package.cjs <tarball> <node16.exe>`: initial package PASS, 38 checks on Node 24.14.1 and 37 on Node 16.20.2. The final artifact also passes the same 75 checks across both runtimes.

Example compiler environment: official `gcc:14-bookworm`, GCC/libstdc++ 14.3.0, Debian GNU/Linux 12 x86_64 in Docker Desktop on WSL2. Image digest: `sha256:5e927c284bf55a7dc796262e311a0703344f62f41f5621eb56843111b1d37e15`. CMake/CTest 3.31.6 was downloaded to ignored test artifacts and verified against its published SHA256: `5a1133ff103c71eb5120e2cc3de922733e7d8a26a98ae716397e8676adb367bf`.

Final tarball SHA256: `2b2bff164e8b4852a1990d0f16f183734a7882d64e3cb43857b984a89165c55e`. Installed acceptance evidence is retained in `test-artifacts/cpp-installed-package-acceptance.log`.

The container runs with `--rm --network none`, a read-only example source mount at `/src`, and an external build/tool mount at `/work`. The initial Release compile commands included `-O3 -DNDEBUG -std=c++17 -Wall -Wextra -Wpedantic -Werror`. Commands inside that container are:

```sh
/work/cmake-3.31.6-linux-x86_64/bin/cmake -S /src -B /work/release -DCMAKE_BUILD_TYPE=Release -DCMAKE_EXPORT_COMPILE_COMMANDS=ON
/work/cmake-3.31.6-linux-x86_64/bin/cmake --build /work/release
/work/cmake-3.31.6-linux-x86_64/bin/ctest --test-dir /work/release --output-on-failure
```

Initial Release and `-DCPP_SANITIZER=address-undefined` Debug runs each passed 12/12. The final portable-buffer revision adds an oversized-input boundary case; both final builds and CTest runs pass 13/13. `-DCPP_SANITIZER=unsupported` correctly failed configuration. Missing arguments printed usage and returned 2; partial numeric input returned 2 after one resource release.

The TSan build succeeded, but its initial CTest run had 8 failures: seven `FATAL: ThreadSanitizer: unexpected memory mapping` errors (exit 66), and one segmentation fault before useful output. A separate `int main() { return 0; }` compiled with `-fsanitize=thread` also failed with the same mapping error. This supports an environment diagnosis, not successful application race coverage. No host ASLR or other system settings were changed.

The new inspection suite was run against original revision `0e8b064` in an isolated worktree: 11 expected failures and 6 passes. It passes after the fixes. New test-authoring failures involving code-fence link parsing and fixture export ordering were corrected; no valid existing test was weakened. Existing suites had no remaining failures.

## Limits, handoff, and rollback

NOT RUN: the complete repository test inventory, manual TTY navigation, native MSVC/Windows and macOS compilation, Clang compilation, clang-format/clang-tidy, fuzzing, benchmarks, or npm publication. The host and WSL had no compiler; the verified GCC execution was container-based. These optional/native environments remain NOT VERIFIED. TSan coverage remains NOT VERIFIED under `bd-a1o2`.

Build trees, downloaded tools, package tarballs, and logs remain outside the module under ignored `test-artifacts/`; installed consumers live in the temporary `augx GUI package ...` directories. Automatic approval review rejected deletion of the disposable baseline worktree with `blocked by policy`, so it is retained under ignored `test-artifacts/cpp-baseline/` as evidence. No pre-existing stash was present or removed.

Native Beads manages task records; its compatibility export is never hand-edited. Coordination records cover all changed files. Final source commit, Beads sync, push, and remote parity are reported in the session handoff after execution.

During final fetch, the remote added tracked versions of `.claude/settings.json` and `.codex/hooks.json` that differ from this checkout's pre-existing ignored local settings. Original bytes and SHA256 receipts were saved under ignored `test-artifacts/cpp-pre-rebase-settings/`. Those local settings are excluded from the C++ commit and will be preserved across rebase; any resulting local modifications belong to the pre-existing settings, not unfinished C++ work.

The required local full-folder `.augment` measurement was 572,286 characters at the recorded checkpoint. The original tracked coordination manifest alone was 151,918 characters, already above the local rule's 48,599-49,299 target. Its measured revision was 162,802 characters after required provenance entries. This pre-existing limit remains unmet; reducing unrelated guidance, generated help, or coordination history would conflict with preservation requirements. `bd-ssmx` tracks establishing the actual budgeted surface and an accurate check. This is separate from the C++ module's verified exact count and distribution contract.

Rollback: unlink `coding-standards/cpp` in consumers and inspect edited mirror warnings. Source rollback can revert this module addition and the two focused inspection changes through a normal revert commit, then regenerate `cli/MODULES.md`. Exported artifacts may combine several modules; review their drift and regenerate deliberately after unlinking. Do not delete edited user destinations or restore the native task database from JSONL.

## Evidence-based follow-up prompt

The following prompt was refined once using the current [prompt refinement template](https://raw.githubusercontent.com/mytech-today-now/prompt-refined/refs/heads/main/highest-quality-most-effective-prompt-possible.md), with the sanitizer request supplied at its `SOFTWARE DEVELOPMENT REQUEST` marker. No recursive refinement was performed.

```prompt
You are a senior C++ tooling engineer. Resolve the verification gap tracked by bd-a1o2 in the active Augment Extensions repository.

Inspect applicable instructions, current task state, cpp module sources, and this report before changing anything. Preserve unrelated work and the existing C++17 baseline, warning policy, exact exit/output checks, and deterministic concurrency protocol.

Evidence: GCC 14.3.0 in gcc:14-bookworm on Docker Desktop/WSL2 built all example targets with ThreadSanitizer. Eight initial CTest cases failed, including seven unexpected-memory-mapping initialization errors and one segmentation fault. A separate empty-main TSan executable reproduced the mapping failure. Release and ASan/UBSan checks passed. This does not establish application race coverage.

Use an isolated, supported TSan runtime and record its compiler, library, kernel, architecture, container configuration, and sanitizer options. Reproduce the minimal-runtime check first. Do not alter host security or memory-layout settings, weaken warnings, skip valid tests, or interpret runtime initialization failure as a clean race check. Request authorization before any required host configuration change.

Run the current CMake project with CPP_SANITIZER=thread and all CTest checks. If an application defect is demonstrated, add a focused regression and make the smallest correction, then rerun Release and ASan/UBSan. Recount metadata and regenerate the catalog only if module contents change.

Success requires all current TSan example checks passing without race reports on the recorded runtime. Otherwise report the precise environment blocker and retain NOT VERIFIED status. Update native Beads, coordination, and evidence; follow repository commit/sync/push rules for actual changes. Report commands and results concisely. Do not use em dashes in generated content. Do not claim proof of race freedom from passing tests.
```

The budget follow-up was refined once through the same template and current request marker:

```prompt
You are an Augment Extensions maintainer. Resolve the character-budget policy conflict tracked by bd-ssmx without losing project state.

Read applicable instructions, the character-count rule, counting utilities, packaging/rule-loading consumers, and current coordination/help generation. Evidence from the C++ session: the full local .augment folder measured 572286 characters; the original tracked coordination.json alone contained 151918 characters before the change, above the stated 48599-49299 target. The C++ module's own count is independently verified.

Determine, using current primary provider documentation and actual loader behavior, which content the Augment budget governs. Preserve linked modules, task provenance, generated help, unrelated guidance, and ignored user state. Do not discard records or mechanically redefine the limit just to make a check pass.

Implement the smallest justified correction to policy, counting, or storage. Add behavior tests for included/excluded surfaces, boundaries, and any migration or rollback contract. Run relevant checks and report before/after measurements. If provider behavior cannot be verified, state the missing evidence and propose a bounded next step. Update native Beads and coordination, then follow repository commit/sync/push rules for changes. Do not use em dashes or claim unrun checks passed.
```
