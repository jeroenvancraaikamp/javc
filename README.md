# javc.nl

Source of the new javc.nl website: a static, WordPress-style blog built with [Astro](https://astro.build).

## Writing

- **Articles** are Markdown files in `src/content/articles/`. The file name becomes the URL (`my-post.md` → `/my-post/`).
  Front matter: `title`, `date`, `categories`, `excerpt`, and optionally `image`, `readingTime`, `popular`.
- **Menu pages** (Skills, Projects, ...) are in `src/content/pages/`.
- Images, PDFs and video go in `public/` and are referenced as `/images/...`, `/files/...`, `/media/...`.

See `src/content/articles/what-an-article-can-hold.md` for every supported content type.

## Five languages

The site is in English at the plain addresses (`/skills/`), and in Dutch, French and German under `/nl/`, `/fr/` and `/de/` (`/nl/skills/` and so on); the flags at the top left switch between them. Every article and page has a `lang` field (English by default) for the language it is written in. The other languages are translations in `src/content/translations/<articles|pages>/<slug>.<lang>.md` (homepage: `src/data/home.<lang>.json`); until one exists, the original is shown. The routes of the other languages are copies of the English ones in `src/pages/<lang>/`.

After every change on `main`, the GitHub Action **Translate** (`scripts/translate.mjs`) translates what is new or changed with Claude and commits it. It needs the repository secret `ANTHROPIC_API_KEY`. To correct a translation yourself, edit it in the CMS under *Translations* and tick *Keep my edits*. Interface texts (menu, buttons, sidebar) are in `src/i18n.ts`.

## Editing in the browser

The site has a Sveltia CMS admin at `/admin/` (settings in `public/admin/config.yml`).
Sign in with a GitHub fine-grained access token that has *Contents: read and write* on this repository.
Every save is a commit to `main`, which Cloudflare deploys automatically.

## Importing from WordPress

Export from WordPress (Tools → Export → All content) and run:

```sh
npm run import -- path/to/export.xml
```

This replaces the sample articles with your published posts and writes your pages to `src/content/pages/`.

## IT4ESM Atlas

The page /it4esm-atlas/ (layout "IT4ESM Atlas" in the CMS) shows the tools directory under its text; the category guide
is /it4esm-atlas/categories/ and the weekly reports /it4esm-atlas/changes/. The catalogue is `atlas/tools.json` (one tool
per line); `scripts/build-atlas.mjs` turns it into `public/atlas/tools.json` on every build. Categories and their
descriptions are in `src/data/atlas-taxonomy.json`, logos in `public/atlas-logos/` (matched with `atlas/logos.json`),
the texts of the pages in `src/data/atlas-text.ts`.

Every Monday the GitHub Action "Update IT4ESM Atlas" (`scripts/maintain-atlas.mjs`) re-checks the 40 tools checked
longest ago and looks for missing products in 3 subcategories, with Claude and web search (secret ANTHROPIC_API_KEY),
and commits the result to main, so it goes live. What changed is kept in `atlas/activity.json`; with the secret
SMTP2GO_API_KEY the report is also e-mailed to Info@JAVC.nl. Run it by hand under Actions → Update IT4ESM Atlas →
Run workflow (with other numbers if you like). An Excel export of the original Atlas app can still replace the
catalogue: `node scripts/build-atlas.mjs --import export.xlsx`.

**Adding vendors.** Signed in to the CMS, open /it4esm-atlas/add/ (also linked at the top of the Atlas for the
editor), paste one or more vendor websites (https, one per line, at most 10) and click Submit. The page commits
`atlas/submissions/<UTC time>-<random>.json` to main with the CMS GitHub token; that starts the GitHub Action
"Add vendors to the IT4ESM Atlas" (`.github/workflows/atlas-submissions.yml`, same concurrency group as the nightly
update, so it waits if that is running). `scripts/atlas-add-vendors.mjs` lets Claude read each site with the same
source policy and taxonomy as the nightly update (shared code in `scripts/atlas-shared.mjs`), adds up to 15 products
per site that are not in the catalogue yet (by name, any status, so removed tools stay out), records them in today's
report in `atlas/activity.json` and the result per submission in `atlas/submissions-log.json`, deletes the submission
and commits. New tools go live with the next deploy; remove unwanted ones with the bin on their card. The page follows
the run and shows what was added. `node scripts/atlas-add-vendors.mjs --dry` lists pending submissions.

## Running locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

## Hosting

Cloudflare Pages: build command `npm run build`, output directory `dist`.
