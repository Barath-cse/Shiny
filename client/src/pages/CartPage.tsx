import React from 'react'
import { Link } from 'react-router-dom'
import { Trash2, ShieldCheck, ArrowRight } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { CartItem } from '../components/cart/CartItem'
import { CartSummary } from '../components/cart/CartSummary'
import { EmptyCart } from '../components/cart/EmptyCart'
import { products } from '../data/products'
import { ProductCard } from '../components/product/ProductCard'

export const CartPage: React.FC = () => {
  const { items, removeFromCart, updateQuantity, clearCart, totalCount } = useCart()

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
    <div className="bg-ivory min-h-screen py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center space-x-2 text-xs uppercase tracking-luxury text-espresso/60 mb-6 font-semibold"
        >
          <Link to="/" className="hover:text-chocolate transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-chocolate">Shopping Bag</span>
        </nav>

        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 pb-6 mb-8 border-b border-chocolate/15">
          <div>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-chocolate tracking-tight">
              Shopping Bag
            </h1>
            <p className="text-xs sm:text-sm font-sans text-espresso/70 mt-1 uppercase tracking-wider font-semibold">
              {totalCount} {totalCount === 1 ? 'handcrafted piece' : 'handcrafted pieces'} in your selection
            </p>
          </div>

          <button
            onClick={clearCart}
            className="text-xs font-sans uppercase tracking-luxury text-espresso/50 hover:text-red-700 transition-colors flex items-center gap-1.5 self-start sm:self-auto"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear Bag</span>
          </button>
        </div>

        {/* Main 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Cart Items List */}
          <div className="lg:col-span-7 xl:col-span-8">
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

            {/* Anti-Tarnish Assurance Banner */}
            <div className="mt-8 p-5 bg-ivory-light border border-champagne/40 flex items-start gap-4 shadow-subtle">
              <div className="w-10 h-10 rounded-full bg-champagne/20 flex items-center justify-center text-chocolate flex-shrink-0 mt-0.5">
                <ShieldCheck className="w-5 h-5 stroke-[1.8]" />
              </div>
              <div className="text-xs sm:text-sm font-sans text-espresso/80 leading-relaxed">
                <strong className="text-chocolate font-serif text-base block mb-0.5">
                  100% Anti-Tarnish & Hypoallergenic Commitment
                </strong>
                Every piece in your order is treated with high-grade vacuum PVD 18K gold over 316L surgical steel. Wear it in the shower, pool, or gym without fear of tarnishing or green skin discoloration.
              </div>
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
          <div className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-28">
            <CartSummary />
          </div>
        </div>

        {/* Recommended Pieces Upsell Carousel */}
        {recommendations.length > 0 && (
          <div className="mt-20 pt-12 border-t border-chocolate/15">
            <div className="flex items-center justify-between mb-8">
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

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
