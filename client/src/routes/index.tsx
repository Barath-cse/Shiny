import React, { Suspense, lazy } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { MainLayout } from '../layouts/MainLayout'
import { HomePage } from '../pages/Home/HomePage'

function lazyNamed<T extends Record<string, React.ComponentType<any>>>(
  loader: () => Promise<T>,
  exportName: keyof T
) {
  return lazy(async () => {
    const mod = await loader()
    return { default: mod[exportName] }
  })
}

const ShopPage = lazyNamed(() => import('../pages/Shop/ShopPage'), 'ShopPage')
const ProductDetailPage = lazyNamed(
  () => import('../pages/ProductDetails/ProductDetailPage'),
  'ProductDetailPage'
)
const CartPage = lazyNamed(() => import('../pages/Cart/CartPage'), 'CartPage')
const WishlistPage = lazyNamed(() => import('../pages/Wishlist/WishlistPage'), 'WishlistPage')
const CheckoutPage = lazyNamed(() => import('../pages/Checkout/CheckoutPage'), 'CheckoutPage')
const LoginPage = lazyNamed(() => import('../pages/Auth/LoginPage'), 'LoginPage')
const RegisterPage = lazyNamed(() => import('../pages/Auth/RegisterPage'), 'RegisterPage')
const ForgotPasswordPage = lazyNamed(
  () => import('../pages/Auth/ForgotPasswordPage'),
  'ForgotPasswordPage'
)
const ResetPasswordPage = lazyNamed(
  () => import('../pages/Auth/ResetPasswordPage'),
  'ResetPasswordPage'
)
const AccountPage = lazyNamed(() => import('../pages/Account/AccountPage'), 'AccountPage')
const ShippingReturnsPage = lazyNamed(
  () => import('../pages/ShippingReturnsPage'),
  'ShippingReturnsPage'
)
const TrackOrderPage = lazyNamed(() => import('../pages/TrackOrderPage'), 'TrackOrderPage')

const AdminLayout = lazyNamed(() => import('../layouts/AdminLayout'), 'AdminLayout')
const AdminGuard = lazyNamed(() => import('../components/admin/AdminGuard'), 'AdminGuard')
const AdminLoginPage = lazyNamed(() => import('../pages/Admin/AdminLoginPage'), 'AdminLoginPage')
const AdminDashboardPage = lazyNamed(
  () => import('../pages/Admin/AdminDashboardPage'),
  'AdminDashboardPage'
)
const AdminProductsPage = lazyNamed(
  () => import('../pages/Admin/AdminProductsPage'),
  'AdminProductsPage'
)
const AdminProductFormPage = lazyNamed(
  () => import('../pages/Admin/AdminProductFormPage'),
  'AdminProductFormPage'
)
const AdminCategoriesPage = lazyNamed(
  () => import('../pages/Admin/AdminCategoriesPage'),
  'AdminCategoriesPage'
)
const AdminOrdersPage = lazyNamed(
  () => import('../pages/Admin/AdminOrdersPage'),
  'AdminOrdersPage'
)
const AdminOrderDetailPage = lazyNamed(
  () => import('../pages/Admin/AdminOrderDetailPage'),
  'AdminOrderDetailPage'
)
const AdminInventoryPage = lazyNamed(
  () => import('../pages/Admin/AdminInventoryPage'),
  'AdminInventoryPage'
)
const AdminCustomersPage = lazyNamed(
  () => import('../pages/Admin/AdminCustomersPage'),
  'AdminCustomersPage'
)
const AdminSettingsPage = lazyNamed(
  () => import('../pages/Admin/AdminSettingsPage'),
  'AdminSettingsPage'
)

const RouteFallback: React.FC = () => (
  <div className="min-h-[60vh] bg-ivory flex items-center justify-center">
    <span className="w-7 h-7 border-2 border-chocolate/20 border-t-chocolate rounded-full animate-spin" />
  </div>
)

export const AppRoutes: React.FC = () => {
  return (
    <Suspense fallback={<RouteFallback />}>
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
    </Suspense>
  )
}
