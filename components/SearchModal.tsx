'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import { Product } from '@/types/ecommerce';
import { Search, X, Star, ShoppingBag, ArrowRight } from 'lucide-react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export function SearchModal({
  isOpen,
  onClose,
  products,
  onSelectProduct,
}: SearchModalProps) {
  const [query, setQuery] = useState('');

  const filteredProducts = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase().trim();
    return products.filter((p) => {
      const matchName = p.name.toLowerCase().includes(q);
      const matchMarathi = p.marathiName?.toLowerCase().includes(q);
      const matchCategory = p.category.toLowerCase().includes(q);
      const matchDesc = p.description.toLowerCase().includes(q);
      const matchIngredients = p.ingredients.some((ing) => ing.toLowerCase().includes(q));
      const matchDishes = p.bestUsedFor.some((dish) => dish.toLowerCase().includes(q));
      return matchName || matchMarathi || matchCategory || matchDesc || matchIngredients || matchDishes;
    });
  }, [query, products]);

  if (!isOpen) return null;

  const popularSearches = ['Goda Masala', 'Kolhapuri', 'Shengdana Chutney', 'Turmeric', 'Whole Spices', 'Misal Pav'];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-3 sm:p-6 pt-16 sm:pt-20 bg-black/60 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-[#EBE4D8] overflow-hidden flex flex-col">
        {/* Search Input Box */}
        <div className="p-4 sm:p-5 border-b border-[#EBE4D8] bg-[#FAF7F2] flex items-center gap-3">
          <Search className="w-5 h-5 text-[#991B1B] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search spices, masalas, chutneys, dishes (e.g. Amti, Misal)..."
            className="flex-1 bg-transparent text-sm sm:text-base text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-xs text-[#78716C] hover:text-[#1C1917]"
            >
              Clear
            </button>
          )}
          <button
            onClick={onClose}
            className="p-1 rounded-full text-[#78716C] hover:text-[#1C1917] hover:bg-[#EAE2D5] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Suggestions */}
        <div className="px-5 py-3 bg-white border-b border-[#F2EDE4] flex items-center gap-2 overflow-x-auto text-xs">
          <span className="text-[#78716C] shrink-0">Popular:</span>
          {popularSearches.map((term) => (
            <button
              key={term}
              onClick={() => setQuery(term)}
              className="px-2.5 py-1 bg-[#FAF7F2] hover:bg-[#EFEAE2] text-[#44403C] rounded-full shrink-0 transition-colors"
            >
              {term}
            </button>
          ))}
        </div>

        {/* Results Area */}
        <div className="max-h-[60vh] overflow-y-auto p-5">
          {query.trim() === '' ? (
            <div className="py-8 text-center text-xs text-[#78716C]">
              Type a spice name, recipe pairing, or ingredient above to search our catalog.
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="py-8 text-center text-xs text-[#78716C]">
              No spices found matching &ldquo;{query}&rdquo;. Try searching for &ldquo;Goda&rdquo;, &ldquo;Chutney&rdquo;, or &ldquo;Kolhapuri&rdquo;.
            </div>
          ) : (
            <div className="space-y-3">
              <div className="text-xs font-semibold text-[#78716C] mb-2">
                Found {filteredProducts.length} matching {filteredProducts.length === 1 ? 'item' : 'items'}:
              </div>
              {filteredProducts.map((p) => (
                <div
                  key={p.id}
                  onClick={() => {
                    onSelectProduct(p);
                    onClose();
                  }}
                  className="cursor-pointer p-3 rounded-xl border border-[#EBE4D8] hover:border-[#991B1B] hover:shadow-xs transition-all flex items-center gap-4 bg-white"
                >
                  <div className="relative w-14 h-14 rounded-lg overflow-hidden bg-[#FAF7F2] shrink-0 border border-[#EBE4D8]">
                    <Image
                      src={p.image}
                      alt={p.name}
                      fill
                      className="object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-[#991B1B]">
                        {p.category}
                      </span>
                      <span className="text-[10px] text-[#A8A29E]">·</span>
                      <span className="text-[11px] text-[#78716C] flex items-center gap-0.5">
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                        <span>{p.rating}</span>
                      </span>
                    </div>
                    <h4 className="text-xs sm:text-sm font-bold text-[#1C1917] truncate">
                      {p.name}
                    </h4>
                    <p className="text-[11px] text-[#78716C] truncate">{p.tagline}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-serif font-bold text-sm text-[#1C1917] tabular-nums">
                      ₹{p.packSizes[0]?.price}
                    </div>
                    <div className="text-[10px] text-[#78716C]">from {p.packSizes[0]?.size}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
