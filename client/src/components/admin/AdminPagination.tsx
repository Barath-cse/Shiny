import React from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { PaginationMeta } from '../../services/adminService'

interface AdminPaginationProps {
  pagination: PaginationMeta
  onPageChange: (page: number) => void
}

export const AdminPagination: React.FC<AdminPaginationProps> = ({ pagination, onPageChange }) => {
  if (pagination.totalPages <= 1) return null

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-chocolate/10 text-xs">
      <span className="text-espresso/65">
        Page <strong className="text-chocolate">{pagination.page}</strong> of{' '}
        <strong className="text-chocolate">{pagination.totalPages}</strong> ({pagination.total} total)
      </span>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          disabled={pagination.page <= 1}
          onClick={() => onPageChange(pagination.page - 1)}
          className="px-2.5 py-1.5 border border-chocolate/20 bg-ivory-light text-chocolate hover:border-chocolate disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center gap-1"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          <span>Prev</span>
        </button>

        <button
          type="button"
          disabled={pagination.page >= pagination.totalPages}
          onClick={() => onPageChange(pagination.page + 1)}
          className="px-2.5 py-1.5 border border-chocolate/20 bg-ivory-light text-chocolate hover:border-chocolate disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center gap-1"
        >
          <span>Next</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  )
}
