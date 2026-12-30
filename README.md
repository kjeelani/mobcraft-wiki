# MobCraft design wiki

The working design wiki for MobCraft, a story-driven roguelike. Built with React, Vite and MDX, and hosted on GitHub Pages.

## Edit a page

Every page is a Markdown file in `src/content/`. Edit it and push to `main`. GitHub Actions rebuilds the site in about a minute.

## Add a page

1. Create `src/content/<id>.md`.
2. Add it to a group in `src/pages.js`. That's what puts it in the sidebar.
3. Link to it from other pages with `[text](#<id>)`.

## Who said it

Write one of these anywhere in a page (a list item, a sentence, a heading, a table cell) and it becomes an icon:

| Write | Meaning |
|---|---|
| `[kaif]`, `[aditya]`, `[samarth]` | That person's idea. Not final |
| `[bot]` | Claude's suggestion. Not approved |
| `[locked]` | Decided. Only when a person says so |

People and their colours live in `src/people.js`. The full routine is the AI runbook, `src/content/runbook.md`.

## Diagrams and scripts

Name a page `.mdx` instead of `.md`, and you can import React components into it. `src/content/start-here.mdx` shows how, using `src/components/StoryFlow.jsx`.

```mdx
import StoryFlow from '../components/StoryFlow.jsx'

<StoryFlow />
```

In `.mdx` files, `{` and `<` mean code, so write them as `\{` and `\<` in plain text.

## Run it locally

```bash
npm install
```

```bash
npm run dev
```

## Sources

Meetings (`recording-N.md`) and chats (`message-2.md` is chat 1, then `chat-N.md`) hold people's words exactly as given. Don't edit them, only add to the end. Each one is listed in `src/sources.js`, which drives the Source log page.

## First-time GitHub Pages setup

In the repository, open Settings, then Pages, and set Source to **GitHub Actions**. The workflow tries to do this itself, but it can't on every account.
