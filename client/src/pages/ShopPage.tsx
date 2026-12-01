import React, { useState, useEffect } from 'react'
import { useSearchParams, useParams } from 'react-router-dom'
import { productService } from '../services/productService'
import { Product, ProductFiltersState } from '../types'
import { ProductGrid } from '../components/product/ProductGrid'
import { ProductFilters } from '../components/shop/ProductFilters'
import { ProductSort } from '../components/shop/ProductSort'
import {
  Search,
  SlidersHorizontal,
  X,
  RotateCcw,
} from 'lucide-react'

export const ShopPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const { categorySlug } = useParams<{ categorySlug?: string }>()

  // Determine initial category from URL param or query param
  const initialCategory = categorySlug || searchParams.get('category') || 'all'
  const initialSearch = searchParams.get('search') || ''

  const [filters, setFilters] = useState<ProductFiltersState>({
    category: initialCategory,
    searchQuery: initialSearch,
    sortBy: 'featured',
    priceRange: [1000, 4000],
    inStockOnly: false,
    onlyNewArrivals: false,
    onlyBestSellers: false,
  })

  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false)

  // Sync category when URL changes
  useEffect(() => {
    const activeCat = categorySlug || searchParams.get('category') || 'all'
    setFilters((prev) => ({ ...prev, category: activeCat }))
  }, [categorySlug, searchParams])

  const categoryNames: Record<string, string> = {
    all: 'All Jewellery',
    rings: 'Rings',
    necklaces: 'Necklaces',
    earrings: 'Earrings',
    bracelets: 'Bracelets',
  }

  const categoryTabs = [
    { id: 'all', label: 'All' },
    { id: 'rings', label: 'Rings' },
    { id: 'necklaces', label: 'Necklaces' },
    { id: 'earrings', label: 'Earrings' },
    { id: 'bracelets', label: 'Bracelets' },
  ]

  // Category change handler
  const handleCategoryChange = (newCat: string) => {
    setFilters((prev) => ({ ...prev, category: newCat }))
    if (newCat === 'all') {
      searchParams.delete('category')
    } else {
      searchParams.set('category', newCat)
    }
    setSearchParams(searchParams)
  }

  const handleClearFilters = () => {
    setFilters({
      category: 'all',
      searchQuery: '',
      sortBy: 'featured',
      priceRange: [1000, 4000],
      inStockOnly: false,
      onlyNewArrivals: false,
      onlyBestSellers: false,
    })
    setSearchParams({})
  }

  const drawerFilterCount =
    (filters.inStockOnly ? 1 : 0) +
    (filters.onlyNewArrivals ? 1 : 0) +
    (filters.onlyBestSellers ? 1 : 0) +
    (filters.priceRange[0] > 1000 || filters.priceRange[1] < 4000 ? 1 : 0)

  const hasSecondaryFilters = drawerFilterCount > 0 || Boolean(filters.searchQuery)

  const [filteredProducts, setFilteredProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let isMounted = true
    setIsLoading(true)
    setError(null)

    productService
      .getAllProducts(filters)
      .then((res) => {
        if (isMounted) {
          setFilteredProducts(res.products)
          setIsLoading(false)
        }
      })
      .catch((err) => {
        if (isMounted) {
          setError(err.message || 'Unable to connect to catalogue service.')
          setIsLoading(false)
        }
      })

    return () => {
      isMounted = false
    }
  }, [filters])

  return (
    <div className="bg-ivory min-h-screen pt-5 sm:pt-6 pb-16 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Simple Editorial Title + Responsive Wrapping Category Tabs (No Scrollbar) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 md:gap-4 border-b border-chocolate/12">
          <div className="pb-1 md:pb-3">
            <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal text-chocolate tracking-tight">
              {categoryNames[filters.category] || 'All Jewellery'}
            </h1>
          </div>

          <nav aria-label="Categories" className="flex flex-wrap items-center gap-x-5 sm:gap-x-6 gap-y-1 -mb-px">
            {categoryTabs.map((tab) => {
              const isActive = filters.category === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleCategoryChange(tab.id)}
                  className={`pb-2.5 sm:pb-3 text-xs uppercase tracking-wider font-semibold transition-colors whitespace-nowrap border-b-2 focus:outline-none focus-visible:text-chocolate ${
                    isActive
                      ? 'border-chocolate text-chocolate'
                      : 'border-transparent text-espresso/55 hover:text-chocolate'
                  }`}
                >
                  {tab.label}
                </button>
              )
            })}
          </nav>
        </div>

        {/* Clean Multi-Device Utility Bar: Filter + Sort on Left, Clearly Visible Search Box on Right */}
        <div className="py-3.5 mb-5 sm:mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setIsFilterDrawerOpen(true)}
              className={`flex items-center gap-1.5 py-2 px-3 rounded-md text-xs uppercase font-semibold tracking-wider transition-colors focus:outline-none ${
                drawerFilterCount > 0
                  ? 'bg-chocolate text-ivory'
                  : 'text-chocolate/85 hover:text-chocolate hover:bg-chocolate/5 border border-chocolate/15 bg-ivory-light/60'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-champagne-dark" />
              <span>Filter</span>
              {drawerFilterCount > 0 && (
                <span className="ml-0.5 px-1.5 py-0.2 rounded-full bg-champagne text-espresso text-[10px] font-bold">
                  {drawerFilterCount}
                </span>
              )}
            </button>

            <ProductSort
              currentSort={filters.sortBy}
              onSortChange={(sort) =>
                setFilters((prev) => ({ ...prev, sortBy: sort }))
              }
              align="left"
            />
          </div>

          {/* Clearly Visible Search Box */}
          <div className="relative flex items-center w-full sm:w-72 md:w-80 bg-ivory-light border border-chocolate/25 hover:border-chocolate/50 focus-within:border-chocolate focus-within:ring-2 focus-within:ring-champagne/30 rounded-lg px-3.5 py-2.5 transition-all shadow-2xs">
            <Search className="w-4 h-4 text-chocolate/70 shrink-0 mr-2.5" />
            <input
              type="text"
              value={filters.searchQuery}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, searchQuery: e.target.value }))
              }
              placeholder="Search jewellery..."
              aria-label="Search jewellery"
              className="w-full bg-transparent text-chocolate text-xs sm:text-sm placeholder:text-espresso/55 focus:outline-none font-sans"
            />
            {filters.searchQuery && (
              <button
                type="button"
                onClick={() => setFilters((prev) => ({ ...prev, searchQuery: '' }))}
                className="text-chocolate/60 hover:text-chocolate ml-1.5 shrink-0 transition-colors p-0.5 rounded-full hover:bg-chocolate/10"
                title="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Subtle Secondary Filter Chips (Only when drawer filters or search are active) */}
        {hasSecondaryFilters && (
          <div className="flex items-center flex-wrap gap-2 mb-6 text-xs font-sans">
            {filters.searchQuery && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-ivory-light text-chocolate border border-chocolate/15">
                <span>"{filters.searchQuery}"</span>
                <X
                  className="w-3 h-3 cursor-pointer hover:text-red-700 transition-colors"
                  onClick={() =>
                    setFilters((prev) => ({ ...prev, searchQuery: '' }))
                  }
                />
              </span>
            )}

            {filters.inStockOnly && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-ivory-light text-chocolate border border-chocolate/15">
                <span>In Stock</span>
                <X
                  className="w-3 h-3 cursor-pointer hover:text-red-700 transition-colors"
                  onClick={() =>
                    setFilters((prev) => ({ ...prev, inStockOnly: false }))
                  }
                />
              </span>
            )}

            {filters.onlyNewArrivals && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-ivory-light text-chocolate border border-chocolate/15">
                <span>New Arrivals</span>
                <X
                  className="w-3 h-3 cursor-pointer hover:text-red-700 transition-colors"
                  onClick={() =>
                    setFilters((prev) => ({ ...prev, onlyNewArrivals: false }))
                  }
                />
              </span>
            )}

            {filters.onlyBestSellers && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-ivory-light text-chocolate border border-chocolate/15">
                <span>Best Sellers</span>
                <X
                  className="w-3 h-3 cursor-pointer hover:text-red-700 transition-colors"
                  onClick={() =>
                    setFilters((prev) => ({ ...prev, onlyBestSellers: false }))
                  }
                />
              </span>
            )}

            {(filters.priceRange[0] > 1000 || filters.priceRange[1] < 4000) && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-ivory-light text-chocolate border border-chocolate/15">
                <span>₹{filters.priceRange[0]} – ₹{filters.priceRange[1]}</span>
                <X
                  className="w-3 h-3 cursor-pointer hover:text-red-700 transition-colors"
                  onClick={() =>
                    setFilters((prev) => ({ ...prev, priceRange: [1000, 4000] }))
                  }
                />
              </span>
            )}

            <button
              type="button"
              onClick={handleClearFilters}
              className="inline-flex items-center gap-1 text-xs text-espresso/60 hover:text-chocolate font-medium underline ml-1 transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
              Clear all
            </button>
          </div>
        )}

        {/* Full-Width Luxury Product Grid (Fixed 4 Columns on Desktop) */}
        <div className="w-full">
          <ProductGrid
            products={filteredProducts}
            isLoading={isLoading}
            error={error}
            onResetFilters={handleClearFilters}
            columns={4}
          />
        </div>
      </div>

      {/* Flyout Slide-Out Filter Drawer (Opens on Demand) */}
      <ProductFilters
        filters={filters}
        onCategoryChange={handleCategoryChange}
        onToggleInStock={() =>
          setFilters((prev) => ({ ...prev, inStockOnly: !prev.inStockOnly }))
        }
        onToggleNewArrivals={() =>
          setFilters((prev) => ({
            ...prev,
            onlyNewArrivals: !prev.onlyNewArrivals,
          }))
        }
        onToggleBestSellers={() =>
          setFilters((prev) => ({
            ...prev,
            onlyBestSellers: !prev.onlyBestSellers,
          }))
        }
        onPriceChange={(range) =>
          setFilters((prev) => ({ ...prev, priceRange: range }))
        }
        onClearFilters={handleClearFilters}
        totalCount={filteredProducts.length}
        isOpen={isFilterDrawerOpen}
        onClose={() => setIsFilterDrawerOpen(false)}
      />
    </div>
  )
}
