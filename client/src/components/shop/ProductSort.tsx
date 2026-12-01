import React, { useState, useRef, useEffect } from 'react'
import { SortOption } from '../../types'
import { ArrowUpDown, Check, ChevronDown } from 'lucide-react'

interface ProductSortProps {
  currentSort: SortOption
  onSortChange: (sort: SortOption) => void
  align?: 'left' | 'right'
}

export const ProductSort: React.FC<ProductSortProps> = ({
  currentSort,
  onSortChange,
  align = 'left',
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const options: { label: string; value: SortOption }[] = [
    { label: 'Featured & Bestsellers', value: 'featured' },
    { label: 'Price: Low to High', value: 'price-asc' },
    { label: 'Price: High to Low', value: 'price-desc' },
    { label: 'Newest Arrivals', value: 'newest' },
    { label: 'Customer Rating', value: 'rating' },
  ]

  const currentOption = options.find((o) => o.value === currentSort) || options[0]

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div ref={containerRef} className="relative font-sans">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 py-2 px-3 rounded-md text-chocolate/85 hover:text-chocolate hover:bg-chocolate/5 border border-chocolate/15 bg-ivory-light/60 text-xs uppercase font-semibold tracking-wider transition-colors focus:outline-none"
      >
        <ArrowUpDown className="w-3.5 h-3.5 text-champagne-dark shrink-0" />
        <span className="hidden sm:inline text-espresso/55 font-medium">Sort:</span>
        <span className="truncate max-w-[175px] sm:max-w-none">{currentOption.label}</span>
        <ChevronDown className={`w-3.5 h-3.5 text-chocolate/40 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div
          className={`absolute ${
            align === 'right' ? 'right-0' : 'left-0'
          } mt-1.5 w-56 bg-ivory border border-chocolate/20 shadow-luxury z-30 py-1.5 overflow-hidden animate-in fade-in zoom-in-95 duration-150`}
        >
          <div className="px-3 py-1.5 border-b border-chocolate/10 text-[10px] uppercase font-bold tracking-luxury text-champagne-dark">
            Sort Catalogue
          </div>
          {options.map((opt) => {
            const isSelected = opt.value === currentSort
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  onSortChange(opt.value)
                  setIsOpen(false)
                }}
                className={`w-full px-3.5 py-2.5 text-xs text-left flex items-center justify-between transition-colors ${
                  isSelected
                    ? 'bg-chocolate text-ivory font-bold'
                    : 'text-chocolate hover:bg-champagne/15'
                }`}
              >
                <span>{opt.label}</span>
                {isSelected && <Check className="w-3.5 h-3.5 text-champagne" />}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
