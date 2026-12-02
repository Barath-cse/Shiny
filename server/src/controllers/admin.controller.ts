import { Response } from 'express'
import { adminService } from '../services/admin.service'
import { productService } from '../services/product.service'
import { categoryService } from '../services/category.service'
import { asyncHandler } from '../utils/asyncHandler'
import { AuthenticatedRequest } from '../middleware/auth.middleware'

export const getDashboardStats = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const range = (req.query.range as '7d' | '30d' | '90d') || '30d'
  const data = await adminService.getDashboardStats(range)

  res.status(200).json({
    success: true,
    message: 'Dashboard analytics retrieved successfully',
    data,
  })
})

export const getNotifications = asyncHandler(async (_req: AuthenticatedRequest, res: Response) => {
  const data = await adminService.getNotifications()

  res.status(200).json({
    success: true,
    message: 'Notifications retrieved successfully',
    data,
  })
})

export const getAdminProducts = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const settings = await adminService.getSettings()
  const { page, limit, search, category, availability, sort } = req.query as any
  const result = await productService.getAdminProducts({
    page: page ? Number(page) : 1,
    limit: limit ? Number(limit) : 10,
    search,
    category,
    availability,
    sort,
    lowStockThreshold: settings.lowStockThreshold,
  })

  res.status(200).json({
    success: true,
    message: 'Admin products retrieved successfully',
    data: result.data,
    pagination: result.pagination,
  })
})

export const getAdminProductById = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const product = await productService.getProductById(String(req.params.id))

  res.status(200).json({
    success: true,
    message: 'Product retrieved successfully',
    data: product,
  })
})

export const getAdminCategories = asyncHandler(async (_req: AuthenticatedRequest, res: Response) => {
  const categories = await categoryService.getAdminCategories()

  res.status(200).json({
    success: true,
    message: 'Admin categories retrieved successfully',
    data: categories,
  })
})

export const getAdminOrders = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const { page, limit, search, status, paymentStatus, dateFrom, dateTo } = req.query as any
  const result = await adminService.getOrders({
    page: page ? Number(page) : 1,
    limit: limit ? Number(limit) : 12,
    search,
    status,
    paymentStatus,
    dateFrom,
    dateTo,
  })

  res.status(200).json({
    success: true,
    message: 'Admin orders retrieved successfully',
    data: result.data,
    pagination: result.pagination,
  })
})

export const getAdminOrderById = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const order = await adminService.getOrderById(String(req.params.id))

  res.status(200).json({
    success: true,
    message: 'Order retrieved successfully',
    data: order,
  })
})

export const updateOrderStatus = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const order = await adminService.updateOrderStatus(String(req.params.id), req.user!, req.body)

  res.status(200).json({
    success: true,
    message: 'Order fulfilment status updated successfully',
    data: order,
  })
})

export const getInventory = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const { page, limit, filter, search } = req.query as any
  const result = await adminService.getInventory({
    page: page ? Number(page) : 1,
    limit: limit ? Number(limit) : 12,
    filter,
    search,
  })

  res.status(200).json({
    success: true,
    message: 'Inventory retrieved successfully',
    data: result.data,
    summary: result.summary,
    pagination: result.pagination,
  })
})

export const getStockMovements = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const limit = req.query.limit ? Number(req.query.limit) : 30
  const movements = await adminService.getStockMovements(limit)

  res.status(200).json({
    success: true,
    message: 'Stock movement history retrieved successfully',
    data: movements,
  })
})

export const adjustInventory = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const { stock, reason } = req.body
  const result = await adminService.adjustInventory(
    String(req.params.productId),
    Number(stock),
    reason,
    req.user!
  )

  res.status(200).json({
    success: true,
    message: 'Stock quantity updated successfully',
    data: result,
  })
})

export const getCustomers = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const { page, limit, search } = req.query as any
  const result = await adminService.getCustomers({
    page: page ? Number(page) : 1,
    limit: limit ? Number(limit) : 12,
    search,
  })

  res.status(200).json({
    success: true,
    message: 'Customers retrieved successfully',
    data: result.data,
    pagination: result.pagination,
  })
})

export const getCustomerById = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const detail = await adminService.getCustomerById(String(req.params.id))

  res.status(200).json({
    success: true,
    message: 'Customer profile retrieved successfully',
    data: detail,
  })
})

export const getSettings = asyncHandler(async (_req: AuthenticatedRequest, res: Response) => {
  const settings = await adminService.getSettings()

  res.status(200).json({
    success: true,
    message: 'Store settings retrieved successfully',
    data: settings,
  })
})

export const updateSettings = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const settings = await adminService.updateSettings(req.body)

  res.status(200).json({
    success: true,
    message: 'Store settings updated successfully',
    data: settings,
  })
})
