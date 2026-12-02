import React, { useState, useEffect } from 'react'
import { Product } from '../../types'
import { formatPrice } from '../../utils/cn'
import { QuantitySelector } from '../common/QuantitySelector'
import { SizeGuideModal } from '../common/SizeGuideModal'
import { useCart } from '../../context/CartContext'
import { useWishlist } from '../../context/WishlistContext'
import {
  Heart,
  ShoppingBag,
  Check,
  Droplets,
  Truck,
  Clock,
} from 'lucide-react'

interface ProductInfoProps {
  product: Product
}

export const ProductInfo: React.FC<ProductInfoProps> = ({ product }) => {
  const [selectedSize, setSelectedSize] = useState<string>(
    product.availableSizes?.[0] || 'Regular'
  )
  const [quantity, setQuantity] = useState(1)
  const [isAdded, setIsAdded] = useState(false)
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false)

  useEffect(() => {
    setSelectedSize(product.availableSizes?.[0] || 'Regular')
    setQuantity(1)
    setIsAdded(false)
  }, [product.id, product.availableSizes])

  const { addToCart } = useCart()
  const { isInWishlist, toggleWishlist } = useWishlist()
  const inWishlist = isInWishlist(product.id)

  const defaultColor = product.availableColors?.[0] || '18K Gold'

  const handleAddToCart = () => {
    if (product.stock === 0) return
    addToCart(product, quantity, selectedSize, defaultColor)
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 2200)
  }

  const discountPercent =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : null

  const highlights = [
    { icon: Droplets, label: '100% Shower & Sweat Proof' },
    { icon: Truck, label: 'Free Express Shipping ₹1,499+' },
    { icon: Clock, label: 'Delivery within 6 working days' },
  ]

  return (
    <div className="flex flex-col font-sans bg-ivory-light/50 border border-chocolate/10 p-5 sm:p-7">
      {/* Header: Category, Title & Subtitle */}
      <div className="space-y-1.5">
        <span className="inline-block text-[10px] uppercase tracking-[0.22em] font-bold text-champagne-dark">
          {product.category}
        </span>
        <h1 className="font-serif text-2xl sm:text-3xl font-normal text-chocolate leading-snug">
          {product.name}
        </h1>
        {product.subtitle && (
          <p className="text-sm text-espresso/65 leading-relaxed">
            {product.subtitle}
          </p>
        )}
      </div>

      {/* Price Block */}
      <div className="flex flex-wrap items-baseline gap-3 py-4 my-4 border-y border-chocolate/10">
        <span className="font-price text-3xl font-normal text-chocolate tracking-tight">
          {formatPrice(product.price)}
        </span>

        {product.originalPrice && product.originalPrice > product.price && (
          <span className="font-price text-base text-espresso/45 line-through">
            {formatPrice(product.originalPrice)}
          </span>
        )}

        {discountPercent && (
          <span className="px-2 py-0.5 bg-chocolate/10 text-chocolate text-[11px] font-bold uppercase tracking-wider">
            Save {discountPercent}%
          </span>
        )}
      </div>

      {/* Description */}
      <p className="text-sm text-espresso/80 leading-relaxed mb-6">
        {product.description}
      </p>

      {/* Size Selector */}
      {product.availableSizes && product.availableSizes.length > 0 && (
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-[11px] uppercase font-bold tracking-wider text-espresso/75">
              Select Size
            </span>
            <button
              type="button"
              onClick={() => setIsSizeGuideOpen(true)}
              className="text-xs text-champagne-dark hover:text-chocolate underline underline-offset-4 font-semibold transition-colors"
            >
              Size Guide
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {product.availableSizes.map((sz) => {
              const isSelected = selectedSize === sz
              return (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setSelectedSize(sz)}
                  className={`px-3.5 py-2 text-xs transition-all border ${
                    isSelected
                      ? 'border-chocolate bg-chocolate text-ivory font-semibold'
                      : 'border-chocolate/20 bg-ivory text-chocolate hover:border-chocolate/50 font-medium'
                  }`}
                >
                  {sz}
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* Stock Status */}
      <div className="mb-4 text-xs font-medium flex items-center gap-2">
        {product.stock > 4 ? (
          <span className="text-emerald-800 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-700" />
            In Stock — Dispatches within 24 hours
          </span>
        ) : product.stock > 0 ? (
          <span className="text-amber-800 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-amber-600" />
            Low Stock — Only {product.stock} left
          </span>
        ) : (
          <span className="text-red-700 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-red-600" />
            Currently Sold Out
          </span>
        )}
      </div>

      {/* Quantity, Wishlist & Add to Bag Actions */}
      <div className="flex flex-wrap lg:flex-nowrap items-stretch gap-2.5 pb-6 border-b border-chocolate/10">
        <div className="order-1 shrink-0">
          <QuantitySelector
            quantity={quantity}
            onChange={setQuantity}
            maxStock={Math.max(1, product.stock)}
            size="lg"
          />
        </div>

        <button
          type="button"
          onClick={handleAddToCart}
          disabled={product.stock === 0}
          className={`order-3 lg:order-2 w-full lg:w-auto lg:flex-1 py-3.5 px-5 text-xs uppercase font-bold tracking-luxury flex items-center justify-center gap-2 transition-colors whitespace-nowrap ${
            product.stock === 0
              ? 'bg-espresso/40 text-ivory/80 cursor-not-allowed'
              : isAdded
                ? 'bg-emerald-800 text-ivory'
                : 'bg-chocolate hover:bg-espresso text-ivory'
          }`}
        >
          {product.stock === 0 ? (
            'Sold Out'
          ) : isAdded ? (
            <>
              <Check className="w-4 h-4 text-champagne shrink-0" />
              <span>Added to Bag</span>
            </>
          ) : (
            <>
              <ShoppingBag className="w-4 h-4 shrink-0" />
              <span>Add to Bag</span>
              <span aria-hidden="true">•</span>
              <span className="font-price font-normal text-sm">
                {formatPrice(product.price * quantity)}
              </span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
          className={`order-2 lg:order-3 ml-auto lg:ml-0 px-4 lg:px-3.5 py-3.5 border transition-colors shrink-0 inline-flex items-center justify-center gap-2 ${
            inWishlist
              ? 'border-chocolate bg-chocolate text-champagne'
              : 'border-chocolate/20 bg-ivory text-chocolate hover:border-chocolate/50'
          }`}
        >
          <Heart className={`w-4 h-4 ${inWishlist ? 'fill-champagne' : ''}`} />
          <span className="lg:hidden text-[11px] uppercase tracking-wider font-semibold">
            {inWishlist ? 'Saved' : 'Save'}
          </span>
        </button>
      </div>

      {/* Delivery & Care Highlights */}
      <div className="pt-5 space-y-2.5 text-xs text-espresso/80 font-medium">
        {highlights.map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center gap-2.5">
            <Icon className="w-4 h-4 text-champagne-dark shrink-0" />
            <span>{label}</span>
          </div>
        ))}
      </div>

      {/* Size Guide Modal */}
      <SizeGuideModal
        isOpen={isSizeGuideOpen}
        onClose={() => setIsSizeGuideOpen(false)}
        category={product.category}
      />
    </div>
  )
}
