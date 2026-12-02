import { Router } from 'express'
import {
  getProducts,
  getProductBySlug,
  createProduct,
  updateProduct,
  deleteProduct,
} from '../controllers/product.controller'
import { validateRequest } from '../middleware/validate.middleware'
import { requireAuth, requireAdmin } from '../middleware/auth.middleware'
import {
  createProductSchema,
  updateProductSchema,
  productQuerySchema,
} from '../validators/product.validator'

const router = Router()

// Public catalogue browsing
router.get('/', validateRequest(productQuerySchema), getProducts)
router.get('/:slug', getProductBySlug)

// Protected administration endpoints
router.post('/', requireAuth, requireAdmin, validateRequest(createProductSchema), createProduct)
router.put('/:id', requireAuth, requireAdmin, validateRequest(updateProductSchema), updateProduct)
router.delete('/:id', requireAuth, requireAdmin, deleteProduct)

export default router
