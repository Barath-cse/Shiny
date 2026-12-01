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
    <section className="w-full">
      <SectionHeading
        eyebrow="Curated Collection"
        title="Similar"
        titleItalic="Products"
        description="Handcrafted anti-tarnish jewellery in matching silhouettes with 18K vacuum gold assurance."
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
        {products.map((prod) => (
          <ProductCard
            key={prod.id}
            product={prod}
          />
        ))}
      </div>
    </section>
  )
}
