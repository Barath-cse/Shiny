# SHINY — API Documentation

Base URL: `http://localhost:5000/api`

All responses follow the unified envelope:
```json
{
  "success": true,
  "message": "Operation description",
  "data": {},
  "meta": {}
}
```

---

## 1. Health Check
- `GET /health`
  - Returns server status, brand name, and API timestamp.

---

## 2. Products (`/products`)
- `GET /products`
  - **Query Parameters**:
    - `category`: `rings` | `necklaces` | `earrings` | `bracelets` | `all`
    - `search`: Keyword string
    - `minPrice`: Number
    - `maxPrice`: Number
    - `sort`: `price-asc` | `price-desc` | `rating` | `featured`
  - **Response**: Array of `Product` documents.
- `GET /products/:slug`
  - **Parameters**: `slug` (string)
  - **Response**: Single detailed `Product` document.
- `POST /products` *(Admin Only)*
  - **Headers**: `Authorization: Bearer <jwt_token>`
  - **Body**: Complete product specification.

---

## 3. Categories (`/categories`)
- `GET /categories`
  - **Response**: List of available jewellery categories (Rings, Necklaces, Earrings, Bracelets).

---

## 4. Authentication (`/auth`)
- `POST /auth/register`
  - **Body**: `{ "name": "...", "email": "...", "password": "..." }`
  - **Response**: User object and JWT access token.
- `POST /auth/login`
  - **Body**: `{ "email": "...", "password": "..." }`
  - **Response**: User object and JWT access token.

---

## 5. Orders (`/orders`)
- `POST /orders`
  - **Headers**: `Authorization: Bearer <jwt_token>` (optional for guest checkout)
  - **Body**: Items, shipping address, payment method, subtotals.
- `GET /orders`
  - **Headers**: `Authorization: Bearer <jwt_token>`
  - **Response**: Orders belonging to the authenticated client.

---

## 6. Cart & Wishlist (`/cart`, `/wishlist`)
- `GET /cart` / `POST /cart/sync`
- `GET /wishlist` / `POST /wishlist/toggle`
