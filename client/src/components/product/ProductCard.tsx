import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Heart, ShoppingBag, Check, ShieldCheck, Droplets } from 'lucide-react'
import { Product } from '../../types'
import { formatPrice } from '../../utils/cn'
import { Badge } from '../common/Badge'
import { useWishlist } from '../../context/WishlistContext'
import { useCart } from '../../context/CartContext'

interface ProductCardProps {
  product: Product
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false)
  const [isAdded, setIsAdded] = useState(false)
  const { isInWishlist, toggleWishlist } = useWishlist()
  const { addToCart } = useCart()

  const inWishlist = isInWishlist(product.id)
  const mainImage = product.images?.[0] || product.image || ''
  const hoverImg = product.images?.[1] || product.hoverImage || mainImage

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    const defaultSize = product.availableSizes?.[0]
    const defaultColor = product.availableColors?.[0]
    addToCart(product, 1, defaultSize, defaultColor)
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 1800)
  }

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    toggleWishlist(product)
  }

  const discountPercent =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : null

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="group relative flex flex-col h-full bg-ivory-light/50 border border-chocolate/15 hover:border-chocolate/40 transition-all duration-500 overflow-hidden shadow-subtle hover:shadow-luxury"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Product Image Stage - Strict 1:1 Square & Same Size for All Products */}
      <Link
        to={`/products/${product.slug}`}
        className="relative w-full aspect-square shrink-0 overflow-hidden block bg-ivory/60"
        style={{ aspectRatio: '1 / 1' }}
      >
        {/* Primary Image */}
        <img
          src={mainImage}
          alt={product.name}
          className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 ease-out ${
            isHovered && hoverImg !== mainImage
              ? 'scale-105 opacity-0'
              : 'scale-100 opacity-100'
          }`}
          loading="lazy"
        />

        {/* Secondary Hover Image (Angle or On-body) */}
        {hoverImg && (
          <img
            src={hoverImg}
            alt={`${product.name} angle view`}
            className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 ease-out ${
              isHovered ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
            }`}
            loading="lazy"
          />
        )}

        {/* Floating Badges */}
        <div className="absolute top-2 left-2 sm:top-3 sm:left-3 flex flex-col gap-1 z-10 pointer-events-none">
          {discountPercent ? (
            <span className="inline-flex items-center px-1.5 py-0.5 sm:px-2 sm:py-0.5 bg-[#1B1918] text-ivory text-[9px] sm:text-[10px] font-sans font-bold uppercase tracking-wider shadow-sm rounded-sm">
              {discountPercent}% OFF
            </span>
          ) : product.isBestSeller ? (
            <Badge variant="bestseller" size="sm">
              Best Seller
            </Badge>
          ) : product.isNewArrival ? (
            <Badge variant="new" size="sm">
              New
            </Badge>
          ) : null}
        </div>

        {/* Shower Safe micro-tag */}
        <div className="absolute bottom-3 left-3 z-10 hidden sm:block pointer-events-none">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-ivory/95 backdrop-blur-md text-[11px] uppercase tracking-wider text-chocolate font-semibold border border-chocolate/15 shadow-sm">
            <Droplets className="w-3 h-3 text-champagne-dark" />
            Shower Safe
          </span>
        </div>

        {/* Wishlist Button */}
        <button
          onClick={handleWishlist}
          aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
          className={`absolute top-2 right-2 sm:top-3 sm:right-3 z-20 w-7 h-7 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
            inWishlist
              ? 'bg-chocolate text-ivory shadow-md scale-105'
              : 'bg-ivory/90 text-chocolate hover:bg-ivory hover:scale-110 shadow-sm backdrop-blur-sm'
          }`}
        >
          <Heart
            className={`w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-200 ${
              inWishlist ? 'fill-champagne text-champagne' : 'text-chocolate'
            }`}
          />
        </button>

        {/* Desktop Hover Add to Bag Overlay */}
        <div
          className={`absolute inset-x-3 bottom-3 z-20 hidden sm:flex items-center gap-2 transition-all duration-300 ${
            isHovered
              ? 'translate-y-0 opacity-100'
              : 'translate-y-4 opacity-0 pointer-events-none'
          }`}
        >
          <button
            onClick={handleAddToCart}
            disabled={isAdded || product.stock === 0}
            className={`w-full py-2.5 px-4 text-ivory text-xs font-sans uppercase font-bold tracking-wide shadow-luxury flex items-center justify-center gap-1.5 transition-all ${
              product.stock === 0
                ? 'bg-espresso/50 cursor-not-allowed'
                : isAdded
                ? 'bg-emerald-800'
                : 'bg-chocolate hover:bg-chocolate-dark'
            }`}
          >
            {product.stock === 0 ? (
              'Sold Out'
            ) : isAdded ? (
              <>
                <Check className="w-3.5 h-3.5 text-champagne" />
                Added
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" />
                Add to Bag
              </>
            )}
          </button>
        </div>
      </Link>

      {/* Product Details - Clean, Uniform Height & Responsive */}
      <div className="p-2.5 sm:p-4 lg:p-5 flex flex-col flex-1 bg-ivory-light/70 justify-between">
        <div>
          {/* Anti-Tarnish Spec Tag */}
          <div className="flex items-center justify-between text-[10px] sm:text-xs text-espresso/70 tracking-wider font-sans mb-1 uppercase">
            <span className="flex items-center gap-1 font-bold text-chocolate">
              <ShieldCheck className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-champagne-dark" />
              18K PVD
            </span>
            <span className="text-espresso/60 font-medium text-[9px] sm:text-xs">
              {product.stock <= 4 && product.stock > 0 ? (
                <span className="text-amber-800 font-bold">Only {product.stock} left</span>
              ) : product.stock === 0 ? (
                <span className="text-red-700 font-bold">Sold Out</span>
              ) : (
                'In Stock'
              )}
            </span>
          </div>

          {/* Product Title */}
          <Link to={`/products/${product.slug}`} className="block group/title">
            <h3 className="font-serif text-xs sm:text-base lg:text-lg text-chocolate font-medium group-hover/title:text-champagne-dark transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>
        </div>

        {/* Price & Rating Row with Indian Rupee */}
        <div className="mt-2 pt-2 border-t border-chocolate/10 flex flex-wrap items-baseline justify-between gap-1">
          <div className="flex items-baseline gap-1.5">
            <span className="font-price text-sm sm:text-lg lg:text-xl font-normal text-chocolate tracking-tight">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="font-price text-[10px] sm:text-xs text-espresso/45 line-through font-normal">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-0.5 text-[10px] sm:text-xs text-espresso/80 font-sans font-medium">
            <span className="text-champagne-dark">★</span>
            <span className="font-semibold">{product.rating.toFixed(1)}</span>
          </div>
        </div>

        {/* Mobile Quick Add Button */}
        <button
          onClick={handleAddToCart}
          disabled={isAdded || product.stock === 0}
          className={`sm:hidden mt-2 w-full py-1.5 px-2 text-[10px] font-sans uppercase font-bold tracking-wider flex items-center justify-center gap-1.5 transition-colors shadow-sm rounded-sm ${
            product.stock === 0
              ? 'bg-espresso/40 text-ivory/80 cursor-not-allowed'
              : isAdded
              ? 'bg-emerald-800 text-ivory'
              : 'bg-chocolate text-ivory active:bg-chocolate-dark'
          }`}
        >
          {product.stock === 0 ? (
            'Sold Out'
          ) : isAdded ? (
            <>
              <Check className="w-3 h-3 text-champagne" /> Added
            </>
          ) : (
            <>
              <ShoppingBag className="w-3 h-3" /> Add to Bag
            </>
          )}
        </button>
      </div>
    </motion.div>
  )
}
