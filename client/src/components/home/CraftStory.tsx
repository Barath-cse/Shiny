import React from 'react'
import { Link } from 'react-router-dom'
import { Droplets, ShieldCheck, Sparkles, ArrowRight } from 'lucide-react'

export const CraftStory: React.FC = () => {
  return (
    <section className="py-10 sm:py-20 lg:py-26 bg-ivory-light/60 border-b border-chocolate/10 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
          {/* Left Column: Editorial Craft Imagery - Proportionate on mobile */}
          <div className="lg:col-span-5 relative">
            <div className="aspect-[16/10] sm:aspect-[4/5] max-h-56 sm:max-h-none w-full overflow-hidden border border-chocolate/20 shadow-luxury bg-ivory">
              <img
                src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1000&q=80"
                alt="Anti-tarnish 18K PVD gold jewellery detail"
                className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>
            {/* Subtle floating assurance pill */}
            <div className="absolute -bottom-3 right-3 sm:-bottom-4 sm:right-6 bg-ivory border border-champagne/50 px-3 py-1.5 sm:px-4 sm:py-2.5 shadow-luxury flex items-center gap-1.5 sm:gap-2">
              <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-700" />
              <span className="text-[10px] sm:text-xs uppercase font-bold tracking-luxury text-chocolate">
                Lifetime Color Guarantee
              </span>
            </div>
          </div>

          {/* Right Column: The Anti-Tarnish Difference */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-6">
            <div>
              <span className="text-[10px] sm:text-xs uppercase font-bold tracking-luxury text-champagne-dark">
                The Anti-Tarnish Difference
              </span>
              <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-normal text-chocolate leading-tight mt-1.5 sm:mt-2">
                Engineered to Never Tarnish. <br />
                <span className="italic font-serif text-chocolate-dark">Wear It 24/7.</span>
              </h2>
            </div>

            <p className="text-xs sm:text-base text-espresso/80 leading-relaxed font-normal">
              Conventional gold plating wears off within weeks of contact with water, perfume, and skin oils.
              At SHINY, we use high-vacuum Physical Vapor Deposition (PVD) to molecularly fuse real 18K gold onto medical-grade surgical stainless steel.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 pt-3 sm:pt-4 border-t border-chocolate/10">
              <div className="space-y-1">
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-ivory border border-champagne/40 flex items-center justify-center text-champagne-dark mb-1.5">
                  <Droplets className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </div>
                <h4 className="font-serif text-sm sm:text-base font-medium text-chocolate">100% Waterproof</h4>
                <p className="text-[11px] sm:text-xs text-espresso/70 leading-relaxed">
                  Wear in showers, sea tides, and intense workouts with zero color loss.
                </p>
              </div>

              <div className="space-y-1">
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-ivory border border-champagne/40 flex items-center justify-center text-champagne-dark mb-1.5">
                  <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </div>
                <h4 className="font-serif text-sm sm:text-base font-medium text-chocolate">18K Vacuum PVD Gold</h4>
                <p className="text-[11px] sm:text-xs text-espresso/70 leading-relaxed">
                  10x stronger than standard flash plating. Will never peel, chip, or discolor.
                </p>
              </div>

              <div className="space-y-1">
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-ivory border border-champagne/40 flex items-center justify-center text-champagne-dark mb-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-700" />
                </div>
                <h4 className="font-serif text-sm sm:text-base font-medium text-chocolate">Zero Green Skin</h4>
                <p className="text-[11px] sm:text-xs text-espresso/70 leading-relaxed">
                  Medical-grade 316L steel. Hypoallergenic, nickel-free, and safe for sensitive skin.
                </p>
              </div>
            </div>

            <div className="pt-2 sm:pt-4">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 text-xs uppercase font-bold tracking-luxury text-chocolate hover:text-champagne-dark underline underline-offset-4 transition-colors"
              >
                <span>Discover All Anti-Tarnish Pieces</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
