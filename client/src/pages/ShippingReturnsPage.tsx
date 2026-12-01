import React from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Truck, Ban, RefreshCw } from 'lucide-react'

export const ShippingReturnsPage: React.FC = () => {
  const navigate = useNavigate()

  const policies = [
    {
      icon: Truck,
      title: 'Delivery Within 3–5 Working Days',
      description:
        'All orders are processed and dispatched within 24–48 hours. Standard tracked delivery across India takes 3–5 working days. Enjoy complimentary express shipping on orders above ₹1,499.',
    },
    {
      icon: Ban,
      title: 'No Return Policy',
      description:
        'Due to hygiene standards and the delicate nature of anti-tarnish jewellery, we do not accept returns once a product has been delivered. Please review size guides and finish details carefully before placing your order.',
    },
    {
      icon: RefreshCw,
      title: 'Replacement for Damaged or Wrong Products',
      description:
        'If your order arrives damaged or you receive the wrong product, we provide a free replacement. Please share your order ID along with clear unboxing photos or video within 48 hours of delivery so we can arrange a prompt replacement.',
    },
  ]

  return (
    <div className="bg-ivory min-h-screen py-8 sm:py-12 font-sans">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <button
          type="button"
          onClick={() => {
            if (window.history.length > 1) navigate(-1)
            else navigate('/')
          }}
          className="inline-flex items-center gap-1.5 text-xs uppercase font-bold tracking-luxury text-espresso/60 hover:text-chocolate transition-colors mb-6 group"
        >
          <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
          <span>Back</span>
        </button>

        {/* Page Heading */}
        <div className="pb-6 mb-8 border-b border-chocolate/15">
          <span className="text-[11px] uppercase font-bold tracking-luxury text-champagne-dark block mb-1.5">
            Client Care
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-normal text-chocolate tracking-tight">
            Shipping &amp; Returns Policy
          </h1>
          <p className="text-xs sm:text-sm text-espresso/70 mt-2 leading-relaxed">
            Simple, transparent delivery and replacement guidelines for your SHINY jewellery orders.
          </p>
        </div>

        {/* Policy Cards */}
        <div className="space-y-4 sm:space-y-5">
          {policies.map((policy) => {
            const Icon = policy.icon
            return (
              <section
                key={policy.title}
                className="bg-ivory-light border border-chocolate/15 p-5 sm:p-7 shadow-subtle flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-full bg-champagne/20 text-chocolate flex items-center justify-center shrink-0 mt-0.5">
                  <Icon className="w-5 h-5 text-champagne-dark" />
                </div>
                <div>
                  <h2 className="font-serif text-lg sm:text-xl text-chocolate font-normal mb-1.5">
                    {policy.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-espresso/80 leading-relaxed">
                    {policy.description}
                  </p>
                </div>
              </section>
            )
          })}
        </div>
      </div>
    </div>
  )
}
