'use client';

import React from 'react';
import { X, ShieldCheck, CheckCircle2, Award, QrCode, FileText, Calendar, MapPin, ExternalLink } from 'lucide-react';
import { AnshrajLogo } from '@/components/AnshrajLogo';

interface FssaiCertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function FssaiCertificateModal({ isOpen, onClose }: FssaiCertificateModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-[#EBE4D8] overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="p-4 sm:p-6 bg-gradient-to-r from-emerald-800 to-emerald-950 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center border border-white/20">
              <ShieldCheck className="w-7 h-7 text-emerald-300" />
            </div>
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-200">
                Government of Maharashtra · Food and Drug Administration
              </div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold tracking-tight">
                FSSAI Official Registration Certificate
              </h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Certificate Body */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-6 text-xs sm:text-sm text-[#44403C]">
          {/* Official Badge Banner */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-xl bg-emerald-50 border border-emerald-200">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold">
                ✓
              </div>
              <div>
                <div className="text-xs text-emerald-800 font-semibold uppercase">Verified Active Registration</div>
                <div className="font-mono text-base font-bold text-emerald-950">
                  FSSAI Reg. No: 21525043003648
                </div>
              </div>
            </div>
            <div className="text-center sm:text-right">
              <span className="text-[11px] text-emerald-800 block">Valid Period (5 Years)</span>
              <strong className="text-emerald-950 text-xs">08-12-2025 to 07-12-2030</strong>
            </div>
          </div>

          {/* Business & Operator Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-[#FAF7F2] rounded-xl border border-[#EBE4D8] space-y-2">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#991B1B]">
                1. Food Business Operator (FBO)
              </div>
              <div className="font-bold text-sm text-[#1C1917]">
                Mrs. RADHIKA SUSHANT PATIL
              </div>
              <div className="text-xs text-[#57534E]">
                M/s. ANSH MASALE / अंशराज मसाले (Anshraj Masale)
              </div>
              <div className="text-[11px] text-[#78716C] pt-1">
                Kind of Business: <strong>General Manufacturing & Retailer</strong>
              </div>
            </div>

            <div className="p-4 bg-[#FAF7F2] rounded-xl border border-[#EBE4D8] space-y-2">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#991B1B]">
                2. Manufacturing Location / Premises
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#991B1B] shrink-0 mt-0.5" />
                <div className="text-xs leading-relaxed text-[#1C1917]">
                  <strong>1628, NAVIN HARI PATIL GALLI, KHUPIRE,</strong>
                  <div>Taluka: Karveer, District: Kolhapur,</div>
                  <div>Maharashtra - 416205</div>
                </div>
              </div>
              <div className="text-[11px] text-[#78716C]">
                Jurisdiction: Kolhapur Registering Authority
              </div>
            </div>
          </div>

          {/* Certificate Annexures & Licensed Category */}
          <div className="p-4 bg-white rounded-xl border border-[#EBE4D8] space-y-3">
            <div className="font-bold text-sm text-[#1C1917] flex items-center gap-2">
              <Award className="w-4 h-4 text-[#991B1B]" />
              <span>Certified Product Categories under FSS Act, 2006 (Annexure 12.2)</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs text-[#57534E]">
              <div className="p-2 bg-[#FAF7F2] rounded border border-[#EBE4D8]">
                • Chillies & Capsicum (Lal Mirchi)
              </div>
              <div className="p-2 bg-[#FAF7F2] rounded border border-[#EBE4D8]">
                • Turmeric (Haldi)
              </div>
              <div className="p-2 bg-[#FAF7F2] rounded border border-[#EBE4D8]">
                • Coriander (Dhania)
              </div>
              <div className="p-2 bg-[#FAF7F2] rounded border border-[#EBE4D8]">
                • Cumin (Zeera, Kalonji)
              </div>
              <div className="p-2 bg-[#FAF7F2] rounded border border-[#EBE4D8]">
                • Mixed Masala & Kolhapuri
              </div>
              <div className="p-2 bg-[#FAF7F2] rounded border border-[#EBE4D8]">
                • Dehydrated Onion & Garlic
              </div>
              <div className="p-2 bg-[#FAF7F2] rounded border border-[#EBE4D8]">
                • Cardamom, Cinnamon & Cloves
              </div>
              <div className="p-2 bg-[#FAF7F2] rounded border border-[#EBE4D8]">
                • Shengdana & Peanut Chutneys
              </div>
              <div className="p-2 bg-[#FAF7F2] rounded border border-[#EBE4D8]">
                • Homemade Pickles (God Limbu)
              </div>
            </div>
          </div>

          {/* Consumer Assurance Note */}
          <div className="p-4 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-900 leading-relaxed space-y-1">
            <strong>FoSCoS Online Verification:</strong> Consumers can independently verify our registration by logging into the national FSSAI compliance portal (<code className="font-mono bg-white px-1 py-0.5 rounded">foscos.fssai.gov.in</code>) using Registration Number <strong>21525043003648</strong> or by scanning the Food Safety Connect App QR.
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#FAF7F2] border-t border-[#EBE4D8] flex items-center justify-between">
          <span className="text-[11px] text-[#78716C]">
            Issued under provisions of the Food Safety and Standards Act, 2006
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-[#292524] hover:bg-[#1C1917] text-white text-xs font-bold rounded-lg transition-colors"
          >
            Close Certificate
          </button>
        </div>
      </div>
    </div>
  );
}
