import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/*
 * Education articles. Drop a new .md file into src/content/education/ and it
 * is published: the index, the home page preview, the topic filter and the
 * sitemap all pick it up automatically.
 */
const education = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/education' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    /** Shown as the article's category. Keep to the topic list in the brief. */
    topic: z.enum([
      'Nervous System Health',
      'Chiropractic Care',
      'Recovery & Performance',
      'Cold Therapy',
      'Infrared Sauna',
      'Red Light Therapy',
      'Lymphatic Health',
      'Sleep Optimization',
      'Women’s Wellness',
      'Perimenopause & Menopause',
      'Longevity',
      'Stress & Burnout',
    ]),
    readingTime: z.string(),
    image: z.string().optional(),
    /** Set to true to keep a draft out of the build. */
    draft: z.boolean().default(false),
  }),
});

export const collections = { education };
