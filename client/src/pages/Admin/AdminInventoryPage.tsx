import React, { useState, useEffect, useCallback } from 'react'
import { Boxes, AlertTriangle, PackageX, Search, Loader2, History, X } from 'lucide-react'
import { adminService, AdminProduct, StockMovementRecord, PaginationMeta } from '../../services/adminService'
import { AdminPagination } from '../../components/admin/AdminPagination'
import { useNotification } from '../../context/NotificationContext'

export const AdminInventoryPage: React.FC = () => {
  const { showToast } = useNotification()
  const [products, setProducts] = useState<AdminProduct[]>([])
  const [movements, setMovements] = useState<StockMovementRecord[]>([])
  const [summary, setSummary] = useState({ totalUnits: 0, lowStockCount: 0, outOfStockCount: 0, lowStockThreshold: 5 })
  const [pagination, setPagination] = useState<PaginationMeta>({ page: 1, limit: 12, total: 0, totalPages: 1 })
  const [isLoading, setIsLoading] = useState(true)

  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)

  const [editingProd, setEditingProd] = useState<AdminProduct | null>(null)
  const [newStock, setNewStock] = useState('0')
  const [reason, setReason] = useState('Manual stock adjustment')
  const [isSaving, setIsSaving] = useState(false)
  const [modalError, setModalError] = useState<string | null>(null)

  const loadData = useCallback(async () => {
    setIsLoading(true)
    try {
      const [invRes, movRes] = await Promise.all([
        adminService.getInventory({ page, limit: 12, filter, search }),
        adminService.getStockMovements(25),
      ])
      setProducts(invRes.data)
      setSummary(invRes.summary)
      setPagination(invRes.pagination)
      setMovements(movRes)
    } catch (err: any) {
      showToast({ title: 'Load Error', message: err.message, type: 'error' })
    } finally {
      setIsLoading(false)
    }
  }, [page, filter, search, showToast])

  useEffect(() => {
    loadData()
  }, [loadData])

  const openAdjust = (prod: AdminProduct) => {
    setEditingProd(prod)
    setNewStock(String(prod.stock))
    setReason('Restock / Inventory audit')
    setModalError(null)
  }

  const handleAdjustStock = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingProd) return
    setModalError(null)

    const parsed = Number(newStock)
    if (!Number.isInteger(parsed) || parsed < 0) {
      setModalError('Stock quantity must be a non-negative integer (0 or greater).')
      return
    }
    if (reason.trim().length < 2) {
      setModalError('Please enter a brief reason for this adjustment.')
      return
    }

    setIsSaving(true)
    try {
      await adminService.adjustInventory(editingProd.id || editingProd._id!, parsed, reason.trim())
      showToast({ title: 'Inventory Updated', message: `${editingProd.name} stock set to ${parsed} units.` })
      setEditingProd(null)
      loadData()
    } catch (err: any) {
      setModalError(err.message || 'Unable to update stock.')
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <span className="text-[10px] uppercase font-bold tracking-luxury text-champagne-dark block mb-1">
          Stock Control
        </span>
        <h1 className="font-serif text-2xl sm:text-3xl text-chocolate font-normal">
          Inventory Management
        </h1>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 bg-ivory-light border border-chocolate/15 shadow-subtle flex items-center justify-between">
          <div>
            <p className="text-[10px] uppercase font-bold tracking-wider text-espresso/60">Total Units in Stock</p>
            <p className="font-price text-2xl text-chocolate mt-1">{summary.totalUnits}</p>
          </div>
          <Boxes className="w-6 h-6 text-champagne-dark" />
        </div>

        <div className="p-4 bg-ivory-light border border-amber-300 shadow-subtle flex items-center justify-between">
          <div>
            <p className="text-[10px] uppercase font-bold tracking-wider text-amber-800">
              Low-Stock Alerts (≤ {summary.lowStockThreshold})
            </p>
            <p className="font-price text-2xl text-amber-900 mt-1">{summary.lowStockCount}</p>
          </div>
          <AlertTriangle className="w-6 h-6 text-amber-700" />
        </div>

        <div className="p-4 bg-ivory-light border border-red-300 shadow-subtle flex items-center justify-between">
          <div>
            <p className="text-[10px] uppercase font-bold tracking-wider text-red-700">Out-of-Stock Products</p>
            <p className="font-price text-2xl text-red-800 mt-1">{summary.outOfStockCount}</p>
          </div>
          <PackageX className="w-6 h-6 text-red-700" />
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-ivory-light border border-chocolate/15 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'all', label: 'All Stock' },
            { id: 'low', label: 'Low Stock' },
            { id: 'out', label: 'Out of Stock' },
            { id: 'healthy', label: 'Healthy' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setFilter(tab.id)
                setPage(1)
              }}
              className={`px-3 py-1.5 uppercase font-bold tracking-wider border transition-colors ${
                filter === tab.id
                  ? 'bg-chocolate text-ivory border-chocolate'
                  : 'bg-ivory border-chocolate/20 text-chocolate hover:border-chocolate'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative flex items-center bg-ivory border border-chocolate/20 px-3 py-2 w-full sm:w-64">
          <Search className="w-4 h-4 text-chocolate/50 mr-2 shrink-0" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              setPage(1)
            }}
            placeholder="Search product..."
            className="w-full bg-transparent text-chocolate focus:outline-none"
          />
        </div>
      </div>

      {/* Inventory Table */}
      <div className="bg-ivory-light border border-chocolate/15 p-4 sm:p-6 shadow-subtle">
        {isLoading ? (
          <div className="py-12 flex justify-center">
            <Loader2 className="w-7 h-7 animate-spin text-chocolate" />
          </div>
        ) : (
          <>
            {/* Mobile Inventory Cards */}
            <div className="md:hidden space-y-3 text-xs">
              {products.map((prod) => (
                <div key={prod.id || prod._id} className="p-3.5 bg-ivory border border-chocolate/15 space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-semibold text-chocolate truncate">{prod.name}</p>
                      <p className="text-[11px] text-espresso/60 capitalize">{prod.category}</p>
                    </div>
                    {prod.stock === 0 ? (
                      <span className="px-2 py-0.5 bg-red-100 text-red-800 text-[10px] font-bold uppercase shrink-0">
                        Out of Stock
                      </span>
                    ) : prod.stock <= summary.lowStockThreshold ? (
                      <span className="px-2 py-0.5 bg-amber-100 text-amber-900 text-[10px] font-bold uppercase shrink-0">
                        Low Stock
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[10px] font-bold uppercase shrink-0">
                        In Stock
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-chocolate/10">
                    <span className="font-price text-sm text-chocolate">{prod.stock} units</span>
                    <button
                      type="button"
                      onClick={() => openAdjust(prod)}
                      className="px-3 py-1.5 bg-chocolate text-ivory text-[11px] uppercase font-bold tracking-wider"
                    >
                      Update Stock
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop / Tablet Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left text-xs min-w-[580px]">
                <thead>
                  <tr className="border-b border-chocolate/15 text-espresso/60 uppercase tracking-wider text-[10px]">
                    <th className="py-2.5">Product</th>
                    <th className="py-2.5">Category</th>
                    <th className="py-2.5">Current Stock</th>
                    <th className="py-2.5">Health</th>
                    <th className="py-2.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-chocolate/10">
                  {products.map((prod) => (
                    <tr key={prod.id || prod._id} className="hover:bg-ivory/70">
                      <td className="py-3 font-semibold text-chocolate">{prod.name}</td>
                      <td className="py-3 capitalize text-espresso/75">{prod.category}</td>
                      <td className="py-3 font-price text-sm text-chocolate">{prod.stock} units</td>
                      <td className="py-3">
                        {prod.stock === 0 ? (
                          <span className="px-2 py-0.5 bg-red-100 text-red-800 text-[10px] font-bold uppercase">
                            Out of Stock
                          </span>
                        ) : prod.stock <= summary.lowStockThreshold ? (
                          <span className="px-2 py-0.5 bg-amber-100 text-amber-900 text-[10px] font-bold uppercase">
                            Low Stock
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[10px] font-bold uppercase">
                            In Stock
                          </span>
                        )}
                      </td>
                      <td className="py-3 text-right">
                        <button
                          type="button"
                          onClick={() => openAdjust(prod)}
                          className="px-3 py-1.5 bg-chocolate text-ivory text-[11px] uppercase font-bold tracking-wider hover:bg-chocolate-dark transition-colors"
                        >
                          Update Stock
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

      {/* Stock Movement History */}
      <div className="bg-ivory-light border border-chocolate/15 p-4 sm:p-6 shadow-subtle">
        <h2 className="font-serif text-xl text-chocolate mb-4 flex items-center gap-2">
          <History className="w-4 h-4 text-champagne-dark" />
          <span>Recent Stock Movement History</span>
        </h2>

        {movements.length === 0 ? (
          <p className="text-xs text-espresso/60 py-6 text-center">No stock movements recorded yet.</p>
        ) : (
          <>
            {/* Mobile Movement Cards */}
            <div className="md:hidden space-y-2.5 text-xs">
              {movements.map((mov) => (
                <div key={mov.id} className="p-3 bg-ivory border border-chocolate/15 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-chocolate truncate">{mov.productName}</span>
                    <span
                      className={`font-bold shrink-0 ${
                        mov.changeAmount > 0 ? 'text-emerald-800' : mov.changeAmount < 0 ? 'text-red-700' : 'text-espresso/60'
                      }`}
                    >
                      {mov.changeAmount > 0 ? `+${mov.changeAmount}` : mov.changeAmount} ({mov.previousStock}→{mov.newStock})
                    </span>
                  </div>
                  <p className="text-[11px] text-espresso/75">{mov.reason}</p>
                  <p className="text-[10px] text-espresso/55">
                    {mov.changedByEmail || 'System'} • {new Date(mov.createdAt).toLocaleString('en-IN')}
                  </p>
                </div>
              ))}
            </div>

            {/* Desktop / Tablet Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left text-xs min-w-[600px]">
                <thead>
                  <tr className="border-b border-chocolate/15 text-espresso/60 uppercase tracking-wider text-[10px]">
                    <th className="py-2.5">Product</th>
                    <th className="py-2.5">Change</th>
                    <th className="py-2.5">Stock Level</th>
                    <th className="py-2.5">Reason</th>
                    <th className="py-2.5">Actor</th>
                    <th className="py-2.5 text-right">Timestamp</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-chocolate/10">
                  {movements.map((mov) => (
                    <tr key={mov.id}>
                      <td className="py-2.5 font-semibold text-chocolate">{mov.productName}</td>
                      <td className="py-2.5">
                        <span
                          className={`font-bold ${
                            mov.changeAmount > 0 ? 'text-emerald-800' : mov.changeAmount < 0 ? 'text-red-700' : 'text-espresso/60'
                          }`}
                        >
                          {mov.changeAmount > 0 ? `+${mov.changeAmount}` : mov.changeAmount}
                        </span>
                      </td>
                      <td className="py-2.5 text-espresso/75">
                        {mov.previousStock} → <strong className="text-chocolate">{mov.newStock}</strong>
                      </td>
                      <td className="py-2.5 text-espresso/80">{mov.reason}</td>
                      <td className="py-2.5 text-espresso/60">{mov.changedByEmail || 'System'}</td>
                      <td className="py-2.5 text-right text-espresso/60">
                        {new Date(mov.createdAt).toLocaleString('en-IN')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>

      {/* Adjust Stock Modal */}
      {editingProd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-espresso/60 backdrop-blur-sm">
          <div className="w-full max-w-md bg-ivory border border-champagne/40 p-6 shadow-luxury-lg space-y-4 text-xs">
            <div className="flex items-center justify-between pb-3 border-b border-chocolate/15">
              <h2 className="font-serif text-xl text-chocolate">Adjust Stock: {editingProd.name}</h2>
              <button type="button" onClick={() => setEditingProd(null)} className="text-chocolate">
                <X className="w-5 h-5" />
              </button>
            </div>

            {modalError && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-800">{modalError}</div>
            )}

            <form onSubmit={handleAdjustStock} className="space-y-4">
              <div>
                <label className="block uppercase font-bold text-espresso/75 mb-1">
                  New Stock Quantity * (Prev: {editingProd.stock})
                </label>
                <input
                  type="number"
                  min="0"
                  step="1"
                  required
                  value={newStock}
                  onChange={(e) => setNewStock(e.target.value)}
                  className="w-full px-3 py-2.5 bg-ivory-light border border-chocolate/20 text-chocolate focus:outline-none"
                />
              </div>

              <div>
                <label className="block uppercase font-bold text-espresso/75 mb-1">Reason *</label>
                <input
                  type="text"
                  required
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full px-3 py-2.5 bg-ivory-light border border-chocolate/20 text-chocolate focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingProd(null)}
                  className="px-4 py-2 border border-chocolate/25 text-chocolate uppercase font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="px-5 py-2 bg-chocolate text-ivory uppercase font-bold tracking-wider"
                >
                  {isSaving ? 'Saving...' : 'Confirm Stock'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
