import React from 'react'
import { NavLink } from 'react-router-dom'
import { Home, Search, Heart, ShoppingBag, User } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { useWishlist } from '../../context/WishlistContext'
import { useAuth } from '../../context/AuthContext'

interface BottomNavProps {
  onOpenSearch?: () => void
}

export const BottomNav: React.FC<BottomNavProps> = ({ onOpenSearch }) => {
  const { totalCount, setIsCartOpen } = useCart()
  const { wishlistCount } = useWishlist()
  const { isAuthenticated } = useAuth()

  return (
    <nav
      aria-label="Mobile Navigation"
      className="fixed bottom-0 inset-x-0 z-40 bg-ivory/95 backdrop-blur-md border-t border-chocolate/15 lg:hidden shadow-[0_-4px_20px_rgba(96,53,31,0.06)] pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-5 h-14 items-center max-w-md mx-auto px-1">
        {/* 1. HOME */}
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `flex flex-col items-center justify-center py-1 transition-colors ${
              isActive ? 'text-chocolate font-bold' : 'text-espresso/60 hover:text-chocolate'
            }`
          }
        >
          <Home className="w-5 h-5 stroke-[1.8]" />
          <span className="text-[10px] tracking-wider uppercase mt-1 font-medium">Home</span>
        </NavLink>

        {/* 2. SEARCH */}
        <button
          type="button"
          onClick={onOpenSearch}
          className="flex flex-col items-center justify-center py-1 text-espresso/60 hover:text-chocolate transition-colors"
          aria-label="Search"
        >
          <Search className="w-5 h-5 stroke-[1.8]" />
          <span className="text-[10px] tracking-wider uppercase mt-1 font-medium">Search</span>
        </button>

        {/* 3. WISHLIST */}
        <NavLink
          to="/wishlist"
          className={({ isActive }) =>
            `relative flex flex-col items-center justify-center py-1 transition-colors ${
              isActive ? 'text-chocolate font-bold' : 'text-espresso/60 hover:text-chocolate'
            }`
          }
        >
          <div className="relative">
            <Heart className="w-5 h-5 stroke-[1.8]" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-2.5 min-w-[15px] h-[15px] px-1 bg-chocolate text-ivory text-[9px] font-bold rounded-full flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </div>
          <span className="text-[10px] tracking-wider uppercase mt-1 font-medium">Wishlist</span>
        </NavLink>

        {/* 4. CART */}
        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          className="relative flex flex-col items-center justify-center py-1 text-espresso/60 hover:text-chocolate transition-colors"
          aria-label="Shopping Bag"
        >
          <div className="relative">
            <ShoppingBag className="w-5 h-5 stroke-[1.8]" />
            {totalCount > 0 && (
              <span className="absolute -top-1 -right-2.5 min-w-[15px] h-[15px] px-1 bg-chocolate text-ivory text-[9px] font-bold rounded-full flex items-center justify-center">
                {totalCount}
              </span>
            )}
          </div>
          <span className="text-[10px] tracking-wider uppercase mt-1 font-medium">Cart</span>
        </button>

        {/* 5. ACCOUNT */}
        <NavLink
          to={isAuthenticated ? '/account' : '/login'}
          className={({ isActive }) =>
            `flex flex-col items-center justify-center py-1 transition-colors ${
              isActive ? 'text-chocolate font-bold' : 'text-espresso/60 hover:text-chocolate'
            }`
          }
        >
          <User className="w-5 h-5 stroke-[1.8]" />
          <span className="text-[10px] tracking-wider uppercase mt-1 font-medium">Account</span>
        </NavLink>
      </div>
    </nav>
  )
}
