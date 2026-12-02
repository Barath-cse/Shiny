import { z } from 'zod'

export const dashboardQuerySchema = z.object({
  query: z
    .object({
      range: z.enum(['7d', '30d', '90d']).optional(),
    })
    .optional(),
})

export const adminProductsQuerySchema = z.object({
  query: z
    .object({
      page: z.string().regex(/^\d+$/).transform(Number).optional(),
      limit: z.string().regex(/^\d+$/).transform(Number).optional(),
      search: z.string().optional(),
      category: z.string().optional(),
      availability: z.enum(['all', 'active', 'inactive', 'low-stock', 'out-of-stock']).optional(),
      sort: z
        .enum(['newest', 'oldest', 'price-asc', 'price-desc', 'stock-asc', 'stock-desc'])
        .optional(),
    })
    .optional(),
})

export const adminOrdersQuerySchema = z.object({
  query: z
    .object({
      page: z.string().regex(/^\d+$/).transform(Number).optional(),
      limit: z.string().regex(/^\d+$/).transform(Number).optional(),
      search: z.string().optional(),
      status: z.enum(['all', 'pending', 'processing', 'shipped', 'delivered', 'cancelled']).optional(),
      paymentStatus: z.enum(['all', 'pending', 'paid', 'failed', 'refunded']).optional(),
      dateFrom: z.string().optional(),
      dateTo: z.string().optional(),
    })
    .optional(),
})

export const updateOrderStatusSchema = z.object({
  params: z.object({
    id: z.string().min(1, 'Order ID is required'),
  }),
  body: z.object({
    status: z.enum(['pending', 'processing', 'shipped', 'delivered', 'cancelled']),
    note: z.string().trim().max(300).optional(),
    trackingNumber: z.string().trim().max(100).optional(),
    carrier: z.string().trim().max(100).optional(),
    estimatedDelivery: z.string().trim().max(100).optional(),
  }),
})

export const updateInventorySchema = z.object({
  params: z.object({
    productId: z.string().min(1, 'Product ID is required'),
  }),
  body: z.object({
    stock: z.number().int().nonnegative('Stock cannot be negative'),
    reason: z.string().trim().min(2, 'Please provide a reason for stock update').max(200),
  }),
})

export const adminCustomersQuerySchema = z.object({
  query: z
    .object({
      page: z.string().regex(/^\d+$/).transform(Number).optional(),
      limit: z.string().regex(/^\d+$/).transform(Number).optional(),
      search: z.string().optional(),
    })
    .optional(),
})

export const updateSettingsSchema = z.object({
  body: z.object({
    storeName: z.string().trim().min(2).max(120).optional(),
    tagline: z.string().trim().max(200).optional(),
    supportEmail: z.string().trim().email().optional(),
    supportPhone: z.string().trim().max(30).optional(),
    freeShippingThreshold: z.number().nonnegative().optional(),
    standardShippingFee: z.number().nonnegative().optional(),
    lowStockThreshold: z.number().int().min(1).max(100).optional(),
  }),
})
