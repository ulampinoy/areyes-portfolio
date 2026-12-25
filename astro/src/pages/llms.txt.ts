/* llms.txt — generated from typed CV data, never hand-maintained.
   AI assistants and crawlers read the same source as humans. */
import type { APIRoute } from "astro";
import { cv } from "../data/cv";

export const GET: APIRoute = () => {
  const lines: string[] = [
    `# ${cv.name} — ${cv.role}`,
    "",
    `> ${cv.lede}`,
    "",
    cv.intro,
    "",
    "## Profile",
    "",
    cv.profile,
    "",
    `Toolchain: ${cv.toolchain.join(", ")}`,
    "",
    "## Experience",
    "",
  ];

  for (const work of cv.works) {
    lines.push(`### ${work.company} (${work.period})`, "", work.about, "");
    for (const point of work.points.filter((p) => !p.extra)) {
      lines.push(`- ${point.text}`);
    }
    lines.push("");
  }

  lines.push("## Skills", "");
  for (const group of cv.skills) {
    lines.push(`- **${group.title}**: ${group.text}`);
  }

  lines.push("", "## Links", "");
  for (const link of [...cv.contact.sites, ...cv.contact.social]) {
    lines.push(`- ${link.label}: ${link.url}`);
  }

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
