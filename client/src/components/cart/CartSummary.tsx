import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ShieldCheck,
  Truck,
  RotateCcw,
  Sparkles,
  ArrowRight,
  Gift,
  Tag,
  X,
  CheckCircle2,
} from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'
import { formatPrice } from '../../utils/cn'
import { Button } from '../common/Button'

interface CartSummaryProps {
  onContinueShopping?: () => void
  showCheckoutModal?: boolean
}

export const CartSummary: React.FC<CartSummaryProps> = ({ onContinueShopping }) => {
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()
  const {
    items,
    subtotal,
    shipping,
    discount,
    appliedPromo,
    applyPromoCode,
    removePromoCode,
    total,
    remainingForFreeShipping,
    freeShippingThreshold,
  } = useCart()

  const [promoInput, setPromoInput] = useState('')
  const [promoError, setPromoError] = useState<string | null>(null)
  const [promoSuccess, setPromoSuccess] = useState<string | null>(null)

  const shippingProgress = Math.min(
    100,
    (subtotal / freeShippingThreshold) * 100
  )

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault()
    if (!promoInput.trim()) return

    const result = applyPromoCode(promoInput)
    if (result.success) {
      setPromoSuccess(result.message)
      setPromoError(null)
      setPromoInput('')
    } else {
      setPromoError(result.message)
      setPromoSuccess(null)
    }
  }

  return (
    <div className="bg-ivory-light border border-chocolate/20 p-6 sm:p-7 shadow-luxury relative font-sans">
      <h2 className="font-serif text-2xl text-chocolate font-normal tracking-wide mb-5 pb-4 border-b border-chocolate/15">
        Order Summary
      </h2>

      {/* Free Shipping Progress Indicator */}
      <div className="mb-6 p-4 bg-ivory border border-champagne/30 space-y-2">
        <div className="flex items-center justify-between text-xs sm:text-sm">
          <span className="text-chocolate font-medium">
            {remainingForFreeShipping === 0 ? (
              <span className="text-emerald-800 font-bold flex items-center gap-1.5">
                <Truck className="w-4 h-4" /> Complimentary Express Delivery Unlocked!
              </span>
            ) : (
              <>
                Add <strong className="font-price font-normal text-sm sm:text-base text-chocolate">{formatPrice(remainingForFreeShipping)}</strong> more for Free Shipping
              </>
            )}
          </span>
          <span className="text-espresso/60 font-bold text-xs">
            {Math.round(shippingProgress)}%
          </span>
        </div>
        <div className="w-full h-1.5 bg-chocolate/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-champagne transition-all duration-500 ease-out"
            style={{ width: `${shippingProgress}%` }}
          />
        </div>
      </div>

      {/* Line item amounts */}
      <div className="space-y-3.5 text-sm text-espresso/80 pb-5 border-b border-chocolate/15">
        <div className="flex justify-between items-center">
          <span>Bag Subtotal</span>
          <span className="font-price text-base text-chocolate font-medium">
            {formatPrice(subtotal)}
          </span>
        </div>

        <div className="flex justify-between items-center">
          <span className="flex items-center gap-1.5">
            <span>Estimated Shipping</span>
            {shipping === 0 && (
              <span className="text-[10px] uppercase font-bold tracking-wider bg-emerald-100 text-emerald-800 px-1.5 py-0.5">
                Free
              </span>
            )}
          </span>
          <span className="font-price text-base text-chocolate font-medium">
            {shipping === 0 ? '₹0' : formatPrice(shipping)}
          </span>
        </div>

        {/* Promo discount row */}
        {discount > 0 && (
          <div className="flex justify-between items-center text-emerald-800 font-medium">
            <span className="flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5" />
              <span>Promo ({appliedPromo?.code})</span>
            </span>
            <span className="font-price text-base">- {formatPrice(discount)}</span>
          </div>
        )}

        <div className="flex justify-between items-center text-xs text-espresso/60">
          <span>GST / Luxury Packaging</span>
          <span className="text-emerald-700 font-medium">Complimentary</span>
        </div>
      </div>

      {/* Promo Code Input */}
      <div className="py-5 border-b border-chocolate/15">
        {appliedPromo ? (
          <div className="flex items-center justify-between bg-champagne/20 border border-champagne/40 px-3.5 py-2.5">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-chocolate" />
              <div>
                <p className="text-xs font-bold text-chocolate uppercase tracking-wider">
                  {appliedPromo.code} Applied
                </p>
                <p className="text-[11px] text-espresso/70">{appliedPromo.description}</p>
              </div>
            </div>
            <button
              onClick={removePromoCode}
              aria-label="Remove promo code"
              className="text-espresso/50 hover:text-red-700 p-1 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <form onSubmit={handleApplyPromo} className="space-y-2">
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="PROMO CODE (e.g. SHINY10)"
                value={promoInput}
                onChange={(e) => {
                  setPromoInput(e.target.value.toUpperCase())
                  setPromoError(null)
                  setPromoSuccess(null)
                }}
                className="flex-1 bg-ivory border border-chocolate/20 px-3.5 py-2 text-xs uppercase tracking-wider font-sans focus:outline-none focus:border-chocolate placeholder:normal-case placeholder:tracking-normal placeholder:text-espresso/40"
              />
              <button
                type="submit"
                disabled={!promoInput.trim()}
                className="px-4 py-2 bg-chocolate text-ivory text-xs uppercase tracking-luxury font-bold hover:bg-chocolate-dark disabled:opacity-50 transition-colors"
              >
                Apply
              </button>
            </div>
            {promoError && (
              <p className="text-xs text-red-600 font-sans">{promoError}</p>
            )}
            {promoSuccess && (
              <p className="text-xs text-emerald-700 font-sans flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> {promoSuccess}
              </p>
            )}
            <div className="flex items-center gap-2 text-[11px] text-espresso/60 pt-1">
              <span>Try codes:</span>
              <button
                type="button"
                onClick={() => setPromoInput('SHINY10')}
                className="underline hover:text-chocolate font-bold"
              >
                SHINY10
              </button>
              <span>•</span>
              <button
                type="button"
                onClick={() => setPromoInput('WELCOME15')}
                className="underline hover:text-chocolate font-bold"
              >
                WELCOME15
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Estimated Total */}
      <div className="py-5 border-b border-chocolate/15 flex justify-between items-baseline">
        <div>
          <span className="font-serif text-xl sm:text-2xl text-chocolate font-normal">
            Estimated Total
          </span>
          <span className="block text-xs text-espresso/60 mt-0.5">
            Includes all applicable taxes
          </span>
        </div>
        <span className="font-price text-2xl sm:text-3xl text-chocolate font-semibold">
          {formatPrice(total)}
        </span>
      </div>

      {/* Signature Packaging Highlight */}
      <div className="my-5 p-3.5 bg-ivory border border-chocolate/10 flex items-start gap-3">
        <Gift className="w-5 h-5 text-champagne-dark flex-shrink-0 mt-0.5" />
        <div className="text-xs text-espresso/80 leading-relaxed">
          <strong className="text-chocolate font-medium block">Signature Luxury Unboxing</strong>
          Every piece is packaged in a SHINY monogram velvet travel pouch, accompanied by an authenticity card and micro-buffing cloth.
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3">
        <Button
          variant="primary"
          size="lg"
          className="w-full justify-center group"
          disabled={items.length === 0}
          onClick={() => {
            if (items.length === 0) return
            if (isAuthenticated) {
              navigate('/checkout')
            } else {
              navigate('/login?redirect=/checkout')
            }
          }}
        >
          <span>Proceed to Checkout</span>
          <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
        </Button>

        {onContinueShopping ? (
          <button
            onClick={onContinueShopping}
            className="w-full py-2.5 text-center text-xs font-sans uppercase tracking-luxury text-chocolate/80 hover:text-chocolate font-bold transition-colors"
          >
            ← Continue Browsing
          </button>
        ) : (
          <Link
            to="/shop"
            className="block w-full py-2.5 text-center text-xs font-sans uppercase tracking-luxury text-chocolate/80 hover:text-chocolate font-bold transition-colors"
          >
            ← Continue Browsing
          </Link>
        )}
      </div>

      {/* Assurance Icons */}
      <div className="mt-6 pt-5 border-t border-chocolate/10 grid grid-cols-3 gap-2 text-center text-[10px] sm:text-xs text-espresso/70">
        <div className="flex flex-col items-center gap-1">
          <ShieldCheck className="w-4 h-4 text-champagne-dark" />
          <span>100% Anti-Tarnish</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <Truck className="w-4 h-4 text-champagne-dark" />
          <span>Insured Transit</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <RotateCcw className="w-4 h-4 text-champagne-dark" />
          <span>7-Day Returns</span>
        </div>
      </div>
    </div>
  )
}
