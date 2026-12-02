import React, { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Sparkles, ArrowRight, CheckCircle2, Eye, EyeOff } from 'lucide-react'
import { api } from '../../services/api'
import { Button } from '../../components/common/Button'

interface PasswordFieldConfig {
  id: 'new' | 'confirm'
  label: string
  value: string
  onChange: (val: string) => void
  show: boolean
  onToggle: () => void
}

export const ResetPasswordPage: React.FC = () => {
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token') || ''

  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!token) {
      setError('Missing password reset token. Please request a new reset link.')
      return
    }
    if (newPassword.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    setIsLoading(true)
    try {
      const res = await api.post<{ success: boolean; message: string }>('/auth/reset-password', {
        token,
        newPassword,
      })
      setSuccessMessage(res.message || 'Your password has been reset successfully.')
    } catch (err: any) {
      setError(err.message || 'Unable to reset password. Your reset link may have expired.')
    } finally {
      setIsLoading(false)
    }
  }

  const passwordFields: PasswordFieldConfig[] = [
    {
      id: 'new',
      label: 'New Password',
      value: newPassword,
      onChange: setNewPassword,
      show: showNewPassword,
      onToggle: () => setShowNewPassword((prev) => !prev),
    },
    {
      id: 'confirm',
      label: 'Confirm New Password',
      value: confirmPassword,
      onChange: setConfirmPassword,
      show: showConfirmPassword,
      onToggle: () => setShowConfirmPassword((prev) => !prev),
    },
  ]

  return (
    <div className="min-h-[75vh] flex items-center justify-center py-8 sm:py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-md w-full bg-ivory-light border border-champagne/40 p-5 sm:p-8 shadow-luxury relative overflow-hidden">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-1.5 text-xs uppercase tracking-luxury text-champagne-dark font-bold mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>SHINY Privilege</span>
          </div>
          <h1 className="font-serif text-3xl text-chocolate font-normal">Reset Password</h1>
          <p className="text-xs sm:text-sm text-espresso/70 mt-1">
            Choose a strong new password for your SHINY account.
          </p>
        </div>

        {error && (
          <div className="mb-5 p-3 bg-red-50 border border-red-200 text-xs text-red-700">
            {error}
          </div>
        )}

        {successMessage ? (
          <div className="space-y-5">
            <div className="p-4 bg-emerald-50/70 border border-emerald-200 flex items-start gap-3 text-xs text-emerald-900">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 mt-0.5 shrink-0" />
              <div>
                <p className="font-bold uppercase tracking-wide">Password Updated</p>
                <p className="mt-1 leading-relaxed text-emerald-800">{successMessage}</p>
              </div>
            </div>

            <Link
              to="/login"
              className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-chocolate text-ivory text-xs uppercase tracking-wider font-medium hover:bg-espresso transition-colors"
            >
              <span>Sign In</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : !token ? (
          <div className="space-y-4 text-xs text-espresso/80 text-center">
            <p className="p-3 bg-red-50 border border-red-200 text-red-700">
              No reset token found in this link. Please request a new password reset link.
            </p>
            <Link
              to="/forgot-password"
              className="inline-flex items-center gap-1.5 font-bold text-chocolate hover:text-champagne-dark underline"
            >
              <span>Request Password Reset</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs font-sans">
            {passwordFields.map((field) => (
              <div key={field.id}>
                <label className="block uppercase font-bold text-espresso/70 mb-1">
                  {field.label}
                </label>
                <div className="relative">
                  <input
                    type={field.show ? 'text' : 'password'}
                    required
                    minLength={6}
                    value={field.value}
                    onChange={(e) => field.onChange(e.target.value)}
                    placeholder="At least 6 characters"
                    className="w-full bg-ivory border border-chocolate/20 pl-3.5 pr-10 py-2.5 focus:outline-none focus:border-chocolate"
                  />
                  <button
                    type="button"
                    onClick={field.onToggle}
                    aria-label={field.show ? `Hide ${field.label.toLowerCase()}` : `Show ${field.label.toLowerCase()}`}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-chocolate/60 hover:text-chocolate transition-colors"
                  >
                    {field.show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            ))}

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
                  <span>Updating Password...</span>
                </span>
              ) : (
                <span className="flex items-center gap-1.5">
                  <span>Reset Password</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </span>
              )}
            </Button>
          </form>
        )}

        <div className="mt-8 pt-6 border-t border-chocolate/10 text-center text-xs text-espresso/75">
          <Link to="/login" className="font-bold text-chocolate hover:text-champagne-dark underline">
            Return to Sign In
          </Link>
        </div>
      </div>
    </div>
  )
}
