import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ProductFiltersState } from '../../types'
import { Filter, Check, Droplets, X } from 'lucide-react'
import { formatPrice } from '../../utils/cn'

interface ProductFiltersProps {
  filters: ProductFiltersState
  onCategoryChange: (category: string) => void
  onToggleInStock: () => void
  onToggleNewArrivals: () => void
  onToggleBestSellers: () => void
  onPriceChange: (range: [number, number]) => void
  onClearFilters: () => void
  totalCount: number
  isOpen?: boolean
  onClose?: () => void
  isMobileOpen?: boolean
  onCloseMobile?: () => void
}

export const ProductFilters: React.FC<ProductFiltersProps> = ({
  filters,
  onCategoryChange,
  onToggleInStock,
  onToggleNewArrivals,
  onToggleBestSellers,
  onPriceChange,
  onClearFilters,
  totalCount,
  isOpen = false,
  onClose,
  isMobileOpen = false,
  onCloseMobile,
}) => {
  const isDrawerOpen = isOpen || isMobileOpen
  const handleClose = onClose || onCloseMobile || (() => {})

  const categories: { label: string; value: string; count: number }[] = [
    { label: 'All Silhouettes', value: 'all', count: 12 },
    { label: 'Rings', value: 'rings', count: 3 },
    { label: 'Necklaces', value: 'necklaces', count: 4 },
    { label: 'Earrings', value: 'earrings', count: 3 },
    { label: 'Bracelets', value: 'bracelets', count: 2 },
  ]

  const hasActiveFilters =
    filters.category !== 'all' ||
    filters.searchQuery !== '' ||
    filters.inStockOnly ||
    filters.onlyNewArrivals ||
    filters.onlyBestSellers ||
    filters.priceRange[0] > 1000 ||
    filters.priceRange[1] < 4000

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden font-sans">
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-espresso/60 backdrop-blur-sm"
          />

          {/* Slideout Flyout Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="fixed inset-y-0 right-0 w-full max-w-md bg-ivory shadow-luxury-lg z-50 flex flex-col justify-between overflow-y-auto border-l border-chocolate/20"
          >
            {/* Drawer Header */}
            <div>
              <div className="p-6 sm:p-7 flex items-center justify-between border-b border-chocolate/15 bg-ivory-light">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-chocolate/10 flex items-center justify-center text-chocolate">
                    <Filter className="w-4 h-4 text-champagne-dark" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl sm:text-2xl font-normal text-chocolate">
                      Filters & Curation
                    </h3>
                    <span className="text-[10px] uppercase font-bold tracking-luxury text-champagne-dark">
                      Boutique Catalogue
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {hasActiveFilters && (
                    <button
                      type="button"
                      onClick={onClearFilters}
                      className="text-xs text-champagne-dark hover:text-chocolate font-bold uppercase tracking-wider underline underline-offset-2"
                    >
                      Clear All
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleClose}
                    className="p-1.5 text-chocolate/60 hover:text-chocolate transition-colors"
                    aria-label="Close filters"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Drawer Filter Controls */}
              <div className="p-6 sm:p-7 space-y-7">
                {/* Category Selection */}
                <div className="space-y-3">
                  <h4 className="text-xs uppercase font-bold tracking-luxury text-champagne-dark">
                    Silhouette Category
                  </h4>
                  <div className="grid grid-cols-1 gap-1.5">
                    {categories.map((cat) => {
                      const isSelected = filters.category === cat.value
                      return (
                        <button
                          key={cat.value}
                          type="button"
                          onClick={() => onCategoryChange(cat.value)}
                          className={`w-full py-2.5 px-3.5 text-xs uppercase tracking-wider font-bold text-left flex items-center justify-between transition-colors border ${
                            isSelected
                              ? 'bg-chocolate text-ivory border-chocolate shadow-sm'
                              : 'bg-ivory border-chocolate/15 text-chocolate/85 hover:border-chocolate/40'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span>{cat.label}</span>
                            <span
                              className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                                isSelected ? 'bg-champagne text-espresso' : 'bg-chocolate/10 text-chocolate'
                              }`}
                            >
                              {cat.count}
                            </span>
                          </div>
                          {isSelected && <Check className="w-4 h-4 text-champagne" />}
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Price Range Filter */}
                <div className="space-y-3 pt-5 border-t border-chocolate/10">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs uppercase font-bold tracking-luxury text-champagne-dark">
                      Price Range
                    </h4>
                    <span className="font-price text-xs font-semibold text-chocolate">
                      {formatPrice(filters.priceRange[0])} – {formatPrice(filters.priceRange[1])}
                    </span>
                  </div>

                  {/* Quick Price Tier Presets */}
                  <div className="grid grid-cols-3 gap-1.5 pt-1">
                    {[
                      { label: '< ₹2,000', range: [1000, 2000] as [number, number] },
                      { label: '₹2k – 3k', range: [2000, 3000] as [number, number] },
                      { label: '> ₹3,000', range: [3000, 4000] as [number, number] },
                    ].map((tier, idx) => {
                      const isTier =
                        filters.priceRange[0] === tier.range[0] &&
                        filters.priceRange[1] === tier.range[1]
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => onPriceChange(tier.range)}
                          className={`py-1.5 px-2 text-[10px] uppercase font-bold tracking-wider border transition-colors ${
                            isTier
                              ? 'bg-chocolate text-ivory border-chocolate'
                              : 'bg-ivory border-chocolate/20 text-chocolate/75 hover:border-chocolate'
                          }`}
                        >
                          {tier.label}
                        </button>
                      )
                    })}
                  </div>

                  <input
                    type="range"
                    min="1000"
                    max="4000"
                    step="100"
                    value={filters.priceRange[1]}
                    onChange={(e) => onPriceChange([filters.priceRange[0], Number(e.target.value)])}
                    className="w-full accent-chocolate cursor-pointer mt-2"
                  />

                  <div className="flex items-center justify-between text-xs text-espresso/60 font-price">
                    <span>{formatPrice(1000)}</span>
                    <span>{formatPrice(4000)}</span>
                  </div>
                </div>

                {/* Curated Highlights / Status Filters */}
                <div className="space-y-3 pt-5 border-t border-chocolate/10">
                  <h4 className="text-xs uppercase font-bold tracking-luxury text-champagne-dark">
                    Curated Highlights
                  </h4>

                  <div className="space-y-2.5">
                    {/* In Stock Only */}
                    <label className="flex items-center gap-3 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={filters.inStockOnly}
                        onChange={onToggleInStock}
                        className="w-4 h-4 rounded-none accent-chocolate text-ivory focus:ring-champagne"
                      />
                      <span className="text-xs uppercase font-bold tracking-wider text-chocolate group-hover:text-champagne-dark transition-colors">
                        In Stock Only
                      </span>
                    </label>

                    {/* New Arrivals */}
                    <label className="flex items-center gap-3 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={filters.onlyNewArrivals}
                        onChange={onToggleNewArrivals}
                        className="w-4 h-4 rounded-none accent-chocolate text-ivory focus:ring-champagne"
                      />
                      <span className="text-xs uppercase font-bold tracking-wider text-chocolate group-hover:text-champagne-dark transition-colors">
                        New Arrivals
                      </span>
                    </label>

                    {/* Best Sellers */}
                    <label className="flex items-center gap-3 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={filters.onlyBestSellers}
                        onChange={onToggleBestSellers}
                        className="w-4 h-4 rounded-none accent-chocolate text-ivory focus:ring-champagne"
                      />
                      <span className="text-xs uppercase font-bold tracking-wider text-chocolate group-hover:text-champagne-dark transition-colors">
                        Best Sellers
                      </span>
                    </label>
                  </div>
                </div>

                {/* Anti-Tarnish Assurance Card */}
                <div className="bg-ivory-light border border-champagne/40 p-4 space-y-1.5 shadow-subtle">
                  <div className="flex items-center gap-2 text-xs font-bold text-chocolate uppercase tracking-wide">
                    <Droplets className="w-3.5 h-3.5 text-champagne-dark" />
                    <span>100% Anti-Tarnish Guarantee</span>
                  </div>
                  <p className="text-xs text-espresso/70 leading-relaxed font-normal">
                    Vacuum PVD 18K real gold fused onto 316L medical-grade stainless steel. Zero green skin, lifetime color assurance.
                  </p>
                </div>
              </div>
            </div>

            {/* Drawer Bottom Sticky Action */}
            <div className="p-6 border-t border-chocolate/15 bg-ivory-light">
              <button
                type="button"
                onClick={handleClose}
                className="w-full py-3.5 bg-chocolate text-ivory text-xs uppercase font-bold tracking-luxury shadow-luxury hover:bg-chocolate-dark transition-colors"
              >
                View {totalCount} Silhouettes
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
