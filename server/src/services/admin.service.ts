import mongoose from 'mongoose'
import { Order, OrderStatus, ORDER_ALLOWED_TRANSITIONS } from '../models/Order.model'
import { Product } from '../models/Product.model'
import { User, IUser } from '../models/User.model'
import { StockMovement } from '../models/StockMovement.model'
import { StoreSettings } from '../models/StoreSettings.model'
import { ApiError } from '../utils/ApiError'

export const adminService = {
  async getSettings() {
    let settings = await StoreSettings.findOne({ key: 'default' })
    if (!settings) {
      settings = await StoreSettings.create({ key: 'default' })
    }
    return settings
  },

  async updateSettings(input: Partial<{
    storeName: string
    tagline: string
    supportEmail: string
    supportPhone: string
    freeShippingThreshold: number
    standardShippingFee: number
    lowStockThreshold: number
  }>) {
    const settings = await StoreSettings.findOneAndUpdate(
      { key: 'default' },
      { $set: input },
      { new: true, upsert: true, runValidators: true }
    )
    return settings
  },

  async getDashboardStats(range: '7d' | '30d' | '90d' = '30d') {
    const settings = await this.getSettings()
    const lowStockThreshold = settings.lowStockThreshold || 5

    const days = range === '7d' ? 7 : range === '90d' ? 90 : 30
    const startDate = new Date()
    startDate.setHours(0, 0, 0, 0)
    startDate.setDate(startDate.getDate() - (days - 1))

    const [
      revenueAgg,
      totalOrders,
      pendingOrders,
      totalCustomers,
      totalActiveProducts,
      lowStockProducts,
      statusBreakdownAgg,
      revenueTimelineAgg,
      recentOrders,
      bestSellingAgg,
      lowStockAlerts,
    ] = await Promise.all([
      Order.aggregate([
        { $match: { status: { $ne: 'cancelled' } } },
        {
          $group: {
            _id: null,
            confirmedPaidRevenue: {
              $sum: { $cond: [{ $eq: ['$paymentStatus', 'paid'] }, '$total', 0] },
            },
            totalOrderValue: { $sum: '$total' },
          },
        },
      ]),
      Order.countDocuments(),
      Order.countDocuments({ status: 'pending' }),
      User.countDocuments({ role: 'customer', isActive: true }),
      Product.countDocuments({ isActive: true }),
      Product.countDocuments({ isActive: true, stock: { $lte: lowStockThreshold } }),
      Order.aggregate([
        {
          $group: {
            _id: '$status',
            count: { $sum: 1 },
            value: { $sum: '$total' },
          },
        },
      ]),
      Order.aggregate([
        {
          $match: {
            createdAt: { $gte: startDate },
            status: { $ne: 'cancelled' },
          },
        },
        {
          $group: {
            _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
            paidRevenue: {
              $sum: { $cond: [{ $eq: ['$paymentStatus', 'paid'] }, '$total', 0] },
            },
            orderValue: { $sum: '$total' },
            ordersCount: { $sum: 1 },
          },
        },
        { $sort: { _id: 1 } },
      ]),
      Order.find().sort({ createdAt: -1 }).limit(6),
      Order.aggregate([
        { $match: { status: { $ne: 'cancelled' } } },
        { $unwind: '$items' },
        {
          $group: {
            _id: '$items.productId',
            name: { $first: '$items.name' },
            image: { $first: '$items.image' },
            category: { $first: '$items.category' },
            unitsSold: { $sum: '$items.quantity' },
            revenue: { $sum: { $multiply: ['$items.price', '$items.quantity'] } },
          },
        },
        { $sort: { unitsSold: -1, revenue: -1 } },
        { $limit: 5 },
      ]),
      Product.find({ isActive: true, stock: { $lte: lowStockThreshold } })
        .sort({ stock: 1 })
        .limit(8)
        .select('name slug category stock price images'),
    ])

    const timelineMap = new Map<string, { paidRevenue: number; orderValue: number; ordersCount: number }>()
    for (const row of revenueTimelineAgg) {
      timelineMap.set(row._id, {
        paidRevenue: row.paidRevenue,
        orderValue: row.orderValue,
        ordersCount: row.ordersCount,
      })
    }

    const revenueChart: { date: string; label: string; revenue: number; paidRevenue: number; orders: number }[] = []
    for (let i = 0; i < days; i++) {
      const d = new Date(startDate)
      d.setDate(startDate.getDate() + i)
      const iso = d.toISOString().slice(0, 10)
      const entry = timelineMap.get(iso) || { paidRevenue: 0, orderValue: 0, ordersCount: 0 }
      revenueChart.push({
        date: iso,
        label: d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
        revenue: entry.orderValue,
        paidRevenue: entry.paidRevenue,
        orders: entry.ordersCount,
      })
    }

    const statuses: OrderStatus[] = ['pending', 'processing', 'shipped', 'delivered', 'cancelled']
    const statusMap = new Map<string, { count: number; value: number }>()
    for (const s of statusBreakdownAgg) {
      statusMap.set(s._id, { count: s.count, value: s.value })
    }

    const orderStatusBreakdown = statuses.map((status) => ({
      status,
      count: statusMap.get(status)?.count || 0,
      value: statusMap.get(status)?.value || 0,
    }))

    const revSummary = revenueAgg[0] || { confirmedPaidRevenue: 0, totalOrderValue: 0 }

    return {
      kpis: {
        totalRevenue: revSummary.confirmedPaidRevenue,
        grossOrderValue: revSummary.totalOrderValue,
        totalOrders,
        totalCustomers,
        totalActiveProducts,
        pendingOrders,
        lowStockProducts,
        lowStockThreshold,
      },
      revenueChart,
      orderStatusBreakdown,
      recentOrders,
      bestSellingProducts: bestSellingAgg,
      lowStockAlerts,
    }
  },

  async getNotifications() {
    const settings = await this.getSettings()
    const lowStockThreshold = settings.lowStockThreshold || 5

    const [pendingOrders, lowStockItems] = await Promise.all([
      Order.find({ status: 'pending' }).sort({ createdAt: -1 }).limit(5).select('orderNumber customerName total createdAt'),
      Product.find({ isActive: true, stock: { $lte: lowStockThreshold } }).sort({ stock: 1 }).limit(5).select('name stock slug'),
    ])

    return {
      pendingOrders,
      lowStockItems,
      totalCount: pendingOrders.length + lowStockItems.length,
    }
  },

  async getOrders(filters: {
    page?: number
    limit?: number
    search?: string
    status?: string
    paymentStatus?: string
    dateFrom?: string
    dateTo?: string
  }) {
    const page = Math.max(1, Number(filters.page) || 1)
    const limit = Math.max(1, Math.min(50, Number(filters.limit) || 12))
    const skip = (page - 1) * limit

    const query: any = {}

    if (filters.status && filters.status !== 'all') {
      query.status = filters.status
    }
    if (filters.paymentStatus && filters.paymentStatus !== 'all') {
      query.paymentStatus = filters.paymentStatus
    }
    if (filters.search?.trim()) {
      const s = filters.search.trim()
      query.$or = [
        { orderNumber: { $regex: s, $options: 'i' } },
        { customerName: { $regex: s, $options: 'i' } },
        { customerEmail: { $regex: s, $options: 'i' } },
        { customerPhone: { $regex: s, $options: 'i' } },
      ]
    }
    if (filters.dateFrom || filters.dateTo) {
      query.createdAt = {}
      if (filters.dateFrom) query.createdAt.$gte = new Date(filters.dateFrom)
      if (filters.dateTo) {
        const end = new Date(filters.dateTo)
        end.setHours(23, 59, 59, 999)
        query.createdAt.$lte = end
      }
    }

    const [total, orders] = await Promise.all([
      Order.countDocuments(query),
      Order.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit),
    ])

    return {
      data: orders,
      pagination: { page, limit, total, totalPages: Math.ceil(total / limit) || 1 },
    }
  },

  async getOrderById(id: string) {
    const query = mongoose.Types.ObjectId.isValid(id) ? { _id: id } : { orderNumber: id }
    const order = await Order.findOne(query)
    if (!order) {
      throw new ApiError(404, 'Order not found.')
    }
    return order
  },

  async updateOrderStatus(
    id: string,
    adminUser: IUser,
    input: {
      status: OrderStatus
      note?: string
      trackingNumber?: string
      carrier?: string
      estimatedDelivery?: string
    }
  ) {
    const order = await this.getOrderById(id)

    if (order.status === input.status) {
      throw new ApiError(400, `Order is already in '${input.status}' status.`)
    }

    const allowed = ORDER_ALLOWED_TRANSITIONS[order.status] || []
    if (!allowed.includes(input.status)) {
      throw new ApiError(
        400,
        `Invalid status transition from '${order.status}' to '${input.status}'. Allowed transitions: ${
          allowed.length ? allowed.join(', ') : 'none'
        }.`
      )
    }

    order.status = input.status
    if (input.trackingNumber !== undefined) order.trackingNumber = input.trackingNumber
    if (input.carrier !== undefined) order.carrier = input.carrier
    if (input.estimatedDelivery !== undefined) order.estimatedDelivery = input.estimatedDelivery

    order.statusHistory.push({
      status: input.status,
      changedBy: adminUser._id as any,
      changedByEmail: adminUser.email,
      note: input.note || `Fulfilment status updated to ${input.status}.`,
      changedAt: new Date(),
    })

    // IMPORTANT: Never alter paymentStatus here — paymentStatus is strictly managed by payment verification
    await order.save()

    // Restore stock if admin cancelled an order
    if (input.status === 'cancelled') {
      for (const item of order.items) {
        if (!item.product) continue
        const product = await Product.findById(item.product)
        if (!product) continue
        const previousStock = product.stock
        const newStock = previousStock + item.quantity
        product.stock = newStock
        await product.save()

        await StockMovement.create({
          product: product._id,
          productName: product.name,
          previousStock,
          newStock,
          changeAmount: item.quantity,
          reason: `Order ${order.orderNumber} cancelled by admin`,
          changedBy: adminUser._id,
          changedByEmail: adminUser.email,
        })
      }
    }

    return order
  },

  async getInventory(filters: { page?: number; limit?: number; filter?: string; search?: string }) {
    const settings = await this.getSettings()
    const lowStockThreshold = settings.lowStockThreshold || 5

    const page = Math.max(1, Number(filters.page) || 1)
    const limit = Math.max(1, Math.min(50, Number(filters.limit) || 12))
    const skip = (page - 1) * limit

    const query: any = { isActive: true }
    if (filters.search?.trim()) {
      query.name = { $regex: filters.search.trim(), $options: 'i' }
    }
    if (filters.filter === 'low') {
      query.stock = { $gt: 0, $lte: lowStockThreshold }
    } else if (filters.filter === 'out') {
      query.stock = 0
    } else if (filters.filter === 'healthy') {
      query.stock = { $gt: lowStockThreshold }
    }

    const [total, items, totalUnitsAgg, lowCount, outCount] = await Promise.all([
      Product.countDocuments(query),
      Product.find(query).sort({ stock: 1, name: 1 }).skip(skip).limit(limit),
      Product.aggregate([{ $match: { isActive: true } }, { $group: { _id: null, totalUnits: { $sum: '$stock' } } }]),
      Product.countDocuments({ isActive: true, stock: { $gt: 0, $lte: lowStockThreshold } }),
      Product.countDocuments({ isActive: true, stock: 0 }),
    ])

    return {
      data: items,
      summary: {
        totalUnits: totalUnitsAgg[0]?.totalUnits || 0,
        lowStockCount: lowCount,
        outOfStockCount: outCount,
        lowStockThreshold,
      },
      pagination: { page, limit, total, totalPages: Math.ceil(total / limit) || 1 },
    }
  },

  async getStockMovements(limit: number = 30) {
    return StockMovement.find().sort({ createdAt: -1 }).limit(Math.min(100, limit))
  },

  async adjustInventory(productId: string, newStock: number, reason: string, adminUser: IUser) {
    if (!Number.isInteger(newStock) || newStock < 0) {
      throw new ApiError(400, 'Stock must be a non-negative integer.')
    }

    const product = await Product.findById(productId)
    if (!product) {
      throw new ApiError(404, 'Product not found.')
    }

    const previousStock = product.stock
    product.stock = newStock
    await product.save()

    const movement = await StockMovement.create({
      product: product._id,
      productName: product.name,
      previousStock,
      newStock,
      changeAmount: newStock - previousStock,
      reason,
      changedBy: adminUser._id,
      changedByEmail: adminUser.email,
    })

    return { product, movement }
  },

  async getCustomers(filters: { page?: number; limit?: number; search?: string }) {
    const page = Math.max(1, Number(filters.page) || 1)
    const limit = Math.max(1, Math.min(50, Number(filters.limit) || 12))
    const skip = (page - 1) * limit

    const query: any = { role: 'customer' }
    if (filters.search?.trim()) {
      const s = filters.search.trim()
      query.$or = [
        { name: { $regex: s, $options: 'i' } },
        { email: { $regex: s, $options: 'i' } },
        { phone: { $regex: s, $options: 'i' } },
      ]
    }

    const [total, customers] = await Promise.all([
      User.countDocuments(query),
      User.find(query)
        .select('name email phone role isActive createdAt lastLoginAt')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
    ])

    const customerIds = customers.map((c) => c._id)
    const orderStats = await Order.aggregate([
      { $match: { customer: { $in: customerIds } } },
      {
        $group: {
          _id: '$customer',
          ordersCount: { $sum: 1 },
          totalSpent: { $sum: { $cond: [{ $ne: ['$status', 'cancelled'] }, '$total', 0] } },
          lastOrderAt: { $max: '$createdAt' },
        },
      },
    ])

    const statsMap = new Map<string, { ordersCount: number; totalSpent: number; lastOrderAt?: Date }>()
    for (const s of orderStats) {
      statsMap.set(s._id.toString(), {
        ordersCount: s.ordersCount,
        totalSpent: s.totalSpent,
        lastOrderAt: s.lastOrderAt,
      })
    }

    const data = customers.map((c) => {
      const stats = statsMap.get(c._id.toString()) || { ordersCount: 0, totalSpent: 0 }
      return {
        id: c._id.toString(),
        name: c.name,
        email: c.email,
        phone: c.phone || '',
        isActive: c.isActive,
        createdAt: c.createdAt,
        lastLoginAt: c.lastLoginAt,
        ordersCount: stats.ordersCount,
        totalSpent: stats.totalSpent,
        lastOrderAt: stats.lastOrderAt,
      }
    })

    return {
      data,
      pagination: { page, limit, total, totalPages: Math.ceil(total / limit) || 1 },
    }
  },

  async getCustomerById(id: string) {
    const customer = await User.findOne({ _id: id, role: 'customer' }).select(
      'name email phone isActive createdAt lastLoginAt'
    )
    if (!customer) {
      throw new ApiError(404, 'Customer not found.')
    }

    const orders = await Order.find({ customer: customer._id }).sort({ createdAt: -1 })
    const totalSpent = orders
      .filter((o) => o.status !== 'cancelled')
      .reduce((acc, o) => acc + o.total, 0)

    return {
      customer: {
        id: customer._id.toString(),
        name: customer.name,
        email: customer.email,
        phone: customer.phone || '',
        isActive: customer.isActive,
        createdAt: customer.createdAt,
        lastLoginAt: customer.lastLoginAt,
      },
      stats: {
        totalOrders: orders.length,
        totalSpent,
      },
      orders,
    }
  },
}
