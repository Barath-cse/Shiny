import React from 'react'
import { Link } from 'react-router-dom'
import { ShinyLogo } from '../common/ShinyLogo'
import { Instagram, Facebook } from 'lucide-react'

export const Footer: React.FC = () => {
  return (
    <footer className="bg-espresso text-ivory pt-10 pb-24 sm:py-14 border-t border-champagne/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <ShinyLogo variant="light" size="lg" showTagline />
            <p className="font-sans text-sm text-ivory/75 max-w-sm leading-relaxed mt-4 font-normal">
              SHINY reimagines luxury jewellery for real life. Handcrafted with heavy 18K PVD gold coating on surgical stainless steel, designed to endure forever without tarnishing or turning skin green.
            </p>

            <div className="pt-2 flex items-center space-x-3.5 text-champagne">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full border border-champagne/40 flex items-center justify-center hover:bg-champagne hover:text-espresso transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full border border-champagne/40 flex items-center justify-center hover:bg-champagne hover:text-espresso transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Collections */}
          <div>
            <h5 className="font-sans text-xs sm:text-sm uppercase tracking-luxury text-champagne font-bold mb-4">
              Collections
            </h5>
            <ul className="space-y-3 font-sans text-sm text-ivory/80">
              <li>
                <Link to="/shop?category=rings" className="hover:text-champagne transition-colors">Rings</Link>
              </li>
              <li>
                <Link to="/shop?category=necklaces" className="hover:text-champagne transition-colors">Necklaces</Link>
              </li>
              <li>
                <Link to="/shop?category=earrings" className="hover:text-champagne transition-colors">Earrings</Link>
              </li>
              <li>
                <Link to="/shop?category=bracelets" className="hover:text-champagne transition-colors">Bracelets</Link>
              </li>
              <li>
                <Link to="/shop" className="hover:text-champagne transition-colors">All Jewellery</Link>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h5 className="font-sans text-xs sm:text-sm uppercase tracking-luxury text-champagne font-bold mb-4">
              Client Care
            </h5>
            <ul className="space-y-3 font-sans text-sm text-ivory/80">
              <li>
                <Link to="/cart" className="hover:text-champagne transition-colors">Shopping Bag</Link>
              </li>
              <li>
                <Link to="/wishlist" className="hover:text-champagne transition-colors">Saved Wishlist</Link>
              </li>
              <li>
                <Link to="/account" className="hover:text-champagne transition-colors">Track Your Order</Link>
              </li>
              <li>
                <Link to="/shipping-returns" className="hover:text-champagne transition-colors">Shipping &amp; Returns</Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Disclaimer & Copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs sm:text-sm font-sans text-ivory/60 gap-4 text-center md:text-left">
          <p>© {new Date().getFullYear()} SHINY Luxury Jewellery. All rights reserved. Registered trademark.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <a href="#privacy" className="hover:text-champagne transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-champagne transition-colors">Terms of Service</a>
            <a href="#warranty" className="hover:text-champagne transition-colors">Lifetime Guarantee Policy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
