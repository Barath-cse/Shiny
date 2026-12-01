import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  User,
  Package,
  Heart,
  LogOut,
  Truck,
  ShieldCheck,
  FileText,
  Trash2,
  CheckCircle2,
  Sparkles,
  X,
  Printer,
  ShoppingBag,
  ArrowRight,
  Mail,
  Settings as SettingsIcon,
  Lock,
  ChevronRight,
  Clock,
  AlertTriangle,
} from 'lucide-react'
import { Product } from '../../types'
import { useAuth } from '../../context/AuthContext'
import { useWishlist } from '../../context/WishlistContext'
import { Button } from '../../components/common/Button'
import { formatPrice } from '../../utils/cn'
import {
  orderService,
  OrderRecord,
} from '../../services/orderService'

type AccountTab = 'orders' | 'settings' | 'wishlist'

export const AccountPage: React.FC = () => {
  const { user, logout, isAuthenticated, updateProfile } = useAuth()
  const { wishlistItems, removeFromWishlist, wishlistCount, moveToCart } = useWishlist()
  const navigate = useNavigate()

  const [activeTab, setActiveTab] = useState<AccountTab>('orders')
  const [orders, setOrders] = useState<OrderRecord[]>([])
  const [orderFilter, setOrderFilter] = useState<'all' | 'shipped' | 'delivered'>('all')

  // Modal states
  const [trackingOrder, setTrackingOrder] = useState<OrderRecord | null>(null)
  const [invoiceOrder, setInvoiceOrder] = useState<OrderRecord | null>(null)

  // Settings states
  const [settingsName, setSettingsName] = useState(user?.name || '')
  const [settingsPhone, setSettingsPhone] = useState(user?.phone || '+91 98765 43210')
  const [settingsProfileToast, setSettingsProfileToast] = useState(false)
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [passError, setPassError] = useState<string | null>(null)
  const [passSuccess, setPassSuccess] = useState<string | null>(null)

  // Logout confirmation & loading states
  const [showLogoutModal, setShowLogoutModal] = useState(false)
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  const handleConfirmLogout = () => {
    setShowLogoutModal(false)
    setIsLoggingOut(true)
    setTimeout(() => {
      logout()
      setIsLoggingOut(false)
      navigate('/')
    }, 1100)
  }

  // Load orders
  useEffect(() => {
    if (isAuthenticated) {
      setOrders(orderService.getUserOrders())
    }
  }, [isAuthenticated])

  useEffect(() => {
    if (user?.name) setSettingsName(user.name)
    if (user?.phone) setSettingsPhone(user.phone)
  }, [user])

  if (!isAuthenticated) {
    return (
      <div className="py-24 text-center max-w-md mx-auto px-4 font-sans">
        <div className="w-16 h-16 mx-auto rounded-full bg-ivory-light border border-champagne/40 flex items-center justify-center text-champagne-dark mb-4 shadow-subtle">
          <User className="w-8 h-8" />
        </div>
        <span className="text-xs uppercase tracking-luxury text-champagne-dark font-bold">Client Atelier Access</span>
        <h2 className="font-serif text-3xl text-chocolate mb-2 mt-1">Private Client Boutique</h2>
        <p className="text-sm text-espresso/70 mb-6 leading-relaxed">
          Please sign in to access your curated jewellery portfolio, active shipments, and bespoke preferences.
        </p>
        <Link to="/login">
          <Button variant="primary" size="md">
            <span>Sign In to Boutique</span>
            <ArrowRight className="w-4 h-4 ml-1.5" />
          </Button>
        </Link>
      </div>
    )
  }

  const handleSaveSettingsProfile = (e: React.FormEvent) => {
    e.preventDefault()
    if (!settingsName.trim()) return
    updateProfile({
      name: settingsName,
      phone: settingsPhone,
    })
    setSettingsProfileToast(true)
    setTimeout(() => setSettingsProfileToast(false), 3000)
  }

  const handleUpdatePassword = (e: React.FormEvent) => {
    e.preventDefault()
    setPassError(null)
    setPassSuccess(null)

    if (newPassword.length < 6) {
      setPassError('New password must be at least 6 characters.')
      return
    }
    if (newPassword !== confirmPassword) {
      setPassError('New password and confirmation password do not match.')
      return
    }

    setPassSuccess('Account password updated successfully.')
    setCurrentPassword('')
    setNewPassword('')
    setConfirmPassword('')
    setTimeout(() => setPassSuccess(null), 3500)
  }

  const filteredOrders = orders.filter((o) => {
    if (orderFilter === 'all') return true
    return o.status === orderFilter
  })

  const activeShipmentsCount = orders.filter((o) => o.status === 'shipped' || o.status === 'processing').length
  const deliveredCount = orders.filter((o) => o.status === 'delivered').length

  return (
    <div className="bg-ivory min-h-screen py-8 sm:py-12 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ==================== 12-COLUMN SPLIT-SUITE LAYOUT ==================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* ==================== LEFT COLUMN: ATELIER SIDEBAR ==================== */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            {/* Client Profile Card */}
            <div className="bg-gradient-to-b from-ivory-light to-ivory border border-chocolate/20 p-6 sm:p-7 shadow-luxury text-center relative overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-champagne via-chocolate to-champagne" />

              {/* Medallion Monogram */}
              <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-chocolate via-[#4A2614] to-espresso text-champagne font-serif text-3xl flex items-center justify-center shadow-luxury border-2 border-champagne/60 mb-3.5 relative group">
                <span>{user?.name ? user.name.charAt(0).toUpperCase() : 'S'}</span>
                <span className="absolute bottom-0 right-0 w-5 h-5 bg-emerald-600 rounded-full border-2 border-ivory flex items-center justify-center" title="Active Client">
                  <CheckCircle2 className="w-3 h-3 text-white" />
                </span>
              </div>

              <h2 className="font-serif text-xl sm:text-2xl text-chocolate font-medium tracking-tight">
                {user?.name || 'Valued Client'}
              </h2>

              <p className="text-xs text-espresso/70 mt-0.5 truncate max-w-xs mx-auto">
                {user?.email}
              </p>

              {user?.phone && (
                <p className="text-xs text-espresso/60 mt-0.5">
                  {user.phone}
                </p>
              )}
            </div>

            {/* Vertical Atelier Navigation Menu */}
            <nav className="bg-ivory-light border border-chocolate/20 shadow-luxury overflow-hidden p-2 space-y-1 font-sans">
              <button
                onClick={() => setActiveTab('orders')}
                className={`w-full p-3 sm:py-3.5 sm:px-4 text-xs font-bold uppercase tracking-luxury flex items-center justify-between transition-all duration-200 ${
                  activeTab === 'orders'
                    ? 'bg-chocolate text-ivory shadow-subtle border-l-4 border-champagne'
                    : 'text-chocolate hover:bg-champagne/15'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Package className={`w-4 h-4 ${activeTab === 'orders' ? 'text-champagne' : 'text-champagne-dark'}`} />
                  <span>Order History</span>
                </div>
                <span
                  className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                    activeTab === 'orders'
                      ? 'bg-champagne text-espresso'
                      : 'bg-chocolate/10 text-chocolate'
                  }`}
                >
                  {orders.length}
                </span>
              </button>

              <button
                onClick={() => setActiveTab('settings')}
                className={`w-full p-3 sm:py-3.5 sm:px-4 text-xs font-bold uppercase tracking-luxury flex items-center justify-between transition-all duration-200 ${
                  activeTab === 'settings'
                    ? 'bg-chocolate text-ivory shadow-subtle border-l-4 border-champagne'
                    : 'text-chocolate hover:bg-champagne/15'
                }`}
              >
                <div className="flex items-center gap-3">
                  <SettingsIcon className={`w-4 h-4 ${activeTab === 'settings' ? 'text-champagne' : 'text-champagne-dark'}`} />
                  <span>Account Settings</span>
                </div>
                <ChevronRight className={`w-3.5 h-3.5 ${activeTab === 'settings' ? 'text-champagne' : 'text-chocolate/40'}`} />
              </button>

              <button
                onClick={() => setActiveTab('wishlist')}
                className={`w-full p-3 sm:py-3.5 sm:px-4 text-xs font-bold uppercase tracking-luxury flex items-center justify-between transition-all duration-200 ${
                  activeTab === 'wishlist'
                    ? 'bg-chocolate text-ivory shadow-subtle border-l-4 border-champagne'
                    : 'text-chocolate hover:bg-champagne/15'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Heart className={`w-4 h-4 ${activeTab === 'wishlist' ? 'text-champagne' : 'text-champagne-dark'}`} />
                  <span>Curated Wishlist</span>
                </div>
                {wishlistCount > 0 && (
                  <span
                    className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                      activeTab === 'wishlist'
                        ? 'bg-champagne text-espresso'
                        : 'bg-champagne text-espresso'
                    }`}
                  >
                    {wishlistCount}
                  </span>
                )}
              </button>

              {/* Relocated Logout Button in Sidebar */}
              <div className="pt-2 mt-2 border-t border-chocolate/10">
                <button
                  type="button"
                  onClick={() => setShowLogoutModal(true)}
                  className="w-full p-3 sm:py-3.5 sm:px-4 text-xs font-bold uppercase tracking-luxury flex items-center justify-between text-chocolate hover:text-red-700 hover:bg-red-50/70 transition-all duration-200 group"
                >
                  <div className="flex items-center gap-3">
                    <LogOut className="w-4 h-4 text-champagne-dark group-hover:text-red-600 transition-colors" />
                    <span>Sign Out</span>
                  </div>
                  <span className="text-[10px] text-espresso/40 group-hover:text-red-600 font-normal">End Session</span>
                </button>
              </div>
            </nav>

            {/* Client Concierge Desk Box */}
            <div className="bg-ivory-light border border-chocolate/15 p-5 shadow-subtle text-xs space-y-2">
              <div className="flex items-center gap-2 text-champagne-dark font-bold uppercase tracking-wider text-[11px]">
                <Clock className="w-3.5 h-3.5" />
                <span>Atelier Concierge Desk</span>
              </div>
              <p className="text-espresso/70 leading-relaxed">
                Need bespoke ring re-sizing, custom engraving, or chain adjustments?
              </p>
              <div className="pt-1">
                <a
                  href="mailto:concierge@shinyjewellery.com"
                  className="font-bold text-chocolate hover:text-champagne-dark underline inline-flex items-center gap-1.5 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-champagne-dark" />
                  <span>concierge@shinyjewellery.com</span>
                </a>
              </div>
            </div>
          </aside>

          {/* ==================== RIGHT COLUMN: DYNAMIC CANVAS ==================== */}
          <main className="lg:col-span-8 space-y-8">
            {/* Metrics Ribbon */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4">
              <div
                onClick={() => {
                  setActiveTab('orders')
                  setOrderFilter('shipped')
                }}
                className="bg-ivory-light border border-chocolate/15 p-3 sm:p-4 shadow-subtle cursor-pointer hover:border-chocolate transition-colors group"
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[9px] sm:text-[10px] uppercase font-bold tracking-luxury text-espresso/60 truncate">In Transit</span>
                  <Truck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-700 shrink-0" />
                </div>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="font-serif text-xl sm:text-2xl text-chocolate font-bold">{activeShipmentsCount}</span>
                  {activeShipmentsCount > 0 && (
                    <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
                  )}
                </div>
              </div>

              <div
                onClick={() => {
                  setActiveTab('orders')
                  setOrderFilter('delivered')
                }}
                className="bg-ivory-light border border-chocolate/15 p-3 sm:p-4 shadow-subtle cursor-pointer hover:border-chocolate transition-colors group"
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[9px] sm:text-[10px] uppercase font-bold tracking-luxury text-espresso/60 truncate">Delivered</span>
                  <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-700 shrink-0" />
                </div>
                <p className="font-serif text-xl sm:text-2xl text-chocolate font-bold mt-1">{deliveredCount}</p>
              </div>

              <div
                onClick={() => setActiveTab('wishlist')}
                className="bg-ivory-light border border-chocolate/15 p-3 sm:p-4 shadow-subtle cursor-pointer hover:border-chocolate transition-colors group"
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[9px] sm:text-[10px] uppercase font-bold tracking-luxury text-espresso/60 truncate">Wishlist</span>
                  <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-champagne-dark shrink-0" />
                </div>
                <p className="font-serif text-xl sm:text-2xl text-chocolate font-bold mt-1">{wishlistCount}</p>
              </div>
            </div>

            {/* ==================== TAB 1: ORDER HISTORY ==================== */}
            {activeTab === 'orders' && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-chocolate/10">
                  <div>
                    <h2 className="font-serif text-2xl text-chocolate font-normal">Acquisitions & Deliveries</h2>
                    <p className="text-xs text-espresso/70 mt-0.5">
                      Review live courier tracking, anti-tarnish warranty status, and GST tax invoices.
                    </p>
                  </div>

                  {/* Filter Pills */}
                  <div className="flex flex-wrap items-center gap-1.5 text-xs">
                    <button
                      onClick={() => setOrderFilter('all')}
                      className={`px-3 py-1.5 uppercase font-bold tracking-wider transition-colors ${
                        orderFilter === 'all'
                          ? 'bg-chocolate text-ivory shadow-sm'
                          : 'bg-ivory-light border border-chocolate/20 text-espresso/70 hover:border-chocolate'
                      }`}
                    >
                      All ({orders.length})
                    </button>
                    <button
                      onClick={() => setOrderFilter('shipped')}
                      className={`px-3 py-1.5 uppercase font-bold tracking-wider transition-colors ${
                        orderFilter === 'shipped'
                          ? 'bg-chocolate text-ivory shadow-sm'
                          : 'bg-ivory-light border border-chocolate/20 text-espresso/70 hover:border-chocolate'
                      }`}
                    >
                      In Transit ({activeShipmentsCount})
                    </button>
                    <button
                      onClick={() => setOrderFilter('delivered')}
                      className={`px-3 py-1.5 uppercase font-bold tracking-wider transition-colors ${
                        orderFilter === 'delivered'
                          ? 'bg-chocolate text-ivory shadow-sm'
                          : 'bg-ivory-light border border-chocolate/20 text-espresso/70 hover:border-chocolate'
                      }`}
                    >
                      Delivered ({deliveredCount})
                    </button>
                  </div>
                </div>

                {filteredOrders.length === 0 ? (
                  <div className="py-16 text-center bg-ivory-light border border-chocolate/15 p-8">
                    <Package className="w-10 h-10 text-champagne-dark mx-auto mb-3" />
                    <h3 className="font-serif text-xl text-chocolate mb-1">No Orders Found</h3>
                    <p className="text-xs text-espresso/70 mb-5 max-w-sm mx-auto">
                      You have no orders in this category. Explore our anti-tarnish rings, waterproof necklaces, and earrings.
                    </p>
                    <Link to="/shop">
                      <Button variant="primary" size="sm">Explore Boutique</Button>
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {filteredOrders.map((order) => (
                      <div
                        key={order.orderId}
                        className="bg-ivory-light border border-chocolate/20 shadow-luxury overflow-hidden"
                      >
                        {/* Order Header Ribbon */}
                        <div className="p-4 sm:p-5 bg-ivory border-b border-chocolate/10 flex flex-wrap items-center justify-between gap-3 text-xs">
                          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                            <div>
                              <span className="text-[10px] uppercase font-bold tracking-wider text-espresso/60 block">
                                Order Reference
                              </span>
                              <span className="font-bold text-chocolate font-mono text-sm">
                                #{order.orderId}
                              </span>
                            </div>
                            <div>
                              <span className="text-[10px] uppercase font-bold tracking-wider text-espresso/60 block">
                                Date Placed
                              </span>
                              <span className="text-espresso/80 font-medium">
                                {new Date(order.createdAt).toLocaleDateString('en-IN', {
                                  day: 'numeric',
                                  month: 'short',
                                  year: 'numeric',
                                })}
                              </span>
                            </div>
                            <div>
                              <span className="text-[10px] uppercase font-bold tracking-wider text-espresso/60 block">
                                Total Amount
                              </span>
                              <span className="font-price font-bold text-chocolate text-sm">
                                {formatPrice(order.total)}
                              </span>
                            </div>
                            <div>
                              <span className="text-[10px] uppercase font-bold tracking-wider text-espresso/60 block">
                                Payment Method
                              </span>
                              <span className="text-espresso/80 font-medium">
                                {order.paymentMethod}
                              </span>
                            </div>
                          </div>

                          {/* Status Pill */}
                          <div>
                            {order.status === 'shipped' && (
                              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 border border-amber-300 text-amber-900 font-bold text-xs uppercase tracking-wider shadow-sm">
                                <Truck className="w-3.5 h-3.5 text-amber-700 animate-bounce" />
                                In Transit • {order.carrier}
                              </span>
                            )}
                            {order.status === 'delivered' && (
                              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 border border-emerald-300 text-emerald-900 font-bold text-xs uppercase tracking-wider shadow-sm">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                                Delivered & Verified
                              </span>
                            )}
                            {order.status === 'processing' && (
                              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 border border-blue-300 text-blue-900 font-bold text-xs uppercase tracking-wider shadow-sm">
                                <Sparkles className="w-3.5 h-3.5 text-blue-700" />
                                Atelier Vault QA
                              </span>
                            )}
                            {order.status === 'cancelled' && (
                              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-gray-100 border border-gray-300 text-gray-700 font-bold text-xs uppercase tracking-wider">
                                Cancelled
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Order Items */}
                        <div className="p-4 sm:p-5 divide-y divide-chocolate/10">
                          {order.items.map((item, idx) => (
                            <div key={idx} className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-4">
                              <div className="flex items-center gap-4">
                                <img
                                  src={item.image}
                                  alt={item.name}
                                  className="w-16 h-18 sm:w-18 sm:h-20 object-cover border border-chocolate/20 flex-shrink-0 shadow-sm"
                                />
                                <div>
                                  <h4 className="font-serif text-base text-chocolate font-medium">{item.name}</h4>
                                  <p className="text-xs text-espresso/70 mt-0.5">
                                    Variant: <strong className="text-chocolate font-medium">{item.selectedColor}</strong>
                                    {item.selectedSize && ` • ${item.selectedSize}`}
                                  </p>
                                  <p className="text-xs text-espresso/60 mt-0.5">
                                    Qty: {item.quantity} × <span className="font-price font-medium">{formatPrice(item.price)}</span>
                                  </p>
                                </div>
                              </div>

                              <div className="text-right">
                                <span className="font-price font-bold text-chocolate text-base block">
                                  {formatPrice(item.price * item.quantity)}
                                </span>
                                <span className="text-[11px] text-emerald-800 font-medium flex items-center justify-end gap-1 mt-0.5">
                                  <ShieldCheck className="w-3 h-3 text-emerald-700" /> Lifetime Color Guarantee
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Order Footer Actions */}
                        <div className="px-4 sm:px-5 py-3.5 bg-ivory/60 border-t border-chocolate/10 flex flex-wrap items-center justify-between gap-3 text-xs">
                          <div className="text-espresso/75">
                            <span className="font-medium text-chocolate">Destination:</span> {order.shippingAddress.addressLine1}, {order.shippingAddress.city}
                          </div>

                          <div className="flex items-center gap-2">
                            {order.status === 'shipped' && (
                              <button
                                onClick={() => setTrackingOrder(order)}
                                className="px-3.5 py-1.5 bg-chocolate text-ivory font-bold uppercase tracking-luxury hover:bg-chocolate-dark transition-colors flex items-center gap-1.5 shadow-sm"
                              >
                                <Truck className="w-3.5 h-3.5 text-champagne" />
                                <span>Track Shipment</span>
                              </button>
                            )}

                            <button
                              onClick={() => setInvoiceOrder(order)}
                              className="px-3 py-1.5 bg-ivory border border-chocolate/20 text-chocolate font-bold uppercase tracking-wider hover:border-chocolate transition-colors flex items-center gap-1.5"
                            >
                              <FileText className="w-3.5 h-3.5 text-champagne-dark" />
                              <span>View Invoice</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {/* ==================== TAB 2: ACCOUNT SETTINGS ==================== */}
            {activeTab === 'settings' && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                <div className="pb-2 border-b border-chocolate/10">
                  <h2 className="font-serif text-2xl text-chocolate font-normal">Account Settings & Security</h2>
                  <p className="text-xs text-espresso/70 mt-0.5">
                    Update personal dossier details, password credentials, and default address preferences.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                  {/* Card 1: Personal Dossier */}
                  <div className="bg-ivory-light border border-chocolate/20 p-6 sm:p-7 shadow-luxury space-y-5">
                    <div className="flex items-center justify-between pb-3 border-b border-chocolate/10">
                      <div>
                        <h3 className="font-serif text-lg text-chocolate font-medium">Personal Information</h3>
                        <p className="text-xs text-espresso/60">Primary identity on orders and shipping manifests.</p>
                      </div>
                      <User className="w-5 h-5 text-champagne-dark" />
                    </div>

                    {settingsProfileToast && (
                      <div className="p-3 bg-emerald-50 border border-emerald-300 text-xs text-emerald-800 flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 flex-shrink-0" />
                        <span>Profile details updated successfully.</span>
                      </div>
                    )}

                    <form onSubmit={handleSaveSettingsProfile} className="space-y-4 text-xs font-sans">
                      <div>
                        <label className="block uppercase font-bold text-espresso/70 mb-1">Full Name</label>
                        <input
                          type="text"
                          required
                          value={settingsName}
                          onChange={(e) => setSettingsName(e.target.value)}
                          placeholder="Barath"
                          className="w-full bg-ivory border border-chocolate/20 px-3.5 py-2.5 focus:outline-none focus:border-chocolate"
                        />
                      </div>

                      <div>
                        <label className="block uppercase font-bold text-espresso/70 mb-1">Contact Phone</label>
                        <input
                          type="tel"
                          required
                          value={settingsPhone}
                          onChange={(e) => setSettingsPhone(e.target.value)}
                          placeholder="+91 98765 43210"
                          className="w-full bg-ivory border border-chocolate/20 px-3.5 py-2.5 focus:outline-none focus:border-chocolate"
                        />
                      </div>

                      <div>
                        <label className="block uppercase font-bold text-espresso/70 mb-1">Account Email</label>
                        <div className="relative">
                          <input
                            type="email"
                            disabled
                            value={user?.email || ''}
                            className="w-full bg-ivory/50 border border-chocolate/10 px-3.5 py-2.5 text-espresso/60 cursor-not-allowed pr-20"
                          />
                          <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] uppercase font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 border border-emerald-300">
                            Verified
                          </span>
                        </div>
                        <p className="text-[11px] text-espresso/50 mt-1">Tied to your private jewellery purchase records.</p>
                      </div>

                      <div className="pt-2">
                        <Button variant="primary" size="sm" className="w-full justify-center">
                          <span>Save Profile Changes</span>
                        </Button>
                      </div>
                    </form>
                  </div>

                  {/* Card 2: Security & Password */}
                  <div className="bg-ivory-light border border-chocolate/20 p-6 sm:p-7 shadow-luxury space-y-5">
                    <div className="flex items-center justify-between pb-3 border-b border-chocolate/10">
                      <div>
                        <h3 className="font-serif text-lg text-chocolate font-medium">Update Password</h3>
                        <p className="text-xs text-espresso/60">Keep your saved addresses and acquisitions secure.</p>
                      </div>
                      <Lock className="w-5 h-5 text-champagne-dark" />
                    </div>

                    {passError && (
                      <div className="p-3 bg-red-50 border border-red-200 text-xs text-red-700">
                        {passError}
                      </div>
                    )}

                    {passSuccess && (
                      <div className="p-3 bg-emerald-50 border border-emerald-300 text-xs text-emerald-800 flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 flex-shrink-0" />
                        <span>{passSuccess}</span>
                      </div>
                    )}

                    <form onSubmit={handleUpdatePassword} className="space-y-4 text-xs font-sans">
                      <div>
                        <label className="block uppercase font-bold text-espresso/70 mb-1">Current Password</label>
                        <input
                          type="password"
                          required
                          value={currentPassword}
                          onChange={(e) => setCurrentPassword(e.target.value)}
                          placeholder="••••••••"
                          className="w-full bg-ivory border border-chocolate/20 px-3.5 py-2.5 focus:outline-none focus:border-chocolate"
                        />
                      </div>

                      <div>
                        <label className="block uppercase font-bold text-espresso/70 mb-1">New Password</label>
                        <input
                          type="password"
                          required
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          placeholder="Min 6 characters"
                          className="w-full bg-ivory border border-chocolate/20 px-3.5 py-2.5 focus:outline-none focus:border-chocolate"
                        />
                      </div>

                      <div>
                        <label className="block uppercase font-bold text-espresso/70 mb-1">Confirm New Password</label>
                        <input
                          type="password"
                          required
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          placeholder="••••••••"
                          className="w-full bg-ivory border border-chocolate/20 px-3.5 py-2.5 focus:outline-none focus:border-chocolate"
                        />
                      </div>

                      <div className="pt-2">
                        <Button variant="outline" size="sm" className="w-full justify-center">
                          <span>Update Security Password</span>
                        </Button>
                      </div>
                    </form>
                  </div>
                </div>

                {/* Account Session & Sign Out Card */}
                <div className="bg-ivory-light border border-chocolate/20 p-6 shadow-luxury flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-lg text-chocolate font-medium">Session & Sign Out</h3>
                    <p className="text-xs text-espresso/60 mt-0.5">
                      Safely conclude your boutique session. Your bag and wishlist will remain securely preserved.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowLogoutModal(true)}
                    className="px-4 py-2.5 bg-ivory border border-chocolate/25 hover:border-red-400 hover:text-red-700 text-xs uppercase font-bold tracking-luxury transition-colors flex items-center gap-2 self-start sm:self-auto shadow-sm text-chocolate"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out of Account</span>
                  </button>
                </div>
              </motion.div>
            )}

            {/* ==================== TAB 4: CURATED WISHLIST ==================== */}
            {activeTab === 'wishlist' && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-chocolate/10">
                  <div>
                    <h2 className="font-serif text-2xl text-chocolate font-normal">Curated Wishlist</h2>
                    <p className="text-xs text-espresso/70 mt-0.5">
                      Pieces saved for future acquisitions. Move them to your bag anytime.
                    </p>
                  </div>

                  <Link to="/wishlist">
                    <Button variant="outline" size="sm" className="gap-1.5 self-start sm:self-auto">
                      <span>Full Wishlist Page</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Button>
                  </Link>
                </div>

                {wishlistItems.length === 0 ? (
                  <div className="py-16 text-center bg-ivory-light border border-chocolate/15 p-8">
                    <Heart className="w-10 h-10 text-champagne-dark mx-auto mb-3" />
                    <h3 className="font-serif text-xl text-chocolate mb-1">Your Wishlist is Empty</h3>
                    <p className="text-xs text-espresso/70 mb-5 max-w-sm mx-auto">
                      Discover our anti-tarnish rings, waterproof necklaces, and sensitive ear hoops to save your favourites.
                    </p>
                    <Link to="/shop">
                      <Button variant="primary" size="sm">Explore Boutique</Button>
                    </Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {wishlistItems.map((item: Product) => (
                      <div
                        key={item.id}
                        className="bg-ivory-light border border-chocolate/15 shadow-luxury group flex flex-col justify-between"
                      >
                        <div className="relative overflow-hidden aspect-[4/5] bg-ivory">
                          <Link to={`/products/${item.slug}`}>
                            <img
                              src={item.images?.[0] || item.image}
                              alt={item.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          </Link>
                          <button
                            onClick={() => removeFromWishlist(item.id)}
                            aria-label="Remove from wishlist"
                            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-ivory/90 backdrop-blur-sm text-chocolate hover:text-red-700 flex items-center justify-center shadow-sm transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="p-4 flex-1 flex flex-col justify-between">
                          <div>
                            <span className="text-[10px] uppercase font-bold tracking-luxury text-champagne-dark">
                              {item.category}
                            </span>
                            <Link to={`/products/${item.slug}`}>
                              <h4 className="font-serif text-base text-chocolate hover:text-champagne-dark transition-colors line-clamp-1 mt-0.5">
                                {item.name}
                              </h4>
                            </Link>
                            <div className="flex items-baseline gap-2 mt-1">
                              <span className="font-price font-bold text-chocolate text-base">
                                {formatPrice(item.price)}
                              </span>
                              {item.originalPrice && (
                                <span className="font-price text-xs text-espresso/40 line-through">
                                  {formatPrice(item.originalPrice)}
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="pt-3 mt-3 border-t border-chocolate/10">
                            <Button
                              variant="primary"
                              size="sm"
                              className="w-full justify-center text-xs gap-1.5"
                              onClick={() => moveToCart(item)}
                            >
                              <ShoppingBag className="w-3.5 h-3.5" />
                              <span>Move to Bag</span>
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </main>
        </div>

        {/* ==================== MODAL: TRACK SHIPMENT ==================== */}
        <AnimatePresence>
          {trackingOrder && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setTrackingOrder(null)}
                className="fixed inset-0 bg-espresso/70 backdrop-blur-sm"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                className="relative w-full max-w-lg bg-ivory border border-champagne/40 shadow-luxury-lg p-6 sm:p-8 z-10 font-sans"
              >
                <button
                  onClick={() => setTrackingOrder(null)}
                  aria-label="Close modal"
                  className="absolute top-4 right-4 text-espresso/40 hover:text-chocolate p-1"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="flex items-center gap-2 text-xs uppercase tracking-luxury text-champagne-dark font-bold mb-1">
                  <Truck className="w-4 h-4" />
                  <span>BlueDart Air Luxury Express</span>
                </div>
                <h3 className="font-serif text-2xl text-chocolate font-normal">
                  Tracking Order #{trackingOrder.orderId}
                </h3>
                <p className="text-xs text-espresso/70 mt-1">
                  AWB Number: <strong className="font-mono text-chocolate">{trackingOrder.trackingNumber}</strong>
                </p>

                {/* Progress Timeline Stepper */}
                <div className="my-6 space-y-5 border-l-2 border-champagne ml-3 pl-5 relative text-xs">
                  <div className="relative">
                    <span className="absolute -left-[27px] top-0 w-3.5 h-3.5 rounded-full bg-champagne flex items-center justify-center ring-4 ring-ivory" />
                    <p className="font-bold text-chocolate uppercase tracking-wider">Order Placed & Atelier Reserved</p>
                    <p className="text-espresso/60 text-[11px] mt-0.5">
                      {new Date(trackingOrder.createdAt).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>

                  <div className="relative">
                    <span className="absolute -left-[27px] top-0 w-3.5 h-3.5 rounded-full bg-champagne flex items-center justify-center ring-4 ring-ivory" />
                    <p className="font-bold text-chocolate uppercase tracking-wider">PVD Gold Chamber QA & Monogram Packaging</p>
                    <p className="text-espresso/60 text-[11px] mt-0.5">
                      Pieces inspected under 10x magnification and packaged in velvet keepsake pouch.
                    </p>
                  </div>

                  <div className="relative">
                    <span className="absolute -left-[27px] top-0 w-3.5 h-3.5 rounded-full bg-emerald-600 animate-pulse flex items-center justify-center ring-4 ring-ivory" />
                    <p className="font-bold text-emerald-800 uppercase tracking-wider">
                      In Transit • Handed Over to BlueDart Air
                    </p>
                    <p className="text-espresso/70 text-[11px] mt-0.5">
                      Current Location: Mumbai Chhatrapati Shivaji Hub • Out for Delivery: <strong className="text-chocolate">{trackingOrder.estimatedDelivery}</strong>
                    </p>
                  </div>

                  <div className="relative opacity-60">
                    <span className="absolute -left-[27px] top-0 w-3.5 h-3.5 rounded-full bg-chocolate/20 flex items-center justify-center ring-4 ring-ivory" />
                    <p className="font-bold text-espresso/70 uppercase tracking-wider">Client Residence Delivery</p>
                    <p className="text-espresso/50 text-[11px] mt-0.5">
                      Signature delivery to {trackingOrder.shippingAddress.fullName}
                    </p>
                  </div>
                </div>

                <div className="bg-ivory-light border border-chocolate/10 p-3.5 text-xs text-espresso/80 mb-6">
                  <span className="font-bold text-chocolate block mb-1">Delivery Destination:</span>
                  {trackingOrder.shippingAddress.addressLine1}, {trackingOrder.shippingAddress.city},{' '}
                  {trackingOrder.shippingAddress.state} — {trackingOrder.shippingAddress.postalCode}
                  <br />
                  <span className="text-espresso/60">Contact: {trackingOrder.shippingAddress.phone}</span>
                </div>

                <Button
                  variant="primary"
                  size="md"
                  className="w-full justify-center"
                  onClick={() => setTrackingOrder(null)}
                >
                  Close Tracking Details
                </Button>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* ==================== MODAL: TAX INVOICE ==================== */}
        <AnimatePresence>
          {invoiceOrder && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setInvoiceOrder(null)}
                className="fixed inset-0 bg-espresso/70 backdrop-blur-sm"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                className="relative w-full max-w-2xl bg-ivory border border-champagne/40 shadow-luxury-lg p-6 sm:p-8 z-10 font-sans max-h-[90vh] overflow-y-auto"
              >
                <button
                  onClick={() => setInvoiceOrder(null)}
                  aria-label="Close modal"
                  className="absolute top-4 right-4 text-espresso/40 hover:text-chocolate p-1"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Printable Invoice Header */}
                <div className="flex items-start justify-between pb-6 border-b border-chocolate/20">
                  <div>
                    <h2 className="font-serif text-3xl text-chocolate font-normal">SHINY</h2>
                    <p className="text-[11px] uppercase tracking-luxury text-champagne-dark font-bold mt-0.5">
                      Anti-Tarnish Jewellery Atelier
                    </p>
                    <p className="text-[11px] text-espresso/60 mt-1">
                      108 Marine Drive, Penthouse 4, Mumbai, MH 400020
                      <br />
                      GSTIN: 27AABCS1429B1Z8 • contact@shinyjewellery.com
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs uppercase font-bold text-chocolate bg-champagne/20 px-2.5 py-1 border border-champagne/40 block mb-1">
                      Tax Invoice
                    </span>
                    <p className="text-xs text-espresso/80 font-mono font-bold">INV-{invoiceOrder.orderId}</p>
                    <p className="text-[11px] text-espresso/60">
                      {new Date(invoiceOrder.createdAt).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })}
                    </p>
                  </div>
                </div>

                {/* Bill To & Ship To */}
                <div className="grid grid-cols-2 gap-6 py-4 border-b border-chocolate/10 text-xs">
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-espresso/60 block">Billed & Shipped To:</span>
                    <strong className="text-chocolate font-medium">{invoiceOrder.shippingAddress.fullName}</strong>
                    <p className="text-espresso/70 mt-0.5">
                      {invoiceOrder.shippingAddress.addressLine1}
                      <br />
                      {invoiceOrder.shippingAddress.city}, {invoiceOrder.shippingAddress.state} — {invoiceOrder.shippingAddress.postalCode}
                      <br />
                      Phone: {invoiceOrder.shippingAddress.phone}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-espresso/60 block">Payment Mode:</span>
                    <strong className="text-chocolate font-medium">{invoiceOrder.paymentMethod}</strong>
                    <p className="text-emerald-800 font-bold mt-0.5">Status: Paid & Verified</p>
                  </div>
                </div>

                {/* Line Items Table */}
                <div className="py-4 border-b border-chocolate/10">
                  <table className="w-full text-left text-xs font-sans">
                    <thead>
                      <tr className="border-b border-chocolate/15 text-[10px] uppercase tracking-luxury text-espresso/60">
                        <th className="pb-2">Description</th>
                        <th className="pb-2 text-center">Qty</th>
                        <th className="pb-2 text-right">Unit Price</th>
                        <th className="pb-2 text-right">Amount</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-chocolate/10">
                      {invoiceOrder.items.map((it, idx) => (
                        <tr key={idx} className="py-2.5">
                          <td className="py-2.5 pr-2">
                            <span className="font-medium text-chocolate">{it.name}</span>
                            <span className="block text-[10px] text-espresso/60">
                              {it.selectedColor} • {it.selectedSize} (18K PVD Surgical Grade)
                            </span>
                          </td>
                          <td className="py-2.5 text-center">{it.quantity}</td>
                          <td className="py-2.5 text-right font-price">{formatPrice(it.price)}</td>
                          <td className="py-2.5 text-right font-price font-medium">{formatPrice(it.price * it.quantity)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Totals Breakdown */}
                <div className="pt-4 flex justify-end text-xs">
                  <div className="w-64 space-y-1.5 text-espresso/80">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span className="font-price font-medium">{formatPrice(invoiceOrder.subtotal)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Insured Express Shipping</span>
                      <span className="text-emerald-800 font-medium">Free</span>
                    </div>
                    {invoiceOrder.discount > 0 && (
                      <div className="flex justify-between text-emerald-800">
                        <span>Promotional Privilege</span>
                        <span className="font-price">- {formatPrice(invoiceOrder.discount)}</span>
                      </div>
                    )}
                    <div className="flex justify-between border-t border-chocolate/15 pt-2 font-serif text-base text-chocolate font-bold">
                      <span>Grand Total</span>
                      <span className="font-price">{formatPrice(invoiceOrder.total)}</span>
                    </div>
                  </div>
                </div>

                {/* Anti-Tarnish Lifetime Warranty Clause */}
                <div className="my-6 p-3.5 bg-champagne/15 border border-champagne/40 text-[11px] text-espresso/80 leading-relaxed">
                  <strong className="text-chocolate block font-bold mb-0.5">SHINY Lifetime Anti-Tarnish Assurance:</strong>
                  Every piece listed above carries our registered lifetime gold luster guarantee. Safe for showers, ocean water, perfumes, and daily wear without peeling or skin discoloration.
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    onClick={() => window.print()}
                    className="px-4 py-2 bg-ivory border border-chocolate/20 text-chocolate hover:border-chocolate font-bold text-xs uppercase tracking-luxury flex items-center gap-1.5 transition-colors"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Print Invoice</span>
                  </button>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => setInvoiceOrder(null)}
                  >
                    Close Invoice
                  </Button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* ==================== LOGOUT WARNING MODAL ==================== */}
        <AnimatePresence>
          {showLogoutModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowLogoutModal(false)}
                className="fixed inset-0 bg-espresso/75 backdrop-blur-sm"
              />

              <motion.div
                initial={{ scale: 0.95, opacity: 0, y: 8 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 8 }}
                className="relative bg-ivory border border-champagne/50 shadow-luxury max-w-md w-full p-6 sm:p-8 z-10 font-sans"
              >
                <button
                  onClick={() => setShowLogoutModal(false)}
                  className="absolute top-4 right-4 p-1.5 text-espresso/40 hover:text-chocolate transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="text-center">
                  <div className="w-14 h-14 mx-auto rounded-full bg-amber-50 border border-amber-200/80 flex items-center justify-center text-amber-700 mb-4 shadow-subtle">
                    <AlertTriangle className="w-7 h-7 text-amber-600" />
                  </div>

                  <span className="text-[10px] uppercase font-bold tracking-luxury text-amber-800 bg-amber-100/70 px-2.5 py-1 border border-amber-200">
                    Security Warning
                  </span>

                  <h3 className="font-serif text-2xl text-chocolate font-normal mt-3">
                    Sign Out of Your Account?
                  </h3>

                  <p className="text-xs sm:text-sm text-espresso/75 mt-2.5 leading-relaxed">
                    You are about to sign out of your SHINY boutique profile. Your active shopping bag and curated wishlist will remain securely preserved for your next visit.
                  </p>

                  <div className="mt-4 p-3 bg-ivory-light border border-chocolate/10 text-left text-xs text-espresso/75 space-y-1.5">
                    <div className="flex items-center gap-2 text-emerald-800 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>Shopping bag and wishlist items remain safely saved</span>
                    </div>
                    <div className="flex items-center gap-2 text-espresso/70">
                      <Lock className="w-3.5 h-3.5 text-champagne-dark shrink-0" />
                      <span>Requires your email & password to sign back in</span>
                    </div>
                  </div>

                  <div className="flex flex-col-reverse sm:flex-row items-center gap-3 mt-6">
                    <button
                      type="button"
                      onClick={() => setShowLogoutModal(false)}
                      className="w-full sm:w-1/2 py-2.5 px-4 bg-ivory border border-chocolate/20 text-chocolate text-xs uppercase font-bold tracking-luxury hover:bg-champagne/15 transition-colors"
                    >
                      Stay Signed In
                    </button>
                    <button
                      type="button"
                      onClick={handleConfirmLogout}
                      className="w-full sm:w-1/2 py-2.5 px-4 bg-red-700 hover:bg-red-800 text-white text-xs uppercase font-bold tracking-luxury transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Yes, Sign Out</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}

          {/* ==================== LOGOUT LOADING OVERLAY ANIMATION ==================== */}
          {isLoggingOut && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-espresso/85 backdrop-blur-md"
              />

              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="relative bg-ivory border border-champagne/50 p-8 max-w-sm w-full text-center shadow-luxury z-10 font-sans"
              >
                <div className="relative w-16 h-16 mx-auto mb-4">
                  {/* Concentric rotating luxury rings */}
                  <div className="w-16 h-16 rounded-full border-2 border-champagne/20 border-t-chocolate animate-spin" />
                  <div className="absolute inset-2 rounded-full border-2 border-chocolate/20 border-b-champagne-dark animate-spin [animation-direction:reverse] [animation-duration:1.5s]" />
                  <Sparkles className="w-6 h-6 text-champagne-dark absolute inset-0 m-auto animate-pulse" />
                </div>

                <span className="text-[10px] uppercase font-bold tracking-luxury text-champagne-dark">
                  SHINY Boutique
                </span>
                <h3 className="font-serif text-2xl text-chocolate font-normal mt-1 mb-1">
                  Signing Out
                </h3>
                <p className="text-xs text-espresso/70 leading-relaxed">
                  Safely saving your preferences and closing secure session...
                </p>

                <div className="w-32 h-1 bg-chocolate/10 mx-auto mt-5 overflow-hidden rounded-full">
                  <div className="w-full h-full bg-gradient-to-r from-champagne via-chocolate to-champagne animate-pulse" />
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
