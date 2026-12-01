import React from 'react'
import { Link, Outlet } from 'react-router-dom'
import { ShieldCheck, Package, ShoppingBag, Users, Sparkles, ArrowLeft } from 'lucide-react'
import { ShinyLogo } from '../components/common/ShinyLogo'
import { NotificationToastContainer } from '../components/common/NotificationToast'

interface AdminLayoutProps {
  children?: React.ReactNode
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-ivory text-espresso font-sans">
      <aside className="w-full md:w-64 bg-espresso text-ivory flex flex-col justify-between p-6 border-r border-champagne/20">
        <div>
          <div className="pb-6 mb-6 border-b border-white/10">
            <ShinyLogo variant="light" size="sm" />
            <span className="inline-block mt-2 px-2 py-0.5 bg-champagne text-espresso text-[10px] font-bold uppercase tracking-luxury">
              Management Portal
            </span>
          </div>

          <nav className="space-y-1.5 text-sm font-sans">
            <Link
              to="/admin"
              className="flex items-center gap-3 px-3 py-2.5 bg-white/10 text-ivory font-medium hover:bg-white/15 transition-colors"
            >
              <Package className="w-4 h-4 text-champagne" />
              <span>Overview</span>
            </Link>
            <Link
              to="/admin"
              className="flex items-center gap-3 px-3 py-2.5 text-ivory/70 hover:text-ivory hover:bg-white/5 transition-colors"
            >
              <Sparkles className="w-4 h-4 text-champagne" />
              <span>Catalogue Products</span>
            </Link>
            <Link
              to="/admin"
              className="flex items-center gap-3 px-3 py-2.5 text-ivory/70 hover:text-ivory hover:bg-white/5 transition-colors"
            >
              <ShoppingBag className="w-4 h-4 text-champagne" />
              <span>Orders & Fulfillment</span>
            </Link>
            <Link
              to="/admin"
              className="flex items-center gap-3 px-3 py-2.5 text-ivory/70 hover:text-ivory hover:bg-white/5 transition-colors"
            >
              <Users className="w-4 h-4 text-champagne" />
              <span>Customer Accounts</span>
            </Link>
          </nav>
        </div>

        <div className="pt-6 border-t border-white/10">
          <Link
            to="/"
            className="flex items-center gap-2 text-xs uppercase font-bold tracking-luxury text-champagne hover:text-ivory transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Boutique</span>
          </Link>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <header className="h-16 bg-ivory-light border-b border-chocolate/15 px-6 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs uppercase tracking-luxury text-champagne-dark font-bold">
            <ShieldCheck className="w-4 h-4" />
            <span>SHINY Administration Workspace</span>
          </div>
          <span className="text-xs text-espresso/60">Stage 4 Backend Integration Ready</span>
        </header>

        <main className="flex-1 p-6 sm:p-8">
          {children || <Outlet />}
        </main>
      </div>

      <NotificationToastContainer />
    </div>
  )
}
