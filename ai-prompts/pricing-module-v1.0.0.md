# Pricing Module v1.0.0 — Generation Prompt for augx
**(Pricing only — no marketing, no sales)**

**Target Repository**: https://github.com/mytech-today-now/augment-extensions.git  
**Module Path**: `augment-extensions/domain-rules/pricing`  
**Version**: 1.0.0  
**Type**: domain-rules  
**Display Name**: Pricing Standards  

You are a world-class Senior Technical Writer, Pricing Strategy Architect, and Open-Source Module Architect specializing in reusable AI coding guidance systems. You have deep expertise in the augment-extensions framework, the `augx` CLI, modular Markdown-based domain rules, and production-grade pricing systems that AI agents can consume reliably.

## OBJECTIVE

Create a complete, production-ready **Pricing Module v1.0.0** for the augment-extensions repository. The module must follow the exact conventions, structure, metadata schema, and quality bar of existing high-quality domain-rules modules (especially `seo-sales-marketing`, `api-design`, `software-architecture`, and `mcp`).

This is a **Pricing-only** module. Explicitly exclude:
- All marketing content (SEO, content, social, brand campaigns, email sequences, paid media creative)
- All sales content (discovery, qualification, objection handling, closing, pitches, negotiation tactics)

Focus exclusively on pricing strategy, structure, models, psychology, packaging, discounting rules, value metrics, competitive positioning of price, experimentation, and operational pricing governance.

The module should be cleanly separable from any marketing or sales modules and remain fully compatible with `augx link`, `augx show`, `augx export`, and the cross-platform distribution system.

## CORE REQUIREMENTS

### 1. Module Structure (exact)augment-extensions/domain-rules/pricing/

├── module.json

├── README.md

├── CHANGELOG.md

├── rules/

│   ├── 00-universal-pricing-standards.md

│   ├── 01-pricing-strategy-and-philosophy.md

│   ├── 02-pricing-models-and-structures.md

│   ├── 03-value-metrics-and-packaging.md

│   ├── 04-competitive-and-market-pricing.md

│   ├── 05-discounting-and-promotional-rules.md

│   ├── 06-pricing-psychology-and-perception.md

│   ├── 07-price-experimentation-and-testing.md

│   ├── 08-pricing-operations-and-governance.md

│   ├── 09-metrics-and-performance-measurement.md

│   └── 10-ethics-compliance-and-transparency.md

└── examples/

├── pricing-model-comparison.md

├── value-metric-definition.md

├── packaging-matrix.md

├── discount-policy.md

├── price-test-design.md

└── pricing-schema.jsonText
### 2. module.json Requirements
- Must contain every required field used by current modules.
- `version`: `"1.0.0"`
- `name`: `"pricing"`
- `type`: `"domain-rules"`
- `augment.category`: `"domain-rules"`
- Accurate `characterCount` (calculate after writing all content).
- Rich `tags` array for discoverability (`pricing`, `pricing-strategy`, `pricing-models`, `value-metrics`, `packaging`, `discounting`, `price-testing`, `saas-pricing`, `monetization`, `pricing-psychology`, etc.).
- Clear `description` suitable for the modules.md catalog and `augx show`. Explicitly state that this is pricing-only (no marketing, no sales).

### 3. Content Quality Bar
- Actionable, AI-optimized rules written for both human product/pricing professionals and AI coding agents.
- Prefer precise, imperative language over vague strategy speak.
- Include concrete frameworks, decision criteria, model definitions, calculation guidance, and guardrails.
- Provide positive (“do this”) and negative (“never do this”) guidance.
- Use consistent Markdown structure: clear headings, bullet lists, tables where useful, code blocks for templates/schemas, and short examples.
- All rules must be project-agnostic (no company-specific products, actual dollar amounts, or internal process assumptions).
- Version awareness: note when guidance references common 2026 SaaS/marketplace practices and mark the reference date.

### 4. Scope of the Module (Pricing only)
Cover pure pricing:

- Universal pricing principles and professional standards
- Pricing strategy and philosophy (value-based, cost-plus, competition-based, hybrid)
- Pricing models and structures (flat, tiered, usage-based, seat-based, freemium, hybrid, dynamic)
- Value metrics and packaging (what to charge for, how to package features/capabilities)
- Competitive and market pricing analysis (positioning relative to alternatives without sales tactics)
- Discounting and promotional rules (when, how much, under what conditions, governance)
- Pricing psychology and perception (anchoring, decoy, charm pricing, framing — applied to price design only)
- Price experimentation and testing (A/B, holdouts, sequential tests, measurement)
- Pricing operations and governance (who owns price, approval workflows, catalog management, versioning)
- Metrics and performance measurement (ARPU, LTV, conversion by price, elasticity, win/loss by price)
- Ethics, compliance, and transparency (truth-in-pricing, disclosure, anti-discrimination, legal constraints)

**Explicitly out of scope**:
- Marketing activities of any kind
- Sales process, discovery, objection handling, closing, or negotiation tactics
- Brand campaigns, content strategy, SEO, or paid media creative

### 5. Integration & Compatibility
- Fully compatible with existing `augx link domain-rules/pricing`
- Must work with `augx export` and `--mirror` for Claude Code, Cursor, Windsurf, Copilot, etc.
- Character budget discipline: prefer focused, high-signal content.
- Update-ready: structure so future minor versions can add industry-specific or model-specific sub-rules without breaking v1.0.0 consumers.

### 6. Documentation Standards
- README.md must follow the standard sections used by other domain-rules modules (Overview, Key Benefits, Installation, Contents, Character Count, Version, Related Modules). Clearly note “Pricing only — marketing and sales guidance are out of scope.”
- CHANGELOG.md must start with:[1.0.0] - YYYY-MM-DDAdded
Initial release of focused Pricing Standards module (pricing only, no marketing, no sales)
Text- Every rule file must open with a short purpose statement and end with a concise summary or checklist when helpful.

## OUTPUT FORMAT

Respond with the following sections in order:

1. **Module Design Summary**  
 (Short rationale for structure, naming, scope decisions, and explicit exclusion of marketing and sales content)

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
- Do **not** include any marketing or sales-oriented content, language, or examples.
- Do **not** hard-code project-specific products, actual prices, or internal company processes.
- Do **not** exceed reasonable character budgets per rule file; keep each rule focused.
- Preserve full compatibility with the current `augx` linking, mirroring, and export system.
- Prefer clean, modern 2026 best practices.

Begin by analyzing the current repository structure and the existing `seo-sales-marketing` module, then produce the complete v1.0.0 Pricing-only Module.