import React from 'react'
import { motion } from 'framer-motion'
import { Star, ShieldCheck, CheckCircle2 } from 'lucide-react'
import { testimonials, brandStats } from '../../data/testimonials'
import { SectionHeading } from '../common/SectionHeading'

export const CustomerReviews: React.FC = () => {
  return (
    <section id="reviews" className="py-20 sm:py-28 bg-ivory-light/60 border-b border-chocolate/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Real Wearer Verifications"
          title="Tested By Real Life,"
          titleItalic="Loved Forever."
          description="Read experiences from over 50,000 customers who replaced their fragile fashion jewellery with SHINY anti-tarnish pieces."
        />

        {/* Brand Key Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-10 mb-16 border-y border-chocolate/15">
          {brandStats.map((stat, i) => (
            <div key={i} className="text-center">
              <p className="font-serif text-3xl sm:text-4xl lg:text-5xl text-chocolate font-normal">
                {stat.value}
              </p>
              <p className="font-sans text-xs sm:text-sm uppercase tracking-luxury text-chocolate font-bold mt-1.5">
                {stat.label}
              </p>
              <p className="font-sans text-xs sm:text-sm text-espresso/70 mt-1">
                {stat.desc}
              </p>
            </div>
          ))}
        </div>

        {/* 3 Editorial Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, index) => (
            <motion.div
              key={test.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-ivory p-8 sm:p-9 border border-chocolate/15 shadow-sm hover:shadow-luxury transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* 5 Golden Stars */}
                <div className="flex items-center gap-1 mb-4 text-champagne-dark">
                  {[...Array(test.rating)].map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-champagne-dark" />
                  ))}
                </div>

                {/* Duration Worn Pill */}
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-ivory-dark/45 text-xs font-sans uppercase font-bold tracking-wider text-chocolate border border-chocolate/20 mb-4 shadow-sm">
                  <ShieldCheck className="w-3.5 h-3.5 text-champagne-dark" />
                  {test.durationWorn}
                </div>

                {/* Review Title */}
                <h3 className="font-serif text-xl sm:text-2xl font-normal text-chocolate leading-snug mb-3.5">
                  "{test.title}"
                </h3>

                {/* Review Body */}
                <p className="font-sans text-sm sm:text-base text-espresso/80 leading-relaxed font-normal">
                  {test.quote}
                </p>
              </div>

              {/* Author & Verification */}
              <div className="mt-8 pt-5 border-t border-chocolate/15 flex items-center justify-between">
                <div>
                  <h4 className="font-serif text-lg text-chocolate font-medium">
                    {test.author}
                  </h4>
                  <p className="text-xs sm:text-sm font-sans text-espresso/60">
                    {test.location}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 text-xs sm:text-sm text-emerald-800 font-sans font-semibold">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Verified Wearer</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
