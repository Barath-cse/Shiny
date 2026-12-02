import React, { useState, useEffect, useCallback } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  ArrowLeft,
  MapPin,
  CreditCard,
  Clock,
  Truck,
  User,
  Loader2,
  AlertCircle,
  ShieldCheck,
} from 'lucide-react'
import { adminService, AdminOrder, OrderStatus } from '../../services/adminService'
import { OrderStatusBadge, PaymentStatusBadge } from '../../components/admin/StatusBadge'
import { formatPrice } from '../../utils/cn'
import { useNotification } from '../../context/NotificationContext'

const ALLOWED_TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  pending: ['processing', 'cancelled'],
  processing: ['shipped', 'cancelled'],
  shipped: ['delivered'],
  delivered: [],
  cancelled: [],
}

export const AdminOrderDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const { showToast } = useNotification()

  const [order, setOrder] = useState<AdminOrder | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [nextStatus, setNextStatus] = useState<OrderStatus | ''>('')
  const [note, setNote] = useState('')
  const [trackingNumber, setTrackingNumber] = useState('')
  const [carrier, setCarrier] = useState('')
  const [isUpdating, setIsUpdating] = useState(false)

  const fetchOrder = useCallback(async () => {
    if (!id) return
    setIsLoading(true)
    setError(null)
    try {
      const res = await adminService.getOrderById(id)
      setOrder(res)
      setTrackingNumber(res.trackingNumber || '')
      setCarrier(res.carrier || '')
      const allowed = ALLOWED_TRANSITIONS[res.status] || []
      setNextStatus(allowed[0] || '')
    } catch (err: any) {
      setError(err.message || 'Unable to load order details.')
    } finally {
      setIsLoading(false)
    }
  }, [id])

  useEffect(() => {
    fetchOrder()
  }, [fetchOrder])

  const handleUpdateStatus = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!order || !nextStatus) return

    setIsUpdating(true)
    try {
      const updated = await adminService.updateOrderStatus(order.id || order._id || order.orderNumber, {
        status: nextStatus,
        note: note.trim() || undefined,
        trackingNumber: trackingNumber.trim() || undefined,
        carrier: carrier.trim() || undefined,
      })
      setOrder(updated)
      setNote('')
      const allowed = ALLOWED_TRANSITIONS[updated.status] || []
      setNextStatus(allowed[0] || '')
      showToast({
        title: 'Fulfilment Updated',
        message: `Order #${updated.orderNumber} transitioned to ${updated.status}.`,
      })
    } catch (err: any) {
      showToast({ title: 'Update Rejected', message: err.message, type: 'error' })
    } finally {
      setIsUpdating(false)
    }
  }

  if (isLoading) {
    return (
      <div className="py-20 flex justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-chocolate" />
      </div>
    )
  }

  if (error || !order) {
    return (
      <div className="p-5 bg-red-50 border border-red-200 text-red-800 text-xs flex items-center gap-2">
        <AlertCircle className="w-4 h-4" />
        <span>{error || 'Order not found.'}</span>
      </div>
    )
  }

  const allowedTransitions = ALLOWED_TRANSITIONS[order.status] || []

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Link
            to="/admin/orders"
            className="inline-flex items-center gap-1.5 text-xs uppercase font-bold tracking-wider text-espresso/60 hover:text-chocolate mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Orders</span>
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-serif text-2xl sm:text-3xl text-chocolate font-normal">
              Order #{order.orderNumber}
            </h1>
            <OrderStatusBadge status={order.status} />
            <PaymentStatusBadge status={order.paymentStatus} />
          </div>
          <p className="text-xs text-espresso/60 mt-1">
            Placed on {new Date(order.createdAt).toLocaleString('en-IN')}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Items & Audit Trail */}
        <div className="lg:col-span-8 space-y-6">
          {/* Ordered Items */}
          <div className="bg-ivory-light border border-chocolate/15 p-5 sm:p-6 shadow-subtle">
            <h2 className="font-serif text-xl text-chocolate mb-4">Ordered Jewellery Pieces</h2>
            <div className="divide-y divide-chocolate/10">
              {order.items.map((item, idx) => (
                <div key={idx} className="py-3.5 first:pt-0 last:pb-0 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-14 h-16 object-cover border border-chocolate/15 shrink-0 bg-ivory"
                    />
                    <div className="min-w-0">
                      <p className="font-serif text-base text-chocolate truncate">{item.name}</p>
                      <p className="text-espresso/65 mt-0.5">
                        {item.selectedSize || 'Regular'} • {item.selectedColor || '18K Gold'}
                      </p>
                      <p className="text-espresso/70 mt-0.5">
                        {formatPrice(item.price)} × {item.quantity}
                      </p>
                    </div>
                  </div>
                  <span className="font-price text-sm text-chocolate shrink-0">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-5 pt-4 border-t border-chocolate/15 space-y-2 text-xs">
              <div className="flex justify-between text-espresso/75">
                <span>Subtotal</span>
                <span className="font-price">{formatPrice(order.subtotal)}</span>
              </div>
              <div className="flex justify-between text-espresso/75">
                <span>Shipping</span>
                <span className="font-price">{order.shipping === 0 ? 'FREE' : formatPrice(order.shipping)}</span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-emerald-800">
                  <span>Discount {order.promoCode ? `(${order.promoCode})` : ''}</span>
                  <span className="font-price">−{formatPrice(order.discount)}</span>
                </div>
              )}
              <div className="flex justify-between pt-2 border-t border-chocolate/10 font-bold text-sm text-chocolate">
                <span>Order Total</span>
                <span className="font-price">{formatPrice(order.total)}</span>
              </div>
            </div>
          </div>

          {/* Audit Trail */}
          <div className="bg-ivory-light border border-chocolate/15 p-5 sm:p-6 shadow-subtle">
            <h2 className="font-serif text-xl text-chocolate mb-4 flex items-center gap-2">
              <Clock className="w-4 h-4 text-champagne-dark" />
              <span>Fulfilment Audit Trail</span>
            </h2>

            {order.statusHistory.length === 0 ? (
              <p className="text-xs text-espresso/60">No status history recorded.</p>
            ) : (
              <div className="space-y-4">
                {[...order.statusHistory].reverse().map((entry, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-xs border-l-2 border-champagne pl-4 py-1">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <OrderStatusBadge status={entry.status} />
                        <span className="text-espresso/60">
                          {new Date(entry.changedAt).toLocaleString('en-IN')}
                        </span>
                      </div>
                      {entry.note && <p className="text-chocolate mt-1 font-medium">{entry.note}</p>}
                      {entry.changedByEmail && (
                        <p className="text-[11px] text-espresso/55 mt-0.5">
                          Updated by: {entry.changedByEmail}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right: Fulfilment Controls, Customer, Payment & Shipping */}
        <div className="lg:col-span-4 space-y-6 text-xs">
          {/* Update Fulfilment Status */}
          <div className="bg-ivory-light border border-chocolate/15 p-5 shadow-subtle space-y-4">
            <h2 className="font-serif text-lg text-chocolate flex items-center gap-2 pb-2 border-b border-chocolate/10">
              <Truck className="w-4 h-4 text-champagne-dark" />
              <span>Update Fulfilment</span>
            </h2>

            {allowedTransitions.length === 0 ? (
              <p className="text-espresso/70 leading-relaxed">
                This order is in terminal status (<strong>{order.status}</strong>). No further status transitions are permitted.
              </p>
            ) : (
              <form onSubmit={handleUpdateStatus} className="space-y-3">
                <div>
                  <label className="block uppercase font-bold text-espresso/75 mb-1">Next Status</label>
                  <select
                    value={nextStatus}
                    onChange={(e) => setNextStatus(e.target.value as OrderStatus)}
                    className="w-full px-3 py-2 bg-ivory border border-chocolate/20 text-chocolate focus:outline-none"
                  >
                    {allowedTransitions.map((st) => (
                      <option key={st} value={st} className="capitalize">
                        {st.toUpperCase()}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block uppercase font-bold text-espresso/75 mb-1">Carrier</label>
                  <input
                    type="text"
                    value={carrier}
                    onChange={(e) => setCarrier(e.target.value)}
                    placeholder="BlueDart Air Express"
                    className="w-full px-3 py-2 bg-ivory border border-chocolate/20 text-chocolate focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block uppercase font-bold text-espresso/75 mb-1">Tracking Number</label>
                  <input
                    type="text"
                    value={trackingNumber}
                    onChange={(e) => setTrackingNumber(e.target.value)}
                    placeholder="AWB / Tracking ID"
                    className="w-full px-3 py-2 bg-ivory border border-chocolate/20 text-chocolate font-mono focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block uppercase font-bold text-espresso/75 mb-1">Audit Note</label>
                  <input
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Optional note for audit trail"
                    className="w-full px-3 py-2 bg-ivory border border-chocolate/20 text-chocolate focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isUpdating}
                  className="w-full py-2.5 bg-chocolate hover:bg-chocolate-dark text-ivory uppercase font-bold tracking-luxury transition-colors disabled:opacity-60"
                >
                  {isUpdating ? 'Updating...' : 'Save Fulfilment Update'}
                </button>
              </form>
            )}
          </div>

          {/* Payment Verification Info */}
          <div className="bg-ivory-light border border-chocolate/15 p-5 shadow-subtle space-y-2.5">
            <h3 className="font-serif text-lg text-chocolate flex items-center gap-2 pb-2 border-b border-chocolate/10">
              <CreditCard className="w-4 h-4 text-champagne-dark" />
              <span>Payment Status</span>
            </h3>
            <div className="flex justify-between items-center gap-3">
              <span className="text-espresso/65 shrink-0">Status:</span>
              <PaymentStatusBadge status={order.paymentStatus} />
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-espresso/65 shrink-0">Method:</span>
              <span className="font-semibold text-chocolate text-right">{order.paymentMethod}</span>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-espresso/65 shrink-0">Gateway Ref:</span>
              <span className="font-mono text-chocolate text-right break-all">{order.paymentReference || 'Awaiting gateway verification'}</span>
            </div>
            <p className="text-[11px] text-espresso/60 pt-2 border-t border-chocolate/10 flex items-start gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-champagne-dark shrink-0 mt-0.5" />
              <span>Payment status is strictly verified by the payment backend and cannot be overridden manually.</span>
            </p>
          </div>

          {/* Customer & Shipping */}
          <div className="bg-ivory-light border border-chocolate/15 p-5 shadow-subtle space-y-3">
            <h3 className="font-serif text-lg text-chocolate flex items-center gap-2 pb-2 border-b border-chocolate/10">
              <User className="w-4 h-4 text-champagne-dark" />
              <span>Customer &amp; Shipping</span>
            </h3>
            <div>
              <p className="font-bold text-chocolate">{order.customerName}</p>
              <p className="text-espresso/70">{order.customerEmail}</p>
              <p className="text-espresso/70">{order.customerPhone}</p>
            </div>
            <div className="pt-2 border-t border-chocolate/10 flex items-start gap-2 text-espresso/80">
              <MapPin className="w-4 h-4 text-champagne-dark shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-chocolate">{order.shippingAddress.fullName}</p>
                <p>{order.shippingAddress.addressLine1}</p>
                {order.shippingAddress.addressLine2 && <p>{order.shippingAddress.addressLine2}</p>}
                <p>
                  {order.shippingAddress.city}, {order.shippingAddress.state} – {order.shippingAddress.postalCode}
                </p>
                <p className="mt-0.5">{order.shippingAddress.phone}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
