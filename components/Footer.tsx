'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { BUSINESS_INFO, FAQS_DATA } from '@/data/spicesData';
import {
  ShieldCheck,
  ChevronDown,
  X,
  Phone,
  Mail,
  MapPin,
  Heart,
  Instagram,
  Facebook,
  Youtube,
  Sparkles,
} from 'lucide-react';

interface FooterProps {
  onSelectCategory: (slug: string) => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenFssai?: () => void;
}

export function Footer({ onSelectCategory, onNavigateSection, onOpenFssai }: FooterProps) {
  const [activePolicyModal, setActivePolicyModal] = useState<
    'shipping' | 'returns' | 'privacy' | 'terms' | 'faqs' | null
  >(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleNav = (sectionId: string, categorySlug?: string) => {
    if (categorySlug) {
      onSelectCategory(categorySlug);
    }
    onNavigateSection(sectionId);
  };

  return (
    <footer className="bg-[#1C1917] text-[#D6D3D1] border-t border-[#292524]">
      {/* Upper Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-9 rounded-lg overflow-hidden bg-[#991B1B] shadow-md border border-amber-400/40 shrink-0">
                <Image
                  src="/assets/aistudio/WhatsApp_Image_2026-10-16_at_9.09.48_PM_784ef1fb.jpeg"
                  alt="अंशराज मसाले"
                  fill
                  sizes="48px"
                  className="object-contain p-0.5"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <span className="font-serif text-2xl font-bold text-white tracking-tight">
                  Anshraj Masale
                </span>
                <span className="block text-xs font-serif font-black tracking-wide text-amber-400">
                  कोल्हापुरी चवीचा वारसा
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#A8A29E] leading-relaxed max-w-sm">
              अस्सल कोल्हापुरी घरगुती मसाले, पारंपरिक पाचक गोड लिंबू लोणचे, आणि खमंग शेंगदाणा लसूण चटणी. १००% शुद्ध, भेसळमुक्त आणि पारंपारिक पद्धतीने तयार केलेले.
            </p>

            <div className="pt-2 text-xs text-[#A8A29E] space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="text-emerald-400 font-bold">FSSAI Reg. No:</span>
                <strong className="text-white font-mono">{BUSINESS_INFO.fssaiLicense}</strong>
                {onOpenFssai && (
                  <button
                    onClick={onOpenFssai}
                    className="text-[11px] font-semibold text-emerald-400 underline hover:text-emerald-300 ml-1"
                  >
                    प्रमाणपत्र पहा
                  </button>
                )}
              </div>
              <div className="text-[11px] text-[#A8A29E]">{BUSINESS_INFO.legalName}</div>
              <div className="text-[11px] text-[#78716C]">
                {BUSINESS_INFO.address}
              </div>
            </div>

            {/* Social icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="#social"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#991B1B] text-white flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#social"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#991B1B] text-white flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#social"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#991B1B] text-white flex items-center justify-center transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider">
              Explore Store
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => handleNav('products', 'all')}
                  className="hover:text-amber-300 transition-colors"
                >
                  Shop All Masalas
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('products', 'goda-masala')}
                  className="hover:text-amber-300 transition-colors"
                >
                  Goda Masala Blends
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('products', 'kolhapuri-masala')}
                  className="hover:text-amber-300 transition-colors"
                >
                  Kolhapuri Masala
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('products', 'whole-spices')}
                  className="hover:text-amber-300 transition-colors"
                >
                  Whole Spices
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('products', 'chutneys-and-pickles')}
                  className="hover:text-amber-300 transition-colors"
                >
                  Chutneys & Pickles
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('recipes')}
                  className="hover:text-amber-300 transition-colors"
                >
                  Traditional Recipes
                </button>
              </li>
            </ul>
          </div>

          {/* Company & Policies */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider">
              Customer Support
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => setActivePolicyModal('faqs')}
                  className="hover:text-amber-300 transition-colors text-left"
                >
                  Frequently Asked Questions
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActivePolicyModal('shipping')}
                  className="hover:text-amber-300 transition-colors text-left"
                >
                  Shipping & Delivery Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActivePolicyModal('returns')}
                  className="hover:text-amber-300 transition-colors text-left"
                >
                  Returns & Refunds Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActivePolicyModal('privacy')}
                  className="hover:text-amber-300 transition-colors text-left"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActivePolicyModal('terms')}
                  className="hover:text-amber-300 transition-colors text-left"
                >
                  Terms & Conditions
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('about')}
                  className="hover:text-amber-300 transition-colors text-left"
                >
                  About Our Heritage
                </button>
              </li>
            </ul>
          </div>

          {/* Reach Us */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider">
              Contact Us
            </h4>
            <div className="space-y-2.5 text-xs text-[#A8A29E]">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#B91C1C] shrink-0 mt-0.5" />
                <span>Market Yard, Pune 411037</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#B91C1C] shrink-0" />
                <a href={`tel:${BUSINESS_INFO.phone}`} className="hover:text-white">
                  {BUSINESS_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#B91C1C] shrink-0" />
                <a href={`mailto:${BUSINESS_INFO.email}`} className="hover:text-white">
                  {BUSINESS_INFO.email}
                </a>
              </div>
              <div className="pt-2 text-[11px] text-[#78716C]">
                Mon–Sat: 9:00 AM – 8:30 PM IST
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#292524] py-6 px-4 sm:px-6 lg:px-8 text-xs text-[#78716C]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            © {new Date().getFullYear()} {BUSINESS_INFO.legalName}. All Rights Reserved.
          </div>
          <div className="flex items-center gap-2">
            <span>Handcrafted with pure tradition in Maharashtra, India</span>
          </div>
        </div>
      </div>

      {/* Policy and FAQs Modals */}
      {activePolicyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs">
          <div className="relative w-full max-w-2xl bg-white text-[#1C1917] rounded-2xl shadow-2xl overflow-hidden max-h-[85vh] flex flex-col">
            <div className="px-6 py-4 border-b border-[#EBE4D8] bg-[#FAF7F2] flex items-center justify-between">
              <h3 className="font-serif text-lg font-bold">
                {activePolicyModal === 'shipping' && 'Shipping & Delivery Policy'}
                {activePolicyModal === 'returns' && 'Returns & Refunds Policy'}
                {activePolicyModal === 'privacy' && 'Privacy Policy'}
                {activePolicyModal === 'terms' && 'Terms and Conditions'}
                {activePolicyModal === 'faqs' && 'Frequently Asked Questions'}
              </h3>
              <button
                onClick={() => setActivePolicyModal(null)}
                className="p-1 rounded-full text-[#78716C] hover:text-[#1C1917]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto text-xs sm:text-sm text-[#44403C] space-y-4 leading-relaxed">
              {activePolicyModal === 'shipping' && (
                <>
                  <p>
                    <strong>1. Free Shipping Threshold:</strong> We provide Free Standard Shipping on all retail orders exceeding ₹499 across all serviceable PIN codes in India.
                  </p>
                  <p>
                    <strong>2. Standard Delivery Charges:</strong> For orders below ₹499, a flat shipping fee of ₹50 is added at checkout.
                  </p>
                  <p>
                    <strong>3. Processing & Dispatch:</strong> Spices are freshly ground in micro-batches and vacuum/foil packed within 24 hours of order receipt. Orders are dispatched from our Pune facility via Delhivery, BlueDart, or India Post Speed Post.
                  </p>
                  <p>
                    <strong>4. Delivery Timelines:</strong> Maharashtra and Western India orders typically arrive in 2–3 business days. Metro cities (Delhi, Bengaluru, Hyderabad, Chennai) take 3–4 business days. Other regions take 4–6 business days.
                  </p>
                </>
              )}

              {activePolicyModal === 'returns' && (
                <>
                  <p>
                    <strong>Food Safety Policy:</strong> Being consumable food condiments and spice blends, we do not accept returns on opened packets to protect hygiene and food safety.
                  </p>
                  <p>
                    <strong>Damaged or Incorrect Items:</strong> If your spice parcel arrives damaged or if an incorrect item was delivered, please inform us within 48 hours of delivery with a photo on WhatsApp ({BUSINESS_INFO.phone}) or email ({BUSINESS_INFO.email}).
                  </p>
                  <p>
                    <strong>Instant Replacement or Full Refund:</strong> We will immediately dispatch a fresh replacement free of charge or issue a 100% refund to your original payment method within 3–5 business days.
                  </p>
                </>
              )}

              {activePolicyModal === 'privacy' && (
                <>
                  <p>
                    <strong>Your Privacy Matters:</strong> Parampara Spices collects only the necessary customer information (Name, Shipping Address, Phone Number, Email) needed to fulfill and track your order.
                  </p>
                  <p>
                    <strong>No Third-Party Sharing:</strong> We never sell, rent, or trade your personal data to marketing brokers or external parties.
                  </p>
                  <p>
                    <strong>Payment Data Security:</strong> Online payments are routed through RBI-compliant, 256-bit encrypted gateways (UPI, Razorpay, or bank rails). We never store your card numbers or UPI PINs on our servers.
                  </p>
                </>
              )}

              {activePolicyModal === 'terms' && (
                <>
                  <p>
                    <strong>General Terms:</strong> By browsing this website and ordering our food products, you agree to these terms and conditions.
                  </p>
                  <p>
                    <strong>Product Descriptions:</strong> We make every effort to display the accurate color, pack weights, ingredients, and allergen notices for our masalas. Slight natural variations in harvest color and pungency are normal in stone-ground natural spices.
                  </p>
                  <p>
                    <strong>FSSAI Compliance:</strong> All products are manufactured under FSSAI License #{BUSINESS_INFO.fssaiLicense} adhering to Good Manufacturing Practices (GMP).
                  </p>
                </>
              )}

              {activePolicyModal === 'faqs' && (
                <div className="space-y-3">
                  {FAQS_DATA.map((faq, i) => (
                    <div
                      key={i}
                      className="border border-[#EBE4D8] rounded-xl overflow-hidden bg-[#FAF7F2]"
                    >
                      <button
                        onClick={() => setOpenFaqIndex(openFaqIndex === i ? null : i)}
                        className="w-full text-left p-3.5 font-bold text-xs sm:text-sm text-[#1C1917] flex items-center justify-between gap-2"
                      >
                        <span>{faq.q}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#991B1B] transition-transform ${
                            openFaqIndex === i ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {openFaqIndex === i && (
                        <div className="px-3.5 pb-3.5 text-xs text-[#57534E] leading-relaxed pt-1 border-t border-[#EBE4D8]/60 bg-white">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="p-4 bg-[#FAF7F2] border-t border-[#EBE4D8] text-right">
              <button
                onClick={() => setActivePolicyModal(null)}
                className="px-4 py-2 bg-[#292524] text-white text-xs font-semibold rounded-lg hover:bg-[#1C1917]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
