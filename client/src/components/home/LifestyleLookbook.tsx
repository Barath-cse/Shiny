import React from 'react'
import { motion } from 'framer-motion'
import { Droplets } from 'lucide-react'
import { SectionHeading } from '../common/SectionHeading'

export const LifestyleLookbook: React.FC = () => {
  const lookbookItems = [
    {
      title: 'Morning Ocean Swim',
      caption: 'Saltwater resistant up to 50 meters depth without corrosion',
      image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80',
      span: 'col-span-1 md:col-span-2 row-span-2',
      tag: 'Waterproof In Surf',
    },
    {
      title: 'Hot Studio Workout',
      caption: 'Lactic acid and heavy perspiration will never cause oxidation',
      image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80',
      span: 'col-span-1',
      tag: 'Sweat-Proof',
    },
    {
      title: 'Daily Steam Shower',
      caption: 'Resists scalding steam and high sulfur water',
      image: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=80',
      span: 'col-span-1',
      tag: 'Shower-Safe',
    },
    {
      title: 'Black-Tie Evenings',
      caption: 'Flawless 18K mirrored luster indistinguishable from solid gold',
      image: 'https://images.unsplash.com/photo-1611591475810-72124508ef80?auto=format&fit=crop&w=800&q=80',
      span: 'col-span-1 md:col-span-2',
      tag: 'Fine Atelier Luster',
    },
  ]

  return (
    <section className="py-20 sm:py-26 bg-ivory border-b border-chocolate/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Editorial Lookbook"
          title="Jewellery That Lives"
          titleItalic="Your Life."
          description="Never worry about taking off your pieces again. From spontaneous ocean dips to quiet morning rituals, SHINY is created for uninterrupted elegance."
        />

        {/* Editorial Mosaic Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 sm:gap-8">
          {lookbookItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`group relative overflow-hidden bg-ivory-dark/30 border border-chocolate/15 min-h-[320px] sm:min-h-[380px] shadow-sm hover:shadow-luxury ${item.span}`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/25 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

              {/* Floating Pill Tag */}
              <div className="absolute top-4 left-4 z-10">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-ivory/95 backdrop-blur-sm text-xs font-sans uppercase font-bold tracking-luxury text-chocolate border border-chocolate/15 shadow-sm">
                  <Droplets className="w-3.5 h-3.5 text-champagne-dark" />
                  {item.tag}
                </span>
              </div>

              {/* Bottom Text Content */}
              <div className="absolute bottom-5 left-5 right-5 z-10 text-ivory">
                <h3 className="font-serif text-xl sm:text-2xl font-normal group-hover:text-champagne transition-colors">
                  {item.title}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-ivory/90 mt-1 max-w-md leading-relaxed font-normal">
                  {item.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
