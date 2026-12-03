import { CartItem, PromoCode } from '../types'
import { AVAILABLE_PROMO_CODES } from '../context/CartContext'
import { api, ApiClientError } from './api'

export interface TrackOrderResult {
  orderNumber: string
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded'
  paymentMethod: string
  total: number
  carrier: string
  trackingNumber: string | null
  estimatedDelivery: string
  createdAt: string
  destination?: {
    city: string
    state: string
  }
  items: {
    name: string
    quantity: number
    selectedSize?: string
    selectedColor?: string
    image?: string
  }[]
  statusHistory: {
    status: string
    note?: string
    changedAt: string
  }[]
}

export interface UserAddress {
  id: string
  fullName: string
  phone: string
  addressLine1: string
  addressLine2?: string
  city: string
  state: string
  postalCode: string
  label: 'Home' | 'Office' | 'Atelier' | 'Other'
  isDefault: boolean
}

export interface OrderItemDetail {
  productId: string
  name: string
  price: number
  quantity: number
  selectedSize?: string
  selectedColor?: string
  image: string
  category?: string
}

export interface OrderRecord {
  orderId: string
  createdAt: string
  items: OrderItemDetail[]
  subtotal: number
  shipping: number
  discount: number
  total: number
  promoCode?: string
  shippingAddress: {
    fullName: string
    addressLine1: string
    addressLine2?: string
    city: string
    state: string
    postalCode: string
    phone: string
  }
  paymentMethod: string
  paymentStatus: 'Paid' | 'Pending'
  status: 'processing' | 'shipped' | 'delivered' | 'cancelled'
  trackingNumber?: string
  carrier?: string
  estimatedDelivery?: string
}

export interface OrderPayload {
  items: CartItem[]
  subtotal: number
  shipping: number
  discount: number
  total: number
  promoCode?: string
  shippingAddress: {
    fullName: string
    addressLine1: string
    addressLine2?: string
    city: string
    state: string
    postalCode: string
    phone: string
  }
  paymentMethod: 'card' | 'upi' | 'netbanking' | 'cod' | string
}

const DEFAULT_SEED_ORDERS: OrderRecord[] = [
  {
    orderId: 'SHN-84920',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 22).toISOString(), // ~22 hours ago
    items: [
      {
        productId: 'shiny-ring-01',
        name: 'Aura Croissant Dome Ring',
        price: 1899,
        quantity: 1,
        selectedSize: 'Size 7',
        selectedColor: '18K Gold',
        image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1000&q=85',
        category: 'rings',
      },
      {
        productId: 'shiny-neck-01',
        name: 'Elysian Snake Chain Necklace',
        price: 2499,
        quantity: 1,
        selectedSize: '16 Inch',
        selectedColor: '18K Gold',
        image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=85',
        category: 'necklaces',
      },
    ],
    subtotal: 4398,
    shipping: 0,
    discount: 0,
    total: 4398,
    shippingAddress: {
      fullName: 'Barath',
      addressLine1: '108 Marine Drive, Penthouse 4',
      city: 'Mumbai',
      state: 'Maharashtra',
      postalCode: '400020',
      phone: '+91 98765 43210',
    },
    paymentMethod: 'UPI (Instant QR)',
    paymentStatus: 'Paid',
    status: 'shipped',
    trackingNumber: 'BLU89324021IN',
    carrier: 'BlueDart Air Express',
    estimatedDelivery: 'Tomorrow by 2:00 PM',
  },
  {
    orderId: 'SHN-73019',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 14).toISOString(), // 14 days ago
    items: [
      {
        productId: 'shiny-ring-02',
        name: 'Solstice Chunky Dome Ring',
        price: 1699,
        quantity: 1,
        selectedSize: 'Size 8',
        selectedColor: '18K Gold',
        image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=1000&q=85',
        category: 'rings',
      },
    ],
    subtotal: 1699,
    shipping: 0,
    discount: 0,
    total: 1699,
    shippingAddress: {
      fullName: 'Barath',
      addressLine1: '108 Marine Drive, Penthouse 4',
      city: 'Mumbai',
      state: 'Maharashtra',
      postalCode: '400020',
      phone: '+91 98765 43210',
    },
    paymentMethod: 'Credit Card (Visa)',
    paymentStatus: 'Paid',
    status: 'delivered',
    trackingNumber: 'DEL99410294IN',
    carrier: 'Delhivery Luxury Courier',
    estimatedDelivery: 'Delivered on 14 Nov 2026',
  },
]

export const orderService = {
  async createOrder(payload: OrderPayload): Promise<OrderRecord> {
    try {
      const apiRes = await api.post<{ success: boolean; data: any }>('/orders', {
        items: payload.items.map((item) => ({
          productId: item.product.id,
          productSlug: item.product.slug,
          quantity: item.quantity,
          selectedSize: item.selectedSize,
          selectedColor: item.selectedColor,
        })),
        shippingAddress: payload.shippingAddress,
        paymentMethod:
          payload.paymentMethod === 'upi'
            ? 'UPI (Instant QR)'
            : payload.paymentMethod === 'card'
            ? 'Credit / Debit Card'
            : payload.paymentMethod === 'cod'
            ? 'Cash on Delivery (COD)'
            : payload.paymentMethod,
        promoCode: payload.promoCode,
      })

      if (apiRes.success && apiRes.data) {
        const o = apiRes.data
        const mapped: OrderRecord = {
          orderId: o.orderNumber,
          createdAt: o.createdAt,
          items: o.items,
          subtotal: o.subtotal,
          shipping: o.shipping,
          discount: o.discount,
          total: o.total,
          promoCode: o.promoCode,
          shippingAddress: o.shippingAddress,
          paymentMethod: o.paymentMethod,
          paymentStatus: o.paymentStatus === 'paid' ? 'Paid' : 'Pending',
          status: o.status,
          trackingNumber: o.trackingNumber,
          carrier: o.carrier,
          estimatedDelivery: o.estimatedDelivery,
        }
        const existing = this.getUserOrders()
        localStorage.setItem('shiny_orders', JSON.stringify([mapped, ...existing]))
        return mapped
      }
    } catch {
      // Fall back to local storage order record when offline/decoupled
    }

    const formattedItems: OrderItemDetail[] = payload.items.map((item) => ({
      productId: item.product.id,
      name: item.product.name,
      price: item.product.price,
      quantity: item.quantity,
      selectedSize: item.selectedSize || 'Regular',
      selectedColor: item.selectedColor || '18K Gold',
      image: item.product.images?.[0] || item.product.image || '',
      category: item.product.category,
    }))

    const newOrder: OrderRecord = {
      orderId: 'SHN-' + Math.floor(100000 + Math.random() * 900000),
      createdAt: new Date().toISOString(),
      items: formattedItems,
      subtotal: payload.subtotal,
      shipping: payload.shipping,
      discount: payload.discount,
      total: payload.total,
      promoCode: payload.promoCode,
      shippingAddress: payload.shippingAddress,
      paymentMethod:
        payload.paymentMethod === 'upi'
          ? 'UPI (Instant QR)'
          : payload.paymentMethod === 'card'
          ? 'Credit / Debit Card'
          : payload.paymentMethod === 'cod'
          ? 'Cash on Delivery (COD)'
          : 'Net Banking',
      paymentStatus: payload.paymentMethod === 'cod' ? 'Pending' : 'Paid',
      status: 'processing',
      trackingNumber: 'SHN-AIR-' + Math.floor(10000000 + Math.random() * 90000000),
      carrier: 'BlueDart Air Express',
      estimatedDelivery: 'In 2-3 business days',
    }

    try {
      const existing = this.getUserOrders()
      localStorage.setItem('shiny_orders', JSON.stringify([newOrder, ...existing]))
    } catch (e) {
      console.warn('Failed to save order to local storage', e)
    }

    return newOrder
  },

  async trackOrder(orderNumber: string, contact: string): Promise<TrackOrderResult> {
    const cleanOrder = orderNumber.trim().replace(/^#/, '').toUpperCase()
    const cleanContact = contact.trim().toLowerCase()

    try {
      const qs = new URLSearchParams({ orderNumber: cleanOrder, contact: contact.trim() })
      const res = await api.get<{ success: boolean; data: TrackOrderResult }>(
        `/orders/track?${qs.toString()}`
      )
      if (res.success && res.data) {
        return res.data
      }
    } catch (err: any) {
      // Surface real backend 400/404 validation errors, only fall back when offline/503
      if (err instanceof ApiClientError && err.status !== 0 && err.status !== 503) {
        throw err
      }
    }

    // Local fallback
    const localOrders = this.getUserOrders()
    const contactDigits = cleanContact.replace(/\D/g, '')
    const found = localOrders.find((o) => {
      const idMatches = o.orderId.toUpperCase() === cleanOrder
      const phoneDigits = (o.shippingAddress?.phone || '').replace(/\D/g, '')
      const phoneMatches = contactDigits.length >= 10 && phoneDigits.endsWith(contactDigits.slice(-10))
      return idMatches && (phoneMatches || cleanContact.includes('@'))
    })

    if (!found) {
      throw new Error(`No order found matching #${cleanOrder} with those contact details.`)
    }

    return {
      orderNumber: found.orderId,
      status: found.status,
      paymentStatus: found.paymentStatus === 'Paid' ? 'paid' : 'pending',
      paymentMethod: found.paymentMethod,
      total: found.total,
      carrier: found.carrier || 'BlueDart Air Express',
      trackingNumber: found.trackingNumber || null,
      estimatedDelivery: found.estimatedDelivery || '3–5 working days',
      createdAt: found.createdAt,
      destination: found.shippingAddress
        ? { city: found.shippingAddress.city, state: found.shippingAddress.state }
        : undefined,
      items: found.items.map((item) => ({
        name: item.name,
        quantity: item.quantity,
        selectedSize: item.selectedSize,
        selectedColor: item.selectedColor,
        image: item.image,
      })),
      statusHistory: [
        {
          status: found.status,
          note: `Current status: ${found.status}`,
          changedAt: found.createdAt,
        },
      ],
    }
  },

  async fetchMyOrders(): Promise<OrderRecord[]> {
    try {
      const res = await api.get<{ success: boolean; data: any[] }>('/orders/my')
      if (res.success && Array.isArray(res.data)) {
        const mapped: OrderRecord[] = res.data.map((o) => ({
          orderId: o.orderNumber,
          createdAt: o.createdAt,
          items: o.items,
          subtotal: o.subtotal,
          shipping: o.shipping,
          discount: o.discount,
          total: o.total,
          promoCode: o.promoCode,
          shippingAddress: o.shippingAddress,
          paymentMethod: o.paymentMethod,
          paymentStatus: o.paymentStatus === 'paid' ? 'Paid' : 'Pending',
          status: o.status,
          trackingNumber: o.trackingNumber,
          carrier: o.carrier,
          estimatedDelivery: o.estimatedDelivery,
        }))
        localStorage.setItem('shiny_orders', JSON.stringify(mapped))
        return mapped
      }
    } catch {
      // Fallback to local orders if decoupled
    }
    return this.getUserOrders()
  },

  getUserOrders(): OrderRecord[] {
    try {
      const saved = localStorage.getItem('shiny_orders')
      if (saved) {
        return JSON.parse(saved)
      }
      // Populate defaults
      localStorage.setItem('shiny_orders', JSON.stringify(DEFAULT_SEED_ORDERS))
      return DEFAULT_SEED_ORDERS
    } catch {
      return DEFAULT_SEED_ORDERS
    }
  },

  getOrderById(orderId: string): OrderRecord | undefined {
    const orders = this.getUserOrders()
    return orders.find((o) => o.orderId === orderId)
  },

  cancelOrder(orderId: string): boolean {
    try {
      const orders = this.getUserOrders()
      const updated = orders.map((o) => (o.orderId === orderId ? { ...o, status: 'cancelled' as const } : o))
      localStorage.setItem('shiny_orders', JSON.stringify(updated))
      return true
    } catch {
      return false
    }
  },

  getUserAddresses(userId?: string): UserAddress[] {
    try {
      const key = userId ? `shiny_addresses_${userId}` : 'shiny_addresses'
      const saved = localStorage.getItem(key) || (userId ? localStorage.getItem('shiny_addresses') : null)
      if (saved) {
        return JSON.parse(saved)
      }
      return []
    } catch {
      return []
    }
  },

  saveAddress(address: Omit<UserAddress, 'id'> & { id?: string }, userId?: string): UserAddress[] {
    const key = userId ? `shiny_addresses_${userId}` : 'shiny_addresses'
    const current = this.getUserAddresses(userId)
    let updated: UserAddress[]

    const matchIndex = current.findIndex(
      (a) =>
        a.addressLine1.trim().toLowerCase() === address.addressLine1.trim().toLowerCase() &&
        (a.addressLine2 || '').trim().toLowerCase() === (address.addressLine2 || '').trim().toLowerCase() &&
        a.city.trim().toLowerCase() === address.city.trim().toLowerCase() &&
        a.state.trim().toLowerCase() === address.state.trim().toLowerCase() &&
        a.postalCode.trim() === address.postalCode.trim()
    )

    if (address.id) {
      updated = current.map((a) => (a.id === address.id ? { ...(address as UserAddress) } : a))
    } else if (matchIndex >= 0) {
      const existing = current[matchIndex]
      const refreshed: UserAddress = { ...address, id: existing.id }
      updated = [refreshed, ...current.filter((_, idx) => idx !== matchIndex)]
    } else {
      const newAddress: UserAddress = {
        ...address,
        id: 'addr-' + Date.now().toString(36),
      }
      updated = [newAddress, ...current]
    }

    if (address.isDefault) {
      const targetId = address.id || updated[0].id
      updated = updated.map((a) => ({
        ...a,
        isDefault: a.id === targetId,
      }))
    }

    try {
      localStorage.setItem(key, JSON.stringify(updated))
    } catch (e) {
      console.warn('Failed to save address', e)
    }
    return updated
  },

  deleteAddress(id: string, userId?: string): UserAddress[] {
    const key = userId ? `shiny_addresses_${userId}` : 'shiny_addresses'
    const current = this.getUserAddresses(userId)
    const updated = current.filter((a) => a.id !== id)
    // If deleted address was default and there are remaining addresses, make the first one default
    if (updated.length > 0 && !updated.some((a) => a.isDefault)) {
      updated[0].isDefault = true
    }
    try {
      localStorage.setItem(key, JSON.stringify(updated))
    } catch (e) {
      console.warn('Failed to delete address', e)
    }
    return updated
  },

  setDefaultAddress(id: string): UserAddress[] {
    const current = this.getUserAddresses()
    const updated = current.map((a) => ({ ...a, isDefault: a.id === id }))
    try {
      localStorage.setItem('shiny_addresses', JSON.stringify(updated))
    } catch (e) {
      console.warn('Failed to set default address', e)
    }
    return updated
  },

  validateCoupon(code: string, subtotal: number): { valid: boolean; promo?: PromoCode; message: string } {
    const found = AVAILABLE_PROMO_CODES.find((p) => p.code === code.trim().toUpperCase())
    if (!found) {
      return { valid: false, message: 'Invalid promotional code.' }
    }
    if (found.minOrder && subtotal < found.minOrder) {
      return {
        valid: false,
        message: `Code requires a minimum order of ₹${found.minOrder.toLocaleString('en-IN')}`,
      }
    }
    return { valid: true, promo: found, message: 'Promotional code applied successfully.' }
  },
}
