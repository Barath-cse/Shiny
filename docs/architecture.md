# SHINY — System Architecture

## 1. Monorepo Overview
SHINY is an independent luxury anti-tarnish jewellery e-commerce platform built as a clean, decoupled monorepo:

```
SHINY/
├── client/          # React 18, TypeScript, Vite, Tailwind CSS, Framer Motion
├── server/          # Node.js, Express, TypeScript, Mongoose ODM
├── docs/            # Architecture, API specifications, and Database Schema
├── .gitignore
├── README.md
└── package.json     # Workspace orchestration scripts
```

---

## 2. Brand Identity & Design System
- **Brand Name**: SHINY
- **Specialization**: Anti-tarnish, waterproof everyday luxury fine jewellery
- **Material Standard**: Genuine 18K vacuum PVD plating over 316L medical-grade surgical stainless steel
- **Brand Palette**:
  - Chocolate Brown: `#60351F`
  - Soft Ivory: `#F4EBDD`
  - Champagne: `#C7A47A`
  - Deep Espresso: `#1B1918`
- **Typography**:
  - Serif: *Cinzel*, *Playfair Display*, *Cormorant Garamond*
  - Price: *Tenor Sans* (Indian Rupee formatting `₹`)
  - Sans: *Montserrat*

---

## 3. Frontend Architecture (`client/`)
- **State Management**:
  - `CartContext`: LocalStorage-persisted cart state with stock verification, unit subtotals, free shipping threshold progress, and promo codes.
  - `WishlistContext`: Persistent curated favourite jewellery list with single-click and batch "Move to Bag" capability.
  - `AuthContext`: Customer identity and session state.
  - `NotificationContext`: Non-intrusive floating luxury toast stack.
- **Routing**: `react-router-dom` with `MainLayout` (Boutique) and `AdminLayout` (Management portal).
- **Service Layer**: Decoupled `productService`, `orderService`, `storageService`, and central `apiClient`.

---

## 4. Backend Architecture (`server/`)
- **Runtime**: Node.js with TypeScript and Express.
- **Data Persistence**: MongoDB with Mongoose ODM schemas.
- **Asset Storage**: Cloudinary for high-resolution jewellery imagery.
- **Security**: JWT bearer token authentication and RBAC (`customer` vs `admin`).
- **Response Format**: Standardized JSON envelopes via `sendResponse` utility.

---

## 5. Deployment Topology
- **Client**: Static asset bundle generated via Vite (`npm run build`) hosted on Vercel, Netlify, or Cloudflare Pages.
- **Server**: Docker container or Node service hosted on AWS, Render, or Railway communicating with MongoDB Atlas.
