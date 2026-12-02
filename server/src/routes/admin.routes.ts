import { Router } from 'express'
import {
  getDashboardStats,
  getNotifications,
  getAdminProducts,
  getAdminProductById,
  getAdminCategories,
  getAdminOrders,
  getAdminOrderById,
  updateOrderStatus,
  getInventory,
  getStockMovements,
  adjustInventory,
  getCustomers,
  getCustomerById,
  getSettings,
  updateSettings,
} from '../controllers/admin.controller'
import { requireAuth, requireAdmin } from '../middleware/auth.middleware'
import { validateRequest } from '../middleware/validate.middleware'
import {
  dashboardQuerySchema,
  adminProductsQuerySchema,
  adminOrdersQuerySchema,
  updateOrderStatusSchema,
  updateInventorySchema,
  adminCustomersQuerySchema,
  updateSettingsSchema,
} from '../validators/admin.validator'

const router = Router()

// Every admin route strictly requires verified JWT + admin role
router.use(requireAuth, requireAdmin)

router.get('/dashboard', validateRequest(dashboardQuerySchema), getDashboardStats)
router.get('/notifications', getNotifications)

router.get('/products', validateRequest(adminProductsQuerySchema), getAdminProducts)
router.get('/products/:id', getAdminProductById)

router.get('/categories', getAdminCategories)

router.get('/orders', validateRequest(adminOrdersQuerySchema), getAdminOrders)
router.get('/orders/:id', getAdminOrderById)
router.patch('/orders/:id/status', validateRequest(updateOrderStatusSchema), updateOrderStatus)

router.get('/inventory', getInventory)
router.get('/inventory/movements', getStockMovements)
router.patch('/inventory/:productId', validateRequest(updateInventorySchema), adjustInventory)

router.get('/customers', validateRequest(adminCustomersQuerySchema), getCustomers)
router.get('/customers/:id', getCustomerById)

router.get('/settings', getSettings)
router.put('/settings', validateRequest(updateSettingsSchema), updateSettings)

export default router
