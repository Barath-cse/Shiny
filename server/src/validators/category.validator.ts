import { z } from 'zod'

export const createCategorySchema = z.object({
  body: z.object({
    name: z.string().min(2, 'Category name must be at least 2 characters'),
    slug: z.string().min(2).regex(/^[a-z0-9-]+$/, 'Slug must be lowercase alphanumeric with hyphens'),
    description: z.string().optional(),
    image: z.string().url('Cover image must be a valid URL'),
    tagline: z.string().optional(),
  }),
})

export const updateCategorySchema = z.object({
  params: z.object({
    id: z.string().min(1, 'Category ID parameter is required'),
  }),
  body: createCategorySchema.shape.body.partial(),
})
