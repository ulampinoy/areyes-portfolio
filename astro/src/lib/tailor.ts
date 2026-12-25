/* Tailoring logic — pure functions, unit-testable.
   A variant reorders works/skills and ranks bullets by focus-tag match. */
import { cv, type FocusTag, type Point, type SkillGroup, type Work } from "../data/cv";

export interface Variant {
  slug: string;
  title: string;
  role: string;
  headline: string;
  lede: string;
  intro: string;
  profile: string;
  focus: FocusTag[];
  maxPoints: number;
  works: string[];
  earlier: string[];
  skills: { id: string; title?: string }[];
  featured?: { work: string; label: string; title: string; text: string; url: string };
}

function score(point: Point, focus: FocusTag[]): number {
  return point.tags.reduce((total, tag) => {
    const rank = focus.indexOf(tag);
    return rank === -1 ? total : total + (focus.length - rank);
  }, 0);
}

export function tailoredPoints(work: Work, variant: Variant): Point[] {
  return [...work.points]
    .sort((a, b) => score(b, variant.focus) - score(a, variant.focus))
    .slice(0, variant.maxPoints);
}

export function tailoredWorks(ids: string[]): Work[] {
  return ids
    .map((id) => cv.works.find((work) => work.id === id))
    .filter((work): work is Work => work !== undefined);
}

export function tailoredSkills(variant: Variant): SkillGroup[] {
  return variant.skills
    .map(({ id, title }) => {
      const group = cv.skills.find((skill) => skill.id === id);
      return group ? { ...group, title: title ?? group.title } : undefined;
    })
    .filter((group): group is SkillGroup => group !== undefined);
}
