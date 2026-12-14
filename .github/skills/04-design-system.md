---
name: design-system
load: when-touching-styles-tokens-or-tailwind-config
---
# Design System — Locked Tokens

**Do not invent tokens. If one is needed, ask first.**

## Colors (CSS vars in `globals.css`)
| Token | Value | Use |
|---|---|---|
| `--bg` | `#0b0f0e` | background (near-black, subtle green tint; NOT pure #000) |
| `--bg-card` | `#121614` | cards, sticky header |
| `--bg-subtle` | `#161b18` | hover surfaces, nested panels |
| `--border` | `#243b32` | card borders (subtle green-tinted) |
| `--border-strong` | `#2f4a3d` | card hover border |
| `--text` | `#e5e7eb` | primary text |
| `--text-muted` | `#9ca3af` | metadata, dates, secondary text |
| `--accent` | `#4ade80` | SPARINGLY: metric numbers, link hover, card hover border, bullet markers |
| `--accent-soft` | `#86efac` | accent hover state |
| `--danger` | `#ef4444` | form errors only |

**Accent discipline:** `--accent` is never used for paragraphs, section titles,
or large text blocks. If a new use for the accent is proposed, ask first.

## Typography
- UI: `Inter` (variable). Mono: `JetBrains Mono` (tags, dates, metrics, code-like accents).
- Scale: h1 `clamp(2rem, 6vw, 4rem)` / h2 24–28 / h3 18 / body 17 / small 14 / mono 13.
- Body line-height 1.65. Headings 1.2. Max 2 weights per view (400 + 600).

## Layout
- Central container: `max-w-[960px] mx-auto px-6`. Full-bleed text lines are forbidden.
- Cards: `rounded-xl` (12px), `p-8` desktop / `p-5` mobile, `gap-8` between cards.
- Sections: `py-20` desktop / `py-12` mobile.

## Spacing & Radius
- Tailwind standard scale (multiples of 4). No arbitrary `p-[13px]`.
- Radius: `xl` = 12px (cards), `pill` = 9999px (tags). Nothing in between.

## Motion
- Micro (hover, focus): 200ms ease-out.
- Card hover: `translateY(-2px)` + subtle emerald-tinted shadow.
- Fade on scroll: 300ms ease-out, once per element (IntersectionObserver, no libs).
- `prefers-reduced-motion: reduce` → disable everything. Not optional.

## Mobile-First Approach
- All base styles MUST be designed for mobile (375px+).
- Use `md:` (768px) and `lg:` (1024px) breakpoints to scale up layouts.
- Metrics grid: 3 cols only at `md:`+, single column below.
- Filter tabs: horizontal scroll on mobile, hidden scrollbar.
- Diagram: hidden behind a toggle on mobile, vertical layout when expanded.
- Touch targets for interactives MUST be ≥ 44x44px.
- No horizontal overflow anywhere, at any breakpoint.
