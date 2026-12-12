'use client';

import React, { useState } from 'react';
import { OrderDetails } from '@/types/ecommerce';
import { BUSINESS_INFO } from '@/data/spicesData';
import {
  CheckCircle2,
  PackageCheck,
  Truck,
  MapPin,
  Calendar,
  Printer,
  X,
  PhoneCall,
  ExternalLink,
} from 'lucide-react';

interface OrderSuccessModalProps {
  order: OrderDetails | null;
  onClose: () => void;
}

export function OrderSuccessModal({ order, onClose }: OrderSuccessModalProps) {
  const [activeStep, setActiveStep] = useState(order?.trackingStep || 1);

  if (!order) return null;

  const trackingSteps = [
    { title: 'Order Confirmed', subtitle: 'Payment verified & order accepted', time: 'Today' },
    { title: 'Stone-Pounded & Packed', subtitle: 'Fresh foil sealing at Pune spice mill', time: 'Tomorrow' },
    { title: 'Shipped with Courier', subtitle: 'Tracking ID generated via Delhivery', time: 'Day 2' },
    { title: 'Delivered', subtitle: 'Delivered to your kitchen', time: 'Day 3–4' },
  ];

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-xs overflow-y-auto print:p-0 print:bg-white">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-[#EBE4D8] overflow-hidden my-auto max-h-[94vh] flex flex-col print:border-none print:shadow-none">
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-emerald-800 to-emerald-950 text-white flex items-center justify-between print:bg-white print:text-black">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center print:border">
              <CheckCircle2 className="w-7 h-7 text-emerald-300 print:text-black" />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-200 print:text-gray-600">
                Order Confirmed
              </div>
              <h2 className="font-serif text-2xl font-bold tracking-tight">
                Dhanyavaad! Your Spices Are Being Prepared
              </h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors print:hidden"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="overflow-y-auto p-6 md:p-8 space-y-6">
          {/* Order Snapshot Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 bg-[#FAF7F2] rounded-xl border border-[#EBE4D8] text-xs">
            <div>
              <span className="text-[#78716C] block">Order Number</span>
              <strong className="font-mono text-sm text-[#1C1917]">{order.orderId}</strong>
            </div>
            <div>
              <span className="text-[#78716C] block">Order Date</span>
              <strong className="text-[#1C1917]">{order.date}</strong>
            </div>
            <div>
              <span className="text-[#78716C] block">Payment Method</span>
              <strong className="text-[#1C1917]">{order.paymentMethod} ({order.paymentStatus})</strong>
            </div>
            <div>
              <span className="text-[#78716C] block">Total Amount</span>
              <strong className="font-serif text-sm text-[#991B1B] tabular-nums">₹{order.total}</strong>
            </div>
          </div>

          {/* Simulated Order Tracking Timeline */}
          <div className="p-5 border border-[#EBE4D8] rounded-xl bg-white print:hidden">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-serif text-sm font-bold text-[#1C1917] flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#991B1B]" />
                <span>Live Order Tracking</span>
              </h3>
              <span className="text-xs text-emerald-700 font-semibold bg-emerald-50 px-2.5 py-0.5 rounded-full">
                Estimated Delivery: {order.estimatedDelivery}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 relative">
              {trackingSteps.map((step, idx) => {
                const isPassed = idx + 1 <= activeStep;
                const isCurrent = idx + 1 === activeStep;
                return (
                  <div
                    key={idx}
                    className={`p-3 rounded-lg border text-xs transition-all ${
                      isCurrent
                        ? 'border-[#991B1B] bg-amber-50/60 ring-1 ring-[#991B1B]'
                        : isPassed
                        ? 'border-emerald-300 bg-emerald-50/30'
                        : 'border-[#EBE4D8] bg-[#FAF7F2]/40 opacity-60'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-[#1C1917]">{step.title}</span>
                      <span className="text-[10px] text-[#78716C]">{step.time}</span>
                    </div>
                    <p className="text-[11px] text-[#57534E]">{step.subtitle}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Purchased Items List */}
          <div>
            <h3 className="font-serif text-sm font-bold text-[#1C1917] mb-2">
              Purchased Spices & Condiments
            </h3>
            <div className="border border-[#EBE4D8] rounded-xl overflow-hidden divide-y divide-[#EBE4D8] text-xs">
              {order.items.map((item, idx) => (
                <div key={idx} className="p-3 flex items-center justify-between bg-white">
                  <div>
                    <div className="font-bold text-[#1C1917]">{item.productName}</div>
                    <div className="text-[11px] text-[#78716C]">
                      Pack Size: {item.selectedSize} · Quantity: {item.quantity}
                    </div>
                  </div>
                  <div className="font-serif font-bold text-sm text-[#1C1917] tabular-nums">
                    ₹{item.price * item.quantity}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Delivery Address & Contact info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-4 bg-[#FAF7F2] rounded-xl border border-[#EBE4D8] space-y-1">
              <div className="font-bold text-[#1C1917] flex items-center gap-1.5 mb-1">
                <MapPin className="w-3.5 h-3.5 text-[#991B1B]" />
                <span>Delivery Address</span>
              </div>
              <div className="font-semibold text-[#1C1917]">{order.shippingAddress.fullName}</div>
              <div className="text-[#57534E]">{order.shippingAddress.addressLine}</div>
              <div className="text-[#57534E]">
                {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}
              </div>
              <div className="text-[#78716C] pt-1">Phone: {order.shippingAddress.phone}</div>
            </div>

            <div className="p-4 bg-[#FAF7F2] rounded-xl border border-[#EBE4D8] space-y-2">
              <div className="font-bold text-[#1C1917] flex items-center gap-1.5">
                <PhoneCall className="w-3.5 h-3.5 text-emerald-700" />
                <span>Need Order Assistance?</span>
              </div>
              <p className="text-[#57534E]">
                Our spice master team is at your service. For delivery rescheduling or recipe tips, contact us anytime:
              </p>
              <div className="text-[#1C1917] font-semibold">
                WhatsApp: {BUSINESS_INFO.phone}
              </div>
              <div className="text-[11px] text-[#78716C]">
                FSSAI Lic. No: {BUSINESS_INFO.fssaiLicense}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-[#EBE4D8] print:hidden">
            <button
              onClick={handlePrint}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-[#D7CCC8] hover:bg-[#FAF7F2] text-xs font-semibold rounded-lg text-[#292524] transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Order Receipt</span>
            </button>

            <button
              onClick={onClose}
              className="w-full sm:w-auto px-6 py-2.5 bg-[#991B1B] hover:bg-[#7F1D1D] text-white text-xs font-bold rounded-lg shadow-sm transition-colors"
            >
              Back to Store
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
