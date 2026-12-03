import React from 'react'
import { User, Mail } from 'lucide-react'

export interface CustomerDetails {
  fullName: string
  phone: string
  email: string
}

export interface CustomerErrors {
  fullName?: string
  phone?: string
  email?: string
}

interface CustomerDetailsFormProps {
  details: CustomerDetails
  errors: CustomerErrors
  onChange: (field: keyof CustomerDetails, value: string) => void
}

export const CustomerDetailsForm: React.FC<CustomerDetailsFormProps> = ({
  details,
  errors,
  onChange,
}) => {
  return (
    <div className="bg-ivory-light border border-chocolate/15 p-4 sm:p-7 shadow-subtle">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 mb-5 border-b border-chocolate/10">
        <div className="flex items-center gap-2.5">
          <div className="w-6 h-6 rounded-full bg-chocolate text-ivory text-xs font-bold flex items-center justify-center font-sans">
            1
          </div>
          <h2 className="font-serif text-lg sm:text-xl text-chocolate font-normal">
            Customer Details
          </h2>
        </div>
        <span className="text-[11px] font-sans uppercase tracking-luxury text-champagne-dark font-bold">
          Account & Notifications
        </span>
      </div>

      <div className="space-y-4 font-sans text-xs">
        {/* Full Name */}
        <div>
          <label className="block text-espresso/80 font-bold uppercase tracking-wider text-[11px] mb-1.5">
            Full Name <span className="text-red-700">*</span>
          </label>
          <div className="relative">
            <User className="w-4 h-4 text-chocolate/40 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={details.fullName}
              onChange={(e) => onChange('fullName', e.target.value)}
              placeholder="e.g. Margaret Alva"
              className={`w-full pl-9 pr-3.5 py-2.5 bg-ivory border transition-colors text-chocolate text-xs placeholder:text-espresso/40 focus:outline-none ${
                errors.fullName
                  ? 'border-red-600 focus:border-red-700 bg-red-50/20'
                  : 'border-chocolate/20 focus:border-chocolate'
              }`}
            />
          </div>
          {errors.fullName && (
            <p className="text-[11px] text-red-700 mt-1 font-medium">{errors.fullName}</p>
          )}
        </div>

        {/* Mobile Number & Email Address Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Mobile Number */}
          <div>
            <label className="block text-espresso/80 font-bold uppercase tracking-wider text-[11px] mb-1.5">
              Mobile Number <span className="text-red-700">*</span>
            </label>
            <div className="relative flex">
              <span className="inline-flex items-center px-2.5 bg-ivory border border-r-0 border-chocolate/20 text-chocolate font-bold text-xs select-none">
                +91
              </span>
              <div className="relative flex-1">
                <input
                  type="tel"
                  maxLength={10}
                  value={details.phone}
                  onChange={(e) => {
                    const clean = e.target.value.replace(/\D/g, '')
                    onChange('phone', clean)
                  }}
                  placeholder="98765 43210"
                  className={`w-full px-3 py-2.5 bg-ivory border transition-colors text-chocolate text-xs placeholder:text-espresso/40 focus:outline-none ${
                    errors.phone
                      ? 'border-red-600 focus:border-red-700 bg-red-50/20'
                      : 'border-chocolate/20 focus:border-chocolate'
                  }`}
                />
              </div>
            </div>
            {errors.phone ? (
              <p className="text-[11px] text-red-700 mt-1 font-medium">{errors.phone}</p>
            ) : (
              <p className="text-[10px] text-espresso/50 mt-1">For delivery status & OTP verification</p>
            )}
          </div>

          {/* Email Address */}
          <div>
            <label className="block text-espresso/80 font-bold uppercase tracking-wider text-[11px] mb-1.5">
              Email Address <span className="text-red-700">*</span>
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-chocolate/40 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="email"
                value={details.email}
                onChange={(e) => onChange('email', e.target.value)}
                placeholder="margaret@example.com"
                className={`w-full pl-9 pr-3.5 py-2.5 bg-ivory border transition-colors text-chocolate text-xs placeholder:text-espresso/40 focus:outline-none ${
                  errors.email
                    ? 'border-red-600 focus:border-red-700 bg-red-50/20'
                    : 'border-chocolate/20 focus:border-chocolate'
                }`}
              />
            </div>
            {errors.email ? (
              <p className="text-[11px] text-red-700 mt-1 font-medium">{errors.email}</p>
            ) : (
              <p className="text-[10px] text-espresso/50 mt-1">Order receipt & certificate sent here</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
