import React, { useState } from 'react'
import { Link } from 'react-router-dom'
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
  ShieldCheck,
  Droplets,
  Truck,
  RotateCcw,
  ChevronDown,
} from 'lucide-react'

interface ProductInfoProps {
  product: Product
}

export const ProductInfo: React.FC<ProductInfoProps> = ({ product }) => {
  const [selectedSize, setSelectedSize] = useState<string>(
    product.availableSizes?.[0] || 'Regular'
  )
  const [selectedColor, setSelectedColor] = useState<string>(
    product.availableColors?.[0] || '18K Gold'
  )
  const [quantity, setQuantity] = useState(1)
  const [isAdded, setIsAdded] = useState(false)
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false)

  // Accordion active tab
  const [openAccordion, setOpenAccordion] = useState<string | null>('materials')

  const { addToCart } = useCart()
  const { isInWishlist, toggleWishlist } = useWishlist()
  const inWishlist = isInWishlist(product.id)

  const handleAddToCart = () => {
    if (product.stock === 0) return
    addToCart(product, quantity, selectedSize, selectedColor)
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 2200)
  }

  const discountPercent =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : null

  const colorSwatches: Record<string, string> = {
    '18K Gold': '#D4AF37',
    'Rose Gold': '#B76E79',
    'Silver': '#C0C0C0',
  }

  const toggleAccordion = (section: string) => {
    setOpenAccordion(openAccordion === section ? null : section)
  }

  return (
    <div className="flex flex-col font-sans">
      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-xs uppercase tracking-wider text-espresso/60 mb-3 font-medium">
        <Link to="/" className="hover:text-chocolate">Home</Link>
        <span>/</span>
        <Link to="/shop" className="hover:text-chocolate">Shop</Link>
        <span>/</span>
        <Link to={`/shop?category=${product.category}`} className="hover:text-chocolate capitalize">
          {product.category}
        </Link>
      </nav>

      {/* Title */}
      <h1 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-normal text-chocolate leading-tight">
        {product.name}
      </h1>

      {/* Subtitle */}
      {product.subtitle && (
        <p className="font-sans text-sm sm:text-base text-espresso/70 mt-1">
          {product.subtitle}
        </p>
      )}

      {/* Price & Rating */}
      <div className="flex items-baseline gap-3 py-4 my-2 border-y border-chocolate/15">
        <span className="font-price text-3xl sm:text-4xl font-normal text-chocolate tracking-tight">
          {formatPrice(product.price)}
        </span>

        {product.originalPrice && product.originalPrice > product.price && (
          <span className="font-price text-lg text-espresso/45 line-through font-normal">
            {formatPrice(product.originalPrice)}
          </span>
        )}

        {discountPercent && (
          <span className="px-2.5 py-1 bg-chocolate text-ivory text-xs font-bold uppercase tracking-wider">
            Save {discountPercent}%
          </span>
        )}

        <div className="ml-auto flex items-center gap-1.5 text-sm text-espresso/80 font-medium">
          <span className="text-champagne-dark font-bold">★</span>
          <span className="font-bold">{product.rating.toFixed(1)}</span>
          {product.reviewsCount && (
            <span className="text-espresso/50">({product.reviewsCount} reviews)</span>
          )}
        </div>
      </div>

      {/* Description */}
      <p className="font-sans text-sm sm:text-base text-espresso/85 leading-relaxed my-4 font-normal">
        {product.description}
      </p>

      {/* Color Selector */}
      {product.availableColors && product.availableColors.length > 0 && (
        <div className="mb-6">
          <div className="flex justify-between items-center text-xs sm:text-sm font-bold uppercase tracking-wide text-chocolate mb-2.5">
            <span>Finish / Color: <strong className="text-champagne-dark capitalize">{selectedColor}</strong></span>
          </div>
          <div className="flex items-center gap-3">
            {product.availableColors.map((color) => {
              const hex = colorSwatches[color] || '#D4AF37'
              const isSelected = selectedColor === color
              return (
                <button
                  key={color}
                  type="button"
                  onClick={() => setSelectedColor(color)}
                  className={`flex items-center gap-2 px-3 py-1.5 border transition-all ${
                    isSelected
                      ? 'border-chocolate bg-ivory-dark/40 shadow-sm'
                      : 'border-chocolate/20 bg-ivory hover:border-chocolate/50'
                  }`}
                >
                  <span
                    className="w-4 h-4 rounded-full border border-black/10 inline-block"
                    style={{ backgroundColor: hex }}
                  />
                  <span className="text-xs font-semibold text-chocolate">{color}</span>
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* Size Selector */}
      {product.availableSizes && product.availableSizes.length > 0 && (
        <div className="mb-6">
          <div className="flex justify-between items-center text-xs sm:text-sm font-bold uppercase tracking-wide text-chocolate mb-2.5">
            <span>Select Size:</span>
            <button
              type="button"
              onClick={() => setIsSizeGuideOpen(true)}
              className="text-xs text-champagne-dark hover:text-chocolate underline underline-offset-4 font-bold"
            >
              Size Guide
            </button>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {product.availableSizes.map((sz) => {
              const isSelected = selectedSize === sz
              return (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setSelectedSize(sz)}
                  className={`px-4 py-2 text-xs sm:text-sm font-sans transition-all border ${
                    isSelected
                      ? 'border-chocolate bg-chocolate text-ivory font-bold shadow-sm'
                      : 'border-chocolate/25 bg-ivory text-chocolate hover:border-chocolate/60 font-semibold'
                  }`}
                >
                  {sz}
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* Stock Status Indicator */}
      <div className="mb-6 text-xs sm:text-sm font-medium flex items-center gap-2">
        {product.stock > 4 ? (
          <span className="text-emerald-800 font-bold flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-700 animate-pulse" />
            In Stock — Dispatches within 24 hours
          </span>
        ) : product.stock > 0 ? (
          <span className="text-amber-800 font-bold flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-600" />
            Low Stock — Only {product.stock} pieces remaining
          </span>
        ) : (
          <span className="text-red-700 font-bold flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-600" />
            Currently Sold Out
          </span>
        )}
      </div>

      {/* Quantity & Add to Cart Actions */}
      <div className="flex items-center gap-3 pb-6 border-b border-chocolate/15">
        <QuantitySelector
          quantity={quantity}
          onChange={setQuantity}
          maxStock={Math.max(1, product.stock)}
          size="lg"
        />

        <button
          type="button"
          onClick={handleAddToCart}
          disabled={product.stock === 0}
          className={`flex-1 py-4 px-6 text-xs sm:text-sm font-sans uppercase font-bold tracking-luxury flex items-center justify-center gap-2.5 transition-all shadow-luxury ${
            product.stock === 0
              ? 'bg-espresso/40 text-ivory/80 cursor-not-allowed'
              : isAdded
              ? 'bg-emerald-800 text-ivory'
              : 'bg-chocolate hover:bg-chocolate-dark text-ivory'
          }`}
        >
          {product.stock === 0 ? (
            'Sold Out'
          ) : isAdded ? (
            <>
              <Check className="w-4 h-4 text-champagne" /> Added to Shopping Bag
            </>
          ) : (
            <>
              <ShoppingBag className="w-4 h-4" /> Add to Bag • <span className="font-price font-normal text-sm sm:text-base">{formatPrice(product.price * quantity)}</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
          className={`p-4 border transition-colors ${
            inWishlist
              ? 'border-chocolate bg-chocolate text-champagne shadow-sm'
              : 'border-chocolate/25 text-chocolate hover:bg-chocolate/5'
          }`}
        >
          <Heart className={`w-5 h-5 ${inWishlist ? 'fill-champagne' : ''}`} />
        </button>
      </div>

      {/* Trust Highlights Strip */}
      <div className="grid grid-cols-2 gap-3 py-5 text-xs text-chocolate/85 font-semibold">
        <div className="flex items-center gap-2">
          <Droplets className="w-4 h-4 text-champagne-dark flex-shrink-0" />
          <span>100% Shower & Sweat Proof</span>
        </div>
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-champagne-dark flex-shrink-0" />
          <span>Lifetime Color Warranty</span>
        </div>
        <div className="flex items-center gap-2">
          <Truck className="w-4 h-4 text-champagne-dark flex-shrink-0" />
          <span>Free Express Shipping ₹1,499+</span>
        </div>
        <div className="flex items-center gap-2">
          <RotateCcw className="w-4 h-4 text-champagne-dark flex-shrink-0" />
          <span>Hassle-Free 7-Day Exchange</span>
        </div>
      </div>

      {/* Accordions */}
      <div className="mt-4 border-t border-chocolate/15 divide-y divide-chocolate/10">
        {/* Accordion 1: Material & Specs */}
        <div>
          <button
            type="button"
            onClick={() => toggleAccordion('materials')}
            className="w-full py-4 flex items-center justify-between text-left text-sm font-bold uppercase tracking-wider text-chocolate hover:text-champagne-dark transition-colors"
          >
            <span>Material & Specifications</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-200 ${
                openAccordion === 'materials' ? 'rotate-180 text-champagne-dark' : ''
              }`}
            />
          </button>
          {openAccordion === 'materials' && (
            <div className="pb-4 text-xs sm:text-sm text-espresso/80 space-y-2 leading-relaxed">
              <p><strong>Core Metal:</strong> {product.coreMetal || '316L Surgical Stainless Steel'}</p>
              <p><strong>Coating:</strong> {product.coating || '18K Gold Vacuum PVD Vapor Deposition'}</p>
              <p><strong>Hypoallergenic:</strong> 100% Nickel & Lead-Free (Tested safe for sensitive skin)</p>
              <p><strong>Water Resistance:</strong> Submersible, pool safe, and daily shower resistant</p>
            </div>
          )}
        </div>

        {/* Accordion 2: Care & Maintenance */}
        <div>
          <button
            type="button"
            onClick={() => toggleAccordion('care')}
            className="w-full py-4 flex items-center justify-between text-left text-sm font-bold uppercase tracking-wider text-chocolate hover:text-champagne-dark transition-colors"
          >
            <span>Anti-Tarnish Care & Cleaning</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-200 ${
                openAccordion === 'care' ? 'rotate-180 text-champagne-dark' : ''
              }`}
            />
          </button>
          {openAccordion === 'care' && (
            <div className="pb-4 text-xs sm:text-sm text-espresso/80 space-y-2 leading-relaxed">
              <p>{product.antiTarnishCare || 'Rinse with clean water after exposure to chlorine or salt water. Pat dry with a soft microfiber cloth.'}</p>
              <p className="text-espresso/60 italic">
                Note: Unlike fragile silver or copper jewellery, SHINY PVD gold never requires acidic dips or metal polishing pastes.
              </p>
            </div>
          )}
        </div>

        {/* Accordion 3: Shipping & Packaging */}
        <div>
          <button
            type="button"
            onClick={() => toggleAccordion('shipping')}
            className="w-full py-4 flex items-center justify-between text-left text-sm font-bold uppercase tracking-wider text-chocolate hover:text-champagne-dark transition-colors"
          >
            <span>Shipping & Luxury Keepsake Packaging</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-200 ${
                openAccordion === 'shipping' ? 'rotate-180 text-champagne-dark' : ''
              }`}
            />
          </button>
          {openAccordion === 'shipping' && (
            <div className="pb-4 text-xs sm:text-sm text-espresso/80 space-y-2 leading-relaxed">
              <p>All orders are packaged in an anti-tarnish velvet keepsake pouch and rigid golden atelier gift box.</p>
              <p>Complimentary tracked delivery across India on orders above ₹1,499. Orders dispatch within 24 to 48 hours.</p>
            </div>
          )}
        </div>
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
