'use client';

import React, { useState } from 'react';
import { CartItem, CouponCode, OrderDetails } from '@/types/ecommerce';
import {
  X,
  ShieldCheck,
  CreditCard,
  QrCode,
  Banknote,
  CheckCircle2,
  Lock,
  ArrowRight,
  Truck,
} from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  appliedCoupon: CouponCode | null;
  onOrderSuccess: (order: OrderDetails) => void;
}

export function CheckoutModal({
  isOpen,
  onClose,
  items,
  appliedCoupon,
  onOrderSuccess,
}: CheckoutModalProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [addressLine, setAddressLine] = useState('');
  const [city, setCity] = useState('Pune');
  const [state, setState] = useState('Maharashtra');
  const [pincode, setPincode] = useState('411037');
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'Card' | 'COD' | 'NetBanking'>('UPI');
  const [upiId, setUpiId] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  if (!isOpen) return null;

  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  let discountAmount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.discountType === 'percentage') {
      discountAmount = Math.round((subtotal * appliedCoupon.discountValue) / 100);
    } else if (appliedCoupon.discountType === 'flat') {
      discountAmount = appliedCoupon.discountValue;
    }
  }
  const isFreeShipping = subtotal >= 499 || appliedCoupon?.code === 'FREESHIP';
  const shippingFee = subtotal === 0 ? 0 : isFreeShipping ? 0 : 50;
  const grandTotal = Math.max(0, subtotal - discountAmount + shippingFee);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!fullName.trim() || !phone.trim() || !addressLine.trim() || !pincode.trim()) {
      setFormError('Please fill in all required shipping address fields.');
      return;
    }

    if (phone.trim().replace(/\D/g, '').length < 10) {
      setFormError('Please provide a valid 10-digit mobile number for delivery coordination.');
      return;
    }

    if (paymentMethod === 'UPI' && upiId && !upiId.includes('@')) {
      setFormError('Please provide a valid UPI ID (e.g. name@okhdfcbank or 9823045678@upi).');
      return;
    }

    setIsSubmitting(true);

    // Simulate payment processing latency
    setTimeout(() => {
      const generatedOrderId = `PMP-${Math.floor(100000 + Math.random() * 900000)}`;
      const order: OrderDetails = {
        orderId: generatedOrderId,
        date: new Date().toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        }),
        items,
        subtotal,
        discount: discountAmount,
        shipping: shippingFee,
        total: grandTotal,
        couponCode: appliedCoupon?.code,
        shippingAddress: {
          fullName,
          phone,
          email,
          addressLine,
          city,
          state,
          pincode,
        },
        paymentMethod,
        paymentStatus: paymentMethod === 'COD' ? 'Pending COD' : 'Paid',
        trackingStep: 1,
        estimatedDelivery: '3–4 Business Days via Bluedart / Delhivery',
      };

      setIsSubmitting(false);
      onOrderSuccess(order);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-[#EBE4D8] overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#EBE4D8] bg-[#FAF7F2] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-[#991B1B]" />
            <h2 className="font-serif text-lg font-bold text-[#1C1917]">
              Secure Checkout & Delivery
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-[#78716C] hover:text-[#1C1917] hover:bg-[#EAE2D5] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Form */}
        <form onSubmit={handleSubmit} className="overflow-y-auto p-6 md:p-8 space-y-6">
          {formError && (
            <div className="p-3 bg-red-50 text-red-700 text-xs rounded-lg border border-red-200">
              {formError}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Left Column: Delivery Address Form */}
            <div className="md:col-span-7 space-y-4">
              <h3 className="font-serif text-base font-bold text-[#1C1917] flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#991B1B]" />
                <span>1. Shipping & Contact Information</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#44403C] mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Ramesh Deshmukh"
                    className="w-full text-xs p-2.5 rounded-lg border border-[#D7CCC8] bg-[#FAF7F2]/50 focus:bg-white focus:outline-none focus:border-[#991B1B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#44403C] mb-1">
                    Mobile Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit number for SMS alerts"
                    className="w-full text-xs p-2.5 rounded-lg border border-[#D7CCC8] bg-[#FAF7F2]/50 focus:bg-white focus:outline-none focus:border-[#991B1B]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#44403C] mb-1">
                  Email Address (for order receipt)
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ramesh@example.com"
                  className="w-full text-xs p-2.5 rounded-lg border border-[#D7CCC8] bg-[#FAF7F2]/50 focus:bg-white focus:outline-none focus:border-[#991B1B]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#44403C] mb-1">
                  Flat, House No., Building, Street *
                </label>
                <textarea
                  rows={2}
                  required
                  value={addressLine}
                  onChange={(e) => setAddressLine(e.target.value)}
                  placeholder="e.g. Flat 402, Shanti Heights, Near Shivaji Maharaj Chowk"
                  className="w-full text-xs p-2.5 rounded-lg border border-[#D7CCC8] bg-[#FAF7F2]/50 focus:bg-white focus:outline-none focus:border-[#991B1B]"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-xs font-semibold text-[#44403C] mb-1">City *</label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-lg border border-[#D7CCC8] bg-[#FAF7F2]/50 focus:bg-white focus:outline-none focus:border-[#991B1B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#44403C] mb-1">State *</label>
                  <input
                    type="text"
                    required
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-lg border border-[#D7CCC8] bg-[#FAF7F2]/50 focus:bg-white focus:outline-none focus:border-[#991B1B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#44403C] mb-1">PIN Code *</label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-lg border border-[#D7CCC8] bg-[#FAF7F2]/50 focus:bg-white focus:outline-none focus:border-[#991B1B]"
                  />
                </div>
              </div>

              {/* Payment Method Selector */}
              <div className="pt-4 border-t border-[#EBE4D8]">
                <h3 className="font-serif text-base font-bold text-[#1C1917] mb-3 flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-[#991B1B]" />
                  <span>2. Select Payment Method</span>
                </h3>

                <div className="space-y-2">
                  {/* UPI */}
                  <label
                    className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                      paymentMethod === 'UPI'
                        ? 'border-[#991B1B] bg-amber-50/50 ring-1 ring-[#991B1B]'
                        : 'border-[#EBE4D8] hover:bg-[#FAF7F2]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'UPI'}
                      onChange={() => setPaymentMethod('UPI')}
                      className="mt-1 text-[#991B1B]"
                    />
                    <div className="flex-1 text-xs">
                      <div className="font-bold text-[#1C1917] flex items-center gap-2">
                        <QrCode className="w-4 h-4 text-[#991B1B]" />
                        <span>Instant UPI (Google Pay, PhonePe, Paytm, BHIM)</span>
                      </div>
                      <p className="text-[#57534E] mt-0.5">
                        Zero transaction fees. Instant payment confirmation.
                      </p>
                      {paymentMethod === 'UPI' && (
                        <div className="mt-2 pt-2 border-t border-amber-200">
                          <input
                            type="text"
                            placeholder="Enter UPI ID (e.g. name@oksbi) or leave blank for QR"
                            value={upiId}
                            onChange={(e) => setUpiId(e.target.value)}
                            className="w-full text-xs p-2 rounded border border-[#D7CCC8] bg-white"
                          />
                        </div>
                      )}
                    </div>
                  </label>

                  {/* Cards / NetBanking */}
                  <label
                    className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                      paymentMethod === 'Card'
                        ? 'border-[#991B1B] bg-amber-50/50 ring-1 ring-[#991B1B]'
                        : 'border-[#EBE4D8] hover:bg-[#FAF7F2]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'Card'}
                      onChange={() => setPaymentMethod('Card')}
                      className="mt-1 text-[#991B1B]"
                    />
                    <div className="flex-1 text-xs">
                      <div className="font-bold text-[#1C1917] flex items-center gap-2">
                        <CreditCard className="w-4 h-4 text-emerald-700" />
                        <span>Credit / Debit Card / NetBanking</span>
                      </div>
                      <p className="text-[#57534E] mt-0.5">
                        Visa, Mastercard, RuPay & all leading Indian banks.
                      </p>
                    </div>
                  </label>

                  {/* Cash on Delivery */}
                  <label
                    className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                      paymentMethod === 'COD'
                        ? 'border-[#991B1B] bg-amber-50/50 ring-1 ring-[#991B1B]'
                        : 'border-[#EBE4D8] hover:bg-[#FAF7F2]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'COD'}
                      onChange={() => setPaymentMethod('COD')}
                      className="mt-1 text-[#991B1B]"
                    />
                    <div className="flex-1 text-xs">
                      <div className="font-bold text-[#1C1917] flex items-center gap-2">
                        <Banknote className="w-4 h-4 text-amber-700" />
                        <span>Cash on Delivery (COD)</span>
                      </div>
                      <p className="text-[#57534E] mt-0.5">
                        Pay in cash or UPI at your doorstep upon arrival.
                      </p>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            {/* Right Column: Order Summary */}
            <div className="md:col-span-5 bg-[#FAF7F2] p-5 rounded-xl border border-[#EBE4D8] flex flex-col justify-between">
              <div>
                <h3 className="font-serif text-sm font-bold text-[#1C1917] mb-3">
                  Order Summary ({items.length} items)
                </h3>

                <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1 text-xs">
                  {items.map((item) => (
                    <div
                      key={`${item.productId}-${item.selectedSize}`}
                      className="flex items-center justify-between pb-2 border-b border-[#EBE4D8]/60"
                    >
                      <div className="truncate pr-2">
                        <div className="font-semibold text-[#1C1917] truncate">{item.productName}</div>
                        <div className="text-[11px] text-[#78716C]">
                          {item.selectedSize} × {item.quantity}
                        </div>
                      </div>
                      <div className="font-mono font-bold text-[#1C1917] shrink-0 tabular-nums">
                        ₹{item.price * item.quantity}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Totals */}
                <div className="pt-4 space-y-2 text-xs text-[#57534E]">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span className="font-medium text-[#1C1917] tabular-nums">₹{subtotal}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-emerald-800 font-medium">
                      <span>Coupon Discount ({appliedCoupon?.code}):</span>
                      <span className="tabular-nums">-₹{discountAmount}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Delivery:</span>
                    <span className="tabular-nums">
                      {shippingFee === 0 ? (
                        <strong className="text-emerald-700">FREE</strong>
                      ) : (
                        `₹${shippingFee}`
                      )}
                    </span>
                  </div>

                  <div className="pt-2 border-t border-[#D7CCC8] flex justify-between text-base font-bold text-[#1C1917]">
                    <span>Amount Payable:</span>
                    <span className="font-serif text-xl text-[#991B1B] tabular-nums">₹{grandTotal}</span>
                  </div>
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-6 space-y-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-4 bg-[#991B1B] hover:bg-[#7F1D1D] active:scale-[0.99] text-white font-bold text-sm rounded-xl shadow-md transition-all disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>Confirming Order...</span>
                  ) : (
                    <>
                      <span>Place Order · ₹{grandTotal}</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#78716C]">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>256-bit Encrypted · Certified Authentic Spice Kitchen</span>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
