# allanrey.es — Astro rebuild

The portfolio and CV of Allan Reyes, product designer. Rebuilt in Astro +
TypeScript as a testimony to the craft: if the site claims design systems,
typed data and production-ready code, the repository should prove it.

The live site still runs the Hugo version from the repository root. This
`astro/` folder is the rebuild, developed on the `astro-rebuild` branch and
shipped only when its Deploy Preview beats the current site page for page.

## Principles

- **One source of truth.** `src/data/cv.ts` is the master CV, fully typed.
  The homepage, the tailored `/for/<slug>` variants, the PDF, `llms.txt`,
  the JSON-LD and the "Ask my CV" prompt all read from it. A typo in a
  focus tag fails the build: the tag union is closed.
- **Static first, zero JavaScript by default.** Pages ship no framework.
  The only client script is the "Ask my CV" dialog, written in vanilla
  TypeScript against a small streaming API.
- **Design tokens, not magic numbers.** Colour, type and spacing live in
  `src/styles/tokens.css`; `/style-guide` renders them live from the same
  file, so the guide can never drift from the site.
- **No trackers.** No analytics, no cookies, no third-party embeds.
- **Accessible and printable.** Semantic HTML, visible focus, reduced-motion
  support, and a print stylesheet that turns any CV page into a clean A4.

## Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | Astro (static output) | Content site; islands only where needed |
| Language | TypeScript, strict | Typed CV data, checked at build |
| Content | Content collections + Zod | Case studies validated by schema |
| Styling | Hand-written CSS + tokens | No utility framework; the system is the point |
| AI | Netlify server + Claude Haiku via AI Gateway | "Ask my CV", grounded in the CV data only |
| PDF | Playwright print of the real pages | The PDF can never drift from the site |
| Tests | Vitest | Variant tailoring logic |
| Hosting | Netlify | Deploy Previews per pull request |
| Toolchain | mise (Node 24, Hugo pinned for the legacy site) | Reproducible local setup |

Architecture decisions are recorded in `docs/adr/`.

## Develop

```bash
cd astro
npm install
npm run dev        # http://localhost:4321
```

Checks before committing:

```bash
npx astro check    # types
npx vitest run     # tailoring tests
npm run build      # static output in dist/ (prebuild exports CV JSON)
```

Generate PDFs from the built site:

```bash
node scripts/cv-pdf.mjs            # public/cv/Allan-Reyes-CV.pdf
node scripts/cv-pdf.mjs <slug>     # public/cv/for/<slug>.pdf
```

## Tailored CV variants

`src/data/variants.ts` defines role-tailored versions of the CV. Each gets
an unlisted, `noindex` page at `/for/<random-slug>/`, rendered by ranking
the master CV's bullets against the variant's focus tags
(`src/lib/tailor.ts`). Add a variant by adding one typed object; the route,
the PDF and the tests follow automatically.

Note: this repository is public, so variant definitions are readable here.
The random slug keeps a company name out of the shared URL; it is not a
secret from anyone browsing the repo.

## "Ask my CV"

`netlify/server/` is a small streaming API on `/api/*`. Its system prompt is
built from `src/data/cv.generated.json`, exported from the typed data at
build time (`scripts/export-cv-json.mjs`, wired as `prebuild`). Origin
allowlist, per-IP throttle, answers grounded in the CV only, no email or
phone ever shared. Locally the dialog renders but answers need Netlify's
AI Gateway, so the real test is a Deploy Preview.

## Deploy

Netlify builds this folder on the `astro-rebuild` branch (`netlify.toml`:
base `astro`, publish `dist`). Pull requests get Deploy Previews; previews
are password-protected, production stays public. Merging to `master` is the
cutover and happens only after the preview has been walked page by page:
homepage, one variant, a case study, `/style-guide`, `/llms.txt`, and the
Ask dialog.
