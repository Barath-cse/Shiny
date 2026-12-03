import { Request, Response } from 'express'
import { authService } from '../services/auth.service'
import { asyncHandler } from '../utils/asyncHandler'
import {
  AuthenticatedRequest,
  AUTH_COOKIE_NAME,
  getAuthCookieOptions,
} from '../middleware/auth.middleware'

export const register = asyncHandler(async (req: Request, res: Response) => {
  const { user, token } = await authService.registerCustomer(req.body)
  res.cookie(AUTH_COOKIE_NAME, token, getAuthCookieOptions())

  res.status(201).json({
    success: true,
    message: 'Account created successfully',
    data: { user, token },
  })
})

export const login = asyncHandler(async (req: Request, res: Response) => {
  const { user, token } = await authService.login(req.body)
  res.cookie(AUTH_COOKIE_NAME, token, getAuthCookieOptions())

  res.status(200).json({
    success: true,
    message: 'Signed in successfully',
    data: { user, token },
  })
})

export const logout = asyncHandler(async (_req: Request, res: Response) => {
  const opts = getAuthCookieOptions()
  res.clearCookie(AUTH_COOKIE_NAME, {
    httpOnly: opts.httpOnly,
    secure: opts.secure,
    sameSite: opts.sameSite,
    path: opts.path,
  })

  res.status(200).json({
    success: true,
    message: 'Signed out successfully',
  })
})

export const getMe = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const user = await authService.getCurrentUser(req.user!.id)

  res.status(200).json({
    success: true,
    message: 'Profile retrieved successfully',
    data: user,
  })
})

export const updateProfile = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const user = await authService.updateProfile(req.user!.id, req.body)

  res.status(200).json({
    success: true,
    message: 'Profile updated successfully',
    data: user,
  })
})

export const changePassword = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const { currentPassword, newPassword } = req.body
  await authService.changePassword(req.user!.id, currentPassword, newPassword)

  res.status(200).json({
    success: true,
    message: 'Password updated successfully',
  })
})

export const forgotPassword = asyncHandler(async (req: Request, res: Response) => {
  const { email } = req.body
  const result = await authService.requestPasswordReset(email)

  res.status(200).json({
    success: true,
    message: 'If an active customer account exists for that email, password reset instructions are ready.',
    ...(result.resetToken ? { data: { resetToken: result.resetToken } } : {}),
  })
})

export const resetPassword = asyncHandler(async (req: Request, res: Response) => {
  const { token, newPassword } = req.body
  await authService.resetPasswordWithToken(token, newPassword)

  res.status(200).json({
    success: true,
    message: 'Your password has been reset. Please sign in with your new password.',
  })
})

export const saveAddress = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const user = await authService.saveAddress(req.user!.id, req.body)

  res.status(200).json({
    success: true,
    message: 'Delivery address saved for future checkouts.',
    data: user,
  })
})

export const deleteAddress = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const user = await authService.deleteAddress(req.user!.id, String(req.params.id))

  res.status(200).json({
    success: true,
    message: 'Delivery address removed.',
    data: user,
  })
})
