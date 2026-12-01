import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react'
import { Product } from '../types'
import { getProductById } from '../data/products'
import { storageService } from '../services/storage'
import { useNotification } from './NotificationContext'
import { useCart } from './CartContext'

interface WishlistContextType {
  wishlistIds: string[]
  wishlistItems: Product[]
  wishlistCount: number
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
  const { showToast } = useNotification()
  const { addToCart } = useCart()

  // Save to storage
  useEffect(() => {
    storageService.saveWishlist(wishlistIds)
  }, [wishlistIds])

  // Rehydrate full product models from trusted product data
  const wishlistItems = useMemo(() => {
    return wishlistIds
      .map((id) => getProductById(id))
      .filter((p): p is Product => p !== undefined)
  }, [wishlistIds])

  const isInWishlist = useCallback(
    (productId: string) => wishlistIds.includes(productId),
    [wishlistIds]
  )

  const addToWishlist = useCallback(
    (product: Product) => {
      if (wishlistIds.includes(product.id)) return

      setWishlistIds((prev) => [...prev, product.id])
      showToast({
        title: 'Saved to Wishlist',
        message: `${product.name} was added to your curated list.`,
        image: product.images?.[0] || product.image,
        type: 'success',
        actionLabel: 'View Wishlist',
        actionUrl: '/wishlist',
      })
    },
    [wishlistIds, showToast]
  )

  const removeFromWishlist = useCallback(
    (productId: string) => {
      const product = getProductById(productId)
      setWishlistIds((prev) => prev.filter((id) => id !== productId))

      showToast({
        title: 'Removed from Wishlist',
        message: product ? `${product.name} removed from your list.` : 'Item removed.',
        type: 'info',
      })
    },
    [showToast]
  )

  const toggleWishlist = useCallback(
    (product: Product) => {
      if (wishlistIds.includes(product.id)) {
        removeFromWishlist(product.id)
      } else {
        addToWishlist(product)
      }
    },
    [wishlistIds, addToWishlist, removeFromWishlist]
  )

  const moveToCart = useCallback(
    (product: Product, selectedSize?: string, selectedColor?: string): boolean => {
      const defaultSize = selectedSize || product.availableSizes?.[0] || 'Regular'
      const defaultColor = selectedColor || product.availableColors?.[0] || '18K Gold'

      const added = addToCart(product, 1, defaultSize, defaultColor, true)
      if (added) {
        setWishlistIds((prev) => prev.filter((id) => id !== product.id))
        showToast({
          title: 'Moved to Shopping Bag',
          message: `${product.name} (${defaultSize} • ${defaultColor})`,
          image: product.images?.[0] || product.image,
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
    let count = 0
    const inStockItems = wishlistItems.filter((p) => p.stock > 0)

    for (const prod of inStockItems) {
      const defaultSize = prod.availableSizes?.[0] || 'Regular'
      const defaultColor = prod.availableColors?.[0] || '18K Gold'
      const success = addToCart(prod, 1, defaultSize, defaultColor, true)
      if (success) count++
    }

    if (count > 0) {
      // Remove all moved items from wishlist
      const movedIds = new Set(inStockItems.map((p) => p.id))
      setWishlistIds((prev) => prev.filter((id) => !movedIds.has(id)))

      showToast({
        title: 'All Items Moved to Bag',
        message: `${count} pieces have been transferred to your shopping bag.`,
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
    storageService.clearWishlist()
    showToast({
      title: 'Wishlist Cleared',
      message: 'All items removed from your wishlist.',
      type: 'info',
    })
  }, [showToast])

  return (
    <WishlistContext.Provider
      value={{
        wishlistIds,
        wishlistItems,
        wishlistCount: wishlistIds.length,
        isInWishlist,
        toggleWishlist,
        addToWishlist,
        removeFromWishlist,
        moveToCart,
        moveAllToCart,
        clearWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  )
}

export const useWishlist = () => {
  const context = useContext(WishlistContext)
  if (!context) throw new Error('useWishlist must be used within a WishlistProvider')
  return context
}
