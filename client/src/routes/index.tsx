import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { MainLayout } from '../layouts/MainLayout'
import { AdminLayout } from '../layouts/AdminLayout'
import { AdminGuard } from '../components/admin/AdminGuard'
import { HomePage } from '../pages/Home/HomePage'
import { ShopPage } from '../pages/Shop/ShopPage'
import { ProductDetailPage } from '../pages/ProductDetails/ProductDetailPage'
import { CartPage } from '../pages/Cart/CartPage'
import { WishlistPage } from '../pages/Wishlist/WishlistPage'
import { CheckoutPage } from '../pages/Checkout/CheckoutPage'
import { LoginPage } from '../pages/Auth/LoginPage'
import { RegisterPage } from '../pages/Auth/RegisterPage'
import { ForgotPasswordPage } from '../pages/Auth/ForgotPasswordPage'
import { ResetPasswordPage } from '../pages/Auth/ResetPasswordPage'
import { AccountPage } from '../pages/Account/AccountPage'
import { ShippingReturnsPage } from '../pages/ShippingReturnsPage'
import { TrackOrderPage } from '../pages/TrackOrderPage'
import { AdminLoginPage } from '../pages/Admin/AdminLoginPage'
import { AdminDashboardPage } from '../pages/Admin/AdminDashboardPage'
import { AdminProductsPage } from '../pages/Admin/AdminProductsPage'
import { AdminProductFormPage } from '../pages/Admin/AdminProductFormPage'
import { AdminCategoriesPage } from '../pages/Admin/AdminCategoriesPage'
import { AdminOrdersPage } from '../pages/Admin/AdminOrdersPage'
import { AdminOrderDetailPage } from '../pages/Admin/AdminOrderDetailPage'
import { AdminInventoryPage } from '../pages/Admin/AdminInventoryPage'
import { AdminCustomersPage } from '../pages/Admin/AdminCustomersPage'
import { AdminSettingsPage } from '../pages/Admin/AdminSettingsPage'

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
        <Route path="/track-order" element={<TrackOrderPage />} />
        <Route path="/shipping-returns" element={<ShippingReturnsPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
        <Route path="/account" element={<AccountPage />} />
      </Route>

      {/* Admin Authentication */}
      <Route path="/admin/login" element={<AdminLoginPage />} />

      {/* Protected Admin Dashboard Routes */}
      <Route
        path="/admin"
        element={
          <AdminGuard>
            <AdminLayout />
          </AdminGuard>
        }
      >
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboardPage />} />
        <Route path="products" element={<AdminProductsPage />} />
        <Route path="products/new" element={<AdminProductFormPage />} />
        <Route path="products/:id/edit" element={<AdminProductFormPage />} />
        <Route path="categories" element={<AdminCategoriesPage />} />
        <Route path="orders" element={<AdminOrdersPage />} />
        <Route path="orders/:id" element={<AdminOrderDetailPage />} />
        <Route path="inventory" element={<AdminInventoryPage />} />
        <Route path="customers" element={<AdminCustomersPage />} />
        <Route path="settings" element={<AdminSettingsPage />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
