import { useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  CreditCard,
  Landmark,
  ShoppingBag,
  Tag,
  Truck,
  X,
} from 'lucide-react';
import { PRODUCTS, formatPKR } from '../data/catalog';
import { CartItem, Order, Product } from '../types';
import { GarmentArt } from './GarmentArt';

type PaymentMethod = 'cod' | 'card' | 'transfer';
type BillingMode = 'same' | 'different';

interface PromoRule {
  code: string;
  label: string;
  type: 'percent' | 'fixed';
  value: number;
}

const PROMO_CODES: Record<string, PromoRule> = {
  WEAVES10: { code: 'WEAVES10', label: '10% off your order', type: 'percent', value: 10 },
  FIRST10: { code: 'FIRST10', label: '10% off first order', type: 'percent', value: 10 },
  SAVE500: { code: 'SAVE500', label: 'Rs. 500 off', type: 'fixed', value: 500 },
};

const FREE_DELIVERY_THRESHOLD = 4000;
const STANDARD_SHIPPING_FEE = 250;

function isValidPakistanPhone(value: string): boolean {
  const digits = value.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 13;
}

interface CheckoutViewProps {
  items: CartItem[];
  onBackToShop: () => void;
  onPlaceOrder: (details: {
    customerName: string;
    phone: string;
    city: string;
    address: string;
    totalOverride?: number;
  }) => Order;
}

export function CheckoutView({ items, onBackToShop, onPlaceOrder }: CheckoutViewProps) {
  const [contact, setContact] = useState('');
  const [emailOffers, setEmailOffers] = useState(true);

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [phone, setPhone] = useState('');
  const [saveInfo, setSaveInfo] = useState(false);

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [billingMode, setBillingMode] = useState<BillingMode>('same');

  // Separate billing address fields
  const [billFirstName, setBillFirstName] = useState('');
  const [billLastName, setBillLastName] = useState('');
  const [billAddress, setBillAddress] = useState('');
  const [billCity, setBillCity] = useState('');
  const [billPostal, setBillPostal] = useState('');
  const [billPhone, setBillPhone] = useState('');

  // Card inputs (UI-only, never persisted)
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');

  // Discount code
  const [discountInput, setDiscountInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<PromoRule | null>(null);
  const [discountError, setDiscountError] = useState('');
  const [applyingCode, setApplyingCode] = useState(false);

  // Form validation & confirmation
  const [phoneTouched, setPhoneTouched] = useState(false);
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  const resolved = useMemo(() => {
    return items
      .map((item) => {
        const product = PRODUCTS.find((p) => p.id === item.productId);
        return product ? { ...item, product } : null;
      })
      .filter(Boolean) as Array<CartItem & { product: Product }>;
  }, [items]);

  const subtotal = useMemo(
    () =>
      resolved.reduce(
        (sum, entry) => sum + (entry.unitPrice ?? entry.product.price) * entry.quantity,
        0
      ),
    [resolved]
  );

  const discountAmount = useMemo(() => {
    if (!appliedPromo) return 0;
    if (appliedPromo.type === 'percent') {
      return Math.round((subtotal * appliedPromo.value) / 100);
    }
    return Math.min(subtotal, appliedPromo.value);
  }, [appliedPromo, subtotal]);

  const afterDiscount = Math.max(0, subtotal - discountAmount);
  const isFreeShipping = afterDiscount >= FREE_DELIVERY_THRESHOLD;
  const shippingFee = resolved.length === 0 ? 0 : isFreeShipping ? 0 : STANDARD_SHIPPING_FEE;
  const total = afterDiscount + shippingFee;

  const phoneInvalid = phoneTouched && phone.trim().length > 0 && !isValidPakistanPhone(phone);

  const handleApplyDiscount = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = discountInput.trim().toUpperCase();
    if (!cleaned) {
      setDiscountError('Enter a valid discount code');
      return;
    }
    setApplyingCode(true);
    window.setTimeout(() => {
      setApplyingCode(false);
      const match = PROMO_CODES[cleaned];
      if (!match) {
        setDiscountError('Enter a valid discount code');
        return;
      }
      setAppliedPromo(match);
      setDiscountError('');
      setDiscountInput('');
    }, 220);
  };

  const handleCompleteOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setPhoneTouched(true);

    if (!contact.trim()) {
      setFormError('Please enter your email or mobile phone number.');
      return;
    }
    if (!firstName.trim() || !address.trim() || !city.trim()) {
      setFormError('Please complete all required delivery address fields.');
      return;
    }
    if (!isValidPakistanPhone(phone)) {
      setFormError('Enter a valid phone number');
      return;
    }
    if (
      billingMode === 'different' &&
      (!billFirstName.trim() || !billAddress.trim() || !billCity.trim())
    ) {
      setFormError('Please complete your billing address details.');
      return;
    }
    if (paymentMethod === 'card' && (!cardNumber.trim() || !cardExpiry.trim() || !cardCvc.trim())) {
      setFormError('Please fill in card details or switch to Cash on Delivery (COD).');
      return;
    }

    setFormError('');
    setSubmitting(true);

    window.setTimeout(() => {
      const fullName = `${firstName.trim()} ${lastName.trim()}`.trim();
      const order = onPlaceOrder({
        customerName: fullName,
        phone: phone.trim(),
        city: city.trim(),
        address: `${address.trim()}${postalCode.trim() ? `, ${postalCode.trim()}` : ''}`,
        totalOverride: total,
      });
      setSubmitting(false);
      setConfirmedOrder(order);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 300);
  };

  if (confirmedOrder) {
    return (
      <div className="min-h-screen bg-[#f7f7f8] flex flex-col">
        <header className="bg-white border-b border-slate-200">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
            <button
              type="button"
              onClick={onBackToShop}
              className="text-left cursor-pointer"
            >
              <span className="block font-display text-[19px] font-black tracking-tight text-[#0d1b31] leading-none">
                WEAVES
              </span>
              <span className="block text-[9.5px] font-bold tracking-[0.26em] text-[#b88920] uppercase mt-0.5">
                Factory Outlet
              </span>
            </button>
            <button
              type="button"
              onClick={onBackToShop}
              className="text-[13px] font-semibold text-[#0d1b31] hover:text-[#b88920] transition-colors cursor-pointer"
            >
              Continue Shopping
            </button>
          </div>
        </header>

        <main className="flex-1 flex items-center justify-center p-4 sm:p-8">
          <div className="w-full max-w-[540px] bg-white rounded-lg border border-slate-200 shadow-sm p-6 sm:p-8 text-center">
            <div className="w-14 h-14 mx-auto rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <p className="mt-4 text-[12px] font-bold uppercase tracking-widest text-emerald-700">
              Order Confirmed
            </p>
            <h1 className="mt-1 text-[24px] sm:text-[26px] font-extrabold text-[#0d1b31]">
              Thank you, {confirmedOrder.customerName}!
            </h1>
            <p className="mt-2 text-[14px] text-slate-600">
              Order <strong className="text-[#0d1b31]">{confirmedOrder.id}</strong> has been placed
              and is being prepared for nationwide dispatch.
            </p>

            <div className="mt-6 rounded-md bg-[#f8f9fb] border border-slate-200 p-4 text-left space-y-2 text-[13.5px]">
              <div className="flex justify-between gap-4">
                <span className="text-slate-500">Payment Method</span>
                <span className="font-semibold text-[#0d1b31]">
                  {paymentMethod === 'cod'
                    ? 'Cash on Delivery (COD)'
                    : paymentMethod === 'card'
                    ? 'Debit / Credit Card'
                    : 'Bank Transfer / Wallet'}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-slate-500">Delivery To</span>
                <span className="font-semibold text-[#0d1b31] text-right">
                  {confirmedOrder.city}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-slate-500">Phone</span>
                <span className="font-semibold text-[#0d1b31]">{confirmedOrder.phone}</span>
              </div>
              <div className="pt-2 border-t border-slate-200 flex justify-between gap-4 text-[15px]">
                <span className="font-bold text-[#0d1b31]">Order Total</span>
                <span className="font-extrabold text-[#dba532] tabular-nums">
                  {formatPKR(confirmedOrder.total)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onBackToShop}
              className="mt-6 w-full h-11 rounded-md bg-[#0d1b31] hover:bg-[#162a4a] text-white text-[14px] font-bold transition-colors cursor-pointer"
            >
              Continue Shopping
            </button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Minimal Checkout Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <button
            type="button"
            onClick={onBackToShop}
            className="text-left cursor-pointer"
          >
            <span className="block font-display text-[20px] font-black tracking-tight text-[#0d1b31] leading-none">
              WEAVES
            </span>
            <span className="block text-[9.5px] font-bold tracking-[0.26em] text-[#b88920] uppercase mt-0.5">
              Factory Outlet
            </span>
          </button>

          <button
            type="button"
            onClick={onBackToShop}
            aria-label="Return to shopping bag"
            className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#0d1b31] hover:text-[#b88920] transition-colors cursor-pointer"
          >
            <span className="hidden sm:inline">Return to Store</span>
            <ShoppingBag className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Main Split Checkout Grid */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-[minmax(0,1.22fr)_minmax(0,0.92fr)]">
        {/* LEFT COLUMN — Checkout Form */}
        <form
          onSubmit={handleCompleteOrder}
          noValidate
          className="px-4 sm:px-8 lg:pl-12 lg:pr-10 py-7 sm:py-9 max-w-[680px] w-full lg:ml-auto space-y-7"
        >
          {resolved.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <ShoppingBag className="w-12 h-12 mx-auto text-slate-300" />
              <h1 className="text-[20px] font-bold text-[#0d1b31]">Your cart is empty</h1>
              <p className="text-[14px] text-slate-500">
                Add items from our store to complete your order.
              </p>
              <button
                type="button"
                onClick={onBackToShop}
                className="mt-2 px-6 h-10 rounded-md bg-[#0d1b31] text-white text-sm font-bold cursor-pointer"
              >
                Browse Products
              </button>
            </div>
          ) : (
            <>
              {/* Contact Section */}
              <section className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-[19px] font-bold text-[#0d1b31]">Contact</h2>
                  <span className="text-[12px] text-slate-500">Guest Checkout</span>
                </div>
                <input
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="Email or mobile phone number"
                  className="w-full h-11 px-3.5 text-[14px] border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#e6b84c]/60 focus:border-[#0d1b31]"
                />
                <label className="inline-flex items-center gap-2 text-[13px] text-slate-600 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={emailOffers}
                    onChange={(e) => setEmailOffers(e.target.checked)}
                    className="w-4 h-4 rounded accent-[#0d1b31]"
                  />
                  <span>Email me with news and offers</span>
                </label>
              </section>

              {/* Delivery Section */}
              <section className="space-y-3">
                <h2 className="text-[19px] font-bold text-[#0d1b31]">Delivery</h2>

                <div>
                  <label className="block text-[11px] font-medium text-slate-500 mb-1">
                    Country/Region
                  </label>
                  <select
                    defaultValue="Pakistan"
                    className="w-full h-11 px-3.5 text-[14px] border border-slate-300 rounded-md bg-white text-[#0d1b31] focus:outline-none focus:ring-2 focus:ring-[#e6b84c]/60 focus:border-[#0d1b31]"
                  >
                    <option value="Pakistan">Pakistan</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="First name"
                    className="h-11 px-3.5 text-[14px] border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#e6b84c]/60 focus:border-[#0d1b31]"
                  />
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Last name"
                    className="h-11 px-3.5 text-[14px] border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#e6b84c]/60 focus:border-[#0d1b31]"
                  />
                </div>

                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Address (House / Street / Sector / Landmark)"
                  className="w-full h-11 px-3.5 text-[14px] border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#e6b84c]/60 focus:border-[#0d1b31]"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="City"
                    className="h-11 px-3.5 text-[14px] border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#e6b84c]/60 focus:border-[#0d1b31]"
                  />
                  <input
                    type="text"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="Postal code (optional)"
                    className="h-11 px-3.5 text-[14px] border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#e6b84c]/60 focus:border-[#0d1b31]"
                  />
                </div>

                <div>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    onBlur={() => setPhoneTouched(true)}
                    placeholder="Phone (e.g. 0300-1234567)"
                    className={`w-full h-11 px-3.5 text-[14px] border rounded-md focus:outline-none focus:ring-2 ${
                      phoneInvalid
                        ? 'border-rose-500 focus:ring-rose-200 focus:border-rose-500'
                        : 'border-slate-300 focus:ring-[#e6b84c]/60 focus:border-[#0d1b31]'
                    }`}
                  />
                  {phoneInvalid && (
                    <p className="mt-1.5 text-[12px] font-medium text-rose-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>Enter a valid phone number</span>
                    </p>
                  )}
                </div>

                <label className="inline-flex items-center gap-2 text-[13px] text-slate-600 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={saveInfo}
                    onChange={(e) => setSaveInfo(e.target.checked)}
                    className="w-4 h-4 rounded accent-[#0d1b31]"
                  />
                  <span>Save this information for next time</span>
                </label>
              </section>

              {/* Shipping Method Section */}
              <section className="space-y-2.5">
                <h2 className="text-[16px] font-bold text-[#0d1b31]">Shipping method</h2>
                {phoneInvalid ? (
                  <div className="rounded-md bg-rose-50 border border-rose-200 px-4 py-3 text-[13px] text-rose-700 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>Update the phone number in your delivery address to see shipping.</span>
                  </div>
                ) : (
                  <div className="rounded-md border border-[#0d1b31] bg-[#f8f9fb] px-4 py-3 flex items-center justify-between text-[13.5px]">
                    <span className="flex items-center gap-2 font-medium text-[#0d1b31]">
                      <Truck className="w-4 h-4 text-[#b88920]" />
                      {isFreeShipping ? 'Free Delivery (Orders Rs. 4,000+)' : 'Standard Nationwide Delivery'}
                    </span>
                    <span className="font-bold text-[#0d1b31]">
                      {isFreeShipping ? 'FREE' : formatPKR(STANDARD_SHIPPING_FEE)}
                    </span>
                  </div>
                )}
              </section>

              {/* Payment Accordion Section */}
              <section className="space-y-2.5">
                <div>
                  <h2 className="text-[19px] font-bold text-[#0d1b31]">Payment</h2>
                  <p className="text-[12.5px] text-slate-500 mt-0.5">
                    Choose your preferred payment method for this order.
                  </p>
                </div>

                <div className="rounded-md border border-slate-300 overflow-hidden divide-y divide-slate-200">
                  {/* Option 1: Cash on Delivery */}
                  <div className={paymentMethod === 'cod' ? 'bg-[#fdf8eb]' : 'bg-white'}>
                    <label className="flex items-center justify-between px-4 py-3.5 cursor-pointer">
                      <span className="flex items-center gap-2.5 text-[14px] font-semibold text-[#0d1b31]">
                        <input
                          type="radio"
                          name="payment"
                          checked={paymentMethod === 'cod'}
                          onChange={() => setPaymentMethod('cod')}
                          className="accent-[#0d1b31]"
                        />
                        <span>Cash on Delivery (COD)</span>
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#8a6510] bg-[#e6b84c]/25 px-2 py-0.5 rounded-full">
                        Popular
                      </span>
                    </label>
                    {paymentMethod === 'cod' && (
                      <div className="px-4 pb-3.5 pt-0.5 text-[13px] text-slate-600 pl-10">
                        Pay in cash when your parcel arrives at your doorstep anywhere in Pakistan.
                      </div>
                    )}
                  </div>

                  {/* Option 2: Debit / Credit Card */}
                  <div className={paymentMethod === 'card' ? 'bg-[#fdf8eb]' : 'bg-white'}>
                    <label className="flex items-center justify-between px-4 py-3.5 cursor-pointer">
                      <span className="flex items-center gap-2.5 text-[14px] font-semibold text-[#0d1b31]">
                        <input
                          type="radio"
                          name="payment"
                          checked={paymentMethod === 'card'}
                          onChange={() => setPaymentMethod('card')}
                          className="accent-[#0d1b31]"
                        />
                        <span>Pay Debit/Credit Card</span>
                      </span>
                      <CreditCard className="w-4.5 h-4.5 text-slate-500" />
                    </label>
                    {paymentMethod === 'card' && (
                      <div className="px-4 pb-4 space-y-2.5 bg-slate-50 border-t border-slate-200 pt-3">
                        <input
                          type="text"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          placeholder="Card number (demo only)"
                          className="w-full h-10 px-3 text-[13.5px] bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#0d1b31]"
                        />
                        <div className="grid grid-cols-2 gap-2.5">
                          <input
                            type="text"
                            value={cardExpiry}
                            onChange={(e) => setCardExpiry(e.target.value)}
                            placeholder="MM / YY"
                            className="h-10 px-3 text-[13.5px] bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#0d1b31]"
                          />
                          <input
                            type="text"
                            value={cardCvc}
                            onChange={(e) => setCardCvc(e.target.value)}
                            placeholder="Security code"
                            className="h-10 px-3 text-[13.5px] bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#0d1b31]"
                          />
                        </div>
                        <p className="text-[11.5px] text-slate-500">
                          Demo checkout: card details are not charged or saved.
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Option 3: Bank Transfer / Digital Wallet */}
                  <div className={paymentMethod === 'transfer' ? 'bg-[#fdf8eb]' : 'bg-white'}>
                    <label className="flex items-center justify-between px-4 py-3.5 cursor-pointer">
                      <span className="flex items-center gap-2.5 text-[14px] font-semibold text-[#0d1b31]">
                        <input
                          type="radio"
                          name="payment"
                          checked={paymentMethod === 'transfer'}
                          onChange={() => setPaymentMethod('transfer')}
                          className="accent-[#0d1b31]"
                        />
                        <span>EasyPaisa / JazzCash / Bank Transfer</span>
                      </span>
                      <Landmark className="w-4.5 h-4.5 text-slate-500" />
                    </label>
                    {paymentMethod === 'transfer' && (
                      <div className="px-4 pb-3.5 pt-0.5 text-[13px] text-slate-600 pl-10">
                        Our team will confirm transfer details with you via phone/WhatsApp after
                        order placement.
                      </div>
                    )}
                  </div>
                </div>
              </section>

              {/* Billing Address Accordion */}
              <section className="space-y-2.5">
                <h2 className="text-[16px] font-bold text-[#0d1b31]">Billing address</h2>
                <div className="rounded-md border border-slate-300 overflow-hidden divide-y divide-slate-200">
                  <label
                    className={`flex items-center gap-2.5 px-4 py-3.5 cursor-pointer text-[14px] font-medium text-[#0d1b31] ${
                      billingMode === 'same' ? 'bg-[#fdf8eb]' : 'bg-white'
                    }`}
                  >
                    <input
                      type="radio"
                      name="billing"
                      checked={billingMode === 'same'}
                      onChange={() => setBillingMode('same')}
                      className="accent-[#0d1b31]"
                    />
                    <span>Same as shipping address</span>
                  </label>

                  <div className={billingMode === 'different' ? 'bg-[#fdf8eb]' : 'bg-white'}>
                    <label className="flex items-center gap-2.5 px-4 py-3.5 cursor-pointer text-[14px] font-medium text-[#0d1b31]">
                      <input
                        type="radio"
                        name="billing"
                        checked={billingMode === 'different'}
                        onChange={() => setBillingMode('different')}
                        className="accent-[#0d1b31]"
                      />
                      <span>Use a different billing address</span>
                    </label>

                    {billingMode === 'different' && (
                      <div className="px-4 pb-4 pt-2 border-t border-slate-200 bg-slate-50 space-y-2.5">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          <input
                            type="text"
                            value={billFirstName}
                            onChange={(e) => setBillFirstName(e.target.value)}
                            placeholder="First name"
                            className="h-10 px-3 text-[13.5px] bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#0d1b31]"
                          />
                          <input
                            type="text"
                            value={billLastName}
                            onChange={(e) => setBillLastName(e.target.value)}
                            placeholder="Last name"
                            className="h-10 px-3 text-[13.5px] bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#0d1b31]"
                          />
                        </div>
                        <input
                          type="text"
                          value={billAddress}
                          onChange={(e) => setBillAddress(e.target.value)}
                          placeholder="Billing address"
                          className="w-full h-10 px-3 text-[13.5px] bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#0d1b31]"
                        />
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          <input
                            type="text"
                            value={billCity}
                            onChange={(e) => setBillCity(e.target.value)}
                            placeholder="City"
                            className="h-10 px-3 text-[13.5px] bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#0d1b31]"
                          />
                          <input
                            type="text"
                            value={billPostal}
                            onChange={(e) => setBillPostal(e.target.value)}
                            placeholder="Postal code (optional)"
                            className="h-10 px-3 text-[13.5px] bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#0d1b31]"
                          />
                        </div>
                        <input
                          type="tel"
                          value={billPhone}
                          onChange={(e) => setBillPhone(e.target.value)}
                          placeholder="Phone (optional)"
                          className="w-full h-10 px-3 text-[13.5px] bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#0d1b31]"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </section>

              {formError && (
                <div className="rounded-md bg-rose-50 border border-rose-200 px-4 py-3 text-[13px] font-medium text-rose-700 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full h-12 rounded-md bg-[#0d1b31] hover:bg-[#162a4a] disabled:opacity-75 text-white text-[15px] font-bold tracking-wide transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <span className="w-5 h-5 rounded-full border-2 border-white/40 border-t-white animate-spin" />
                ) : (
                  <span>Complete order</span>
                )}
              </button>
            </>
          )}
        </form>

        {/* RIGHT COLUMN — Sticky Order Summary */}
        <aside className="bg-[#f5f5f5] border-t lg:border-t-0 lg:border-l border-slate-200 px-4 sm:px-8 lg:pl-10 lg:pr-12 py-7 sm:py-9">
          <div className="lg:sticky lg:top-24 max-w-[440px] w-full space-y-5">
            {/* Cart Items List */}
            <div className="space-y-4">
              {resolved.map((entry) => (
                <div
                  key={`${entry.productId}-${entry.size}-${entry.color}`}
                  className="flex items-center gap-3.5"
                >
                  <div className="relative w-16 h-16 rounded-md border border-slate-200 bg-white overflow-visible shrink-0">
                    <div className="w-full h-full rounded-md overflow-hidden flex items-center justify-center bg-[#f4f5f7]">
                      {entry.product.image ? (
                        <img
                          src={entry.product.image}
                          alt={entry.product.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <div className="w-11 h-11">
                          <GarmentArt
                            kind={entry.product.garment || 'shirt'}
                            color={entry.product.garmentColor || '#172744'}
                          />
                        </div>
                      )}
                    </div>
                    <span className="absolute -top-2 -right-2 min-w-[20px] h-5 px-1 rounded-full bg-[#0d1b31] text-white text-[11px] font-bold flex items-center justify-center tabular-nums">
                      {entry.quantity}
                    </span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-[13.5px] font-semibold text-[#0d1b31] truncate">
                      {entry.product.name}
                    </p>
                    <p className="text-[12px] text-slate-500">
                      {entry.size} / {entry.color}
                    </p>
                  </div>

                  <span className="text-[13.5px] font-semibold text-[#0d1b31] tabular-nums shrink-0">
                    {formatPKR((entry.unitPrice ?? entry.product.price) * entry.quantity)}
                  </span>
                </div>
              ))}
            </div>

            {/* Discount Code Box */}
            <div className="pt-4 border-t border-slate-200 space-y-2.5">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={discountInput}
                  onChange={(e) => {
                    setDiscountInput(e.target.value);
                    if (discountError) setDiscountError('');
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleApplyDiscount(e);
                  }}
                  placeholder="Discount code (try WEAVES10)"
                  className={`flex-1 h-11 px-3.5 text-[13.5px] bg-white border rounded-md focus:outline-none focus:ring-2 ${
                    discountError
                      ? 'border-rose-500 focus:ring-rose-200 focus:border-rose-500'
                      : 'border-slate-300 focus:ring-[#e6b84c]/60 focus:border-[#0d1b31]'
                  }`}
                />
                <button
                  type="button"
                  onClick={handleApplyDiscount}
                  disabled={applyingCode}
                  className="px-5 h-11 rounded-md bg-[#0d1b31] hover:bg-[#162a4a] disabled:opacity-75 text-white text-[13px] font-bold transition-colors cursor-pointer shrink-0"
                >
                  {applyingCode ? '...' : 'Apply'}
                </button>
              </div>

              {discountError && (
                <p className="text-[12px] font-medium text-rose-600">{discountError}</p>
              )}

              {appliedPromo && (
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-800 text-[12px] font-semibold">
                  <Tag className="w-3.5 h-3.5" />
                  <span>
                    {appliedPromo.code} ({appliedPromo.label})
                  </span>
                  <button
                    type="button"
                    onClick={() => setAppliedPromo(null)}
                    aria-label="Remove discount code"
                    className="ml-1 text-emerald-700 hover:text-emerald-950 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>

            {/* Price Breakdown */}
            <div className="pt-4 border-t border-slate-200 space-y-2.5 text-[13.5px]">
              <div className="flex justify-between text-slate-600 tabular-nums">
                <span>Subtotal</span>
                <span className="font-semibold text-[#0d1b31]">{formatPKR(subtotal)}</span>
              </div>

              {appliedPromo && discountAmount > 0 && (
                <div className="flex justify-between text-emerald-700 tabular-nums">
                  <span>Discount ({appliedPromo.code})</span>
                  <span className="font-semibold">-{formatPKR(discountAmount)}</span>
                </div>
              )}

              <div className="flex justify-between text-slate-600 tabular-nums">
                <span>Shipping</span>
                <span className="font-semibold text-[#0d1b31]">
                  {isFreeShipping ? 'FREE' : formatPKR(shippingFee)}
                </span>
              </div>

              <div className="pt-3 border-t border-slate-200 flex items-baseline justify-between tabular-nums">
                <span className="text-[16px] font-bold text-[#0d1b31]">Total</span>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-[11px] font-semibold text-slate-500">PKR</span>
                  <span className="text-[20px] font-extrabold text-[#0d1b31]">
                    {formatPKR(total)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
