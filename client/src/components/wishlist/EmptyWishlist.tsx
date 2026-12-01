import React from 'react'
import { Link } from 'react-router-dom'
import { Heart, Sparkles, ArrowRight } from 'lucide-react'
import { Button } from '../common/Button'

export const EmptyWishlist: React.FC = () => {
  return (
    <div className="py-20 sm:py-28 px-4 text-center max-w-xl mx-auto font-sans">
      <div className="w-20 h-20 mx-auto rounded-full bg-ivory-dark/40 border border-chocolate/10 flex items-center justify-center text-champagne-dark mb-6 shadow-sm">
        <Heart className="w-9 h-9 stroke-[1.4]" />
      </div>

      <div className="flex items-center justify-center gap-2 mb-2 text-champagne-dark">
        <Sparkles className="w-4 h-4" />
        <span className="text-xs uppercase tracking-luxury font-bold">Your Private Jewellery Edit</span>
        <Sparkles className="w-4 h-4" />
      </div>

      <h2 className="font-serif text-3xl sm:text-4xl text-chocolate font-normal mb-4">
        Your Wishlist is Empty
      </h2>

      <p className="text-sm sm:text-base text-espresso/75 leading-relaxed mb-8 font-sans max-w-md mx-auto">
        Save pieces you adore while browsing our anti-tarnish collection. Return anytime to review, customize your sizing, and move them directly to your shopping bag.
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <Link to="/shop">
          <Button variant="primary" size="lg" className="w-full sm:w-auto group">
            <span>Discover Our Pieces</span>
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </Link>
      </div>
    </div>
  )
}
