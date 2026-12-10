# Spec Delta

## MODIFIED Requirements

### Requirement: Requested coding standards are eligible for automatic context selection

Prompt relevance SHALL consider linked C++, C#, Django, Fortran, Java, Jest, Lua, Next.js, Playwright, R, Rust, Spring, Swift, and Vue modules using their canonical metadata and recognized source suffixes. Generic `.js`, `.jsx`, `.ts`, and `.tsx` suffixes SHALL NOT be treated as specific evidence for selecting Next.js guidance.

#### Scenario: Prompt terms select a requested coding standard

- **GIVEN** the relevant requested coding-standard module is linked in the nearest Augx project
- **WHEN** a user prompt refers to C++, C#, Django, Fortran, Java, Jest, Lua, Next.js, Playwright, R, Rust, Spring, Swift, or Vue work
- **THEN** the refresh selects the matching linked module's relevant rules for that prompt

#### Scenario: Fortran and Swift file suffixes select their linked modules

- **GIVEN** the Fortran and Swift coding-standard modules are linked in the nearest Augx project
- **WHEN** a user prompt refers to a `.f`, `.for`, `.ftn`, `.f77`, `.f90`, `.f95`, `.f03`, `.f08`, `.f18`, or `.swift` source file
- **THEN** the refresh selects the corresponding linked module for that prompt

#### Scenario: Rust source suffix selects its linked module

- **GIVEN** the Rust coding-standard module is linked in the nearest Augx project
- **WHEN** a user prompt refers to a `.rs` source file
- **THEN** the refresh selects the linked Rust module for that prompt

#### Scenario: R source suffix selects its linked module

- **GIVEN** the R coding-standard module is linked in the nearest Augx project
- **WHEN** a user prompt refers to a `.R` or `.r` source file
- **THEN** the refresh selects the linked R module for that prompt

#### Scenario: Lua source suffix selects its linked module

- **GIVEN** the Lua coding-standard module is linked in the nearest Augx project
- **WHEN** a user prompt refers to a `.lua` or `.LUA` source file
- **THEN** the refresh selects the linked Lua module for that prompt

#### Scenario: Vue single-file component suffix selects Vue guidance

- **GIVEN** the Vue and JavaScript coding-standard modules are linked in the nearest Augx project
- **WHEN** a user prompt refers to a `.vue` single-file component
- **THEN** the refresh selects the linked Vue module and retains the existing JavaScript relevance for that suffix
- **AND** `.js` and `.ts` prompts retain their existing module selection behavior

#### Scenario: Explicit Next.js terms select Next.js guidance without generic suffix inference

- **GIVEN** the Next.js, React, and TypeScript coding-standard modules are linked in the nearest Augx project
- **WHEN** a prompt names Next.js while asking about its router or rendering behavior
- **THEN** the refresh selects relevant Next.js rules based on the explicit framework terms
- **AND** a prompt that identifies only a `.js`, `.jsx`, `.ts`, or `.tsx` file does not select Next.js solely from that suffix

#### Scenario: Requested module selection returns after compaction

- **GIVEN** a prompt selected one of the requested linked coding-standard modules before compaction
- **WHEN** the host starts a continuation session after compaction
- **THEN** the refresh reloads the saved module selection from current linked sources
