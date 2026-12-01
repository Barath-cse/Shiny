import { CartItem, PromoCode } from '../types'
import { AVAILABLE_PROMO_CODES } from '../context/CartContext'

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

  getUserAddresses(): UserAddress[] {
    try {
      const saved = localStorage.getItem('shiny_addresses')
      if (saved) {
        return JSON.parse(saved)
      }
      return []
    } catch {
      return []
    }
  },

  saveAddress(address: Omit<UserAddress, 'id'> & { id?: string }): UserAddress[] {
    const current = this.getUserAddresses()
    let updated: UserAddress[]

    if (address.id) {
      updated = current.map((a) => (a.id === address.id ? { ...(address as UserAddress) } : a))
    } else {
      const newAddress: UserAddress = {
        ...address,
        id: 'addr-' + Date.now().toString(36),
      }
      updated = [newAddress, ...current]
    }

    if (address.isDefault) {
      updated = updated.map((a) => ({
        ...a,
        isDefault: a.id === (address.id || updated[0].id),
      }))
    }

    try {
      localStorage.setItem('shiny_addresses', JSON.stringify(updated))
    } catch (e) {
      console.warn('Failed to save address', e)
    }
    return updated
  },

  deleteAddress(id: string): UserAddress[] {
    const current = this.getUserAddresses()
    const updated = current.filter((a) => a.id !== id)
    // If deleted address was default and there are remaining addresses, make the first one default
    if (updated.length > 0 && !updated.some((a) => a.isDefault)) {
      updated[0].isDefault = true
    }
    try {
      localStorage.setItem('shiny_addresses', JSON.stringify(updated))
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
