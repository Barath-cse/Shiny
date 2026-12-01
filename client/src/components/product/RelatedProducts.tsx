import React from 'react'
import { Product } from '../../types'
import { ProductCard } from '../product/ProductCard'
import { SectionHeading } from '../common/SectionHeading'

interface RelatedProductsProps {
  products: Product[]
}

export const RelatedProducts: React.FC<RelatedProductsProps> = ({
  products,
}) => {
  if (products.length === 0) return null

  return (
    <section className="py-16 sm:py-24 border-t border-chocolate/15 bg-ivory-light/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Complementary Pieces"
          title="Curated to Stack"
          titleItalic="& Match"
          description="Hand-selected silken chains and architectural silhouettes that pair seamlessly together."
        />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 lg:gap-8">
          {products.map((prod) => (
            <ProductCard
              key={prod.id}
              product={prod}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
