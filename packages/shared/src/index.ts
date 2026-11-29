import { z } from 'zod';

export const locationSchema = z.object({
  id: z.string().uuid(),
  slug: z.string(),
  name: z.string(),
  description: z.string().nullable(),
  category: z.object({ slug: z.string(), name: z.string(), icon: z.string() }),
  region: z.object({ slug: z.string(), name: z.string() }).nullable(),
  position: z.object({ x: z.number(), y: z.number() }),
  status: z.enum(['unverified', 'community_verified', 'editor_verified']),
  isSpoiler: z.boolean(),
});
export type Location = z.infer<typeof locationSchema>;
