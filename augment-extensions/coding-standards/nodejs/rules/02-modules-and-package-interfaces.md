# 2. Modules and package interfaces

## Follow the package's module contract

Node.js supports both CommonJS and ECMAScript modules. Preserve the consumer's existing format unless a migration is part of the requested change. Inspect the nearest `package.json`, file extensions, build output, test setup, and import style before editing.

- Set `"type": "module"` or `"type": "commonjs"` explicitly at package boundaries when it clarifies how `.js` files are interpreted.
- Use `.mjs` or `.cjs` when one file must declare its format independently of the nearest package scope.
- Keep relative ESM imports explicit and valid for the files that ship. Verify resolution against every supported Node version and any build step.
- Do not mix `require`, `module.exports`, `import`, and `export` without a clear interoperability boundary.
- Do not rely on version-sensitive interop behavior without testing the actual import and require paths used by consumers.

```json
{
  "type": "module",
  "exports": {
    ".": "./index.js",
    "./validation": "./validation.js"
  }
}
```

This example exposes two intentional ESM entry points. Confirm that both target files ship and that the consumer runtime supports the selected package fields.

## Publish intentional entry points

- Use `exports` to define the supported public package entry points and subpaths when it fits the package's compatibility needs. Export targets must point to shipped files.
- Remember that defining `exports` encapsulates unlisted package subpaths. Preserve a subpath only when it is intentionally public and tested.
- Keep the `exports` condition order deliberate. Add `import`, `require`, `node`, or custom conditions only for real supported use cases.
- Add `main` or other compatibility fields only when required by the project's supported tools or older consumers. Keep them aligned with `exports`.
- Avoid dual ESM and CommonJS builds unless consumers need both. If both formats are supported, test each path and account for duplicate module state and separate caches.
- Treat package metadata, declarations, generated output, and published files as one contract. Verify a packed artifact when the package is published.

## Keep package scripts and dependencies predictable

- Preserve the selected package manager and lockfile. Use its documented clean install and existing scripts rather than adding an unrelated installer.
- Declare runtime dependencies separately from development-only tooling. Avoid undeclared transitive imports.
- Keep scripts narrow and quote or validate arguments that can cross from user input into shell parsing.
- Do not put secrets in manifests, scripts, checked-in `.env` files, or package output. Provide a safe example file without real credentials where configuration documentation needs one.
- Review package names, versions, lifecycle scripts, lockfile changes, and published file allowlists when adding or updating a dependency.

## API stability and semver

- Treat exported names and subpaths as public API. Document their inputs, outputs, errors, and supported module formats.
- Keep internal files private unless there is a documented consumer need.
- Use the project's established versioning and deprecation policy. Breaking changes to a public entry point require an explicit compatibility and migration plan.
- Verify package contents from the packed or installed artifact when packaging is part of the change. Source-tree imports alone do not prove the publish contract.

## Example

The static [package example](../examples/modules/package.json) shows conditional entry points. It is illustrative, not a recommendation that every package publish dual formats. See the official [package documentation](https://nodejs.org/api/packages.html) and [ESM documentation](https://nodejs.org/api/esm.html) for version-specific behavior.
