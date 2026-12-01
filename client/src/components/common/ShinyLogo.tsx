import React from 'react'
import { cn } from '../../utils/cn'

interface ShinyLogoProps {
  className?: string
  variant?: 'dark' | 'light' | 'champagne'
  size?: 'sm' | 'md' | 'lg' | 'xl'
  showTagline?: boolean
  onClick?: () => void
  isRotated?: boolean
}

export const ShinyLogo: React.FC<ShinyLogoProps> = ({
  className,
  variant = 'dark',
  size = 'md',
  showTagline = false,
  onClick,
  isRotated = false,
}) => {
  const colorMap = {
    dark: {
      text: '#60351F', // Chocolate Brown
      accent: '#C7A47A', // Champagne
      tagline: '#60351F',
    },
    light: {
      text: '#F4EBDD', // Soft Ivory
      accent: '#C7A47A', // Champagne
      tagline: '#F4EBDD',
    },
    champagne: {
      text: '#C7A47A', // Champagne
      accent: '#60351F', // Chocolate
      tagline: '#C7A47A',
    },
  }

  const sizeMap = {
    sm: { width: 130, height: 44, fontSize: 'text-[28px]', sparkleSize: 18, tagSize: 'text-[9px]' },
    md: { width: 170, height: 56, fontSize: 'text-[36px]', sparkleSize: 22, tagSize: 'text-[11px]' },
    lg: { width: 210, height: 68, fontSize: 'text-[46px]', sparkleSize: 26, tagSize: 'text-[12px]' },
    xl: { width: 260, height: 84, fontSize: 'text-[56px]', sparkleSize: 32, tagSize: 'text-[14px]' },
  }

  const currentColors = colorMap[variant]
  const currentSize = sizeMap[size]

  return (
    <div
      onClick={onClick}
      className={cn(
        'inline-flex flex-col items-center select-none group cursor-pointer transition-transform duration-300',
        onClick && 'hover:scale-[1.02]',
        className
      )}
    >
      <div className="relative flex items-center justify-center">
        {/* Elegant Handwritten Signature Script Logo */}
        <span
          className={cn(
            'font-signature font-normal tracking-wide leading-none transition-colors duration-300',
            currentSize.fontSize
          )}
          style={{ color: currentColors.text }}
        >
          Shiny
        </span>

        {/* Small Elegant 4-Pointed Sparkle Symbol */}
        <div
          className={cn(
            'relative -top-3 -right-0.5 ml-1.5 transition-transform duration-500 ease-out group-hover:rotate-45 group-hover:scale-125',
            isRotated && 'rotate-45 scale-125'
          )}
          style={{ width: currentSize.sparkleSize, height: currentSize.sparkleSize }}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="w-full h-full drop-shadow-sm"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Elegant 4-point sparkle */}
            <path
              d="M12 1C12.3 7 17 11.7 23 12C17 12.3 12.3 17 12 23C11.7 17 7 12.3 1 12C7 11.7 11.7 7 12 1Z"
              fill={currentColors.accent}
            />
            {/* Center micro shine */}
            <circle cx="12" cy="12" r="1.5" fill="#FAF6F0" />
          </svg>
        </div>
      </div>

      {/* Optional luxury sub-tag */}
      {showTagline && (
        <span
          className={cn(
            'font-sans tracking-luxury uppercase font-bold text-center block mt-0.5 transition-opacity duration-300',
            currentSize.tagSize
          )}
          style={{ color: currentColors.tagline }}
        >
          Anti-Tarnish Atelier
        </span>
      )}
    </div>
  )
}
