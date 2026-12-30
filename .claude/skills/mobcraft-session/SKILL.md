---
name: mobcraft-session
description: How to run any MobCraft design session in this wiki. Use at the start of every session in this repository, and whenever someone shares ideas, notes, a recording or comments about MobCraft.
---

# MobCraft session

The rules live in the wiki itself, so the whole team shares one copy:

1. Read `src/content/runbook.md` (the AI runbook) in full and follow it.
2. Then read `src/content/questions.md` and the latest entry in `src/sources.js` (open its page in `src/content/`).

The short version, in case you only remember this:

- Log what people say word for word first, in the current chat page or a new meeting page, and add it to `src/sources.js`.
- Mark every claim: `[kaif]` / `[aditya]` / `[samarth]` for a person's idea that isn't final, `[bot]` for anything Claude came up with, `[locked]` only when a person says it's decided.
- Sort each point into settled, not sure yet, or open question. Open questions go on the Open questions page. Push on what looks settled by asking to lock it.
- Prefer a scratch, Slay the Spire–style diagram or interactive sketch when something is easier to see than to read.
- At the end: `npm run build`, then commit. Ask before pushing to `main`, because that publishes the live site.
