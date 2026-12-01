import React, { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import {
  Lock,
  CheckCircle2,
  PackageCheck,
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  ShoppingBag,
} from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'
import { formatPrice } from '../../utils/cn'
import { Button } from '../../components/common/Button'
import { orderService } from '../../services/orderService'
import { CustomerDetailsForm, CustomerDetails, CustomerErrors } from '../../components/checkout/CustomerDetailsForm'
import { DeliveryAddressForm, DeliveryAddressDetails, AddressErrors } from '../../components/checkout/DeliveryAddressForm'
import { PayViaSection, PaymentMethodType } from '../../components/checkout/PayViaSection'
import { CheckoutOrderSummary } from '../../components/checkout/CheckoutOrderSummary'

export const CheckoutPage: React.FC = () => {
  const { user, isAuthenticated } = useAuth()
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

  // 1. Customer Details State
  const [customerDetails, setCustomerDetails] = useState<CustomerDetails>({
    fullName: user?.name || '',
    phone: user?.phone?.replace(/\D/g, '') || '',
    email: user?.email || '',
  })
  const [customerErrors, setCustomerErrors] = useState<CustomerErrors>({})

  // 2. Delivery Address State - starts empty for manual input
  const [addressDetails, setAddressDetails] = useState<DeliveryAddressDetails>({
    flatNo: '',
    street: '',
    city: '',
    state: '',
    pinCode: '',
    saveAddress: false,
  })
  const [addressErrors, setAddressErrors] = useState<AddressErrors>({})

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
  const [selectedWallet, setSelectedWallet] = useState<string>('Paytm Wallet')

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

  const handlePlaceOrder = async () => {
    if (items.length === 0) return

    const isValid = validateForm()
    if (!isValid) {
      window.scrollTo({ top: 120, behavior: 'smooth' })
      return
    }

    setIsSubmitting(true)

    // Save address if requested
    if (addressDetails.saveAddress) {
      orderService.saveAddress({
        fullName: customerDetails.fullName,
        phone: customerDetails.phone,
        addressLine1: addressDetails.flatNo,
        addressLine2: addressDetails.street,
        city: addressDetails.city,
        state: addressDetails.state,
        postalCode: addressDetails.pinCode,
        label: 'Home',
        isDefault: true,
      })
    }

    // Determine readable payment label
    let paymentMethodLabel = 'UPI'
    if (selectedMethod === 'upi') {
      paymentMethodLabel = `UPI (${upiApp === 'other' ? customUpiId || 'Instant VPA' : upiApp.toUpperCase()})`
    } else if (selectedMethod === 'card') {
      paymentMethodLabel = 'Credit/Debit Card'
    } else if (selectedMethod === 'netbanking') {
      paymentMethodLabel = `Net Banking (${selectedBank})`
    } else if (selectedMethod === 'wallets') {
      paymentMethodLabel = `Wallet (${selectedWallet})`
    } else if (selectedMethod === 'cod') {
      paymentMethodLabel = 'Cash on Delivery (COD)'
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
      <div className="bg-ivory min-h-screen py-12 sm:py-16 px-4 font-sans">
        <div className="max-w-xl mx-auto bg-ivory-light border border-champagne/40 p-7 sm:p-10 shadow-luxury relative overflow-hidden">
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
    if (selectedMethod === 'upi') return `Pay via UPI (${formatPrice(total)})`
    if (selectedMethod === 'card') return `Pay via Card (${formatPrice(total)})`
    if (selectedMethod === 'netbanking') return `Pay via Net Banking (${formatPrice(total)})`
    if (selectedMethod === 'wallets') return `Pay via Wallet (${formatPrice(total)})`
    return `Place Order via COD (${formatPrice(total)})`
  }

  return (
    <div className="bg-ivory min-h-screen py-8 sm:py-12 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation & Header */}
        <div className="mb-6 pb-4 border-b border-chocolate/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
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

          <div className="flex items-center gap-3 text-xs text-chocolate/80">
            <div className="flex items-center gap-1.5 bg-ivory-light border border-chocolate/15 px-3 py-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
              <span className="font-bold text-[11px] uppercase tracking-wider">
                100% Anti-Tarnish Lifetime Warranty
              </span>
            </div>
          </div>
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* LEFT COLUMN: Customer Details + Delivery Address + Pay Via */}
          <div className="lg:col-span-7 space-y-6">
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
              onChange={(field, val) => {
                setAddressDetails((prev) => ({ ...prev, [field]: val }))
                if (addressErrors[field as keyof AddressErrors]) {
                  setAddressErrors((prev) => ({ ...prev, [field]: undefined }))
                }
              }}
            />

            {/* C. Payment Section – "Pay via" (Wrappi Inspired) */}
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
              selectedWallet={selectedWallet}
              onSelectWallet={(wallet) => setSelectedWallet(wallet)}
            />

            {/* Primary Action Button */}
            <div className="pt-2">
              <Button
                variant="primary"
                size="lg"
                disabled={isSubmitting}
                onClick={handlePlaceOrder}
                className="w-full justify-center group shadow-luxury text-sm py-3.5"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-ivory/30 border-t-ivory rounded-full animate-spin" />
                    <span>Processing Secure Payment...</span>
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Lock className="w-4 h-4 text-champagne" />
                    <span>{getButtonLabel()}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                )}
              </Button>

              <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[11px] text-espresso/60 uppercase tracking-wider font-semibold text-center">
                <span>✦ Safe & Encrypted</span>
                <span>✦ Insured Delivery</span>
                <span>✦ Lifetime Replacement</span>
              </div>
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
    </div>
  )
}
