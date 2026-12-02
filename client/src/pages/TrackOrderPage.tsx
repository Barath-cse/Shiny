import React, { useState, useEffect } from 'react'
import { useNavigate, useSearchParams, Link } from 'react-router-dom'
import {
  ArrowLeft,
  Search,
  Package,
  Truck,
  CheckCircle2,
  Clock,
  XCircle,
  MapPin,
  Loader2,
  AlertCircle,
} from 'lucide-react'
import { orderService, TrackOrderResult, OrderRecord } from '../services/orderService'
import { useAuth } from '../context/AuthContext'
import { formatPrice } from '../utils/cn'

const PROGRESS_STEPS: { key: 'pending' | 'processing' | 'shipped' | 'delivered'; label: string }[] = [
  { key: 'pending', label: 'Order Placed' },
  { key: 'processing', label: 'Preparing' },
  { key: 'shipped', label: 'In Transit' },
  { key: 'delivered', label: 'Delivered' },
]

export const TrackOrderPage: React.FC = () => {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { isAuthenticated, user } = useAuth()

  const [orderNumber, setOrderNumber] = useState(searchParams.get('orderId') || '')
  const [contact, setContact] = useState(user?.email || '')
  const [result, setResult] = useState<TrackOrderResult | null>(null)
  const [myOrders, setMyOrders] = useState<OrderRecord[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (user?.email && !contact) {
      setContact(user.email)
    }
  }, [user, contact])

  useEffect(() => {
    if (isAuthenticated) {
      orderService.fetchMyOrders().then(setMyOrders).catch(() => {})
    }
  }, [isAuthenticated])

  const performLookup = async (ordId: string, contactVal: string) => {
    setError(null)
    setResult(null)
    if (!ordId.trim() || !contactVal.trim()) {
      setError('Please enter both your Order ID and email or mobile number.')
      return
    }
    setIsLoading(true)
    try {
      const tracked = await orderService.trackOrder(ordId, contactVal)
      setResult(tracked)
    } catch (err: any) {
      setError(err.message || 'Unable to locate order with those details.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    performLookup(orderNumber, contact)
  }

  const getStepIndex = (status: TrackOrderResult['status']) => {
    const idx = PROGRESS_STEPS.findIndex((s) => s.key === status)
    return idx >= 0 ? idx : 0
  }

  return (
    <div className="bg-ivory min-h-screen py-7 sm:py-12 font-sans">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => {
            if (window.history.length > 1) navigate(-1)
            else navigate('/')
          }}
          className="inline-flex items-center gap-1.5 text-xs uppercase font-bold tracking-luxury text-espresso/60 hover:text-chocolate transition-colors mb-5 group"
        >
          <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
          <span>Back</span>
        </button>

        {/* Page Heading */}
        <div className="pb-5 mb-7 border-b border-chocolate/15">
          <span className="text-[11px] uppercase font-bold tracking-luxury text-champagne-dark block mb-1">
            Live Shipment Status
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-normal text-chocolate tracking-tight">
            Track Your Order
          </h1>
          <p className="text-xs sm:text-sm text-espresso/70 mt-1.5 leading-relaxed">
            Enter your SHINY order reference and the email address or mobile number used at checkout.
          </p>
        </div>

        {/* Lookup Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-ivory-light border border-chocolate/15 p-5 sm:p-6 shadow-subtle space-y-4 text-xs"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block uppercase font-bold text-espresso/75 tracking-wider mb-1.5">
                Order ID *
              </label>
              <input
                type="text"
                required
                value={orderNumber}
                onChange={(e) => setOrderNumber(e.target.value)}
                placeholder="e.g. SHN-849201"
                className="w-full px-3.5 py-2.5 bg-ivory border border-chocolate/20 text-chocolate font-mono focus:outline-none focus:border-chocolate"
              />
            </div>

            <div>
              <label className="block uppercase font-bold text-espresso/75 tracking-wider mb-1.5">
                Email or Mobile Number *
              </label>
              <input
                type="text"
                required
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="you@example.com or 9876543210"
                className="w-full px-3.5 py-2.5 bg-ivory border border-chocolate/20 text-chocolate focus:outline-none focus:border-chocolate"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full sm:w-auto px-6 py-3 bg-chocolate hover:bg-chocolate-dark text-ivory uppercase font-bold tracking-luxury inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-60"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Checking Status...</span>
              </>
            ) : (
              <>
                <Search className="w-4 h-4 text-champagne" />
                <span>Track Order</span>
              </>
            )}
          </button>

          {/* Signed-in Quick Orders */}
          {isAuthenticated && myOrders.length > 0 && (
            <div className="pt-3 border-t border-chocolate/10">
              <span className="text-[10px] uppercase font-bold tracking-wider text-espresso/55 block mb-2">
                Your Recent Orders:
              </span>
              <div className="flex flex-wrap gap-2">
                {myOrders.slice(0, 5).map((ord) => (
                  <button
                    key={ord.orderId}
                    type="button"
                    onClick={() => {
                      const lookupContact = user?.email || ord.shippingAddress?.phone || contact
                      setOrderNumber(ord.orderId)
                      setContact(lookupContact)
                      performLookup(ord.orderId, lookupContact)
                    }}
                    className="px-3 py-1.5 bg-ivory border border-chocolate/20 hover:border-chocolate text-chocolate font-mono text-[11px] font-bold transition-colors"
                  >
                    #{ord.orderId}
                  </button>
                ))}
              </div>
            </div>
          )}
        </form>

        {/* Error Message */}
        {error && (
          <div className="mt-5 p-4 bg-red-50 border border-red-200 text-red-800 text-xs flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {/* Tracking Result */}
        {result && (
          <div className="mt-6 space-y-5">
            <div className="bg-ivory-light border border-chocolate/15 p-5 sm:p-6 shadow-subtle space-y-5">
              {/* Top Summary */}
              <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-chocolate/10">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-luxury text-champagne-dark block">
                    Order Reference
                  </span>
                  <h2 className="font-mono text-xl sm:text-2xl font-bold text-chocolate">
                    #{result.orderNumber}
                  </h2>
                  <p className="text-xs text-espresso/65 mt-0.5">
                    Placed on {new Date(result.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </p>
                </div>

                <span
                  className={`px-3 py-1 text-xs uppercase font-bold tracking-wider border ${
                    result.status === 'delivered'
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      : result.status === 'cancelled'
                      ? 'bg-red-50 text-red-800 border-red-200'
                      : 'bg-champagne/20 text-chocolate border-champagne/50'
                  }`}
                >
                  {result.status}
                </span>
              </div>

              {/* Visual Progress Bar (Non-cancelled orders) */}
              {result.status === 'cancelled' ? (
                <div className="p-4 bg-red-50 border border-red-200 text-red-800 text-xs flex items-center gap-2.5">
                  <XCircle className="w-5 h-5 shrink-0" />
                  <span>This order has been cancelled.</span>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {PROGRESS_STEPS.map((step, idx) => {
                    const activeIdx = getStepIndex(result.status)
                    const done = idx <= activeIdx
                    return (
                      <div
                        key={step.key}
                        className={`p-3 border text-center transition-colors ${
                          done
                            ? 'bg-chocolate text-ivory border-chocolate'
                            : 'bg-ivory border-chocolate/15 text-espresso/50'
                        }`}
                      >
                        <div className="flex justify-center mb-1.5">
                          {step.key === 'delivered' ? (
                            <CheckCircle2 className={`w-4 h-4 ${done ? 'text-champagne' : 'text-chocolate/30'}`} />
                          ) : step.key === 'shipped' ? (
                            <Truck className={`w-4 h-4 ${done ? 'text-champagne' : 'text-chocolate/30'}`} />
                          ) : step.key === 'processing' ? (
                            <Package className={`w-4 h-4 ${done ? 'text-champagne' : 'text-chocolate/30'}`} />
                          ) : (
                            <Clock className={`w-4 h-4 ${done ? 'text-champagne' : 'text-chocolate/30'}`} />
                          )}
                        </div>
                        <span className="text-[11px] uppercase font-bold tracking-wider block">
                          {step.label}
                        </span>
                      </div>
                    )
                  })}
                </div>
              )}

              {/* Courier & Destination Info */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
                <div className="p-3 bg-ivory border border-chocolate/10">
                  <span className="text-[10px] uppercase font-bold text-espresso/55 block">Courier</span>
                  <span className="font-semibold text-chocolate">{result.carrier}</span>
                </div>
                <div className="p-3 bg-ivory border border-chocolate/10">
                  <span className="text-[10px] uppercase font-bold text-espresso/55 block">Tracking ID</span>
                  <span className="font-mono font-semibold text-chocolate">
                    {result.trackingNumber || 'Assigned on dispatch'}
                  </span>
                </div>
                <div className="p-3 bg-ivory border border-chocolate/10">
                  <span className="text-[10px] uppercase font-bold text-espresso/55 block">Estimated Delivery</span>
                  <span className="font-semibold text-chocolate">{result.estimatedDelivery}</span>
                </div>
              </div>

              {result.destination && (
                <div className="flex items-center gap-2 text-xs text-espresso/75">
                  <MapPin className="w-4 h-4 text-champagne-dark shrink-0" />
                  <span>
                    Destination: <strong className="text-chocolate">{result.destination.city}, {result.destination.state}</strong>
                  </span>
                </div>
              )}

              {/* Items Summary */}
              <div className="pt-4 border-t border-chocolate/10">
                <h3 className="text-xs uppercase font-bold tracking-wider text-espresso/70 mb-3">
                  Items in Package ({result.items.reduce((sum, i) => sum + i.quantity, 0)})
                </h3>
                <div className="divide-y divide-chocolate/10">
                  {result.items.map((item, idx) => (
                    <div key={idx} className="py-2.5 flex items-center justify-between gap-3 text-xs">
                      <div className="flex items-center gap-3 min-w-0">
                        {item.image && (
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-11 h-11 object-cover border border-chocolate/15 shrink-0"
                          />
                        )}
                        <div className="min-w-0">
                          <p className="font-serif text-sm text-chocolate truncate">{item.name}</p>
                          <p className="text-[11px] text-espresso/60">
                            Qty: {item.quantity} {item.selectedSize ? `• ${item.selectedSize}` : ''} {item.selectedColor ? `• ${item.selectedColor}` : ''}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="pt-3 border-t border-chocolate/10 flex justify-between text-xs font-bold text-chocolate">
                  <span>Order Total ({result.paymentMethod})</span>
                  <span className="font-price text-sm">{formatPrice(result.total)}</span>
                </div>
              </div>

              {/* Status Timeline */}
              {result.statusHistory && result.statusHistory.length > 0 && (
                <div className="pt-4 border-t border-chocolate/10">
                  <h3 className="text-xs uppercase font-bold tracking-wider text-espresso/70 mb-3">
                    Tracking Updates
                  </h3>
                  <div className="space-y-3">
                    {[...result.statusHistory].reverse().map((h, i) => (
                      <div key={i} className="border-l-2 border-champagne pl-3.5 text-xs">
                        <p className="font-bold uppercase text-chocolate text-[11px]">{h.status}</p>
                        {h.note && <p className="text-espresso/80 mt-0.5">{h.note}</p>}
                        <p className="text-[10px] text-espresso/55 mt-0.5">
                          {new Date(h.changedAt).toLocaleString('en-IN')}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="text-center text-xs text-espresso/65">
              Need delivery policy details?{' '}
              <Link to="/shipping-returns" className="text-chocolate font-bold underline">
                View Shipping &amp; Returns Policy
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
