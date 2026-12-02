import React, { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Search, Edit2, Power, RotateCcw, Loader2, AlertCircle } from 'lucide-react'
import { adminService, AdminProduct, AdminCategory, PaginationMeta } from '../../services/adminService'
import { AdminPagination } from '../../components/admin/AdminPagination'
import { formatPrice } from '../../utils/cn'
import { useNotification } from '../../context/NotificationContext'

export const AdminProductsPage: React.FC = () => {
  const { showToast } = useNotification()
  const [products, setProducts] = useState<AdminProduct[]>([])
  const [categories, setCategories] = useState<AdminCategory[]>([])
  const [pagination, setPagination] = useState<PaginationMeta>({ page: 1, limit: 10, total: 0, totalPages: 1 })
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [availability, setAvailability] = useState('all')
  const [sort, setSort] = useState('newest')
  const [page, setPage] = useState(1)

  const fetchProducts = useCallback(async () => {
    setIsLoading(true)
    setError(null)
    try {
      const res = await adminService.getProducts({ page, limit: 10, search, category, availability, sort })
      setProducts(res.data)
      setPagination(res.pagination)
    } catch (err: any) {
      setError(err.message || 'Failed to load products.')
    } finally {
      setIsLoading(false)
    }
  }, [page, search, category, availability, sort])

  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])

  useEffect(() => {
    adminService.getCategories().then(setCategories).catch(() => {})
  }, [])

  const handleToggleActive = async (prod: AdminProduct) => {
    const id = prod.id || prod._id!
    try {
      if (prod.isActive) {
        await adminService.deactivateProduct(id)
        showToast({ title: 'Product Deactivated', message: `${prod.name} hidden from storefront.` })
      } else {
        await adminService.updateProduct(id, { isActive: true })
        showToast({ title: 'Product Reactivated', message: `${prod.name} is now live.` })
      }
      fetchProducts()
    } catch (err: any) {
      showToast({ title: 'Action Failed', message: err.message, type: 'error' })
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-luxury text-champagne-dark block mb-1">
            Catalogue Management
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl text-chocolate font-normal">
            Jewellery Products
          </h1>
        </div>

        <Link
          to="/admin/products/new"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-chocolate hover:bg-chocolate-dark text-ivory text-xs uppercase font-bold tracking-luxury transition-colors shadow-subtle"
        >
          <Plus className="w-4 h-4 text-champagne" />
          <span>Add New Product</span>
        </Link>
      </div>

      {/* Filters Toolbar */}
      <div className="bg-ivory-light border border-chocolate/15 p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
        <div className="relative flex items-center bg-ivory border border-chocolate/20 px-3 py-2">
          <Search className="w-4 h-4 text-chocolate/50 mr-2 shrink-0" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              setPage(1)
            }}
            placeholder="Search by product name..."
            className="w-full bg-transparent text-chocolate focus:outline-none"
          />
        </div>

        <select
          value={category}
          onChange={(e) => {
            setCategory(e.target.value)
            setPage(1)
          }}
          className="bg-ivory border border-chocolate/20 px-3 py-2 text-chocolate focus:outline-none"
        >
          <option value="all">All Categories</option>
          {categories.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>

        <select
          value={availability}
          onChange={(e) => {
            setAvailability(e.target.value)
            setPage(1)
          }}
          className="bg-ivory border border-chocolate/20 px-3 py-2 text-chocolate focus:outline-none"
        >
          <option value="all">All Availability</option>
          <option value="active">Active Only</option>
          <option value="inactive">Deactivated</option>
          <option value="low-stock">Low Stock</option>
          <option value="out-of-stock">Out of Stock</option>
        </select>

        <select
          value={sort}
          onChange={(e) => {
            setSort(e.target.value)
            setPage(1)
          }}
          className="bg-ivory border border-chocolate/20 px-3 py-2 text-chocolate focus:outline-none"
        >
          <option value="newest">Date: Newest First</option>
          <option value="oldest">Date: Oldest First</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="stock-asc">Stock: Low to High</option>
          <option value="stock-desc">Stock: High to Low</option>
        </select>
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
        ) : products.length === 0 ? (
          <p className="py-12 text-center text-xs text-espresso/60">No products match your filters.</p>
        ) : (
          <>
            {/* Mobile Product Cards */}
            <div className="md:hidden space-y-3 text-xs">
              {products.map((prod) => {
                const id = prod.id || prod._id!
                return (
                  <div key={id} className="p-3.5 bg-ivory border border-chocolate/15 space-y-3">
                    <div className="flex items-start gap-3">
                      <img
                        src={prod.images?.[0]}
                        alt={prod.name}
                        className="w-14 h-14 object-cover border border-chocolate/15 shrink-0 bg-ivory-light"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <p className="font-semibold text-chocolate truncate">{prod.name}</p>
                          <span
                            className={`px-2 py-0.5 text-[9px] font-bold uppercase border shrink-0 ${
                              prod.isActive
                                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                                : 'bg-stone-100 text-stone-600 border-stone-300'
                            }`}
                          >
                            {prod.isActive ? 'Active' : 'Inactive'}
                          </span>
                        </div>
                        <p className="text-[11px] text-espresso/60 capitalize mt-0.5">{prod.category}</p>
                        <div className="flex items-center justify-between gap-2 mt-1.5">
                          <span className="font-price text-sm text-chocolate">{formatPrice(prod.price)}</span>
                          <span
                            className={`text-[11px] font-semibold ${
                              prod.stock === 0 ? 'text-red-700' : prod.stock <= 5 ? 'text-amber-800' : 'text-chocolate'
                            }`}
                          >
                            {prod.stock} in stock
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-2 border-t border-chocolate/10">
                      <Link
                        to={`/admin/products/${id}/edit`}
                        className="flex-1 py-2 text-center border border-chocolate/20 text-chocolate font-bold uppercase tracking-wider bg-ivory-light inline-flex items-center justify-center gap-1.5"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleToggleActive(prod)}
                        className={`flex-1 py-2 border font-bold uppercase tracking-wider bg-ivory-light inline-flex items-center justify-center gap-1.5 ${
                          prod.isActive
                            ? 'border-red-200 text-red-700'
                            : 'border-emerald-200 text-emerald-800'
                        }`}
                      >
                        {prod.isActive ? <Power className="w-3.5 h-3.5" /> : <RotateCcw className="w-3.5 h-3.5" />}
                        <span>{prod.isActive ? 'Deactivate' : 'Reactivate'}</span>
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Desktop / Tablet Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left text-xs min-w-[680px]">
                <thead>
                  <tr className="border-b border-chocolate/15 text-espresso/60 uppercase tracking-wider text-[10px]">
                    <th className="py-3">Product</th>
                    <th className="py-3">Category</th>
                    <th className="py-3">Price</th>
                    <th className="py-3">Stock</th>
                    <th className="py-3">Labels</th>
                    <th className="py-3">Status</th>
                    <th className="py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-chocolate/10">
                  {products.map((prod) => {
                    const id = prod.id || prod._id!
                    return (
                      <tr key={id} className="hover:bg-ivory/70 transition-colors">
                        <td className="py-3 pr-3">
                          <div className="flex items-center gap-3">
                            <img
                              src={prod.images?.[0]}
                              alt={prod.name}
                              className="w-11 h-11 object-cover border border-chocolate/15 shrink-0 bg-ivory"
                            />
                            <div className="min-w-0">
                              <p className="font-semibold text-chocolate truncate max-w-[200px]">
                                {prod.name}
                              </p>
                              <p className="text-[11px] text-espresso/55 font-mono truncate max-w-[200px]">
                                {prod.slug}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 capitalize text-espresso/80">{prod.category}</td>
                        <td className="py-3 font-price text-chocolate">
                          {formatPrice(prod.price)}
                          {prod.originalPrice && prod.originalPrice > prod.price && (
                            <span className="block text-[10px] text-espresso/45 line-through">
                              {formatPrice(prod.originalPrice)}
                            </span>
                          )}
                        </td>
                        <td className="py-3">
                          <span
                            className={`font-semibold ${
                              prod.stock === 0
                                ? 'text-red-700'
                                : prod.stock <= 5
                                ? 'text-amber-800'
                                : 'text-chocolate'
                            }`}
                          >
                            {prod.stock} units
                          </span>
                        </td>
                        <td className="py-3 space-x-1">
                          {prod.isBestSeller && (
                            <span className="px-2 py-0.5 bg-champagne/25 text-chocolate text-[10px] font-bold uppercase">
                              Best Seller
                            </span>
                          )}
                          {prod.isNewArrival && (
                            <span className="px-2 py-0.5 bg-chocolate/10 text-chocolate text-[10px] font-bold uppercase">
                              New
                            </span>
                          )}
                        </td>
                        <td className="py-3">
                          <span
                            className={`px-2 py-0.5 text-[10px] font-bold uppercase border ${
                              prod.isActive
                                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                                : 'bg-stone-100 text-stone-600 border-stone-300'
                            }`}
                          >
                            {prod.isActive ? 'Active' : 'Inactive'}
                          </span>
                        </td>
                        <td className="py-3 text-right">
                          <div className="inline-flex items-center gap-2">
                            <Link
                              to={`/admin/products/${id}/edit`}
                              className="p-1.5 border border-chocolate/20 text-chocolate hover:border-chocolate bg-ivory"
                              title="Edit product"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </Link>
                            <button
                              type="button"
                              onClick={() => handleToggleActive(prod)}
                              className={`p-1.5 border bg-ivory ${
                                prod.isActive
                                  ? 'border-red-200 text-red-700 hover:border-red-400'
                                  : 'border-emerald-200 text-emerald-800 hover:border-emerald-400'
                              }`}
                              title={prod.isActive ? 'Deactivate product' : 'Reactivate product'}
                            >
                              {prod.isActive ? <Power className="w-3.5 h-3.5" /> : <RotateCcw className="w-3.5 h-3.5" />}
                            </button>
                          </div>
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
