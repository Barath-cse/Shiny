import { Router } from 'express'
import {
  getCategories,
  getCategoryBySlug,
  createCategory,
  updateCategory,
  deleteCategory,
} from '../controllers/category.controller'
import { validateRequest } from '../middleware/validate.middleware'
import { requireAuth, requireAdmin } from '../middleware/auth.middleware'
import {
  createCategorySchema,
  updateCategorySchema,
} from '../validators/category.validator'

const router = Router()

router.get('/', getCategories)
router.get('/:slug', getCategoryBySlug)
router.post('/', requireAuth, requireAdmin, validateRequest(createCategorySchema), createCategory)
router.put('/:id', requireAuth, requireAdmin, validateRequest(updateCategorySchema), updateCategory)
router.delete('/:id', requireAuth, requireAdmin, deleteCategory)

export default router
