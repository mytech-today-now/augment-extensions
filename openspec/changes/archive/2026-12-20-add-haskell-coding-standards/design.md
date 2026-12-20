# Design

## Context

The requested Haskell module follows the coding-standards module contract. Module discovery reads manifests from the package tree, and the terminal manager derives its browse choices from discovered modules. The installed package verifier and terminal-manager specification maintain explicit inventories and therefore require Haskell entries.

## Goals and non-goals

**Goals:**

- Provide practical Haskell guidance with accurate, version-labeled boundaries.
- Include coherent source examples that do not require third-party libraries.
- Verify normal CLI behavior, static GUI browsing, link and unlink operations, and packaged-consumer discovery.

**Non-goals:**

- Prescribe GHC, Cabal, Stack, an effect library, a web framework, or a test framework as universal.
- Add a Haskell-specific module registry or GUI branch.
- Install Haskell tools, publish a package, or create a release.

## Decisions

1. **Use the canonical language identity.** The module ID is `coding-standards/haskell`; the manifest language and search tags are Haskell-specific. The Haskell module remains separate from other languages and frameworks.
2. **Keep consumer compatibility authoritative.** The module has no fixed compiler minimum. Its example package declares Haskell 2010 and a sample `base` constraint, while every consuming project's compiler, extensions, build setup, targets, and CI matrix remain authoritative.
3. **Use a small pure domain example with a narrow IO edge.** A validated quantity library, CLI parser, and dependency-free test demonstrate types, total input handling, effects, and component configuration without prescribing a framework.
4. **Allow only exact official documentation hosts.** The project-agnostic validator must accept the official Haskell, GHC, and Cabal documentation cited by the module. Tests retain unknown-host and lookalike-host warnings.
5. **Update explicit inventories and keep generic discovery.** Add Haskell only to the installed package verifier, generated catalogs, and applicable specs. Do not add a special GUI menu because existing manifest discovery already supports the module lifecycle.
6. **Treat compiler availability as a separate evidence boundary.** Repository, module, CLI, GUI, and packaged-consumer checks do not prove the Haskell example compiles. Report compilation as unavailable when GHC and Cabal are absent.

## Risks and tradeoffs

- Compiler and package documentation changes. Sources include checked dates and versions, and consuming projects must use their own pinned documentation.
- The example compiler and package tests may not run in environments without Haskell tooling. Repository-level checks still validate asset and integration behavior, with the compiler gap stated explicitly.
- An exact host allowlist broadens accepted URLs only for named official documentation domains. Negative tests guard against lookalike domains.

## Migration plan

No consumer migration is required. The module is additive and is linked through `augx link coding-standards/haskell` or the existing GUI manager.
