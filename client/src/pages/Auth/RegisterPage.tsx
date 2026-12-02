import React, { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { Sparkles, ArrowRight, Eye, EyeOff } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { Button } from '../../components/common/Button'

export const RegisterPage: React.FC = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const { register } = useAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const redirect = searchParams.get('redirect') || '/account'

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setIsLoading(true)

    await new Promise((resolve) => setTimeout(resolve, 950))

    const res = await register(name, email, password)
    if (res.success) {
      navigate(redirect, { replace: true })
    } else {
      setIsLoading(false)
      setError(res.error || 'Registration failed.')
    }
  }

  return (
    <div className="min-h-[75vh] flex items-center justify-center py-8 sm:py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-md w-full bg-ivory-light border border-champagne/40 p-5 sm:p-8 shadow-luxury relative overflow-hidden">
        {/* Luxury Registration Loading Overlay */}
        {isLoading && (
          <div className="absolute inset-0 bg-ivory/90 backdrop-blur-sm z-20 flex flex-col items-center justify-center p-6 text-center">
            <div className="relative w-16 h-16 mb-4">
              <div className="w-16 h-16 rounded-full border-2 border-champagne/30 border-t-chocolate animate-spin" />
              <div className="absolute inset-2 rounded-full border-2 border-chocolate/20 border-b-champagne animate-spin [animation-direction:reverse] [animation-duration:1.5s]" />
              <Sparkles className="w-6 h-6 text-champagne-dark absolute inset-0 m-auto animate-pulse" />
            </div>
            <span className="text-[10px] uppercase font-bold tracking-luxury text-champagne-dark">
              SHINY Atelier
            </span>
            <h3 className="font-serif text-2xl text-chocolate font-normal mt-1 mb-1">
              Creating Account
            </h3>
            <p className="text-xs text-espresso/70">
              Enrolling your private anti-tarnish client privileges...
            </p>
            <div className="w-28 h-1 bg-chocolate/10 mx-auto mt-4 overflow-hidden rounded-full">
              <div className="w-full h-full bg-gradient-to-r from-champagne via-chocolate to-champagne animate-pulse" />
            </div>
          </div>
        )}

        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-1.5 text-xs uppercase tracking-luxury text-champagne-dark font-bold mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Join the Inner Circle</span>
          </div>
          <h1 className="font-serif text-3xl text-chocolate font-normal">Create Account</h1>
          <p className="text-xs sm:text-sm text-espresso/70 mt-1">
            Enjoy 15% off your first anti-tarnish acquisition with code WELCOME15.
          </p>
        </div>

        {redirect === '/checkout' && (
          <div className="mb-6 p-4 bg-champagne/15 border border-chocolate/20 flex items-start gap-3 text-xs text-chocolate">
            <Sparkles className="w-4 h-4 text-champagne-dark mt-0.5 shrink-0" />
            <div>
              <p className="font-bold text-xs uppercase tracking-wide text-chocolate">Create Account to Complete Checkout</p>
              <p className="text-espresso/80 text-xs mt-0.5 leading-relaxed">
                Register in seconds to complete your luxury jewellery order. Your shopping bag items are saved and ready.
              </p>
            </div>
          </div>
        )}

        {error && (
          <div className="mb-5 p-3 bg-red-50 border border-red-200 text-xs text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 text-xs font-sans">
          <div>
            <label className="block uppercase font-bold text-espresso/70 mb-1">Full Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Lady Margaret"
              className="w-full bg-ivory border border-chocolate/20 px-3.5 py-2.5 focus:outline-none focus:border-chocolate"
            />
          </div>

          <div>
            <label className="block uppercase font-bold text-espresso/70 mb-1">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="margaret@domain.com"
              className="w-full bg-ivory border border-chocolate/20 px-3.5 py-2.5 focus:outline-none focus:border-chocolate"
            />
          </div>

          <div>
            <label className="block uppercase font-bold text-espresso/70 mb-1">Create Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-ivory border border-chocolate/20 pl-3.5 pr-10 py-2.5 focus:outline-none focus:border-chocolate"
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

          <Button
            type="submit"
            variant="primary"
            size="md"
            disabled={isLoading}
            className="w-full justify-center mt-3 disabled:opacity-75"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 border-2 border-ivory/30 border-t-ivory rounded-full animate-spin" />
                <span>Creating Account...</span>
              </span>
            ) : (
              <span className="flex items-center gap-1.5">
                <span>Create Account</span>
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </span>
            )}
          </Button>
        </form>

        <div className="mt-8 pt-6 border-t border-chocolate/10 text-center text-xs text-espresso/75">
          <span>Already registered? </span>
          <Link
            to={redirect !== '/account' ? `/login?redirect=${encodeURIComponent(redirect)}` : '/login'}
            className="font-bold text-chocolate hover:text-champagne-dark underline"
          >
            Sign In
          </Link>
        </div>
      </div>
    </div>
  )
}

