import { z } from 'zod'

export const createCategorySchema = z.object({
  body: z.object({
    name: z.string().trim().min(2, 'Category name must be at least 2 characters'),
    slug: z
      .string()
      .trim()
      .min(2)
      .regex(/^[a-z0-9-]+$/, 'Slug must be lowercase alphanumeric with hyphens'),
    description: z.string().trim().optional(),
    image: z.string().url('Cover image must be a valid URL'),
    tagline: z.string().trim().optional(),
    isActive: z.boolean().optional(),
  }),
})

export const updateCategorySchema = z.object({
  params: z.object({
    id: z.string().min(1, 'Category ID parameter is required'),
  }),
  body: createCategorySchema.shape.body.partial(),
})
