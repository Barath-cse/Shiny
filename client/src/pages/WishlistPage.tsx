import React from 'react'
import { Link } from 'react-router-dom'
import { Trash2, ShoppingBag, ArrowLeft, Loader2 } from 'lucide-react'
import { useWishlist } from '../context/WishlistContext'
import { WishlistItem } from '../components/wishlist/WishlistItem'
import { EmptyWishlist } from '../components/wishlist/EmptyWishlist'
import { Button } from '../components/common/Button'

export const WishlistPage: React.FC = () => {
  const { wishlistItems, isLoading, moveAllToCart, clearWishlist } = useWishlist()

  if (isLoading && wishlistItems.length === 0) {
    return (
      <div className="bg-ivory min-h-screen py-20 sm:py-28 flex flex-col items-center justify-center px-4 text-center">
        <Loader2 className="w-9 h-9 animate-spin text-champagne-dark mb-4" />
        <p className="font-serif text-xl text-chocolate">Loading Your Saved Pieces...</p>
      </div>
    )
  }

  if (wishlistItems.length === 0) {
    return (
      <div className="bg-ivory min-h-screen py-10 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <EmptyWishlist />
        </div>
      </div>
    )
  }

  const inStockCount = wishlistItems.filter((p) => p.stock > 0).length

  return (
    <div className="bg-ivory min-h-screen py-5 sm:py-12 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation & Header */}
        <div className="mb-5 sm:mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-luxury text-espresso/60 hover:text-chocolate font-bold transition-colors mb-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Shop</span>
            </Link>
            <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-chocolate font-normal">
              My Saved Pieces
            </h1>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
            <Button
              variant="primary"
              size="sm"
              onClick={moveAllToCart}
              disabled={inStockCount === 0}
              className="group w-full sm:w-auto justify-center"
            >
              <ShoppingBag className="w-4 h-4 mr-2" />
              <span>Move All In-Stock to Bag ({inStockCount})</span>
            </Button>

            <button
              type="button"
              onClick={clearWishlist}
              className="text-xs font-sans uppercase tracking-luxury text-espresso/50 hover:text-red-700 transition-colors flex items-center justify-center gap-1.5 px-3 py-2.5 sm:py-2 border border-chocolate/15 hover:border-chocolate/40 w-full sm:w-auto"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear Wishlist</span>
            </button>
          </div>
        </div>

        {/* Wishlist Product Grid - Single comfortable column on phones, multi-column up to desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {wishlistItems.map((product) => (
            <WishlistItem key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  )
}
