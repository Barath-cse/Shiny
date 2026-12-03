import React, { useState, useEffect, useMemo, useRef } from 'react'
import { Link, Navigate } from 'react-router-dom'
import {
  Lock,
  CheckCircle2,
  PackageCheck,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  ShoppingBag,
  X,
} from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { useAuth, SavedAddress } from '../../context/AuthContext'
import { formatPrice } from '../../utils/cn'
import { Button } from '../../components/common/Button'
import { orderService } from '../../services/orderService'
import { CustomerDetailsForm, CustomerDetails, CustomerErrors } from '../../components/checkout/CustomerDetailsForm'
import { DeliveryAddressForm, DeliveryAddressDetails, AddressErrors } from '../../components/checkout/DeliveryAddressForm'
import { PayViaSection, PaymentMethodType } from '../../components/checkout/PayViaSection'
import { CheckoutOrderSummary } from '../../components/checkout/CheckoutOrderSummary'

export const CheckoutPage: React.FC = () => {
  const { user, isAuthenticated, saveUserAddress, deleteUserAddress } = useAuth()
  const {
    items,
    total,
    subtotal,
    shipping,
    discount,
    appliedPromo,
    applyPromoCode,
    removePromoCode,
    clearCart,
  } = useCart()

  const [placedOrderNumber, setPlacedOrderNumber] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showPaymentSection, setShowPaymentSection] = useState(false)
  const [selectedSavedAddressId, setSelectedSavedAddressId] = useState<string | null>(null)
  const hasAutoFilledAddressRef = useRef(false)

  const savedAddresses: SavedAddress[] = useMemo(() => {
    if (user?.savedAddresses && user.savedAddresses.length > 0) {
      return user.savedAddresses
    }
    return orderService.getUserAddresses(user?.id).map((a) => ({
      id: a.id,
      flatNo: a.addressLine1,
      street: a.addressLine2 || '',
      city: a.city,
      state: a.state || 'Tamil Nadu',
      pinCode: a.postalCode,
      label: a.label,
      isDefault: a.isDefault,
    }))
  }, [user?.savedAddresses, user?.id])

  useEffect(() => {
    if (!showPaymentSection) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isSubmitting) {
        setShowPaymentSection(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [showPaymentSection, isSubmitting])

  // 1. Customer Details State
  const [customerDetails, setCustomerDetails] = useState<CustomerDetails>({
    fullName: user?.name || '',
    phone: (user?.phone?.replace(/\D/g, '') || '').slice(-10),
    email: user?.email || '',
  })
  const [customerErrors, setCustomerErrors] = useState<CustomerErrors>({})

  // 2. Delivery Address State - auto-fills saved default address or falls back to Tamil Nadu
  const initialDefaultAddress = savedAddresses.find((a) => a.isDefault) || savedAddresses[0]
  const [addressDetails, setAddressDetails] = useState<DeliveryAddressDetails>(() =>
    initialDefaultAddress
      ? {
          flatNo: initialDefaultAddress.flatNo,
          street: initialDefaultAddress.street,
          city: initialDefaultAddress.city,
          state: initialDefaultAddress.state || 'Tamil Nadu',
          pinCode: initialDefaultAddress.pinCode,
          saveAddress: true,
        }
      : {
          flatNo: '',
          street: '',
          city: '',
          state: 'Tamil Nadu',
          pinCode: '',
          saveAddress: false,
        }
  )
  const [addressErrors, setAddressErrors] = useState<AddressErrors>({})

  useEffect(() => {
    if (user) {
      setCustomerDetails((prev) => ({
        fullName: prev.fullName || user.name || '',
        phone: prev.phone || (user.phone?.replace(/\D/g, '') || '').slice(-10),
        email: prev.email || user.email || '',
      }))
    }
  }, [user])

  useEffect(() => {
    if (hasAutoFilledAddressRef.current || savedAddresses.length === 0) return
    const def = savedAddresses.find((a) => a.isDefault) || savedAddresses[0]
    if (!def) return

    hasAutoFilledAddressRef.current = true
    setSelectedSavedAddressId(def.id)
    setAddressDetails((prev) =>
      prev.flatNo || prev.street || prev.city || prev.pinCode
        ? prev
        : {
            flatNo: def.flatNo,
            street: def.street,
            city: def.city,
            state: def.state || 'Tamil Nadu',
            pinCode: def.pinCode,
            saveAddress: true,
          }
    )
  }, [savedAddresses])

  // 3. Payment Method State
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethodType>('upi')
  const [upiApp, setUpiApp] = useState<string>('gpay')
  const [customUpiId, setCustomUpiId] = useState<string>('')
  const [cardDetails, setCardDetails] = useState({
    number: '',
    expiry: '',
    cvv: '',
    name: user?.name || '',
  })
  const [selectedBank, setSelectedBank] = useState<string>('HDFC Bank')

  // Validation function
  const validateForm = (): boolean => {
    const custErr: CustomerErrors = {}
    const addrErr: AddressErrors = {}

    // Customer details
    if (!customerDetails.fullName.trim() || customerDetails.fullName.trim().length < 2) {
      custErr.fullName = 'Please enter your full name.'
    }

    const cleanPhone = customerDetails.phone.replace(/\D/g, '')
    if (!cleanPhone || cleanPhone.length !== 10 || !/^[6-9]\d{9}$/.test(cleanPhone)) {
      custErr.phone = 'Please enter a valid 10-digit Indian mobile number.'
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!customerDetails.email.trim() || !emailRegex.test(customerDetails.email.trim())) {
      custErr.email = 'Please enter a valid email address for order confirmation.'
    }

    // Delivery address
    if (!addressDetails.flatNo.trim()) {
      addrErr.flatNo = 'House / Flat number is required.'
    }
    if (!addressDetails.street.trim() || addressDetails.street.trim().length < 3) {
      addrErr.street = 'Street address & landmark is required.'
    }
    if (!addressDetails.city.trim() || addressDetails.city.trim().length < 2) {
      addrErr.city = 'City is required.'
    }
    if (!addressDetails.state) {
      addrErr.state = 'Please select a delivery state.'
    }
    if (!addressDetails.pinCode.trim() || !/^[1-9][0-9]{5}$/.test(addressDetails.pinCode.trim())) {
      addrErr.pinCode = 'Please enter a valid 6-digit Indian PIN code.'
    }

    setCustomerErrors(custErr)
    setAddressErrors(addrErr)

    const isValid = Object.keys(custErr).length === 0 && Object.keys(addrErr).length === 0
    return isValid
  }

  const persistSavedAddressIfChecked = async () => {
    if (!addressDetails.saveAddress) return

    orderService.saveAddress(
      {
        fullName: customerDetails.fullName.trim(),
        phone: customerDetails.phone.trim(),
        addressLine1: addressDetails.flatNo.trim(),
        addressLine2: addressDetails.street.trim(),
        city: addressDetails.city.trim(),
        state: addressDetails.state,
        postalCode: addressDetails.pinCode.trim(),
        label: 'Home',
        isDefault: true,
      },
      user?.id
    )

    if (isAuthenticated) {
      await saveUserAddress({
        flatNo: addressDetails.flatNo.trim(),
        street: addressDetails.street.trim(),
        city: addressDetails.city.trim(),
        state: addressDetails.state,
        pinCode: addressDetails.pinCode.trim(),
        label: 'Home',
        isDefault: true,
      })
    }
  }

  const handleProceedToPayment = async () => {
    if (items.length === 0) return

    if (!validateForm()) {
      window.scrollTo({ top: 120, behavior: 'smooth' })
      return
    }

    await persistSavedAddressIfChecked()
    setShowPaymentSection(true)
  }

  const handlePlaceOrder = async () => {
    if (items.length === 0) return

    const isValid = validateForm()
    if (!isValid) {
      setShowPaymentSection(false)
      window.scrollTo({ top: 120, behavior: 'smooth' })
      return
    }

    setIsSubmitting(true)

    await persistSavedAddressIfChecked()

    // Determine readable payment label
    let paymentMethodLabel = 'UPI'
    if (selectedMethod === 'upi') {
      paymentMethodLabel = `UPI (${upiApp === 'other' ? customUpiId || 'Instant VPA' : upiApp.toUpperCase()})`
    } else if (selectedMethod === 'card') {
      paymentMethodLabel = 'Credit/Debit Card'
    } else if (selectedMethod === 'netbanking') {
      paymentMethodLabel = `Net Banking (${selectedBank})`
    }

    // Construct full street address
    const fullAddress = `${addressDetails.flatNo}, ${addressDetails.street}`

    // Smooth luxury checkout delay
    await new Promise((resolve) => setTimeout(resolve, 900))

    const order = await orderService.createOrder({
      items,
      subtotal,
      shipping,
      discount,
      total,
      promoCode: appliedPromo?.code,
      shippingAddress: {
        fullName: customerDetails.fullName,
        addressLine1: fullAddress,
        city: addressDetails.city,
        state: addressDetails.state,
        postalCode: addressDetails.pinCode,
        phone: customerDetails.phone,
      },
      paymentMethod: paymentMethodLabel,
    })

    clearCart()
    setShowPaymentSection(false)
    setPlacedOrderNumber(order.orderId)
    setIsSubmitting(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Authentication Guard: Guests must log in to access checkout
  if (!isAuthenticated) {
    return <Navigate to="/login?redirect=/checkout" replace />
  }

  // Empty Bag State
  if (items.length === 0 && !placedOrderNumber) {
    return (
      <div className="bg-ivory min-h-[70vh] flex items-center justify-center py-16 px-4 font-sans">
        <div className="max-w-md w-full text-center bg-ivory-light border border-chocolate/15 p-8 sm:p-10 shadow-luxury">
          <div className="w-16 h-16 rounded-full bg-champagne/20 text-chocolate flex items-center justify-center mx-auto mb-4">
            <ShoppingBag className="w-8 h-8 text-chocolate" />
          </div>
          <span className="text-[10px] uppercase font-bold tracking-luxury text-champagne-dark">
            Your Bag is Empty
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl text-chocolate font-normal mt-1 mb-2">
            No Silhouettes Selected
          </h2>
          <p className="text-xs text-espresso/70 mb-6 leading-relaxed">
            Please add handcrafted anti-tarnish jewellery to your shopping bag before proceeding with checkout.
          </p>
          <Link to="/shop">
            <Button variant="primary" size="md" className="gap-2">
              <span>Explore Boutique Archive</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  // Order Confirmed State
  if (placedOrderNumber) {
    return (
      <div className="bg-ivory min-h-screen py-8 sm:py-16 px-4 font-sans">
        <div className="max-w-xl mx-auto bg-ivory-light border border-champagne/40 p-5 sm:p-10 shadow-luxury relative overflow-hidden">
          {/* Top Gold Foil Accent Bar */}
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-champagne via-chocolate to-champagne" />

          <div className="text-center">
            <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mb-4 shadow-sm">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-luxury text-champagne-dark font-bold mb-1">
              <Sparkles className="w-3.5 h-3.5 text-champagne" />
              <span>Acquisition Confirmed</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl text-chocolate font-normal mb-1">
              Thank You, {customerDetails.fullName.split(' ')[0]}
            </h1>
            <p className="text-xs text-espresso/60 font-sans uppercase tracking-wider mb-6">
              Order Reference #{placedOrderNumber}
            </p>
          </div>

          <div className="p-4 bg-ivory border border-chocolate/15 mb-6 text-xs space-y-2">
            <div className="flex justify-between">
              <span className="text-espresso/60">Estimated Delivery:</span>
              <span className="font-bold text-chocolate">Within 2–4 Business Days</span>
            </div>
            <div className="flex justify-between">
              <span className="text-espresso/60">Courier Carrier:</span>
              <span className="font-bold text-chocolate">BlueDart Air Express (Insured)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-espresso/60">Delivery Address:</span>
              <span className="font-medium text-chocolate text-right max-w-[200px] truncate">
                {addressDetails.flatNo}, {addressDetails.city}
              </span>
            </div>
            <div className="flex justify-between border-t border-chocolate/10 pt-2 font-bold">
              <span>Total Paid / Reserved:</span>
              <span className="font-price text-chocolate text-sm">{formatPrice(total)}</span>
            </div>
          </div>

          <p className="text-xs text-espresso/75 text-center mb-8 leading-relaxed">
            A confirmation email and tax invoice have been dispatched to{' '}
            <strong className="text-chocolate">{customerDetails.email}</strong>. Our atelier team is carefully preparing your pieces with signature monogram velvet unboxing.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link to="/account" className="w-full sm:w-auto">
              <Button variant="primary" size="md" className="w-full justify-center gap-2">
                <PackageCheck className="w-4 h-4" />
                <span>Track Order in My Account</span>
              </Button>
            </Link>
            <Link to="/shop" className="w-full sm:w-auto">
              <Button variant="outline" size="md" className="w-full justify-center">
                <span>Continue Shopping</span>
              </Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  // Get Primary Action Button Text
  const getButtonLabel = () => {
    if (isSubmitting) return 'Securing Acquisition...'
    if (selectedMethod === 'card') return `Pay via Card (${formatPrice(total)})`
    if (selectedMethod === 'netbanking') return `Pay via Net Banking (${formatPrice(total)})`
    return `Pay via UPI (${formatPrice(total)})`
  }

  return (
    <div className="bg-ivory min-h-screen py-5 sm:py-12 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation & Header */}
        <div className="mb-5 sm:mb-6">
          <Link
            to="/cart"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-luxury text-espresso/60 hover:text-chocolate font-bold transition-colors mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Shopping Bag</span>
          </Link>
          <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-chocolate font-normal">
            Secure Checkout
          </h1>
        </div>

        {/* MOBILE COLLAPSIBLE ORDER SUMMARY (Wrappi UX) */}
        <CheckoutOrderSummary
          items={items}
          subtotal={subtotal}
          shipping={shipping}
          discount={discount}
          total={total}
          appliedPromo={appliedPromo}
          onApplyPromo={applyPromoCode}
          onRemovePromo={removePromoCode}
          isMobileCollapsible={true}
        />

        {/* 2-COLUMN CHECKOUT GRID (Desktop / Tablet) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-start">
          {/* LEFT COLUMN: Customer Details + Delivery Address */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            {/* A. Customer details */}
            <CustomerDetailsForm
              details={customerDetails}
              errors={customerErrors}
              onChange={(field, val) => {
                setCustomerDetails((prev) => ({ ...prev, [field]: val }))
                if (customerErrors[field]) {
                  setCustomerErrors((prev) => ({ ...prev, [field]: undefined }))
                }
              }}
            />

            {/* B. Delivery address */}
            <DeliveryAddressForm
              address={addressDetails}
              errors={addressErrors}
              savedAddresses={savedAddresses}
              selectedSavedAddressId={selectedSavedAddressId}
              onSelectSavedAddress={(saved) => {
                hasAutoFilledAddressRef.current = true
                setSelectedSavedAddressId(saved.id)
                setAddressDetails({
                  flatNo: saved.flatNo,
                  street: saved.street,
                  city: saved.city,
                  state: saved.state || 'Tamil Nadu',
                  pinCode: saved.pinCode,
                  saveAddress: true,
                })
                setAddressErrors({})
              }}
              onUseNewAddress={() => {
                hasAutoFilledAddressRef.current = true
                setSelectedSavedAddressId(null)
                setAddressDetails({
                  flatNo: '',
                  street: '',
                  city: '',
                  state: 'Tamil Nadu',
                  pinCode: '',
                  saveAddress: true,
                })
                setAddressErrors({})
              }}
              onDeleteSavedAddress={async (addressId) => {
                orderService.deleteAddress(addressId, user?.id)
                await deleteUserAddress(addressId)
                if (selectedSavedAddressId === addressId) {
                  setSelectedSavedAddressId(null)
                }
              }}
              onChange={(field, val) => {
                hasAutoFilledAddressRef.current = true
                if (field !== 'saveAddress') {
                  setSelectedSavedAddressId(null)
                }
                setAddressDetails((prev) => ({ ...prev, [field]: val }))
                if (addressErrors[field as keyof AddressErrors]) {
                  setAddressErrors((prev) => ({ ...prev, [field]: undefined }))
                }
              }}
            />

            {/* Primary Action Button (Opens Blurred Payment Overlay Above Page) */}
            <div className="pt-1 sm:pt-2">
              <Button
                variant="primary"
                size="lg"
                icon={<ArrowRight className="w-4 h-4 shrink-0" />}
                onClick={handleProceedToPayment}
                className="w-full justify-center group shadow-luxury text-xs sm:text-sm py-3.5"
              >
                <Lock className="w-4 h-4 text-champagne shrink-0" />
                <span>Pay ({formatPrice(total)})</span>
              </Button>
            </div>
          </div>

          {/* RIGHT COLUMN: Sticky Order Summary (Desktop) */}
          <div className="hidden lg:block lg:col-span-5">
            <CheckoutOrderSummary
              items={items}
              subtotal={subtotal}
              shipping={shipping}
              discount={discount}
              total={total}
              appliedPromo={appliedPromo}
              onApplyPromo={applyPromoCode}
              onRemovePromo={removePromoCode}
              isMobileCollapsible={false}
            />
          </div>
        </div>
      </div>

      {/* PAYMENT OVERLAY MODAL (Appears above checkout page with blurred background) */}
      {showPaymentSection && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 font-sans"
          role="dialog"
          aria-modal="true"
          aria-labelledby="checkout-payment-modal-title"
        >
          {/* Blurred Dimmed Backdrop */}
          <div
            onClick={() => !isSubmitting && setShowPaymentSection(false)}
            className="fixed inset-0 bg-espresso/65 backdrop-blur-md transition-opacity"
          />

          {/* Modal / Mobile Bottom Sheet */}
          <div className="relative z-10 w-full sm:max-w-xl bg-ivory-light border-t sm:border border-champagne/40 shadow-luxury-lg max-h-[92dvh] sm:max-h-[90vh] flex flex-col overflow-hidden rounded-t-xl sm:rounded-none">
            {/* Sticky Pay Via Header */}
            <div className="px-4 py-3.5 sm:px-6 sm:py-4 border-b border-chocolate/10 flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-6 h-6 rounded-full bg-chocolate text-ivory text-xs font-bold flex items-center justify-center font-sans shrink-0">
                  3
                </div>
                <h2
                  id="checkout-payment-modal-title"
                  className="font-serif text-lg sm:text-xl text-chocolate font-normal truncate"
                >
                  Pay via
                </h2>
              </div>

              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => setShowPaymentSection(false)}
                aria-label="Close payment window"
                className="p-1.5 text-espresso/60 hover:text-chocolate transition-colors disabled:opacity-40 shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Payment Options */}
            <div className="flex-1 overflow-y-auto p-3.5 sm:p-6">
              <PayViaSection
                selectedMethod={selectedMethod}
                onSelectMethod={(m) => setSelectedMethod(m)}
                totalAmount={total}
                upiApp={upiApp}
                onSelectUpiApp={(app) => setUpiApp(app)}
                customUpiId={customUpiId}
                onChangeCustomUpiId={(id) => setCustomUpiId(id)}
                cardDetails={cardDetails}
                onChangeCardDetails={(field, val) =>
                  setCardDetails((prev) => ({ ...prev, [field]: val }))
                }
                selectedBank={selectedBank}
                onSelectBank={(bank) => setSelectedBank(bank)}
              />
            </div>

            {/* Sticky Modal Footer Action */}
            <div className="p-3.5 sm:p-5 border-t border-chocolate/15 bg-ivory-light shrink-0 pb-[max(0.875rem,env(safe-area-inset-bottom))]">
              <Button
                variant="primary"
                size="lg"
                icon={!isSubmitting ? <ArrowRight className="w-4 h-4 shrink-0" /> : undefined}
                disabled={isSubmitting}
                onClick={handlePlaceOrder}
                className="w-full justify-center group shadow-luxury text-xs sm:text-sm py-3.5"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-ivory/30 border-t-ivory rounded-full animate-spin" />
                    <span>Processing Secure Payment...</span>
                  </span>
                ) : (
                  <>
                    <Lock className="w-4 h-4 text-champagne shrink-0" />
                    <span>{getButtonLabel()}</span>
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
