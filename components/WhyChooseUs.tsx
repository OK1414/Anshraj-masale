'use client';

import React from 'react';
import { ChefHat, ShieldCheck, MapPin, Layers, PhoneCall, Sparkles } from 'lucide-react';

export function WhyChooseUs() {
  const points = [
    {
      icon: ChefHat,
      title: 'Heirloom Traditional Recipes',
      description:
        'Unchanged 3-generation formulations honoring regional culinary traditions from Wai, Kolhapur, and Konkan.',
    },
    {
      icon: ShieldCheck,
      title: 'Carefully Sourced Pure Ingredients',
      description:
        'Single-origin spices sourced at harvest time, thoroughly inspected, sun-dried, and sorted by hand.',
    },
    {
      icon: MapPin,
      title: 'Authentic Regional Flavours',
      description:
        'True regional identity—our Kolhapuri masala gives genuine tarri, and Goda masala gives deep dagad phool aroma.',
    },
    {
      icon: Layers,
      title: 'Pantry Variety & Pack Flexibility',
      description:
        'From single powders to multi-spice boxes and daily chutneys, available in flexible sizes from 50g to 1kg.',
    },
    {
      icon: PhoneCall,
      title: 'Warm, Attentive Customer Service',
      description:
        'Personal assistance via WhatsApp and call for cooking advice, delivery status, or custom wedding gift packs.',
    },
    {
      icon: Sparkles,
      title: 'Zero Chemical Additives',
      description:
        'Strictly zero synthetic colors, zero anti-caking agents, and zero preservatives. FSSAI certified peace of mind.',
    },
  ];

  return (
    <section className="py-16 bg-white border-b border-[#EBE4D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="text-xs uppercase font-bold tracking-wider text-[#991B1B] mb-2">
            Why Discerning Cooks Choose Us
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1C1917] tracking-tight">
            Crafted for Those Who Value Pure Flavour
          </h2>
          <p className="text-sm text-[#78716C] mt-2">
            We don’t cut corners or compromise on traditional methods to meet mass industrial quotas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {points.map((pt, i) => {
            const Icon = pt.icon;
            return (
              <div
                key={i}
                className="p-6 rounded-xl border border-[#EBE4D8] bg-[#FAF7F2]/60 hover:bg-[#FAF7F2] hover:border-[#D7CCC8] transition-all duration-200"
              >
                <div className="w-10 h-10 rounded-lg bg-amber-100 text-[#991B1B] flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-base font-bold text-[#1C1917] mb-1.5">
                  {pt.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                  {pt.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
