import { Product, IProduct } from '../models/Product.model'
import { ApiError } from '../utils/ApiError'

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
  async getProducts(filters: GetProductsFilter = {}): Promise<PaginatedResult<IProduct>> {
    const page = Math.max(1, Number(filters.page) || 1)
    const limit = Math.max(1, Math.min(50, Number(filters.limit) || 12))
    const skip = (page - 1) * limit

    const query: any = { isActive: true }

    // Category filter
    if (filters.category && filters.category !== 'all') {
      query.category = filters.category.toLowerCase().trim()
    }

    // Keyword search (Regex over name, description, subtitle)
    if (filters.search && filters.search.trim()) {
      const s = filters.search.trim()
      query.$or = [
        { name: { $regex: s, $options: 'i' } },
        { description: { $regex: s, $options: 'i' } },
        { subtitle: { $regex: s, $options: 'i' } },
        { material: { $regex: s, $options: 'i' } },
      ]
    }

    // In-stock filter
    if (filters.inStockOnly) {
      query.stock = { $gt: 0 }
    }

    // Price range
    if (filters.minPrice !== undefined || filters.maxPrice !== undefined) {
      query.price = {}
      if (filters.minPrice !== undefined) query.price.$gte = filters.minPrice
      if (filters.maxPrice !== undefined) query.price.$lte = filters.maxPrice
    }

    // Sorting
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

  async getProductBySlug(slug: string): Promise<IProduct> {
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
    const existing = await Product.findOne({ slug: data.slug })
    if (existing) {
      throw new ApiError(409, `Product with slug '${data.slug}' already exists.`)
    }
    return Product.create(data)
  },

  async updateProduct(id: string, data: Partial<IProduct>): Promise<IProduct> {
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
