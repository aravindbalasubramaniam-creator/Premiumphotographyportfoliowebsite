import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One folder per session: src/content/sessions/<slug>/index.md plus its images.
const sessions = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/sessions', generateId: ({ entry }) => entry.split('/')[0] }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      // Editorial sessions are always listed before family sessions.
      type: z.enum(['editorial', 'family']),
      date: z.coerce.date(),
      location: z.string().optional(),
      intro: z.string(),
      // Set to true to hide a session without deleting it.
      draft: z.boolean().default(false),
      placeholder: z.boolean().default(false),
      images: z
        .array(z.object({ src: image(), alt: z.string().min(1, 'Every image needs a description') }))
        .min(8, 'A session needs 8 to 15 images')
        .max(15, 'A session needs 8 to 15 images'),
    }),
});

// Journal posts: src/content/journal/<slug>.md. The menu item appears at 3 posts.
const journal = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/journal' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      summary: z.string(),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { sessions, journal };
