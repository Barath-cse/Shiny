import React, { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { Search, Users, Eye, X, Loader2, AlertCircle } from 'lucide-react'
import { adminService, AdminCustomer, AdminOrder, PaginationMeta } from '../../services/adminService'
import { AdminPagination } from '../../components/admin/AdminPagination'
import { OrderStatusBadge } from '../../components/admin/StatusBadge'
import { formatPrice } from '../../utils/cn'

export const AdminCustomersPage: React.FC = () => {
  const [customers, setCustomers] = useState<AdminCustomer[]>([])
  const [pagination, setPagination] = useState<PaginationMeta>({ page: 1, limit: 12, total: 0, totalPages: 1 })
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)

  const [selectedDetail, setSelectedDetail] = useState<{
    customer: AdminCustomer
    stats: { totalOrders: number; totalSpent: number }
    orders: AdminOrder[]
  } | null>(null)
  const [loadingDetail, setLoadingDetail] = useState(false)

  const fetchCustomers = useCallback(async () => {
    setIsLoading(true)
    setError(null)
    try {
      const res = await adminService.getCustomers({ page, limit: 12, search })
      setCustomers(res.data)
      setPagination(res.pagination)
    } catch (err: any) {
      setError(err.message || 'Unable to load customers.')
    } finally {
      setIsLoading(false)
    }
  }, [page, search])

  useEffect(() => {
    fetchCustomers()
  }, [fetchCustomers])

  const openCustomerProfile = async (id: string) => {
    setLoadingDetail(true)
    try {
      const detail = await adminService.getCustomerById(id)
      setSelectedDetail(detail)
    } catch {
      // Ignore transient error
    } finally {
      setLoadingDetail(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-luxury text-champagne-dark block mb-1">
            Client Directory
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl text-chocolate font-normal">
            Customer Accounts
          </h1>
        </div>

        <div className="relative flex items-center bg-ivory-light border border-chocolate/20 px-3 py-2 w-full sm:w-80 text-xs">
          <Search className="w-4 h-4 text-chocolate/50 mr-2 shrink-0" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              setPage(1)
            }}
            placeholder="Search by name, email, or phone..."
            className="w-full bg-transparent text-chocolate focus:outline-none"
          />
        </div>
      </div>

      <div className="bg-ivory-light border border-chocolate/15 p-4 sm:p-6 shadow-subtle">
        {isLoading ? (
          <div className="py-16 flex justify-center">
            <Loader2 className="w-7 h-7 animate-spin text-chocolate" />
          </div>
        ) : error ? (
          <div className="p-4 bg-red-50 border border-red-200 text-red-800 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4" />
            <span>{error}</span>
          </div>
        ) : customers.length === 0 ? (
          <div className="py-12 text-center text-xs text-espresso/60 space-y-2">
            <Users className="w-8 h-8 text-champagne-dark mx-auto" />
            <p>No customer accounts found.</p>
          </div>
        ) : (
          <>
            {/* Mobile Customer Cards */}
            <div className="md:hidden space-y-3 text-xs">
              {customers.map((c) => (
                <div key={c.id} className="p-3.5 bg-ivory border border-chocolate/15 space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-semibold text-chocolate truncate">{c.name}</p>
                      <p className="text-[11px] text-espresso/65 truncate">{c.email}</p>
                      {c.phone && <p className="text-[11px] text-espresso/60">{c.phone}</p>}
                    </div>
                    <span className="font-price text-sm text-chocolate shrink-0">{formatPrice(c.totalSpent)}</span>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-chocolate/10">
                    <span className="text-[11px] text-espresso/65">
                      {c.ordersCount} order(s) • Joined {new Date(c.createdAt).toLocaleDateString('en-IN')}
                    </span>
                    <button
                      type="button"
                      onClick={() => openCustomerProfile(c.id)}
                      className="px-3 py-1.5 border border-chocolate/20 text-chocolate font-bold uppercase tracking-wider bg-ivory-light inline-flex items-center gap-1"
                    >
                      <Eye className="w-3.5 h-3.5 text-champagne-dark" />
                      <span>Profile</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop / Tablet Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left text-xs min-w-[660px]">
                <thead>
                  <tr className="border-b border-chocolate/15 text-espresso/60 uppercase tracking-wider text-[10px]">
                    <th className="py-3">Customer</th>
                    <th className="py-3">Phone</th>
                    <th className="py-3">Registered</th>
                    <th className="py-3">Orders</th>
                    <th className="py-3">Total Spend</th>
                    <th className="py-3 text-right">Profile</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-chocolate/10">
                  {customers.map((c) => (
                    <tr key={c.id} className="hover:bg-ivory/70">
                      <td className="py-3">
                        <p className="font-semibold text-chocolate">{c.name}</p>
                        <p className="text-[11px] text-espresso/60">{c.email}</p>
                      </td>
                      <td className="py-3 text-espresso/75">{c.phone || '—'}</td>
                      <td className="py-3 text-espresso/65">
                        {new Date(c.createdAt).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </td>
                      <td className="py-3 font-semibold text-chocolate">{c.ordersCount}</td>
                      <td className="py-3 font-price text-chocolate">{formatPrice(c.totalSpent)}</td>
                      <td className="py-3 text-right">
                        <button
                          type="button"
                          onClick={() => openCustomerProfile(c.id)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-chocolate/20 text-chocolate hover:border-chocolate bg-ivory font-semibold"
                        >
                          <Eye className="w-3.5 h-3.5 text-champagne-dark" />
                          <span>View</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
        <AdminPagination pagination={pagination} onPageChange={setPage} />
      </div>

      {/* Customer Profile & Order History Modal */}
      {(selectedDetail || loadingDetail) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-espresso/60 backdrop-blur-sm">
          <div className="w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-ivory border border-champagne/40 p-4 sm:p-6 shadow-luxury-lg text-xs space-y-5">
            {loadingDetail ? (
              <div className="py-12 flex justify-center">
                <Loader2 className="w-7 h-7 animate-spin text-chocolate" />
              </div>
            ) : (
              selectedDetail && (
                <>
                  <div className="flex items-start justify-between pb-3 border-b border-chocolate/15">
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-luxury text-champagne-dark">
                        Customer Profile
                      </span>
                      <h2 className="font-serif text-2xl text-chocolate mt-0.5">
                        {selectedDetail.customer.name}
                      </h2>
                      <p className="text-espresso/70">{selectedDetail.customer.email}</p>
                      {selectedDetail.customer.phone && (
                        <p className="text-espresso/65">{selectedDetail.customer.phone}</p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedDetail(null)}
                      className="text-chocolate p-1"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
                    <div className="p-3 bg-ivory-light border border-chocolate/15">
                      <span className="text-[10px] uppercase font-bold text-espresso/60 block">Joined</span>
                      <span className="font-semibold text-chocolate">
                        {new Date(selectedDetail.customer.createdAt).toLocaleDateString('en-IN')}
                      </span>
                    </div>
                    <div className="p-3 bg-ivory-light border border-chocolate/15">
                      <span className="text-[10px] uppercase font-bold text-espresso/60 block">Orders</span>
                      <span className="font-price text-lg text-chocolate">
                        {selectedDetail.stats.totalOrders}
                      </span>
                    </div>
                    <div className="p-3 bg-ivory-light border border-chocolate/15">
                      <span className="text-[10px] uppercase font-bold text-espresso/60 block">Lifetime Spend</span>
                      <span className="font-price text-lg text-chocolate">
                        {formatPrice(selectedDetail.stats.totalSpent)}
                      </span>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-serif text-lg text-chocolate mb-3">Order History</h3>
                    {selectedDetail.orders.length === 0 ? (
                      <p className="text-espresso/60 py-4 text-center bg-ivory-light border border-chocolate/10">
                        No orders placed yet by this customer.
                      </p>
                    ) : (
                      <div className="divide-y divide-chocolate/10 bg-ivory-light border border-chocolate/15">
                        {selectedDetail.orders.map((ord) => (
                          <div key={ord.id || ord.orderNumber} className="p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
                            <div>
                              <Link
                                to={`/admin/orders/${ord.id || ord.orderNumber}`}
                                onClick={() => setSelectedDetail(null)}
                                className="font-mono font-bold text-chocolate hover:underline"
                              >
                                #{ord.orderNumber}
                              </Link>
                              <p className="text-[11px] text-espresso/60">
                                {new Date(ord.createdAt).toLocaleDateString('en-IN')} • {ord.items.length} item(s)
                              </p>
                            </div>
                            <div className="flex items-center justify-between sm:justify-end gap-3">
                              <OrderStatusBadge status={ord.status} />
                              <span className="font-price text-chocolate">{formatPrice(ord.total)}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </>
              )
            )}
          </div>
        </div>
      )}
    </div>
  )
}
