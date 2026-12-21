# Design

## Decisions

1. **Use the canonical language module identity.** The directory and ID are `coding-standards/matlab`, the manifest name is `matlab-standards`, and `language` is `matlab`. Metadata uses only MATLAB-specific aliases. GNU Octave is identified as a separate implementation in the documentation and negative search coverage.

2. **Keep compatibility consumer-selected.** The module promises no universal MATLAB release, toolbox, operating system, or deployment target. Examples using an `arguments` block identify the R2019b introduction boundary. Other release-dependent features and optional products are labeled in context.

3. **Use primary, dated product documentation.** `sources.md` links to MathWorks documentation and records the check date and displayed release. The rolling documentation snapshot is not treated as a support promise. The generic project-agnostic URL validator recognizes the official MathWorks documentation host.

4. **Keep examples small and self-contained.** The `.m` examples use built-in MATLAB functionality and local sample values. They perform no network, provider, package-install, or user-data operations. One function-based test shows the expected MATLAB test command without claiming that MATLAB is installed in the Augx environment.

5. **Rely on manifest-driven integration.** The repository's existing module discovery, search, show, validation, and generic GUI asset manager already accept a valid coding-standards manifest. Add tests and package assertions instead of another registry or MATLAB-specific GUI branch.

6. **Keep generated and curated catalogs aligned.** The CLI catalog is generated from the manifest. The curated root catalog and OpenSpec inventory receive corresponding entries, and recursive character counts are calculated by the shared Augx utility.

## Validation

Run the focused MATLAB Jest integration test, the package verifier, catalog consistency checks, and OpenSpec validation. Record MATLAB runtime execution as not run unless a MATLAB installation is available. Confirm no unrelated dirty checkout changes are staged or overwritten.
