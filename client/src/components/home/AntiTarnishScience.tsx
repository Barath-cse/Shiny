import React from 'react'
import { motion } from 'framer-motion'
import { Check, X, Shield } from 'lucide-react'
import { SectionHeading } from '../common/SectionHeading'

export const AntiTarnishScience: React.FC = () => {
  return (
    <section id="science" className="py-20 sm:py-28 bg-ivory relative overflow-hidden border-b border-chocolate/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="The Science of Brilliance"
          title="Why Fashion Jewellery Tarnishes"
          titleItalic="& How SHINY Solved It."
          description="Most jewellery is built with cheap brass and flimsy flash-plating destined for the trash. We revolutionized the entire manufacturing process using aerospace-grade physical vapor deposition."
        />

        {/* Comparative Architecture Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch mt-12">
          
          {/* Card 1: Standard Fashion Jewellery (The Problem) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 sm:p-10 bg-ivory-dark/35 border border-chocolate/20 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-chocolate/15 mb-6">
                <div>
                  <span className="font-sans text-xs tracking-luxury uppercase font-bold text-espresso/60">
                    Conventional Industry Standard
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-normal text-chocolate mt-1">
                    Standard Gold Plating
                  </h3>
                </div>
                <div className="w-11 h-11 rounded-full bg-red-100/70 border border-red-300 flex items-center justify-center text-red-700 shadow-sm">
                  <X className="w-6 h-6 stroke-[2]" />
                </div>
              </div>

              <p className="font-sans text-sm sm:text-base text-espresso/80 leading-relaxed mb-6">
                Most fashion jewellery relies on base metals like copper, brass, or zinc, dunked in an electroplating bath for only seconds. Exposure to body moisture, perfume, and water causes rapid chemical oxidation.
              </p>

              <ul className="space-y-4 text-sm font-sans text-espresso/85">
                <li className="flex items-start gap-3.5">
                  <span className="w-5 h-5 rounded-full bg-red-100 text-red-700 flex items-center justify-center flex-shrink-0 mt-0.5 font-bold text-xs">
                    ✕
                  </span>
                  <div>
                    <strong className="font-bold text-chocolate">Turns Skin Green or Black:</strong>{' '}
                    Copper and nickel react with skin acidity and sweat, leaving dark oxidation stains.
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <span className="w-5 h-5 rounded-full bg-red-100 text-red-700 flex items-center justify-center flex-shrink-0 mt-0.5 font-bold text-xs">
                    ✕
                  </span>
                  <div>
                    <strong className="font-bold text-chocolate">Fades Within 2 to 4 Weeks:</strong>{' '}
                    Electroplated flash gold is paper-thin (0.05 microns) and rubs off from everyday clothing friction.
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <span className="w-5 h-5 rounded-full bg-red-100 text-red-700 flex items-center justify-center flex-shrink-0 mt-0.5 font-bold text-xs">
                    ✕
                  </span>
                  <div>
                    <strong className="font-bold text-chocolate">Ruined By Water & Sweat:</strong>{' '}
                    Must be removed before showering, working out, washing hands, or applying skincare.
                  </div>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-4 border-t border-chocolate/15 text-xs sm:text-sm font-sans text-espresso/70 italic">
              Result: Discarded into landfills after a few brief wears.
            </div>
          </motion.div>

          {/* Card 2: SHINY 18K Anti-Tarnish PVD (The Solution) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 sm:p-10 bg-ivory-light border-2 border-champagne shadow-luxury flex flex-col justify-between relative overflow-hidden"
          >
            {/* Decorative gold badge */}
            <div className="absolute top-0 right-0 bg-champagne text-espresso px-4 py-1.5 text-xs uppercase font-sans font-bold tracking-luxury">
              Patented PVD Technology
            </div>

            <div>
              <div className="flex items-center justify-between pb-5 border-b border-chocolate/15 mb-6">
                <div>
                  <span className="font-sans text-xs tracking-luxury uppercase font-bold text-champagne-dark">
                    SHINY Proprietary Atelier Standard
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-normal text-chocolate mt-1">
                    18K Vacuum PVD Deposition
                  </h3>
                </div>
                <div className="w-11 h-11 rounded-full bg-champagne/25 border border-champagne flex items-center justify-center text-chocolate shadow-sm">
                  <Check className="w-6 h-6 stroke-[2.5]" />
                </div>
              </div>

              <p className="font-sans text-sm sm:text-base text-espresso/85 leading-relaxed mb-6">
                We place medical grade 316L stainless steel into a high-temperature vacuum chamber. Pure 18K gold vapor is ionized and bombarded onto the steel at high velocity, creating a molecular atomic bond.
              </p>

              <ul className="space-y-4 text-sm font-sans text-espresso/90">
                <li className="flex items-start gap-3.5">
                  <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center flex-shrink-0 mt-0.5 font-bold text-xs">
                    ✓
                  </span>
                  <div>
                    <strong className="font-bold text-chocolate">100% Shower, Ocean & Gym Safe:</strong>{' '}
                    Completely impervious to body wash, saltwater, sauna steam, pool chlorine, and heavy perspiration.
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center flex-shrink-0 mt-0.5 font-bold text-xs">
                    ✓
                  </span>
                  <div>
                    <strong className="font-bold text-chocolate">10x Thicker & More Resilient:</strong>{' '}
                    Does not chip, flake, peel, or discolor. Retains mirror-like golden brilliance for years.
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center flex-shrink-0 mt-0.5 font-bold text-xs">
                    ✓
                  </span>
                  <div>
                    <strong className="font-bold text-chocolate">Hypoallergenic & Eco-Conscious:</strong>{' '}
                    Zero toxic waste byproducts, completely free of nickel and lead. Tested safe for ultra-sensitive skin.
                  </div>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-4 border-t border-chocolate/15 flex items-center justify-between">
              <span className="font-sans text-xs sm:text-sm font-bold text-chocolate uppercase tracking-wider flex items-center gap-2">
                <Shield className="w-4 h-4 text-champagne-dark" />
                Lifetime Color Warranty Guaranteed
              </span>
              <span className="font-serif italic text-chocolate text-sm font-medium">Atelier Certified</span>
            </div>
          </motion.div>

        </div>

        {/* 4 Process Pillars */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 bg-ivory-dark/25 border border-chocolate/15 space-y-2.5">
            <span className="text-champagne-dark font-serif text-3xl sm:text-4xl font-normal">01</span>
            <h4 className="font-serif text-lg font-medium text-chocolate">316L Surgical Core</h4>
            <p className="text-xs sm:text-sm font-sans text-espresso/75 leading-relaxed">
              The exact same non-reactive steel grade used in surgical implants and high-end Swiss dive watches.
            </p>
          </div>

          <div className="p-6 bg-ivory-dark/25 border border-chocolate/15 space-y-2.5">
            <span className="text-champagne-dark font-serif text-3xl sm:text-4xl font-normal">02</span>
            <h4 className="font-serif text-lg font-medium text-chocolate">Titanium Carbide Base</h4>
            <p className="text-xs sm:text-sm font-sans text-espresso/75 leading-relaxed">
              An aerospace ceramic bonding primer ensures the gold fuses directly into the metal crystal lattice.
            </p>
          </div>

          <div className="p-6 bg-ivory-dark/25 border border-chocolate/15 space-y-2.5">
            <span className="text-champagne-dark font-serif text-3xl sm:text-4xl font-normal">03</span>
            <h4 className="font-serif text-lg font-medium text-chocolate">Real 18K Gold Vapor</h4>
            <p className="text-xs sm:text-sm font-sans text-espresso/75 leading-relaxed">
              Authentic pure yellow gold is vaporized in a plasma cloud to produce warm, rich, luminous color.
            </p>
          </div>

          <div className="p-6 bg-ivory-dark/25 border border-chocolate/15 space-y-2.5">
            <span className="text-champagne-dark font-serif text-3xl sm:text-4xl font-normal">04</span>
            <h4 className="font-serif text-lg font-medium text-chocolate">Hand-Mirror Polish</h4>
            <p className="text-xs sm:text-sm font-sans text-espresso/75 leading-relaxed">
              Each piece is individually inspected and hand-buffed for smooth comfort-fit contours against your skin.
            </p>
          </div>
        </div>

      </div>
    </section>
  )
}
