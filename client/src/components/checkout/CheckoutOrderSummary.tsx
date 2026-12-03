import React, { useState } from 'react'
import {
  ShoppingBag,
  ChevronDown,
  Tag,
  X,
  ShieldCheck,
  Truck,
} from 'lucide-react'
import { CartItem, PromoCode } from '../../types'
import { formatPrice } from '../../utils/cn'

interface CheckoutOrderSummaryProps {
  items: CartItem[]
  subtotal: number
  shipping: number
  discount: number
  total: number
  appliedPromo: PromoCode | null
  onApplyPromo: (code: string) => { success: boolean; message: string }
  onRemovePromo: () => void
  isMobileCollapsible?: boolean
}

export const CheckoutOrderSummary: React.FC<CheckoutOrderSummaryProps> = ({
  items,
  subtotal,
  shipping,
  discount,
  total,
  appliedPromo,
  onApplyPromo,
  onRemovePromo,
  isMobileCollapsible = false,
}) => {
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const [promoInput, setPromoInput] = useState('')
  const [promoMessage, setPromoMessage] = useState<{ text: string; isError: boolean } | null>(null)

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault()
    if (!promoInput.trim()) return

    const res = onApplyPromo(promoInput.trim())
    setPromoMessage({ text: res.message, isError: !res.success })
    if (res.success) {
      setPromoInput('')
    }
  }

  // Common inner content rendered inside both desktop sticky panel and mobile collapsible
  const summaryContent = (
    <div className="space-y-4 font-sans text-xs">
      {/* Product Items List */}
      <div className="divide-y divide-chocolate/10 max-h-72 overflow-y-auto pr-1 scrollbar-thin">
        {items.map((item) => {
          const mainImg = item.product.images?.[0] || item.product.image || ''
          const itemKey = `${item.product.id}-${item.selectedSize || 'default'}-${item.selectedColor || 'gold'}`
          const lineTotal = item.product.price * item.quantity

          return (
            <div key={itemKey} className="py-3.5 flex items-start gap-3.5 first:pt-0">
              {/* Product Thumbnail with Qty Badge */}
              <div className="relative shrink-0">
                <div className="w-14 h-16 bg-ivory border border-chocolate/15 overflow-hidden">
                  <img
                    src={mainImg}
                    alt={item.product.name}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-chocolate text-ivory text-[10px] font-bold flex items-center justify-center font-sans shadow-2xs">
                  {item.quantity}
                </span>
              </div>

              {/* Product Information */}
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-chocolate text-xs line-clamp-1 leading-snug">
                  {item.product.name}
                </h4>
                <div className="text-[11px] text-espresso/60 flex items-center gap-1.5 mt-0.5">
                  {item.selectedSize && <span>{item.selectedSize}</span>}
                  {item.selectedSize && item.selectedColor && <span>•</span>}
                  {item.selectedColor && <span>{item.selectedColor}</span>}
                </div>
                <div className="mt-1 font-price text-chocolate font-bold text-xs">
                  {formatPrice(lineTotal)}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Promotional Voucher Input */}
      <div className="pt-2 border-t border-chocolate/10">
        {appliedPromo ? (
          <div className="p-2.5 bg-champagne/15 border border-chocolate/20 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2 text-chocolate font-bold">
              <Tag className="w-3.5 h-3.5 text-champagne-dark" />
              <span>{appliedPromo.code}</span>
              <span className="text-[10px] font-normal text-espresso/70">
                ({appliedPromo.description})
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                onRemovePromo()
                setPromoMessage(null)
              }}
              className="text-red-700 hover:text-red-900 text-xs flex items-center gap-0.5"
              title="Remove promo code"
            >
              <X className="w-3.5 h-3.5" />
              <span>Remove</span>
            </button>
          </div>
        ) : (
          <form onSubmit={handleApplyPromo} className="space-y-1.5">
            <div className="flex gap-2">
              <input
                type="text"
                value={promoInput}
                onChange={(e) => {
                  setPromoInput(e.target.value.toUpperCase())
                  setPromoMessage(null)
                }}
                placeholder="Gift card or discount code"
                className="flex-1 min-w-0 px-3 py-2 bg-ivory border border-chocolate/20 text-chocolate text-xs placeholder:text-espresso/45 focus:outline-none focus:border-chocolate uppercase font-sans"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-ivory border border-chocolate/30 text-chocolate hover:bg-chocolate hover:text-ivory text-xs uppercase font-bold tracking-wider transition-colors shrink-0"
              >
                Apply
              </button>
            </div>
            {promoMessage && (
              <p
                className={`text-[11px] font-medium ${
                  promoMessage.isError ? 'text-red-700' : 'text-emerald-700'
                }`}
              >
                {promoMessage.text}
              </p>
            )}
            <div className="text-[10px] text-espresso/50 flex items-center gap-1.5 pt-0.5">
              <span>Try code:</span>
              <span
                onClick={() => setPromoInput('SHINY10')}
                className="underline font-bold text-chocolate cursor-pointer hover:text-champagne-dark"
              >
                SHINY10
              </span>
              <span>or</span>
              <span
                onClick={() => setPromoInput('WELCOME15')}
                className="underline font-bold text-chocolate cursor-pointer hover:text-champagne-dark"
              >
                WELCOME15
              </span>
            </div>
          </form>
        )}
      </div>

      {/* Financial Line Breakdown */}
      <div className="space-y-2 border-t border-chocolate/10 pt-3 text-xs">
        <div className="flex justify-between items-center text-espresso/80">
          <span>Subtotal</span>
          <span className="font-price font-medium text-chocolate">{formatPrice(subtotal)}</span>
        </div>

        <div className="flex justify-between items-center text-espresso/80">
          <span className="flex items-center gap-1">
            <span>Shipping</span>
            <span className="text-[10px] text-espresso/50">(Express Insured)</span>
          </span>
          <span className="font-medium">
            {shipping === 0 ? (
              <span className="text-emerald-800 font-bold uppercase tracking-wider text-[11px]">
                FREE
              </span>
            ) : (
              <span className="font-price text-chocolate">{formatPrice(shipping)}</span>
            )}
          </span>
        </div>

        {discount > 0 && (
          <div className="flex justify-between items-center text-emerald-800 font-medium">
            <span className="flex items-center gap-1">
              <Tag className="w-3.5 h-3.5" />
              <span>Discount</span>
            </span>
            <span className="font-price font-bold">- {formatPrice(discount)}</span>
          </div>
        )}

        <div className="flex justify-between items-baseline border-t border-chocolate/15 pt-3 mt-1">
          <div>
            <span className="font-serif text-base text-chocolate font-bold block">
              Total
            </span>
            <span className="text-[10px] text-espresso/50">Including all taxes & duties</span>
          </div>
          <div className="text-right">
            <span className="font-price text-xl sm:text-2xl font-bold text-chocolate tracking-tight block">
              {formatPrice(total)}
            </span>
          </div>
        </div>
      </div>

      {/* Luxury Craftsmanship Micro-Ribbon */}
      <div className="pt-2 border-t border-chocolate/10 text-[11px] text-espresso/70 space-y-1.5">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-3.5 h-3.5 text-champagne-dark shrink-0" />
          <span>Lifetime Anti-Tarnish Assurance Guaranteed</span>
        </div>
        <div className="flex items-center gap-2">
          <Truck className="w-3.5 h-3.5 text-champagne-dark shrink-0" />
          <span>Discreet, tamper-proof monogrammed packaging</span>
        </div>
      </div>
    </div>
  )

  // MOBILE: Collapsible Header Ribbon
  if (isMobileCollapsible) {
    return (
      <div className="lg:hidden mb-6 border border-chocolate/15 bg-ivory-light shadow-subtle overflow-hidden">
        {/* Toggle Bar */}
        <div
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="p-3.5 sm:p-4 flex items-center justify-between gap-2 cursor-pointer select-none bg-ivory border-b border-chocolate/10"
        >
          <div className="flex items-center gap-2 text-xs font-bold text-chocolate uppercase tracking-wider min-w-0">
            <ShoppingBag className="w-4 h-4 text-champagne-dark shrink-0" />
            <span className="truncate">
              {isMobileOpen ? 'Hide order summary' : 'Show order summary'} ({items.length})
            </span>
            <ChevronDown
              className={`w-3.5 h-3.5 text-chocolate transition-transform duration-200 shrink-0 ${
                isMobileOpen ? 'rotate-180' : ''
              }`}
            />
          </div>

          <div className="font-price font-bold text-base text-chocolate shrink-0">
            {formatPrice(total)}
          </div>
        </div>

        {/* Collapsible Content */}
        {isMobileOpen && <div className="p-4 sm:p-5 bg-ivory-light">{summaryContent}</div>}
      </div>
    )
  }

  // DESKTOP: Sticky Container Panel
  return (
    <div className="bg-ivory-light border border-chocolate/15 p-6 shadow-subtle sticky top-28">
      <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-chocolate/15">
        <div className="flex items-center gap-2">
          <ShoppingBag className="w-4 h-4 text-champagne-dark" />
          <h3 className="font-serif text-lg text-chocolate font-normal">
            Order Summary
          </h3>
        </div>
        <span className="text-xs font-sans text-espresso/60 uppercase font-bold tracking-wider">
          {items.length} {items.length === 1 ? 'Piece' : 'Pieces'}
        </span>
      </div>

      {summaryContent}
    </div>
  )
}
