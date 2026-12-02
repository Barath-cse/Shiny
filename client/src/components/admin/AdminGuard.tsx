import React from 'react'
import { Navigate, Link, useLocation } from 'react-router-dom'
import { Loader2, ShieldAlert, ArrowLeft } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

interface AdminGuardProps {
  children: React.ReactNode
}

export const AdminGuard: React.FC<AdminGuardProps> = ({ children }) => {
  const { isAuthenticated, isAdmin, isInitializing, logout } = useAuth()
  const location = useLocation()

  if (isInitializing) {
    return (
      <div className="min-h-screen bg-ivory flex flex-col items-center justify-center p-6 text-center font-sans">
        <Loader2 className="w-8 h-8 animate-spin text-chocolate mb-3" />
        <p className="text-xs uppercase tracking-luxury text-espresso/60 font-bold">
          Verifying Administrator Session...
        </p>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to={`/admin/login?redirect=${encodeURIComponent(location.pathname)}`} replace />
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-ivory flex items-center justify-center p-6 font-sans">
        <div className="max-w-md w-full bg-ivory-light border border-chocolate/20 p-8 shadow-luxury text-center space-y-4">
          <div className="w-14 h-14 mx-auto rounded-full bg-red-50 border border-red-200 flex items-center justify-center text-red-700">
            <ShieldAlert className="w-7 h-7" />
          </div>
          <span className="text-[10px] uppercase tracking-luxury font-bold text-red-700 block">
            403 • Access Restricted
          </span>
          <h1 className="font-serif text-2xl text-chocolate font-normal">
            Administrator Privileges Required
          </h1>
          <p className="text-xs text-espresso/75 leading-relaxed">
            Your signed-in account does not hold administrator authorization. Public customer accounts cannot access the SHINY management portal.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-chocolate text-ivory text-xs uppercase font-bold tracking-wider hover:bg-chocolate-dark transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to Storefront</span>
            </Link>
            <button
              type="button"
              onClick={async () => {
                await logout()
              }}
              className="px-4 py-2.5 border border-chocolate/25 text-chocolate text-xs uppercase font-bold tracking-wider hover:border-chocolate transition-colors"
            >
              Switch Account
            </button>
          </div>
        </div>
      </div>
    )
  }

  return <>{children}</>
}
