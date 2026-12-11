---
name: design-system
load: when-touching-styles-tokens-or-tailwind-config
---
# Design System — Locked Tokens

**Do not invent tokens. If one is needed, ask first.**

## Colors (CSS vars in `globals.css`)
| Token | Value | Use |
|---|---|---|
| `--bg` | `#0a0a0a` | background (dark mode default) |
| `--bg-subtle` | `#121212` | cards, hover |
| `--border` | `#262626` | borders |
| `--text` | `#e5e5e5` | primary text |
| `--text-muted` | `#a3a3a3` | metadata, secondary text |
| `--accent` | `#22c55e` | links, focus, active toggles |
| `--accent-muted` | `#16a34a` | accent hover |
| `--danger` | `#ef4444` | form errors only |

## Typography
- UI: `Inter` (variable). Mono: `JetBrains Mono` (tags, dates, code snippets).
- Scale: display 48–64 / h1 32 / h2 24 / h3 18 / body 15–16 / small 13 / mono 13.
- Body line-height 1.6. Headings 1.2. Max 2 weights per view (400 + 600).

## Spacing & Radius
- Tailwind standard scale (multiples of 4). No arbitrary `p-[13px]`.
- Radius: `md` = 8px (cards), `pill` = 9999px (tags). Nothing in between.

## Motion
- Micro (hover, focus): 150ms ease-out.
- Fade on scroll: 300ms, once per element.
- `prefers-reduced-motion: reduce` → disable everything. Not optional.

## Mobile-First Approach
- All base styles MUST be designed for mobile (375px+).
- Use `md:` (768px) and `lg:` (1024px) breakpoints to scale up layouts.
- Touch targets for interactives MUST be ≥ 44x44px.
