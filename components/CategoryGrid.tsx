'use client';

import React from 'react';
import Image from 'next/image';
import { CategoryInfo } from '@/types/ecommerce';
import { ArrowUpRight } from 'lucide-react';

interface CategoryGridProps {
  categories: CategoryInfo[];
  selectedCategorySlug: string;
  onSelectCategory: (slug: string) => void;
}

const marathiCategoryNames: Record<string, string> = {
  'goda-masala': 'पारंपरिक गोडा मसाला',
  'garam-masala': 'शाही गरम मसाला',
  'kolhapuri-masala': 'कोल्हापुरी कांदा लसूण',
  'red-chilli-powder': 'ब्याडगी लाल मिरची पावडर',
  'turmeric-powder': 'सेंद्रिय हळद पावडर',
  'coriander-powder': 'खमंग धना पावडर',
  'cumin-powder': 'भाजलेले जिरे पावडर',
  'whole-spices': 'शाही अख्खा खडा मसाला',
  'chutneys-and-pickles': 'गावरान चटण्या व लोणचे',
};

export function CategoryGrid({
  categories,
  selectedCategorySlug,
  onSelectCategory,
}: CategoryGridProps) {
  return (
    <section className="py-16 md:py-20 bg-[#FAF7F2] border-b border-[#EBE4D8]" id="categories">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="text-xs uppercase font-bold tracking-wider text-[#991B1B] mb-1">
              Explore Our Pantry
            </div>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#1C1917] tracking-tight">
              Traditional Spice Categories
            </h2>
          </div>
          <p className="text-sm text-[#78716C] max-w-md">
            From everyday Maharashtrian Goda blends to handpicked whole spices and spicy stone-pounded chutneys.
          </p>
        </div>

        {/* 9 Category Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-4 sm:gap-6">
          {categories.map((cat) => {
            const isSelected = selectedCategorySlug === cat.slug;
            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.slug)}
                className={`group text-left relative overflow-hidden rounded-xl border transition-all duration-300 p-4 sm:p-5 flex flex-col justify-between min-h-[170px] sm:min-h-[210px] ${
                  isSelected
                    ? 'border-[#991B1B] bg-white ring-2 ring-[#991B1B]/20 shadow-md'
                    : 'border-[#EBE4D8] bg-white hover:border-[#C2410C] hover:shadow-md'
                }`}
              >
                {/* Background image preview with soft tint */}
                <div className="absolute inset-0 opacity-15 group-hover:opacity-25 transition-opacity">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    sizes="(max-width: 640px) 50vw, 33vw"
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-transparent" />
                </div>

                {/* Top: Item count & arrow */}
                <div className="relative z-10 flex items-center justify-between w-full">
                  <span className="text-[11px] font-medium text-[#78716C] uppercase tracking-wider">
                    {cat.itemCount} {cat.itemCount === 1 ? 'Variety' : 'Varieties'}
                  </span>
                  <div className="w-7 h-7 rounded-full bg-[#FAF7F2] text-[#292524] group-hover:bg-[#991B1B] group-hover:text-white flex items-center justify-center transition-colors">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </div>

                {/* Bottom: Name & description */}
                <div className="relative z-10 mt-6">
                  {marathiCategoryNames[cat.slug] && (
                    <div className="text-xs font-serif font-bold text-[#991B1B] mb-0.5">
                      {marathiCategoryNames[cat.slug]}
                    </div>
                  )}
                  <h3 className="font-serif text-base sm:text-lg font-bold text-[#1C1917] group-hover:text-[#991B1B] transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-[#57534E] line-clamp-2 mt-1 leading-relaxed">
                    {cat.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
