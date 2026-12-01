import React from 'react'
import { Minus, Plus } from 'lucide-react'
import { cn } from '../../utils/cn'

interface QuantitySelectorProps {
  quantity: number
  onChange: (quantity: number) => void
  maxStock?: number
  min?: number
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

export const QuantitySelector: React.FC<QuantitySelectorProps> = ({
  quantity,
  onChange,
  maxStock = 99,
  min = 1,
  className,
  size = 'md',
}) => {
  const handleDecrement = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (quantity > min) {
      onChange(quantity - 1)
    }
  }

  const handleIncrement = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (quantity < maxStock) {
      onChange(quantity + 1)
    }
  }

  const sizes = {
    sm: 'h-8 text-xs',
    md: 'h-10 text-sm',
    lg: 'h-12 text-base',
  }

  const btnPaddings = {
    sm: 'px-2.5',
    md: 'px-3.5',
    lg: 'px-4',
  }

  return (
    <div
      className={cn(
        'inline-flex items-center border border-chocolate/25 bg-ivory shadow-subtle select-none',
        sizes[size],
        className
      )}
    >
      <button
        type="button"
        onClick={handleDecrement}
        disabled={quantity <= min}
        aria-label="Decrease quantity"
        className={cn(
          'h-full flex items-center justify-center text-chocolate hover:bg-chocolate/10 active:bg-chocolate/20 disabled:opacity-30 disabled:cursor-not-allowed transition-colors',
          btnPaddings[size]
        )}
      >
        <Minus className="w-3.5 h-3.5 stroke-[2]" />
      </button>

      <span
        aria-live="polite"
        className="px-3 min-w-[32px] text-center font-sans font-bold text-chocolate"
      >
        {quantity}
      </span>

      <button
        type="button"
        onClick={handleIncrement}
        disabled={quantity >= maxStock}
        aria-label="Increase quantity"
        className={cn(
          'h-full flex items-center justify-center text-chocolate hover:bg-chocolate/10 active:bg-chocolate/20 disabled:opacity-30 disabled:cursor-not-allowed transition-colors',
          btnPaddings[size]
        )}
      >
        <Plus className="w-3.5 h-3.5 stroke-[2]" />
      </button>
    </div>
  )
}
