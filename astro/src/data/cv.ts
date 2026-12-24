/* Typed master CV — ported from data/cv.json.
   Phase 1: shape first. Full bullet/tag migration comes with tailor.ts. */

export interface Role {
  id: string;
  company: string;
  title: string;
  period: string;
  summary: string;
}

export interface Cv {
  name: string;
  role: string;
  headline: string;
  lede: string;
  roles: Role[];
}

export const cv: Cv = {
  name: "Allan Reyes",
  role: "Product Designer",
  headline: "Designer and visual director. Product designer.",
  lede: "18 years in design, more than a decade in product teams — from concept to launch with product owners, researchers and engineers. UX, UI, visual design, and production-ready UI code.",
  roles: [
    {
      id: "airgateway",
      company: "AirGateway",
      title: "Product Designer",
      period: "2021 — Present",
      summary:
        "Defined, designed and built BookingPad, an NDC-ready travel agent app; led the airgateway.com redesign — positioning, visual direction, design system, front-end code.",
    },
    {
      id: "packlink",
      company: "Packlink",
      title: "First Product Designer",
      period: "2014 — 2017",
      summary:
        "Brand, UI and design system; complete UX/UI for the consumer site, Packlink Pro back-office and API; helped founders recruit and structure the product team.",
    },
    {
      id: "nextchance",
      company: "Next Chance Group (TheMotion)",
      title: "Product Designer",
      period: "2017 — 2019",
      summary:
        "Turned a command-line API into a self-serve web app for video ads and campaigns; design system and living UI pattern library in code.",
    },
  ],
};
