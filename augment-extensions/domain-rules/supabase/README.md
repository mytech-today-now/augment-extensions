# Supabase Guidance

## Overview

Project-agnostic guidance for Supabase platform architecture, authentication, authorization, Storage, Realtime, Edge Functions, and safe development workflows. This module explains where Supabase-managed services add behavior around PostgreSQL and where general database, SQL, or security guidance applies.

This is static guidance. Linking or browsing the module does not connect to, configure, authenticate with, or change a Supabase project. The CLI and GUI display the module as text and never execute its examples.

## Contents

- Nine rules cover platform boundaries, local development and migrations, Auth and JWT claims, Data API grants and row security, runtime trust and key handling, Storage, Realtime, Edge Functions, testing, observability, and compatibility.
- Static examples include row policies, client trust boundaries, an Edge Function handler outline, a test plan, and a release review checklist.
- Official Supabase and PostgreSQL references are listed in sources.md. They were checked on 2026-12-24.

## Installation

From a project with Augx installed, discover and inspect the module:

```bash
augx search Supabase
augx show domain-rules/supabase
augx validate domain-rules/supabase
```

Link it into the current project when its guidance is relevant:

```bash
augx link domain-rules/supabase
augx list --linked
```

These commands update only the consuming project's Augx configuration. They do not call Supabase.

## Usage

Open augx gui and choose the generic module search or browse flow to read its README, rules, and examples. The GUI treats all module assets as static text. Linking adds guidance to the consuming project's Augx configuration; it does not call Supabase.

## Scope and Boundaries

This module does not choose an application framework, client library, deployment topology, authorization model, or migration policy. Treat the consuming project's configured service versions and project settings as authoritative. Check official documentation again before adopting a version-sensitive feature or changing a hosted project.

Use domain-rules/postgresql for engine-specific design and operational behavior, coding-standards/sql for cross-dialect SQL practices, domain-rules/database for general database design, and domain-rules/security for broader security architecture. Supabase documentation remains authoritative for platform-specific services, API keys, CLI behavior, and plan or feature limits.

## Character Count

The verified recursive character count is 45,061 characters.
