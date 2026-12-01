import React from 'react'
import { motion } from 'framer-motion'
import { categories } from '../../data/categories'
import { SectionHeading } from '../common/SectionHeading'

interface CategoryGridProps {
  onSelectCategory?: (slug: string) => void
}

export const CategoryGrid: React.FC<CategoryGridProps> = ({ onSelectCategory }) => {
  return (
    <section id="categories" className="pt-6 pb-10 sm:pt-10 sm:pb-16 lg:pt-14 lg:pb-20 bg-ivory border-b border-chocolate/10 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading - Clean Wrappi style */}
        <SectionHeading
          title="Popular"
          titleItalic="Categories"
          description="Explore our hallmark waterproof jewellery categories, designed for effortless everyday wear."
        />

        {/* 4 Clean Editorial Category Cards - Reduced & uniform on mobile */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
              onClick={() => onSelectCategory && onSelectCategory(category.slug)}
              id={category.slug}
              className="group relative cursor-pointer overflow-hidden bg-ivory border border-chocolate/15 flex flex-col aspect-square shrink-0 shadow-subtle hover:shadow-luxury transition-all duration-500 rounded-sm"
              style={{ aspectRatio: '1 / 1' }}
            >
              {/* Category Image - Consistent uniform sizing */}
              <div className="absolute inset-0 w-full h-full overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                {/* Clean Bottom Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/20 to-transparent transition-opacity duration-300 group-hover:opacity-90" />
              </div>

              {/* Bottom Details Content */}
              <div className="relative z-10 mt-auto p-3 sm:p-5 text-ivory">
                <h3 className="font-serif text-base sm:text-xl lg:text-2xl font-normal text-ivory tracking-wide group-hover:text-champagne transition-colors">
                  {category.name}
                </h3>
                <div className="mt-0.5 sm:mt-1 flex items-center gap-1.5 text-[10px] sm:text-xs font-sans uppercase tracking-wider font-bold text-champagne">
                  <span>Shop Collection</span>
                  <span className="transform translate-x-0 group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
