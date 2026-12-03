import React from 'react'
import { Home, MapPin, Building, BookmarkCheck, Plus, Trash2, CheckCircle2 } from 'lucide-react'
import { SavedAddress } from '../../context/AuthContext'

export interface DeliveryAddressDetails {
  flatNo: string
  street: string
  city: string
  state: string
  pinCode: string
  saveAddress: boolean
}

export interface AddressErrors {
  flatNo?: string
  street?: string
  city?: string
  state?: string
  pinCode?: string
}

interface DeliveryAddressFormProps {
  address: DeliveryAddressDetails
  errors: AddressErrors
  onChange: (field: keyof DeliveryAddressDetails, value: any) => void
  savedAddresses?: SavedAddress[]
  selectedSavedAddressId?: string | null
  onSelectSavedAddress?: (addr: SavedAddress) => void
  onUseNewAddress?: () => void
  onDeleteSavedAddress?: (addressId: string) => void
}

export const INDIAN_STATES: string[] = [
  'Andaman and Nicobar Islands',
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chandigarh',
  'Chhattisgarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jammu and Kashmir',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Ladakh',
  'Lakshadweep',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Puducherry',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
]

export const DeliveryAddressForm: React.FC<DeliveryAddressFormProps> = ({
  address,
  errors,
  onChange,
  savedAddresses = [],
  selectedSavedAddressId = null,
  onSelectSavedAddress,
  onUseNewAddress,
  onDeleteSavedAddress,
}) => {
  return (
    <div className="bg-ivory-light border border-chocolate/15 p-4 sm:p-7 shadow-subtle">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 mb-5 border-b border-chocolate/10">
        <div className="flex items-center gap-2.5">
          <div className="w-6 h-6 rounded-full bg-chocolate text-ivory text-xs font-bold flex items-center justify-center font-sans">
            2
          </div>
          <h2 className="font-serif text-lg sm:text-xl text-chocolate font-normal">
            Delivery Address
          </h2>
        </div>
        <span className="text-[11px] font-sans uppercase tracking-luxury text-champagne-dark font-bold">
          Discreet White-Glove Shipping
        </span>
      </div>

      {/* Saved Addresses Quick Selector */}
      {savedAddresses.length > 0 && (
        <div className="mb-5 pb-4 border-b border-chocolate/10 space-y-2.5 font-sans text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] uppercase font-bold tracking-wider text-chocolate">
              Saved Addresses ({savedAddresses.length})
            </span>
            {onUseNewAddress && (
              <button
                type="button"
                onClick={onUseNewAddress}
                className="inline-flex items-center gap-1 text-[11px] uppercase font-bold tracking-wider text-champagne-dark hover:text-chocolate transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Use New Address</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {savedAddresses.map((saved) => {
              const isSelected = selectedSavedAddressId === saved.id
              return (
                <div
                  key={saved.id}
                  onClick={() => onSelectSavedAddress?.(saved)}
                  className={`p-3 border cursor-pointer transition-all flex items-start justify-between gap-2 ${
                    isSelected
                      ? 'border-chocolate bg-ivory shadow-2xs'
                      : 'border-chocolate/15 bg-ivory/60 hover:border-chocolate/40'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-chocolate shrink-0" />}
                      <span className="font-bold text-chocolate uppercase text-[10px] tracking-wider">
                        {saved.label || 'Saved'}
                      </span>
                      {saved.isDefault && (
                        <span className="px-1.5 py-0.5 bg-champagne/25 text-chocolate text-[9px] font-bold uppercase">
                          Default
                        </span>
                      )}
                    </div>
                    <p className="text-chocolate font-medium truncate">
                      {saved.flatNo}, {saved.street}
                    </p>
                    <p className="text-[11px] text-espresso/65 truncate">
                      {saved.city}, {saved.state} – {saved.pinCode}
                    </p>
                  </div>

                  {onDeleteSavedAddress && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        onDeleteSavedAddress(saved.id)
                      }}
                      aria-label="Remove saved address"
                      className="p-1 text-espresso/40 hover:text-red-700 transition-colors shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      )}

      <div className="space-y-4 font-sans text-xs">
        {/* Flat / House Number */}
        <div>
          <label className="block text-espresso/80 font-bold uppercase tracking-wider text-[11px] mb-1.5">
            House / Flat Number <span className="text-red-700">*</span>
          </label>
          <div className="relative">
            <Home className="w-4 h-4 text-chocolate/40 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={address.flatNo}
              onChange={(e) => onChange('flatNo', e.target.value)}
              placeholder="e.g. Penthouse 4B, Signature Crest"
              className={`w-full pl-9 pr-3.5 py-2.5 bg-ivory border transition-colors text-chocolate text-xs placeholder:text-espresso/40 focus:outline-none ${
                errors.flatNo
                  ? 'border-red-600 focus:border-red-700 bg-red-50/20'
                  : 'border-chocolate/20 focus:border-chocolate'
              }`}
            />
          </div>
          {errors.flatNo && (
            <p className="text-[11px] text-red-700 mt-1 font-medium">{errors.flatNo}</p>
          )}
        </div>

        {/* Street Address */}
        <div>
          <label className="block text-espresso/80 font-bold uppercase tracking-wider text-[11px] mb-1.5">
            Street Address & Landmark <span className="text-red-700">*</span>
          </label>
          <div className="relative">
            <MapPin className="w-4 h-4 text-chocolate/40 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={address.street}
              onChange={(e) => onChange('street', e.target.value)}
              placeholder="e.g. 108 Marine Drive, Near Oberoi Promenade"
              className={`w-full pl-9 pr-3.5 py-2.5 bg-ivory border transition-colors text-chocolate text-xs placeholder:text-espresso/40 focus:outline-none ${
                errors.street
                  ? 'border-red-600 focus:border-red-700 bg-red-50/20'
                  : 'border-chocolate/20 focus:border-chocolate'
              }`}
            />
          </div>
          {errors.street && (
            <p className="text-[11px] text-red-700 mt-1 font-medium">{errors.street}</p>
          )}
        </div>

        {/* City, State, PIN Code Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* City */}
          <div>
            <label className="block text-espresso/80 font-bold uppercase tracking-wider text-[11px] mb-1.5">
              City <span className="text-red-700">*</span>
            </label>
            <div className="relative">
              <Building className="w-4 h-4 text-chocolate/40 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={address.city}
                onChange={(e) => onChange('city', e.target.value)}
                placeholder="e.g. Mumbai"
                className={`w-full pl-9 pr-3.5 py-2.5 bg-ivory border transition-colors text-chocolate text-xs placeholder:text-espresso/40 focus:outline-none ${
                  errors.city
                    ? 'border-red-600 focus:border-red-700 bg-red-50/20'
                    : 'border-chocolate/20 focus:border-chocolate'
                }`}
              />
            </div>
            {errors.city && (
              <p className="text-[11px] text-red-700 mt-1 font-medium">{errors.city}</p>
            )}
          </div>

          {/* State */}
          <div>
            <label className="block text-espresso/80 font-bold uppercase tracking-wider text-[11px] mb-1.5">
              State <span className="text-red-700">*</span>
            </label>
            <select
              value={address.state}
              onChange={(e) => onChange('state', e.target.value)}
              className={`w-full px-3 py-2.5 bg-ivory border transition-colors text-chocolate text-xs focus:outline-none ${
                errors.state
                  ? 'border-red-600 focus:border-red-700 bg-red-50/20'
                  : 'border-chocolate/20 focus:border-chocolate'
              }`}
            >
              <option value="">Select State</option>
              {INDIAN_STATES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
            {errors.state && (
              <p className="text-[11px] text-red-700 mt-1 font-medium">{errors.state}</p>
            )}
          </div>

          {/* PIN code */}
          <div>
            <label className="block text-espresso/80 font-bold uppercase tracking-wider text-[11px] mb-1.5">
              PIN Code <span className="text-red-700">*</span>
            </label>
            <input
              type="text"
              maxLength={6}
              value={address.pinCode}
              onChange={(e) => {
                const clean = e.target.value.replace(/\D/g, '')
                onChange('pinCode', clean)
              }}
              placeholder="e.g. 400020"
              className={`w-full px-3.5 py-2.5 bg-ivory border transition-colors text-chocolate text-xs placeholder:text-espresso/40 focus:outline-none ${
                errors.pinCode
                  ? 'border-red-600 focus:border-red-700 bg-red-50/20'
                  : 'border-chocolate/20 focus:border-chocolate'
              }`}
            />
            {errors.pinCode && (
              <p className="text-[11px] text-red-700 mt-1 font-medium">{errors.pinCode}</p>
            )}
          </div>
        </div>

        {/* Save Address Option */}
        <div className="pt-2">
          <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={address.saveAddress}
              onChange={(e) => onChange('saveAddress', e.target.checked)}
              className="w-4 h-4 text-chocolate rounded border-chocolate/30 focus:ring-champagne accent-chocolate"
            />
            <span className="text-xs text-espresso/80 flex items-center gap-1.5">
              <BookmarkCheck className="w-3.5 h-3.5 text-champagne-dark" />
              <span>Save this address for faster one-click checkout</span>
            </span>
          </label>
        </div>
      </div>
    </div>
  )
}
