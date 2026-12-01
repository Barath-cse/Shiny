import React, { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { productService } from '../services/productService'
import { Product } from '../types'
import { ProductGallery } from '../components/product-details/ProductGallery'
import { ProductInfo } from '../components/product-details/ProductInfo'
import { RelatedProducts } from '../components/product-details/RelatedProducts'
import { Button } from '../components/common/Button'
import { ArrowLeft, Sparkles, Loader2 } from 'lucide-react'

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const [product, setProduct] = useState<Product | undefined>(undefined)
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(true)

  useEffect(() => {
    if (!slug) return

    let isMounted = true
    setIsLoading(true)

    productService
      .getProductBySlug(slug)
      .then(async (found) => {
        if (!isMounted) return
        setProduct(found)
        setIsLoading(false)

        if (found) {
          const related = await productService.getRelatedProducts(found.id, found.category, 4)
          if (isMounted) setRelatedProducts(related)
        }
      })
      .catch(() => {
        if (isMounted) setIsLoading(false)
      })

    return () => {
      isMounted = false
    }
  }, [slug])

  // Loading State
  if (isLoading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center bg-ivory">
        <Loader2 className="w-10 h-10 animate-spin text-champagne-dark mb-4" />
        <p className="font-serif text-xl text-chocolate">Retrieving Jewellery Specifications...</p>
      </div>
    )
  }

  // 404 Not Found State
  if (!product) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center bg-ivory">
        <div className="w-16 h-16 rounded-full bg-ivory-dark/40 flex items-center justify-center mx-auto mb-5 text-champagne-dark">
          <Sparkles className="w-8 h-8" />
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl text-chocolate font-normal">
          Silhouette Not Found
        </h1>
        <p className="font-sans text-sm sm:text-base text-espresso/70 mt-2 mb-6 max-w-md">
          The jewellery piece you are seeking may have been archived or moved to our bespoke collection.
        </p>
        <Link to="/shop">
          <Button variant="primary" size="md" icon={<ArrowLeft className="w-4 h-4" />} iconPosition="left">
            Return to Catalogue
          </Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="bg-ivory min-h-screen">

      {/* ── Thin top bar: Back button ── */}
      <div className="border-b border-chocolate/10 bg-ivory">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-11 flex items-center">
          <button
            type="button"
            onClick={() => {
              if (window.history.length > 1) navigate(-1)
              else navigate('/shop')
            }}
            className="inline-flex items-center gap-1.5 text-[11px] uppercase font-bold tracking-luxury text-espresso/55 hover:text-chocolate transition-colors group"
            aria-label="Go back to previous page"
          >
            <ArrowLeft className="w-3 h-3 group-hover:-translate-x-0.5 transition-transform" />
            <span>Back</span>
          </button>
        </div>
      </div>

      {/* ── Main product section ── */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-14 items-start">

          {/* LEFT: Contained gallery */}
          <div className="w-full">
            <ProductGallery
              images={product.images || [product.image || '']}
              productName={product.name}
              isBestSeller={product.isBestSeller}
              isNewArrival={product.isNewArrival}
              badge={product.badge}
            />
          </div>

          {/* RIGHT: Sticky info panel */}
          <div className="md:sticky md:top-20 md:self-start">
            <ProductInfo product={product} />
          </div>
        </div>
      </div>

      {/* ── Similar Products ── */}
      {relatedProducts.length > 0 && (
        <div className="bg-[#F7F1EA]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
            <RelatedProducts products={relatedProducts} />
          </div>
        </div>
      )}
    </div>
  )
}
