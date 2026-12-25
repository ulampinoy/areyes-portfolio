/* Content collections — case studies with build-validated frontmatter.
   A missing title or malformed date fails the build, not the reader. */
import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().default(false),
    featured: z.boolean().default(false),
    thumb_img_path: z.string().optional(),
    content_img_path: z.string().optional(),
  }),
});

export const collections = { projects };
