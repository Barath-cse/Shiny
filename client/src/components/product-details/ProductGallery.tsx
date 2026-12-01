import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Badge } from '../common/Badge'
import { Droplets, X } from 'lucide-react'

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
  const [lightboxOpen, setLightboxOpen] = useState(false)

  const activeImage = images[activeImageIndex] || images[0] || ''

  return (
    <>
      {/* ── Gallery: horizontal thumbnails below on mobile, vertical thumbnails left on tablet/desktop ── */}
      <div className="flex flex-col-reverse sm:flex-row gap-3 sm:gap-4">

        {/* Thumbnail strip — horizontal on mobile, vertical column on sm+ */}
        {images.length > 1 && (
          <div className="flex flex-row sm:flex-col gap-2 overflow-x-auto sm:overflow-visible no-scrollbar flex-shrink-0 sm:w-16">
            {images.map((img, idx) => {
              const isSelected = idx === activeImageIndex
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  aria-label={`View image ${idx + 1}`}
                  style={{ aspectRatio: '3 / 4' }}
                  className={`relative w-14 sm:w-full flex-shrink-0 overflow-hidden transition-all duration-200 ${isSelected
                    ? 'ring-1 ring-chocolate shadow-sm opacity-100'
                    : 'opacity-50 hover:opacity-80'
                    }`}
                >
                  <img
                    src={img}
                    alt={`${productName} view ${idx + 1}`}
                    className="w-full h-full object-cover object-center"
                    onError={(e) => {
                      const target = e.currentTarget
                      if (target.src !== images[0] && images[0]) target.src = images[0]
                    }}
                  />
                </button>
              )
            })}
          </div>
        )}

        {/* Main image */}
        <div
          className="relative flex-1 overflow-hidden bg-[#EEE6DA] cursor-zoom-in group"
          style={{ aspectRatio: '3 / 4' }}
          onClick={() => setLightboxOpen(true)}
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={activeImage}
              src={activeImage}
              alt={productName}
              onError={(e) => {
                const target = e.currentTarget as HTMLImageElement
                if (target.src !== images[0] && images[0]) target.src = images[0]
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.025]"
            />
          </AnimatePresence>

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10 pointer-events-none">
            {isBestSeller && <Badge variant="bestseller">Best Seller</Badge>}
            {isNewArrival && <Badge variant="new">New Arrival</Badge>}
            {badge && !isBestSeller && !isNewArrival && (
              <Badge variant="champagne">{badge}</Badge>
            )}
          </div>

          {/* Waterproof badge — bottom left */}
          <div className="absolute bottom-3 left-3 z-10 pointer-events-none">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-ivory/90 backdrop-blur-sm text-[10px] uppercase tracking-wider text-chocolate font-bold border border-chocolate/10">
              <Droplets className="w-2.5 h-2.5 text-champagne-dark" />
              100% Waterproof
            </span>
          </div>

          {/* Tap to zoom hint */}
          <div className="absolute inset-0 flex items-end justify-end pb-3 pr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
            <span className="text-[9px] uppercase tracking-widest text-ivory/80 font-bold bg-espresso/40 backdrop-blur-sm px-2 py-0.5">
              Tap to zoom
            </span>
          </div>
        </div>
      </div>

      {/* ── Lightbox ── */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/92 backdrop-blur-md"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            className="absolute top-4 right-4 p-2 rounded-full bg-ivory/10 hover:bg-ivory/20 text-ivory transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Thumbnail row in lightbox */}
          {images.length > 1 && (
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={(e) => { e.stopPropagation(); setActiveImageIndex(idx) }}
                  className={`w-10 h-14 overflow-hidden border-2 transition-all ${idx === activeImageIndex ? 'border-champagne opacity-100' : 'border-transparent opacity-40 hover:opacity-70'
                    }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

          <img
            src={activeImage}
            alt={productName}
            className="max-h-[82vh] max-w-[88vw] object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  )
}
