# AI runbook

How Claude runs every MobCraft session. Anyone on the team can point their own Claude at this page. In this repository, Claude reads it at the start of every session (see `CLAUDE.md` and the `mobcraft-session` skill).

## Who said it

Every claim, sentence, heading or table cell that isn't plain navigation carries a mark. Write the mark in square brackets, anywhere in a page, and it becomes an icon.

| Write | Icon | Meaning |
|---|---|---|
| `[kaif]` | [kaif] | From Kaif. Not final |
| `[aditya]` | [aditya] | From Aditya. Not final |
| `[samarth]` | [samarth] | From Samarth. Not final |
| `[bot]` | [bot] | Claude's suggestion, extension or assumption. Nobody has approved it |
| `[locked]` | [locked] | Decided. A person explicitly said so |

To add a person, add a line to `src/people.js`.

**Rules for the marks**

- Never write a Claude idea without `[bot]`. That includes example numbers, names, interpretations and conclusions drawn from what someone said.
- No hedging sentences like "I read X as Y". State the assumption plainly and mark it `[bot]`: "[bot] Level 4 and level 5 each cost 3 XP."
- Use a person's mark when the idea is theirs, even if Claude tidied the wording.
- Only a person can lock something. Claude never adds `[locked]` on its own judgement.
- When a person agrees with a `[bot]` idea, it becomes theirs: swap the mark for their name.

## At the start of a session

1. Read this page, then [Open questions](#questions).
2. Open the [Source log](#sources) and read the latest chat or meeting in full.
3. Skim the pages the person is likely to talk about.
4. Open the live wiki beside the chat, so the person can browse it and comment on what they see.

## When someone dumps information

A message, a voice note, comments on a page: treat it the same way.

1. **Answer first, then log.** [kaif] Reply with the answer or the next steps before doing the logging, so the person isn't kept waiting. Then log what they said word for word: chats go in the current chat page as numbered messages, and meetings get their own page. Add or update the entry in `src/sources.js`. Never edit what someone said, only add to the end.
   - [kaif] **Log a session in one go.** Put all of the person's messages in, word for word, one after another, then add a short summary of what Claude did near the top of the chat page. This can wait until the person asks for a log or a commit.
2. **Sort every point into one of three buckets.**
   - **Settled.** They said it's decided, or said it firmly and more than once. Mark it with their name, and ask whether to lock it.
   - **Not sure yet.** Something they want to revisit. Mark it with their name.
   - **Open question.** Something nobody has answered. Add it to [Open questions](#questions).
3. **Update the pages it touches.** Mark everything. Move answered questions to the Answered table.
4. **Push on what's settled.** End the reply with a short list: what you think is now settled (ask to lock it), what's still open, and the few questions that would unblock the most.
5. **Keep Claude's ideas separate.** Offer them, mark them `[bot]`, and never let one silently become a decision.

## Visuals

The wiki should show, not only tell. When a part of the game is easier to see than to read, build a small diagram or interactive mock in `src/components/` and drop it into an `.mdx` page.

- Style: scratch, Slay the Spire–like. Thick dark outlines, parchment panels, chunky icons. Rough is fine; it's a sketch, not a mockup.
- Keep each one small and focused on a single feeling: placing units, stacking a turn, spending time on the map.
- Mark invented numbers and names in the visual with `[bot]`, or in its caption.

## At the end of a session

1. Check the site builds: `npm run build`.
2. Commit, with a message that says what changed and which messages it came from.
3. Ask before pushing to `main`, because a push publishes the live site.

## Pages and files

- Pages live in `src/content/`. The sidebar is `src/pages.js`.
- Chats are `message-2.md` (chat 1) and `chat-N.md` after that. Meetings are `recording-N.md`.
- Interactive pieces are React components in `src/components/`, used from `.mdx` pages.
