import React, { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { Search, Eye, Loader2, AlertCircle } from 'lucide-react'
import { adminService, AdminOrder, PaginationMeta } from '../../services/adminService'
import { AdminPagination } from '../../components/admin/AdminPagination'
import { OrderStatusBadge, PaymentStatusBadge } from '../../components/admin/StatusBadge'
import { formatPrice } from '../../utils/cn'

export const AdminOrdersPage: React.FC = () => {
  const [orders, setOrders] = useState<AdminOrder[]>([])
  const [pagination, setPagination] = useState<PaginationMeta>({ page: 1, limit: 12, total: 0, totalPages: 1 })
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('all')
  const [paymentStatus, setPaymentStatus] = useState('all')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')
  const [page, setPage] = useState(1)

  const fetchOrders = useCallback(async () => {
    setIsLoading(true)
    setError(null)
    try {
      const res = await adminService.getOrders({
        page,
        limit: 12,
        search,
        status,
        paymentStatus,
        dateFrom,
        dateTo,
      })
      setOrders(res.data)
      setPagination(res.pagination)
    } catch (err: any) {
      setError(err.message || 'Unable to load orders.')
    } finally {
      setIsLoading(false)
    }
  }, [page, search, status, paymentStatus, dateFrom, dateTo])

  useEffect(() => {
    fetchOrders()
  }, [fetchOrders])

  return (
    <div className="space-y-6">
      <div>
        <span className="text-[10px] uppercase font-bold tracking-luxury text-champagne-dark block mb-1">
          Fulfilment &amp; Tracking
        </span>
        <h1 className="font-serif text-2xl sm:text-3xl text-chocolate font-normal">
          Customer Orders
        </h1>
      </div>

      {/* Filters Toolbar */}
      <div className="bg-ivory-light border border-chocolate/15 p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-xs">
        <div className="relative flex items-center bg-ivory border border-chocolate/20 px-3 py-2 lg:col-span-2">
          <Search className="w-4 h-4 text-chocolate/50 mr-2 shrink-0" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              setPage(1)
            }}
            placeholder="Search by Order ID, customer name, email, or phone..."
            className="w-full bg-transparent text-chocolate focus:outline-none"
          />
        </div>

        <select
          value={status}
          onChange={(e) => {
            setStatus(e.target.value)
            setPage(1)
          }}
          className="bg-ivory border border-chocolate/20 px-3 py-2 text-chocolate focus:outline-none"
        >
          <option value="all">All Order Statuses</option>
          <option value="pending">Pending</option>
          <option value="processing">Processing</option>
          <option value="shipped">Shipped</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
        </select>

        <select
          value={paymentStatus}
          onChange={(e) => {
            setPaymentStatus(e.target.value)
            setPage(1)
          }}
          className="bg-ivory border border-chocolate/20 px-3 py-2 text-chocolate focus:outline-none"
        >
          <option value="all">All Payment Statuses</option>
          <option value="pending">Payment Pending</option>
          <option value="paid">Paid</option>
          <option value="failed">Failed</option>
          <option value="refunded">Refunded</option>
        </select>

        <div className="flex gap-2">
          <input
            type="date"
            value={dateFrom}
            onChange={(e) => {
              setDateFrom(e.target.value)
              setPage(1)
            }}
            aria-label="Date from"
            className="w-1/2 bg-ivory border border-chocolate/20 px-2 py-2 text-chocolate focus:outline-none text-[11px]"
          />
          <input
            type="date"
            value={dateTo}
            onChange={(e) => {
              setDateTo(e.target.value)
              setPage(1)
            }}
            aria-label="Date to"
            className="w-1/2 bg-ivory border border-chocolate/20 px-2 py-2 text-chocolate focus:outline-none text-[11px]"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-ivory-light border border-chocolate/15 p-4 sm:p-6 shadow-subtle">
        {isLoading ? (
          <div className="py-16 flex justify-center">
            <Loader2 className="w-7 h-7 animate-spin text-chocolate" />
          </div>
        ) : error ? (
          <div className="p-4 bg-red-50 border border-red-200 text-red-800 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        ) : orders.length === 0 ? (
          <p className="py-12 text-center text-xs text-espresso/60">No orders match your criteria.</p>
        ) : (
          <>
            {/* Mobile Order Cards */}
            <div className="md:hidden space-y-3 text-xs">
              {orders.map((ord) => {
                const id = ord.id || ord._id || ord.orderNumber
                const totalPieces = ord.items.reduce((sum, i) => sum + i.quantity, 0)
                return (
                  <div key={id} className="p-3.5 bg-ivory border border-chocolate/15 space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link to={`/admin/orders/${id}`} className="font-mono font-bold text-chocolate text-sm hover:underline">
                          #{ord.orderNumber}
                        </Link>
                        <p className="text-[11px] text-espresso/60">
                          {new Date(ord.createdAt).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </p>
                      </div>
                      <OrderStatusBadge status={ord.status} />
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-semibold text-chocolate truncate">{ord.customerName}</p>
                        <p className="text-[11px] text-espresso/60 truncate">{totalPieces} piece(s)</p>
                      </div>
                      <div className="text-right shrink-0 space-y-1">
                        <p className="font-price text-sm text-chocolate">{formatPrice(ord.total)}</p>
                        <PaymentStatusBadge status={ord.paymentStatus} />
                      </div>
                    </div>

                    <Link
                      to={`/admin/orders/${id}`}
                      className="w-full py-2 border border-chocolate/20 text-chocolate font-bold uppercase tracking-wider bg-ivory-light flex items-center justify-center gap-1.5"
                    >
                      <Eye className="w-3.5 h-3.5 text-champagne-dark" />
                      <span>Manage Order</span>
                    </Link>
                  </div>
                )
              })}
            </div>

            {/* Desktop / Tablet Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left text-xs min-w-[740px]">
                <thead>
                  <tr className="border-b border-chocolate/15 text-espresso/60 uppercase tracking-wider text-[10px]">
                    <th className="py-3">Order ID</th>
                    <th className="py-3">Customer</th>
                    <th className="py-3">Items</th>
                    <th className="py-3">Total</th>
                    <th className="py-3">Payment</th>
                    <th className="py-3">Fulfilment</th>
                    <th className="py-3">Placed On</th>
                    <th className="py-3 text-right">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-chocolate/10">
                  {orders.map((ord) => {
                    const id = ord.id || ord._id || ord.orderNumber
                    return (
                      <tr key={id} className="hover:bg-ivory/70 transition-colors">
                        <td className="py-3 font-mono font-bold text-chocolate">
                          <Link to={`/admin/orders/${id}`} className="hover:underline">
                            #{ord.orderNumber}
                          </Link>
                        </td>
                        <td className="py-3">
                          <p className="font-semibold text-chocolate">{ord.customerName}</p>
                          <p className="text-[11px] text-espresso/60">{ord.customerEmail}</p>
                        </td>
                        <td className="py-3 text-espresso/75">
                          {ord.items.reduce((sum, i) => sum + i.quantity, 0)} piece(s)
                        </td>
                        <td className="py-3 font-price text-chocolate">{formatPrice(ord.total)}</td>
                        <td className="py-3">
                          <PaymentStatusBadge status={ord.paymentStatus} />
                        </td>
                        <td className="py-3">
                          <OrderStatusBadge status={ord.status} />
                        </td>
                        <td className="py-3 text-espresso/65">
                          {new Date(ord.createdAt).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </td>
                        <td className="py-3 text-right">
                          <Link
                            to={`/admin/orders/${id}`}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-chocolate/20 text-chocolate hover:border-chocolate bg-ivory font-semibold"
                          >
                            <Eye className="w-3.5 h-3.5 text-champagne-dark" />
                            <span>View</span>
                          </Link>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </>
        )}

        <AdminPagination pagination={pagination} onPageChange={setPage} />
      </div>
    </div>
  )
}
