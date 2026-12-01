import { Router } from 'express'
import {
  getProducts,
  getProductBySlug,
  createProduct,
  updateProduct,
  deleteProduct,
} from '../controllers/product.controller'
import { validateRequest } from '../middleware/validate.middleware'
import {
  createProductSchema,
  updateProductSchema,
  productQuerySchema,
} from '../validators/product.validator'

const router = Router()

// Public catalogue browsing
router.get('/', validateRequest(productQuerySchema), getProducts)
router.get('/:slug', getProductBySlug)

// Development administration endpoints
router.post('/', validateRequest(createProductSchema), createProduct)
router.put('/:id', validateRequest(updateProductSchema), updateProduct)
router.delete('/:id', deleteProduct)

export default router
