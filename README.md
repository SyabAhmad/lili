# Lili — a literary home

A quiet Next.js site for Lili's poems, quotes, short stories and novels.
Paper-and-ink design, large serif type, a proper reading view — nothing loud.

Fonts (Cormorant Garamond, Lora, Inter) are self-hosted in `app/fonts/`
under the SIL Open Font License, so builds never depend on Google Fonts.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
```

## Publish new writing

Edit **`lib/works.js`** — copy any block, change the words, give it a new `id`:

- `type`: `"poem"` | `"quote"` | `"story"`
- `body`: one string per line (poems) or per paragraph (stories);
  `""` inside a poem makes a blank line between stanzas

Her bio and the "About" panel are in **`app/page.js`** — just replace the text.

## How Lili publishes (her private desk)

Her writing lives as JSON files in `content/works/` (one file per piece).
To add a piece she uses **`/admin`** on the live site:

1. She opens `lili.com/admin` and enters her password.
2. She writes: title, kind (poem / quote / story), the lines, an optional note.
3. She presses **Publish** → the poem is committed to this GitHub repo and
   the site redeploys itself in about a minute.

Only someone with the password can publish. Setup on the server
(Vercel → Settings → Environment Variables) needs:

| Variable | What it is |
| --- | --- |
| `ADMIN_PASSWORD` | The secret password Lili uses to open her desk |
| `GITHUB_TOKEN` | Fine-grained GitHub token for this repo, **Contents: Read and write** |
| `GITHUB_REPO` | Optional, defaults to `SyabAhmad/lili` |
| `GITHUB_BRANCH` | Optional, defaults to `main` |

See `.env.example`. After adding env vars, redeploy once.

## What's on the site

- Hero with Lili's name in large Cormorant Garamond
- *Selected Writing* — filter by Poems / Quotes / Stories & Novels, search, and a
  "Kept by you" collection (readers can keep favourites, saved in their browser)
- **Split-screen reader** for every piece: the poem/story page on the left,
  an animated cherry-blossom tree with falling petals on the right
  (stacks as a blossom banner on mobile). A− / A+ buttons resize the text.
- Typography: Cormorant Garamond for display, **Lora** (screen-first, tall
  x-height) for all reading text at 20px with generous leading.
  Sakura palette — petal white `#FFF5F7`, cherry pink `#FFB7C5`, deep bloom `#9E2A52`.
- *A Line to Carry* — a random quote button
- *About Lili* and *Letters from Lili* (newsletter signup placeholder)
- Night reading mode (🌙 toggle in the header)

## Later, for lili.com

Deploy this with `npm run build` on any Node host (Vercel is easiest),
then point the domain at it. The letters form is a placeholder — connect it
to a real newsletter service when she's ready.
