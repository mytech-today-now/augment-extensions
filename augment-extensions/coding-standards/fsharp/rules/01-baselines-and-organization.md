# Baselines and Organization

## Inspect the project before choosing syntax

Before changing F# code, inspect the repository's `global.json`, `.fsproj` files, `Directory.Build.props`, `Directory.Packages.props`, `NuGet.Config`, `NuGet.lock.json`, analyzer and formatter configuration, build scripts, and CI matrix when present. Record which SDKs, target frameworks, operating systems, and runtimes the project supports.

Keep these settings distinct:

- The .NET SDK selects build tooling and also supplies an F# compiler.
- A target framework moniker such as `net8.0` selects the reference APIs available at compile time.
- `LangVersion` selects F# syntax and language rules. Its default and supported values depend on the compiler shipped with the selected SDK.
- A runtime is installed or deployed to execute the compiled application.
- NuGet packages add library APIs and may impose their own target and runtime requirements.

Do not infer F# syntax support from a target framework alone, or runtime API availability from `LangVersion`. Keep project-selected defaults unless the change needs a different setting and the repository supports it. Avoid preview language modes in production code unless the project explicitly opts into them and validates the compiler requirement.

## Organize files and projects deliberately

Use the repository's existing project layout. F# source file order in an `.fsproj` is significant: a file must be compiled before another file that depends on its declarations. Place a signature file such as `Model.fsi` before its implementation `Model.fs` and before consumers. Keep generated files and generated compile items separate from hand-authored code.

Start a source file with a namespace or module. Namespaces can span files; a top-level module holds F# values and functions but is defined in one file. Choose the form that fits the API surface and its .NET consumers. Keep modules cohesive, imports explicit, and implementation details out of public namespaces.

```fsharp
namespace Store.Inventory

module Quantity =
    type Quantity = private Quantity of int

    let create value =
        if value > 0 then Ok (Quantity value)
        else Error "Quantity must be positive."
```

Use repository conventions for file names and casing. Microsoft style guidance recommends PascalCase for public types and module names, and lower camelCase for most functions and values. Follow an established local convention where it is consistent and documented.

## Keep package and restore behavior predictable

- Use configured package feeds and central package management. Add a package only when the feature needs it.
- Preserve lock files and restore settings according to the repository's policy.
- Avoid silently changing target frameworks or SDK selection while editing an unrelated F# source file.
- Confirm multi-target projects build on the intended SDK and operating systems.
- Treat compiler flags and analyzer behavior as tool-specific until verified for every supported SDK.

## Common baseline mistakes

- Copying `global.json` or target framework settings from an example without checking the consuming repository.
- Assuming a language-version switch makes newer .NET APIs available.
- Changing `.fsproj` compile order without checking signature and source dependencies.
- Depending on a preview compiler feature without declaring and testing that requirement.
