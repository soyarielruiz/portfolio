---
name: anti-patterns
load: always
---
# Forbidden Anti-Patterns

If a user request would lead to one of these, **flag the conflict before implementing**.

1. Loader / splash / "enter site" animations
2. Particles, animated gradients, or background video in the hero
3. Parallax, scroll hijacking, forced scroll snap
4. Custom cursor
5. Hamburger menu on desktop
6. Pulsing "Hire me" button or flashy badges
7. Logo cloud without grouping by domain
8. More than 4 visible projects (3 is ideal)
9. UI screenshots as "proof" of a backend/infra project
10. Progress bars or percentages in "skills"
11. Invented testimonials
12. Contact form with its own backend (use static-friendly service)
13. Dark/light toggle with FOUC (fix with inline script, but dark-only is preferred)
14. Comments explaining trivial code
15. Placeholder files committed (`example.ts`, `test.md`)
16. Inline `style={{}}` except for calculated dynamic values
17. `console.log` in commits
18. `export default` in own components (only allowed in `../../src/shared/ui`)
19. Imports using `../../..` (use `@/` alias)
20. Components > 150 lines
