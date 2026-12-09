import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const projects = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.date(),
    url: z.string().optional(),
    github: z.string().optional(),
    featured: z.boolean().default(false),
    order: z.number().optional(),
    draft: z.boolean().default(false),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.date(),
    draft: z.boolean().default(false),
    // false: listed only on /blog, not on the home page.
    home: z.boolean().default(true),
    lang: z.enum(["en", "so"]).default("en"),
    // Somali version in the same file: body wrapped in <div data-lang="en"> and <div data-lang="so" lang="so" hidden>.
    so: z.object({ title: z.string(), description: z.string() }).optional(),
  }),
});

export const collections = { projects, blog };
