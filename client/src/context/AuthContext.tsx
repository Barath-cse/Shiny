import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { api, ApiClientError } from '../services/api'

export interface SavedAddress {
  id: string
  flatNo: string
  street: string
  city: string
  state: string
  pinCode: string
  label?: string
  isDefault: boolean
}

export interface User {
  id: string
  name: string
  email: string
  role: 'customer' | 'admin'
  phone?: string
  isActive?: boolean
  lastLoginAt?: string
  savedAddresses?: SavedAddress[]
  createdAt?: string
}

interface AuthContextType {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isAdmin: boolean
  isInitializing: boolean
  login: (email: string, password: string) => Promise<{ success: boolean; user?: User; error?: string }>
  register: (name: string, email: string, password: string, phone?: string) => Promise<{ success: boolean; user?: User; error?: string }>
  logout: () => Promise<void>
  updateProfile: (data: Partial<Pick<User, 'name' | 'phone' | 'email'>>) => Promise<{ success: boolean; error?: string }>
  changePassword: (currentPassword: string, newPassword: string) => Promise<{ success: boolean; error?: string }>
  saveUserAddress: (address: Omit<SavedAddress, 'id' | 'isDefault'> & { label?: string; isDefault?: boolean }) => Promise<{ success: boolean; error?: string }>
  deleteUserAddress: (addressId: string) => Promise<{ success: boolean; error?: string }>
  refreshSession: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const AUTH_STORAGE_KEY = 'shiny_auth_session'

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const saved = localStorage.getItem(AUTH_STORAGE_KEY)
      return saved ? JSON.parse(saved).user : null
    } catch {
      return null
    }
  })

  const [token, setToken] = useState<string | null>(() => {
    try {
      const saved = localStorage.getItem(AUTH_STORAGE_KEY)
      return saved ? JSON.parse(saved).token : null
    } catch {
      return null
    }
  })

  const [isInitializing, setIsInitializing] = useState<boolean>(true)

  useEffect(() => {
    if (user && token) {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify({ user, token }))
    } else if (!user) {
      localStorage.removeItem(AUTH_STORAGE_KEY)
    }
  }, [user, token])

  const clearSession = useCallback(() => {
    setUser(null)
    setToken(null)
    localStorage.removeItem(AUTH_STORAGE_KEY)
  }, [])

  const refreshSession = useCallback(async () => {
    try {
      const res = await api.get<{ success: boolean; data: User }>('/auth/me')
      if (res.success && res.data) {
        setUser(res.data)
      }
    } catch (err: any) {
      if (err instanceof ApiClientError && err.status === 401) {
        clearSession()
      }
    } finally {
      setIsInitializing(false)
    }
  }, [clearSession])

  useEffect(() => {
    if (token) {
      refreshSession()
    } else {
      setIsInitializing(false)
    }
  }, [token, refreshSession])

  useEffect(() => {
    const handleUnauthorized = () => {
      clearSession()
    }
    window.addEventListener('shiny:unauthorized', handleUnauthorized)
    return () => window.removeEventListener('shiny:unauthorized', handleUnauthorized)
  }, [clearSession])

  const login = useCallback(async (email: string, password: string) => {
    if (!email || !email.includes('@')) {
      return { success: false, error: 'Please provide a valid email address.' }
    }
    if (!password) {
      return { success: false, error: 'Password is required.' }
    }

    try {
      const res = await api.post<{ success: boolean; data: { user: User; token: string }; message?: string }>(
        '/auth/login',
        { email, password }
      )
      if (res.success && res.data?.user) {
        setUser(res.data.user)
        setToken(res.data.token)
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify({ user: res.data.user, token: res.data.token }))
        return { success: true, user: res.data.user }
      }
      return { success: false, error: res.message || 'Sign in failed.' }
    } catch (err: any) {
      return { success: false, error: err.message || 'Unable to sign in.' }
    }
  }, [])

  const register = useCallback(async (name: string, email: string, password: string, phone?: string) => {
    if (!name.trim()) return { success: false, error: 'Name is required.' }
    if (!email || !email.includes('@')) return { success: false, error: 'Valid email required.' }
    if (!password || password.length < 6) {
      return { success: false, error: 'Password must be at least 6 characters.' }
    }

    try {
      const res = await api.post<{ success: boolean; data: { user: User; token: string }; message?: string }>(
        '/auth/register',
        { name, email, password, ...(phone ? { phone } : {}) }
      )
      if (res.success && res.data?.user) {
        setUser(res.data.user)
        setToken(res.data.token)
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify({ user: res.data.user, token: res.data.token }))
        return { success: true, user: res.data.user }
      }
      return { success: false, error: res.message || 'Registration failed.' }
    } catch (err: any) {
      return { success: false, error: err.message || 'Registration failed.' }
    }
  }, [])

  const logout = useCallback(async () => {
    try {
      await api.post('/auth/logout', {})
    } catch {
      // Clear local session regardless
    }
    clearSession()
  }, [clearSession])

  const updateProfile = useCallback(async (data: Partial<Pick<User, 'name' | 'phone' | 'email'>>) => {
    try {
      const res = await api.put<{ success: boolean; data: User }>('/auth/profile', data)
      if (res.success && res.data) {
        setUser(res.data)
        return { success: true }
      }
      return { success: false, error: 'Unable to update profile.' }
    } catch (err: any) {
      return { success: false, error: err.message || 'Unable to update profile.' }
    }
  }, [])

  const changePassword = useCallback(async (currentPassword: string, newPassword: string) => {
    try {
      const res = await api.put<{ success: boolean; message?: string }>('/auth/password', {
        currentPassword,
        newPassword,
      })
      return { success: res.success, error: res.success ? undefined : res.message }
    } catch (err: any) {
      return { success: false, error: err.message || 'Unable to update password.' }
    }
  }, [])

  const saveUserAddress = useCallback(
    async (address: Omit<SavedAddress, 'id' | 'isDefault'> & { label?: string; isDefault?: boolean }) => {
      try {
        const res = await api.put<{ success: boolean; data: User }>('/auth/addresses', address)
        if (res.success && res.data) {
          setUser(res.data)
          return { success: true }
        }
        return { success: false, error: 'Unable to save address.' }
      } catch (err: any) {
        return { success: false, error: err.message || 'Unable to save address.' }
      }
    },
    []
  )

  const deleteUserAddress = useCallback(async (addressId: string) => {
    try {
      const res = await api.delete<{ success: boolean; data: User }>(
        `/auth/addresses/${encodeURIComponent(addressId)}`
      )
      if (res.success && res.data) {
        setUser(res.data)
        return { success: true }
      }
      return { success: false, error: 'Unable to remove address.' }
    } catch (err: any) {
      return { success: false, error: err.message || 'Unable to remove address.' }
    }
  }, [])

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!user,
        isAdmin: user?.role === 'admin',
        isInitializing,
        login,
        register,
        logout,
        updateProfile,
        changePassword,
        saveUserAddress,
        deleteUserAddress,
        refreshSession,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within an AuthProvider')
  return context
}
