# 1. Runtime baselines and compatibility

## Purpose

Keep API and package choices within the Node.js versions and platforms the consumer actually supports. The module does not declare one universal runtime minimum.

## Inspect before choosing APIs

Before writing or reviewing Node.js code, inspect the consumer's:

- `package.json` `engines` range and package-manager version constraints.
- Lockfile, package manager, scripts, runtime flags, and build or transpilation configuration.
- CI runtime and operating-system matrix, deployment images, serverless or container targets, and native add-ons.
- Direct and transitive package engine requirements and platform support.
- Existing CommonJS or ESM conventions and test runner.

```sh
node --version
npm pkg get engines
```

These commands show the local runtime and package engine declaration. Check CI and deployment configuration as well; one developer machine does not establish the supported matrix.

An `engines` field is a declared compatibility contract. Confirm that CI, package-manager policy, and deployment actually enforce and test it. Do not silently widen or narrow a supported range to accommodate one API.

## Track release status

Use the current [Node.js release schedule](https://nodejs.org/en/about/previous-releases) when selecting or upgrading a runtime. For production, prefer a currently supported Active or Maintenance LTS line unless the product has a documented reason to use another release channel. Avoid recommending an EOL release for new production work. Record a dated snapshot when documentation states exact release lines, then recheck it before applying the advice later.

The Augment Extensions repository's root `package.json` declares `engines.node` as `>=16.0.0` for the Augx CLI. That is evidence about this package only. It does not imply Node 16 is a recommended production runtime, that every Node API is available at that floor, or that a consuming project supports the same versions.

## Apply version-specific features deliberately

- Verify APIs, flags, defaults, and module behavior against the documentation for the project's minimum and current supported versions.
- Avoid runtime detection when a project's deployment matrix can enforce a clear baseline. If runtime feature detection is needed, make the fallback behavior explicit and test both branches.
- Do not assume the TypeScript compiler, test runner, bundler, or framework makes an unsupported runtime API available in production.
- Include operating system and native dependency behavior in compatibility reviews. A Node version range alone does not establish platform support.
- Run tests on the oldest supported runtime and a current supported runtime when CI resources allow. Report missing platform or version coverage instead of implying it exists.

## Dependencies and package managers

- Follow the package manager and lockfile already selected by the repository. Do not introduce a second package manager or generate another lockfile.
- Install only a dependency with a clear need, maintained upstream, compatible engine range, and acceptable security and license posture.
- Keep direct dependencies declared, lock transitive versions, and use the project's clean-install command in CI.
- Treat install scripts and native builds as executable supply-chain behavior. Review why they run and how they affect supported operating systems.
- Remove unused dependencies and keep upgrades within the project's compatibility and release policy.

## Review checklist

- Does each changed API exist in the oldest supported Node runtime?
- Do the test matrix and production deployment use supported release lines?
- Are package, native add-on, operating system, and module-format constraints consistent?
- Is any exact release fact dated and linked to the official schedule?
