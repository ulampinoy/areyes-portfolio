/* Structured data — the CV, machine-readable.
   JSON-LD Person generated from the same typed data as the pages. */
import { cv } from "../data/cv";

export function personJsonLd(site: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: cv.name,
    jobTitle: cv.role,
    description: cv.lede,
    url: site,
    sameAs: [...cv.contact.sites, ...cv.contact.social].map((link) => link.url),
    knowsAbout: cv.skills.map((group) => group.title),
    alumniOf: cv.education.map((entry) => ({
      "@type": "EducationalOrganization",
      name: entry.school,
    })),
  };
}
