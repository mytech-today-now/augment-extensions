# Add Django coding standards for use across projects

## Problem

The repository has a standalone Python language module and several framework modules, but no focused Django guidance. Django projects need framework advice for request handling, database changes, security boundaries, async behavior, tests, and deployment that does not duplicate generic Python rules.

## Change

Add `coding-standards/django` using the current manifest and metadata conventions. Make the guidance suitable for use across projects and sensitive to version differences. Include small examples that use Django APIs, update canonical catalogs and OpenSpec records, and cover discovery, CLI search and show, GUI browsing, and link lifecycle through existing code paths.

## Compatibility

The module remains independent of `coding-standards/python`. No runtime dependency or Django-specific CLI or GUI registration is required. Existing manifest discovery and static asset containment remain the integration points.
