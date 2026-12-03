import crypto from 'crypto'
import bcrypt from 'bcryptjs'
import { User, IUser } from '../models/User.model'
import { ApiError } from '../utils/ApiError'
import { signAuthToken } from '../middleware/auth.middleware'

const DUPLICATE_EMAIL_MESSAGE = 'An account with this email address already exists.'

const escapeRegex = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

const assertUniqueEmail = async (rawEmail: string, excludeUserId?: string): Promise<string> => {
  const email = rawEmail.toLowerCase().trim()
  const query: Record<string, any> = {
    email: { $regex: new RegExp(`^${escapeRegex(email)}$`, 'i') },
  }
  if (excludeUserId) {
    query._id = { $ne: excludeUserId }
  }

  const existing = await User.findOne(query).select('_id').lean()
  if (existing) {
    throw new ApiError(409, DUPLICATE_EMAIL_MESSAGE)
  }

  return email
}

const sanitizeUser = (user: IUser) => ({
  id: user.id || user._id.toString(),
  name: user.name,
  email: user.email,
  phone: user.phone || '',
  role: user.role,
  isActive: user.isActive,
  lastLoginAt: user.lastLoginAt,
  savedAddresses: user.savedAddresses || [],
  createdAt: user.createdAt,
})

export const authService = {
  async registerCustomer(input: {
    name: string
    email: string
    password: string
    phone?: string
  }) {
    const email = await assertUniqueEmail(input.email)

    const passwordHash = await bcrypt.hash(input.password, 10)
    // Role is strictly enforced as 'customer' — admins cannot register publicly
    const user = await User.create({
      name: input.name.trim(),
      email,
      phone: input.phone?.trim(),
      passwordHash,
      role: 'customer',
      lastLoginAt: new Date(),
    })

    const token = signAuthToken(user)
    return { user: sanitizeUser(user), token }
  },

  async login(input: { email: string; password: string }) {
    const email = input.email.toLowerCase().trim()
    const user = await User.findOne({ email }).select('+passwordHash')

    if (!user || !user.isActive) {
      throw new ApiError(401, 'Invalid email address or password.')
    }

    const isValid = await bcrypt.compare(input.password, user.passwordHash)
    if (!isValid) {
      throw new ApiError(401, 'Invalid email address or password.')
    }

    user.lastLoginAt = new Date()
    await user.save()

    const token = signAuthToken(user)
    return { user: sanitizeUser(user), token }
  },

  async getCurrentUser(userId: string) {
    const user = await User.findById(userId)
    if (!user || !user.isActive) {
      throw new ApiError(401, 'Account not found or inactive.')
    }
    return sanitizeUser(user)
  },

  async updateProfile(userId: string, input: { name?: string; email?: string; phone?: string }) {
    const updates: Record<string, any> = {}
    if (input.name !== undefined) updates.name = input.name.trim()
    if (input.phone !== undefined) updates.phone = input.phone.trim()
    if (input.email !== undefined) {
      updates.email = await assertUniqueEmail(input.email, userId)
    }

    const user = await User.findByIdAndUpdate(
      userId,
      { $set: updates },
      { new: true, runValidators: true }
    )

    if (!user) {
      throw new ApiError(404, 'User not found.')
    }
    return sanitizeUser(user)
  },

  async changePassword(userId: string, currentPassword: string, newPassword: string) {
    const user = await User.findById(userId).select('+passwordHash')
    if (!user) {
      throw new ApiError(404, 'User not found.')
    }

    const matches = await bcrypt.compare(currentPassword, user.passwordHash)
    if (!matches) {
      throw new ApiError(400, 'Current password is incorrect.')
    }

    if (currentPassword === newPassword) {
      throw new ApiError(400, 'New password must differ from the current password.')
    }

    user.passwordHash = await bcrypt.hash(newPassword, 10)
    await user.save()
  },

  async requestPasswordReset(emailInput: string) {
    const email = emailInput.toLowerCase().trim()
    const user = await User.findOne({ email, isActive: true }).select(
      '+resetPasswordTokenHash +resetPasswordExpiresAt'
    )

    // Keep admin accounts protected from unauthenticated resets and avoid user enumeration
    if (!user || user.role !== 'customer') {
      return { resetToken: undefined as string | undefined }
    }

    const rawToken = crypto.randomBytes(32).toString('hex')
    const tokenHash = crypto.createHash('sha256').update(rawToken).digest('hex')

    user.resetPasswordTokenHash = tokenHash
    user.resetPasswordExpiresAt = new Date(Date.now() + 15 * 60 * 1000)
    await user.save()

    const isDev = process.env.NODE_ENV !== 'production'
    if (isDev) {
      const clientOrigin = process.env.CLIENT_URL || 'http://localhost:3000'
      console.info(
        `[authService] Local password reset link for ${user.email}: ${clientOrigin}/reset-password?token=${rawToken}`
      )
    }

    return {
      resetToken: isDev ? rawToken : undefined,
    }
  },

  async resetPasswordWithToken(token: string, newPassword: string) {
    const tokenHash = crypto.createHash('sha256').update(token.trim()).digest('hex')
    const user = await User.findOne({
      resetPasswordTokenHash: tokenHash,
      resetPasswordExpiresAt: { $gt: new Date() },
      isActive: true,
      role: 'customer',
    }).select('+passwordHash +resetPasswordTokenHash +resetPasswordExpiresAt')

    if (!user) {
      throw new ApiError(400, 'This password reset link is invalid or has expired.')
    }

    user.passwordHash = await bcrypt.hash(newPassword, 10)
    user.resetPasswordTokenHash = undefined
    user.resetPasswordExpiresAt = undefined
    await user.save()
  },

  async saveAddress(
    userId: string,
    input: {
      flatNo: string
      street: string
      city: string
      state: string
      pinCode: string
      label?: string
      isDefault?: boolean
    }
  ) {
    const user = await User.findById(userId)
    if (!user) {
      throw new ApiError(404, 'User not found.')
    }

    const normalized = {
      flatNo: input.flatNo.trim(),
      street: input.street.trim(),
      city: input.city.trim(),
      state: input.state.trim(),
      pinCode: input.pinCode.trim(),
      label: input.label?.trim() || 'Home',
    }

    const existingList = (user.savedAddresses || []).map((a) => ({
      id: a.id,
      flatNo: a.flatNo,
      street: a.street,
      city: a.city,
      state: a.state,
      pinCode: a.pinCode,
      label: a.label || 'Home',
      isDefault: false,
    }))

    const matchIndex = existingList.findIndex(
      (a) =>
        a.flatNo.toLowerCase() === normalized.flatNo.toLowerCase() &&
        a.street.toLowerCase() === normalized.street.toLowerCase() &&
        a.city.toLowerCase() === normalized.city.toLowerCase() &&
        a.state.toLowerCase() === normalized.state.toLowerCase() &&
        a.pinCode === normalized.pinCode
    )

    const targetId =
      matchIndex >= 0 ? existingList[matchIndex].id : `addr-${Date.now().toString(36)}`
    const filtered = existingList.filter((_, idx) => idx !== matchIndex)

    user.savedAddresses = [
      { id: targetId, ...normalized, isDefault: true },
      ...filtered,
    ].slice(0, 10)

    await user.save()
    return sanitizeUser(user)
  },

  async deleteAddress(userId: string, addressId: string) {
    const user = await User.findById(userId)
    if (!user) {
      throw new ApiError(404, 'User not found.')
    }

    const remaining = (user.savedAddresses || []).filter((a) => a.id !== addressId)
    if (remaining.length > 0 && !remaining.some((a) => a.isDefault)) {
      remaining[0].isDefault = true
    }
    user.savedAddresses = remaining
    await user.save()
    return sanitizeUser(user)
  },
}
