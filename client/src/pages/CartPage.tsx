import React from 'react'
import { Link } from 'react-router-dom'
import { Trash2, ArrowRight, ArrowLeft } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { CartItem } from '../components/cart/CartItem'
import { CartSummary } from '../components/cart/CartSummary'
import { EmptyCart } from '../components/cart/EmptyCart'
import { products } from '../data/products'
import { ProductCard } from '../components/product/ProductCard'

export const CartPage: React.FC = () => {
  const { items, removeFromCart, updateQuantity, clearCart } = useCart()

  // Featured recommendations for cart upsell (first 3 bestsellers not already in cart)
  const cartProductIds = new Set(items.map((i) => i.product.id))
  const recommendations = products
    .filter((p) => !cartProductIds.has(p.id) && p.isBestSeller)
    .slice(0, 3)

  if (items.length === 0) {
    return (
      <div className="bg-ivory min-h-screen py-10 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <EmptyCart />
        </div>
      </div>
    )
  }

  return (
    <div className="bg-ivory min-h-screen py-5 sm:py-12 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation & Header */}
        <div className="mb-5 sm:mb-6 flex items-end justify-between gap-3">
          <div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-luxury text-espresso/60 hover:text-chocolate font-bold transition-colors mb-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Shop</span>
            </Link>
            <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-chocolate font-normal">
              Shopping Bag
            </h1>
          </div>

          <button
            onClick={clearCart}
            className="text-[11px] sm:text-xs font-sans uppercase tracking-luxury text-espresso/60 hover:text-red-700 transition-colors flex items-center gap-1.5 shrink-0 pb-1"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear Bag</span>
          </button>
        </div>

        {/* Main 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          {/* Left Column: Cart Items List */}
          <div className="lg:col-span-7">
            <div className="space-y-4">
              {items.map((item) => {
                const key = `${item.product.id}-${item.selectedSize || ''}-${item.selectedColor || ''}`
                return (
                  <CartItem
                    key={key}
                    item={item}
                    onUpdateQuantity={(qty) =>
                      updateQuantity(
                        item.product.id,
                        qty,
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
              })}
            </div>

            {/* Continue Shopping button */}
            <div className="mt-6">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 text-xs font-sans uppercase tracking-luxury font-bold text-chocolate hover:text-champagne-dark transition-colors"
              >
                ← Continue Exploring Jewellery
              </Link>
            </div>
          </div>

          {/* Right Column: Order Summary (Sticky) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <CartSummary />
          </div>
        </div>

        {/* Recommended Pieces Upsell Carousel */}
        {recommendations.length > 0 && (
          <div className="mt-12 sm:mt-20 pt-8 sm:pt-12 border-t border-chocolate/15">
            <div className="flex items-center justify-between mb-6 sm:mb-8">
              <div>
                <span className="text-xs font-sans uppercase tracking-luxury text-champagne-dark font-bold block mb-1">
                  Complete Your Look
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl text-chocolate font-normal">
                  You May Also Admire
                </h2>
              </div>
              <Link
                to="/shop"
                className="hidden sm:flex items-center gap-1.5 text-xs font-sans uppercase tracking-luxury font-bold text-chocolate hover:text-champagne-dark transition-colors"
              >
                <span>View Full Archive</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
              {recommendations.map((prod) => (
                <ProductCard
                  key={prod.id}
                  product={prod}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
