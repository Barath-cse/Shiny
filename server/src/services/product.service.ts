import { Product, IProduct } from '../models/Product.model'
import { Category } from '../models/Category.model'
import { ApiError } from '../utils/ApiError'
import { isDatabaseConnected } from '../config/database'
import { initialProducts } from '../config/seed'

export interface GetProductsFilter {
  page?: number
  limit?: number
  category?: string
  search?: string
  minPrice?: number
  maxPrice?: number
  sort?: 'price-asc' | 'price-desc' | 'newest' | 'rating' | 'featured'
  inStockOnly?: boolean
}

export interface AdminProductsFilter {
  page?: number
  limit?: number
  search?: string
  category?: string
  availability?: 'all' | 'active' | 'inactive' | 'low-stock' | 'out-of-stock'
  sort?: 'newest' | 'oldest' | 'price-asc' | 'price-desc' | 'stock-asc' | 'stock-desc'
  lowStockThreshold?: number
}

export interface PaginatedResult<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

export const productService = {
  async getProducts(filters: GetProductsFilter = {}): Promise<PaginatedResult<IProduct | any>> {
    const page = Math.max(1, Number(filters.page) || 1)
    const limit = Math.max(1, Math.min(50, Number(filters.limit) || 12))
    const skip = (page - 1) * limit

    if (!isDatabaseConnected()) {
      let list = initialProducts.map((p, idx) => ({ ...p, id: `local-${idx + 1}` }))
      if (filters.category && filters.category !== 'all') {
        const cat = filters.category.toLowerCase().trim()
        list = list.filter((p) => p.category.toLowerCase() === cat)
      }
      if (filters.search?.trim()) {
        const q = filters.search.toLowerCase().trim()
        list = list.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q) ||
            (p.subtitle || '').toLowerCase().includes(q)
        )
      }
      if (filters.inStockOnly) list = list.filter((p) => p.stock > 0)
      if (filters.minPrice !== undefined) list = list.filter((p) => p.price >= filters.minPrice!)
      if (filters.maxPrice !== undefined) list = list.filter((p) => p.price <= filters.maxPrice!)
      const total = list.length
      return {
        data: list.slice(skip, skip + limit),
        pagination: { page, limit, total, totalPages: Math.ceil(total / limit) || 1 },
      }
    }

    const query: any = { isActive: true }

    if (filters.category && filters.category !== 'all') {
      query.category = filters.category.toLowerCase().trim()
    }

    if (filters.search && filters.search.trim()) {
      const s = filters.search.trim()
      query.$or = [
        { name: { $regex: s, $options: 'i' } },
        { description: { $regex: s, $options: 'i' } },
        { subtitle: { $regex: s, $options: 'i' } },
        { material: { $regex: s, $options: 'i' } },
      ]
    }

    if (filters.inStockOnly) {
      query.stock = { $gt: 0 }
    }

    if (filters.minPrice !== undefined || filters.maxPrice !== undefined) {
      query.price = {}
      if (filters.minPrice !== undefined) query.price.$gte = filters.minPrice
      if (filters.maxPrice !== undefined) query.price.$lte = filters.maxPrice
    }

    let sortOptions: any = { createdAt: -1 }
    switch (filters.sort) {
      case 'price-asc':
        sortOptions = { price: 1 }
        break
      case 'price-desc':
        sortOptions = { price: -1 }
        break
      case 'newest':
        sortOptions = { createdAt: -1 }
        break
      case 'rating':
        sortOptions = { rating: -1, reviewCount: -1 }
        break
      case 'featured':
      default:
        sortOptions = { isBestSeller: -1, isNewArrival: -1, createdAt: -1 }
        break
    }

    const [total, products] = await Promise.all([
      Product.countDocuments(query),
      Product.find(query).sort(sortOptions).skip(skip).limit(limit),
    ])

    return {
      data: products,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit) || 1,
      },
    }
  },

  async getAdminProducts(filters: AdminProductsFilter = {}): Promise<PaginatedResult<IProduct>> {
    const page = Math.max(1, Number(filters.page) || 1)
    const limit = Math.max(1, Math.min(50, Number(filters.limit) || 10))
    const skip = (page - 1) * limit
    const lowStockThreshold = filters.lowStockThreshold ?? 5

    const query: any = {}

    if (filters.category && filters.category !== 'all') {
      query.category = filters.category.toLowerCase().trim()
    }

    if (filters.search && filters.search.trim()) {
      const s = filters.search.trim()
      query.$or = [
        { name: { $regex: s, $options: 'i' } },
        { slug: { $regex: s, $options: 'i' } },
        { subtitle: { $regex: s, $options: 'i' } },
      ]
    }

    switch (filters.availability) {
      case 'active':
        query.isActive = true
        break
      case 'inactive':
        query.isActive = false
        break
      case 'low-stock':
        query.isActive = true
        query.stock = { $gt: 0, $lte: lowStockThreshold }
        break
      case 'out-of-stock':
        query.isActive = true
        query.stock = 0
        break
      case 'all':
      default:
        break
    }

    let sortOptions: any = { createdAt: -1 }
    switch (filters.sort) {
      case 'oldest':
        sortOptions = { createdAt: 1 }
        break
      case 'price-asc':
        sortOptions = { price: 1 }
        break
      case 'price-desc':
        sortOptions = { price: -1 }
        break
      case 'stock-asc':
        sortOptions = { stock: 1 }
        break
      case 'stock-desc':
        sortOptions = { stock: -1 }
        break
      case 'newest':
      default:
        sortOptions = { createdAt: -1 }
        break
    }

    const [total, products] = await Promise.all([
      Product.countDocuments(query),
      Product.find(query).sort(sortOptions).skip(skip).limit(limit),
    ])

    return {
      data: products,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit) || 1,
      },
    }
  },

  async getProductBySlug(slug: string): Promise<IProduct | any> {
    if (!isDatabaseConnected()) {
      const local = initialProducts.find((p) => p.slug === slug.toLowerCase().trim())
      if (!local) throw new ApiError(404, `Jewellery piece '${slug}' not found.`)
      return { ...local, id: local.slug }
    }

    const product = await Product.findOne({ slug: slug.toLowerCase().trim(), isActive: true })
    if (!product) {
      throw new ApiError(404, `Jewellery piece '${slug}' not found.`)
    }
    return product
  },

  async getProductById(id: string): Promise<IProduct> {
    const product = await Product.findById(id)
    if (!product) {
      throw new ApiError(404, `Product with ID '${id}' not found.`)
    }
    return product
  },

  async createProduct(data: Partial<IProduct>): Promise<IProduct> {
    const existing = await Product.findOne({ slug: data.slug?.toLowerCase().trim() })
    if (existing) {
      throw new ApiError(409, `Product with slug '${data.slug}' already exists.`)
    }

    if (data.category) {
      const catExists = await Category.findOne({ slug: data.category.toLowerCase().trim(), isActive: true })
      if (!catExists) {
        throw new ApiError(400, `Category '${data.category}' does not exist or is inactive.`)
      }
    }

    return Product.create(data)
  },

  async updateProduct(id: string, data: Partial<IProduct>): Promise<IProduct> {
    if (data.slug) {
      const existing = await Product.findOne({
        slug: data.slug.toLowerCase().trim(),
        _id: { $ne: id },
      })
      if (existing) {
        throw new ApiError(409, `Another product already uses slug '${data.slug}'.`)
      }
    }

    if (data.category) {
      const catExists = await Category.findOne({ slug: data.category.toLowerCase().trim(), isActive: true })
      if (!catExists) {
        throw new ApiError(400, `Category '${data.category}' does not exist or is inactive.`)
      }
    }

    const updated = await Product.findByIdAndUpdate(id, { $set: data }, { new: true, runValidators: true })
    if (!updated) {
      throw new ApiError(404, `Product with ID '${id}' not found.`)
    }
    return updated
  },

  async deactivateProduct(id: string): Promise<IProduct> {
    const product = await Product.findByIdAndUpdate(id, { isActive: false }, { new: true })
    if (!product) {
      throw new ApiError(404, `Product with ID '${id}' not found.`)
    }
    return product
  },
}
