import React from 'react'
import { Link } from 'react-router-dom'
import { Trash2, AlertCircle } from 'lucide-react'
import { CartItem as CartItemType } from '../../types'
import { formatPrice } from '../../utils/cn'
import { QuantitySelector } from '../common/QuantitySelector'

interface CartItemProps {
  item: CartItemType
  onUpdateQuantity: (quantity: number) => void
  onRemove: () => void
  compact?: boolean
}

export const CartItem: React.FC<CartItemProps> = ({
  item,
  onUpdateQuantity,
  onRemove,
  compact = false,
}) => {
  const { product, quantity, selectedSize, selectedColor } = item
  const itemSubtotal = (product.price || 0) * quantity
  const isLowStock = product.stock > 0 && product.stock <= 3
  const isOutOfStock = product.stock <= 0

  if (compact) {
    // Compact layout for Slideover Drawer
    return (
      <div className="py-4 flex gap-4 border-b border-chocolate/10 last:border-b-0">
        <Link to={`/products/${product.slug}`} className="flex-shrink-0">
          <img
            src={product.images?.[0] || product.image}
            alt={product.name}
            className="w-20 h-24 object-cover border border-chocolate/15 bg-ivory-dark/20 shadow-sm hover:opacity-90 transition-opacity"
          />
        </Link>

        <div className="flex-1 flex flex-col justify-between min-w-0">
          <div>
            <div className="flex justify-between items-start gap-2">
              <Link
                to={`/products/${product.slug}`}
                className="hover:text-champagne-dark transition-colors"
              >
                <h4 className="font-serif text-base text-chocolate leading-snug line-clamp-1 font-normal">
                  {product.name}
                </h4>
              </Link>
              <button
                onClick={onRemove}
                aria-label={`Remove ${product.name}`}
                className="text-espresso/40 hover:text-red-700 transition-colors p-1"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            {/* Selected Variants */}
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mt-1 text-xs font-sans text-espresso/70">
              {selectedSize && (
                <span className="bg-ivory-dark/40 px-2 py-0.5 border border-chocolate/10">
                  Size: {selectedSize}
                </span>
              )}
              {selectedColor && (
                <span className="bg-ivory-dark/40 px-2 py-0.5 border border-chocolate/10">
                  {selectedColor}
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <QuantitySelector
              quantity={quantity}
              onChange={onUpdateQuantity}
              maxStock={product.stock}
              size="sm"
            />
            <span className="font-price text-sm text-chocolate font-medium">
              {formatPrice(itemSubtotal)}
            </span>
          </div>
        </div>
      </div>
    )
  }

  // Full layout for dedicated Shopping Cart Page (/cart)
  return (
    <div className="p-3.5 sm:p-6 bg-ivory-light/40 border border-chocolate/15 hover:border-chocolate/30 transition-colors shadow-subtle mb-4">
      <div className="grid grid-cols-[76px_minmax(0,1fr)] sm:grid-cols-[112px_minmax(0,1fr)] gap-x-3.5 gap-y-3 sm:gap-x-5 sm:gap-y-0 items-start">
        {/* Product Image */}
        <Link
          to={`/products/${product.slug}`}
          className="relative w-[76px] h-[92px] sm:w-28 sm:h-32 sm:row-span-2 flex-shrink-0 bg-ivory/80 border border-chocolate/15 overflow-hidden group shadow-sm"
        >
          <img
            src={product.images?.[0] || product.image}
            alt={product.name}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          />
        </Link>

        {/* Item Details */}
        <div className="min-w-0 w-full">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1.5 sm:gap-3">
            <div className="min-w-0">
              <span className="text-[10px] sm:text-[11px] font-sans uppercase tracking-luxury text-champagne-dark font-bold">
                {product.category}
              </span>
              <Link to={`/products/${product.slug}`} className="block group">
                <h3 className="font-serif text-base sm:text-xl text-chocolate font-normal leading-snug group-hover:text-champagne-dark transition-colors">
                  {product.name}
                </h3>
              </Link>

              {/* Variant specifications */}
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mt-1.5 sm:mt-2 text-[11px] sm:text-xs font-sans text-espresso/75">
                {selectedSize && (
                  <span className="px-2 py-0.5 sm:px-2.5 sm:py-1 bg-ivory border border-chocolate/15">
                    Size: <strong className="text-chocolate font-medium">{selectedSize}</strong>
                  </span>
                )}
                {selectedColor && (
                  <span className="px-2 py-0.5 sm:px-2.5 sm:py-1 bg-ivory border border-chocolate/15">
                    Finish: <strong className="text-chocolate font-medium">{selectedColor}</strong>
                  </span>
                )}
                <span className="px-2 py-0.5 sm:px-2.5 sm:py-1 bg-ivory border border-chocolate/15 text-emerald-800 font-medium">
                  100% Anti-Tarnish
                </span>
              </div>

              {isLowStock && (
                <p className="flex items-center gap-1.5 text-xs text-amber-700 mt-1.5 font-medium">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  Only {product.stock} pieces remaining
                </p>
              )}
              {isOutOfStock && (
                <p className="flex items-center gap-1.5 text-xs text-red-700 mt-1.5 font-medium">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  Sold Out
                </p>
              )}
            </div>

            {/* Price Per Piece */}
            <div className="flex items-baseline gap-2 sm:block sm:text-right mt-1 sm:mt-0 shrink-0">
              <span className="hidden sm:block text-xs font-sans text-espresso/60 uppercase tracking-wider">
                Price
              </span>
              <span className="font-price text-sm sm:text-lg text-chocolate font-medium sm:font-normal">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="sm:block text-xs font-price text-espresso/45 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Stepper, Line Subtotal, and Remove Button */}
        <div className="col-span-2 sm:col-span-1 sm:col-start-2 flex items-center justify-between gap-2 border-t border-chocolate/10 pt-3 sm:pt-4 sm:mt-4">
          <div className="flex items-center gap-3 sm:gap-4">
            <span className="text-xs font-sans text-espresso/60 uppercase tracking-wider hidden sm:inline">
              Quantity:
            </span>
            <QuantitySelector
              quantity={quantity}
              onChange={onUpdateQuantity}
              maxStock={product.stock}
              size="md"
            />
          </div>

          <div className="flex items-center gap-2 sm:gap-6">
            <div className="text-right">
              <span className="text-[10px] font-sans text-espresso/60 uppercase tracking-wider block sm:hidden">
                Subtotal
              </span>
              <span className="font-price text-base sm:text-xl text-chocolate font-medium">
                {formatPrice(itemSubtotal)}
              </span>
            </div>

            <button
              onClick={onRemove}
              aria-label={`Remove ${product.name}`}
              className="text-espresso/50 hover:text-red-700 p-1.5 sm:p-2 transition-colors flex items-center gap-1 text-xs font-sans"
            >
              <Trash2 className="w-4 h-4" />
              <span className="hidden sm:inline">Remove</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
