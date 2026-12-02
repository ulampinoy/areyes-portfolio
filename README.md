# allanrey.es

One-page CV and portfolio, built with Hugo and deployed on Netlify.

- CV content: `data/cv.json` (the homepage, the PDF, `/llms.txt` and the "Ask my CV" assistant all read it)
- Case studies: `content/projects/`
- Run locally: `hugo server` (add `-D` to include drafts), then open http://localhost:1313/

The homepage can use the same `cv:` overrides as a tailored CV (see below), in `content/_index.md`.
Right now it shows the product designer version. Delete that `cv:` block to go back to the full
master CV, then re-run `node scripts/cv-pdf.mjs` to refresh the master PDF.

## Tailored CVs

You can publish a version of the CV aimed at one job, at a private link like
`/for/3f9a1c07be52d84e6a10/`, with its own PDF. The link is a random key (the file's `slug:`),
so it doesn't reveal the company, a bit like sharing an unlisted photo album. These pages are
unlisted: nothing links to them, they aren't in the sitemap, and search engines are told not
to index them. Anyone with the link can still open one.

This repository is public, so the files in `content/for/` (and the company names in them)
can be read on GitHub. The random link keeps the company out of the URL you share.

### 1. Keep the master CV complete

Each bullet in `data/cv.json` has tags, for example:

```json
{ "text": "Hired as the first product designer. Created the brand and the UI design system.", "tags": ["brand", "design-system", "product"] }
```

Tags in use: `brand`, `visual-direction`, `strategy`, `marketing`, `social`, `content`, `events`,
`product`, `ux`, `ui`, `mobile`, `design-system`, `front-end`, `web`, `ai`, `illustration`,
`photo-video`, `leadership`, `mentoring`, `research`. Add new ones whenever you need them.

Write more bullets than any single CV needs. A bullet with `"extra": true` stays off the
homepage and only shows on tailored CVs whose `focus` matches one of its tags. Each skill
group also has an `id` (`figma-code`, `ai`, `brand`, `photo-video`, `earlier-tools`).

### 2. Add a file for the job

Copy `content/for/example.md` to `content/for/<company-role>.md`, give it a new random `slug`, set `draft: false`,
and edit the `cv:` block. Everything in it is optional; whatever you leave out comes from the master CV.

| Key | What it does |
| --- | --- |
| `slug` (top level, not under `cv:`) | The random key in the link and PDF name. Make one with `node -e "console.log(require('crypto').randomBytes(10).toString('hex'))"` |
| `role`, `headline`, `lede`, `intro`, `profile` | Replace the text |
| `focus: [tag, …]` | Show only bullets with these tags, highest priority first. A role with no matching bullet keeps its standard ones |
| `max_points: n` | Cap the bullets per role |
| `works: [id, …]` / `earlier: [id, …]` | The roles in "Recent works" and "Earlier work", in order. Roles you don't list are hidden |
| `skills: [id, …]` | Skill groups, in order. Use `{ id: …, title: "…" }` to retitle one |
| `featured` | `false` hides the feature card. `{ work, label, title, text, url }` puts a card under another role |

`company:` and the text below the front matter become a short cover note above the CV. It shows on
screen only, not in the PDF. Quote any YAML value that contains a colon or a comma.

Mirror the job ad's wording, but only to describe things you've actually done.

### 3. Make its PDF

```sh
hugo server -D            # in another terminal
npm i --no-save playwright && npx playwright install chromium
node scripts/cv-pdf.mjs <slug>     # → static/cv/for/<slug>.pdf
```

Once that file exists, the page's "pdf" links point to it. Until then they point to the master PDF.
Re-run `node scripts/cv-pdf.mjs` with no arguments to refresh the master PDF.

### 4. Retire it

Delete the `.md` file and its PDF. To send old links somewhere useful, add a redirect to
`netlify.toml`:

```toml
[[redirects]]
  from = "/for/<slug>/*"
  to = "/"
  status = 301
```
