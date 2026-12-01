import React, { useState } from 'react'
import { Sparkles, ArrowRight, Check } from 'lucide-react'
import { Button } from '../common/Button'

export const NewsletterVIP: React.FC = () => {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email.trim()) {
      setSubmitted(true)
      setTimeout(() => {
        setEmail('')
      }, 3000)
    }
  }

  return (
    <section className="py-20 sm:py-26 bg-ivory border-b border-chocolate/10 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        {/* Subtle Sparkle Icon */}
        <div className="w-14 h-14 rounded-full bg-chocolate/5 border border-champagne/40 flex items-center justify-center mx-auto mb-6 text-champagne-dark shadow-sm">
          <Sparkles className="w-7 h-7" />
        </div>

        <span className="font-sans text-xs sm:text-sm uppercase tracking-luxury text-champagne-dark font-bold">
          The Golden Circle
        </span>

        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-chocolate mt-2.5 mb-4 leading-tight">
          Enjoy 10% Off Your First Order <br />
          <span className="italic font-normal font-serif text-chocolate-dark">
            & Private Vault Drops.
          </span>
        </h2>

        <p className="font-sans text-sm sm:text-base text-espresso/80 max-w-xl mx-auto leading-relaxed mb-8 font-normal">
          Subscribe to receive curated styling guides, early access to limited edition drops, and our guarantee certificate.
        </p>

        {submitted ? (
          <div className="p-4 sm:p-5 bg-chocolate text-ivory max-w-md mx-auto flex items-center justify-center gap-2.5 border border-champagne shadow-luxury">
            <Check className="w-5 h-5 text-champagne" />
            <span className="font-sans text-sm uppercase tracking-wider font-bold">
              Welcome to The Golden Circle. Use code SHINY10 at checkout.
            </span>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address..."
              required
              className="flex-1 px-4 py-3.5 bg-ivory border-2 border-chocolate/30 text-chocolate placeholder:text-espresso/50 text-sm font-sans focus:outline-none focus:border-chocolate transition-colors"
            />
            <Button
              type="submit"
              variant="primary"
              size="md"
              icon={<ArrowRight className="w-4 h-4" />}
            >
              Join Atelier
            </Button>
          </form>
        )}

        <p className="text-xs text-espresso/60 font-sans tracking-wide mt-4">
          Unsubscribe anytime. We respect your privacy and will never share your personal details.
        </p>
      </div>
    </section>
  )
}
