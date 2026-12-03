import { Router } from 'express'
import {
  register,
  login,
  logout,
  getMe,
  updateProfile,
  changePassword,
  forgotPassword,
  resetPassword,
  saveAddress,
  deleteAddress,
} from '../controllers/auth.controller'
import { validateRequest } from '../middleware/validate.middleware'
import { requireAuth, requireDatabase } from '../middleware/auth.middleware'
import {
  registerSchema,
  loginSchema,
  updateProfileSchema,
  changePasswordSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  saveAddressSchema,
} from '../validators/auth.validator'

const router = Router()

router.post('/register', requireDatabase, validateRequest(registerSchema), register)
router.post('/login', requireDatabase, validateRequest(loginSchema), login)
router.post('/forgot-password', requireDatabase, validateRequest(forgotPasswordSchema), forgotPassword)
router.post('/reset-password', requireDatabase, validateRequest(resetPasswordSchema), resetPassword)
router.post('/logout', logout)
router.get('/me', requireAuth, getMe)
router.put('/profile', requireAuth, validateRequest(updateProfileSchema), updateProfile)
router.put('/addresses', requireAuth, validateRequest(saveAddressSchema), saveAddress)
router.delete('/addresses/:id', requireAuth, deleteAddress)
router.put('/password', requireAuth, validateRequest(changePasswordSchema), changePassword)

export default router
