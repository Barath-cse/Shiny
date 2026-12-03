import { z } from 'zod'

export const createOrderSchema = z.object({
  body: z.object({
    items: z
      .array(
        z.object({
          productId: z.string().min(1),
          productSlug: z.string().trim().optional(),
          quantity: z.number().int().min(1, 'Quantity must be at least 1').max(50),
          selectedSize: z.string().trim().optional(),
          selectedColor: z.string().trim().optional(),
        })
      )
      .min(1, 'At least one item is required to place an order'),
    shippingAddress: z.object({
      fullName: z.string().trim().min(2, 'Recipient name is required'),
      addressLine1: z.string().trim().min(3, 'Address line is required'),
      addressLine2: z.string().trim().optional(),
      city: z.string().trim().min(2, 'City is required'),
      state: z.string().trim().min(2, 'State is required'),
      postalCode: z.string().trim().regex(/^[1-9][0-9]{5}$/, 'Valid 6-digit PIN code is required'),
      phone: z.string().trim().min(10, 'Valid mobile number is required').max(15),
    }),
    paymentMethod: z.string().trim().min(2, 'Payment method is required').max(60),
    promoCode: z.string().trim().max(40).optional(),
  }),
})
