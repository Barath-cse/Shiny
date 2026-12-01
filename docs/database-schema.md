# SHINY — Database Schema Design

Target Database: **MongoDB (Mongoose ODM)**

---

## Collections Overview

| Collection | Description | Primary Key |
| :--- | :--- | :--- |
| `users` | Client accounts and administrators | `_id` |
| `products` | Anti-tarnish jewellery items | `_id`, indexed by `slug` |
| `categories` | Jewellery classification taxonomy | `_id`, indexed by `slug` |
| `orders` | Customer purchases and shipment states | `_id`, indexed by `orderNumber` |
| `payments` | Transaction logs and gateway references | `_id` |
| `addresses` | Saved customer shipping destinations | `_id`, foreign key `user` |
| `reviews` | Customer ratings and wear verifications | `_id`, foreign key `product` |
| `coupons` | Promotional vouchers and discount logic | `_id`, indexed by `code` |
| `wishlists` | Customer curated favourite pieces | `_id`, unique foreign key `user` |
| `carts` | Persistent shopping bag sessions | `_id`, optional foreign key `user` |

---

## Detailed Schemas

### 1. `products`
```typescript
{
  name: String,               // e.g. "Aura Croissant Dome Ring"
  slug: String,               // unique index: "aura-croissant-dome-ring"
  category: String,           // "rings" | "necklaces" | "earrings" | "bracelets"
  description: String,
  price: Number,              // INR (₹)
  originalPrice: Number,      // Strikethrough comparison
  images: [String],           // Cloudinary CDN URLs
  material: String,           // "18K PVD Gold on 316L Surgical Grade Steel"
  coreMetal: String,          // "316L Surgical Stainless Steel"
  coating: String,            // "18K Vacuum PVD Gold"
  waterproofRating: String,   // "100% Shower, Pool & Gym Proof"
  availableSizes: [String],   // e.g. ["Size 5", "Size 6", "Size 7", "Size 8"]
  availableColors: [String],  // e.g. ["18K Gold", "Rose Gold", "Silver"]
  stock: Number,              // Inventory count
  isNewArrival: Boolean,
  isBestSeller: Boolean,
  rating: Number,
  reviewsCount: Number,
  antiTarnishCare: String,
  features: [String]
}
```

### 2. `orders`
```typescript
{
  orderNumber: String,        // unique index: "SHN-849201"
  user: ObjectId,             // Reference to 'User' (optional for guests)
  items: [{
    product: ObjectId,        // Reference to 'Product'
    name: String,
    price: Number,
    quantity: Number,
    selectedSize: String,
    selectedColor: String,
    image: String
  }],
  subtotal: Number,
  shippingFee: Number,
  discountAmount: Number,
  totalAmount: Number,
  status: String,             // "pending" | "processing" | "shipped" | "delivered" | "cancelled"
  shippingAddress: {
    fullName: String,
    addressLine1: String,
    city: String,
    state: String,
    postalCode: String,
    phone: String
  }
}
```

### 3. `coupons`
```typescript
{
  code: String,               // unique uppercase: "SHINY10"
  discountPercent: Number,    // e.g. 10
  discountAmount: Number,     // e.g. 500
  minOrderAmount: Number,     // Minimum cart subtotal required
  validUntil: Date,
  isActive: Boolean
}
```
