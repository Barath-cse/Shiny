export type ProductCategory = 'rings' | 'necklaces' | 'earrings' | 'bracelets'

export interface Product {
  id: string
  name: string
  slug: string
  category: ProductCategory
  description: string
  price: number
  originalPrice?: number
  images: string[]
  material: string
  availableSizes: string[]
  availableColors: string[]
  stock: number
  isNewArrival: boolean
  isBestSeller: boolean
  rating: number
  // Additional luxury editorial fields
  subtitle?: string
  badge?: 'Best Seller' | 'New In' | 'Waterproof' | 'Award Winner'
  reviewsCount?: number
  image?: string
  hoverImage?: string
  antiTarnishCare?: string
  features?: string[]
  inStock?: boolean
  isBestseller?: boolean
  coreMetal?: string
  coating?: string
  waterproofRating?: string
}

export interface Category {
  id: string
  name: string
  slug: ProductCategory
  tagline: string
  description: string
  itemCount: number
  image: string
  featuredProduct: string
}

export interface Testimonial {
  id: string
  author: string
  location: string
  rating: number
  title: string
  quote: string
  productPurchased: string
  verifiedBuyer: boolean
  durationWorn: string
  image?: string
}

export interface CartItem {
  product: Product
  quantity: number
  selectedSize?: string
  selectedColor?: string
}

export type SortOption =
  | 'featured'
  | 'price-asc'
  | 'price-desc'
  | 'newest'
  | 'rating'

export interface ProductFiltersState {
  category: string
  searchQuery: string
  sortBy: SortOption
  priceRange: [number, number]
  inStockOnly: boolean
  onlyNewArrivals: boolean
  onlyBestSellers: boolean
}

export interface PromoCode {
  code: string
  discountPercent?: number
  discountAmount?: number
  description: string
  minOrder?: number
}

