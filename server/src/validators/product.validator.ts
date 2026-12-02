import { z } from 'zod'

export const createProductSchema = z.object({
  body: z.object({
    name: z.string().trim().min(2, 'Name must be at least 2 characters').max(140),
    slug: z
      .string()
      .trim()
      .min(2)
      .regex(/^[a-z0-9-]+$/, 'Slug must be lowercase alphanumeric with hyphens'),
    description: z.string().trim().min(10, 'Description must be at least 10 characters'),
    category: z.string().trim().min(2, 'Category is required').toLowerCase(),
    price: z.number().positive('Price must be greater than 0'),
    originalPrice: z.number().positive().optional(),
    images: z.array(z.string().url('Must be a valid image URL')).min(1, 'At least one image is required'),
    material: z.string().trim().optional(),
    availableSizes: z.array(z.string()).optional(),
    availableColors: z.array(z.string()).optional(),
    stock: z.number().int().nonnegative('Stock cannot be negative').default(0),
    isNewArrival: z.boolean().optional(),
    isBestSeller: z.boolean().optional(),
    isActive: z.boolean().optional(),
    rating: z.number().min(0).max(5).optional(),
    reviewCount: z.number().int().nonnegative().optional(),
    subtitle: z.string().trim().optional(),
    features: z.array(z.string()).optional(),
    antiTarnishCare: z.string().trim().optional(),
    coreMetal: z.string().trim().optional(),
    coating: z.string().trim().optional(),
    waterproofRating: z.string().trim().optional(),
  }),
})

export const updateProductSchema = z.object({
  params: z.object({
    id: z.string().min(1, 'Product ID parameter is required'),
  }),
  body: createProductSchema.shape.body.partial(),
})

export const productQuerySchema = z.object({
  query: z
    .object({
      page: z.string().regex(/^\d+$/).transform(Number).optional(),
      limit: z.string().regex(/^\d+$/).transform(Number).optional(),
      category: z.string().optional(),
      search: z.string().optional(),
      minPrice: z.string().regex(/^\d+$/).transform(Number).optional(),
      maxPrice: z.string().regex(/^\d+$/).transform(Number).optional(),
      sort: z.enum(['price-asc', 'price-desc', 'newest', 'rating', 'featured']).optional(),
      inStockOnly: z.enum(['true', 'false']).transform((v) => v === 'true').optional(),
    })
    .optional(),
})
