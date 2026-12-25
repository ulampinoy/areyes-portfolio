# ADR 0001 — Rebuild on Astro + TypeScript

Date: 2026-12-24
Status: accepted

## Context

allanrey.es is a CV site: one-page CV, tailored variants at unlisted
random-slug URLs, case studies, llms.txt, an AI assistant. It ran on Hugo
with `data/cv.json` as the single source. The site should also testify to
its author's skills: design systems, production UI code, deliberate tool
choices.

## Decision

Rebuild on Astro with TypeScript strict, static output, design tokens in
hand-written CSS, content collections with Zod schemas, and islands only
where interaction earns it. Migrate in a subfolder on a branch; the Hugo
site stays live until the Astro build beats it.

## Alternatives considered

- Stay on Hugo: fast and proven, but Go templates don't testify to a
  product designer's skills.
- Next.js: a server framework doing a static site's job; signals trend
  following, not judgement.
- Tailwind: utility speed, but token-driven hand-written CSS keeps the
  source readable as a design system.

## Consequences

- Typed CV data: mistyped focus tags fail the build.
- Zero JS by default; performance budget enforceable in CI.
- URLs unchanged: /, /for/<slug>/, /projects/<slug>/, /llms.txt.
