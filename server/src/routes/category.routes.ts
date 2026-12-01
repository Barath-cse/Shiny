import { Router } from 'express'
import {
  getCategories,
  getCategoryBySlug,
  createCategory,
  updateCategory,
  deleteCategory,
} from '../controllers/category.controller'
import { validateRequest } from '../middleware/validate.middleware'
import {
  createCategorySchema,
  updateCategorySchema,
} from '../validators/category.validator'

const router = Router()

router.get('/', getCategories)
router.get('/:slug', getCategoryBySlug)
router.post('/', validateRequest(createCategorySchema), createCategory)
router.put('/:id', validateRequest(updateCategorySchema), updateCategory)
router.delete('/:id', deleteCategory)

export default router
