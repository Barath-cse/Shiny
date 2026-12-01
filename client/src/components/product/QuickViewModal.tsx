import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { X, Check, ShoppingBag, Heart, ArrowUpRight } from 'lucide-react'
import { Product } from '../../types'
import { formatPrice } from '../../utils/cn'
import { Badge } from '../common/Badge'
import { useCart } from '../../context/CartContext'
import { useWishlist } from '../../context/WishlistContext'

interface QuickViewModalProps {
  product: Product | null
  onClose: () => void
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({ product, onClose }) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [selectedSize, setSelectedSize] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)

  const { addToCart } = useCart()
  const { isInWishlist, toggleWishlist } = useWishlist()

  if (!product) return null

  const images = product.images || [product.image || '']
  const activeImage = selectedImage || images[0] || product.image || ''
  const inWishlist = isInWishlist(product.id)
  const sizeOptions = product.availableSizes || ['One Size']

  const activeSize = selectedSize || sizeOptions[0]

  const handleAddToCart = () => {
    addToCart(product, quantity, activeSize, product.availableColors?.[0])
    setAdded(true)
    setTimeout(() => {
      setAdded(false)
      onClose()
    }, 900)
  }

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-espresso/70 backdrop-blur-sm"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="relative w-full max-w-4xl bg-ivory border border-champagne/40 shadow-luxury-lg overflow-hidden z-10 max-h-[90vh] flex flex-col md:flex-row"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-ivory/95 hover:bg-ivory border border-chocolate/20 text-chocolate flex items-center justify-center transition-transform hover:scale-110 shadow-sm"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left: Imagery Column */}
          <div className="w-full md:w-1/2 bg-ivory-dark/30 p-6 flex flex-col justify-between">
            <div className="relative aspect-square w-full shrink-0 overflow-hidden border border-chocolate/10 bg-ivory/80 shadow-sm" style={{ aspectRatio: '1 / 1' }}>
              <img
                src={activeImage}
                alt={product.name}
                className="w-full h-full object-cover object-center transition-all duration-500"
              />
              <div className="absolute top-3 left-3 flex flex-col gap-2">
                {product.isBestSeller && <Badge variant="bestseller">Best Seller</Badge>}
                {product.isNewArrival && <Badge variant="new">New Arrival</Badge>}
                <Badge variant="waterproof">100% Anti-Tarnish</Badge>
              </div>
            </div>

            {/* Thumbnail switcher */}
            <div className="flex items-center gap-3 mt-4 overflow-x-auto pb-1">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`w-16 h-16 border-2 overflow-hidden transition-all flex-shrink-0 ${
                    activeImage === img
                      ? 'border-chocolate ring-1 ring-chocolate shadow-sm'
                      : 'border-chocolate/20 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Details & Spec Column */}
          <div className="w-full md:w-1/2 p-6 sm:p-8 overflow-y-auto flex flex-col">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="font-sans text-xs tracking-luxury text-champagne-dark uppercase font-bold">
                {product.category}
              </span>
              <span className="text-chocolate/30">•</span>
              <span className="font-sans text-xs tracking-wider text-chocolate/80 uppercase font-semibold">
                {product.waterproofRating || '100% Waterproof'}
              </span>
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl text-chocolate font-normal mb-1.5 leading-snug">
              {product.name}
            </h2>
            {product.subtitle && (
              <p className="font-sans text-sm text-espresso/70 mb-4">{product.subtitle}</p>
            )}

            {/* Price & Rating */}
            <div className="flex items-baseline gap-3 pb-4 mb-5 border-b border-chocolate/15">
              <span className="font-price text-3xl font-normal text-chocolate tracking-tight">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="font-price text-base text-espresso/45 line-through font-normal">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
              <span className="ml-auto font-sans text-sm text-chocolate flex items-center gap-1.5 font-semibold">
                <span className="text-champagne-dark">★</span> {product.rating.toFixed(1)}
              </span>
            </div>

            {/* Description */}
            <p className="text-xs sm:text-sm text-espresso/80 leading-relaxed font-sans mb-4">
              {product.description}
            </p>

            {/* Size Selector */}
            {sizeOptions.length > 0 && (
              <div className="mb-5">
                <span className="block text-xs font-bold uppercase tracking-wide text-chocolate mb-2">
                  Select Dimension / Size:
                </span>
                <div className="flex flex-wrap gap-2">
                  {sizeOptions.map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`px-3 py-1.5 text-xs font-sans transition-all border ${
                        activeSize === sz
                          ? 'border-chocolate bg-chocolate text-ivory font-bold shadow-sm'
                          : 'border-chocolate/20 bg-ivory text-chocolate hover:border-chocolate/60 font-medium'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Link to Full Details Page */}
            <div className="mb-5">
              <Link
                to={`/products/${product.slug}`}
                onClick={onClose}
                className="inline-flex items-center gap-1.5 text-xs font-sans uppercase font-bold tracking-luxury text-champagne-dark hover:text-chocolate transition-colors underline underline-offset-4"
              >
                <span>View Full Product Specifications</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Quantity and Actions */}
            <div className="flex items-center gap-3 pt-5 border-t border-chocolate/15 mt-auto">
              <div className="flex items-center border border-chocolate/30 bg-ivory">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-3 py-2 text-chocolate hover:bg-chocolate/10 text-sm font-semibold"
                >
                  -
                </button>
                <span className="px-3 py-2 text-xs font-sans font-bold text-chocolate">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-3 py-2 text-chocolate hover:bg-chocolate/10 text-sm font-semibold"
                >
                  +
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={added || product.stock === 0}
                className={`flex-1 py-3 px-5 text-xs font-sans uppercase font-bold tracking-luxury flex items-center justify-center gap-2 transition-all ${
                  product.stock === 0
                    ? 'bg-espresso/40 text-ivory/80 cursor-not-allowed'
                    : added
                    ? 'bg-emerald-800 text-ivory'
                    : 'bg-chocolate hover:bg-chocolate-dark text-ivory shadow-luxury'
                }`}
              >
                {product.stock === 0 ? (
                  'Sold Out'
                ) : added ? (
                  <>
                    <Check className="w-4 h-4 text-champagne" /> Added to Bag
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" /> Add to Bag • <span className="font-price">{formatPrice(product.price * quantity)}</span>
                  </>
                )}
              </button>

              <button
                onClick={() => toggleWishlist(product)}
                aria-label="Wishlist toggle"
                className={`p-3 border transition-colors ${
                  inWishlist
                    ? 'border-chocolate bg-chocolate text-champagne'
                    : 'border-chocolate/30 text-chocolate hover:bg-chocolate/5'
                }`}
              >
                <Heart className={`w-4 h-4 ${inWishlist ? 'fill-champagne' : ''}`} />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
