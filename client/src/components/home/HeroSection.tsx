import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import { Button } from '../common/Button'
import { formatPrice } from '../../utils/cn'

export const HeroSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-ivory pt-6 pb-12 sm:pt-10 sm:pb-16 lg:pt-16 lg:pb-24 border-b border-chocolate/10 font-sans">
      {/* Subtle Luxury Background Pattern */}
      <div className="absolute inset-0 opacity-40 pointer-events-none grain-overlay" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Editorial Headline & Brand Story */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-7 flex flex-col items-start pr-0 lg:pr-6"
          >
            {/* Top Pill / Badge */}
            <div className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs uppercase font-sans tracking-luxury text-champagne-dark font-bold mb-3 sm:mb-4">
              <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              <span>18K Vacuum Gold • Hypoallergenic • Waterproof</span>
            </div>

            {/* Main Editorial Headline */}
            <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-[62px] font-normal text-chocolate leading-[1.15] tracking-tight">
              Jewellery That <br />
              <span className="italic font-normal font-serif text-chocolate-dark">
                Never Loses
              </span>{' '}
              Its Golden Luster.
            </h1>

            {/* Description */}
            <p className="mt-3 sm:mt-5 font-sans text-xs sm:text-base md:text-lg text-espresso/80 leading-relaxed max-w-xl font-normal">
              Engineered with heavy 18K vacuum PVD gold fused onto medical-grade surgical steel. Designed for the shower, gym, and everyday luxury—backed by our lifetime guarantee.
            </p>

            {/* CTA Action Buttons */}
            <div className="mt-6 sm:mt-8 flex items-center gap-4">
              <Link to="/shop">
                <Button
                  variant="primary"
                  size="md"
                  icon={<ArrowRight className="w-4 h-4" />}
                >
                  Shop The Collection
                </Button>
              </Link>
            </div>

            {/* Clean Trust Micro-Ribbon */}
            <div className="mt-6 sm:mt-10 pt-4 sm:pt-6 border-t border-chocolate/10 flex flex-wrap items-center gap-4 sm:gap-8 text-[11px] sm:text-xs text-espresso/70 font-sans uppercase tracking-wider font-semibold">
              <span className="flex items-center gap-1.5">
                <span className="text-champagne-dark">✦</span> 100% Shower & Ocean Safe
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-champagne-dark">✦</span> Zero Green Skin
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-champagne-dark">✦</span> Lifetime Color Guarantee
              </span>
            </div>
          </motion.div>

          {/* Right Column: Clean Editorial Showcase Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-5 relative"
          >
            {/* Primary Main Editorial Image - Reduced & proportionate on mobile */}
            <div className="relative aspect-[16/10] sm:aspect-[4/5] max-h-64 sm:max-h-none w-full max-w-md mx-auto overflow-hidden shadow-luxury border border-chocolate/15 bg-ivory">
              <img
                src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=85"
                alt="Editorial luxury anti-tarnish gold jewellery layered necklaces"
                className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700 ease-out"
              />

              {/* Floating Bottom Card Over Image */}
              <div className="absolute bottom-2.5 inset-x-2.5 sm:bottom-4 sm:inset-x-4 bg-ivory/95 backdrop-blur-md p-2.5 sm:p-4 border border-chocolate/15 shadow-subtle">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[9px] sm:text-[10px] uppercase font-sans tracking-luxury text-champagne-dark font-bold">
                      Signature Piece
                    </span>
                    <h3 className="font-serif text-xs sm:text-base md:text-lg text-chocolate font-medium">
                      Soleil Medallion Snake Chain
                    </h3>
                  </div>
                  <span className="font-price text-base sm:text-xl md:text-2xl font-normal text-chocolate tracking-tight">
                    {formatPrice(2499)}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
