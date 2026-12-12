'use client';

import React from 'react';
import { TESTIMONIALS_DATA } from '@/data/spicesData';
import { Star, Quote, CheckCircle2 } from 'lucide-react';

export function TestimonialsSection() {
  return (
    <section className="py-16 md:py-24 bg-[#FAF7F2] border-b border-[#EBE4D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="text-xs uppercase font-bold tracking-wider text-[#991B1B] mb-2">
              Customer Testimonials
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1C1917] tracking-tight">
              Stories from Kitchens Across India
            </h2>
          </div>
          <div className="flex items-center gap-2 text-xs text-[#78716C]">
            <div className="flex text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="font-bold text-[#1C1917]">4.9 / 5</span>
            <span>Over 1,200+ verified customer reviews</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIALS_DATA.map((t) => (
            <div
              key={t.id}
              className="p-6 rounded-xl bg-white border border-[#EBE4D8] shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex text-amber-500">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-amber-200/80" />
                </div>

                <p className="text-xs sm:text-sm text-[#44403C] leading-relaxed italic mb-4">
                  “{t.comment}”
                </p>
              </div>

              <div className="pt-4 border-t border-[#F2EDE4]">
                <div className="font-serif text-sm font-bold text-[#1C1917]">{t.author}</div>
                <div className="flex items-center justify-between text-[11px] text-[#78716C] mt-0.5">
                  <span>{t.location}</span>
                  {t.verifiedPurchase && (
                    <span className="flex items-center gap-1 text-emerald-700 font-medium">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                      <span>Verified Buyer</span>
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
