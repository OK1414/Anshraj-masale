'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  ShoppingBag,
  Search,
  Menu,
  X,
  Phone,
  Settings2,
  Sparkles,
  Check,
  Tag,
  ShieldCheck,
  User,
} from 'lucide-react';
import { BUSINESS_INFO } from '@/data/spicesData';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenSearch: () => void;
  onOpenAccount: () => void;
  onSelectCategory: (slug: string) => void;
  onOpenManager: () => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenFssai: () => void;
}

export function Navbar({
  cartCount,
  onOpenCart,
  onOpenSearch,
  onOpenAccount,
  onSelectCategory,
  onOpenManager,
  onNavigateSection,
  onOpenFssai,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showBanner, setShowBanner] = useState(true);
  const [copiedCode, setCopiedCode] = useState(false);

  const copyCoupon = () => {
    navigator.clipboard.writeText('ANSH15');
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2500);
  };

  const handleNavClick = (sectionId: string, categorySlug?: string) => {
    setMobileMenuOpen(false);
    if (categorySlug) {
      onSelectCategory(categorySlug);
    }
    onNavigateSection(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#EBE4D8] transition-all">
      {/* Promotional Top Strip */}
      {showBanner && (
        <div className="bg-[#991B1B] text-[#FAF7F2] px-4 py-2 text-xs font-medium tracking-wide">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-2 mx-auto sm:mx-0">
              <Tag className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              <span>
                कोल्हापूर खास ऑफर: Use code <strong className="font-bold underline cursor-pointer" onClick={copyCoupon}>ANSH15</strong> for 15% OFF orders over ₹499 · FSSAI Reg. 21525043003648!
              </span>
              <button
                onClick={copyCoupon}
                className="hidden sm:inline-flex items-center gap-1 bg-[#7F1D1D] hover:bg-[#681717] px-2 py-0.5 rounded text-[11px] transition-colors ml-2"
                title="Copy coupon code"
              >
                {copiedCode ? <Check className="w-3 h-3 text-emerald-300" /> : null}
                <span>{copiedCode ? 'Copied' : 'Copy Code'}</span>
              </button>
            </div>
            <div className="hidden md:flex items-center gap-4 text-[11px]">
              <button
                onClick={onOpenFssai}
                className="hover:text-amber-200 transition-colors flex items-center gap-1 font-semibold"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>FSSAI Cert: 21525043003648</span>
              </button>
              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="hover:text-amber-200 transition-colors flex items-center gap-1"
              >
                <Phone className="w-3 h-3" />
                <span>{BUSINESS_INFO.phone}</span>
              </a>
              <button
                onClick={() => setShowBanner(false)}
                className="hover:opacity-75 transition-opacity text-[#FAF7F2] ml-2"
                aria-label="Dismiss banner"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Navigation Bar - Strict 3-zone Top Bar Contract */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Zone 1: Brand Wordmark / Emblem (अंशराज मसाले) & Official Slogan */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => handleNavClick('hero')}
            className="flex items-center gap-3 text-left group focus:outline-none"
          >
            <div className="relative w-12 h-9 sm:w-14 sm:h-11 rounded-lg overflow-hidden bg-[#991B1B] shadow-sm border border-amber-300/40 shrink-0 group-hover:scale-105 transition-transform duration-200">
              <Image
                src="/assets/aistudio/WhatsApp_Image_2026-10-16_at_9.09.48_PM_784ef1fb.jpeg"
                alt="अंशराज मसाले Logo"
                fill
                priority
                sizes="56px"
                className="object-contain p-0.5"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="font-serif text-xl sm:text-2xl font-bold text-[#1C1917] tracking-tight group-hover:text-[#991B1B] transition-colors whitespace-nowrap">
                  Anshraj
                </span>
                <span className="text-xs font-serif font-bold text-[#991B1B] uppercase tracking-wider">
                  Masale
                </span>
              </div>
              <span className="block text-[10px] sm:text-[11px] font-serif font-bold tracking-wide text-[#991B1B]">
                कोल्हापुरी चवीचा वारसा
              </span>
            </div>
          </button>
        </div>

        {/* Zone 2: Primary Nav Links (Desktop) */}
        <nav className="hidden xl:flex items-center gap-6 text-sm font-medium text-[#44403C]">
          <button
            onClick={() => handleNavClick('hero')}
            className="hover:text-[#991B1B] transition-colors whitespace-nowrap"
          >
            Home
          </button>
          <button
            onClick={() => handleNavClick('products', 'all')}
            className="hover:text-[#991B1B] transition-colors whitespace-nowrap"
          >
            Shop All
          </button>
          <button
            onClick={() => handleNavClick('products', 'kolhapuri-masala')}
            className="hover:text-[#991B1B] transition-colors whitespace-nowrap"
          >
            Masala Powders
          </button>
          <button
            onClick={() => handleNavClick('products', 'whole-spices')}
            className="hover:text-[#991B1B] transition-colors whitespace-nowrap"
          >
            Whole Spices
          </button>
          <button
            onClick={() => handleNavClick('products', 'chutneys-and-pickles')}
            className="hover:text-[#991B1B] transition-colors whitespace-nowrap"
          >
            Chutneys & Pickles
          </button>
          <button
            onClick={() => handleNavClick('about')}
            className="hover:text-[#991B1B] transition-colors whitespace-nowrap"
          >
            About Us
          </button>
          <button
            onClick={() => handleNavClick('recipes')}
            className="hover:text-[#991B1B] transition-colors whitespace-nowrap"
          >
            Recipes / Blog
          </button>
          <button
            onClick={() => handleNavClick('contact')}
            className="hover:text-[#991B1B] transition-colors whitespace-nowrap"
          >
            Contact Us
          </button>
        </nav>

        {/* Zone 3: Actions (Search, Account, Cart, Admin Manager, Mobile Toggle) */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            onClick={onOpenSearch}
            className="p-2 rounded-full text-[#44403C] hover:text-[#991B1B] hover:bg-[#EFEAE2] transition-colors"
            title="Search spices, masalas & chutneys"
            aria-label="Search spices"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* Customer Account Icon */}
          <button
            onClick={onOpenAccount}
            className="p-2 rounded-full text-[#44403C] hover:text-[#991B1B] hover:bg-[#EFEAE2] transition-colors"
            title="Customer Account & Order History"
            aria-label="Customer Account"
          >
            <User className="w-5 h-5" />
          </button>

          {/* Official FSSAI Registration Badge */}
          <button
            onClick={onOpenFssai}
            className="hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-emerald-900 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200/80 rounded-md transition-colors"
            title="View Official FSSAI Registration Certificate (#21525043003648)"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>FSSAI</span>
          </button>

          {/* Business Owner Catalog Manager Button */}
          <button
            onClick={onOpenManager}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#78350F] bg-amber-50 hover:bg-amber-100 border border-amber-200/80 rounded-md transition-colors"
            title="Business Owner: Add or Edit Products & Categories"
          >
            <Settings2 className="w-3.5 h-3.5" />
            <span>Store Manager</span>
          </button>

          {/* Cart Trigger */}
          <button
            onClick={onOpenCart}
            className="relative flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#991B1B] text-[#FAF7F2] hover:bg-[#831616] active:scale-95 transition-all shadow-sm"
            aria-label="View shopping bag"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline text-xs font-bold uppercase tracking-wider">Bag</span>
            <span className="font-mono text-xs font-bold px-1.5 py-0.5 rounded-full bg-amber-400 text-stone-900 leading-none">
              {cartCount}
            </span>
          </button>

          {/* Mobile Menu Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 text-[#44403C] hover:text-[#991B1B] focus:outline-none"
            aria-label="Open navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>



      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-[#EBE4D8] bg-[#FAF7F2] px-6 py-6 shadow-xl animate-in slide-in-from-top-2">
          <nav className="flex flex-col gap-3 text-base font-medium text-[#292524]">
            <button
              onClick={() => handleNavClick('hero')}
              className="text-left py-2 hover:text-[#991B1B] border-b border-[#EBE4D8]/60"
            >
              Home
            </button>
            <button
              onClick={() => handleNavClick('products', 'all')}
              className="text-left py-2 hover:text-[#991B1B] border-b border-[#EBE4D8]/60"
            >
              Shop All Products
            </button>
            <button
              onClick={() => handleNavClick('products', 'kolhapuri-masala')}
              className="text-left py-2 hover:text-[#991B1B] border-b border-[#EBE4D8]/60"
            >
              Masala Powders
            </button>
            <button
              onClick={() => handleNavClick('products', 'whole-spices')}
              className="text-left py-2 hover:text-[#991B1B] border-b border-[#EBE4D8]/60"
            >
              Whole Spices & Condiments
            </button>
            <button
              onClick={() => handleNavClick('products', 'chutneys-and-pickles')}
              className="text-left py-2 hover:text-[#991B1B] border-b border-[#EBE4D8]/60"
            >
              Homemade Chutneys & Pickles
            </button>
            <button
              onClick={() => handleNavClick('about')}
              className="text-left py-2 hover:text-[#991B1B] border-b border-[#EBE4D8]/60"
            >
              About Us / Our Story
            </button>
            <button
              onClick={() => handleNavClick('recipes')}
              className="text-left py-2 hover:text-[#991B1B] border-b border-[#EBE4D8]/60"
            >
              Recipes & Cooking Blog
            </button>
            <button
              onClick={() => handleNavClick('contact')}
              className="text-left py-2 hover:text-[#991B1B] border-b border-[#EBE4D8]/60"
            >
              Contact Us & Support
            </button>

            <div className="pt-3 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAccount();
                }}
                className="flex items-center justify-center gap-2 py-2.5 px-4 bg-white border border-[#D7CCC8] text-[#1C1917] rounded-lg text-sm font-semibold"
              >
                <User className="w-4 h-4 text-[#991B1B]" />
                <span>My Customer Account & Orders</span>
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenFssai();
                }}
                className="flex items-center justify-center gap-2 py-2.5 px-4 bg-emerald-50 border border-emerald-200 text-emerald-950 rounded-lg text-sm font-semibold"
              >
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>View FSSAI Certificate (#21525043003648)</span>
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenManager();
                }}
                className="flex items-center justify-center gap-2 py-2.5 px-4 bg-amber-100 text-amber-900 rounded-lg text-sm font-semibold"
              >
                <Settings2 className="w-4 h-4" />
                <span>Store Owner Controls (Edit Catalog)</span>
              </button>
              <div className="text-xs text-[#78716C] pt-2 text-center">
                Helpline: {BUSINESS_INFO.phone} · Khupire, Karveer, Kolhapur
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
