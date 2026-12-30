# MobCraft design wiki

The working design wiki for MobCraft, a story-driven roguelike. Built with React, Vite and MDX, and hosted on GitHub Pages.

## Edit a page

Every page is a Markdown file in `src/content/`. Edit it and push to `main`. GitHub Actions rebuilds the site in about a minute.

## Add a page

1. Create `src/content/<id>.md`.
2. Add it to a group in `src/pages.js`. That's what puts it in the sidebar.
3. Link to it from other pages with `[text](#<id>)`.

## Labels

Start a list item with one of these to tag it:

| Write | Shows | Meaning |
|---|---|---|
| `[raw]` | Raw | Said once, only tidied |
| `[leaning]` | Leaning | Sounded sure |
| `[locked]` | Locked | Explicitly decided. Use only when the designer says so |
| `[idea]` | Suggestion | Claude's idea, not the designer's |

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

`recording-1.md` and `message-2.md` hold the designer's words exactly as given. Don't edit them, only add to the end.

## First-time GitHub Pages setup

In the repository, open Settings, then Pages, and set Source to **GitHub Actions**. The workflow tries to do this itself, but it can't on every account.
