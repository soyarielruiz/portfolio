---
name: component-conventions
load: when-creating-or-modifying-components
---
# Component Conventions

## Files
- One component per file. Filename = export name (`PascalCase.tsx`).
- Data/utils: `kebab-case.ts`.
- **Named exports** in own files. `default` export ONLY in `../../src/shared/ui` (shadcn).
- Path alias `@/` → `../../src`.
- Import order: react → external → `@/` internal → relative → types.

## Size and State
- **Max 150 lines per component.** Split if over.
- **Global state: forbidden.** If it feels necessary, the component is wrong.
- No `useEffect` for derivable logic. No premature `useMemo`/`useCallback`.

## Types
- **No `any`. No `as unknown as X`. No `@ts-ignore`.** Fix the type.
- Props typed with `type`, not `interface` (consistency).

## Accessibility (Mandatory Defaults)
- Interactives are `<button>` or `<a>`, never `<div onClick>`.
- Inputs paired with `<label htmlFor>`.
- `:focus-visible` with accent outline. Never `outline: none` without replacement.
- `alt` required on `<img>`. `role="img"` + `aria-label` on informative SVGs.
- Contrast AA (4.5:1 text, 3:1 UI) verified whenever color is added.
- Tab order follows logical reading order.
