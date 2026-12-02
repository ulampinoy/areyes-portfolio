---
# Template for a CV tailored to one job. Copy this file, rename it, and set draft: false.
# Name the file anything that helps you (e.g. acme-brand-lead.md). The public URL comes from
# `slug`, a random key, so the link doesn't reveal the company: /for/<slug>/.
# Make one with: node -e "console.log(require('crypto').randomBytes(10).toString('hex'))"
# Preview drafts locally with `hugo server -D`.
draft: true
slug: 3f9a1c07be52d84e6a10
title: Brand & Product Design Lead at Example Studio
company: Example Studio   # shown in the cover note heading: "A note for Example Studio"
job_url: https://example.com/jobs/brand-product-lead   # for your own reference, not shown
date: 2026-12-02
subtitle: >-
  Allan Reyes, designer and visual director: brand systems and product design, from concept to code.

cv:
  # Text: reuse the job ad's own words, but only to describe things you've actually done.
  role: Brand and product designer
  headline: Brand & Product Designer — visual identity, design systems and front-end
  lede: Brand and product designer.
  intro: >-
    18 years building brands and the products that carry them: visual identity,
    UI design systems and front-end, designed and built in code, with AI as part of my process.
  profile: >-
    Designer with 18 years of experience across brand, visual identity and digital product.
    As Packlink's first product designer I created its brand and UI design system, I led the
    redesign of airgateway.com in code, and I built a Figma component system at Rock Hero.

  # Bullets: only those tagged with these, in this priority order. Roles with no match
  # fall back to their standard bullets. Tags are in data/cv.json.
  focus: [brand, design-system, product, front-end, ai]
  max_points: 4

  # Roles, in order. Anything not listed is hidden.
  works: [airgateway, packlink, rockhero, nextchance, ulampinoy]
  earlier: [webpop, domestika]

  # Skill groups, in order. Retitle one to mirror the ad, if it's still true.
  skills:
    - brand
    - { id: figma-code, title: "Design systems, Figma and code" }
    - ai
    - photo-video

  # Feature card under one role. Use `featured: false` to hide it, or leave it out
  # to keep the master card (AirGateway).
  featured:
    work: packlink
    label: Case study · Brand and product
    title: Packlink, from brand to product
    text: "First product designer: the brand, the UI design system and the full UX/UI for packlink.com and Packlink Pro."
    url: /projects/packlink/
---

Hi Example Studio team, thanks for taking a look. Your brief asks for someone who can own the brand **and** the product UI. That's what I did as Packlink's first product designer, and again at AirGateway, where I designed and built the new site in code.
