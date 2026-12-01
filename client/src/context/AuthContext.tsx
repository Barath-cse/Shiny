import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'

export interface User {
  id: string
  name: string
  email: string
  role: 'customer' | 'admin'
  phone?: string
  createdAt?: string
}

interface AuthContextType {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isAdmin: boolean
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  register: (name: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>
  logout: () => void
  updateProfile: (data: Partial<User>) => void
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

  useEffect(() => {
    if (user && token) {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify({ user, token }))
    } else {
      localStorage.removeItem(AUTH_STORAGE_KEY)
    }
  }, [user, token])

  const login = useCallback(async (email: string, _password: string) => {
    if (!email || !email.includes('@')) {
      return { success: false, error: 'Please provide a valid email address.' }
    }

    const mockUser: User = {
      id: 'usr_' + Math.random().toString(36).substring(2, 9),
      name: email.split('@')[0].replace('.', ' ').replace(/^./, (s) => s.toUpperCase()),
      email,
      role: email.includes('admin') ? 'admin' : 'customer',
      createdAt: new Date().toISOString(),
    }

    const mockToken = 'jwt_shiny_' + Math.random().toString(36).substring(2, 12)
    setUser(mockUser)
    setToken(mockToken)
    return { success: true }
  }, [])

  const register = useCallback(async (name: string, email: string, _password: string) => {
    if (!name.trim()) return { success: false, error: 'Name is required.' }
    if (!email || !email.includes('@')) return { success: false, error: 'Valid email required.' }

    const mockUser: User = {
      id: 'usr_' + Math.random().toString(36).substring(2, 9),
      name,
      email,
      role: 'customer',
      createdAt: new Date().toISOString(),
    }

    const mockToken = 'jwt_shiny_' + Math.random().toString(36).substring(2, 12)
    setUser(mockUser)
    setToken(mockToken)
    return { success: true }
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    setToken(null)
    localStorage.removeItem(AUTH_STORAGE_KEY)
  }, [])

  const updateProfile = useCallback((data: Partial<User>) => {
    setUser((prev) => (prev ? { ...prev, ...data } : null))
  }, [])

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!user,
        isAdmin: user?.role === 'admin',
        login,
        register,
        logout,
        updateProfile,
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
