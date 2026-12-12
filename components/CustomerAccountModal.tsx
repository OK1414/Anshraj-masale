'use client';

import React, { useState } from 'react';
import {
  X,
  User,
  ShoppingBag,
  Package,
  MapPin,
  Phone,
  Mail,
  ShieldCheck,
  Award,
  Sparkles,
  Clock,
  CheckCircle2,
  ChevronRight,
} from 'lucide-react';
import { BUSINESS_INFO } from '@/data/spicesData';

interface CustomerAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenOrderTracking?: () => void;
}

export function CustomerAccountModal({
  isOpen,
  onClose,
  onOpenOrderTracking,
}: CustomerAccountModalProps) {
  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'rewards'>('profile');
  const [customerName, setCustomerName] = useState('सुशांत व राधिका पाटील');
  const [customerPhone, setCustomerPhone] = useState('+91 98230 45678');
  const [customerEmail, setCustomerEmail] = useState('potaleamruta23@gmail.com');
  const [savedCity, setSavedCity] = useState('Kolhapur, Maharashtra');
  const [isSavedNotice, setIsSavedNotice] = useState(false);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavedNotice(true);
    setTimeout(() => setIsSavedNotice(false), 2500);
  };

  const sampleRecentOrders = [
    {
      id: 'ANSH-7842',
      date: '16 Oct 2026',
      items: 'अंशराज गोड लिंबू लोणचे (200g) × 2, शेंगदाणा चटणी (200g) × 1',
      total: 398,
      status: 'Out for Delivery (कोल्हापूर)',
      courier: 'DTDC Express #COL-984321',
    },
    {
      id: 'ANSH-6490',
      date: '28 Sep 2026',
      items: 'कोल्हापुरी कांदा लसूण मसाला (500g) × 1, गोडा मसाला (250g) × 1',
      total: 480,
      status: 'Delivered Successfully',
      courier: 'Speed Post #MH-21948',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-[#EBE4D8] overflow-hidden my-auto max-h-[90vh] flex flex-col">
        {/* Modal Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-[#991B1B] to-[#7F1D1D] text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
              <User className="w-5 h-5 text-amber-200" />
            </div>
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-amber-200">
                ग्राहक खाते · Customer Account
              </div>
              <h2 className="font-serif text-lg sm:text-xl font-bold tracking-tight">
                अंशराज ग्राहक परिवार
              </h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-[#EBE4D8] bg-[#FAF7F2] px-4 pt-2 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('profile')}
            className={`px-4 py-2.5 border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === 'profile'
                ? 'border-[#991B1B] text-[#991B1B]'
                : 'border-transparent text-[#78716C] hover:text-[#1C1917]'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>प्रोफाईल आणि पत्ता</span>
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-4 py-2.5 border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === 'orders'
                ? 'border-[#991B1B] text-[#991B1B]'
                : 'border-transparent text-[#78716C] hover:text-[#1C1917]'
            }`}
          >
            <Package className="w-3.5 h-3.5" />
            <span>मागील ऑर्डर्स (२)</span>
          </button>
          <button
            onClick={() => setActiveTab('rewards')}
            className={`px-4 py-2.5 border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === 'rewards'
                ? 'border-[#991B1B] text-[#991B1B]'
                : 'border-transparent text-[#78716C] hover:text-[#1C1917]'
            }`}
          >
            <Award className="w-3.5 h-3.5 text-amber-600" />
            <span>रिवॉर्ड पॉईंट्स</span>
          </button>
        </div>

        {/* Content Area */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5 text-xs sm:text-sm text-[#44403C]">
          {activeTab === 'profile' && (
            <form onSubmit={handleSave} className="space-y-4">
              <div className="flex items-center gap-3 p-3 bg-amber-50 rounded-xl border border-amber-200 text-amber-900 text-xs">
                <Sparkles className="w-4 h-4 text-amber-700 shrink-0" />
                <span>
                  तुमचे संपर्क तपशील सुरक्षित असून जलद डिलिव्हरीसाठी वापरले जातात.
                </span>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1C1917] mb-1">
                  पूर्ण नाव / Customer Name
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-[#D7CCC8] bg-[#FAF7F2] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#991B1B]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#1C1917] mb-1">
                    मोबाईल नंबर / WhatsApp
                  </label>
                  <input
                    type="text"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-[#D7CCC8] bg-[#FAF7F2] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#991B1B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1C1917] mb-1">
                    ईमेल / Email
                  </label>
                  <input
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-[#D7CCC8] bg-[#FAF7F2] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#991B1B]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1C1917] mb-1">
                  डिलिव्हरी पत्ता / Delivery Address
                </label>
                <input
                  type="text"
                  value={savedCity}
                  onChange={(e) => setSavedCity(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-[#D7CCC8] bg-[#FAF7F2] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#991B1B]"
                />
              </div>

              <div className="pt-2 flex items-center justify-between">
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#991B1B] text-white rounded-lg text-xs font-bold hover:bg-[#7F1D1D] transition-colors"
                >
                  तपशील जतन करा (Save Details)
                </button>
                {isSavedNotice && (
                  <span className="text-emerald-700 font-semibold text-xs flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    यशस्वीरीत्या जतन केले!
                  </span>
                )}
              </div>
            </form>
          )}

          {activeTab === 'orders' && (
            <div className="space-y-3">
              <div className="text-xs text-[#78716C] mb-2">
                खालील ऑर्डर्स थेट कोल्हापूर युनिटमधून पाठवण्यात आलेल्या आहेत:
              </div>

              {sampleRecentOrders.map((ord) => (
                <div
                  key={ord.id}
                  className="p-3.5 rounded-xl border border-[#EBE4D8] bg-[#FAF7F2] space-y-2"
                >
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <strong className="font-mono text-[#991B1B]">{ord.id}</strong>
                      <span className="text-[#78716C]">{ord.date}</span>
                    </div>
                    <span className="font-serif font-bold text-[#1C1917]">
                      ₹{ord.total}
                    </span>
                  </div>

                  <p className="text-xs text-[#44403C]">{ord.items}</p>

                  <div className="pt-2 border-t border-[#EAE2D5] flex items-center justify-between text-[11px]">
                    <div className="flex items-center gap-1.5 text-emerald-800 font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{ord.status}</span>
                    </div>
                    <span className="text-[#78716C] font-mono">{ord.courier}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'rewards' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 text-stone-900 shadow-sm flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-amber-950">
                    अंशराज मसाला क्लब शिल्लक
                  </div>
                  <div className="font-serif text-3xl font-black mt-0.5">
                    120 Points
                  </div>
                  <div className="text-xs text-amber-950 mt-1">
                    मूल्य: ₹120 (पुढील खरेदीवर त्वरित वजावट)
                  </div>
                </div>
                <Award className="w-12 h-12 text-amber-900/40" />
              </div>

              <div className="text-xs space-y-2 text-[#57534E]">
                <strong className="block text-[#1C1917]">पॉईंट्स कसे मिळवायचे?</strong>
                <p>• प्रत्येक ₹100 च्या खरेदीवर ५ गुण मिळवा.</p>
                <p>• नवीन मित्राला refer केल्यास ५० अतिरिक्त गुण.</p>
                <p>• चेकआउट करताना 1 Point = ₹1 सवलत उपलब्ध.</p>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-3 bg-[#FAF7F2] border-t border-[#EBE4D8] flex items-center justify-between text-[11px] text-[#78716C]">
          <span>FSSAI Reg: {BUSINESS_INFO.fssaiLicense}</span>
          <button
            onClick={onClose}
            className="px-3 py-1 bg-white border border-[#D7CCC8] hover:bg-stone-100 rounded text-xs font-semibold text-[#1C1917]"
          >
            बंद करा (Close)
          </button>
        </div>
      </div>
    </div>
  );
}
