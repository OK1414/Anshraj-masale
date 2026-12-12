'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { CartItem, CouponCode } from '@/types/ecommerce';
import { VALID_COUPONS } from '@/data/spicesData';
import {
  X,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
  Sparkles,
  Tag,
  Check,
  ShieldCheck,
} from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: string, size: string, delta: number) => void;
  onRemoveItem: (productId: string, size: string) => void;
  appliedCoupon: CouponCode | null;
  onApplyCoupon: (coupon: CouponCode | null) => void;
  onProceedToCheckout: () => void;
}

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  appliedCoupon,
  onApplyCoupon,
  onProceedToCheckout,
}: CartDrawerProps) {
  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');

  if (!isOpen) return null;

  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  // Discount calculation
  let discountAmount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.discountType === 'percentage') {
      discountAmount = Math.round((subtotal * appliedCoupon.discountValue) / 100);
    } else if (appliedCoupon.discountType === 'flat') {
      discountAmount = appliedCoupon.discountValue;
    }
  }

  // Shipping calculation: Free on orders >= 499 or with FREESHIP coupon, else ₹50
  const isFreeShipping = subtotal >= 499 || appliedCoupon?.code === 'FREESHIP';
  const shippingFee = subtotal === 0 ? 0 : isFreeShipping ? 0 : 50;
  const grandTotal = Math.max(0, subtotal - discountAmount + shippingFee);
  const freeShippingThresholdDelta = Math.max(0, 499 - subtotal);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    const found = VALID_COUPONS.find(
      (c) => c.code.toLowerCase() === couponInput.trim().toLowerCase()
    );

    if (!found) {
      setCouponError('Invalid coupon code. Try SWAD15 or FREESHIP');
      return;
    }

    if (subtotal < found.minOrderValue) {
      setCouponError(`Min order value of ₹${found.minOrderValue} required for ${found.code}`);
      return;
    }

    onApplyCoupon(found);
    setCouponInput('');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white border-l border-[#EBE4D8] shadow-2xl flex flex-col justify-between">
          {/* Header */}
          <div className="p-5 border-b border-[#EBE4D8] bg-[#FAF7F2] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#991B1B]" />
              <h2 className="font-serif text-lg font-bold text-[#1C1917]">
                Your Spice Bag
              </h2>
              <span className="text-xs bg-[#EAE2D5] px-2 py-0.5 rounded-full font-mono font-bold text-[#44403C]">
                {items.reduce((sum, item) => sum + item.quantity, 0)}
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full text-[#78716C] hover:text-[#1C1917] hover:bg-[#EAE2D5] transition-colors"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Meter */}
          {items.length > 0 && (
            <div className="px-5 py-2.5 bg-amber-50/70 border-b border-amber-200/60 text-xs">
              {freeShippingThresholdDelta > 0 ? (
                <div>
                  Add <strong className="text-[#991B1B]">₹{freeShippingThresholdDelta}</strong> more
                  to unlock <strong>FREE Delivery</strong> across India!
                  <div className="w-full bg-amber-200/60 h-1.5 rounded-full mt-1.5 overflow-hidden">
                    <div
                      className="bg-[#991B1B] h-full rounded-full transition-all duration-300"
                      style={{ width: `${Math.min(100, (subtotal / 499) * 100)}%` }}
                    />
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-1.5 text-emerald-800 font-semibold">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>You have unlocked FREE Standard Delivery!</span>
                </div>
              )}
            </div>
          )}

          {/* Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
                <div className="w-16 h-16 rounded-full bg-[#FAF7F2] border border-[#EBE4D8] flex items-center justify-center text-[#991B1B]">
                  <ShoppingBag className="w-8 h-8 opacity-60" />
                </div>
                <h3 className="font-serif text-lg font-bold text-[#1C1917]">
                  Your bag is currently empty
                </h3>
                <p className="text-xs text-[#78716C] max-w-xs">
                  Explore our handcrafted Goda Masala, Kolhapuri blends, roasted chutneys and whole condiments.
                </p>
                <button
                  onClick={onClose}
                  className="px-5 py-2.5 bg-[#991B1B] text-white text-xs font-semibold rounded-lg hover:bg-[#7F1D1D] transition-colors"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={`${item.productId}-${item.selectedSize}`}
                  className="flex gap-3 p-3 rounded-xl border border-[#EBE4D8] bg-[#FAF7F2]/60 hover:bg-white transition-colors"
                >
                  <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-white shrink-0 border border-[#EBE4D8]">
                    <Image
                      src={item.image}
                      alt={item.productName}
                      fill
                      className="object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-xs font-bold text-[#1C1917] truncate">
                        {item.productName}
                      </h4>
                      <button
                        onClick={() => onRemoveItem(item.productId, item.selectedSize)}
                        className="text-[#A8A29E] hover:text-rose-600 transition-colors p-0.5"
                        title="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="text-[11px] text-[#78716C] mt-0.5">
                      Pack: <span className="font-medium text-[#1C1917]">{item.selectedSize}</span>
                    </div>

                    <div className="flex items-center justify-between mt-2.5">
                      {/* Quantity Stepper */}
                      <div className="flex items-center border border-[#D7CCC8] rounded bg-white overflow-hidden">
                        <button
                          onClick={() => onUpdateQuantity(item.productId, item.selectedSize, -1)}
                          className="px-2 py-0.5 text-xs text-[#57534E] hover:bg-[#FAF7F2]"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-xs font-mono font-bold text-[#1C1917] tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.productId, item.selectedSize, 1)}
                          className="px-2 py-0.5 text-xs text-[#57534E] hover:bg-[#FAF7F2]"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      {/* Total Item Price */}
                      <span className="font-serif font-bold text-sm text-[#1C1917] tabular-nums">
                        ₹{item.price * item.quantity}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer & Checkout Area */}
          {items.length > 0 && (
            <div className="p-5 border-t border-[#EBE4D8] bg-[#FAF7F2] space-y-4">
              {/* Coupon Form */}
              <div>
                {appliedCoupon ? (
                  <div className="flex items-center justify-between p-2.5 bg-emerald-50 border border-emerald-200 rounded-lg text-xs text-emerald-900">
                    <div className="flex items-center gap-1.5 font-medium">
                      <Tag className="w-3.5 h-3.5 text-emerald-700" />
                      <span>Coupon <strong>{appliedCoupon.code}</strong> applied!</span>
                    </div>
                    <button
                      onClick={() => onApplyCoupon(null)}
                      className="text-xs text-rose-600 hover:underline font-semibold"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Coupon Code (e.g. SWAD15)"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                      className="flex-1 text-xs px-3 py-2 rounded-lg border border-[#D7CCC8] bg-white focus:outline-none focus:border-[#991B1B] uppercase tracking-wider"
                    />
                    <button
                      type="submit"
                      className="px-3.5 py-2 bg-[#292524] text-white rounded-lg text-xs font-semibold hover:bg-[#1C1917] transition-colors"
                    >
                      Apply
                    </button>
                  </form>
                )}
                {couponError && (
                  <div className="text-[11px] text-rose-600 mt-1">{couponError}</div>
                )}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-1.5 text-xs text-[#57534E]">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-medium text-[#1C1917] tabular-nums">₹{subtotal}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-800 font-medium">
                    <span>Discount ({appliedCoupon?.code})</span>
                    <span className="tabular-nums">-₹{discountAmount}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Delivery Charges</span>
                  <span className="tabular-nums">
                    {shippingFee === 0 ? (
                      <strong className="text-emerald-700">FREE</strong>
                    ) : (
                      `₹${shippingFee}`
                    )}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-bold text-[#1C1917] pt-2 border-t border-[#EBE4D8]">
                  <span>Total Amount</span>
                  <span className="font-serif text-lg text-[#991B1B] tabular-nums">₹{grandTotal}</span>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                onClick={() => {
                  onClose();
                  onProceedToCheckout();
                }}
                className="w-full flex items-center justify-center gap-2 py-3.5 px-4 bg-[#991B1B] hover:bg-[#7F1D1D] active:scale-[0.99] text-white font-bold text-sm rounded-xl shadow-md transition-all"
              >
                <span>Proceed to Checkout (₹{grandTotal})</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-[#78716C]">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>100% Secure Checkout · FSSAI Certified Products</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
