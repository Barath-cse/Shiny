import { Request, Response } from 'express'
import { orderService } from '../services/order.service'
import { asyncHandler } from '../utils/asyncHandler'
import { AuthenticatedRequest } from '../middleware/auth.middleware'

export const trackOrder = asyncHandler(async (req: Request, res: Response) => {
  const orderNumber = String(req.query.orderNumber || '')
  const contact = String(req.query.contact || '')
  const tracking = await orderService.trackOrder(orderNumber, contact)

  res.status(200).json({
    success: true,
    message: 'Order tracking retrieved successfully',
    data: tracking,
  })
})

export const createOrder = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const order = await orderService.createOrder(req.user!, req.body)

  res.status(201).json({
    success: true,
    message: 'Order placed successfully',
    data: order,
  })
})

export const getMyOrders = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const orders = await orderService.getMyOrders(req.user!.id)

  res.status(200).json({
    success: true,
    message: 'Orders retrieved successfully',
    data: orders,
  })
})

export const getOrderById = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const order = await orderService.getOrderForUser(String(req.params.id), req.user!)

  res.status(200).json({
    success: true,
    message: 'Order retrieved successfully',
    data: order,
  })
})

export const cancelMyOrder = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const order = await orderService.cancelMyOrder(String(req.params.id), req.user!)

  res.status(200).json({
    success: true,
    message: 'Order cancelled successfully',
    data: order,
  })
})
