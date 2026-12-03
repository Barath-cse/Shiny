import mongoose from 'mongoose'
import { Order, IOrder, IOrderItem } from '../models/Order.model'
import { Product } from '../models/Product.model'
import { StockMovement } from '../models/StockMovement.model'
import { StoreSettings } from '../models/StoreSettings.model'
import { IUser } from '../models/User.model'
import { ApiError } from '../utils/ApiError'

const PROMO_RULES: Record<string, { discountPercent?: number; discountAmount?: number; minOrder?: number }> = {
  SHINY10: { discountPercent: 10 },
  WELCOME15: { discountPercent: 15 },
  SPARKLE500: { discountAmount: 500, minOrder: 2999 },
}

const generateOrderNumber = (): string => {
  const num = Math.floor(100000 + Math.random() * 900000)
  return `SHN-${num}`
}

export const orderService = {
  async trackOrder(orderNumberInput: string, contactInput: string) {
    const cleanOrder = orderNumberInput.trim().replace(/^#/, '').toUpperCase()
    const cleanContact = contactInput.trim().toLowerCase()

    if (!cleanOrder || !cleanContact) {
      throw new ApiError(400, 'Please enter both your Order ID and email or mobile number.')
    }

    const order = await Order.findOne({ orderNumber: cleanOrder })
    if (!order) {
      throw new ApiError(404, `No order found matching #${cleanOrder}.`)
    }

    const contactDigits = cleanContact.replace(/\D/g, '')
    const orderPhoneDigits = (order.customerPhone || '').replace(/\D/g, '')
    const shippingPhoneDigits = (order.shippingAddress?.phone || '').replace(/\D/g, '')
    const emailMatches = order.customerEmail?.toLowerCase() === cleanContact
    const phoneMatches =
      contactDigits.length >= 10 &&
      (orderPhoneDigits.endsWith(contactDigits.slice(-10)) ||
        shippingPhoneDigits.endsWith(contactDigits.slice(-10)))

    if (!emailMatches && !phoneMatches) {
      throw new ApiError(404, `No order found matching #${cleanOrder} with those contact details.`)
    }

    return {
      orderNumber: order.orderNumber,
      status: order.status,
      paymentStatus: order.paymentStatus,
      paymentMethod: order.paymentMethod,
      total: order.total,
      carrier: order.carrier || 'BlueDart Air Express',
      trackingNumber: order.trackingNumber || null,
      estimatedDelivery: order.estimatedDelivery || '3–5 working days',
      createdAt: order.createdAt,
      destination: {
        city: order.shippingAddress.city,
        state: order.shippingAddress.state,
      },
      items: order.items.map((item) => ({
        name: item.name,
        quantity: item.quantity,
        selectedSize: item.selectedSize,
        selectedColor: item.selectedColor,
        image: item.image,
      })),
      statusHistory: order.statusHistory.map((entry) => ({
        status: entry.status,
        note: entry.note,
        changedAt: entry.changedAt,
      })),
    }
  },

  async createOrder(
    user: IUser,
    input: {
      items: {
        productId: string
        productSlug?: string
        quantity: number
        selectedSize?: string
        selectedColor?: string
      }[]
      shippingAddress: IOrder['shippingAddress']
      paymentMethod: string
      promoCode?: string
    }
  ): Promise<IOrder> {
    const settings = await StoreSettings.findOne({ key: 'default' })
    const freeShippingThreshold = settings?.freeShippingThreshold ?? 1499
    const standardShippingFee = settings?.standardShippingFee ?? 99

    const resolvedItems: IOrderItem[] = []
    let subtotal = 0

    for (const reqItem of input.items) {
      let product = null
      if (mongoose.Types.ObjectId.isValid(reqItem.productId)) {
        product = await Product.findOne({ _id: reqItem.productId, isActive: true })
      } else {
        product = await Product.findOne({
          slug: { $in: [reqItem.productId, reqItem.productSlug].filter(Boolean) },
          isActive: true,
        })
      }

      if (!product) {
        throw new ApiError(404, `Product '${reqItem.productId}' is no longer available.`)
      }

      if (product.stock < reqItem.quantity) {
        throw new ApiError(
          400,
          `Insufficient stock for '${product.name}'. Available: ${product.stock}, Requested: ${reqItem.quantity}.`
        )
      }

      subtotal += product.price * reqItem.quantity
      resolvedItems.push({
        product: product._id as any,
        productId: product._id.toString(),
        name: product.name,
        slug: product.slug,
        price: product.price,
        quantity: reqItem.quantity,
        selectedSize: reqItem.selectedSize || product.availableSizes?.[0] || 'Regular',
        selectedColor: reqItem.selectedColor || product.availableColors?.[0] || '18K Gold',
        image: product.images?.[0] || '',
        category: product.category,
      })
    }

    let discount = 0
    let normalizedPromo: string | undefined
    if (input.promoCode?.trim()) {
      const code = input.promoCode.trim().toUpperCase()
      const rule = PROMO_RULES[code]
      if (!rule) {
        throw new ApiError(400, `Promotional code '${code}' is invalid.`)
      }
      if (rule.minOrder && subtotal < rule.minOrder) {
        throw new ApiError(400, `Code '${code}' requires a minimum subtotal of ₹${rule.minOrder}.`)
      }
      normalizedPromo = code
      if (rule.discountPercent) {
        discount = Math.round((subtotal * rule.discountPercent) / 100)
      } else if (rule.discountAmount) {
        discount = rule.discountAmount
      }
    }

    const shipping = subtotal >= freeShippingThreshold ? 0 : standardShippingFee
    const total = Math.max(0, subtotal - discount + shipping)

    // Decrement stock and log movement
    for (const item of resolvedItems) {
      const product = await Product.findById(item.product)
      if (!product) continue
      const previousStock = product.stock
      const newStock = Math.max(0, previousStock - item.quantity)
      product.stock = newStock
      await product.save()

      await StockMovement.create({
        product: product._id,
        productName: product.name,
        previousStock,
        newStock,
        changeAmount: -item.quantity,
        reason: 'Customer order placed',
        changedBy: user._id,
        changedByEmail: user.email,
      })
    }

    const orderNumber = generateOrderNumber()
    // Security rule: paymentStatus always starts as 'pending' until verified by payment backend
    const order = await Order.create({
      orderNumber,
      customer: user._id,
      customerName: input.shippingAddress.fullName || user.name,
      customerEmail: user.email,
      customerPhone: input.shippingAddress.phone || user.phone || 'N/A',
      items: resolvedItems,
      subtotal,
      shipping,
      discount,
      total,
      promoCode: normalizedPromo,
      shippingAddress: input.shippingAddress,
      paymentMethod: input.paymentMethod,
      paymentStatus: 'pending',
      status: 'pending',
      carrier: 'BlueDart Air Express',
      estimatedDelivery: '3–5 working days',
      statusHistory: [
        {
          status: 'pending',
          changedBy: user._id as any,
          changedByEmail: user.email,
          note: 'Order created and awaiting confirmation.',
          changedAt: new Date(),
        },
      ],
    })

    return order
  },

  async getMyOrders(userId: string): Promise<IOrder[]> {
    return Order.find({ customer: userId }).sort({ createdAt: -1 })
  },

  async getOrderForUser(orderIdOrNumber: string, user: IUser): Promise<IOrder> {
    const query = mongoose.Types.ObjectId.isValid(orderIdOrNumber)
      ? { _id: orderIdOrNumber }
      : { orderNumber: orderIdOrNumber }

    const order = await Order.findOne(query)
    if (!order) {
      throw new ApiError(404, 'Order not found.')
    }

    if (user.role !== 'admin' && order.customer?.toString() !== user._id.toString()) {
      throw new ApiError(403, 'You are not authorized to view this order.')
    }

    return order
  },

  async cancelMyOrder(orderIdOrNumber: string, user: IUser): Promise<IOrder> {
    const order = await this.getOrderForUser(orderIdOrNumber, user)
    if (order.status !== 'pending' && order.status !== 'processing') {
      throw new ApiError(400, `Orders in '${order.status}' state cannot be cancelled.`)
    }

    order.status = 'cancelled'
    order.statusHistory.push({
      status: 'cancelled',
      changedBy: user._id as any,
      changedByEmail: user.email,
      note: 'Cancelled by customer.',
      changedAt: new Date(),
    })
    await order.save()

    // Restore stock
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
        reason: `Order ${order.orderNumber} cancelled`,
        changedBy: user._id,
        changedByEmail: user.email,
      })
    }

    return order
  },
}
