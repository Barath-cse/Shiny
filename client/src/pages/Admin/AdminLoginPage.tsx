import React, { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { ShieldCheck, Lock, Mail, ArrowRight, ArrowLeft, AlertCircle, Eye, EyeOff } from 'lucide-react'
import { ShinyLogo } from '../../components/common/ShinyLogo'
import { useAuth } from '../../context/AuthContext'

export const AdminLoginPage: React.FC = () => {
  const { login, logout, isAuthenticated, isAdmin } = useAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const redirect = searchParams.get('redirect') || '/admin/dashboard'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (isAuthenticated && isAdmin) {
    return (
      <div className="min-h-screen bg-ivory flex items-center justify-center p-6 font-sans">
        <div className="max-w-md w-full bg-ivory-light border border-champagne/40 p-8 shadow-luxury text-center space-y-4">
          <ShieldCheck className="w-10 h-10 text-emerald-700 mx-auto" />
          <h1 className="font-serif text-2xl text-chocolate">Active Administrator Session</h1>
          <p className="text-xs text-espresso/75">
            You are already signed in with administrator privileges.
          </p>
          <div className="flex flex-col gap-2 pt-2">
            <button
              type="button"
              onClick={() => navigate('/admin/dashboard')}
              className="w-full py-3 bg-chocolate text-ivory text-xs uppercase font-bold tracking-luxury hover:bg-chocolate-dark transition-colors"
            >
              Open Admin Dashboard
            </button>
            <button
              type="button"
              onClick={() => logout()}
              className="w-full py-2.5 border border-chocolate/25 text-chocolate text-xs uppercase font-bold tracking-wider"
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setIsSubmitting(true)

    const res = await login(email.trim(), password)
    if (!res.success || !res.user) {
      setIsSubmitting(false)
      setError(res.error || 'Authentication failed.')
      return
    }

    if (res.user.role !== 'admin') {
      await logout()
      setIsSubmitting(false)
      setError('Access denied: This account does not have administrator privileges.')
      return
    }

    navigate(redirect.startsWith('/admin') ? redirect : '/admin/dashboard', { replace: true })
  }

  return (
    <div className="min-h-screen bg-espresso flex items-center justify-center p-4 sm:p-6 font-sans">
      <div className="max-w-md w-full bg-ivory border border-champagne/40 p-6 sm:p-8 shadow-luxury-lg relative overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-champagne via-chocolate to-champagne" />

        <div className="text-center mb-7">
          <div className="flex justify-center mb-2">
            <ShinyLogo size="md" showTagline />
          </div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-chocolate/10 text-chocolate text-[10px] uppercase font-bold tracking-luxury mt-2">
            <ShieldCheck className="w-3.5 h-3.5 text-champagne-dark" />
            Administrator Portal
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl text-chocolate font-normal mt-3">
            Admin Sign In
          </h1>
          <p className="text-xs text-espresso/65 mt-1">
            Restricted access for authorized SHINY store administrators.
          </p>
        </div>

        {error && (
          <div className="mb-5 p-3 bg-red-50 border border-red-200 text-xs text-red-800 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-700" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block uppercase font-bold text-espresso/75 tracking-wider mb-1.5">
              Administrator Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-chocolate/45 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@yourdomain.com"
                autoComplete="email"
                className="w-full pl-9 pr-3.5 py-2.5 bg-ivory-light border border-chocolate/20 text-chocolate focus:outline-none focus:border-chocolate"
              />
            </div>
          </div>

          <div>
            <label className="block uppercase font-bold text-espresso/75 tracking-wider mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-chocolate/45 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                autoComplete="current-password"
                className="w-full pl-9 pr-10 py-2.5 bg-ivory-light border border-chocolate/20 text-chocolate focus:outline-none focus:border-chocolate"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-chocolate/60 hover:text-chocolate transition-colors"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 bg-chocolate hover:bg-chocolate-dark text-ivory uppercase text-xs font-bold tracking-luxury flex items-center justify-center gap-2 transition-colors disabled:opacity-70 shadow-subtle"
          >
            {isSubmitting ? (
              <span>Verifying Credentials...</span>
            ) : (
              <>
                <span>Sign In to Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-chocolate/10 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs text-espresso/65 hover:text-chocolate font-semibold"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to SHINY Storefront</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
