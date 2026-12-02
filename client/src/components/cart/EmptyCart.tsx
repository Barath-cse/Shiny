import React from 'react'
import { Link } from 'react-router-dom'
import { ShoppingBag, Sparkles, ArrowRight } from 'lucide-react'
import { Button } from '../common/Button'

export const EmptyCart: React.FC = () => {
  const quickCategories = [
    { label: 'Rings', href: '/shop?category=rings' },
    { label: 'Necklaces', href: '/shop?category=necklaces' },
    { label: 'Earrings', href: '/shop?category=earrings' },
    { label: 'Bracelets', href: '/shop?category=bracelets' },
  ]

  return (
    <div className="py-12 sm:py-24 px-4 text-center max-w-xl mx-auto font-sans">
      <div className="w-20 h-20 mx-auto rounded-full bg-ivory-dark/40 border border-chocolate/10 flex items-center justify-center text-champagne-dark mb-6 shadow-sm">
        <ShoppingBag className="w-9 h-9 stroke-[1.4]" />
      </div>

      <div className="flex items-center justify-center gap-2 mb-2 text-champagne-dark">
        <Sparkles className="w-4 h-4" />
        <span className="text-xs uppercase tracking-luxury font-bold">Curated Anti-Tarnish Jewellery</span>
        <Sparkles className="w-4 h-4" />
      </div>

      <h2 className="font-serif text-3xl sm:text-4xl text-chocolate font-normal mb-4">
        Your Shopping Bag is Empty
      </h2>

      <p className="text-sm sm:text-base text-espresso/75 leading-relaxed mb-8 font-sans max-w-md mx-auto">
        Discover everyday luxury that never tarnishes. Real 18K vacuum PVD gold designed for showers, workouts, and life’s finest moments.
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
        <Link to="/shop" className="w-full sm:w-auto">
          <Button
            variant="primary"
            size="md"
            icon={<ArrowRight className="w-4 h-4 shrink-0" />}
            className="w-full sm:w-auto group"
          >
            <span>Explore Collection</span>
          </Button>
        </Link>
      </div>

      {/* Quick category links */}
      <div className="pt-8 border-t border-chocolate/15">
        <span className="text-xs font-sans uppercase tracking-luxury text-espresso/60 block mb-3 font-semibold">
          Explore by Category
        </span>
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {quickCategories.map((cat) => (
            <Link
              key={cat.label}
              to={cat.href}
              className="px-4 py-2 bg-ivory-light border border-chocolate/15 text-xs font-sans uppercase tracking-wider text-chocolate hover:border-chocolate hover:bg-champagne/15 transition-all font-medium"
            >
              {cat.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
