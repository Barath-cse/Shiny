import React, { createContext, useContext, useState, useEffect, useCallback, useMemo, useRef } from 'react'
import { Product } from '../types'
import { getProductById } from '../data/products'
import { productService } from '../services/productService'
import { storageService, getNormalizedProductId, normalizeProduct } from '../services/storage'
import { useNotification } from './NotificationContext'
import { useCart } from './CartContext'

interface WishlistContextType {
  wishlistIds: string[]
  wishlistItems: Product[]
  wishlistCount: number
  isLoading: boolean
  isInWishlist: (productId: string) => boolean
  toggleWishlist: (product: Product) => void
  addToWishlist: (product: Product) => void
  removeFromWishlist: (productId: string) => void
  moveToCart: (product: Product, selectedSize?: string, selectedColor?: string) => boolean
  moveAllToCart: () => number
  clearWishlist: () => void
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined)

export const WishlistProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [wishlistIds, setWishlistIds] = useState<string[]>(() => storageService.loadWishlist())
  const [productMap, setProductMap] = useState<Record<string, Product>>(() =>
    storageService.loadWishlistProducts()
  )
  const [isLoading, setIsLoading] = useState<boolean>(() => {
    const initialIds = storageService.loadWishlist()
    const cached = storageService.loadWishlistProducts()
    return initialIds.some((id) => !cached[id] && !getProductById(id))
  })

  const wishlistIdsRef = useRef<string[]>(wishlistIds)
  wishlistIdsRef.current = wishlistIds

  const { showToast } = useNotification()
  const { addToCart } = useCart()

  // Persist wishlist IDs
  useEffect(() => {
    storageService.saveWishlist(wishlistIds)
  }, [wishlistIds])

  // Persist cached product snapshots only for items currently in wishlist
  useEffect(() => {
    const activeCache: Record<string, Product> = {}
    for (const id of wishlistIds) {
      const resolved = productMap[id] || getProductById(id)
      if (resolved) activeCache[id] = normalizeProduct(resolved)
    }
    storageService.saveWishlistProducts(activeCache)
  }, [wishlistIds, productMap])

  // Hydrate live prices, stock, and uncached MongoDB products on mount
  useEffect(() => {
    let isMounted = true

    productService
      .getCatalog()
      .then(({ products: liveProducts, fromRemote }) => {
        if (!isMounted) return

        const liveById = new Map<string, Product>()
        for (const raw of liveProducts) {
          const normalized = normalizeProduct(raw)
          if (normalized.id) liveById.set(normalized.id, normalized)
        }

        setProductMap((prev) => {
          let changed = false
          const next: Record<string, Product> = { ...prev }
          for (const id of wishlistIdsRef.current) {
            const liveProd = liveById.get(id)
            if (liveProd) {
              const existing = prev[id]
              if (
                !existing ||
                existing.price !== liveProd.price ||
                existing.stock !== liveProd.stock ||
                existing.name !== liveProd.name
              ) {
                next[id] = liveProd
                changed = true
              }
            }
          }
          return changed ? next : prev
        })

        // Prune IDs only when live backend confirmed they no longer exist in either live or static catalogue
        if (fromRemote) {
          setWishlistIds((prev) => {
            const filtered = prev.filter((id) => liveById.has(id) || Boolean(getProductById(id)))
            return filtered.length === prev.length ? prev : filtered
          })
        }
      })
      .catch(() => {
        // Keep existing cached products when backend is unreachable
      })
      .finally(() => {
        if (isMounted) setIsLoading(false)
      })

    return () => {
      isMounted = false
    }
  }, [])

  // Rehydrate full product models from live map, cached snapshots, or local fallback
  const wishlistItems = useMemo(() => {
    return wishlistIds
      .map((id) => productMap[id] || getProductById(id))
      .filter((p): p is Product => p !== undefined)
  }, [wishlistIds, productMap])

  const resolveProduct = useCallback(
    (productId: string): Product | undefined => {
      const normalizedId = productId.trim()
      return productMap[normalizedId] || getProductById(normalizedId)
    },
    [productMap]
  )

  const isInWishlist = useCallback(
    (productId: string) => {
      const normalizedId = productId?.trim()
      return normalizedId ? wishlistIds.includes(normalizedId) : false
    },
    [wishlistIds]
  )

  const addToWishlist = useCallback(
    (product: Product) => {
      const normalized = normalizeProduct(product)
      const id = normalized.id
      if (!id) return

      setProductMap((prev) => ({ ...prev, [id]: normalized }))

      if (wishlistIdsRef.current.includes(id)) return

      setWishlistIds((prev) => (prev.includes(id) ? prev : [...prev, id]))
      showToast({
        title: 'Saved to Wishlist',
        message: `${normalized.name} was added to your curated list.`,
        image: normalized.images?.[0] || normalized.image,
        type: 'success',
        actionLabel: 'View Wishlist',
        actionUrl: '/wishlist',
      })
    },
    [showToast]
  )

  const removeFromWishlist = useCallback(
    (productId: string) => {
      const id = productId.trim()
      const product = resolveProduct(id)

      setWishlistIds((prev) => prev.filter((itemId) => itemId !== id))
      setProductMap((prev) => {
        if (!(id in prev)) return prev
        const { [id]: _removed, ...rest } = prev
        return rest
      })

      showToast({
        title: 'Removed from Wishlist',
        message: product ? `${product.name} removed from your list.` : 'Item removed.',
        type: 'info',
      })
    },
    [resolveProduct, showToast]
  )

  const toggleWishlist = useCallback(
    (product: Product) => {
      const id = getNormalizedProductId(product)
      if (!id) return

      if (wishlistIdsRef.current.includes(id)) {
        removeFromWishlist(id)
      } else {
        addToWishlist(product)
      }
    },
    [addToWishlist, removeFromWishlist]
  )

  const moveToCart = useCallback(
    (product: Product, selectedSize?: string, selectedColor?: string): boolean => {
      const normalized = normalizeProduct(product)
      const defaultSize = selectedSize || normalized.availableSizes?.[0] || 'Regular'
      const defaultColor = selectedColor || normalized.availableColors?.[0] || '18K Gold'

      const added = addToCart(normalized, 1, defaultSize, defaultColor, true)
      if (added) {
        setWishlistIds((prev) => prev.filter((id) => id !== normalized.id))
        setProductMap((prev) => {
          if (!(normalized.id in prev)) return prev
          const { [normalized.id]: _removed, ...rest } = prev
          return rest
        })
        showToast({
          title: 'Moved to Shopping Bag',
          message: `${normalized.name} (${defaultSize} • ${defaultColor})`,
          image: normalized.images?.[0] || normalized.image,
          type: 'success',
          actionLabel: 'View Bag',
          actionUrl: '/cart',
        })
        return true
      }
      return false
    },
    [addToCart, showToast]
  )

  const moveAllToCart = useCallback((): number => {
    const movedIds = new Set<string>()
    const inStockItems = wishlistItems.filter((p) => p.stock > 0)

    for (const prod of inStockItems) {
      const normalized = normalizeProduct(prod)
      const defaultSize = normalized.availableSizes?.[0] || 'Regular'
      const defaultColor = normalized.availableColors?.[0] || '18K Gold'
      const success = addToCart(normalized, 1, defaultSize, defaultColor, true)
      if (success && normalized.id) {
        movedIds.add(normalized.id)
      }
    }

    const count = movedIds.size
    if (count > 0) {
      setWishlistIds((prev) => prev.filter((id) => !movedIds.has(id)))
      setProductMap((prev) => {
        const next = { ...prev }
        for (const id of movedIds) {
          delete next[id]
        }
        return next
      })

      showToast({
        title: 'All Items Moved to Bag',
        message: `${count} ${count === 1 ? 'piece has' : 'pieces have'} been transferred to your shopping bag.`,
        type: 'success',
        actionLabel: 'View Bag',
        actionUrl: '/cart',
      })
    } else {
      showToast({
        title: 'No Available Items',
        message: 'No items currently in stock to move.',
        type: 'warning',
      })
    }

    return count
  }, [wishlistItems, addToCart, showToast])

  const clearWishlist = useCallback(() => {
    setWishlistIds([])
    setProductMap({})
    storageService.clearWishlist()
    showToast({
      title: 'Wishlist Cleared',
      message: 'All items removed from your wishlist.',
      type: 'info',
    })
  }, [showToast])

  const wishlistCount = isLoading ? wishlistIds.length : wishlistItems.length

  const value = useMemo(
    () => ({
      wishlistIds,
      wishlistItems,
      wishlistCount,
      isLoading,
      isInWishlist,
      toggleWishlist,
      addToWishlist,
      removeFromWishlist,
      moveToCart,
      moveAllToCart,
      clearWishlist,
    }),
    [
      wishlistIds,
      wishlistItems,
      wishlistCount,
      isLoading,
      isInWishlist,
      toggleWishlist,
      addToWishlist,
      removeFromWishlist,
      moveToCart,
      moveAllToCart,
      clearWishlist,
    ]
  )

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
}

export const useWishlist = () => {
  const context = useContext(WishlistContext)
  if (!context) throw new Error('useWishlist must be used within a WishlistProvider')
  return context
}
