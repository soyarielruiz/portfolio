---
name: quality-gates
load: when-closing-a-change
---
# Definition of Done

A change is **not done** until all of these pass. If the AI cannot verify a gate, list it as "pending manual validation".

## Build & Types
- [ ] `tsc --noEmit` clean, no new `any`
- [ ] `eslint` clean, no new warnings
- [ ] `vite build` clean, no bundle warnings

## Bundle (Hard Budget for Cloudflare Pages)
- [ ] Initial JS gzip **< 180 KB**
- [ ] CSS gzip **< 30 KB**
- [ ] No image > 200 KB (diagrams are SVG)
- [ ] No absolute paths (use relative or `import.meta.env.BASE_URL`)

## Performance
- [ ] Lighthouse Performance ≥ 90 (mobile)
- [ ] Lighthouse Accessibility ≥ 95
- [ ] LCP < 1.5s on Slow 4G
- [ ] No perceptible CLS (font-display swap + explicit dimensions)

## Responsive & A11y
- [ ] Looks right at 375 / 768 / 1280
- [ ] No horizontal scroll at any breakpoint
- [ ] Body ≥ 15px at 375
- [ ] Mobile viewport verified: no horizontal scroll, touch targets ≥ 44x44px, text readable without zoom.
- [ ] Everything reachable via keyboard, focus visible on every interactive

## Content
- [ ] Zero `TODO:` in production build
- [ ] Zero copy generated without human approval
