/* Role variants — same random slugs as the Hugo content/for/ system.
   Unlisted and noindexed; the slug is the key. */
import type { Variant } from "../lib/tailor";

export const variants: Variant[] = [
  {
    slug: "66afa0b7b0514cd20f83",
    title: "Senior Product Designer",
    role: "Senior product designer",
    headline: "Senior Product Designer — complex workflows, design systems and production-ready UI",
    lede: "Senior product designer.",
    intro:
      "18 years in design, more than a decade of it in product teams. I design complex B2B and operational products — travel tech, logistics, API platforms and back-office tools — from concept to launch with product owners, researchers and engineers, and deliver production-ready UI in code, with AI as part of my process.",
    profile:
      "Product designer with 18 years in design and more than a decade in product teams. At AirGateway I defined, designed and built BookingPad, an NDC-ready travel agent app, and improved partner self-serve flows. At Packlink, as its first product designer, I designed the consumer site, Packlink Pro and the back-office app for the Packlink API with the product owner and UX researchers. At TheMotion I turned a command-line-only API into a self-serve web app. I prototype, test and iterate, and I deliver UI developers can implement as is.",
    focus: ["product", "ux", "research", "design-system", "ai", "leadership", "ui"],
    maxPoints: 4,
    works: ["airgateway", "packlink", "nextchance", "orbitalads", "rockhero"],
    earlier: ["webpop", "domestika"],
    skills: [
      { id: "figma-code", title: "Design systems, Figma and code" },
      { id: "ai", title: "AI-powered design tools" },
      { id: "brand", title: "Visual design and brand" },
    ],
    featured: {
      work: "packlink",
      label: "Case study · Product design",
      title: "Packlink, from zero to product",
      text: "First product designer: the brand, the UI design system and the full UX/UI for packlink.com and Packlink Pro, including an onboarding built to get new users to their first shipment.",
      url: "/projects/packlink/",
    },
  },
  {
    slug: "d32cbe37083f83cc22d0",
    title: "Founding / Lead Product Designer",
    role: "Founding / lead product designer",
    headline: "Founding Product Designer — zero-to-one products, brand and design systems",
    lede: "Founding / lead product designer.",
    intro:
      "18 years in design, more than a decade of it in product teams. I have been the first product designer in the room: setting the brand, the design system and the product experience, then helping founders build the team around it.",
    profile:
      "I joined Packlink as its first product designer: I created the brand and the UI design system, designed and built the consumer site, the business app and the back-office app for the Packlink API, and helped the founders recruit and structure the product team, mentoring junior designers and interns there and later at Orbital Ads. At AirGateway I defined, designed and built BookingPad from scratch and led the airgateway.com redesign in code. At TheMotion I turned a command-line-only API into a self-serve product. Concept to launch, with AI as part of my process.",
    focus: ["product", "brand", "design-system", "leadership", "mentoring", "front-end", "ai"],
    maxPoints: 4,
    works: ["packlink", "airgateway", "nextchance", "rockhero", "ulampinoy"],
    earlier: ["webpop", "domestika"],
    skills: [
      { id: "brand", title: "Visual design and brand" },
      { id: "figma-code", title: "Design systems, Figma and code" },
      { id: "ai", title: "AI-powered design tools" },
      { id: "photo-video" },
    ],
    featured: {
      work: "packlink",
      label: "Case study · First designer",
      title: "Packlink, from brand to product",
      text: "First product designer: the brand, the UI design system and the full UX/UI for packlink.com and Packlink Pro.",
      url: "/projects/packlink/",
    },
  },
  {
    slug: "8e0144999e25a045c7a1",
    title: "Product Designer Who Codes",
    role: "Product designer who codes",
    headline: "Product Designer Who Codes — design systems and production-ready UI in code",
    lede: "Product designer who codes.",
    intro:
      "18 years in design, more than a decade of it in product teams. I design and build: Figma component systems with living UI pattern libraries implemented in code, and production-ready UI that developers can ship as is.",
    profile:
      "At AirGateway I defined, designed and built BookingPad and led the airgateway.com redesign — positioning, visual direction, design system and front-end designed and built in code. At TheMotion I built a design system with a living UI pattern library implemented in code, inside the engineering team. At Packlink, as first product designer, I created the brand and UI design system across consumer, business and back-office apps. AI is part of my process for research, moodboards and design system work.",
    focus: ["front-end", "design-system", "product", "ui", "ai", "web"],
    maxPoints: 4,
    works: ["airgateway", "nextchance", "packlink", "rockhero", "orbitalads"],
    earlier: ["webpop", "domestika"],
    skills: [
      { id: "figma-code", title: "Design systems, Figma and code" },
      { id: "ai", title: "AI-powered design tools" },
      { id: "brand", title: "Visual design and brand" },
    ],
    featured: {
      work: "packlink",
      label: "Case study · Design system in code",
      title: "Packlink, from zero to product",
      text: "First product designer: the brand, the UI design system and the full UX/UI for packlink.com and Packlink Pro.",
      url: "/projects/packlink/",
    },
  },
];
