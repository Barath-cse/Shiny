import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react'
import { api } from '../../services/api'
import { Button } from '../../components/common/Button'

interface ForgotPasswordResponse {
  success: boolean
  message: string
  data?: {
    resetToken?: string
  }
}

export const ForgotPasswordPage: React.FC = () => {
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null)
  const [devResetToken, setDevResetToken] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setSubmittedMessage(null)
    setDevResetToken(null)
    setIsLoading(true)

    try {
      const res = await api.post<ForgotPasswordResponse>('/auth/forgot-password', { email })
      setSubmittedMessage(
        res.message ||
          'If an active customer account exists for that email, password reset instructions are ready.'
      )
      if (res.data?.resetToken) {
        setDevResetToken(res.data.resetToken)
      }
    } catch (err: any) {
      setError(err.message || 'Unable to process password reset request.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-[75vh] flex items-center justify-center py-8 sm:py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-md w-full bg-ivory-light border border-champagne/40 p-5 sm:p-8 shadow-luxury relative overflow-hidden">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-1.5 text-xs uppercase tracking-luxury text-champagne-dark font-bold mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>SHINY Privilege</span>
          </div>
          <h1 className="font-serif text-3xl text-chocolate font-normal">Forgot Password</h1>
          <p className="text-xs sm:text-sm text-espresso/70 mt-1">
            Enter your email address to receive instructions to reset your password.
          </p>
        </div>

        {error && (
          <div className="mb-5 p-3 bg-red-50 border border-red-200 text-xs text-red-700">
            {error}
          </div>
        )}

        {submittedMessage ? (
          <div className="space-y-4">
            <div className="p-4 bg-emerald-50/70 border border-emerald-200 flex items-start gap-3 text-xs text-emerald-900">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 mt-0.5 shrink-0" />
              <div>
                <p className="font-bold uppercase tracking-wide">Request Received</p>
                <p className="mt-1 leading-relaxed text-emerald-800">{submittedMessage}</p>
              </div>
            </div>

            {devResetToken && (
              <div className="p-4 bg-champagne/15 border border-chocolate/20 text-xs text-chocolate space-y-2.5">
                <p className="font-bold uppercase tracking-wide">Local Password Reset Link</p>
                <p className="text-espresso/80 leading-relaxed">
                  Local environment detected. Continue directly with your one-time reset token (valid for 15 minutes):
                </p>
                <Link
                  to={`/reset-password?token=${encodeURIComponent(devResetToken)}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-chocolate text-ivory font-medium hover:bg-espresso transition-colors"
                >
                  <span>Reset Password Now</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                setSubmittedMessage(null)
                setDevResetToken(null)
                setEmail('')
              }}
              className="text-xs text-chocolate hover:text-champagne-dark underline font-medium"
            >
              Try another email address
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs font-sans">
            <div>
              <label className="block uppercase font-bold text-espresso/70 mb-1">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="concierge@shinyjewellery.com"
                className="w-full bg-ivory border border-chocolate/20 px-3.5 py-2.5 focus:outline-none focus:border-chocolate"
              />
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
                  <span>Sending Instructions...</span>
                </span>
              ) : (
                <span className="flex items-center gap-1.5">
                  <span>Send Reset Instructions</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </span>
              )}
            </Button>
          </form>
        )}

        <div className="mt-8 pt-6 border-t border-chocolate/10 text-center text-xs text-espresso/75">
          <span>Remembered your password? </span>
          <Link to="/login" className="font-bold text-chocolate hover:text-champagne-dark underline">
            Sign In
          </Link>
        </div>
      </div>
    </div>
  )
}
