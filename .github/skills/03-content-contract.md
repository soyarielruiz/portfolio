---
name: content-contract
load: when-editing-src-data-or-touching-content
---
# Content Contract & Domain Toggles

**Content is human-authored.** The AI never invents copy, projects, metrics, or experience. If a datum is missing, leave `TODO:` visible and warn.

## 1. Unified Timeline & Tagging System
All content lives in `src/data/*.ts`. Each experience card MUST have an array of tags. The UI filters based on the active toggle.

**Allowed Tags (Exact Match):**
- `[Platform]`: Infra, CI/CD, Migrations, AWS, Serverless, DevOps.
- `[AI/Agentic]`: Copilot, BMAD, MCP servers, AI-driven triage.
- `[Product/Ecommerce]`: A/B testing, Split.io, Payment gateways, Checkout, CRO, Magento/Shopify.
- `[Leadership]`: Mentoring, Scaling teams, ADR ownership, Scrum Master.

## 2. Verified Facts (Locked — sourced from owner's CVs)
Use ONLY these metrics. Never embellish. (English default, Spanish mapped in i18n).

- **Frávega Tech (Feb 2025 – Sep 2026)**: Tags: `[Platform]`, `[AI/Agentic]`, `[Leadership]`. Metrics: "Reduced 25-point sprint to <1 week (Copilot+BMAD+MCP)", "Incidents: 1-2/day → 1-2/month", "Dispatch ops: 2x8h shifts → 2h total".
- **Toolbox (Jun 2023 – Jan 2025)**: Tags: `[Product/Ecommerce]`, `[Platform]`. Metrics: "Scaled 0 to 4 production clients (Universal+)", "Reduced payment failures by ~40%".
- **Eventbrite (Aug 2021 – Jun 2023)**: Tags: `[Platform]`, `[Product/Ecommerce]`, `[Leadership]`. Metrics: "15M newsletters/day", "Scaled team 1 → 4 engineers (3x throughput)", "A/B testing with Split.io".
- **Mercado Libre (Nov 2019 – Jul 2021)**: Tags: `[Platform]`, `[Product/Ecommerce]`, `[Leadership]`. Metrics: "3.6K+ req/s checkout (4 LATAM markets)", "Saved ~$1M USD/week in observability (2.5PB → 0.4GB)".
- **VN Studios / Easytech / UBA / Alkemy**: Condensed to 1-2 lines max. Expand ONLY if `[Ecommerce]` or `[Leadership]` toggle is active.

## 3. Dynamic CV Download (Client-Side Only)
The "Download CV" button MUST change its target file based on the active toggle state (React `useState`). No backend required.
Mapping:
- Default / `[Platform]` active → `/CV_Ariel_Ruiz_Infra.pdf`
- `[Product/Ecommerce]` active → `/Ariel_Ruiz_SSE_Ecommerce.pdf`
- `[AI/Agentic]` active → `/Ariel_Ruiz_Resume_SE.pdf`
- `[Leadership]` active → `/Ariel_Ruiz_SSE_Product.pdf`

## 4. Schemas
- `Experience`: `{ company, role, start, end, tags: string[], highlights: string[] }`. Max 3 highlights, each ≤ 140 chars with a concrete outcome.
- `Project`: Requires `decisions` (1-3 items, each ≤ 200 chars **and must include a measurable outcome**). A project without a measurable decision is not published.
