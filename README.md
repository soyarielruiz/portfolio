# Ariel Ruiz — Senior Backend & Platform Engineer

[LinkedIn](https://linkedin.com/in/ariel-ruiz) · [GitHub](https://github.com/soyarielruiz) · [Email](mailto:soyarielruiz@gmail.com)

Portfolio + AI harness. Live: https://arielruiz.dev (placeholder until domain)

## What this repo is

A static portfolio built to demonstrate systems thinking, not design flair. It doubles as an artifact of engineering process: a modular AI harness, pragmatic TDD, and a CI/CD pipeline that fails on any quality gate.

## Who this is for

Tech leads and SRE/platform recruiters scanning for seniority signals: measurable outcomes, architecture decisions, and a pipeline that cannot deploy a broken build.

## Architecture: the AI harness

The repo ships a 14-file skill harness in `.github/skills/`, routed by `.github/copilot-instructions.md`. Each skill loads only when relevant (stack, design tokens, content contract, testing, CI/CD, diagram confidentiality). The harness enforces:

- No invented metrics. Every claim maps to a verified CV fact.
- Confidentiality guardrails on architecture diagrams (no internal tool names).
- A hard bundle budget (initial JS < 180 KB gzip, CSS < 30 KB).
- TDD-first for logic and behavior; no tests for framework primitives.

## Stack

Vite 6, React 18, strict TypeScript, Tailwind CSS, Vitest + React Testing Library, Playwright, Cloudflare Pages. No SSR, no backend, no global state.

## Testing strategy (pragmatic TDD)

Test-first for pure logic (tag filtering, CV resolution per toggle+language), custom hooks, and component behavior (timeline filtering, dynamic CV href, language toggle, form validation). No snapshot tests, no styling tests. The value is regression safety on the toggle/CV logic, not coverage theater.

## CI/CD

Two GitHub Actions workflows:

- `ci.yml` — lint, typecheck, unit + component tests, build, bundle budget check, Playwright E2E, Lighthouse (Perf ≥ 90, A11y ≥ 95).
- `deploy.yml` — gated on `ci.yml` via `needs`, deploys `dist/` to Cloudflare Pages with `wrangler`. Production branch: `master`.

Merge strategy: Squash and Merge.

## Dynamic CV download

The "Download CV" button resolves a PDF from `src/data/utils.ts` based on the active domain toggle and language. Five toggles × two languages map to CVs in `public/`. No backend; client-side only.

## Local development

```sh
npm install
npm run dev
npm run verify    # tsc + eslint + vitest + build
```

The contact form submits directly to Web3Forms using a public client-side access key. Configure allowed domains and Turnstile spam protection before deployment; Turnstile is not currently integrated into the form.

## License

MIT. See [LICENSE](LICENSE).
