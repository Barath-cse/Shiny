import React, { createContext, useContext, useState, useCallback, useMemo } from 'react'

export interface ToastItem {
  id: string
  title: string
  message?: string
  image?: string
  type?: 'success' | 'info' | 'warning' | 'error'
  actionLabel?: string
  actionUrl?: string
}

interface NotificationContextType {
  toasts: ToastItem[]
  showToast: (toast: Omit<ToastItem, 'id'>) => void
  removeToast: (id: string) => void
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined)

export const NotificationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastItem[]>([])

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const showToast = useCallback(
    ({ title, message, image, type = 'success', actionLabel, actionUrl }: Omit<ToastItem, 'id'>) => {
      const id = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`
      setToasts((prev) => [...prev.slice(-3), { id, title, message, image, type, actionLabel, actionUrl }])

      // Auto dismiss
      setTimeout(() => {
        removeToast(id)
      }, 3800)
    },
    [removeToast]
  )

  const value = useMemo(
    () => ({ toasts, showToast, removeToast }),
    [toasts, showToast, removeToast]
  )

  return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>
}

export const useNotification = () => {
  const context = useContext(NotificationContext)
  if (!context) {
    throw new Error('useNotification must be used within a NotificationProvider')
  }
  return context
}
