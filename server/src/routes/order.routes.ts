import { Router } from 'express'
import {
  trackOrder,
  createOrder,
  getMyOrders,
  getOrderById,
  cancelMyOrder,
} from '../controllers/order.controller'
import { validateRequest } from '../middleware/validate.middleware'
import { requireAuth, requireDatabase } from '../middleware/auth.middleware'
import { createOrderSchema } from '../validators/order.validator'

const router = Router()

router.get('/track', requireDatabase, trackOrder)

router.use(requireAuth)

router.post('/', validateRequest(createOrderSchema), createOrder)
router.get('/my', getMyOrders)
router.get('/:id', getOrderById)
router.put('/:id/cancel', cancelMyOrder)

export default router
