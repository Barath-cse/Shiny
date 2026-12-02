import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { User, Lock, Store, LogOut, Save, Loader2 } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { adminService, StoreSettingsRecord } from '../../services/adminService'
import { useNotification } from '../../context/NotificationContext'

export const AdminSettingsPage: React.FC = () => {
  const { user, updateProfile, changePassword, logout } = useAuth()
  const { showToast } = useNotification()
  const navigate = useNavigate()

  const [name, setName] = useState(user?.name || '')
  const [email, setEmail] = useState(user?.email || '')
  const [phone, setPhone] = useState(user?.phone || '')
  const [savingProfile, setSavingProfile] = useState(false)

  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [passError, setPassError] = useState<string | null>(null)
  const [savingPassword, setSavingPassword] = useState(false)

  const [store, setStore] = useState<StoreSettingsRecord>({
    storeName: 'SHINY Anti-Tarnish Atelier',
    tagline: '18K Vacuum PVD Gold on Surgical Stainless Steel',
    supportEmail: 'concierge@shinyjewellery.com',
    supportPhone: '+91 98765 43210',
    currency: 'INR',
    freeShippingThreshold: 1499,
    standardShippingFee: 99,
    lowStockThreshold: 5,
  })
  const [savingStore, setSavingStore] = useState(false)

  useEffect(() => {
    if (user) {
      setName(user.name)
      setEmail(user.email || '')
      setPhone(user.phone || '')
    }
  }, [user])

  useEffect(() => {
    adminService.getSettings().then(setStore).catch(() => {})
  }, [])

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault()
    setSavingProfile(true)
    const res = await updateProfile({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
    })
    setSavingProfile(false)
    if (res.success) {
      showToast({ title: 'Profile Updated', message: 'Administrator details saved.' })
    } else {
      showToast({ title: 'Update Failed', message: res.error, type: 'error' })
    }
  }

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setPassError(null)
    if (newPassword.length < 6) {
      return setPassError('New password must be at least 6 characters.')
    }
    if (newPassword !== confirmPassword) {
      return setPassError('New password and confirmation do not match.')
    }

    setSavingPassword(true)
    const res = await changePassword(currentPassword, newPassword)
    setSavingPassword(false)

    if (res.success) {
      setCurrentPassword('')
      setNewPassword('')
      setConfirmPassword('')
      showToast({ title: 'Password Updated', message: 'Security password changed successfully.' })
    } else {
      setPassError(res.error || 'Failed to update password.')
    }
  }

  const handleSaveStore = async (e: React.FormEvent) => {
    e.preventDefault()
    setSavingStore(true)
    try {
      const updated = await adminService.updateSettings({
        storeName: store.storeName,
        tagline: store.tagline,
        supportEmail: store.supportEmail,
        supportPhone: store.supportPhone,
        freeShippingThreshold: Number(store.freeShippingThreshold),
        standardShippingFee: Number(store.standardShippingFee),
        lowStockThreshold: Number(store.lowStockThreshold),
      })
      setStore(updated)
      showToast({ title: 'Store Settings Saved', message: 'Atelier configuration updated.' })
    } catch (err: any) {
      showToast({ title: 'Save Failed', message: err.message, type: 'error' })
    } finally {
      setSavingStore(false)
    }
  }

  const handleLogout = async () => {
    await logout()
    navigate('/admin/login', { replace: true })
  }

  return (
    <div className="max-w-4xl space-y-6 text-xs">
      <div>
        <span className="text-[10px] uppercase font-bold tracking-luxury text-champagne-dark block mb-1">
          Configuration &amp; Security
        </span>
        <h1 className="font-serif text-2xl sm:text-3xl text-chocolate font-normal">
          Admin Settings
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Admin Profile */}
        <form onSubmit={handleSaveProfile} className="bg-ivory-light border border-chocolate/15 p-5 sm:p-6 shadow-subtle space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-chocolate/10">
            <User className="w-4 h-4 text-champagne-dark" />
            <h2 className="font-serif text-lg text-chocolate">Administrator Profile</h2>
          </div>

          <div>
            <label className="block uppercase font-bold text-espresso/75 mb-1">Full Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 bg-ivory border border-chocolate/20 text-chocolate focus:outline-none"
            />
          </div>

          <div>
            <label className="block uppercase font-bold text-espresso/75 mb-1">Admin Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 bg-ivory border border-chocolate/20 text-chocolate focus:outline-none"
            />
          </div>

          <div>
            <label className="block uppercase font-bold text-espresso/75 mb-1">Contact Phone</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-3 py-2 bg-ivory border border-chocolate/20 text-chocolate focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={savingProfile}
            className="w-full sm:w-auto justify-center px-4 py-2.5 bg-chocolate text-ivory uppercase font-bold tracking-wider inline-flex items-center gap-2"
          >
            {savingProfile ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5 text-champagne" />}
            <span>Save Profile</span>
          </button>
        </form>

        {/* Change Password */}
        <form onSubmit={handleChangePassword} className="bg-ivory-light border border-chocolate/15 p-5 sm:p-6 shadow-subtle space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-chocolate/10">
            <Lock className="w-4 h-4 text-champagne-dark" />
            <h2 className="font-serif text-lg text-chocolate">Change Security Password</h2>
          </div>

          {passError && (
            <div className="p-2.5 bg-red-50 border border-red-200 text-red-800">{passError}</div>
          )}

          <div>
            <label className="block uppercase font-bold text-espresso/75 mb-1">Current Password</label>
            <input
              type="password"
              required
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full px-3 py-2 bg-ivory border border-chocolate/20 text-chocolate focus:outline-none"
            />
          </div>

          <div>
            <label className="block uppercase font-bold text-espresso/75 mb-1">New Password</label>
            <input
              type="password"
              required
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full px-3 py-2 bg-ivory border border-chocolate/20 text-chocolate focus:outline-none"
            />
          </div>

          <div>
            <label className="block uppercase font-bold text-espresso/75 mb-1">Confirm New Password</label>
            <input
              type="password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full px-3 py-2 bg-ivory border border-chocolate/20 text-chocolate focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={savingPassword}
            className="w-full sm:w-auto px-4 py-2.5 border border-chocolate text-chocolate hover:bg-chocolate hover:text-ivory uppercase font-bold tracking-wider transition-colors"
          >
            {savingPassword ? 'Updating...' : 'Update Password'}
          </button>
        </form>
      </div>

      {/* Store Settings */}
      <form onSubmit={handleSaveStore} className="bg-ivory-light border border-chocolate/15 p-5 sm:p-6 shadow-subtle space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-chocolate/10">
          <Store className="w-4 h-4 text-champagne-dark" />
          <h2 className="font-serif text-lg text-chocolate">Store Information &amp; Thresholds</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block uppercase font-bold text-espresso/75 mb-1">Store Name</label>
            <input
              type="text"
              value={store.storeName}
              onChange={(e) => setStore({ ...store, storeName: e.target.value })}
              className="w-full px-3 py-2 bg-ivory border border-chocolate/20 text-chocolate focus:outline-none"
            />
          </div>

          <div>
            <label className="block uppercase font-bold text-espresso/75 mb-1">Brand Tagline</label>
            <input
              type="text"
              value={store.tagline}
              onChange={(e) => setStore({ ...store, tagline: e.target.value })}
              className="w-full px-3 py-2 bg-ivory border border-chocolate/20 text-chocolate focus:outline-none"
            />
          </div>

          <div>
            <label className="block uppercase font-bold text-espresso/75 mb-1">Support Email</label>
            <input
              type="email"
              value={store.supportEmail}
              onChange={(e) => setStore({ ...store, supportEmail: e.target.value })}
              className="w-full px-3 py-2 bg-ivory border border-chocolate/20 text-chocolate focus:outline-none"
            />
          </div>

          <div>
            <label className="block uppercase font-bold text-espresso/75 mb-1">Support Phone</label>
            <input
              type="text"
              value={store.supportPhone}
              onChange={(e) => setStore({ ...store, supportPhone: e.target.value })}
              className="w-full px-3 py-2 bg-ivory border border-chocolate/20 text-chocolate focus:outline-none"
            />
          </div>

          <div>
            <label className="block uppercase font-bold text-espresso/75 mb-1">Free Shipping Threshold (₹)</label>
            <input
              type="number"
              min="0"
              value={store.freeShippingThreshold}
              onChange={(e) => setStore({ ...store, freeShippingThreshold: Number(e.target.value) })}
              className="w-full px-3 py-2 bg-ivory border border-chocolate/20 text-chocolate focus:outline-none"
            />
          </div>

          <div>
            <label className="block uppercase font-bold text-espresso/75 mb-1">Standard Shipping Fee (₹)</label>
            <input
              type="number"
              min="0"
              value={store.standardShippingFee}
              onChange={(e) => setStore({ ...store, standardShippingFee: Number(e.target.value) })}
              className="w-full px-3 py-2 bg-ivory border border-chocolate/20 text-chocolate focus:outline-none"
            />
          </div>

          <div>
            <label className="block uppercase font-bold text-espresso/75 mb-1">Low-Stock Alert Threshold</label>
            <input
              type="number"
              min="1"
              value={store.lowStockThreshold}
              onChange={(e) => setStore({ ...store, lowStockThreshold: Number(e.target.value) })}
              className="w-full px-3 py-2 bg-ivory border border-chocolate/20 text-chocolate focus:outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={savingStore}
          className="w-full sm:w-auto justify-center px-5 py-2.5 bg-chocolate text-ivory uppercase font-bold tracking-wider inline-flex items-center gap-2"
        >
          {savingStore ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5 text-champagne" />}
          <span>Save Store Configuration</span>
        </button>
      </form>

      {/* Session Logout */}
      <div className="bg-ivory-light border border-chocolate/15 p-5 sm:p-6 shadow-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-lg text-chocolate">Administrator Session</h2>
          <p className="text-espresso/65 mt-0.5">
            Securely end your current administrator session and clear authentication cookies.
          </p>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="px-4 py-2.5 border border-red-300 text-red-700 hover:bg-red-50 uppercase font-bold tracking-wider inline-flex items-center gap-2 self-start sm:self-auto"
        >
          <LogOut className="w-4 h-4" />
          <span>Secure Logout</span>
        </button>
      </div>
    </div>
  )
}
