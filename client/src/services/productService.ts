import { Product, ProductFiltersState, Category } from '../types'
import {
  products as localProducts,
  getProductBySlug as getLocalBySlug,
  getProductById as getLocalById,
  getRelatedProducts as getLocalRelated,
  filterAndSortProducts,
} from '../data/products'
import { categories as localCategories } from '../data/categories'
import { api } from './api'

export interface ApiResponse<T> {
  success: boolean
  message: string
  data: T
  pagination?: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

const CATALOG_CACHE_TTL_MS = 15_000
let catalogCache: { products: Product[]; fromRemote: boolean; fetchedAt: number } | null = null
let catalogInFlight: Promise<{ products: Product[]; fromRemote: boolean }> | null = null

export const productService = {
  /**
   * Retrieves products with query filtering & pagination.
   * Connects to backend GET /api/products with graceful fallback to local data.
   */
  async getAllProducts(filters?: ProductFiltersState): Promise<{ products: Product[]; total: number }> {
    try {
      const params = new URLSearchParams()

      if (filters) {
        if (filters.category && filters.category !== 'all') {
          params.append('category', filters.category)
        }
        if (filters.searchQuery?.trim()) {
          params.append('search', filters.searchQuery.trim())
        }
        if (filters.priceRange) {
          params.append('minPrice', filters.priceRange[0].toString())
          params.append('maxPrice', filters.priceRange[1].toString())
        }
        if (filters.sortBy) {
          params.append('sort', filters.sortBy)
        }
        if (filters.inStockOnly) {
          params.append('inStockOnly', 'true')
        }
      }

      params.append('limit', '50')

      const response = await api.get<ApiResponse<Product[]>>(`/products?${params.toString()}`)

      if (response && response.success && Array.isArray(response.data) && response.data.length > 0) {
        const mappedProducts = response.data.map((p: any) => ({
          ...p,
          id: p.id || p._id?.toString(),
        }))
        return {
          products: mappedProducts,
          total: response.pagination?.total || mappedProducts.length,
        }
      }
    } catch (err: any) {
      console.info('[productService] Backend API offline or unreachable; serving local anti-tarnish catalogue:', err.message)
    }

    // Fallback to local verified products
    let result = [...localProducts]
    if (filters) {
      result = filterAndSortProducts(result, filters)
    }
    return {
      products: result,
      total: result.length,
    }
  },

  /**
   * Retrieves a single product by its slug.
   * Connects to backend GET /api/products/:slug with local fallback.
   */
  async getProductBySlug(slug: string): Promise<Product | undefined> {
    try {
      const response = await api.get<ApiResponse<Product>>(`/products/${encodeURIComponent(slug)}`)
      if (response && response.success && response.data) {
        const p: any = response.data
        return {
          ...p,
          id: p.id || p._id?.toString(),
        }
      }
    } catch {
      // Fallback to local data
    }
    return getLocalBySlug(slug)
  },

  /**
   * Retrieves all active products across paginated backend responses.
   * Deduplicates concurrent calls and caches briefly to avoid redundant mount requests.
   */
  async getCatalog(forceRefresh = false): Promise<{ products: Product[]; fromRemote: boolean }> {
    const now = Date.now()
    if (!forceRefresh && catalogCache && now - catalogCache.fetchedAt < CATALOG_CACHE_TTL_MS) {
      return { products: catalogCache.products, fromRemote: catalogCache.fromRemote }
    }

    if (!forceRefresh && catalogInFlight) {
      return catalogInFlight
    }

    catalogInFlight = (async () => {
      try {
        const firstPage = await api.get<ApiResponse<Product[]>>('/products?limit=50&page=1')
        if (firstPage && firstPage.success && Array.isArray(firstPage.data)) {
          const mapItem = (p: any): Product => ({
            ...p,
            id: p.id || p._id?.toString(),
          })
          const allProducts: Product[] = firstPage.data.map(mapItem)
          const totalPages = firstPage.pagination?.totalPages || 1

          if (totalPages > 1) {
            const remainingPages = await Promise.all(
              Array.from({ length: totalPages - 1 }, (_, idx) =>
                api.get<ApiResponse<Product[]>>(`/products?limit=50&page=${idx + 2}`)
              )
            )
            for (const pageRes of remainingPages) {
              if (pageRes && pageRes.success && Array.isArray(pageRes.data)) {
                allProducts.push(...pageRes.data.map(mapItem))
              }
            }
          }

          catalogCache = { products: allProducts, fromRemote: true, fetchedAt: Date.now() }
          return { products: allProducts, fromRemote: true }
        }
      } catch (err: any) {
        console.info('[productService] Backend API offline or unreachable; serving local anti-tarnish catalogue:', err.message)
      }

      const fallback = { products: [...localProducts], fromRemote: false }
      catalogCache = { ...fallback, fetchedAt: Date.now() }
      return fallback
    })().finally(() => {
      catalogInFlight = null
    })

    return catalogInFlight
  },

  /**
   * Retrieves a single product by its ID.
   */
  async getProductById(id: string): Promise<Product | undefined> {
    const localMatch = getLocalById(id)
    if (localMatch) return localMatch

    try {
      const { products } = await this.getCatalog()
      return products.find((p) => p.id === id)
    } catch {
      return undefined
    }
  },

  /**
   * Retrieves active categories.
   * Connects to backend GET /api/categories with local fallback.
   */
  async getCategories(): Promise<Category[]> {
    try {
      const response = await api.get<ApiResponse<Category[]>>('/categories')
      if (response && response.success && Array.isArray(response.data) && response.data.length > 0) {
        return response.data.map((c: any) => ({
          ...c,
          id: c.id || c._id?.toString(),
        }))
      }
    } catch {
      // Fallback
    }
    return localCategories
  },

  /**
   * Retrieves related products strictly matching the current product's category.
   */
  async getRelatedProducts(
    productId: string,
    category: Product['category'],
    limit: number = 4
  ): Promise<Product[]> {
    const normalizedCategory = (category || '').toLowerCase().trim()
    try {
      const response = await api.get<ApiResponse<Product[]>>(
        `/products?category=${encodeURIComponent(normalizedCategory)}&limit=12`
      )
      if (response && response.success && Array.isArray(response.data)) {
        const mapped = response.data
          .map((p: any) => ({
            ...p,
            id: p.id || p._id?.toString(),
          }))
          .filter(
            (p: Product) =>
              p.id !== productId &&
              (p.category || '').toLowerCase().trim() === normalizedCategory
          )
        if (mapped.length > 0) {
          return mapped.slice(0, limit)
        }
      }
    } catch {
      // Fallback to local same-category catalogue
    }
    return getLocalRelated(productId, category, limit)
  },
}
