import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Building2,
  CheckCircle2,
  CreditCard,
  Lock,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';
import { orderService } from '../services/orderService';
import type { Order, PaymentMethod } from '../types/jewellery';
import {
  buildWhatsAppUrl,
  PAYMENT_METHOD_LABELS,
  SRI_LANKA_DISTRICTS,
} from '../utils/formatters';
import { LuxuryImage } from '../components/common/LuxuryImage';
import { FiligreeDivider } from '../components/brand/FiligreeDivider';
import {
  SearchableSelect,
  type SelectOption,
} from '../components/ui/searchable-select';

const DISTRICT_OPTIONS: SelectOption[] = SRI_LANKA_DISTRICTS.map((dist) => ({
  value: dist,
  label: dist,
}));

export const CheckoutPage: React.FC = () => {
  const {
    items,
    giftWrapping,
    giftMessage,
    subtotalLkr,
    shippingFeeLkr,
    totalLkr,
    clearCart,
  } = useCart();
  const { format } = useCurrency();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('+94 ');
  const [email, setEmail] = useState('');
  const [addressLine1, setAddressLine1] = useState('');
  const [addressLine2, setAddressLine2] = useState('');
  const [city, setCity] = useState('');
  const [district, setDistrict] = useState('Colombo');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod>('PAYHERE_CARD');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    setError(null);
    setSubmitting(true);
    try {
      const order = await orderService.createOrder({
        paymentMethod,
        shippingAddress: {
          fullName: fullName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          addressLine1: addressLine1.trim(),
          addressLine2: addressLine2.trim() || undefined,
          city: city.trim(),
          district,
          postalCode: postalCode.trim(),
          country: 'Sri Lanka',
        },
        items: items.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
          selectedSize: item.selectedSize,
          engravingNote: item.engravingNote,
        })),
        giftWrapping,
        giftMessage: giftMessage || undefined,
      });

      setConfirmedOrder(order);
      clearCart();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to process your order right now.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmedOrder) {
    return (
      <div className="min-h-[75vh] bg-[#FFFDFB] py-12 sm:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="rounded-3xl bg-[#FAF3EE] border border-[rgba(184,138,59,0.28)] p-6 sm:p-10 shadow-luxury text-center">
            <div className="w-16 h-16 rounded-full bg-[#2E6F4E]/15 text-[#2E6F4E] flex items-center justify-center mx-auto mb-5">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <span className="text-[11px] uppercase tracking-[0.24em] text-[#9E7329] font-semibold">
              Order Confirmed &bull; Insured Dispatch Scheduled
            </span>
            <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#2C221E]">
              Thank You, {confirmedOrder.shippingAddress.fullName}
            </h1>
            <p className="mt-2 text-sm text-[#5E4E47]">
              Your Makandura, Matara Showroom order has been recorded with your gemological certification dossier.
            </p>

            <div className="mt-6 inline-flex flex-col items-center px-6 py-3.5 rounded-2xl bg-[#FFFDFB] border border-[rgba(184,138,59,0.3)]">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#8C7A72]">
                Order Reference Number
              </span>
              <span className="mt-0.5 font-sans text-xl font-bold text-[#2C221E] tracking-wider tabular-nums">
                {confirmedOrder.orderNumber}
              </span>
            </div>

            <FiligreeDivider compact />

            {/* Order Items Summary */}
            <div className="text-left bg-[#FFFDFB] rounded-2xl border border-[rgba(184,138,59,0.2)] p-5 space-y-4">
              <div className="flex flex-wrap justify-between gap-2 text-xs text-[#5E4E47] pb-3 border-b border-[rgba(184,138,59,0.14)]">
                <span>
                  <strong>Payment:</strong>{' '}
                  {PAYMENT_METHOD_LABELS[confirmedOrder.paymentMethod]}
                </span>
                <span>
                  <strong>Destination:</strong>{' '}
                  {confirmedOrder.shippingAddress.city},{' '}
                  {confirmedOrder.shippingAddress.district}
                </span>
              </div>

              <div className="divide-y divide-[rgba(184,138,59,0.14)]">
                {confirmedOrder.items.map((item) => (
                  <div
                    key={item.id}
                    className="py-3 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-12 h-12 rounded-lg overflow-hidden bg-[#FAF3EE] shrink-0">
                        <LuxuryImage
                          src={item.imageUrl}
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="font-serif text-base font-semibold text-[#2C221E] truncate">
                          {item.title}
                        </p>
                        <p className="text-[11px] text-[#8C7A72]">
                          {item.sku} &bull; {item.selectedSize} &bull; Qty{' '}
                          {item.quantity}
                        </p>
                      </div>
                    </div>
                    <span className="text-sm font-semibold text-[#2C221E] tabular-nums shrink-0">
                      {format(item.priceLkr * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-[rgba(184,138,59,0.18)] flex justify-between items-baseline">
                <span className="text-sm font-semibold text-[#2C221E]">
                  Total Paid / Authorized
                </span>
                <span className="text-xl font-bold text-[#2C221E] tabular-nums">
                  {format(confirmedOrder.totalLkr)}
                </span>
              </div>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                to="/shop"
                className="w-full sm:w-auto px-7 py-3 rounded-xl bg-[#B88A3B] hover:bg-[#9E7329] text-white text-sm font-medium transition-colors"
              >
                Continue Exploring
              </Link>
              <a
                href={buildWhatsAppUrl(
                  `Ayubowan Sapuu Concierge, I just placed order ${confirmedOrder.orderNumber} (${format(confirmedOrder.totalLkr)}) and would like to coordinate insured delivery.`
                )}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-[#2E6F4E] text-white text-sm font-medium"
              >
                <MessageCircle className="w-4 h-4" />
                Coordinate Courier on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-[65vh] flex flex-col items-center justify-center px-4 py-16 text-center">
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#2C221E]">
          Your Jewellery Bag is Empty
        </h1>
        <p className="mt-2 text-sm text-[#5E4E47] max-w-md">
          Select a certified natural gemstone piece from our boutique before proceeding to checkout.
        </p>
        <Link
          to="/shop"
          className="mt-6 px-7 py-3 rounded-xl bg-[#B88A3B] hover:bg-[#9E7329] text-white text-sm font-medium transition-colors"
        >
          Browse Collection
        </Link>
      </div>
    );
  }

  const kokoInstallmentLkr = Math.round(totalLkr / 3);

  return (
    <div className="w-full max-w-full overflow-x-clip bg-[#FFFDFB] py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <span className="text-[11px] uppercase tracking-[0.24em] text-[#9E7329] font-medium">
            Insured Sri Lanka &amp; Worldwide Checkout
          </span>
          <h1 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-[#2C221E]">
            Complete Your Order
          </h1>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
        >
          {/* Left: Shipping & Payment */}
          <div className="lg:col-span-7 space-y-8">
            {/* Shipping Form */}
            <section className="p-6 sm:p-8 rounded-3xl bg-[#FAF3EE]/60 border border-[rgba(184,138,59,0.22)] space-y-5">
              <div className="flex items-center justify-between border-b border-[rgba(184,138,59,0.16)] pb-3">
                <h2 className="font-serif text-2xl font-semibold text-[#2C221E]">
                  1. Delivery Details (Sri Lanka)
                </h2>
                <span className="text-xs text-[#2E6F4E] font-medium inline-flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  100% Insured
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-[#2C221E] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Amaya Wickramasinghe"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FFFDFB] border border-[rgba(184,138,59,0.28)] text-sm focus:outline-none focus:border-[#B88A3B]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#2C221E] mb-1.5">
                    Mobile Phone (+94) *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+94 77 040 0789"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FFFDFB] border border-[rgba(184,138,59,0.28)] text-sm focus:outline-none focus:border-[#B88A3B]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#2C221E] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="amaya@example.lk"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FFFDFB] border border-[rgba(184,138,59,0.28)] text-sm focus:outline-none focus:border-[#B88A3B]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-[#2C221E] mb-1.5">
                    Street Address *
                  </label>
                  <input
                    type="text"
                    required
                    value={addressLine1}
                    onChange={(e) => setAddressLine1(e.target.value)}
                    placeholder="House No, Street Name, Apartment"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FFFDFB] border border-[rgba(184,138,59,0.28)] text-sm focus:outline-none focus:border-[#B88A3B]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-[#2C221E] mb-1.5">
                    Landmark / Delivery Note (Optional)
                  </label>
                  <input
                    type="text"
                    value={addressLine2}
                    onChange={(e) => setAddressLine2(e.target.value)}
                    placeholder="Near Cinnamon Gardens / Gate code"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FFFDFB] border border-[rgba(184,138,59,0.28)] text-sm focus:outline-none focus:border-[#B88A3B]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#2C221E] mb-1.5">
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Colombo 07"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FFFDFB] border border-[rgba(184,138,59,0.28)] text-sm focus:outline-none focus:border-[#B88A3B]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="checkout-district"
                    className="block text-xs font-medium text-[#2C221E] mb-1.5"
                  >
                    District *
                  </label>
                  <SearchableSelect
                    id="checkout-district"
                    name="district"
                    required
                    options={DISTRICT_OPTIONS}
                    value={district}
                    onValueChange={setDistrict}
                    placeholder="Select district..."
                    searchPlaceholder="Search Sri Lankan district..."
                    emptyMessage="No matching district found."
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#2C221E] mb-1.5">
                    Postal Code *
                  </label>
                  <input
                    type="text"
                    required
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="00700"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FFFDFB] border border-[rgba(184,138,59,0.28)] text-sm focus:outline-none focus:border-[#B88A3B]"
                  />
                </div>
              </div>
            </section>

            {/* Payment Selector */}
            <section className="p-6 sm:p-8 rounded-3xl bg-[#FAF3EE]/60 border border-[rgba(184,138,59,0.22)] space-y-4">
              <h2 className="font-serif text-2xl font-semibold text-[#2C221E] border-b border-[rgba(184,138,59,0.16)] pb-3">
                2. Payment Method
              </h2>

              <div className="space-y-3">
                {[
                  {
                    id: 'PAYHERE_CARD' as PaymentMethod,
                    title: 'PayHere Card Payment',
                    subtitle:
                      'Visa, Mastercard, American Express & LankaQR instant authorization',
                    icon: CreditCard,
                  },
                  {
                    id: 'KOKO_INSTALLMENTS' as PaymentMethod,
                    title: 'Koko — 3 Interest-Free Installments',
                    subtitle: `Pay 3 monthly installments of ${format(kokoInstallmentLkr)} × 3 (0% interest)`,
                    icon: Sparkles,
                  },
                  {
                    id: 'BANK_TRANSFER' as PaymentMethod,
                    title: 'Direct Bank Transfer (Sri Lanka)',
                    subtitle:
                      'Instant CEFTS / Slip upload to Onelka Jewellery Matara Account',
                    icon: Building2,
                  },
                  {
                    id: 'CASH_ON_DELIVERY' as PaymentMethod,
                    title: 'Cash on Delivery (Insured Hand Courier)',
                    subtitle:
                      'Available across Matara, Galle, Colombo, Gampaha & Kandy city limits',
                    icon: Truck,
                  },
                ].map((opt) => {
                  const active = paymentMethod === opt.id;
                  return (
                    <label
                      key={opt.id}
                      className={`flex items-start gap-3.5 p-4 rounded-2xl border cursor-pointer transition-all ${
                        active
                          ? 'bg-[#FFFDFB] border-[#B88A3B] shadow-luxury'
                          : 'bg-[#FFFDFB]/60 border-[rgba(184,138,59,0.22)] hover:border-[#B88A3B]/60'
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        checked={active}
                        onChange={() => setPaymentMethod(opt.id)}
                        className="mt-1 text-[#B88A3B] focus:ring-[#B88A3B]"
                      />
                      <opt.icon className="w-5 h-5 text-[#B88A3B] shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-[#2C221E]">
                          {opt.title}
                        </p>
                        <p className="text-xs text-[#5E4E47] mt-0.5 tabular-nums">
                          {opt.subtitle}
                        </p>
                      </div>
                    </label>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Right: Order Summary */}
          <aside className="lg:col-span-5">
            <div className="sticky top-24 p-6 sm:p-8 rounded-3xl bg-[#FAF3EE] border border-[rgba(184,138,59,0.28)] shadow-luxury space-y-5">
              <h2 className="font-serif text-2xl font-semibold text-[#2C221E] border-b border-[rgba(184,138,59,0.2)] pb-3">
                Order Summary
              </h2>

              <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                {items.map((item) => {
                  const img =
                    item.product.images.find((i) => i.isPrimary) ||
                    item.product.images[0];
                  return (
                    <div key={item.id} className="flex items-center gap-3">
                      <div className="w-14 h-14 rounded-xl overflow-hidden bg-[#FFFDFB] border border-[rgba(184,138,59,0.2)] shrink-0">
                        <LuxuryImage
                          src={img?.url}
                          alt={item.product.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-serif text-base font-semibold text-[#2C221E] truncate">
                          {item.product.title}
                        </p>
                        <p className="text-[11px] text-[#8C7A72]">
                          {item.selectedSize} &bull; Qty {item.quantity}
                        </p>
                      </div>
                      <span className="text-sm font-semibold text-[#2C221E] tabular-nums shrink-0">
                        {format(item.product.priceLkr * item.quantity)}
                      </span>
                    </div>
                  );
                })}
              </div>

              {giftWrapping && (
                <div className="p-3 rounded-xl bg-[#FBE9E2]/80 border border-[rgba(184,138,59,0.2)] text-xs text-[#5E4E47]">
                  <span className="font-semibold text-[#2C221E]">
                    Complimentary Luxury Gift Box Included
                  </span>
                  {giftMessage && (
                    <p className="mt-1 italic">&ldquo;{giftMessage}&rdquo;</p>
                  )}
                </div>
              )}

              <div className="pt-4 border-t border-[rgba(184,138,59,0.2)] space-y-2 text-sm">
                <div className="flex justify-between text-[#5E4E47]">
                  <span>Subtotal</span>
                  <span className="tabular-nums font-medium">
                    {format(subtotalLkr)}
                  </span>
                </div>
                <div className="flex justify-between text-[#5E4E47]">
                  <span>Insured Sri Lanka Courier</span>
                  <span className="tabular-nums font-medium text-[#2E6F4E]">
                    {shippingFeeLkr === 0
                      ? 'Complimentary'
                      : format(shippingFeeLkr)}
                  </span>
                </div>
                <div className="flex justify-between text-lg font-semibold text-[#2C221E] pt-3 border-t border-[rgba(184,138,59,0.2)]">
                  <span>Total</span>
                  <span className="tabular-nums">{format(totalLkr)}</span>
                </div>
                {paymentMethod === 'KOKO_INSTALLMENTS' && (
                  <p className="text-xs text-[#9E7329] font-medium text-right tabular-nums">
                    3 × {format(kokoInstallmentLkr)} via Koko
                  </p>
                )}
              </div>

              {error && (
                <div className="p-3 rounded-xl bg-[#8B2332]/10 border border-[#8B2332]/30 text-xs text-[#8B2332]">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-xl bg-[#B88A3B] hover:bg-[#9E7329] text-white text-sm font-semibold shadow-gold transition-colors disabled:opacity-60"
              >
                <Lock className="w-4 h-4" />
                {submitting ? 'Confirming Order...' : 'Place Insured Order'}
              </button>

              <p className="text-[11px] text-center text-[#8C7A72]">
                Demo Checkout Mode: persists your order locally in browser storage with generated SPU order ID.
              </p>
            </div>
          </aside>
        </form>
      </div>
    </div>
  );
};
