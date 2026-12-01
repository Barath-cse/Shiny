import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { X, CheckCircle2, AlertCircle, Info, Sparkles } from 'lucide-react'
import { useNotification, ToastItem } from '../../context/NotificationContext'

export const NotificationToastContainer: React.FC = () => {
  const { toasts, removeToast } = useNotification()

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 flex flex-col gap-3 pointer-events-none max-w-sm w-full px-4 sm:px-0"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <NotificationToastItem key={toast.id} toast={toast} onDismiss={() => removeToast(toast.id)} />
        ))}
      </AnimatePresence>
    </div>
  )
}

const NotificationToastItem: React.FC<{ toast: ToastItem; onDismiss: () => void }> = ({
  toast,
  onDismiss,
}) => {
  const getIcon = () => {
    switch (toast.type) {
      case 'warning':
        return <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0" />
      case 'error':
        return <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
      case 'info':
        return <Info className="w-5 h-5 text-champagne-dark flex-shrink-0" />
      case 'success':
      default:
        return <CheckCircle2 className="w-5 h-5 text-emerald-700 flex-shrink-0" />
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 25, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 15, scale: 0.9 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="pointer-events-auto bg-ivory border border-champagne/40 shadow-luxury-lg p-4 flex items-start gap-3 relative overflow-hidden backdrop-blur-md rounded-none"
    >
      {/* Decorative luxury sparkle bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-champagne via-chocolate to-champagne" />

      {toast.image ? (
        <img
          src={toast.image}
          alt=""
          className="w-12 h-14 object-cover border border-chocolate/15 bg-ivory-dark flex-shrink-0 shadow-sm"
        />
      ) : (
        <div className="w-9 h-9 rounded-full bg-ivory-dark/40 flex items-center justify-center flex-shrink-0 mt-0.5">
          {getIcon()}
        </div>
      )}

      <div className="flex-1 min-w-0 pr-4">
        <div className="flex items-center gap-1.5 mb-0.5">
          <Sparkles className="w-3.5 h-3.5 text-champagne-dark" />
          <h4 className="font-serif text-sm font-medium text-chocolate tracking-wide line-clamp-1">
            {toast.title}
          </h4>
        </div>
        {toast.message && (
          <p className="text-xs font-sans text-espresso/75 leading-relaxed line-clamp-2">
            {toast.message}
          </p>
        )}
        {toast.actionLabel && toast.actionUrl && (
          <Link
            to={toast.actionUrl}
            onClick={onDismiss}
            className="inline-block mt-2 text-xs font-sans uppercase tracking-wider font-bold text-champagne-dark hover:text-chocolate transition-colors underline underline-offset-2"
          >
            {toast.actionLabel} →
          </Link>
        )}
      </div>

      <button
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="text-espresso/40 hover:text-chocolate p-1 transition-colors -mr-1 -mt-1 flex-shrink-0"
      >
        <X className="w-4 h-4" />
      </button>
    </motion.div>
  )
}
