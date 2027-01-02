# Design

## Context

The repository discovers workflow modules from their manifests. The installed Augx CLI and terminal GUI already support search, details, static Markdown browsing, and reversible linking for valid workflow modules. The current checkout also has focused security guidance for threat modeling, security architecture review, vulnerability management, secrets hygiene, penetration testing, and security monitoring.

The new module needs to connect those activities without duplicating them or implying that Augx runs security checks. The module count is recursive and includes module.json and the README's own count, so its content must use the existing helper and stable LF line endings.

## Goals / Non-Goals

**Goals:**

- Give a team a usable flow from security requirements through operational feedback.
- Keep decisions, evidence, unknowns, findings, and exceptions traceable between lifecycle stages.
- Scale the amount of work to the change and its uncertainty while leaving risk methods and decision authority to the consuming project.
- Use existing manifest, CLI, GUI, catalog, test, and package verification paths.

**Non-Goals:**

- Adding scanners, runtime controls, policy enforcement, release gates, approval roles, providers, or security certifications.
- Replacing specialist security workflow modules or introducing mandatory dependencies on them.
- Changing CLI or GUI behavior unless a failing generic behavior test establishes a product defect.
- Changing the workspace version.

## Decisions

### Keep the module as an integrating static workflow

Use workflows/secure-sdlc as the canonical ID. Organize rules around requirements, design, implementation, testing, release, operations, and the handoffs between them. Use canonical module IDs and Augx commands to point to focused guidance that is available in a consuming checkout. Do not copy specialist procedures or require those modules as dependencies.

Alternative considered: combine all specialist procedures into one lifecycle module. That would duplicate guidance and make the module difficult to maintain.

### Carry one traceable record across stages

Provide an adaptable record template and one synthetic end-to-end example. Both connect requirements, control decisions, evidence, findings, release disposition, and future feedback. Teams may use their existing issue, design, change, test, or risk records instead of adopting the template.

Alternative considered: prescribe a new repository-specific workflow database or ticket format. That would impose a process and storage choice on consuming projects.

### Let project policy control decisions

Describe recommended questions and evidence. Require the guide to defer roles, severity, acceptance criteria, deadlines, exceptions, approvals, and retention to the consuming project's current policies. Mark assumptions and uncertainty directly.

Alternative considered: define a universal security score and approval gate. No repository or consumer policy supports such a requirement.

### Reuse generic module behavior

Declare every distributed file and every human-readable asset in module.json. Add source integration coverage and extend the installed-package verifier for this canonical module. Do not add a module-specific GUI branch, registry, dependency, or generated runtime feature.

Alternative considered: add explicit secure-SDLC handling to the GUI. Existing manifest-driven workflow behavior already covers discovery and browsing, so a special case would be redundant.

### Avoid external source claims

Base the content on repository conventions and the focused internal workflow modules. Do not cite external standards in this module. This avoids implying that a general lifecycle guide establishes a binding obligation for consuming projects.

## Risks / Trade-offs

- The working tree contains concurrent uncommitted module and catalog changes. Keep edits limited to secure-sdlc-owned content and merge only this task's additions into shared files.
- A lifecycle record can become stale. The rules require revisiting it when scope, data, trust boundaries, dependencies, controls, deployment, or operational evidence changes.
- A checklist may be mistaken for assurance. Repeatedly state the scope and limits of evidence and prohibit claims that the module, a scan, or a completed record proves security.

## Migration Plan

There is no data or runtime migration. Add the module, update maintained inventories, validate source behavior and the installed consumer, then publish it with the normal repository release process. Consumers may link it when useful and adopt their existing record systems.

## Open Questions

None. Consumer-specific thresholds, owners, approval paths, and record locations remain intentionally outside this project-agnostic module.
