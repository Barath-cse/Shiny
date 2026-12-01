import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ShoppingBag, Menu } from 'lucide-react'
import { ShinyLogo } from '../common/ShinyLogo'
import { useCart } from '../../context/CartContext'
import { cn } from '../../utils/cn'

interface NavbarProps {
  onOpenMobileMenu: () => void
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenMobileMenu }) => {
  const [isScrolled, setIsScrolled] = useState(false)
  const { totalCount, setIsCartOpen } = useCart()

  useEffect(() => {
    let ticking = false
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrolled = window.scrollY > 30
          setIsScrolled((prev) => (prev !== scrolled ? scrolled : prev))
          ticking = false
        })
        ticking = true
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={cn(
        'sticky top-0 z-30 w-full transition-[padding,background-color,border-color,box-shadow] duration-300 ease-out',
        isScrolled
          ? 'bg-ivory/95 backdrop-blur-md shadow-subtle py-2 sm:py-2.5 border-b border-chocolate/10'
          : 'bg-ivory py-2.5 sm:py-3.5 border-b border-chocolate/5'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
          {/* Left Column: Menu Trigger (All Screen Sizes) */}
          <div className="justify-self-start flex items-center">
            <button
              type="button"
              onClick={onOpenMobileMenu}
              aria-label="Open navigation menu"
              className="p-1.5 -ml-1 text-chocolate hover:text-champagne-dark transition-colors"
            >
              <Menu className="w-5 h-5 stroke-[1.8]" />
            </button>
          </div>

          {/* Center Column: SHINY Brand Logo Always Dead-Center */}
          <div className="justify-self-center text-center flex justify-center">
            <Link to="/" className="inline-block py-0.5 transition-transform duration-300 ease-out origin-center">
              <div
                className={cn(
                  'transition-transform duration-300 ease-out origin-center',
                  isScrolled ? 'scale-95' : 'scale-100'
                )}
              >
                {/* Mobile: sleek compact logo with Anti-Tarnish Atelier subtag */}
                <div className="block sm:hidden">
                  <ShinyLogo size="sm" showTagline={true} isRotated={isScrolled} />
                </div>
                {/* Tablet / Desktop: full signature + subtag */}
                <div className="hidden sm:block">
                  <ShinyLogo size="md" showTagline={true} isRotated={isScrolled} />
                </div>
              </div>
            </Link>
          </div>

          {/* Right Column: Shopping Bag Button */}
          <div className="justify-self-end flex items-center">
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label={`Open shopping bag (${totalCount} items)`}
              className="relative flex items-center gap-2 p-1.5 text-chocolate hover:text-champagne-dark transition-colors group"
            >
              <div className="relative">
                <ShoppingBag className="w-5 h-5 stroke-[1.8]" />
                {totalCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-chocolate text-ivory text-[10px] font-bold rounded-full flex items-center justify-center font-sans group-hover:bg-champagne group-hover:text-espresso transition-colors">
                    {totalCount}
                  </span>
                )}
              </div>
              <span className="hidden sm:inline font-sans text-xs tracking-wider font-bold uppercase text-chocolate group-hover:text-champagne-dark">
                Bag {totalCount > 0 && `(${totalCount})`}
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
