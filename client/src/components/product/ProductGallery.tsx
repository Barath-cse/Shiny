import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Badge } from '../common/Badge'
import { Droplets, ZoomIn } from 'lucide-react'

interface ProductGalleryProps {
  images: string[]
  productName: string
  isBestSeller?: boolean
  isNewArrival?: boolean
  badge?: string
}

export const ProductGallery: React.FC<ProductGalleryProps> = ({
  images,
  productName,
  isBestSeller,
  isNewArrival,
  badge,
}) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0)
  const [isZoomed, setIsZoomed] = useState(false)

  const activeImage = images[activeImageIndex] || images[0] || ''

  return (
    <div className="flex flex-col-reverse md:flex-row gap-4 sm:gap-6">
      {/* Thumbnails Column */}
      <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-y-auto pb-2 md:pb-0 md:w-20 lg:w-24 flex-shrink-0">
        {images.map((img, idx) => {
          const isSelected = idx === activeImageIndex
          return (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveImageIndex(idx)}
              aria-label={`View image ${idx + 1} of ${productName}`}
              className={`relative aspect-[4/5] w-16 sm:w-20 md:w-full overflow-hidden border-2 transition-all flex-shrink-0 ${
                isSelected
                  ? 'border-chocolate ring-1 ring-chocolate shadow-sm'
                  : 'border-chocolate/20 opacity-70 hover:opacity-100 hover:border-chocolate/50'
              }`}
            >
              <img
                src={img}
                alt={`${productName} thumbnail ${idx + 1}`}
                className="w-full h-full object-cover object-center"
              />
            </button>
          )
        })}
      </div>

      {/* Main Large Stage */}
      <div className="relative flex-1 aspect-square sm:aspect-[4/5] max-h-[420px] sm:max-h-none bg-ivory-dark/30 border border-chocolate/15 overflow-hidden shadow-subtle group">
        <AnimatePresence mode="wait">
          <motion.img
            key={activeImage}
            src={activeImage}
            alt={productName}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className={`w-full h-full object-cover object-center cursor-zoom-in transition-transform duration-500 ${
              isZoomed ? 'scale-125' : 'scale-100 group-hover:scale-105'
            }`}
            onClick={() => setIsZoomed(!isZoomed)}
          />
        </AnimatePresence>

        {/* Floating Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2 z-10 pointer-events-none">
          {isBestSeller && <Badge variant="bestseller">Best Seller</Badge>}
          {isNewArrival && <Badge variant="new">New Arrival</Badge>}
          {badge && !isBestSeller && !isNewArrival && (
            <Badge variant="champagne">{badge}</Badge>
          )}
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-ivory/95 backdrop-blur-md text-xs uppercase tracking-wider text-chocolate font-bold border border-chocolate/15 shadow-sm">
            <Droplets className="w-3.5 h-3.5 text-champagne-dark" />
            100% Waterproof
          </span>
        </div>

        {/* Zoom Hint Toggle */}
        <button
          type="button"
          onClick={() => setIsZoomed(!isZoomed)}
          aria-label="Toggle zoom"
          className="absolute bottom-4 right-4 z-10 p-2.5 rounded-full bg-ivory/90 text-chocolate hover:bg-ivory shadow-md backdrop-blur-sm border border-chocolate/15 transition-transform hover:scale-110"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
