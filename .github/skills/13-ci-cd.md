---
name: ci-cd
load: when-touching-workflows-or-deploying
---
# CI/CD — GitHub Actions + Cloudflare Pages

The portfolio's own pipeline is part of the portfolio. It must fail loudly on any quality gate and deploy only from `master` after green.

## 1. Two workflows
- `../workflows/ci.yml` → runs on every PR and push to `master`:
  install → `tsc --noEmit` → `eslint` → `vitest run` → `vite build` → bundle-budget check → Playwright E2E (against `vite preview`).
- `../workflows/deploy.yml` → runs ONLY on push to `master`, gated on `ci.yml` success via `needs:`. Deploys `dist/` to Cloudflare Pages with `wrangler`.

## 2. Bundle budget gate (hard)
After `vite build`, assert: initial JS gzip < 180 KB, CSS gzip < 30 KB, no image > 200 KB. Fail the job if exceeded. (size-limit or a node check script.)

## 3. Cloudflare Pages deploy
- Action: `cloudflare/wrangler-action` (or `wrangler pages deploy dist`).
- Secrets required: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`.
- Project name: `portfolio` (or repo name). Production branch = `master`.
- No backend, no functions: static `../../dist` only.

## 4. Lighthouse
- Run `treosh/lighthouse-ci-action` on the preview build in `ci.yml`.
- Thresholds: Performance >= 90, Accessibility >= 95 (mobile).
- If action can't run headless in CI, mark "pending manual validation".

## 5. Secrets & safety
- Never commit tokens. Only reference `${{ secrets.* }}`.
- No `console.log` of env vars in workflows.

## 6. Rule
Never push a deploy workflow that can run without CI passing first.
