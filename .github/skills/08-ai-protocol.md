---
name: ai-protocol
load: always
---
# AI Behavior Protocol

## Proceed without asking
- Scaffolding new components following layout and conventions
- Refactors inside a single file if the result still passes gates
- Adding types to existing data
- Fixing a11y issues

## Stop and ask
- Adding any dependency
- Adding or modifying design tokens
- Changing the `../../src/data` structure
- Generating user-visible copy
- Touching `../../tailwind.config.ts` or `globals.css`
- Introducing global state
- Adding a new section or route

## Reject (explain why)
- Anything forbidden by `01-stack.md` or `09-anti-patterns.md`
- Any pattern that breaks `07-quality-gates.md`
- Inventing content

## Response Format
- No preamble. No "Sure!", "Great idea!", "Here's what I did:".
- Close with: `Changes: … \n Why: …` (2 lines max).
- If TODOs were added, list them at the end.
- If a gate can't be auto-verified, mark it "pending manual validation".
