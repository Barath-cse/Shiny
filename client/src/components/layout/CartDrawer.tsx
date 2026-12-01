import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { X, ArrowRight, ShieldCheck, ShoppingBag } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'
import { formatPrice } from '../../utils/cn'
import { Button } from '../common/Button'
import { CartItem } from '../cart/CartItem'

export const CartDrawer: React.FC = () => {
  const {
    items,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    subtotal,
    totalCount,
    remainingForFreeShipping,
    freeShippingThreshold,
  } = useCart()

  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()
  const shippingProgress = Math.min(100, (subtotal / freeShippingThreshold) * 100)

  const handleProceedToCheckout = () => {
    setIsCartOpen(false)
    if (isAuthenticated) {
      navigate('/checkout')
    } else {
      navigate('/login?redirect=/checkout')
    }
  }

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-espresso/60 backdrop-blur-sm"
          />

          {/* Slideover Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35, ease: 'easeOut' }}
            className="fixed inset-y-0 right-0 w-full max-w-md bg-ivory shadow-luxury-lg z-10 flex flex-col justify-between"
          >
            {/* Header */}
            <div className="p-5 border-b border-chocolate/10 flex items-center justify-between">
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl text-chocolate font-normal">
                  Shopping Bag
                </h2>
                <p className="text-xs font-sans text-espresso/70 uppercase tracking-wider font-semibold mt-0.5">
                  {totalCount} {totalCount === 1 ? 'piece' : 'pieces'} selected
                </p>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                aria-label="Close bag"
                className="p-2 text-chocolate hover:text-champagne-dark transition-colors"
              >
                <X className="w-5 h-5 stroke-[1.8]" />
              </button>
            </div>

            {/* Free Shipping Progress Indicator */}
            <div className="bg-ivory-light px-5 py-3.5 border-b border-chocolate/10 font-sans">
              <div className="flex items-center justify-between text-xs sm:text-sm mb-1.5">
                <span className="text-chocolate font-medium">
                  {remainingForFreeShipping === 0 ? (
                    <span className="text-emerald-800 font-bold flex items-center gap-1.5">
                      🎉 Complimentary Express Delivery Unlocked!
                    </span>
                  ) : (
                    <>
                      Add{' '}
                      <strong className="text-chocolate font-price font-normal text-sm sm:text-base">
                        {formatPrice(remainingForFreeShipping)}
                      </strong>{' '}
                      more for free shipping
                    </>
                  )}
                </span>
                <span className="text-espresso/60 font-bold">{Math.round(shippingProgress)}%</span>
              </div>
              <div className="w-full h-1.5 bg-chocolate/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-champagne transition-all duration-500 ease-out"
                  style={{ width: `${shippingProgress}%` }}
                />
              </div>
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto p-5">
              {items.length === 0 ? (
                <div className="py-16 text-center space-y-4 font-sans">
                  <div className="w-16 h-16 mx-auto rounded-full bg-ivory-dark/40 flex items-center justify-center text-champagne-dark shadow-sm">
                    <ShoppingBag className="w-8 h-8 stroke-[1.4]" />
                  </div>
                  <h3 className="font-serif text-2xl text-chocolate font-normal">
                    Your bag is empty
                  </h3>
                  <p className="text-sm text-espresso/75 font-sans max-w-xs mx-auto leading-relaxed">
                    Explore our waterproof, anti-tarnish collection crafted with genuine 18K gold.
                  </p>
                  <Link
                    to="/shop"
                    onClick={() => setIsCartOpen(false)}
                    className="inline-block mt-3"
                  >
                    <Button variant="primary" size="sm">
                      Discover Collection
                    </Button>
                  </Link>
                </div>
              ) : (
                items.map((item) => {
                  const key = `${item.product.id}-${item.selectedSize || ''}-${item.selectedColor || ''}`
                  return (
                    <CartItem
                      key={key}
                      item={item}
                      compact
                      onUpdateQuantity={(newQty) =>
                        updateQuantity(
                          item.product.id,
                          newQty,
                          item.selectedSize,
                          item.selectedColor
                        )
                      }
                      onRemove={() =>
                        removeFromCart(
                          item.product.id,
                          item.selectedSize,
                          item.selectedColor
                        )
                      }
                    />
                  )
                })
              )}
            </div>

            {/* Bottom Summary */}
            {items.length > 0 && (
              <div className="p-5 border-t border-chocolate/15 bg-ivory-light/95 space-y-3.5 shadow-luxury font-sans">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-espresso/80 uppercase tracking-wider text-xs font-semibold">
                    Subtotal
                  </span>
                  <span className="font-price text-2xl sm:text-3xl font-normal text-chocolate tracking-tight">
                    {formatPrice(subtotal)}
                  </span>
                </div>
                <div className="flex justify-between items-center text-xs text-espresso/70">
                  <span>Shipping & Taxes</span>
                  <span>{remainingForFreeShipping === 0 ? 'Free Shipping' : 'Calculated at bag / checkout'}</span>
                </div>

                <div className="grid grid-cols-2 gap-2.5 pt-2">
                  <Button
                    variant="outline"
                    size="md"
                    className="justify-center text-xs"
                    onClick={() => {
                      setIsCartOpen(false)
                      navigate('/cart')
                    }}
                  >
                    View Shopping Bag
                  </Button>

                  <Button
                    variant="primary"
                    size="md"
                    className="justify-center text-xs group"
                    onClick={handleProceedToCheckout}
                  >
                    <span>Checkout</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1.5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>

                <div className="flex items-center justify-center gap-2 text-xs text-chocolate/85 tracking-wider uppercase pt-1 font-semibold">
                  <ShieldCheck className="w-4 h-4 text-champagne-dark" />
                  <span>100% Anti-Tarnish Guarantee</span>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
