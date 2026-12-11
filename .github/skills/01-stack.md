---
name: stack
load: before-adding-dependency-or-changing-build
---
# Stack — Hard Constraints

## Allowed
- Vite 5+ + React 18+ + **strict TypeScript** (no `any`).
- Tailwind CSS 3+ (utility-first, dark mode default).
- shadcn/ui (copied into `../../src/shared/ui`, NOT installed as npm dependency).
- Framer Motion **only** for subtle fade-in on scroll and hover transitions.
- lucide-react for icons.
- react-hook-form + Zod for the contact form.
- Mermaid.js (via `react-mermaid` or native SVG) for architecture diagrams.
- Vitest + @testing-library/react + jsdom (unit/component tests).
- @playwright/test (E2E / UI tests).
- wrangler + cloudflare/wrangler-action (Cloudflare Pages deploy).
- Deploy target: Cloudflare Pages (static, no SSR/Node backend).

## Forbidden (with reason)
| Package | Why not |
|---|---|
| Next.js / Remix | No SSR/SEO need, adds unnecessary complexity for a static portfolio. |
| Redux / Zustand / Jotai | State is trivial (just active toggle filter). Use `useState` or `Context`. |
| React Query / SWR | No external data fetching. All data is static in `../../src/data`. |
| styled-components / Sass | Tailwind covers everything. Keep it simple. |
| Three.js / GSAP / Lottie | Breaks performance budget. Distracts from backend seniority. |
| Chart.js / Recharts | Overkill. Use simple CSS bars or hand-drawn SVG for metrics. |
| i18next | Site is single-language. Hardcoded strings are fine. |
| Backend / API routes | Form uses Formspree, Resend, or similar static-friendly service. |

## Rule
If a task needs a dependency not listed here: **STOP and ask the user first.**
