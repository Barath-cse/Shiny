import React from 'react'
import { Product } from '../../types'
import { ProductCard } from './ProductCard'
import { Button } from '../common/Button'
import { Sparkles, RefreshCw, AlertCircle } from 'lucide-react'

interface ProductGridProps {
  products: Product[]
  isLoading?: boolean
  error?: string | null
  onResetFilters?: () => void
  columns?: 3 | 4
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  isLoading = false,
  error = null,
  onResetFilters,
  columns = 4,
}) => {
  // Loading Skeleton State
  if (isLoading) {
    return (
      <div
        className={`grid grid-cols-2 ${
          columns === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
        } gap-3 sm:gap-6 lg:gap-8`}
      >
        {Array.from({ length: 8 }).map((_, index) => (
          <div
            key={index}
            className="flex flex-col bg-ivory-light/40 border border-chocolate/10 overflow-hidden animate-pulse"
          >
            <div className="w-full aspect-square sm:aspect-[4/5] bg-chocolate/10" />
            <div className="p-3 sm:p-5 space-y-2 sm:space-y-3">
              <div className="h-3 w-16 sm:w-24 bg-chocolate/10 rounded" />
              <div className="h-4 sm:h-5 w-3/4 bg-chocolate/10 rounded" />
              <div className="pt-2 sm:pt-3 border-t border-chocolate/10 flex justify-between">
                <div className="h-4 sm:h-6 w-16 sm:w-20 bg-chocolate/10 rounded" />
                <div className="h-3 sm:h-4 w-8 sm:w-12 bg-chocolate/10 rounded" />
              </div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  // Error State
  if (error) {
    return (
      <div className="py-16 px-6 text-center bg-ivory border border-red-300 max-w-xl mx-auto shadow-sm">
        <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4 text-red-700">
          <AlertCircle className="w-6 h-6" />
        </div>
        <h3 className="font-serif text-2xl text-chocolate">Unable to load collection</h3>
        <p className="font-sans text-sm text-espresso/70 mt-2 mb-6">{error}</p>
        <Button variant="primary" size="md" onClick={() => window.location.reload()}>
          <RefreshCw className="w-4 h-4 mr-2" /> Try Again
        </Button>
      </div>
    )
  }

  // Empty State
  if (products.length === 0) {
    return (
      <div className="py-20 px-6 text-center bg-ivory-light/60 border border-chocolate/15 max-w-2xl mx-auto shadow-subtle">
        <div className="w-16 h-16 rounded-full bg-ivory border border-champagne/40 flex items-center justify-center mx-auto mb-5 text-champagne-dark shadow-sm">
          <Sparkles className="w-8 h-8" />
        </div>
        <h3 className="font-serif text-2xl sm:text-3xl text-chocolate font-normal">
          No matching silhouettes found
        </h3>
        <p className="font-sans text-sm text-espresso/70 mt-2 mb-6 max-w-md mx-auto leading-relaxed">
          We couldn’t find any anti-tarnish jewellery matching your chosen combination of filters or search query.
        </p>
        {onResetFilters && (
          <Button variant="primary" size="md" onClick={onResetFilters}>
            Clear All Filters
          </Button>
        )}
      </div>
    )
  }

  // Populated Grid State
  return (
    <div
      className={`grid grid-cols-2 ${
        columns === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
      } gap-3 sm:gap-6 lg:gap-8`}
    >
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
        />
      ))}
    </div>
  )
}
