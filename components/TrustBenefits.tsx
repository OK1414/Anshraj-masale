import React from 'react';
import { Sparkles, Leaf, Award, Truck } from 'lucide-react';

export function TrustBenefits() {
  const benefits = [
    {
      icon: Sparkles,
      title: 'Authentic Indian Flavours',
      marathiTitle: 'अस्सल गावरान स्वाद',
      description:
        'Time-tested recipes handed down through generations. Crafted with traditional roasting techniques for true aroma and taste.',
    },
    {
      icon: Leaf,
      title: 'Carefully Selected Ingredients',
      marathiTitle: 'शेतकऱ्यांकडून निवडक खरेदी',
      description:
        'Directly sourced from trusted regional farmers. Cleaned, sun-dried, and hand-sorted with zero sawdust or synthetic fillers.',
    },
    {
      icon: Award,
      title: 'Quality-Focused Products',
      marathiTitle: 'पारंपरिक दगडी दळण',
      description:
        'Slow stone-ground at low temperatures to preserve natural essential oils. FSSAI certified with strict hygiene standards.',
    },
    {
      icon: Truck,
      title: 'Convenient Online Shopping',
      marathiTitle: 'सुरक्षित घरपोच डिलिव्हरी',
      description:
        'Fast pan-India dispatch, protective moisture-barrier packaging, Cash on Delivery, and hassle-free door delivery.',
    },
  ];

  return (
    <section className="py-12 bg-white border-b border-[#EBE4D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((b, i) => {
            const Icon = b.icon;
            return (
              <div
                key={i}
                className="p-6 rounded-xl bg-[#FAF7F2] border border-[#EBE4D8] hover:border-[#D7CCC8] hover:shadow-sm transition-all duration-200"
              >
                <div className="w-11 h-11 rounded-lg bg-amber-100/80 text-[#991B1B] flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-xs font-bold text-[#991B1B] font-serif mb-1">
                  {b.marathiTitle}
                </div>
                <h3 className="font-serif text-base sm:text-lg font-bold text-[#1C1917] mb-2">
                  {b.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                  {b.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
