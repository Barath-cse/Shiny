import { z } from 'zod'

export const registerSchema = z.object({
  body: z.object({
    name: z.string().trim().min(2, 'Full name must be at least 2 characters').max(100),
    email: z.string().trim().email('Please provide a valid email address').toLowerCase(),
    password: z.string().min(6, 'Password must be at least 6 characters').max(128),
    phone: z.string().trim().max(20).optional(),
  }),
})

export const loginSchema = z.object({
  body: z.object({
    email: z.string().trim().email('Please provide a valid email address').toLowerCase(),
    password: z.string().min(1, 'Password is required'),
  }),
})

export const updateProfileSchema = z.object({
  body: z.object({
    name: z.string().trim().min(2, 'Name must be at least 2 characters').max(100).optional(),
    email: z.string().trim().email('Please provide a valid email address').toLowerCase().optional(),
    phone: z.string().trim().max(20).optional(),
  }),
})

export const changePasswordSchema = z.object({
  body: z.object({
    currentPassword: z.string().min(1, 'Current password is required'),
    newPassword: z.string().min(6, 'New password must be at least 6 characters').max(128),
  }),
})

export const forgotPasswordSchema = z.object({
  body: z.object({
    email: z.string().trim().email('Please provide a valid email address').toLowerCase(),
  }),
})

export const resetPasswordSchema = z.object({
  body: z.object({
    token: z.string().trim().min(1, 'Reset token is required'),
    newPassword: z.string().min(6, 'New password must be at least 6 characters').max(128),
  }),
})

export const saveAddressSchema = z.object({
  body: z.object({
    flatNo: z.string().trim().min(1, 'House / Flat number is required').max(150),
    street: z.string().trim().min(2, 'Street address is required').max(250),
    city: z.string().trim().min(2, 'City is required').max(100),
    state: z.string().trim().min(2, 'State is required').max(100),
    pinCode: z.string().trim().regex(/^[1-9][0-9]{5}$/, 'Valid 6-digit PIN code is required'),
    label: z.string().trim().max(40).optional(),
    isDefault: z.boolean().optional(),
  }),
})
