import React, { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Search, X } from 'lucide-react'
import { products } from '../../data/products'
import { Product } from '../../types'
import { formatPrice } from '../../utils/cn'

interface SearchModalProps {
  isOpen: boolean
  onClose: () => void
  onSelectProduct?: (product: Product) => void
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectProduct,
}) => {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const results = useMemo(() => {
    if (!query.trim()) return []
    const q = query.toLowerCase()
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.features?.some((f) => f.toLowerCase().includes(q))
    )
  }, [query])

  if (!isOpen) return null

  const handleProductClick = (product: Product) => {
    if (onSelectProduct) onSelectProduct(product)
    onClose()
    navigate(`/products/${product.slug}`)
  }

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 sm:px-6">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-espresso/60 backdrop-blur-sm"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="relative w-full max-w-2xl bg-ivory border border-champagne/40 shadow-luxury-lg z-10 overflow-hidden"
        >
          {/* Search Input Bar */}
          <div className="p-4 sm:p-5 border-b border-chocolate/15 flex items-center gap-3.5">
            <Search className="w-5 h-5 text-champagne-dark flex-shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search waterproof rings, necklaces, earrings..."
              autoFocus
              className="flex-1 bg-transparent text-base font-sans text-chocolate placeholder:text-espresso/50 focus:outline-none font-medium"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="text-xs text-espresso/60 hover:text-chocolate font-sans uppercase font-bold"
              >
                Clear
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1.5 text-chocolate hover:text-champagne-dark"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Filter Tags */}
          <div className="px-5 py-3.5 bg-ivory-light border-b border-chocolate/10 flex items-center gap-2.5 overflow-x-auto text-xs font-sans">
            <span className="text-espresso/60 uppercase tracking-wider font-bold">Trending:</span>
            {['Croissant Ring', 'Snake Chain', 'Teardrop Hoops', 'Roman Bangle'].map(
              (term) => (
                <button
                  key={term}
                  onClick={() => setQuery(term)}
                  className="px-3 py-1 bg-ivory border border-chocolate/20 text-chocolate hover:border-chocolate transition-colors whitespace-nowrap font-semibold shadow-2xs"
                >
                  {term}
                </button>
              )
            )}
          </div>

          {/* Results List */}
          <div className="max-h-[60vh] overflow-y-auto p-4 sm:p-6 divide-y divide-chocolate/10">
            {query && results.length === 0 ? (
              <div className="py-12 text-center text-espresso/70 font-sans text-sm">
                No matching anti-tarnish silhouettes found for "{query}".
              </div>
            ) : results.length > 0 ? (
              results.map((product) => (
                <div
                  key={product.id}
                  onClick={() => handleProductClick(product)}
                  className="py-3.5 flex items-center gap-4 cursor-pointer hover:bg-ivory-dark/25 p-2.5 transition-colors group"
                >
                  <img
                    src={product.images?.[0] || product.image}
                    alt={product.name}
                    className="w-16 h-18 object-cover border border-chocolate/15 shadow-sm"
                  />
                  <div className="flex-1 min-w-0">
                    <span className="text-xs font-sans text-champagne-dark uppercase tracking-wider font-bold">
                      {product.category}
                    </span>
                    <h4 className="font-serif text-base sm:text-lg text-chocolate line-clamp-1 font-normal group-hover:text-champagne-dark transition-colors">
                      {product.name}
                    </h4>
                    <p className="text-xs sm:text-sm text-espresso/70 font-sans line-clamp-1">
                      {product.subtitle}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="font-price text-xl font-normal text-chocolate tracking-tight">
                      {formatPrice(product.price)}
                    </span>
                    <span className="block text-xs text-champagne-dark font-sans uppercase font-bold">
                      18K PVD
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-8 text-center text-espresso/70 font-sans text-sm">
                Type above to discover waterproof 18K gold jewellery.
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
