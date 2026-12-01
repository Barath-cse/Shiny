import React from 'react'
import { cn } from '../../utils/cn'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'waterproof' | 'bestseller' | 'new' | 'pvd' | 'outline' | 'champagne'
  className?: string
  size?: 'sm' | 'md'
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'waterproof',
  className,
  size = 'sm',
}) => {
  const variants = {
    waterproof:
      'bg-chocolate text-ivory border border-chocolate/40 font-semibold',
    bestseller:
      'bg-champagne text-espresso font-bold',
    new:
      'bg-ivory-light text-chocolate border border-chocolate/30 font-semibold',
    pvd:
      'bg-espresso text-champagne border border-champagne/30 font-semibold',
    outline:
      'border border-chocolate/40 text-chocolate bg-ivory/80 backdrop-blur-sm font-semibold',
    champagne:
      'bg-champagne/25 text-chocolate-dark border border-champagne/50 font-semibold',
  }

  const sizes = {
    sm: 'px-3 py-1 text-xs tracking-wider',
    md: 'px-4 py-1.5 text-xs sm:text-sm tracking-loose',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center justify-center font-sans uppercase rounded-none shadow-sm transition-colors duration-200',
        variants[variant],
        sizes[size],
        className
      )}
    >
      {children}
    </span>
  )
}
