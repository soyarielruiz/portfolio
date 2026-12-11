---
name: copy-voice
load: when-writing-any-visible-text
---
# Copy and Voice

**The AI does not generate copy.** If a request involves user-visible text, return `TODO: copy pending` and wait. Applies to: headlines, summaries, microcopy, error messages, placeholders.

## Allowed Tone
Direct. Technical. First person (or implied first person). Past-tense verbs with concrete outcomes ("reduced", "migrated", "eliminated", "scaled"), NOT adjectives ("expert in", "leader in", "passionate about").

## Banned Phrases (Reject the change if they appear)
`passionate`, `rockstar`, `ninja`, `guru`, `wizard`, `10x`, `problem solver`, `seamlessly`, `leverage`, `synergy`, `cutting-edge`, `revolutionize`, `empower`, `disrupt`, `innovative`, `world-class`, `best-in-class`, `full-stack`, `code artisan`.
*Reason:* These are corporate buzzwords that signal juniority or fluff. Senior engineers let metrics and architecture decisions speak for themselves.

## Emojis
Only inside lucide icons. **Never in prose.**
