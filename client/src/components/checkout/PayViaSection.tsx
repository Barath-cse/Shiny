import React, { useState } from 'react'
import {
  QrCode,
  Smartphone,
  CreditCard,
  Building2,
  Wallet,
  Banknote,
  Check,
  Copy,
  CheckCheck,
  ShieldCheck,
  Lock,
  ChevronDown,
} from 'lucide-react'
import { formatPrice } from '../../utils/cn'

export type PaymentMethodType = 'upi' | 'card' | 'netbanking' | 'wallets' | 'cod'

interface PayViaSectionProps {
  selectedMethod: PaymentMethodType
  onSelectMethod: (method: PaymentMethodType) => void
  totalAmount: number
  upiApp: string
  onSelectUpiApp: (app: string) => void
  customUpiId: string
  onChangeCustomUpiId: (id: string) => void
  cardDetails: {
    number: string
    expiry: string
    cvv: string
    name: string
  }
  onChangeCardDetails: (field: string, value: string) => void
  selectedBank: string
  onSelectBank: (bank: string) => void
  selectedWallet: string
  onSelectWallet: (wallet: string) => void
}

const POPULAR_BANKS = [
  { id: 'hdfc', name: 'HDFC Bank', code: 'HDFC' },
  { id: 'sbi', name: 'State Bank of India', code: 'SBI' },
  { id: 'icici', name: 'ICICI Bank', code: 'ICICI' },
  { id: 'axis', name: 'Axis Bank', code: 'AXIS' },
  { id: 'kotak', name: 'Kotak Mahindra', code: 'KOTAK' },
  { id: 'pnb', name: 'Punjab National Bank', code: 'PNB' },
]

const ALL_INDIAN_BANKS = [
  'Bank of Baroda',
  'Bank of India',
  'Canara Bank',
  'Central Bank of India',
  'Federal Bank',
  'IDBI Bank',
  'IDFC FIRST Bank',
  'Indian Bank',
  'Indian Overseas Bank',
  'IndusInd Bank',
  'RBL Bank',
  'Union Bank of India',
  'Yes Bank',
]

const POPULAR_WALLETS = [
  { id: 'paytm', name: 'Paytm Wallet' },
  { id: 'phonepe', name: 'PhonePe Wallet' },
  { id: 'amazonpay', name: 'Amazon Pay' },
  { id: 'mobikwik', name: 'MobiKwik' },
]

export const PayViaSection: React.FC<PayViaSectionProps> = ({
  selectedMethod,
  onSelectMethod,
  totalAmount,
  upiApp,
  onSelectUpiApp,
  customUpiId,
  onChangeCustomUpiId,
  cardDetails,
  onChangeCardDetails,
  selectedBank,
  onSelectBank,
  selectedWallet,
  onSelectWallet,
}) => {
  const [showQrCode, setShowQrCode] = useState(false)
  const [copiedUpi, setCopiedUpi] = useState(false)
  const officialUpiId = 'shinyatelier@icici'

  const handleCopyUpi = () => {
    navigator.clipboard?.writeText(officialUpiId)
    setCopiedUpi(true)
    setTimeout(() => setCopiedUpi(false), 2000)
  }

  return (
    <div className="bg-ivory-light border border-chocolate/15 p-5 sm:p-7 shadow-subtle">
      {/* Section Header */}
      <div className="flex items-center justify-between pb-3.5 mb-5 border-b border-chocolate/10">
        <div className="flex items-center gap-2.5">
          <div className="w-6 h-6 rounded-full bg-chocolate text-ivory text-xs font-bold flex items-center justify-center font-sans">
            3
          </div>
          <div>
            <h2 className="font-serif text-lg sm:text-xl text-chocolate font-normal">
              Pay via
            </h2>
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-[11px] font-sans uppercase tracking-luxury text-emerald-800 font-bold bg-emerald-50 px-2.5 py-1 border border-emerald-200/60">
          <Lock className="w-3 h-3 text-emerald-700" />
          <span>256-Bit Encrypted</span>
        </div>
      </div>

      {/* Payment Options Accordion List */}
      <div className="space-y-3 font-sans">
        {/* ========================================================= */}
        {/* 1. UPI PAYMENT (Expandable, Desktop QR + Mobile App Flow) */}
        {/* ========================================================= */}
        <div
          className={`border transition-all overflow-hidden ${
            selectedMethod === 'upi'
              ? 'border-chocolate bg-ivory shadow-subtle'
              : 'border-chocolate/15 bg-ivory/60 hover:border-chocolate/40'
          }`}
        >
          {/* Header Row */}
          <div
            onClick={() => onSelectMethod('upi')}
            className="p-4 flex items-center justify-between cursor-pointer select-none"
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${
                  selectedMethod === 'upi'
                    ? 'border-chocolate bg-chocolate'
                    : 'border-chocolate/30 bg-ivory'
                }`}
              >
                {selectedMethod === 'upi' && (
                  <div className="w-1.5 h-1.5 rounded-full bg-ivory" />
                )}
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded bg-champagne/20 flex items-center justify-center text-chocolate">
                  <Smartphone className="w-4 h-4 text-chocolate" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-serif font-bold text-sm text-chocolate">
                      UPI Payment
                    </span>
                    <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 bg-champagne/30 text-chocolate rounded">
                      Fastest
                    </span>
                  </div>
                  <p className="text-[11px] text-espresso/60 mt-0.5">
                    Google Pay, PhonePe, Paytm, QR & UPI ID
                  </p>
                </div>
              </div>
            </div>

            <div className="text-right flex items-center gap-3">
              <span className="font-price font-bold text-sm text-chocolate">
                {formatPrice(totalAmount)}
              </span>
              <ChevronDown
                className={`w-4 h-4 text-chocolate/50 transition-transform duration-200 ${
                  selectedMethod === 'upi' ? 'rotate-180' : ''
                }`}
              />
            </div>
          </div>

          {/* Expanded Content for UPI */}
          {selectedMethod === 'upi' && (
            <div className="px-4 pb-5 pt-1 border-t border-chocolate/10 bg-ivory/40">
              {/* DESKTOP VIEW: QR Code + Show QR Button */}
              <div className="hidden sm:block">
                <div className="p-4 bg-ivory border border-chocolate/15 max-w-lg mx-auto my-2 text-center">
                  <div className="flex items-center justify-center gap-2 text-xs font-bold text-chocolate uppercase tracking-wider mb-2">
                    <QrCode className="w-4 h-4 text-champagne-dark" />
                    <span>Scan with Any UPI App</span>
                  </div>
                  <p className="text-xs text-espresso/70 mb-3">
                    Scan via Google Pay, PhonePe, Paytm, BHIM, or your preferred banking app to complete payment of{' '}
                    <strong className="text-chocolate">{formatPrice(totalAmount)}</strong>.
                  </p>

                  {!showQrCode ? (
                    <button
                      type="button"
                      onClick={() => setShowQrCode(true)}
                      className="px-5 py-2.5 bg-chocolate text-ivory text-xs uppercase font-bold tracking-luxury hover:bg-chocolate-dark transition-all inline-flex items-center gap-2 shadow-subtle"
                    >
                      <QrCode className="w-4 h-4 text-champagne" />
                      <span>Show QR Code</span>
                    </button>
                  ) : (
                    <div className="space-y-3 animate-in fade-in zoom-in-95 duration-200">
                      {/* Stylized QR Box */}
                      <div className="relative inline-block p-4 bg-white border border-chocolate/20 shadow-md">
                        <div className="w-48 h-48 mx-auto flex flex-col items-center justify-center border-2 border-dashed border-chocolate/30 p-2 relative bg-white">
                          {/* Stylized QR Matrix Pattern Representation */}
                          <div className="w-full h-full grid grid-cols-6 grid-rows-6 gap-1 p-1">
                            <div className="bg-chocolate col-span-2 row-span-2 rounded-xs" />
                            <div className="bg-chocolate/20" />
                            <div className="bg-chocolate/80" />
                            <div className="bg-chocolate col-span-2 row-span-2 rounded-xs" />
                            <div className="bg-chocolate/70" />
                            <div className="bg-chocolate/40" />
                            <div className="bg-chocolate/90" />
                            <div className="bg-chocolate/20" />
                            <div className="bg-chocolate/80 col-span-2 flex items-center justify-center text-[10px] text-ivory font-serif">
                              ✨
                            </div>
                            <div className="bg-chocolate/70" />
                            <div className="bg-chocolate/30" />
                            <div className="bg-chocolate col-span-2 row-span-2 rounded-xs" />
                            <div className="bg-chocolate/80" />
                            <div className="bg-chocolate/50" />
                            <div className="bg-chocolate/70" />
                            <div className="bg-chocolate/90" />
                            <div className="bg-chocolate/40" />
                            <div className="bg-chocolate/60" />
                          </div>

                          {/* Center Brand Monogram Stamp */}
                          <div className="absolute inset-0 m-auto w-10 h-10 bg-ivory border border-chocolate flex items-center justify-center shadow-sm">
                            <span className="font-serif text-[11px] font-bold text-chocolate tracking-tighter">
                              SHINY
                            </span>
                          </div>
                        </div>

                        <span className="text-[10px] text-espresso/60 block mt-2 font-medium">
                          Scan to pay <strong className="text-chocolate">{formatPrice(totalAmount)}</strong>
                        </span>
                      </div>

                      {/* UPI ID Display & Copy Button */}
                      <div className="flex items-center justify-center gap-2 text-xs pt-1">
                        <span className="text-espresso/60 text-[11px]">UPI ID:</span>
                        <code className="px-2.5 py-1 bg-ivory-light border border-chocolate/20 text-chocolate font-bold text-xs">
                          {officialUpiId}
                        </code>
                        <button
                          type="button"
                          onClick={handleCopyUpi}
                          className="px-2.5 py-1 border border-chocolate/20 bg-ivory text-chocolate hover:border-chocolate text-xs flex items-center gap-1 transition-colors"
                        >
                          {copiedUpi ? (
                            <>
                              <CheckCheck className="w-3.5 h-3.5 text-emerald-700" />
                              <span className="text-emerald-700 font-bold">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => setShowQrCode(false)}
                        className="text-[11px] text-champagne-dark hover:text-chocolate underline block mx-auto pt-1"
                      >
                        Hide QR Code
                      </button>
                    </div>
                  )}
                </div>

                {/* Or Enter UPI ID Input */}
                <div className="mt-4 pt-3 border-t border-chocolate/10 text-xs">
                  <span className="block text-espresso/70 font-bold uppercase tracking-wider text-[11px] mb-1.5">
                    Or pay with UPI ID / VPA
                  </span>
                  <div className="flex gap-2 max-w-md">
                    <input
                      type="text"
                      value={customUpiId}
                      onChange={(e) => onChangeCustomUpiId(e.target.value)}
                      placeholder="e.g. yourname@okhdfcbank"
                      className="flex-1 px-3 py-2 bg-ivory border border-chocolate/20 text-chocolate text-xs placeholder:text-espresso/40 focus:outline-none focus:border-chocolate"
                    />
                    <button
                      type="button"
                      className="px-4 py-2 bg-chocolate text-ivory text-xs uppercase font-bold tracking-wider hover:bg-chocolate-dark transition-colors"
                    >
                      Verify
                    </button>
                  </div>
                </div>
              </div>

              {/* MOBILE VIEW: Wrappi-Inspired UPI App Selection Interface */}
              <div className="sm:hidden space-y-2.5 pt-2">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-espresso/70">
                  Select UPI Application
                </span>

                <div className="grid grid-cols-1 gap-2">
                  {/* Google Pay */}
                  <div
                    onClick={() => onSelectUpiApp('gpay')}
                    className={`flex items-center justify-between p-3 border cursor-pointer transition-all ${
                      upiApp === 'gpay'
                        ? 'border-chocolate bg-ivory shadow-subtle'
                        : 'border-chocolate/15 bg-ivory/80'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded-full bg-white border border-gray-200 flex items-center justify-center font-bold text-xs text-blue-600 shadow-2xs">
                        G
                      </div>
                      <div>
                        <p className="font-bold text-xs text-chocolate">Google Pay</p>
                        <p className="text-[10px] text-espresso/50">Pay directly with GPay</p>
                      </div>
                    </div>
                    {upiApp === 'gpay' && (
                      <div className="w-4 h-4 rounded-full bg-chocolate text-ivory flex items-center justify-center">
                        <Check className="w-3 h-3" />
                      </div>
                    )}
                  </div>

                  {/* PhonePe */}
                  <div
                    onClick={() => onSelectUpiApp('phonepe')}
                    className={`flex items-center justify-between p-3 border cursor-pointer transition-all ${
                      upiApp === 'phonepe'
                        ? 'border-chocolate bg-ivory shadow-subtle'
                        : 'border-chocolate/15 bg-ivory/80'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded-full bg-purple-700 text-white flex items-center justify-center font-bold text-xs shadow-2xs">
                        पे
                      </div>
                      <div>
                        <p className="font-bold text-xs text-chocolate">PhonePe</p>
                        <p className="text-[10px] text-espresso/50">UPI, Wallet & Cards</p>
                      </div>
                    </div>
                    {upiApp === 'phonepe' && (
                      <div className="w-4 h-4 rounded-full bg-chocolate text-ivory flex items-center justify-center">
                        <Check className="w-3 h-3" />
                      </div>
                    )}
                  </div>

                  {/* Paytm */}
                  <div
                    onClick={() => onSelectUpiApp('paytm')}
                    className={`flex items-center justify-between p-3 border cursor-pointer transition-all ${
                      upiApp === 'paytm'
                        ? 'border-chocolate bg-ivory shadow-subtle'
                        : 'border-chocolate/15 bg-ivory/80'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded-full bg-sky-600 text-white flex items-center justify-center font-bold text-[10px] shadow-2xs">
                        Pay
                      </div>
                      <div>
                        <p className="font-bold text-xs text-chocolate">Paytm UPI</p>
                        <p className="text-[10px] text-espresso/50">Paytm Bank & UPI</p>
                      </div>
                    </div>
                    {upiApp === 'paytm' && (
                      <div className="w-4 h-4 rounded-full bg-chocolate text-ivory flex items-center justify-center">
                        <Check className="w-3 h-3" />
                      </div>
                    )}
                  </div>

                  {/* Other UPI / VPA */}
                  <div
                    onClick={() => onSelectUpiApp('other')}
                    className={`flex items-center justify-between p-3 border cursor-pointer transition-all ${
                      upiApp === 'other'
                        ? 'border-chocolate bg-ivory shadow-subtle'
                        : 'border-chocolate/15 bg-ivory/80'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded-full bg-chocolate/10 text-chocolate flex items-center justify-center font-bold text-xs shadow-2xs">
                        @
                      </div>
                      <div>
                        <p className="font-bold text-xs text-chocolate">Other UPI ID / VPA</p>
                        <p className="text-[10px] text-espresso/50">Enter custom UPI ID</p>
                      </div>
                    </div>
                    {upiApp === 'other' && (
                      <div className="w-4 h-4 rounded-full bg-chocolate text-ivory flex items-center justify-center">
                        <Check className="w-3 h-3" />
                      </div>
                    )}
                  </div>
                </div>

                {upiApp === 'other' && (
                  <div className="pt-2">
                    <input
                      type="text"
                      value={customUpiId}
                      onChange={(e) => onChangeCustomUpiId(e.target.value)}
                      placeholder="e.g. mobile@upi"
                      className="w-full px-3.5 py-2.5 bg-ivory border border-chocolate/20 text-chocolate text-xs placeholder:text-espresso/40 focus:outline-none focus:border-chocolate"
                    />
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* ========================================================= */}
        {/* 2. CREDIT / DEBIT CARD                                   */}
        {/* ========================================================= */}
        <div
          className={`border transition-all overflow-hidden ${
            selectedMethod === 'card'
              ? 'border-chocolate bg-ivory shadow-subtle'
              : 'border-chocolate/15 bg-ivory/60 hover:border-chocolate/40'
          }`}
        >
          {/* Header */}
          <div
            onClick={() => onSelectMethod('card')}
            className="p-4 flex items-center justify-between cursor-pointer select-none"
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${
                  selectedMethod === 'card'
                    ? 'border-chocolate bg-chocolate'
                    : 'border-chocolate/30 bg-ivory'
                }`}
              >
                {selectedMethod === 'card' && (
                  <div className="w-1.5 h-1.5 rounded-full bg-ivory" />
                )}
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded bg-champagne/20 flex items-center justify-center text-chocolate">
                  <CreditCard className="w-4 h-4 text-chocolate" />
                </div>
                <div>
                  <span className="font-serif font-bold text-sm text-chocolate">
                    Credit / Debit Card
                  </span>
                  <div className="flex items-center gap-1.5 mt-0.5 text-[10px] text-espresso/60 font-semibold uppercase tracking-wider">
                    <span>Visa</span>
                    <span>•</span>
                    <span>MasterCard</span>
                    <span>•</span>
                    <span>RuPay</span>
                    <span>•</span>
                    <span>Amex</span>
                  </div>
                </div>
              </div>
            </div>

            <ChevronDown
              className={`w-4 h-4 text-chocolate/50 transition-transform duration-200 ${
                selectedMethod === 'card' ? 'rotate-180' : ''
              }`}
            />
          </div>

          {/* Expanded Content for Card */}
          {selectedMethod === 'card' && (
            <div className="p-4 sm:p-5 border-t border-chocolate/10 bg-ivory/40 space-y-3.5 text-xs">
              <div>
                <label className="block text-espresso/70 font-bold uppercase tracking-wider text-[11px] mb-1">
                  Card Number
                </label>
                <div className="relative">
                  <input
                    type="text"
                    maxLength={19}
                    value={cardDetails.number}
                    onChange={(e) => {
                      const v = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '')
                      const parts = []
                      for (let i = 0; i < v.length; i += 4) {
                        parts.push(v.substring(i, i + 4))
                      }
                      onChangeCardDetails('number', parts.join(' '))
                    }}
                    placeholder="4532 8901 2345 6789"
                    className="w-full px-3.5 py-2.5 bg-ivory border border-chocolate/20 text-chocolate text-xs placeholder:text-espresso/40 focus:outline-none focus:border-chocolate font-sans"
                  />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5 opacity-60">
                    <span className="text-[10px] font-bold text-chocolate uppercase">RuPay / Visa</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-espresso/70 font-bold uppercase tracking-wider text-[11px] mb-1">
                    Valid Thru (MM/YY)
                  </label>
                  <input
                    type="text"
                    maxLength={5}
                    value={cardDetails.expiry}
                    onChange={(e) => {
                      let v = e.target.value.replace(/[^0-9]/g, '')
                      if (v.length >= 2) {
                        v = v.substring(0, 2) + '/' + v.substring(2, 4)
                      }
                      onChangeCardDetails('expiry', v)
                    }}
                    placeholder="12/28"
                    className="w-full px-3.5 py-2.5 bg-ivory border border-chocolate/20 text-chocolate text-xs placeholder:text-espresso/40 focus:outline-none focus:border-chocolate font-sans"
                  />
                </div>
                <div>
                  <label className="block text-espresso/70 font-bold uppercase tracking-wider text-[11px] mb-1">
                    CVV / CVC
                  </label>
                  <input
                    type="password"
                    maxLength={4}
                    value={cardDetails.cvv}
                    onChange={(e) => {
                      const v = e.target.value.replace(/[^0-9]/g, '')
                      onChangeCardDetails('cvv', v)
                    }}
                    placeholder="•••"
                    className="w-full px-3.5 py-2.5 bg-ivory border border-chocolate/20 text-chocolate text-xs placeholder:text-espresso/40 focus:outline-none focus:border-chocolate font-sans"
                  />
                </div>
              </div>

              <div>
                <label className="block text-espresso/70 font-bold uppercase tracking-wider text-[11px] mb-1">
                  Name on Card
                </label>
                <input
                  type="text"
                  value={cardDetails.name}
                  onChange={(e) => onChangeCardDetails('name', e.target.value)}
                  placeholder="e.g. Margaret Alva"
                  className="w-full px-3.5 py-2.5 bg-ivory border border-chocolate/20 text-chocolate text-xs placeholder:text-espresso/40 focus:outline-none focus:border-chocolate font-sans"
                />
              </div>

              <div className="pt-1 flex items-center gap-2 text-[11px] text-espresso/60">
                <ShieldCheck className="w-4 h-4 text-champagne-dark shrink-0" />
                <span>Encrypted with standard banking security tokens as per RBI compliance.</span>
              </div>
            </div>
          )}
        </div>

        {/* ========================================================= */}
        {/* 3. NET BANKING                                            */}
        {/* ========================================================= */}
        <div
          className={`border transition-all overflow-hidden ${
            selectedMethod === 'netbanking'
              ? 'border-chocolate bg-ivory shadow-subtle'
              : 'border-chocolate/15 bg-ivory/60 hover:border-chocolate/40'
          }`}
        >
          {/* Header */}
          <div
            onClick={() => onSelectMethod('netbanking')}
            className="p-4 flex items-center justify-between cursor-pointer select-none"
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${
                  selectedMethod === 'netbanking'
                    ? 'border-chocolate bg-chocolate'
                    : 'border-chocolate/30 bg-ivory'
                }`}
              >
                {selectedMethod === 'netbanking' && (
                  <div className="w-1.5 h-1.5 rounded-full bg-ivory" />
                )}
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded bg-champagne/20 flex items-center justify-center text-chocolate">
                  <Building2 className="w-4 h-4 text-chocolate" />
                </div>
                <div>
                  <span className="font-serif font-bold text-sm text-chocolate">
                    Net Banking
                  </span>
                  <p className="text-[11px] text-espresso/60 mt-0.5">
                    HDFC, SBI, ICICI, Axis & 40+ Indian banks
                  </p>
                </div>
              </div>
            </div>

            <ChevronDown
              className={`w-4 h-4 text-chocolate/50 transition-transform duration-200 ${
                selectedMethod === 'netbanking' ? 'rotate-180' : ''
              }`}
            />
          </div>

          {/* Expanded Content for Net Banking */}
          {selectedMethod === 'netbanking' && (
            <div className="p-4 sm:p-5 border-t border-chocolate/10 bg-ivory/40 space-y-3.5 text-xs">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-espresso/70">
                Popular Banks
              </span>

              {/* Popular Banks Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {POPULAR_BANKS.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => onSelectBank(b.name)}
                    className={`p-2.5 text-left border text-xs font-semibold transition-all flex items-center justify-between ${
                      selectedBank === b.name
                        ? 'border-chocolate bg-ivory text-chocolate shadow-2xs'
                        : 'border-chocolate/20 bg-ivory/70 text-espresso/80 hover:border-chocolate/50'
                    }`}
                  >
                    <span className="truncate">{b.name}</span>
                    {selectedBank === b.name && (
                      <Check className="w-3.5 h-3.5 text-chocolate shrink-0 ml-1" />
                    )}
                  </button>
                ))}
              </div>

              {/* All Other Banks Dropdown */}
              <div className="pt-2">
                <label className="block text-espresso/70 font-bold uppercase tracking-wider text-[11px] mb-1">
                  Or choose other bank
                </label>
                <select
                  value={selectedBank}
                  onChange={(e) => onSelectBank(e.target.value)}
                  className="w-full px-3 py-2.5 bg-ivory border border-chocolate/20 text-chocolate text-xs focus:outline-none focus:border-chocolate"
                >
                  <option value="">Select from 40+ banks...</option>
                  {ALL_INDIAN_BANKS.map((bank) => (
                    <option key={bank} value={bank}>
                      {bank}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}
        </div>

        {/* ========================================================= */}
        {/* 4. WALLETS                                               */}
        {/* ========================================================= */}
        <div
          className={`border transition-all overflow-hidden ${
            selectedMethod === 'wallets'
              ? 'border-chocolate bg-ivory shadow-subtle'
              : 'border-chocolate/15 bg-ivory/60 hover:border-chocolate/40'
          }`}
        >
          {/* Header */}
          <div
            onClick={() => onSelectMethod('wallets')}
            className="p-4 flex items-center justify-between cursor-pointer select-none"
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${
                  selectedMethod === 'wallets'
                    ? 'border-chocolate bg-chocolate'
                    : 'border-chocolate/30 bg-ivory'
                }`}
              >
                {selectedMethod === 'wallets' && (
                  <div className="w-1.5 h-1.5 rounded-full bg-ivory" />
                )}
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded bg-champagne/20 flex items-center justify-center text-chocolate">
                  <Wallet className="w-4 h-4 text-chocolate" />
                </div>
                <div>
                  <span className="font-serif font-bold text-sm text-chocolate">
                    Wallets
                  </span>
                  <p className="text-[11px] text-espresso/60 mt-0.5">
                    Paytm, PhonePe, Amazon Pay, MobiKwik
                  </p>
                </div>
              </div>
            </div>

            <ChevronDown
              className={`w-4 h-4 text-chocolate/50 transition-transform duration-200 ${
                selectedMethod === 'wallets' ? 'rotate-180' : ''
              }`}
            />
          </div>

          {/* Expanded Content for Wallets */}
          {selectedMethod === 'wallets' && (
            <div className="p-4 sm:p-5 border-t border-chocolate/10 bg-ivory/40 space-y-2 text-xs">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-espresso/70 mb-2">
                Select Wallet
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {POPULAR_WALLETS.map((w) => (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => onSelectWallet(w.name)}
                    className={`p-3 text-left border text-xs font-semibold transition-all flex items-center justify-between ${
                      selectedWallet === w.name
                        ? 'border-chocolate bg-ivory text-chocolate shadow-2xs'
                        : 'border-chocolate/20 bg-ivory/70 text-espresso/80 hover:border-chocolate/50'
                    }`}
                  >
                    <span>{w.name}</span>
                    {selectedWallet === w.name && (
                      <Check className="w-3.5 h-3.5 text-chocolate shrink-0" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* ========================================================= */}
        {/* 5. CASH ON DELIVERY (COD)                                 */}
        {/* ========================================================= */}
        <div
          className={`border transition-all overflow-hidden ${
            selectedMethod === 'cod'
              ? 'border-chocolate bg-ivory shadow-subtle'
              : 'border-chocolate/15 bg-ivory/60 hover:border-chocolate/40'
          }`}
        >
          {/* Header */}
          <div
            onClick={() => onSelectMethod('cod')}
            className="p-4 flex items-center justify-between cursor-pointer select-none"
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${
                  selectedMethod === 'cod'
                    ? 'border-chocolate bg-chocolate'
                    : 'border-chocolate/30 bg-ivory'
                }`}
              >
                {selectedMethod === 'cod' && (
                  <div className="w-1.5 h-1.5 rounded-full bg-ivory" />
                )}
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded bg-champagne/20 flex items-center justify-center text-chocolate">
                  <Banknote className="w-4 h-4 text-chocolate" />
                </div>
                <div>
                  <span className="font-serif font-bold text-sm text-chocolate">
                    Cash on Delivery (COD)
                  </span>
                  <p className="text-[11px] text-espresso/60 mt-0.5">
                    Pay in cash upon doorstep delivery
                  </p>
                </div>
              </div>
            </div>

            <ChevronDown
              className={`w-4 h-4 text-chocolate/50 transition-transform duration-200 ${
                selectedMethod === 'cod' ? 'rotate-180' : ''
              }`}
            />
          </div>

          {/* Expanded Content for COD */}
          {selectedMethod === 'cod' && (
            <div className="p-4 sm:p-5 border-t border-chocolate/10 bg-ivory/40 text-xs text-espresso/80 leading-relaxed">
              <p>
                Please keep exact change ready of{' '}
                <strong className="text-chocolate font-bold">{formatPrice(totalAmount)}</strong> at the time of delivery.
                Our courier associate will confirm with an SMS / OTP prior to arrival.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
