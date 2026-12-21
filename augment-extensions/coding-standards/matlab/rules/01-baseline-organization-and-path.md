# 01. Baseline, organization, and path

## Declare the consumer's release and products

Record the minimum MATLAB release and each supported operating system, toolbox, generated-code target, and deployment product in the consuming project's own compatibility policy. A syntax feature, function, product, or hardware backend can have its own availability boundary. Check the official documentation for the project's exact release before adopting it. This module does not set a global minimum.

For example, function arguments blocks were introduced in R2019b. Before R2024a, local functions in scripts had to appear after all script statements. Keep such details beside the feature that depends on them, and use a simpler compatible form when an older project baseline requires it.

## Organize files around public entry points

Use one primary public function or class per file, with the file name matching its entry point. Keep small private helpers local to a function file when they are not useful elsewhere. Use package folders beginning with + when a project needs a namespace, and use private folders only when their visibility rules fit the project. Keep scripts for short, intentional workflows; use functions for reusable behavior with explicit inputs and outputs.

Prefer names that describe a domain concept or action and avoid names that collide with MATLAB built-ins or project functions. Keep class, function, variable, and package naming consistent with the consuming project's conventions. Separate generated outputs, source data, and code according to the project rather than assuming one layout fits all teams.

## Manage the search path deliberately

MATLAB looks in the current folder and on the search path. A function in the current folder takes precedence over another function with the same name elsewhere on the path. A project folder does not make every nested folder available automatically.

Add only the folders the project needs. Prefer project-managed paths or narrowly scoped setup over recursive path changes that expose tests, generated output, data, and private helpers. Avoid saving a developer's machine-specific path as a shared team requirement. Before diagnosing a strange result, inspect which implementation MATLAB resolves and check for shadowed names.

Do not change the current folder inside reusable functions as hidden process state. Resolve paths from explicit inputs or a documented project root. Use fullfile to compose path segments instead of embedding platform-specific separators.

```matlab
inputPath = fullfile(projectRoot, 'data', 'input.csv');
```

## Sources

- [Files and folders that MATLAB accesses](../sources.md#language-release-and-organization)
- [Add folders to the MATLAB search path](../sources.md#language-release-and-organization)
- [Add functions to scripts](../sources.md#language-release-and-organization)
