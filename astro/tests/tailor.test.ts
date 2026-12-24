import { describe, expect, it } from "vitest";
import { cv } from "../src/data/cv";
import { variants } from "../src/data/variants";
import { tailoredPoints, tailoredSkills, tailoredWorks } from "../src/lib/tailor";

describe("tailor", () => {
  it("every variant references real works and skills", () => {
    for (const variant of variants) {
      expect(tailoredWorks(variant.works)).toHaveLength(variant.works.length);
      expect(tailoredWorks(variant.earlier)).toHaveLength(variant.earlier.length);
      expect(tailoredSkills(variant)).toHaveLength(variant.skills.length);
    }
  });

  it("caps points at maxPoints", () => {
    const senior = variants[0];
    for (const work of tailoredWorks(senior.works)) {
      expect(tailoredPoints(work, senior).length).toBeLessThanOrEqual(senior.maxPoints);
    }
  });

  it("ranks focus-tagged points first", () => {
    const codes = variants.find((v) => v.title.includes("Codes"))!;
    const airgateway = cv.works.find((w) => w.id === "airgateway")!;
    const [first] = tailoredPoints(airgateway, codes);
    expect(first.tags.some((tag) => codes.focus.includes(tag))).toBe(true);
  });

  it("slugs are unique random keys", () => {
    const slugs = variants.map((v) => v.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[0-9a-f]{20}$/);
  });
});
