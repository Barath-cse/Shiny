import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { MainLayout } from '../layouts/MainLayout'
import { AdminLayout } from '../layouts/AdminLayout'
import { HomePage } from '../pages/Home/HomePage'
import { ShopPage } from '../pages/Shop/ShopPage'
import { ProductDetailPage } from '../pages/ProductDetails/ProductDetailPage'
import { CartPage } from '../pages/Cart/CartPage'
import { WishlistPage } from '../pages/Wishlist/WishlistPage'
import { CheckoutPage } from '../pages/Checkout/CheckoutPage'
import { LoginPage } from '../pages/Auth/LoginPage'
import { RegisterPage } from '../pages/Auth/RegisterPage'
import { AccountPage } from '../pages/Account/AccountPage'
import { ShippingReturnsPage } from '../pages/ShippingReturnsPage'
import { AdminDashboardPage } from '../pages/Admin/AdminDashboardPage'

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* Customer Boutique Routes */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/shop/:categorySlug" element={<ShopPage />} />
        <Route path="/products/:slug" element={<ProductDetailPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/shipping-returns" element={<ShippingReturnsPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/account" element={<AccountPage />} />
      </Route>

      {/* Admin Dashboard Routes */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboardPage />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
