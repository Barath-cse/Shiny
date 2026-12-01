import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import {
  X,
  ChevronRight,
  Heart,
  ShoppingBag,
  Sparkles,
  Truck,
  User as UserIcon,
  LogOut,
} from 'lucide-react'
import { ShinyLogo } from '../common/ShinyLogo'
import { useCart } from '../../context/CartContext'
import { useWishlist } from '../../context/WishlistContext'
import { useAuth } from '../../context/AuthContext'

interface MobileMenuDrawerProps {
  isOpen: boolean
  onClose: () => void
}

export const MobileMenuDrawer: React.FC<MobileMenuDrawerProps> = ({ isOpen, onClose }) => {
  const { totalCount } = useCart()
  const { wishlistCount } = useWishlist()
  const { isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    onClose()
    navigate('/')
  }

  const menuItems = [
    {
      label: 'SHOP',
      to: '/shop',
      icon: Sparkles,
      badge: 0,
    },
    {
      label: 'TRACK ORDER',
      to: isAuthenticated ? '/account' : '/login?redirect=/account',
      icon: Truck,
      badge: 0,
    },
    {
      label: 'CART',
      to: '/cart',
      icon: ShoppingBag,
      badge: totalCount,
    },
    {
      label: 'WISHLIST',
      to: '/wishlist',
      icon: Heart,
      badge: wishlistCount,
    },
    {
      label: 'ACCOUNT',
      to: isAuthenticated ? '/account' : '/login',
      icon: UserIcon,
      badge: 0,
    },
  ]

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-espresso/60 backdrop-blur-sm"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'tween', duration: 0.3, ease: 'easeOut' }}
            className="fixed inset-y-0 left-0 w-full max-w-xs sm:max-w-sm bg-ivory shadow-luxury-lg z-10 flex flex-col overflow-y-auto"
          >
            {/* Top Bar */}
            <div className="p-5 border-b border-chocolate/10 flex items-center justify-between">
              <Link to="/" onClick={onClose}>
                <ShinyLogo size="sm" showTagline={true} />
              </Link>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="p-2 text-chocolate hover:text-champagne-dark transition-colors"
              >
                <X className="w-6 h-6 stroke-[1.8]" />
              </button>
            </div>

            {/* Clean 5-Item Navigation List */}
            <nav aria-label="Mobile menu" className="p-5 flex-1">
              <div className="divide-y divide-chocolate/10">
                {menuItems.map((item) => {
                  const Icon = item.icon
                  return (
                    <Link
                      key={item.label}
                      to={item.to}
                      onClick={onClose}
                      className="py-4 flex items-center justify-between text-chocolate hover:text-champagne-dark transition-colors group"
                    >
                      <div className="flex items-center gap-3.5">
                        <Icon className="w-4 h-4 text-champagne-dark shrink-0" />
                        <span className="font-sans text-xs sm:text-sm uppercase font-bold tracking-luxury">
                          {item.label}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        {item.badge > 0 && (
                          <span className="min-w-[20px] h-5 px-1.5 bg-chocolate text-ivory text-[11px] font-bold rounded-full flex items-center justify-center">
                            {item.badge}
                          </span>
                        )}
                        <ChevronRight className="w-4 h-4 text-champagne group-hover:translate-x-0.5 transition-transform" />
                      </div>
                    </Link>
                  )
                })}
              </div>
            </nav>

            {/* Bottom Logout Action */}
            <div className="p-5 border-t border-chocolate/10">
              <button
                type="button"
                onClick={handleLogout}
                className="w-full py-3 px-4 flex items-center justify-between bg-ivory-light border border-chocolate/15 hover:border-red-300 text-chocolate hover:text-red-700 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <LogOut className="w-4 h-4 text-champagne-dark group-hover:text-red-600 transition-colors" />
                  <span className="font-sans text-xs sm:text-sm uppercase font-bold tracking-luxury">
                    LOGOUT
                  </span>
                </div>
                <ChevronRight className="w-4 h-4 text-chocolate/40 group-hover:text-red-600 transition-colors" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
