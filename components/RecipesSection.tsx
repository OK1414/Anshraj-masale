'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Recipe, Product } from '@/types/ecommerce';
import { RECIPES_DATA } from '@/data/spicesData';
import { Clock, Users, ChefHat, Sparkles, X, ShoppingBag, ArrowRight, Check } from 'lucide-react';

interface RecipesSectionProps {
  allProducts: Product[];
  onAddToCart: (product: Product, size: string, price: number) => void;
}

export function RecipesSection({ allProducts, onAddToCart }: RecipesSectionProps) {
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [addedSpices, setAddedSpices] = useState<string[]>([]);

  const handleAddSpiceToCart = (productId: string) => {
    const prod = allProducts.find((p) => p.id === productId);
    if (!prod) return;
    const firstOption = prod.packSizes[0];
    onAddToCart(prod, firstOption.size, firstOption.price);
    setAddedSpices((prev) => [...prev, productId]);
    setTimeout(() => {
      setAddedSpices((prev) => prev.filter((id) => id !== productId));
    }, 2000);
  };

  return (
    <section className="py-16 md:py-24 bg-white border-b border-[#EBE4D8]" id="recipes">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="text-xs uppercase font-bold tracking-wider text-[#991B1B] mb-2">
              Heirloom Kitchen & Blog
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1C1917] tracking-tight">
              Traditional Recipes & Cooking Guides
            </h2>
          </div>
          <p className="text-sm text-[#78716C] max-w-md">
            Learn how to balance sweetness, heat, and aroma with our time-honored cooking tips.
          </p>
        </div>

        {/* 3 Recipe Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {RECIPES_DATA.map((r) => (
            <div
              key={r.id}
              className="group bg-[#FAF7F2] rounded-2xl border border-[#EBE4D8] overflow-hidden flex flex-col justify-between hover:shadow-lg transition-all duration-300"
            >
              <div>
                <div className="relative aspect-[16/10] bg-[#EAE2D5] overflow-hidden">
                  <Image
                    src={r.image}
                    alt={r.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-xs text-[11px] font-bold text-[#1C1917] px-2.5 py-1 rounded shadow-xs">
                    {r.difficulty}
                  </div>
                </div>

                <div className="p-6">
                  {/* Metadata Row */}
                  <div className="flex items-center gap-3 text-xs text-[#78716C] mb-2 font-medium">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{r.cookTime}</span>
                    </span>
                    <span>·</span>
                    <span className="flex items-center gap-1">
                      <Users className="w-3.5 h-3.5" />
                      <span>{r.servings}</span>
                    </span>
                  </div>

                  <h3 className="font-serif text-lg font-bold text-[#1C1917] group-hover:text-[#991B1B] transition-colors mb-2">
                    {r.title}
                  </h3>
                  {r.marathiTitle && (
                    <div className="text-xs text-[#991B1B] font-serif mb-2">
                      {r.marathiTitle}
                    </div>
                  )}

                  <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed line-clamp-3">
                    {r.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0">
                <button
                  onClick={() => setSelectedRecipe(r)}
                  className="w-full flex items-center justify-between py-2.5 px-4 bg-white hover:bg-[#EFEAE2] border border-[#D7CCC8] text-xs font-semibold rounded-lg text-[#1C1917] transition-colors"
                >
                  <span>Read Recipe & Spices</span>
                  <ArrowRight className="w-4 h-4 text-[#991B1B]" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recipe Full Modal */}
      {selectedRecipe && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-xs overflow-y-auto">
          <div className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-[#EBE4D8] overflow-hidden my-auto max-h-[92vh] flex flex-col">
            {/* Header */}
            <div className="px-6 py-4 border-b border-[#EBE4D8] bg-[#FAF7F2] flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-[#991B1B] uppercase tracking-wider">
                  Traditional Recipe
                </span>
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1C1917]">
                  {selectedRecipe.title}
                </h2>
              </div>
              <button
                onClick={() => setSelectedRecipe(null)}
                className="p-1.5 rounded-full text-[#78716C] hover:text-[#1C1917] hover:bg-[#EAE2D5] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="overflow-y-auto p-6 md:p-8 space-y-6">
              {/* Recipe Meta Strip */}
              <div className="flex flex-wrap items-center gap-4 p-3 bg-[#FAF7F2] rounded-xl border border-[#EBE4D8] text-xs text-[#57534E]">
                <span><strong>Prep:</strong> {selectedRecipe.prepTime}</span>
                <span>·</span>
                <span><strong>Cook:</strong> {selectedRecipe.cookTime}</span>
                <span>·</span>
                <span><strong>Servings:</strong> {selectedRecipe.servings}</span>
                <span>·</span>
                <span><strong>Difficulty:</strong> {selectedRecipe.difficulty}</span>
              </div>

              {/* Featured Spices used in this recipe */}
              <div className="p-4 bg-amber-50/70 border border-amber-200/60 rounded-xl">
                <div className="font-serif font-bold text-sm text-[#78350F] mb-2 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#991B1B]" />
                  <span>Key Parampara Spices Used in this Dish:</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedRecipe.featuredProductIds.map((prodId) => {
                    const prod = allProducts.find((p) => p.id === prodId);
                    if (!prod) return null;
                    const isAdded = addedSpices.includes(prod.id);
                    return (
                      <div
                        key={prod.id}
                        className="flex items-center justify-between p-2.5 bg-white rounded-lg border border-amber-200 text-xs"
                      >
                        <div className="font-semibold text-[#1C1917] truncate pr-2">
                          {prod.name} (from ₹{prod.packSizes[0]?.price})
                        </div>
                        <button
                          onClick={() => handleAddSpiceToCart(prod.id)}
                          className={`shrink-0 flex items-center gap-1 px-2.5 py-1 rounded text-[11px] font-bold transition-colors ${
                            isAdded
                              ? 'bg-emerald-700 text-white'
                              : 'bg-[#991B1B] text-white hover:bg-[#7F1D1D]'
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <Check className="w-3 h-3" />
                              <span>Added</span>
                            </>
                          ) : (
                            <>
                              <ShoppingBag className="w-3 h-3" />
                              <span>Add to Bag</span>
                            </>
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Ingredients List */}
              <div>
                <h3 className="font-serif text-base font-bold text-[#1C1917] mb-3">
                  Ingredients:
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#44403C]">
                  {selectedRecipe.ingredients.map((ing, i) => (
                    <li key={i} className="flex items-start gap-2 p-1.5 rounded hover:bg-[#FAF7F2]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#991B1B] mt-1.5 shrink-0" />
                      <span>{ing}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Step-by-Step Instructions */}
              <div>
                <h3 className="font-serif text-base font-bold text-[#1C1917] mb-3">
                  Preparation Method:
                </h3>
                <ol className="space-y-3 text-xs sm:text-sm text-[#44403C]">
                  {selectedRecipe.instructions.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-3 p-3 bg-[#FAF7F2] rounded-xl border border-[#EBE4D8]">
                      <span className="w-6 h-6 rounded-full bg-[#991B1B] text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <p className="leading-relaxed">{step}</p>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Chef's Secret Tip */}
              <div className="p-4 bg-emerald-50 text-emerald-950 border border-emerald-200 rounded-xl text-xs sm:text-sm">
                <strong>Heirloom Kitchen Tip:</strong> {selectedRecipe.chefTip}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
