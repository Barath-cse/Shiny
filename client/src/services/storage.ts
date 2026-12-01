import { CartItem } from '../types'
import { getProductById } from '../data/products'

const CART_STORAGE_KEY = 'shiny_cart_items_v1'
const WISHLIST_STORAGE_KEY = 'shiny_wishlist_ids_v1'

interface StoredCartItem {
  productId: string
  quantity: number
  selectedSize?: string
  selectedColor?: string
}

/**
 * Storage service abstraction for Cart and Wishlist.
 * Designed to cleanly swap with remote API/backend endpoints in later stages.
 */
export const storageService = {
  // ================= CART STORAGE =================
  loadCart(): CartItem[] {
    try {
      // Also check legacy key for backward compatibility
      const raw =
        localStorage.getItem(CART_STORAGE_KEY) ||
        localStorage.getItem('shiny_cart')
      if (!raw) return []

      const parsed: StoredCartItem[] = JSON.parse(raw)
      if (!Array.isArray(parsed)) return []

      // Rehydrate against trusted products to ensure prices and stock are current & valid
      const validatedItems: CartItem[] = []

      for (const entry of parsed) {
        // Handle both raw item object and stored reference
        const productId = entry.productId || (entry as any).product?.id
        if (!productId) continue

        const trustedProduct = getProductById(productId)
        if (!trustedProduct) continue // Skip discontinued or unknown items

        const quantity = Math.max(1, Math.min(entry.quantity || 1, trustedProduct.stock))
        if (trustedProduct.stock <= 0) continue // Skip out of stock items

        validatedItems.push({
          product: trustedProduct,
          quantity,
          selectedSize: entry.selectedSize || trustedProduct.availableSizes?.[0] || 'Regular',
          selectedColor: entry.selectedColor || trustedProduct.availableColors?.[0] || '18K Gold',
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
      const serializable: StoredCartItem[] = items.map((item) => ({
        productId: item.product.id,
        quantity: item.quantity,
        selectedSize: item.selectedSize,
        selectedColor: item.selectedColor,
      }))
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

      // Keep only valid product IDs that exist in the catalogue
      return parsed.filter((id) => typeof id === 'string' && !!getProductById(id))
    } catch (error) {
      console.warn('Failed to load wishlist from storage; falling back to empty.', error)
      return []
    }
  },

  saveWishlist(ids: string[]): void {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(ids))
      localStorage.setItem('shiny_wishlist', JSON.stringify(ids))
    } catch (error) {
      console.error('Failed to save wishlist to localStorage', error)
    }
  },

  clearWishlist(): void {
    try {
      localStorage.removeItem(WISHLIST_STORAGE_KEY)
      localStorage.removeItem('shiny_wishlist')
    } catch (error) {
      console.error('Failed to clear wishlist storage', error)
    }
  },
}
