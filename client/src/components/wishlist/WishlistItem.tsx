import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Trash2, ShoppingBag, Check, AlertCircle } from 'lucide-react'
import { Product } from '../../types'
import { formatPrice } from '../../utils/cn'
import { Badge } from '../common/Badge'
import { Button } from '../common/Button'
import { useWishlist } from '../../context/WishlistContext'

interface WishlistItemProps {
  product: Product
}

export const WishlistItem: React.FC<WishlistItemProps> = ({ product }) => {
  const { removeFromWishlist, moveToCart } = useWishlist()

  const [selectedSize, setSelectedSize] = useState<string>(
    product.availableSizes?.[0] || 'Regular'
  )
  const [selectedColor, setSelectedColor] = useState<string>(
    product.availableColors?.[0] || '18K Gold'
  )
  const [isMoved, setIsMoved] = useState(false)
  const [imgError, setImgError] = useState(false)

  useEffect(() => {
    if (product.availableSizes?.length && !product.availableSizes.includes(selectedSize)) {
      setSelectedSize(product.availableSizes[0])
    }
    if (product.availableColors?.length && !product.availableColors.includes(selectedColor)) {
      setSelectedColor(product.availableColors[0])
    }
  }, [product.availableSizes, product.availableColors, selectedSize, selectedColor])

  const hasMultipleSizes = (product.availableSizes?.length ?? 0) > 1
  const hasMultipleColors = (product.availableColors?.length ?? 0) > 1
  const hasVariantSelectors = hasMultipleSizes || hasMultipleColors

  const mainImage = product.images?.[0] || product.image || ''
  const isOutOfStock = product.stock <= 0
  const isLowStock = product.stock > 0 && product.stock <= 3

  const discountPercent =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : null

  const handleMoveToCart = () => {
    if (isOutOfStock) return
    const success = moveToCart(product, selectedSize, selectedColor)
    if (success) {
      setIsMoved(true)
    }
  }

  return (
    <div className="group flex flex-col h-full bg-ivory-light border border-chocolate/15 hover:border-chocolate/40 transition-colors duration-200 shadow-subtle hover:shadow-luxury overflow-hidden font-sans">
      {/* Product Image - Strict 1:1 Square */}
      <div className="relative w-full aspect-square shrink-0 overflow-hidden bg-ivory/60" style={{ aspectRatio: '1 / 1' }}>
        <Link to={`/products/${product.slug}`} className="block w-full h-full">
          {mainImage && !imgError ? (
            <img
              src={mainImage}
              alt={product.name}
              loading="lazy"
              decoding="async"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-ivory-dark/40 text-chocolate/50 font-serif text-sm px-4 text-center">
              {product.name}
            </div>
          )}
        </Link>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 pointer-events-none">
          {product.isBestSeller && <Badge variant="bestseller">Best Seller</Badge>}
          {discountPercent && (
            <span className="px-2 py-0.5 bg-chocolate text-ivory text-[10px] font-bold uppercase tracking-wider">
              Save {discountPercent}%
            </span>
          )}
          <Badge variant="waterproof">Anti-Tarnish</Badge>
        </div>

        {/* Remove from wishlist button */}
        <button
          type="button"
          onClick={() => removeFromWishlist(product.id)}
          aria-label={`Remove ${product.name} from wishlist`}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-ivory/90 hover:bg-ivory border border-chocolate/20 text-chocolate hover:text-red-700 flex items-center justify-center transition-colors shadow-sm"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      {/* Info & Actions */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          <span className="text-[10px] font-sans uppercase tracking-luxury text-champagne-dark font-bold block mb-1">
            {product.category}
          </span>
          <Link to={`/products/${product.slug}`}>
            <h3 className="font-serif text-lg text-chocolate font-normal line-clamp-1 hover:text-champagne-dark transition-colors">
              {product.name}
            </h3>
          </Link>

          {/* Pricing */}
          <div className="flex items-baseline gap-2.5 my-2">
            <span className="font-price text-lg text-chocolate font-normal">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="font-price text-xs text-espresso/45 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          {/* Stock state */}
          <div className="my-2.5">
            {isOutOfStock ? (
              <span className="text-xs text-red-700 font-medium flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" /> Out of Stock
              </span>
            ) : isLowStock ? (
              <span className="text-xs text-amber-700 font-medium flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" /> Only {product.stock} units left
              </span>
            ) : (
              <span className="text-xs text-emerald-800 font-medium flex items-center gap-1">
                <Check className="w-3.5 h-3.5" /> In Stock & Ready to Ship
              </span>
            )}
          </div>

          {/* Variant Selectors if multiple options are available */}
          {!isOutOfStock && hasVariantSelectors && (
            <div className="grid grid-cols-2 gap-2 my-3 pt-3 border-t border-chocolate/10 text-xs">
              {hasMultipleSizes && (
                <div>
                  <label className="block text-[10px] uppercase font-bold text-espresso/60 mb-1">
                    Size:
                  </label>
                  <select
                    value={selectedSize}
                    onChange={(e) => setSelectedSize(e.target.value)}
                    className="w-full bg-ivory border border-chocolate/20 px-2 py-1.5 text-xs text-chocolate font-sans focus:outline-none focus:border-chocolate"
                  >
                    {product.availableSizes!.map((size) => (
                      <option key={size} value={size}>
                        {size}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {hasMultipleColors && (
                <div>
                  <label className="block text-[10px] uppercase font-bold text-espresso/60 mb-1">
                    Finish:
                  </label>
                  <select
                    value={selectedColor}
                    onChange={(e) => setSelectedColor(e.target.value)}
                    className="w-full bg-ivory border border-chocolate/20 px-2 py-1.5 text-xs text-chocolate font-sans focus:outline-none focus:border-chocolate"
                  >
                    {product.availableColors!.map((color) => (
                      <option key={color} value={color}>
                        {color}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Move to Bag Action */}
        <div className="pt-3 border-t border-chocolate/10 mt-auto">
          <Button
            variant="primary"
            size="sm"
            className="w-full justify-center group"
            disabled={isOutOfStock || isMoved}
            onClick={handleMoveToCart}
          >
            {isMoved ? (
              <span className="flex items-center gap-1.5 text-emerald-300">
                <Check className="w-4 h-4" /> Added to Bag
              </span>
            ) : isOutOfStock ? (
              <span>Notify When Available</span>
            ) : (
              <span className="flex items-center gap-1.5">
                <ShoppingBag className="w-4 h-4" /> Move to Shopping Bag
              </span>
            )}
          </Button>
        </div>
      </div>
    </div>
  )
}
