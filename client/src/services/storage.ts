import { CartItem, Product } from '../types'
import { getProductById } from '../data/products'

const CART_STORAGE_KEY = 'shiny_cart_items_v1'
const WISHLIST_STORAGE_KEY = 'shiny_wishlist_ids_v1'
const WISHLIST_PRODUCTS_STORAGE_KEY = 'shiny_wishlist_products_v1'

interface StoredCartItem {
  productId: string
  quantity: number
  selectedSize?: string
  selectedColor?: string
  product?: Product
}

/** Resolves a normalized non-empty product identifier across static and MongoDB models. */
export function getNormalizedProductId(product: Partial<Product> & { _id?: unknown }): string {
  const raw = product.id || (product._id ? String(product._id) : '')
  return typeof raw === 'string' ? raw.trim() : ''
}

/** Normalizes a Product object so `.id` is always populated consistently. */
export function normalizeProduct(product: Product & { _id?: unknown }): Product {
  const id = getNormalizedProductId(product)
  return id && product.id !== id ? { ...product, id } : product
}

/**
 * Storage service abstraction for Cart and Wishlist.
 * Designed to cleanly swap with remote API/backend endpoints in later stages.
 */
export const storageService = {
  // ================= CART STORAGE =================
  loadCart(): CartItem[] {
    try {
      const legacyRaw = localStorage.getItem('shiny_cart')
      const legacyItems: CartItem[] = legacyRaw ? JSON.parse(legacyRaw) : []
      const legacyById = new Map<string, Product>()
      if (Array.isArray(legacyItems)) {
        for (const item of legacyItems) {
          if (item?.product) {
            const normalized = normalizeProduct(item.product as Product)
            if (normalized.id) legacyById.set(normalized.id, normalized)
          }
        }
      }

      const raw = localStorage.getItem(CART_STORAGE_KEY) || legacyRaw
      if (!raw) return []

      const parsed: StoredCartItem[] = JSON.parse(raw)
      if (!Array.isArray(parsed)) return []

      // Rehydrate from trusted catalogue first, falling back to stored API snapshot
      const validatedItems: CartItem[] = []

      for (const entry of parsed) {
        const embedded = (entry as any).product as Product | undefined
        const productId = entry.productId || (embedded ? getNormalizedProductId(embedded) : '')
        if (!productId) continue

        const resolvedProduct =
          getProductById(productId) ||
          (embedded ? normalizeProduct(embedded) : undefined) ||
          legacyById.get(productId)
        if (!resolvedProduct) continue

        const availableStock = typeof resolvedProduct.stock === 'number' ? resolvedProduct.stock : 0
        if (availableStock <= 0) continue

        const quantity = Math.max(1, Math.min(entry.quantity || 1, availableStock))

        validatedItems.push({
          product: resolvedProduct,
          quantity,
          selectedSize: entry.selectedSize || resolvedProduct.availableSizes?.[0] || 'Regular',
          selectedColor: entry.selectedColor || resolvedProduct.availableColors?.[0] || '18K Gold',
        })
      }

      return validatedItems
    } catch (error) {
      console.warn('Failed to load cart from storage; falling back to empty cart.', error)
      return []
    }
  },

  saveCart(items: CartItem[]): void {
    try {
      const serializable: StoredCartItem[] = items.map((item) => {
        const normalized = normalizeProduct(item.product)
        return {
          productId: normalized.id,
          quantity: item.quantity,
          selectedSize: item.selectedSize,
          selectedColor: item.selectedColor,
          product: normalized,
        }
      })
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(serializable))
      // Maintain legacy key for any components reading directly
      localStorage.setItem('shiny_cart', JSON.stringify(items))
    } catch (error) {
      console.error('Failed to save cart to localStorage', error)
    }
  },

  clearCart(): void {
    try {
      localStorage.removeItem(CART_STORAGE_KEY)
      localStorage.removeItem('shiny_cart')
    } catch (error) {
      console.error('Failed to clear cart storage', error)
    }
  },

  // ================= WISHLIST STORAGE =================
  loadWishlist(): string[] {
    try {
      const raw =
        localStorage.getItem(WISHLIST_STORAGE_KEY) ||
        localStorage.getItem('shiny_wishlist')
      if (!raw) return []

      const parsed = JSON.parse(raw)
      if (!Array.isArray(parsed)) return []

      // Preserve unique non-empty IDs from both live MongoDB and local static catalogues
      const seen = new Set<string>()
      const validIds: string[] = []
      for (const entry of parsed) {
        const id =
          typeof entry === 'string'
            ? entry.trim()
            : entry && typeof entry === 'object'
              ? getNormalizedProductId(entry)
              : ''
        if (id && !seen.has(id)) {
          seen.add(id)
          validIds.push(id)
        }
      }
      return validIds
    } catch (error) {
      console.warn('Failed to load wishlist from storage; falling back to empty.', error)
      return []
    }
  },

  saveWishlist(ids: string[]): void {
    try {
      const uniqueIds = Array.from(
        new Set(ids.map((id) => id.trim()).filter(Boolean))
      )
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(uniqueIds))
      localStorage.setItem('shiny_wishlist', JSON.stringify(uniqueIds))
    } catch (error) {
      console.error('Failed to save wishlist to localStorage', error)
    }
  },

  loadWishlistProducts(): Record<string, Product> {
    try {
      const raw = localStorage.getItem(WISHLIST_PRODUCTS_STORAGE_KEY)
      if (!raw) return {}

      const parsed = JSON.parse(raw)
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {}

      const map: Record<string, Product> = {}
      for (const [key, value] of Object.entries(parsed)) {
        if (value && typeof value === 'object') {
          const normalized = normalizeProduct(value as Product)
          const mapKey = normalized.id || key
          if (mapKey) map[mapKey] = normalized
        }
      }
      return map
    } catch (error) {
      console.warn('Failed to load wishlist product cache; falling back to empty.', error)
      return {}
    }
  },

  saveWishlistProducts(productMap: Record<string, Product>): void {
    try {
      localStorage.setItem(WISHLIST_PRODUCTS_STORAGE_KEY, JSON.stringify(productMap))
    } catch (error) {
      console.error('Failed to save wishlist product cache', error)
    }
  },

  clearWishlist(): void {
    try {
      localStorage.removeItem(WISHLIST_STORAGE_KEY)
      localStorage.removeItem('shiny_wishlist')
      localStorage.removeItem(WISHLIST_PRODUCTS_STORAGE_KEY)
    } catch (error) {
      console.error('Failed to clear wishlist storage', error)
    }
  },
}
