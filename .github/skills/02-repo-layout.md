---
name: repo-layout
load: when-creating-or-moving-files
---
# Repository Layout

Organize by feature/domain, NOT by file type.

```text
/
├── .github/
│   └── skills/            # All AI harness instructions
├── public/
│   ├── CV_Ariel_Ruiz_Infra.pdf
│   ├── Ariel_Ruiz_SSE_Ecommerce.pdf
│   ├── Ariel_Ruiz_Resume_SE.pdf
│   ├── Ariel_Ruiz_SSE_Product.pdf
│   └── diagrams/          # Abstracted SVG/Mermaid diagrams
├── src/
│   ├── data/              # Single source of truth (experience.ts, projects.ts, i18n.ts)
│   ├── features/          # Domain-driven slices (e.g., experience, stack, contact)
│   ├── shared/
│   │   ├── ui/            # shadcn components (Button, Card, Badge) - copied, not npm
│   │   ├── hooks/         # Custom hooks (e.g., useActiveToggle, useLanguage)
│   │   └── utils/         # Pure functions (e.g., cn, formatDates)
│   ├── App.tsx
│   └── main.tsx
├── tailwind.config.ts
├── vite.config.ts
└── package.json
```

## Rules

- src/data/ contains ONLY data, types, and i18n dictionaries. No React components.
- src/features/ contains components, hooks, and logic specific to that domain.
- Absolute imports only via @/ alias (e.g., @/features/experience/ExperienceCard).
