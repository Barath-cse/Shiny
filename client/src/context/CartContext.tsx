import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react'
import { CartItem, Product, PromoCode } from '../types'
import { getProductById } from '../data/products'
import { productService } from '../services/productService'
import { storageService, normalizeProduct } from '../services/storage'
import { useNotification } from './NotificationContext'

export const AVAILABLE_PROMO_CODES: PromoCode[] = [
  {
    code: 'SHINY10',
    discountPercent: 10,
    description: '10% off your entire order',
    minOrder: 999,
  },
  {
    code: 'WELCOME15',
    discountPercent: 15,
    description: '15% off first luxury purchase',
    minOrder: 1499,
  },
  {
    code: 'SPARKLE500',
    discountAmount: 500,
    description: '₹500 off luxury orders over ₹2,999',
    minOrder: 2999,
  },
]

interface CartContextType {
  items: CartItem[]
  addToCart: (
    product: Product,
    quantity?: number,
    selectedSize?: string,
    selectedColor?: string,
    silent?: boolean
  ) => boolean
  removeFromCart: (productId: string, selectedSize?: string, selectedColor?: string) => void
  updateQuantity: (
    productId: string,
    quantity: number,
    selectedSize?: string,
    selectedColor?: string
  ) => void
  clearCart: () => void
  isCartOpen: boolean
  setIsCartOpen: (open: boolean) => void
  totalCount: number
  subtotal: number
  shipping: number
  freeShippingThreshold: number
  remainingForFreeShipping: number
  discount: number
  appliedPromo: PromoCode | null
  applyPromoCode: (code: string) => { success: boolean; message: string }
  removePromoCode: () => void
  total: number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

const FREE_SHIPPING_THRESHOLD = 1499
const STANDARD_SHIPPING_FEE = 99

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => storageService.loadCart())
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [appliedPromo, setAppliedPromo] = useState<PromoCode | null>(null)
  const { showToast } = useNotification()

  // Sync to storage on item changes
  useEffect(() => {
    storageService.saveCart(items)
  }, [items])

  // Refresh cart item stock and pricing from live backend catalog on mount
  useEffect(() => {
    let isMounted = true
    productService
      .getCatalog()
      .then(({ products: liveProducts, fromRemote }) => {
        if (!isMounted || !fromRemote || liveProducts.length === 0) return
        const byId = new Map(liveProducts.map((p) => [p.id, normalizeProduct(p)]))
        setItems((prev) => {
          if (prev.length === 0) return prev
          let changed = false
          const next: CartItem[] = []
          for (const item of prev) {
            const live = byId.get(item.product.id)
            if (!live) {
              next.push(item)
              continue
            }
            if (live.stock <= 0) {
              changed = true
              continue
            }
            const cappedQty = Math.min(item.quantity, live.stock)
            if (
              cappedQty !== item.quantity ||
              item.product.price !== live.price ||
              item.product.stock !== live.stock ||
              item.product.name !== live.name
            ) {
              changed = true
              next.push({ ...item, product: live, quantity: cappedQty })
            } else {
              next.push(item)
            }
          }
          return changed ? next : prev
        })
      })
      .catch(() => {})
    return () => {
      isMounted = false
    }
  }, [])

  const addToCart = useCallback(
    (
      product: Product,
      quantity: number = 1,
      selectedSize?: string,
      selectedColor?: string,
      silent: boolean = false
    ): boolean => {
      // 1. Normalize and resolve product data
      const normalizedInput = normalizeProduct(product)
      const trustedProduct = getProductById(normalizedInput.id) || normalizedInput

      // 2. Stock and availability check
      if (trustedProduct.stock <= 0) {
        showToast({
          title: 'Currently Out of Stock',
          message: `${trustedProduct.name} is temporarily sold out.`,
          type: 'warning',
        })
        return false
      }

      const size = selectedSize || trustedProduct.availableSizes?.[0] || 'Regular'
      const color = selectedColor || trustedProduct.availableColors?.[0] || '18K Gold'
      let success = true

      setItems((prev) => {
        const existingIndex = prev.findIndex(
          (item) =>
            item.product.id === trustedProduct.id &&
            item.selectedSize === size &&
            item.selectedColor === color
        )

        if (existingIndex > -1) {
          const currentQty = prev[existingIndex].quantity
          const newQty = currentQty + quantity

          if (newQty > trustedProduct.stock) {
            showToast({
              title: 'Maximum Stock Reached',
              message: `Only ${trustedProduct.stock} units available for this piece.`,
              type: 'warning',
            })
            // Cap at available stock
            const updated = [...prev]
            updated[existingIndex] = {
              ...updated[existingIndex],
              product: trustedProduct,
              quantity: trustedProduct.stock,
            }
            return updated
          }

          const updated = [...prev]
          updated[existingIndex] = {
            ...updated[existingIndex],
            product: trustedProduct,
            quantity: newQty,
          }
          return updated
        }

        // New item
        const initialQty = Math.min(Math.max(1, quantity), trustedProduct.stock)
        return [
          ...prev,
          {
            product: trustedProduct,
            quantity: initialQty,
            selectedSize: size,
            selectedColor: color,
          },
        ]
      })

      if (!silent) {
        showToast({
          title: 'Added to Shopping Bag',
          message: `${trustedProduct.name} (${size} • ${color})`,
          image: trustedProduct.images?.[0] || trustedProduct.image,
          type: 'success',
          actionLabel: 'View Bag',
          actionUrl: '/cart',
        })
      }

      return success
    },
    [showToast]
  )

  const removeFromCart = useCallback(
    (productId: string, selectedSize?: string, selectedColor?: string) => {
      const targetItem = items.find(
        (item) =>
          item.product.id === productId &&
          (selectedSize === undefined || item.selectedSize === selectedSize) &&
          (selectedColor === undefined || item.selectedColor === selectedColor)
      )

      setItems((prev) =>
        prev.filter(
          (item) =>
            !(
              item.product.id === productId &&
              (selectedSize === undefined || item.selectedSize === selectedSize) &&
              (selectedColor === undefined || item.selectedColor === selectedColor)
            )
        )
      )

      if (targetItem) {
        showToast({
          title: 'Removed from Bag',
          message: `${targetItem.product.name} was removed.`,
          type: 'info',
        })
      }
    },
    [items, showToast]
  )

  const updateQuantity = useCallback(
    (
      productId: string,
      quantity: number,
      selectedSize?: string,
      selectedColor?: string
    ) => {
      if (quantity < 1) {
        removeFromCart(productId, selectedSize, selectedColor)
        return
      }

      const currentItem = items.find((item) => item.product.id === productId)
      const trustedProduct = getProductById(productId) || currentItem?.product
      const maxStock = trustedProduct ? trustedProduct.stock : 99

      if (quantity > maxStock) {
        showToast({
          title: 'Stock Limit Reached',
          message: `Only ${maxStock} items available in stock.`,
          type: 'warning',
        })
        quantity = maxStock
      }

      setItems((prev) =>
        prev.map((item) => {
          if (
            item.product.id === productId &&
            (selectedSize === undefined || item.selectedSize === selectedSize) &&
            (selectedColor === undefined || item.selectedColor === selectedColor)
          ) {
            return {
              ...item,
              quantity,
              product: trustedProduct || item.product,
            }
          }
          return item
        })
      )
    },
    [items, removeFromCart, showToast]
  )

  const clearCart = useCallback(() => {
    setItems([])
    setAppliedPromo(null)
    storageService.clearCart()
    showToast({
      title: 'Shopping Bag Cleared',
      message: 'All items have been removed.',
      type: 'info',
    })
  }, [showToast])

  // Trusted price calculations
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = items.reduce(
    (sum, item) => sum + (item.product.price || 0) * item.quantity,
    0
  )

  const shipping =
    subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal)

  // Promo code validation and discount calculation
  let discount = 0
  if (appliedPromo) {
    if (appliedPromo.minOrder && subtotal < appliedPromo.minOrder) {
      // Order fell below min order
      discount = 0
    } else if (appliedPromo.discountPercent) {
      discount = Math.round((subtotal * appliedPromo.discountPercent) / 100)
    } else if (appliedPromo.discountAmount) {
      discount = Math.min(subtotal, appliedPromo.discountAmount)
    }
  }

  const total = Math.max(0, subtotal - discount + shipping)

  const applyPromoCode = useCallback(
    (inputCode: string) => {
      const formatted = inputCode.trim().toUpperCase()
      const found = AVAILABLE_PROMO_CODES.find((p) => p.code === formatted)

      if (!found) {
        return { success: false, message: 'Invalid promo code. Please check and try again.' }
      }

      if (found.minOrder && subtotal < found.minOrder) {
        return {
          success: false,
          message: `Code ${found.code} requires a minimum order of ₹${found.minOrder.toLocaleString('en-IN')}.`,
        }
      }

      setAppliedPromo(found)
      showToast({
        title: 'Promo Code Applied!',
        message: `${found.code}: ${found.description}`,
        type: 'success',
      })
      return { success: true, message: `Promo code ${found.code} applied successfully!` }
    },
    [subtotal, showToast]
  )

  const removePromoCode = useCallback(() => {
    setAppliedPromo(null)
    showToast({
      title: 'Promo Code Removed',
      type: 'info',
    })
  }, [showToast])

  const value = useMemo(
    () => ({
      items,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      isCartOpen,
      setIsCartOpen,
      totalCount,
      subtotal,
      shipping,
      freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
      remainingForFreeShipping,
      discount,
      appliedPromo,
      applyPromoCode,
      removePromoCode,
      total,
    }),
    [
      items,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      isCartOpen,
      totalCount,
      subtotal,
      shipping,
      remainingForFreeShipping,
      discount,
      appliedPromo,
      applyPromoCode,
      removePromoCode,
      total,
    ]
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used within a CartProvider')
  return context
}
