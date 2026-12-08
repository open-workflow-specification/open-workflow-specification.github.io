import { glob } from 'astro/loaders';
import { defineCollection, z } from 'astro:content';

const mdExtensions = ['markdown', 'mdown', 'mkdn', 'mkd', 'mdwn', 'md', 'mdx'];
const getGlobLoader = (contentType: string, extensions: string) => glob({
  base: `./src/content/${contentType}`,
  pattern: `**/[^_]*.${extensions}`
});

const BlogPostSchema = z.object({
  title: z.string(),
  description: z.string(),
  author: z.string(),
  date: z.coerce.date(),
});
export type BlogPost = z.infer<typeof BlogPostSchema>;

const SpecErrorV1Schema = z.object({
  type: z.string(),
  description: z.string(),
  status: z.number(),
});
export type SpecErrorV1Schema = z.infer<typeof SpecErrorV1Schema>;

const exampleSchema = z.object({
  title: z.string()
});
export type Example = z.infer<typeof SpecErrorV1Schema>;

const blog = defineCollection({
  loader: getGlobLoader('blog', `{${mdExtensions.join(',')}}`),
  schema: BlogPostSchema
});
const specErrorV1 = defineCollection({
  loader: getGlobLoader('spec/1.0.0/errors', 'json'),
  schema: SpecErrorV1Schema
});
const example = defineCollection({
  loader: getGlobLoader('examples', `{${mdExtensions.join(',')}}`),
  schema: exampleSchema
});
// Contract for SDK docs pages and website guides. The Diátaxis type comes from the folder, not from frontmatter.
const DocsPageSchema = z.object({
  title: z.string(),
  description: z.string(),
  order: z.number().optional(),
});
export type DocsPage = z.infer<typeof DocsPageSchema>;

// Fetched from each SDK repository by scripts/fetch-sdk-docs.mjs, ids look like `java/tutorials/getting-started`
const docs = defineCollection({
  loader: getGlobLoader('docs', 'md'),
  schema: DocsPageSchema
});
// Website-owned unified pages, ids look like `tutorials/getting-started`
const guides = defineCollection({
  loader: getGlobLoader('guides', '{md,mdx}'),
  schema: DocsPageSchema
});
export const collections = {
  blog,
  specErrorV1,
  example,
  docs,
  guides,
};

export type CollectionContent = {
  id: string;
  data: {
    title: string;
  }
}