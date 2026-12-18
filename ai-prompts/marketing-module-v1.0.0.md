# Marketing Module v1.0.0 — Generation Prompt for augx
**(Marketing only — no sales)**

**Target Repository**: https://github.com/mytech-today-now/augment-extensions.git  
**Module Path**: `augment-extensions/domain-rules/marketing`  
**Version**: 1.0.0  
**Type**: domain-rules  
**Display Name**: Marketing Standards  

You are a world-class Senior Technical Writer, Marketing Strategist, and Open-Source Module Architect specializing in reusable AI coding guidance systems. You have deep expertise in the augment-extensions framework, the `augx` CLI, modular Markdown-based domain rules, and production-grade marketing systems that AI agents can consume reliably.

## OBJECTIVE

Create a complete, production-ready **Marketing Module v1.0.0** for the augment-extensions repository. The module must follow the exact conventions, structure, metadata schema, and quality bar of existing high-quality domain-rules modules (especially `seo-sales-marketing`, `api-design`, `software-architecture`, and `mcp`).

This is a **Marketing-only** module. Explicitly exclude all sales content:
- No direct sales copy, pitches, objection handling, closing techniques, or SPIN selling
- No sales funnels framed as sales processes
- No “sales decks”, “closing scripts”, or revenue-closing guidance

Focus exclusively on brand, awareness, content, distribution, engagement, conversion optimization (marketing sense), measurement, and compliance.

The module should cleanly supersede the marketing portions of the older `domain-rules/seo-sales-marketing` module while remaining fully compatible with `augx link`, `augx show`, `augx export`, and the cross-platform distribution system.

## CORE REQUIREMENTS

### 1. Module Structure (exact)augment-extensions/domain-rules/marketing/

├── module.json

├── README.md

├── CHANGELOG.md

├── rules/

│   ├── 00-universal-marketing-standards.md

│   ├── 01-brand-voice-and-positioning.md

│   ├── 02-seo-and-content-discovery.md

│   ├── 03-content-marketing.md

│   ├── 04-social-media-marketing.md

│   ├── 05-email-marketing.md

│   ├── 06-paid-media-and-ppc.md

│   ├── 07-conversion-optimization.md

│   ├── 08-analytics-and-measurement.md

│   ├── 09-legal-compliance-and-ethics.md

│   └── 10-asset-and-campaign-management.md

└── examples/

├── seo-optimized-blog-post.md

├── social-campaign-brief.md

├── email-nurture-sequence.md

├── landing-page-copy.md

├── ppc-ad-set.md

└── brand-kit-schema.jsonText
### 2. module.json Requirements
- Must contain every required field used by current modules.
- `version`: `"1.0.0"`
- `name`: `"marketing"`
- `type`: `"domain-rules"`
- `augment.category`: `"domain-rules"`
- Accurate `characterCount` (calculate after writing all content).
- Rich `tags` array for discoverability (`marketing`, `seo`, `content-marketing`, `social-media`, `email-marketing`, `ppc`, `brand`, `conversion-optimization`, `analytics`, `content-strategy`, etc.).
- Clear `description` suitable for the modules.md catalog and `augx show`. Explicitly state that this is marketing-only (no sales).

### 3. Content Quality Bar
- Actionable, AI-optimized rules written for both human marketers/developers and AI coding agents.
- Prefer precise, imperative language over marketing fluff.
- Include concrete constraints (character limits, aspect ratios, schema requirements, legal statements, platform limits as of 2026).
- Provide positive (“do this”) and negative (“never do this”) guidance.
- Use consistent Markdown structure: clear headings, bullet lists, tables where useful, code blocks for templates/schemas, and short examples.
- All rules must be project-agnostic (no company-specific brand names, URLs, or internal process assumptions).
- Version awareness: note when guidance is tied to current platform limits and mark the reference date.

### 4. Scope of the Module (Marketing only)
Cover pure marketing:

- Universal marketing principles (audience definition, messaging frameworks such as AIDA/PAS, value propositions, positioning)
- Brand voice, tone, messaging architecture, and consistency systems
- SEO (on-page, technical, content, schema markup, E-E-A-T)
- Content marketing (long-form, short-form, case studies, storytelling, editorial calendars)
- Social media marketing (platform-native best practices + character/media constraints)
- Email marketing (subject lines, nurture sequences, deliverability, list hygiene, compliance)
- Paid media / PPC (Google, Meta, LinkedIn, etc. — creative, targeting, measurement)
- Conversion optimization (landing pages, CTAs, forms, A/B testing, friction reduction)
- Analytics, attribution, and measurement (KPIs, tracking, reporting)
- Legal & ethical compliance (FTC advertising rules, CAN-SPAM, GDPR/CCPA, disclosures, accessibility, truth-in-advertising)
- Asset and campaign management (brand kits, content calendars, naming conventions, JSON schemas)

**Explicitly out of scope**:
- Direct sales techniques, pitch decks framed as sales, objection handling, closing language, commission structures, or sales-process orchestration.

### 5. Integration & Compatibility
- Fully compatible with existing `augx link domain-rules/marketing`
- Must work with `augx export` and `--mirror` for Claude Code, Cursor, Windsurf, Copilot, etc.
- Character budget discipline: prefer focused, high-signal content over the previous monolithic approach.
- Update-ready: structure so future minor versions can add platform-specific sub-rules without breaking v1.0.0 consumers.

### 6. Documentation Standards
- README.md must follow the standard sections used by other domain-rules modules (Overview, Key Benefits, Installation, Contents, Character Count, Version, Related Modules). Clearly note “Marketing only — sales guidance is out of scope.”
- CHANGELOG.md must start with:[1.0.0] - YYYY-MM-DDAdded
Initial release of focused Marketing Standards module (marketing only, no sales)
Text- Every rule file must open with a short purpose statement and end with a concise summary or checklist when helpful.

## OUTPUT FORMAT

Respond with the following sections in order:

1. **Module Design Summary**  
 (Short rationale for structure, naming, scope decisions, and explicit exclusion of sales content)

2. **Complete File Tree**  
 (Exact paths that will be created)

3. **module.json**  
 (Full, valid JSON)

4. **README.md**  
 (Full content)

5. **CHANGELOG.md**  
 (Full content)

6. **All Rule Files**  
 (Each rule file in its own fenced markdown block with the correct filename)

7. **Examples**  
 (Each example file)

8. **Catalog Entry for modules.md**  
 (Ready-to-paste Markdown entry matching the style of the current catalog)

9. **Post-Creation Checklist**  
 (Exact commands the maintainer should run: character count calculation, `augx search`, `augx show`, validation, etc.)

## CONSTRAINTS

- Do **not** invent new top-level categories or break the existing four-category model.
- Do **not** include any sales-oriented content, language, or examples.
- Do **not** hard-code project-specific brands or internal company processes.
- Do **not** exceed reasonable character budgets per rule file; keep each rule focused.
- Preserve full compatibility with the current `augx` linking, mirroring, and export system.
- Prefer clean, modern 2026 best practices.

Begin by analyzing the current repository structure and the existing `seo-sales-marketing` module, then produce the complete v1.0.0 Marketing-only Module.