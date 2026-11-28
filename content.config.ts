import { resolve } from 'node:path'
import { defineCollection, defineContentConfig, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    campaign: defineCollection({
      type: 'page',
      source: 'campaign.md',
      schema: z.object({
        ruleset: z.string(),
        startingLevel: z.number(),
        species: z.array(z.string()),
        location: z.string(),
      }),
    }),
    blade: defineCollection({
      type: 'page',
      source: {
        cwd: resolve('.campaign-content'),
        include: '**/*.md',
        prefix: '/art-of-the-blade',
      },
      schema: z.object({
        category: z.enum(['discipline', 'technique', 'rules']),
        slug: z.string(),
        ability: z.string().optional(),
        discipline: z.string().optional(),
        tier: z.number().optional(),
        kind: z.string().optional(),
      }),
    }),
  },
})
