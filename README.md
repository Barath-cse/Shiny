# ✨ SHINY — Luxury Anti-Tarnish Jewellery E-Commerce Platform

> **Everyday Luxury That Never Tarnishes.**  
> Handcrafted with heavy 18K vacuum PVD gold coating over medical-grade 316L surgical stainless steel. Designed to endure showers, workouts, lotions, and life’s finest moments without ever turning skin green.

---

## 💎 Brand Identity & Visual Aesthetic

- **Brand Name**: SHINY
- **Specialization**: Anti-tarnish, waterproof everyday luxury fine jewellery
- **Logo Style**: Elegant signature handwritten wordmark adorned with an editorial sparkle motif
- **Design Philosophy**: Minimal, feminine, editorial luxury with generous spacing, refined serif headers, and tactile interactions
- **Official Brand Color Palette**:
  - **Chocolate Brown** (`#60351F`): Primary luxury typographic emphasis & grounded heritage
  - **Soft Ivory** (`#F4EBDD`): Warm, soft editorial canvas background
  - **Champagne** (`#C7A47A`): Subtle metallic sparkle accent & badge highlights
  - **Deep Espresso** (`#1B1918`): Grounding contrast, dark accents & footer architecture

---

## 🏛️ Project Architecture (Monorepo)

The repository is organized as a production-grade monorepo cleanly separating frontend boutique client, backend API server, and system documentation:

```
SHINY/
│
├── client/                         # React Frontend Boutique
│   │
│   ├── public/
│   │   ├── images/                 # Editorial jewellery assets
│   │   ├── logo/                   # Brand signature marks
│   │   ├── models/                 # 3D / On-body model assets
│   │   └── sparkle-favicon.svg     # Brand favicon
│   │
│   ├── src/
│   │   ├── assets/                 # Packaged static assets (images, icons, fonts)
│   │   │   ├── images/
│   │   │   ├── icons/
│   │   │   └── fonts/
│   │   │
│   │   ├── components/             # Reusable UI & section blocks
│   │   │   ├── common/             # Button, Badge, QuantitySelector, ShinyLogo, NotificationToast...
│   │   │   ├── navbar/             # Navbar, AnnouncementBar, MobileMenuDrawer
│   │   │   ├── footer/             # Luxury 4-pillar Footer
│   │   │   ├── product/            # ProductCard, ProductGrid, QuickViewModal, ProductGallery, ProductInfo
│   │   │   ├── cart/               # CartItem, CartSummary, EmptyCart
│   │   │   ├── wishlist/           # WishlistItem, EmptyWishlist
│   │   │   ├── home/               # HeroSection, CategoryGrid, FeaturedCollection, TrustPillars, AntiTarnishScience...
│   │   │   ├── shop/               # ProductFilters, ProductSort
│   │   │   └── ui/                 # Central UI component re-exports
│   │   │
│   │   ├── layouts/
│   │   │   ├── MainLayout.tsx      # Customer boutique shell (Announcement + Nav + Overlays + Footer)
│   │   │   └── AdminLayout.tsx     # Management portal shell (Sidebar + Header + Admin content)
│   │   │
│   │   ├── pages/
│   │   │   ├── Home/               # Luxury editorial homepage
│   │   │   ├── Shop/               # Catalogue grid with filters and sorting
│   │   │   ├── ProductDetails/     # Dynamic PDP (/products/:slug) with zoom gallery
│   │   │   ├── Cart/               # Dedicated bag (/cart) with summary & promo codes
│   │   │   ├── Wishlist/           # Private curation (/wishlist) with batch-move to bag
│   │   │   ├── Checkout/           # Stage 4 encrypted checkout preview
│   │   │   ├── Auth/               # VIP customer Login & Registration
│   │   │   ├── Account/            # Customer profile, orders & saved addresses
│   │   │   └── Admin/              # Catalogue & inventory management portal
│   │   │
│   │   ├── context/
│   │   │   ├── CartContext.tsx     # LocalStorage-synced bag, variant combination & stock bounding
│   │   │   ├── WishlistContext.tsx # LocalStorage-synced wishlist with batch actions
│   │   │   ├── AuthContext.tsx     # Customer identity & token management
│   │   │   └── NotificationContext.tsx # Floating toast notification queue
│   │   │
│   │   ├── hooks/                  # useCart, useWishlist, useAuth, useNotification
│   │   ├── services/
│   │   │   ├── api.ts              # Universal API client wrapper
│   │   │   ├── productService.ts   # Catalogue query abstraction with local data fallback
│   │   │   ├── orderService.ts     # Order creation & coupon verification
│   │   │   └── storage.ts          # Safe localStorage serialization & rehydration
│   │   │
│   │   ├── data/
│   │   │   ├── products.ts         # 14 realistic anti-tarnish items with INR (₹) pricing
│   │   │   ├── categories.ts       # Rings, Necklaces, Earrings, Bracelets metadata
│   │   │   └── testimonials.ts     # Verified buyer reviews & wear duration
│   │   │
│   │   ├── types/                  # TypeScript interfaces (Product, CartItem, PromoCode...)
│   │   ├── utils/                  # cn (clsx + tailwind-merge), formatPrice (INR ₹)
│   │   ├── routes/                 # React Router routing table
│   │   ├── styles/                 # Tailwind CSS & custom typography imports
│   │   ├── App.tsx                 # Root application wrapper
│   │   └── main.tsx                # Context providers & DOM bootstrap
│   │
│   └── package.json
│
├── server/                         # Node.js + Express + TypeScript Backend
│   │
│   ├── src/
│   │   ├── config/
│   │   │   ├── database.ts         # MongoDB connection lifecycle with auto-reconnect
│   │   │   └── cloudinary.ts       # Cloudinary SDK config for jewellery media
│   │   │
│   │   ├── controllers/            # API endpoint controllers (products, orders, auth, cart, wishlist)
│   │   ├── models/                 # 10 Mongoose schemas (User, Product, Category, Order, Payment...)
│   │   ├── routes/                 # Express route definitions
│   │   ├── middleware/             # JWT authentication, requireAdmin, errorHandler, validateBody
│   │   ├── services/               # Business logic & database operations
│   │   ├── validators/             # Request payload sanitization & validation
│   │   ├── utils/                  # Unified JSON response helper & logger
│   │   ├── app.ts                  # Express application setup
│   │   └── server.ts               # HTTP server bootstrap
│   │
│   ├── .env.example                # Documented configuration template
│   ├── .env                        # Local development variables
│   ├── tsconfig.json
│   └── package.json
│
├── docs/                           # Technical Specifications
│   ├── architecture.md             # System architecture & deployment topology
│   ├── api-documentation.md        # REST API endpoints & payload contracts
│   └── database-schema.md          # 10 MongoDB collection schema specifications
│
├── .gitignore
├── README.md
└── package.json                    # Monorepo root workspace configuration
```

---

## 🛠️ Technology Stack

| Domain | Technologies |
| :--- | :--- |
| **Frontend Framework** | React 18, TypeScript 5, Vite 5 |
| **Styling & Design** | Tailwind CSS 3, Custom Typography (*Cinzel*, *Playfair Display*, *Tenor Sans*, *Montserrat*) |
| **Motion & Animation** | Framer Motion 11 |
| **Icons & Imagery** | Lucide React, Curated Editorial Jewellery Photography |
| **Routing** | React Router v7 (`react-router-dom`) |
| **Backend API** | Node.js, Express, TypeScript |
| **Database & Storage** | MongoDB (Mongoose ODM), Cloudinary SDK |
| **Authentication** | JSON Web Tokens (JWT), Role-Based Access Control |

---

## 🚀 Work Completed Up to Present

### 🌟 Stage 1: Brand Foundation & Editorial Homepage
- **Navigation Architecture**: Sticky luxury navigation bar with subtle blur transition, mobile drawer, search modal, and live counter badges.
- **Hero Stage**: High-impact editorial imagery with elegant typography and direct calls-to-action.
- **Trust Pillars**: Transparency strip highlighting 100% shower-proof performance, 18K vacuum PVD gold technology, lifetime color guarantee, and surgical steel core.
- **Curated Category Grid**: Visual category tiles for *Rings*, *Necklaces*, *Earrings*, and *Bracelets*.
- **Featured Collection**: Editorial product showcase with hover angle transformations, quick view drawer triggers, and direct bag additions.
- **VIP Newsletter**: Brand subscription form offering 15% off first acquisitions.
- **Editorial Brand Story**: Craftsmanship narrative detailing anti-tarnish vacuum bonding science without unsupported durability claims.
- **Luxury Footer**: Structured customer care, navigation links, and warranty policies.

---

### 🌟 Stage 2: Product Catalogue & Dynamic Product Details
- **Shop All Catalogue (`/shop` & `/shop/:categorySlug`)**:
  - Live category filtering (*Rings*, *Necklaces*, *Earrings*, *Bracelets*).
  - Search query filtering across names, materials, and descriptions.
  - Price range slider with real-time numerical boundaries.
  - Quick toggle filters: *In Stock Only*, *New Arrivals*, and *Bestsellers*.
  - Sorting options: *Featured*, *Price: Low to High*, *Price: High to Low*, *Newest Arrivals*, and *Customer Rating*.
  - Active filter chips with individual dismiss and global "Clear All".
  - Loading skeleton states, empty states with filter reset, and error handling.
- **Dynamic Product Details Page (`/products/:slug`)**:
  - Multi-image gallery with interactive hover zoom loupe and thumbnail carousel.
  - Price formatting in Indian Rupee (`₹`) styled in `font-price` (*Tenor Sans*) with strikethrough original prices and discount pills.
  - Size selection modal ([SizeGuideModal.tsx](file:///d:/Projects/Shiny/client/src/components/common/SizeGuideModal.tsx)) with millimeter conversion charts for rings, necklaces, and bracelets.
  - Colour finish swatches (*18K Gold*, *Rose Gold*, *Platinum Silver*).
  - Quantity counter with stock bounds protection.
  - Stock indicator badges (*In Stock*, *Low Stock: Only X Left*, *Sold Out*).
  - Accordion sections for materials, hypoallergenic specifications, and anti-tarnish care.
  - Curated 4-item complementary recommendation carousel.
- **Product Data Model**:
  - 14 realistic anti-tarnish jewellery models in [products.ts](file:///d:/Projects/Shiny/client/src/data/products.ts).

---

### 🌟 Stage 3: Shopping Cart, Curated Wishlist & Persistence
- **Shopping Cart System (`/cart` & Slide-Out Drawer)**:
  - Add to bag with selected size, finish, and quantity.
  - Redundant item prevention: merges duplicate variants up to available stock.
  - Line item subtotals and overall cart subtotal calculated strictly from trusted product data.
  - Dynamic free shipping progress indicator (complimentary express delivery unlocked at ₹1,499).
  - Promotional discount validation supporting percentage codes (`SHINY10` - 10%, `WELCOME15` - 15%) and flat vouchers (`SPARKLE500` - ₹500 off).
  - Signature luxury unboxing packaging notice.
  - Placeholder checkout modal previewing Stage 4 integration.
  - Luxury empty cart state ([EmptyCart.tsx](file:///d:/Projects/Shiny/client/src/components/cart/EmptyCart.tsx)).
- **Curated Wishlist (`/wishlist`)**:
  - Instant heart toggle across product cards, quick view, and PDP.
  - Dedicated wishlist page with stock indicators and variant selectors.
  - Single-item "Move to Shopping Bag" and batch "Move All In-Stock to Bag".
  - Empty wishlist state ([EmptyWishlist.tsx](file:///d:/Projects/Shiny/client/src/components/wishlist/EmptyWishlist.tsx)).
- **Persistence & Validation Layer**:
  - [storage.ts](file:///d:/Projects/Shiny/client/src/services/storage.ts) service with error-safe localStorage serialization.
  - Validates all stored items on hydration against catalogue data (removes invalid IDs, bounds quantities to available stock).
- **Floating Notification Toast Stack**:
  - Non-intrusive toast notifications with product thumbnails and "View Bag" shortcuts for all shopping actions.

---

### 🌟 Stage 4: Backend Development & MongoDB Integration
- **Server Architecture (`server/src`)**:
  - Express.js application configured with Helmet security headers, CORS origin whitelisting, Morgan HTTP logging, and 10MB payload body parsers.
  - Standardized error handling middleware ([error.middleware.ts](file:///d:/Projects/Shiny/server/src/middleware/error.middleware.ts)) and 404 handler ([notFound.middleware.ts](file:///d:/Projects/Shiny/server/src/middleware/notFound.middleware.ts)).
  - Request validation middleware ([validate.middleware.ts](file:///d:/Projects/Shiny/server/src/middleware/validate.middleware.ts)) powered by Zod schemas.
  - Safe MongoDB connection lifecycle with credential masking and graceful `SIGINT`/`SIGTERM` process termination ([database.ts](file:///d:/Projects/Shiny/server/src/config/database.ts)).
- **Database Models & Schemas**:
  - **Product Schema ([Product.model.ts](file:///d:/Projects/Shiny/server/src/models/Product.model.ts))**: Indexed by unique lowercase `slug`, category, price, and full-text search compound index on `name`, `description`, and `subtitle`.
  - **Category Schema ([Category.model.ts](file:///d:/Projects/Shiny/server/src/models/Category.model.ts))**: Unique slugs for *Rings*, *Necklaces*, *Earrings*, and *Bracelets*.
  - Initial database seeder ([seed.ts](file:///d:/Projects/Shiny/server/src/config/seed.ts)) for automatic catalogue population upon first connection.
- **REST API Endpoints**:
  - `GET /api/products`: Full pagination (`page`, `limit`), regex keyword search, category filtering, min/max price range, and sort orders (`price-asc`, `price-desc`, `newest`, `rating`, `featured`).
  - `GET /api/products/:slug`: Single product detail lookup.
  - `POST /api/products`, `PUT /api/products/:id`, `DELETE /api/products/:id`: Catalogue management (with safe soft deactivation).
  - `GET /api/categories`, `GET /api/categories/:slug`: Active taxonomy discovery.
  - `POST /api/upload/image`: Cloudinary media upload handler with image MIME type and 5MB size validation.
- **Frontend Integration**:
  - Centralized API service ([productService.ts](file:///d:/Projects/Shiny/client/src/services/productService.ts)) connecting the Shop page and Product Detail pages directly to `/api/products` and `/api/products/:slug`.
  - Seamless fallback to local verified anti-tarnish product data when the backend operates offline.
  - Integrated loading skeletons, error retry prompts, and empty states.

---

## 💻 Getting Started & Development

### Prerequisites
- Node.js (v18.0.0 or higher recommended)
- npm (v9.0.0 or higher)

### Installation
Clone the repository and install dependencies:
```bash
git clone https://github.com/your-username/shiny-jewellery.git
cd shiny-jewellery
```

### Running the Application

```bash
# 1. Start the Backend API Server (Port 5000)
cd server
npm run dev

# 2. Start the Frontend Boutique Client (Port 3000)
cd client
npm run dev
```

From the monorepo root:
```bash
# Start frontend boutique:
npm run dev

# Start backend server:
npm run dev:server
```

- **Frontend Client**: `http://127.0.0.1:3000`
- **Backend API**: `http://localhost:5000/api`
- **Health Check**: `http://localhost:5000/api/health`

### Building the Frontend for Production
```bash
# From root directory:
npm run build

# Or directly in client directory:
cd client
npm run build
```
Production assets will be emitted to `client/dist/`.

---

## 🧭 Application Routes

| Path | Description | Layout |
| :--- | :--- | :--- |
| `/` | Luxury Boutique Homepage | `MainLayout` |
| `/shop` | Full Product Catalogue with Live Filtering | `MainLayout` |
| `/shop/:categorySlug` | Category Filtered Catalogue (`rings`, `necklaces`...) | `MainLayout` |
| `/products/:slug` | Dynamic Product Details Page with Zoom Gallery | `MainLayout` |
| `/cart` | Dedicated Shopping Bag with Order Summary | `MainLayout` |
| `/wishlist` | Curated Saved Pieces with Batch Move to Bag | `MainLayout` |
| `/checkout` | Encrypted Delivery & Payment Preview | `MainLayout` |
| `/login` | VIP Customer Sign-In | `MainLayout` |
| `/register` | VIP Customer Registration | `MainLayout` |
| `/account` | Client Profile & Order Tracking | `MainLayout` |
| `/admin` | Store & Inventory Management Portal | `AdminLayout` |

---

## 🔒 Material Specifications & Warranty

- **Core Metal**: 316L Medical-Grade Surgical Stainless Steel (100% nickel-free & hypoallergenic).
- **Surface Technology**: 18K Real Gold Physical Vapor Deposition (PVD) vacuum bonded at high temperatures.
- **Durability Profile**: 10x thicker and more durable than conventional electroplating. Safe for showers, gym workouts, perfume, and swimming.
- **Color Guarantee**: Backed by the SHINY Lifetime Color Assurance commitment.

---

*© 2026 SHINY Luxury Jewellery. All rights reserved.*
