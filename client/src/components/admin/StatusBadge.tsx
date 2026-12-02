import React from 'react'
import { OrderStatus, PaymentStatus } from '../../services/adminService'

const ORDER_STYLES: Record<OrderStatus, string> = {
  pending: 'bg-amber-50 text-amber-900 border-amber-300',
  processing: 'bg-blue-50 text-blue-900 border-blue-300',
  shipped: 'bg-indigo-50 text-indigo-900 border-indigo-300',
  delivered: 'bg-emerald-50 text-emerald-900 border-emerald-300',
  cancelled: 'bg-stone-100 text-stone-700 border-stone-300',
}

const PAYMENT_STYLES: Record<PaymentStatus, string> = {
  paid: 'bg-emerald-50 text-emerald-900 border-emerald-300',
  pending: 'bg-amber-50 text-amber-900 border-amber-300',
  failed: 'bg-red-50 text-red-800 border-red-300',
  refunded: 'bg-purple-50 text-purple-900 border-purple-300',
}

export const OrderStatusBadge: React.FC<{ status: OrderStatus }> = ({ status }) => (
  <span
    className={`inline-flex items-center px-2.5 py-0.5 border text-[10px] font-bold uppercase tracking-wider ${
      ORDER_STYLES[status] || ORDER_STYLES.pending
    }`}
  >
    {status}
  </span>
)

export const PaymentStatusBadge: React.FC<{ status: PaymentStatus }> = ({ status }) => (
  <span
    className={`inline-flex items-center px-2.5 py-0.5 border text-[10px] font-bold uppercase tracking-wider ${
      PAYMENT_STYLES[status] || PAYMENT_STYLES.pending
    }`}
  >
    {status}
  </span>
)
