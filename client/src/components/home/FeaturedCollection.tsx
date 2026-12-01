import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { products } from '../../data/products'
import { ProductCard } from '../product/ProductCard'
import { SectionHeading } from '../common/SectionHeading'

export const FeaturedCollection: React.FC = () => {
  // Curate top 4 hallmark bestseller pieces for the home showcase
  const bestsellers = products.filter((p) => p.isBestSeller).slice(0, 4)

  return (
    <section id="featured" className="py-10 sm:py-18 lg:py-22 bg-ivory-light/40 border-b border-chocolate/10 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Hallmark Archive"
          title="Curated"
          titleItalic="Bestsellers"
          description="Our most celebrated anti-tarnish silhouettes. Waterproof, sweat-proof, and designed for 24/7 wear."
        />

        {/* 4 Curated Bestseller Product Cards - 2 Column Clean Mobile Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 lg:gap-8">
          {bestsellers.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>

        {/* Clean Center Action - Wrappi-Inspired View All Pill Button */}
        <div className="mt-8 sm:mt-12 text-center">
          <Link
            to="/shop"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 bg-[#1B1918] hover:bg-chocolate text-ivory text-xs font-sans uppercase font-bold tracking-luxury rounded-lg shadow-sm transition-all"
          >
            <span>View All Pieces</span>
            <ArrowRight className="w-4 h-4 ml-1 text-champagne" />
          </Link>
        </div>
      </div>
    </section>
  )
}
