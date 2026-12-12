'use client';

import React from 'react';
import Image from 'next/image';
import { BUSINESS_INFO } from '@/data/spicesData';
import { Sparkles, HeartHandshake, ShieldCheck, Flame, Compass, MapPin, Award } from 'lucide-react';

interface AboutSectionProps {
  onOpenFssai?: () => void;
}

export function AboutSection({ onOpenFssai }: AboutSectionProps) {
  return (
    <section className="py-16 md:py-24 bg-[#FAF7F2] border-b border-[#EBE4D8]" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Visual Grid of Authentic Anshraj Spices & Preparation */}
          <div className="lg:col-span-5 relative space-y-4">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-[#EAE2D5]">
              <Image
                src="/images/kolhapuri_masala.jpg"
                alt="Traditional Kolhapuri Kanda Lasun Masala by Anshraj Masale"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-xs uppercase font-bold tracking-wider text-amber-300">
                  खुपिरे, करवीर, कोल्हापूर · FSSAI #21525043003648
                </span>
                <div className="font-serif text-lg font-bold">
                  अंशराज मसाले — अस्सल कोल्हापुरी घरगुती स्वाद
                </div>
              </div>
            </div>

            {/* Inset Actual Products: Anshraj Shengdana Chutney & God Limbu Lonche Jars */}
            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden border-2 border-white shadow-md bg-white">
                <Image
                  src="/images/ansh_shengdana_chutney.jpg"
                  alt="अंशराज घरगुती शेंगदाणा चटणी (200g Glass Jar with Green Lid)"
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-1.5 left-2 bg-black/70 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                  शेंगदाणा चटणी (200g)
                </div>
              </div>

              <div className="relative aspect-[4/3] rounded-xl overflow-hidden border-2 border-white shadow-md bg-white">
                <Image
                  src="/images/regenerated_image_1792736983002.png"
                  alt="अंशराज घरगुती गोड लिंबू लोणचे (200g Glass Jar with Green Lid)"
                  fill
                  className="object-contain p-1.5"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-1.5 left-2 bg-black/70 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                  गोड लिंबू लोणचे (200g)
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Founder's Story & Values */}
          <div className="lg:col-span-7">
            <div className="text-xs uppercase font-bold tracking-wider text-[#991B1B] mb-2 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>कोल्हापुरी चवीचा वारसा · About Anshraj Masale</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1C1917] tracking-tight mb-2">
              {BUSINESS_INFO.storyHeadline}
            </h2>

            <div className="text-xs font-semibold text-[#78716C] mb-4">
              निर्माता: <strong className="text-[#1C1917]">{BUSINESS_INFO.founder}</strong> (M/s. ANSH MASALE) · खुपिरे, करवीर, कोल्हापूर
            </div>

            {/* Founder Quote in Marathi */}
            <div className="p-4 bg-white border-l-3 border-[#991B1B] rounded-r-xl my-4 text-xs sm:text-sm italic text-[#1C1917] font-serif shadow-xs">
              &ldquo;मसाला म्हणजे केवळ तिखटपणा नव्हे, तर तो अन्नाचा आत्मा आणि घराचा सुगंध आहे. कोल्हापूरच्या मातीतली अस्सल गावरान चव आणि भेसळमुक्त शुद्धता प्रत्येक गृहिणीच्या स्वयंपाकघरापर्यंत पोहोचवणे हेच आमचे व्रत आहे.&rdquo;
              <span className="block text-[11px] not-italic text-[#78716C] mt-1.5 font-sans font-semibold">
                — सौ. राधिका सुशांत पाटील (संस्थापक, अंशराज मसाले, करवीर-कोल्हापूर)
              </span>
            </div>

            <div className="space-y-3.5 text-xs sm:text-sm text-[#57534E] leading-relaxed">
              <p>
                <strong>अंशराज मसाले (Anshraj Masale)</strong> ची निर्मिती कोल्हापूर जिल्ह्यातील ऐतिहासिक करवीर तालुक्यातील <strong>खुपिरे</strong> या गावात झाली. महाराष्ट्राच्या खाद्यसंस्कृतीत कोल्हापूरच्या मसाल्यांना अनन्यसाधारण स्थान आहे. मात्र बाजारात उपलब्ध असलेल्या अनेक मसाल्यांमध्ये रासायनिक रंग व स्वस्त भुशाची भेसळ पाहून, आम्ही घरगुती आणि पारंपरिक पद्धतीने शुद्ध मसाले बनवण्याचा संकल्प केला.
              </p>
              <p>
                आमच्याकडे लोखंडी कढईत मंद आचेवर प्रत्येक मसाला घटक स्वतंत्रपणे भाजला जातो. त्यानंतर तापमान ४०°C च्या आत नियंत्रित ठेवून दळण केले जाते, ज्यामुळे मसाल्यांमधील नैसर्गिक सुगंध आणि पाचक घटक जिवंत राहतात. आमची <strong>काचेच्या बरणीतील शेंगदाणा चटणी</strong> आणि <strong>गोड लिंबू लोणचे</strong> आज घरोघरी आवडीने खाल्ले जाते.
              </p>
              <p>
                महाराष्ट्र शासनाच्या अन्न व औषध प्रशासनाकडून अधिकृत नोंदणी (<strong>FSSAI Registration No: {BUSINESS_INFO.fssaiLicense}</strong>, वैधता: {BUSINESS_INFO.fssaiValidity}) प्राप्त असल्यामुळे, ग्राहकांना मिळतो निर्भेळ, शुद्ध आणि विश्वासाचा १००% भरवसा.
              </p>
            </div>

            {/* FSSAI Registration Card & Core Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-6 mt-6 border-t border-[#EBE4D8]">
              <div className="p-3.5 bg-white rounded-xl border border-[#EBE4D8] space-y-1">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                  <strong className="text-xs text-[#1C1917]">FSSAI अधिकृत नोंदणीकृत</strong>
                </div>
                <div className="font-mono text-xs text-[#991B1B] font-bold">
                  नोंदणी क्र.: {BUSINESS_INFO.fssaiLicense}
                </div>
                <p className="text-[11px] text-[#78716C]">
                  FoSCoS नोंदणी: ०८-१२-२०२५ ते ०७-१२-२०३० (५ वर्षे)
                </p>
                {onOpenFssai && (
                  <button
                    onClick={onOpenFssai}
                    className="text-[11px] font-bold text-emerald-800 underline block pt-1 hover:text-emerald-900"
                  >
                    FSSAI प्रमाणपत्र पहा →
                  </button>
                )}
              </div>

              <div className="p-3.5 bg-white rounded-xl border border-[#EBE4D8] space-y-1">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#991B1B] shrink-0" />
                  <strong className="text-xs text-[#1C1917]">उत्पादन पत्ता</strong>
                </div>
                <p className="text-[11px] text-[#57534E] leading-relaxed">
                  १६२८, नवीन हरी पाटील गल्ली, खुपिरे, ता. करवीर, जि. कोल्हापूर - ४१६२०५
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
