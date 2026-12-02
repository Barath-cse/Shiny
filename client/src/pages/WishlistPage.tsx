import React from 'react'
import { Link } from 'react-router-dom'
import { Trash2, ShoppingBag, Sparkles, ShieldCheck } from 'lucide-react'
import { useWishlist } from '../context/WishlistContext'
import { WishlistItem } from '../components/wishlist/WishlistItem'
import { EmptyWishlist } from '../components/wishlist/EmptyWishlist'
import { Button } from '../components/common/Button'

export const WishlistPage: React.FC = () => {
  const { wishlistItems, wishlistCount, moveAllToCart, clearWishlist } = useWishlist()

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
    <div className="bg-ivory min-h-screen py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center space-x-2 text-xs uppercase tracking-luxury text-espresso/60 mb-6 font-semibold"
        >
          <Link to="/" className="hover:text-chocolate transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-chocolate">My Wishlist</span>
        </nav>

        {/* Header with Title and Batch Actions */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 mb-8 border-b border-chocolate/15">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-luxury text-champagne-dark font-bold mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Private Jewellery Edit</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-chocolate tracking-tight">
              My Saved Pieces
            </h1>
            <p className="text-xs sm:text-sm font-sans text-espresso/70 mt-1 uppercase tracking-wider font-semibold">
              {wishlistCount} {wishlistCount === 1 ? 'favourite piece' : 'favourite pieces'} saved for later
            </p>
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

        {/* Brand Promise Callout */}
        <div className="mt-12 sm:mt-16 p-5 sm:p-8 bg-ivory-light border border-champagne/40 text-center max-w-3xl mx-auto shadow-subtle">
          <ShieldCheck className="w-8 h-8 text-champagne-dark mx-auto mb-3" />
          <h3 className="font-serif text-xl sm:text-2xl text-chocolate font-normal mb-2">
            The SHINY Anti-Tarnish Assurance
          </h3>
          <p className="text-xs sm:text-sm font-sans text-espresso/75 leading-relaxed max-w-xl mx-auto mb-6">
            All SHINY designs are forged with medical-grade 316L stainless steel cores and triple-vacuum bonded with genuine 18K yellow gold or rose gold. Keep pieces in your wishlist as long as you wish — their shine never fades.
          </p>
          <Link to="/shop">
            <Button variant="outline" size="sm">
              Explore More Jewellery
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
