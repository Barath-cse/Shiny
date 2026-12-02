import React, { useState, useEffect, useRef } from 'react'
import { NavLink, Link, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard,
  Gem,
  Tags,
  ShoppingBag,
  Boxes,
  Users,
  Settings,
  Bell,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  LogOut,
  Menu,
  X,
  ExternalLink,
  AlertTriangle,
  Clock,
} from 'lucide-react'
import { ShinyLogo } from '../components/common/ShinyLogo'
import { NotificationToastContainer } from '../components/common/NotificationToast'
import { useAuth } from '../context/AuthContext'
import { adminService, AdminNotifications } from '../services/adminService'
import { formatPrice } from '../utils/cn'

interface AdminLayoutProps {
  children?: React.ReactNode
}

const NAV_ITEMS = [
  { label: 'Dashboard', to: '/admin/dashboard', icon: LayoutDashboard },
  { label: 'Products', to: '/admin/products', icon: Gem },
  { label: 'Categories', to: '/admin/categories', icon: Tags },
  { label: 'Orders', to: '/admin/orders', icon: ShoppingBag },
  { label: 'Inventory', to: '/admin/inventory', icon: Boxes },
  { label: 'Customers', to: '/admin/customers', icon: Users },
  { label: 'Settings', to: '/admin/settings', icon: Settings },
]

const SEGMENT_LABELS: Record<string, string> = {
  admin: 'Admin',
  dashboard: 'Dashboard',
  products: 'Products',
  new: 'Add Product',
  edit: 'Edit Product',
  categories: 'Categories',
  orders: 'Orders',
  inventory: 'Inventory',
  customers: 'Customers',
  settings: 'Settings',
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  const { user, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  const [isCollapsed, setIsCollapsed] = useState(false)
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false)
  const [isNotifOpen, setIsNotifOpen] = useState(false)
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const [notifications, setNotifications] = useState<AdminNotifications>({
    pendingOrders: [],
    lowStockItems: [],
    totalCount: 0,
  })

  const notifRef = useRef<HTMLDivElement>(null)
  const profileRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let mounted = true
    adminService
      .getNotifications()
      .then((res) => {
        if (mounted) setNotifications(res)
      })
      .catch(() => {})
    return () => {
      mounted = false
    }
  }, [location.pathname])

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setIsNotifOpen(false)
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setIsProfileOpen(false)
      }
    }
    document.addEventListener('mousedown', handleOutside)
    return () => document.removeEventListener('mousedown', handleOutside)
  }, [])

  useEffect(() => {
    setIsMobileSidebarOpen(false)
  }, [location.pathname])

  const handleLogout = async () => {
    await logout()
    navigate('/admin/login', { replace: true })
  }

  // Build Breadcrumbs from pathname
  const pathSegments = location.pathname.split('/').filter(Boolean)
  const breadcrumbs = pathSegments.map((seg, idx) => {
    const href = '/' + pathSegments.slice(0, idx + 1).join('/')
    const isId = seg.length > 16 || /^[a-f0-9]{24}$/i.test(seg) || seg.startsWith('SHN-')
    const label = isId ? `#${seg.slice(-6).toUpperCase()}` : SEGMENT_LABELS[seg] || seg
    return { label, href: href === '/admin' ? '/admin/dashboard' : href, isLast: idx === pathSegments.length - 1 }
  })

  const renderSidebarContent = (mobile: boolean = false) => (
    <div className="flex flex-col h-full justify-between bg-espresso text-ivory select-none">
      <div>
        {/* Brand Header */}
        <div className="h-16 px-4 flex items-center justify-between border-b border-champagne/15">
          <Link to="/admin/dashboard" className="flex items-center gap-2.5 overflow-hidden">
            {!isCollapsed || mobile ? (
              <div className="flex flex-col">
                <ShinyLogo variant="light" size="sm" />
                <span className="text-[9px] uppercase font-bold tracking-[0.22em] text-champagne mt-0.5">
                  Admin Suite
                </span>
              </div>
            ) : (
              <div className="w-9 h-9 rounded bg-champagne/15 border border-champagne/40 flex items-center justify-center font-serif text-lg text-champagne mx-auto">
                S
              </div>
            )}
          </Link>

          {mobile ? (
            <button
              type="button"
              onClick={() => setIsMobileSidebarOpen(false)}
              className="p-1.5 text-ivory/70 hover:text-ivory"
              aria-label="Close sidebar"
            >
              <X className="w-5 h-5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setIsCollapsed((c) => !c)}
              className="hidden lg:flex p-1.5 rounded text-champagne/80 hover:text-ivory hover:bg-white/10 transition-colors"
              aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>
          )}
        </div>

        {/* Navigation Links */}
        <nav aria-label="Admin Navigation" className="p-3 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.to}
                to={item.to}
                title={isCollapsed && !mobile ? item.label : undefined}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded text-xs uppercase tracking-wider font-semibold transition-all ${
                    isActive
                      ? 'bg-chocolate text-ivory shadow-subtle border-l-2 border-champagne'
                      : 'text-ivory/70 hover:text-ivory hover:bg-white/5'
                  } ${isCollapsed && !mobile ? 'justify-center px-2' : ''}`
                }
              >
                <Icon className="w-4 h-4 text-champagne shrink-0" />
                {(!isCollapsed || mobile) && <span className="truncate">{item.label}</span>}
              </NavLink>
            )
          })}
        </nav>
      </div>

      {/* Bottom Storefront Link & Logout */}
      <div className="p-3 border-t border-champagne/15 space-y-1.5">
        <Link
          to="/"
          target="_blank"
          rel="noreferrer"
          title={isCollapsed && !mobile ? 'View Storefront' : undefined}
          className={`flex items-center gap-3 px-3 py-2 rounded text-xs uppercase tracking-wider font-semibold text-champagne/90 hover:text-ivory hover:bg-white/5 transition-colors ${
            isCollapsed && !mobile ? 'justify-center px-2' : ''
          }`}
        >
          <ExternalLink className="w-4 h-4 shrink-0" />
          {(!isCollapsed || mobile) && <span>Live Storefront</span>}
        </Link>

        <button
          type="button"
          onClick={handleLogout}
          title={isCollapsed && !mobile ? 'Sign Out' : undefined}
          className={`w-full flex items-center gap-3 px-3 py-2 rounded text-xs uppercase tracking-wider font-semibold text-red-300/90 hover:text-red-200 hover:bg-red-950/40 transition-colors ${
            isCollapsed && !mobile ? 'justify-center px-2' : ''
          }`}
        >
          <LogOut className="w-4 h-4 shrink-0" />
          {(!isCollapsed || mobile) && <span>Logout</span>}
        </button>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen flex bg-ivory text-espresso font-sans">
      {/* Desktop Collapsible Sidebar */}
      <aside
        className={`hidden lg:block sticky top-0 h-screen shrink-0 border-r border-champagne/20 transition-all duration-300 ${
          isCollapsed ? 'w-20' : 'w-64'
        }`}
      >
        {renderSidebarContent(false)}
      </aside>

      {/* Mobile Slide-Over Sidebar */}
      <AnimatePresence>
        {isMobileSidebarOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileSidebarOpen(false)}
              className="fixed inset-0 bg-espresso/60 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.25 }}
              className="fixed inset-y-0 left-0 w-64 z-10 shadow-luxury-lg"
            >
              {renderSidebarContent(true)}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Right Main Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Navigation Bar */}
        <header className="sticky top-0 z-30 h-16 bg-ivory-light/95 backdrop-blur-md border-b border-chocolate/15 px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setIsMobileSidebarOpen(true)}
              className="lg:hidden p-2 -ml-1 text-chocolate hover:bg-chocolate/5 rounded"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Breadcrumb Navigation */}
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs overflow-x-auto no-scrollbar">
              {breadcrumbs.map((crumb, idx) => (
                <React.Fragment key={crumb.href + idx}>
                  {idx > 0 && <span className="text-chocolate/35">/</span>}
                  {crumb.isLast ? (
                    <span className="font-bold text-chocolate uppercase tracking-wider truncate">
                      {crumb.label}
                    </span>
                  ) : (
                    <Link
                      to={crumb.href}
                      className="text-espresso/60 hover:text-chocolate uppercase tracking-wider font-medium whitespace-nowrap"
                    >
                      {crumb.label}
                    </Link>
                  )}
                </React.Fragment>
              ))}
            </nav>
          </div>

          {/* Right Controls: Notifications & Admin Profile */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Notification Bell Dropdown */}
            <div ref={notifRef} className="relative">
              <button
                type="button"
                onClick={() => setIsNotifOpen((o) => !o)}
                aria-label="Admin notifications"
                className="relative p-2 rounded-full text-chocolate hover:bg-chocolate/5 transition-colors"
              >
                <Bell className="w-5 h-5" />
                {notifications.totalCount > 0 && (
                  <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 bg-chocolate text-ivory text-[10px] font-bold rounded-full flex items-center justify-center">
                    {notifications.totalCount}
                  </span>
                )}
              </button>

              {isNotifOpen && (
                <div className="fixed inset-x-4 top-[4.25rem] sm:inset-auto sm:absolute sm:right-0 sm:top-auto sm:mt-2 sm:w-80 bg-ivory-light border border-chocolate/20 shadow-luxury-lg z-40 overflow-hidden">
                  <div className="px-4 py-3 border-b border-chocolate/10 flex items-center justify-between bg-ivory">
                    <span className="text-xs uppercase font-bold tracking-wider text-chocolate">
                      Atelier Alerts
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 bg-champagne/25 text-chocolate rounded-full">
                      {notifications.totalCount} active
                    </span>
                  </div>

                  <div className="max-h-80 overflow-y-auto divide-y divide-chocolate/10 text-xs">
                    {notifications.totalCount === 0 ? (
                      <p className="p-4 text-center text-espresso/60">
                        All orders &amp; stock levels look healthy.
                      </p>
                    ) : (
                      <>
                        {notifications.pendingOrders.map((ord) => (
                          <Link
                            key={ord.orderNumber}
                            to={`/admin/orders/${ord.id || ord._id || ord.orderNumber}`}
                            onClick={() => setIsNotifOpen(false)}
                            className="flex items-start gap-2.5 p-3 hover:bg-champagne/10 transition-colors"
                          >
                            <Clock className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                            <div className="min-w-0">
                              <p className="font-semibold text-chocolate truncate">
                                Pending Order #{ord.orderNumber}
                              </p>
                              <p className="text-espresso/65 text-[11px]">
                                {ord.customerName} • {formatPrice(ord.total)}
                              </p>
                            </div>
                          </Link>
                        ))}

                        {notifications.lowStockItems.map((item) => (
                          <Link
                            key={item.slug}
                            to="/admin/inventory"
                            onClick={() => setIsNotifOpen(false)}
                            className="flex items-start gap-2.5 p-3 hover:bg-champagne/10 transition-colors"
                          >
                            <AlertTriangle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
                            <div className="min-w-0">
                              <p className="font-semibold text-chocolate truncate">
                                Low Stock: {item.name}
                              </p>
                              <p className="text-red-700 text-[11px] font-medium">
                                {item.stock === 0 ? 'Out of stock' : `Only ${item.stock} remaining`}
                              </p>
                            </div>
                          </Link>
                        ))}
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Admin Profile Menu */}
            <div ref={profileRef} className="relative">
              <button
                type="button"
                onClick={() => setIsProfileOpen((o) => !o)}
                className="flex items-center gap-2 py-1.5 px-2.5 rounded border border-chocolate/15 bg-ivory hover:border-chocolate/40 transition-colors"
              >
                <div className="w-7 h-7 rounded-full bg-chocolate text-champagne font-serif text-sm flex items-center justify-center">
                  {user?.name?.charAt(0).toUpperCase() || 'A'}
                </div>
                <div className="hidden sm:block text-left">
                  <p className="text-xs font-bold text-chocolate leading-none">
                    {user?.name || 'Administrator'}
                  </p>
                  <p className="text-[10px] uppercase tracking-wider text-champagne-dark font-semibold mt-0.5">
                    Admin
                  </p>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-chocolate/60" />
              </button>

              {isProfileOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-ivory-light border border-chocolate/20 shadow-luxury-lg z-40 py-1.5 text-xs">
                  <div className="px-3.5 py-2 border-b border-chocolate/10">
                    <p className="font-bold text-chocolate truncate">{user?.name}</p>
                    <p className="text-[11px] text-espresso/60 truncate">{user?.email}</p>
                  </div>
                  <Link
                    to="/admin/settings"
                    onClick={() => setIsProfileOpen(false)}
                    className="flex items-center gap-2 px-3.5 py-2 text-chocolate hover:bg-champagne/15"
                  >
                    <Settings className="w-3.5 h-3.5 text-champagne-dark" />
                    <span>Admin Settings</span>
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-3.5 py-2 text-red-700 hover:bg-red-50 text-left"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Responsive Main Content */}
        <main className="flex-1 p-3.5 sm:p-6 lg:p-8 max-w-screen-2xl w-full mx-auto overflow-x-hidden">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            {children || <Outlet />}
          </motion.div>
        </main>
      </div>

      <NotificationToastContainer />
    </div>
  )
}
