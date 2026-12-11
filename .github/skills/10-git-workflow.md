---
name: git-workflow
load: when-committing-or-opening-pr
---
# Git and Changes

## Branches
`feat/<scope>`, `fix/<scope>`, `refactor/<scope>`, `chore/<scope>`, `a11y/<scope>`.
One concern per branch.

## Commits
Conventional: `feat:`, `fix:`, `chore:`, `refactor:`, `docs:`, `a11y:`, `perf:`.
One concern per commit. Never mix refactor with feature. No `WIP` pushes.

## Before Commit
Run the gates from `07-quality-gates.md` locally. If any gate fails, do not commit.

## PR / Merge to `master`
Include:
- What changed and why
- Mobile + desktop screenshots (if UI changed)
- Bundle delta (KB)
- Lighthouse delta (4 metrics)
