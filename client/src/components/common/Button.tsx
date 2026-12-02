import React from 'react'
import { cn } from '../../utils/cn'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'champagne' | 'ghost' | 'dark'
  size?: 'sm' | 'md' | 'lg'
  children: React.ReactNode
  icon?: React.ReactNode
  iconPosition?: 'left' | 'right'
  fullWidth?: boolean
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  icon,
  iconPosition = 'right',
  fullWidth = false,
  className,
  disabled,
  ...props
}) => {
  const baseStyles =
    'relative inline-flex items-center justify-center font-sans tracking-loose uppercase font-bold transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none overflow-hidden group select-none'

  const variants = {
    // Chocolate Brown background with subtle champagne hover
    primary:
      'bg-chocolate text-ivory hover:bg-chocolate-dark shadow-luxury hover:shadow-luxury-lg hover:-translate-y-0.5 active:translate-y-0',
    // Champagne gold button with chocolate text
    champagne:
      'bg-champagne text-chocolate-dark hover:bg-champagne-light shadow-luxury hover:-translate-y-0.5 active:translate-y-0',
    // Subtle luxury outline
    outline:
      'border-2 border-chocolate text-chocolate bg-transparent hover:bg-chocolate hover:text-ivory hover:-translate-y-0.5 active:translate-y-0',
    // Soft ivory background with chocolate border
    secondary:
      'bg-ivory border border-chocolate/30 text-chocolate hover:border-chocolate hover:bg-ivory-dark shadow-subtle',
    // Deep espresso
    dark:
      'bg-espresso text-ivory hover:bg-espresso-light shadow-luxury-lg hover:-translate-y-0.5 active:translate-y-0',
    // Ghost minimal text link
    ghost:
      'bg-transparent text-chocolate hover:text-champagne-dark p-0 tracking-loose underline-offset-8 hover:underline uppercase font-semibold',
  }

  const sizes = {
    sm: 'px-4 py-2.5 text-xs tracking-wider',
    md: 'px-6 py-3.5 text-xs sm:text-sm tracking-wide',
    lg: 'px-8 py-4 text-sm sm:text-base tracking-luxury',
  }

  return (
    <button
      className={cn(
        baseStyles,
        variant !== 'ghost' && sizes[size],
        variants[variant],
        fullWidth && 'w-full',
        className
      )}
      disabled={disabled}
      {...props}
    >
      {/* Subtle shimmer effect on primary & champagne */}
      {(variant === 'primary' || variant === 'champagne') && (
        <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />
      )}

      {icon && iconPosition === 'left' && (
        <span className="mr-2.5 transition-transform duration-300 group-hover:-translate-x-0.5">
          {icon}
        </span>
      )}

      <span className="relative z-10 inline-flex items-center justify-center gap-1.5">{children}</span>

      {icon && iconPosition === 'right' && (
        <span className="ml-2.5 transition-transform duration-300 group-hover:translate-x-1">
          {icon}
        </span>
      )}
    </button>
  )
}
