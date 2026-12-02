import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  IndianRupee,
  ShoppingBag,
  Users,
  Gem,
  Clock,
  AlertTriangle,
  ArrowRight,
  Loader2,
  AlertCircle,
} from 'lucide-react'
import { adminService, DashboardAnalytics } from '../../services/adminService'
import { formatPrice } from '../../utils/cn'
import { OrderStatusBadge } from '../../components/admin/StatusBadge'

export const AdminDashboardPage: React.FC = () => {
  const [range, setRange] = useState<'7d' | '30d' | '90d'>('30d')
  const [data, setData] = useState<DashboardAnalytics | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)

  useEffect(() => {
    let mounted = true
    setIsLoading(true)
    setError(null)

    adminService
      .getDashboard(range)
      .then((res) => {
        if (mounted) {
          setData(res)
          setIsLoading(false)
        }
      })
      .catch((err) => {
        if (mounted) {
          setError(err.message || 'Failed to load dashboard analytics.')
          setIsLoading(false)
        }
      })

    return () => {
      mounted = false
    }
  }, [range])

  if (isLoading && !data) {
    return (
      <div className="py-24 flex flex-col items-center justify-center text-center">
        <Loader2 className="w-8 h-8 animate-spin text-chocolate mb-3" />
        <p className="text-xs uppercase tracking-luxury text-espresso/60 font-bold">
          Aggregating Store Analytics...
        </p>
      </div>
    )
  }

  if (error && !data) {
    return (
      <div className="p-6 bg-red-50 border border-red-200 text-red-800 text-xs flex items-start gap-3">
        <AlertCircle className="w-5 h-5 shrink-0" />
        <div>
          <p className="font-bold uppercase tracking-wider">Dashboard Data Unavailable</p>
          <p className="mt-1">{error}</p>
        </div>
      </div>
    )
  }

  if (!data) return null

  const { kpis, revenueChart, orderStatusBreakdown, recentOrders, bestSellingProducts, lowStockAlerts } = data

  const kpiCards = [
    {
      label: 'Confirmed Revenue',
      value: formatPrice(kpis.totalRevenue),
      sub: `Gross Orders: ${formatPrice(kpis.grossOrderValue)}`,
      icon: IndianRupee,
    },
    {
      label: 'Total Orders',
      value: String(kpis.totalOrders),
      sub: 'All time customer orders',
      icon: ShoppingBag,
    },
    {
      label: 'Customers',
      value: String(kpis.totalCustomers),
      sub: 'Registered active buyers',
      icon: Users,
    },
    {
      label: 'Active Products',
      value: String(kpis.totalActiveProducts),
      sub: 'Live in boutique catalogue',
      icon: Gem,
    },
    {
      label: 'Pending Orders',
      value: String(kpis.pendingOrders),
      sub: 'Awaiting fulfilment action',
      icon: Clock,
      highlight: kpis.pendingOrders > 0,
    },
    {
      label: 'Low-Stock Alerts',
      value: String(kpis.lowStockProducts),
      sub: `Threshold ≤ ${kpis.lowStockThreshold} units`,
      icon: AlertTriangle,
      danger: kpis.lowStockProducts > 0,
    },
  ]

  // Build SVG Revenue Area Chart Geometry
  const chartW = 720
  const chartH = 220
  const padX = 28
  const padY = 20
  const maxVal = Math.max(1000, ...revenueChart.map((d) => d.revenue))
  const points = revenueChart.map((d, i) => {
    const x =
      revenueChart.length > 1
        ? padX + (i / (revenueChart.length - 1)) * (chartW - padX * 2)
        : chartW / 2
    const y = chartH - padY - (d.revenue / maxVal) * (chartH - padY * 2)
    return { x, y, ...d }
  })
  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')
  const areaPath =
    points.length > 0
      ? `${linePath} L ${points[points.length - 1].x} ${chartH - padY} L ${points[0].x} ${chartH - padY} Z`
      : ''

  const totalStatusCount = Math.max(
    1,
    orderStatusBreakdown.reduce((acc, s) => acc + s.count, 0)
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-luxury text-champagne-dark block mb-1">
            Store Intelligence
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl text-chocolate font-normal">
            Atelier Executive Overview
          </h1>
        </div>

        {/* Date Range Selector */}
        <div className="inline-flex flex-wrap border border-chocolate/20 bg-ivory-light p-0.5 self-start sm:self-auto">
          {(['7d', '30d', '90d'] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRange(r)}
              className={`px-2.5 sm:px-3 py-1.5 text-[10px] sm:text-[11px] uppercase font-bold tracking-wider transition-colors ${
                range === r ? 'bg-chocolate text-ivory' : 'text-chocolate/70 hover:text-chocolate'
              }`}
            >
              {r === '7d' ? 'Last 7 Days' : r === '30d' ? 'Last 30 Days' : 'Last 90 Days'}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3 sm:gap-4">
        {kpiCards.map((card) => {
          const Icon = card.icon
          return (
            <div
              key={card.label}
              className={`p-3.5 sm:p-4 bg-ivory-light border shadow-subtle ${
                card.danger
                  ? 'border-red-300'
                  : card.highlight
                  ? 'border-amber-300'
                  : 'border-chocolate/15'
              }`}
            >
              <div className="flex items-center justify-between gap-1 text-espresso/60 mb-1.5 sm:mb-2">
                <span className="text-[9px] sm:text-[10px] uppercase font-bold tracking-wider truncate">{card.label}</span>
                <Icon
                  className={`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 ${
                    card.danger ? 'text-red-700' : 'text-champagne-dark'
                  }`}
                />
              </div>
              <p className="font-price text-lg sm:text-2xl text-chocolate font-normal truncate">{card.value}</p>
              <p className="text-[10px] sm:text-[11px] text-espresso/60 mt-1 truncate">{card.sub}</p>
            </div>
          )
        })}
      </div>

      {/* Charts Row: Revenue Chart + Order Status Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Revenue Trend Chart */}
        <div className="lg:col-span-8 bg-ivory-light border border-chocolate/15 p-5 sm:p-6 shadow-subtle">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div>
              <h2 className="font-serif text-xl text-chocolate font-normal">
                Revenue &amp; Order Trend
              </h2>
              <p className="text-xs text-espresso/60">
                Daily order value across the selected {range} window
              </p>
            </div>
            {hoveredIdx !== null && points[hoveredIdx] && (
              <div className="px-3 py-1.5 bg-espresso text-ivory text-xs flex items-center gap-3">
                <span className="text-champagne font-semibold">{points[hoveredIdx].label}</span>
                <span className="font-price">{formatPrice(points[hoveredIdx].revenue)}</span>
                <span className="text-ivory/70">({points[hoveredIdx].orders} orders)</span>
              </div>
            )}
          </div>

          <div className="w-full">
            <svg viewBox={`0 0 ${chartW} ${chartH}`} className="w-full h-44 sm:h-56">
              <defs>
                <linearGradient id="shinyRevGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#C7A47A" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#C7A47A" stopOpacity="0.02" />
                </linearGradient>
              </defs>

              {/* Horizontal guidelines */}
              {[0.25, 0.5, 0.75, 1].map((frac) => {
                const y = chartH - padY - frac * (chartH - padY * 2)
                return (
                  <g key={frac}>
                    <line
                      x1={padX}
                      y1={y}
                      x2={chartW - padX}
                      y2={y}
                      stroke="#60351F"
                      strokeOpacity="0.1"
                      strokeDasharray="3 3"
                    />
                  </g>
                )
              })}

              {areaPath && <path d={areaPath} fill="url(#shinyRevGrad)" />}
              {linePath && (
                <path
                  d={linePath}
                  fill="none"
                  stroke="#60351F"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
              )}

              {points.map((pt, idx) => (
                <g
                  key={pt.date}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  className="cursor-pointer"
                >
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={hoveredIdx === idx ? 5 : 2.5}
                    fill={hoveredIdx === idx ? '#C7A47A' : '#60351F'}
                    stroke="#F4EBDD"
                    strokeWidth="1.5"
                  />
                  <rect
                    x={pt.x - 8}
                    y={0}
                    width={16}
                    height={chartH}
                    fill="transparent"
                  />
                </g>
              ))}
            </svg>
          </div>
          <div className="flex justify-between text-[10px] uppercase tracking-wider text-espresso/55 mt-2 px-1">
            <span>{revenueChart[0]?.label}</span>
            <span>{revenueChart[Math.floor(revenueChart.length / 2)]?.label}</span>
            <span>{revenueChart[revenueChart.length - 1]?.label}</span>
          </div>
        </div>

        {/* Order Status Breakdown */}
        <div className="lg:col-span-4 bg-ivory-light border border-chocolate/15 p-5 sm:p-6 shadow-subtle flex flex-col justify-between">
          <div>
            <h2 className="font-serif text-xl text-chocolate font-normal mb-1">
              Order Status Breakdown
            </h2>
            <p className="text-xs text-espresso/60 mb-5">
              Distribution across fulfilment stages
            </p>

            <div className="space-y-4">
              {orderStatusBreakdown.map((item) => {
                const pct = Math.round((item.count / totalStatusCount) * 100)
                return (
                  <div key={item.status} className="space-y-1.5 text-xs">
                    <div className="flex items-center justify-between">
                      <OrderStatusBadge status={item.status} />
                      <span className="font-semibold text-chocolate">
                        {item.count} <span className="text-espresso/50 font-normal">({pct}%)</span>
                      </span>
                    </div>
                    <div className="w-full h-2 bg-chocolate/10 overflow-hidden">
                      <div
                        className="h-full bg-chocolate transition-all duration-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <Link
            to="/admin/orders"
            className="mt-6 pt-4 border-t border-chocolate/10 inline-flex items-center gap-1.5 text-xs uppercase font-bold tracking-wider text-chocolate hover:text-champagne-dark"
          >
            <span>Manage All Orders</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Bottom Row: Recent Orders + Best Sellers + Low Stock */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Recent Orders Table */}
        <div className="xl:col-span-7 bg-ivory-light border border-chocolate/15 p-5 sm:p-6 shadow-subtle">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-serif text-xl text-chocolate font-normal">Recent Orders</h2>
            <Link
              to="/admin/orders"
              className="text-xs uppercase font-bold tracking-wider text-champagne-dark hover:text-chocolate inline-flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {recentOrders.length === 0 ? (
            <p className="text-xs text-espresso/60 py-8 text-center">No customer orders recorded yet.</p>
          ) : (
            <>
              {/* Mobile Order Cards */}
              <div className="md:hidden space-y-2.5 text-xs">
                {recentOrders.map((ord) => (
                  <Link
                    key={ord.id || ord.orderNumber}
                    to={`/admin/orders/${ord.id || ord.orderNumber}`}
                    className="block p-3 bg-ivory border border-chocolate/15 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono font-bold text-chocolate">#{ord.orderNumber}</span>
                      <OrderStatusBadge status={ord.status} />
                    </div>
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="text-espresso/80 truncate">{ord.customerName}</span>
                      <span className="font-price text-chocolate font-semibold">{formatPrice(ord.total)}</span>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Desktop / Tablet Table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-chocolate/15 text-espresso/60 uppercase tracking-wider text-[10px]">
                      <th className="py-2.5">Order</th>
                      <th className="py-2.5">Customer</th>
                      <th className="py-2.5">Total</th>
                      <th className="py-2.5">Status</th>
                      <th className="py-2.5 text-right">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-chocolate/10">
                    {recentOrders.map((ord) => (
                      <tr key={ord.id || ord.orderNumber} className="hover:bg-ivory/70 transition-colors">
                        <td className="py-3 font-mono font-bold text-chocolate">
                          <Link to={`/admin/orders/${ord.id || ord.orderNumber}`} className="hover:underline">
                            #{ord.orderNumber}
                          </Link>
                        </td>
                        <td className="py-3 text-espresso/85">{ord.customerName}</td>
                        <td className="py-3 font-price text-chocolate">{formatPrice(ord.total)}</td>
                        <td className="py-3">
                          <OrderStatusBadge status={ord.status} />
                        </td>
                        <td className="py-3 text-right text-espresso/60">
                          {new Date(ord.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>

        {/* Best Sellers & Low Stock */}
        <div className="xl:col-span-5 space-y-6">
          {/* Best-Selling Products */}
          <div className="bg-ivory-light border border-chocolate/15 p-5 sm:p-6 shadow-subtle">
            <h2 className="font-serif text-xl text-chocolate font-normal mb-4">Best-Selling Pieces</h2>
            {bestSellingProducts.length === 0 ? (
              <p className="text-xs text-espresso/60 py-4 text-center">
                Sales rankings populate once orders are placed.
              </p>
            ) : (
              <div className="space-y-3">
                {bestSellingProducts.map((p) => (
                  <div key={p._id} className="flex items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={p.image}
                        alt={p.name}
                        className="w-10 h-10 object-cover border border-chocolate/15 shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="font-semibold text-chocolate truncate">{p.name}</p>
                        <p className="text-[11px] text-espresso/60 capitalize">{p.unitsSold} units sold</p>
                      </div>
                    </div>
                    <span className="font-price text-chocolate shrink-0">{formatPrice(p.revenue)}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Low-Stock Alerts */}
          <div className="bg-ivory-light border border-chocolate/15 p-5 sm:p-6 shadow-subtle">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-serif text-xl text-chocolate font-normal">Low-Stock Alerts</h2>
              <Link
                to="/admin/inventory"
                className="text-xs uppercase font-bold tracking-wider text-champagne-dark hover:text-chocolate"
              >
                Restock
              </Link>
            </div>
            {lowStockAlerts.length === 0 ? (
              <p className="text-xs text-emerald-800 font-medium py-3">
                All active products are well stocked.
              </p>
            ) : (
              <div className="space-y-2.5 text-xs">
                {lowStockAlerts.map((item) => (
                  <div
                    key={item.slug}
                    className="flex items-center justify-between gap-3 p-2.5 bg-ivory border border-chocolate/10"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold text-chocolate truncate">{item.name}</p>
                      <p className="text-[11px] text-espresso/60 capitalize">{item.category}</p>
                    </div>
                    <span
                      className={`px-2 py-0.5 text-[10px] font-bold uppercase shrink-0 ${
                        item.stock === 0
                          ? 'bg-red-100 text-red-800'
                          : 'bg-amber-100 text-amber-900'
                      }`}
                    >
                      {item.stock === 0 ? 'Out of Stock' : `${item.stock} left`}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
