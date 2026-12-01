import React, { useState } from 'react'
import { Sparkles, X } from 'lucide-react'

export const AnnouncementBar: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  return (
    <div className="bg-chocolate text-ivory text-[11px] sm:text-xs py-1.5 px-4 relative z-40 border-b border-champagne/25">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="hidden md:flex items-center gap-1.5 text-champagne text-[11px] font-sans tracking-luxury uppercase font-semibold">
          <Sparkles className="w-3 h-3" />
          <span>Atelier Anti-Tarnish</span>
        </div>

        <div className="flex-1 text-center font-sans tracking-wide font-normal flex items-center justify-center gap-1.5 text-[10px] sm:text-xs">
          <span>✨ <strong className="font-semibold text-champagne">100% Waterproof & Sweat-Proof</strong> • Lifetime Color Guarantee ✨</span>
        </div>

        <div className="flex items-center gap-4">
          <span className="hidden lg:inline text-[11px] text-ivory/80 tracking-wide font-medium">
            Free Express Delivery on ₹1,499+
          </span>
          <button
            onClick={() => setIsVisible(false)}
            aria-label="Dismiss banner"
            className="text-ivory/70 hover:text-ivory transition-colors p-0.5"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  )
}
