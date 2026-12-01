import React from 'react'
import { Package, TrendingUp, ShoppingBag, ShieldCheck } from 'lucide-react'
import { products } from '../../data/products'

export const AdminDashboardPage: React.FC = () => {
  return (
    <div className="space-y-8 font-sans">
      <div>
        <h1 className="font-serif text-3xl text-chocolate font-normal">
          Catalogue & Store Management
        </h1>
        <p className="text-xs text-espresso/70 mt-1">
          Monitor jewellery inventory, product variants, and incoming orders.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="p-5 bg-ivory-light border border-chocolate/15 shadow-subtle">
          <div className="flex items-center justify-between text-espresso/60 mb-2">
            <span className="text-xs uppercase font-bold tracking-wider">Total Products</span>
            <Package className="w-4 h-4 text-champagne-dark" />
          </div>
          <span className="font-price text-3xl text-chocolate">{products.length}</span>
          <span className="block text-[11px] text-emerald-800 mt-1 font-medium">All active in catalogue</span>
        </div>

        <div className="p-5 bg-ivory-light border border-chocolate/15 shadow-subtle">
          <div className="flex items-center justify-between text-espresso/60 mb-2">
            <span className="text-xs uppercase font-bold tracking-wider">Categories</span>
            <ShoppingBag className="w-4 h-4 text-champagne-dark" />
          </div>
          <span className="font-price text-3xl text-chocolate">4</span>
          <span className="block text-[11px] text-espresso/60 mt-1">Rings, Necklaces, Earrings, Bracelets</span>
        </div>

        <div className="p-5 bg-ivory-light border border-chocolate/15 shadow-subtle">
          <div className="flex items-center justify-between text-espresso/60 mb-2">
            <span className="text-xs uppercase font-bold tracking-wider">Active Promo Codes</span>
            <TrendingUp className="w-4 h-4 text-champagne-dark" />
          </div>
          <span className="font-price text-3xl text-chocolate">3</span>
          <span className="block text-[11px] text-espresso/60 mt-1">SHINY10, WELCOME15, SPARKLE500</span>
        </div>

        <div className="p-5 bg-ivory-light border border-chocolate/15 shadow-subtle">
          <div className="flex items-center justify-between text-espresso/60 mb-2">
            <span className="text-xs uppercase font-bold tracking-wider">Anti-Tarnish Coating</span>
            <ShieldCheck className="w-4 h-4 text-champagne-dark" />
          </div>
          <span className="font-price text-3xl text-chocolate">18K PVD</span>
          <span className="block text-[11px] text-emerald-800 mt-1 font-medium">316L Surgical Stainless Steel</span>
        </div>
      </div>

      <div className="bg-ivory-light border border-chocolate/15 shadow-subtle p-6">
        <h2 className="font-serif text-xl text-chocolate mb-4">Product Inventory Snapshot</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-chocolate/15 text-espresso/60 uppercase tracking-wider">
                <th className="py-2.5">Piece</th>
                <th className="py-2.5">Category</th>
                <th className="py-2.5">Price</th>
                <th className="py-2.5">Stock</th>
                <th className="py-2.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-chocolate/10">
              {products.slice(0, 6).map((p) => (
                <tr key={p.id}>
                  <td className="py-3 flex items-center gap-3">
                    <img
                      src={p.images?.[0] || p.image}
                      alt={p.name}
                      className="w-9 h-11 object-cover border border-chocolate/10"
                    />
                    <span className="font-medium text-chocolate">{p.name}</span>
                  </td>
                  <td className="py-3 capitalize text-espresso/70">{p.category}</td>
                  <td className="py-3 font-price font-normal text-chocolate">₹{p.price.toLocaleString('en-IN')}</td>
                  <td className="py-3">{p.stock} units</td>
                  <td className="py-3">
                    <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 font-bold text-[10px] uppercase">
                      In Stock
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
