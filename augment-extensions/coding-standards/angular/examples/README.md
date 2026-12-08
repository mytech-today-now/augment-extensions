# Angular examples

These examples target Angular 21 and use APIs available in Angular 22. The current official compatibility table lists Angular 21 with TypeScript 5.9 and Angular 22 with TypeScript 6.0 ranges; confirm all toolchain versions from the table for the consuming project's exact release.

Examples:

- `state/selection-state.service.ts` demonstrates signal-owned state with immutable updates and a computed value.
- `search/catalog-api.service.ts` accepts an unknown HTTP response and validates it before use.
- `search/catalog-search.component.ts` and `.html` compose a reactive form, cancellable HTTP reads, explicit view states, and accessible markup.

The files are focused examples, not a complete Angular workspace. They omit package versions, environment configuration, app bootstrap, and a server. The application must provide `HttpClient` and the catalog endpoint for the search example; the component imports `ReactiveFormsModule` directly. They do not call an external provider or run during Augx discovery, browsing, linking, or unlinking. Adapt the snippets to the project's pinned Angular, TypeScript, and RxJS contracts before use.
