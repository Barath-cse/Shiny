import { api } from './api'

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded'

export interface PaginationMeta {
  page: number
  limit: number
  total: number
  totalPages: number
}

export interface DashboardAnalytics {
  kpis: {
    totalRevenue: number
    grossOrderValue: number
    totalOrders: number
    totalCustomers: number
    totalActiveProducts: number
    pendingOrders: number
    lowStockProducts: number
    lowStockThreshold: number
  }
  revenueChart: {
    date: string
    label: string
    revenue: number
    paidRevenue: number
    orders: number
  }[]
  orderStatusBreakdown: {
    status: OrderStatus
    count: number
    value: number
  }[]
  recentOrders: AdminOrder[]
  bestSellingProducts: {
    _id: string
    name: string
    image: string
    category: string
    unitsSold: number
    revenue: number
  }[]
  lowStockAlerts: {
    id?: string
    _id?: string
    name: string
    slug: string
    category: string
    stock: number
    price: number
    images: string[]
  }[]
}

export interface AdminNotifications {
  pendingOrders: {
    id?: string
    _id?: string
    orderNumber: string
    customerName: string
    total: number
    createdAt: string
  }[]
  lowStockItems: {
    id?: string
    _id?: string
    name: string
    stock: number
    slug: string
  }[]
  totalCount: number
}

export interface AdminProduct {
  id: string
  _id?: string
  name: string
  slug: string
  subtitle?: string
  description: string
  category: string
  price: number
  originalPrice?: number
  images: string[]
  material: string
  coreMetal?: string
  coating?: string
  waterproofRating?: string
  availableSizes: string[]
  availableColors: string[]
  stock: number
  isNewArrival: boolean
  isBestSeller: boolean
  isActive: boolean
  rating: number
  reviewCount: number
  features?: string[]
  antiTarnishCare?: string
  createdAt?: string
  updatedAt?: string
}

export interface AdminCategory {
  id: string
  _id?: string
  name: string
  slug: string
  description?: string
  image: string
  tagline?: string
  isActive: boolean
  productCount: number
  activeProductCount: number
  createdAt?: string
}

export interface AdminOrder {
  id: string
  _id?: string
  orderNumber: string
  customerName: string
  customerEmail: string
  customerPhone: string
  items: {
    productId: string
    name: string
    slug?: string
    price: number
    quantity: number
    selectedSize?: string
    selectedColor?: string
    image: string
    category?: string
  }[]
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
  paymentStatus: PaymentStatus
  paymentReference?: string
  status: OrderStatus
  trackingNumber?: string
  carrier?: string
  estimatedDelivery?: string
  statusHistory: {
    status: OrderStatus
    changedByEmail?: string
    note?: string
    changedAt: string
  }[]
  createdAt: string
  updatedAt: string
}

export interface StockMovementRecord {
  id: string
  productName: string
  previousStock: number
  newStock: number
  changeAmount: number
  reason: string
  changedByEmail?: string
  createdAt: string
}

export interface AdminCustomer {
  id: string
  name: string
  email: string
  phone: string
  isActive: boolean
  createdAt: string
  lastLoginAt?: string
  ordersCount: number
  totalSpent: number
  lastOrderAt?: string
}

export interface StoreSettingsRecord {
  storeName: string
  tagline: string
  supportEmail: string
  supportPhone: string
  currency: string
  freeShippingThreshold: number
  standardShippingFee: number
  lowStockThreshold: number
}

const buildQuery = (params: Record<string, any>) => {
  const qs = new URLSearchParams()
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '') {
      qs.set(k, String(v))
    }
  })
  const s = qs.toString()
  return s ? `?${s}` : ''
}

export const adminService = {
  async getDashboard(range: '7d' | '30d' | '90d' = '30d'): Promise<DashboardAnalytics> {
    const res = await api.get<{ success: boolean; data: DashboardAnalytics }>(
      `/admin/dashboard?range=${range}`
    )
    return res.data
  },

  async getNotifications(): Promise<AdminNotifications> {
    const res = await api.get<{ success: boolean; data: AdminNotifications }>('/admin/notifications')
    return res.data
  },

  async getProducts(params: {
    page?: number
    limit?: number
    search?: string
    category?: string
    availability?: string
    sort?: string
  }): Promise<{ data: AdminProduct[]; pagination: PaginationMeta }> {
    const res = await api.get<{ success: boolean; data: AdminProduct[]; pagination: PaginationMeta }>(
      `/admin/products${buildQuery(params)}`
    )
    return { data: res.data, pagination: res.pagination }
  },

  async getProductById(id: string): Promise<AdminProduct> {
    const res = await api.get<{ success: boolean; data: AdminProduct }>(`/admin/products/${id}`)
    return res.data
  },

  async createProduct(payload: Partial<AdminProduct>): Promise<AdminProduct> {
    const res = await api.post<{ success: boolean; data: AdminProduct }>('/products', payload)
    return res.data
  },

  async updateProduct(id: string, payload: Partial<AdminProduct>): Promise<AdminProduct> {
    const res = await api.put<{ success: boolean; data: AdminProduct }>(`/products/${id}`, payload)
    return res.data
  },

  async deactivateProduct(id: string): Promise<AdminProduct> {
    const res = await api.delete<{ success: boolean; data: AdminProduct }>(`/products/${id}`)
    return res.data
  },

  async uploadImage(image: string, fileType?: string, fileSize?: number): Promise<{ secureUrl: string; url: string }> {
    const res = await api.post<{ success: boolean; data: { secureUrl: string; url: string } }>(
      '/upload/image',
      { image, fileType, fileSize }
    )
    return res.data
  },

  async getCategories(): Promise<AdminCategory[]> {
    const res = await api.get<{ success: boolean; data: AdminCategory[] }>('/admin/categories')
    return res.data
  },

  async createCategory(payload: Partial<AdminCategory>): Promise<AdminCategory> {
    const res = await api.post<{ success: boolean; data: AdminCategory }>('/categories', payload)
    return res.data
  },

  async updateCategory(id: string, payload: Partial<AdminCategory>): Promise<AdminCategory> {
    const res = await api.put<{ success: boolean; data: AdminCategory }>(`/categories/${id}`, payload)
    return res.data
  },

  async deactivateCategory(id: string): Promise<AdminCategory> {
    const res = await api.delete<{ success: boolean; data: AdminCategory }>(`/categories/${id}`)
    return res.data
  },

  async getOrders(params: {
    page?: number
    limit?: number
    search?: string
    status?: string
    paymentStatus?: string
    dateFrom?: string
    dateTo?: string
  }): Promise<{ data: AdminOrder[]; pagination: PaginationMeta }> {
    const res = await api.get<{ success: boolean; data: AdminOrder[]; pagination: PaginationMeta }>(
      `/admin/orders${buildQuery(params)}`
    )
    return { data: res.data, pagination: res.pagination }
  },

  async getOrderById(id: string): Promise<AdminOrder> {
    const res = await api.get<{ success: boolean; data: AdminOrder }>(`/admin/orders/${id}`)
    return res.data
  },

  async updateOrderStatus(
    id: string,
    payload: {
      status: OrderStatus
      note?: string
      trackingNumber?: string
      carrier?: string
      estimatedDelivery?: string
    }
  ): Promise<AdminOrder> {
    const res = await api.patch<{ success: boolean; data: AdminOrder }>(
      `/admin/orders/${id}/status`,
      payload
    )
    return res.data
  },

  async getInventory(params: {
    page?: number
    limit?: number
    filter?: string
    search?: string
  }): Promise<{
    data: AdminProduct[]
    summary: { totalUnits: number; lowStockCount: number; outOfStockCount: number; lowStockThreshold: number }
    pagination: PaginationMeta
  }> {
    const res = await api.get<{
      success: boolean
      data: AdminProduct[]
      summary: { totalUnits: number; lowStockCount: number; outOfStockCount: number; lowStockThreshold: number }
      pagination: PaginationMeta
    }>(`/admin/inventory${buildQuery(params)}`)
    return { data: res.data, summary: res.summary, pagination: res.pagination }
  },

  async getStockMovements(limit: number = 30): Promise<StockMovementRecord[]> {
    const res = await api.get<{ success: boolean; data: StockMovementRecord[] }>(
      `/admin/inventory/movements?limit=${limit}`
    )
    return res.data
  },

  async adjustInventory(productId: string, stock: number, reason: string): Promise<void> {
    await api.patch(`/admin/inventory/${productId}`, { stock, reason })
  },

  async getCustomers(params: {
    page?: number
    limit?: number
    search?: string
  }): Promise<{ data: AdminCustomer[]; pagination: PaginationMeta }> {
    const res = await api.get<{ success: boolean; data: AdminCustomer[]; pagination: PaginationMeta }>(
      `/admin/customers${buildQuery(params)}`
    )
    return { data: res.data, pagination: res.pagination }
  },

  async getCustomerById(id: string): Promise<{
    customer: AdminCustomer
    stats: { totalOrders: number; totalSpent: number }
    orders: AdminOrder[]
  }> {
    const res = await api.get<{
      success: boolean
      data: {
        customer: AdminCustomer
        stats: { totalOrders: number; totalSpent: number }
        orders: AdminOrder[]
      }
    }>(`/admin/customers/${id}`)
    return res.data
  },

  async getSettings(): Promise<StoreSettingsRecord> {
    const res = await api.get<{ success: boolean; data: StoreSettingsRecord }>('/admin/settings')
    return res.data
  },

  async updateSettings(payload: Partial<StoreSettingsRecord>): Promise<StoreSettingsRecord> {
    const res = await api.put<{ success: boolean; data: StoreSettingsRecord }>('/admin/settings', payload)
    return res.data
  },
}
