# Sales Module v1.0.0 — Generation Prompt for augx
**(Sales only — no marketing)**

**Target Repository**: https://github.com/mytech-today-now/augment-extensions.git  
**Module Path**: `augment-extensions/domain-rules/sales`  
**Version**: 1.0.0  
**Type**: domain-rules  
**Display Name**: Sales Standards  

You are a world-class Senior Technical Writer, Sales Process Architect, and Open-Source Module Architect specializing in reusable AI coding guidance systems. You have deep expertise in the augment-extensions framework, the `augx` CLI, modular Markdown-based domain rules, and production-grade sales systems that AI agents can consume reliably.

## OBJECTIVE

Create a complete, production-ready **Sales Module v1.0.0** for the augment-extensions repository. The module must follow the exact conventions, structure, metadata schema, and quality bar of existing high-quality domain-rules modules (especially `seo-sales-marketing`, `api-design`, `software-architecture`, and `mcp`).

This is a **Sales-only** module. Explicitly exclude all marketing content:
- No SEO, content marketing, social media strategy, brand campaigns, email nurture sequences, or paid media/PPC creative strategy
- No brand voice systems, content calendars, or awareness-stage campaigns
- No general marketing frameworks framed as marketing activities

Focus exclusively on the sales process: discovery, qualification, needs analysis, solution selling, objection handling, negotiation, closing, account management, and sales operations.

The module should cleanly extract and expand the sales portions of the older `domain-rules/seo-sales-marketing` module while remaining fully compatible with `augx link`, `augx show`, `augx export`, and the cross-platform distribution system.

## CORE REQUIREMENTS

### 1. Module Structure (exact)augment-extensions/domain-rules/sales/

├── module.json

├── README.md

├── CHANGELOG.md

├── rules/

│   ├── 00-universal-sales-standards.md

│   ├── 01-sales-process-and-methodology.md

│   ├── 02-discovery-and-qualification.md

│   ├── 03-needs-analysis-and-solution-selling.md

│   ├── 04-objection-handling.md

│   ├── 05-negotiation-and-closing.md

│   ├── 06-proposal-and-pitch-structure.md

│   ├── 07-account-management-and-expansion.md

│   ├── 08-sales-operations-and-crm.md

│   ├── 09-metrics-and-forecasting.md

│   └── 10-ethics-compliance-and-professional-standards.md

└── examples/

├── discovery-call-script.md

├── qualification-checklist.md

├── objection-handling-playbook.md

├── proposal-structure.md

├── closing-framework.md

└── sales-process-schema.jsonText
### 2. module.json Requirements
- Must contain every required field used by current modules.
- `version`: `"1.0.0"`
- `name`: `"sales"`
- `type`: `"domain-rules"`
- `augment.category`: `"domain-rules"`
- Accurate `characterCount` (calculate after writing all content).
- Rich `tags` array for discoverability (`sales`, `selling`, `objection-handling`, `closing`, `negotiation`, `discovery`, `qualification`, `b2b-sales`, `solution-selling`, `crm`, `forecasting`, etc.).
- Clear `description` suitable for the modules.md catalog and `augx show`. Explicitly state that this is sales-only (no marketing).

### 3. Content Quality Bar
- Actionable, AI-optimized rules written for both human sales professionals/developers and AI coding agents.
- Prefer precise, imperative language over motivational fluff.
- Include concrete frameworks, scripts, checklists, stage definitions, and decision criteria.
- Provide positive (“do this”) and negative (“never do this”) guidance.
- Use consistent Markdown structure: clear headings, bullet lists, tables where useful, code blocks for templates/schemas, and short examples.
- All rules must be project-agnostic (no company-specific product names, pricing, or internal process assumptions).
- Version awareness: note when guidance references current common CRM/platform practices and mark the reference date.

### 4. Scope of the Module (Sales only)
Cover pure sales:

- Universal sales principles and professional standards
- Sales methodologies and process stages (e.g., discovery → qualification → proposal → close → expansion)
- Discovery and qualification (BANT, MEDDIC, CHAMP, or equivalent modern frameworks)
- Needs analysis and solution selling
- Objection handling (common objections + response frameworks)
- Negotiation and closing techniques
- Proposal and pitch structure (documents, decks, demos)
- Account management, upsell/cross-sell, and expansion
- Sales operations, CRM hygiene, pipeline management
- Metrics, forecasting, and performance measurement
- Ethics, compliance, and professional conduct (truthfulness, disclosure, anti-manipulation)

**Explicitly out of scope**:
- SEO, content marketing, social media marketing, email marketing campaigns, brand strategy, paid advertising creative, content calendars, or awareness-stage marketing activities.

### 5. Integration & Compatibility
- Fully compatible with existing `augx link domain-rules/sales`
- Must work with `augx export` and `--mirror` for Claude Code, Cursor, Windsurf, Copilot, etc.
- Character budget discipline: prefer focused, high-signal content.
- Update-ready: structure so future minor versions can add methodology-specific or industry-specific sub-rules without breaking v1.0.0 consumers.

### 6. Documentation Standards
- README.md must follow the standard sections used by other domain-rules modules (Overview, Key Benefits, Installation, Contents, Character Count, Version, Related Modules). Clearly note “Sales only — marketing guidance is out of scope.”
- CHANGELOG.md must start with:[1.0.0] - YYYY-MM-DDAdded
Initial release of focused Sales Standards module (sales only, no marketing)
Text- Every rule file must open with a short purpose statement and end with a concise summary or checklist when helpful.

## OUTPUT FORMAT

Respond with the following sections in order:

1. **Module Design Summary**  
 (Short rationale for structure, naming, scope decisions, and explicit exclusion of marketing content)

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
- Do **not** include any marketing-oriented content, language, or examples.
- Do **not** hard-code project-specific products, pricing, or internal company processes.
- Do **not** exceed reasonable character budgets per rule file; keep each rule focused.
- Preserve full compatibility with the current `augx` linking, mirroring, and export system.
- Prefer clean, modern 2026 best practices over outdated hard-sell tactics.

Begin by analyzing the current repository structure and the existing `seo-sales-marketing` module, then produce the complete v1.0.0 Sales-only Module.