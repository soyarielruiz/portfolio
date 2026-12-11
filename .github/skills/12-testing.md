---
name: testing
load: when-writing-tests-or-before-implementing-logic
---
# Testing — TDD Pragmatic Protocol

Tests are a seniority signal. Write the test BEFORE the implementation for logic and behavior. Do NOT test framework primitives or styling.

## 1. What gets a test (test-first)
- Pure logic in `../../src/data` and `src/shared/utils/`: tag filtering, CV-file resolution per toggle, date formatting, language dictionary lookup.
- Custom hooks: `useActiveToggle`, `useLanguage` (state transitions only).
- Behavior of feature components: ExperienceTimeline filtering, DownloadCVButton dynamic href, LanguageToggle EN/ES swap, ContactForm Zod validation.
- Zod schemas: valid + invalid payloads for the contact form.

## 2. What does NOT get a test (do not write these)
- shadcn/ui primitives (`src/shared/ui/*`): Button, Card, Badge, Input.
- Framer Motion animations, hover states, CSS/Tailwind classes.
- Snapshot tests of full pages (brittle, zero signal).
- Implementation details (do not assert internal state; assert rendered output and user-visible behavior).

## 3. TDD loop (enforce this order)
1. Write a failing test that encodes the expected behavior (RED).
2. Implement the minimum code to pass (GREEN).
3. Refactor while keeping green (REFACTOR).
   If asked to implement logic without a test, add the test first.

## 4. Conventions
- Unit/component: Vitest + React Testing Library. Files: `*.test.tsx` next to source.
- Query by role/label/text, never by CSS class or test-id unless unavoidable.
- No `any` in tests. Type mocks with the real schema types.
- E2E: Playwright. Files in `e2e/*.spec.ts`. Use `getByRole`, `getByText`.
- Every test name reads as a behavior: "shows only Fravega when AI toggle active".

## 5. Coverage target
- `../../src/data`, `src/shared/utils/`, `src/shared/hooks/`: aim for meaningful branch coverage (not 100% for its own sake).
- Do not chase coverage on UI-only files.

## 6. Rule
A logic/behavior change without a corresponding test is NOT done (see 07 gates).
