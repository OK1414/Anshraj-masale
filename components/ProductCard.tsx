'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Product } from '@/types/ecommerce';
import { Star, ShoppingBag, Eye, Check } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, size: string, price: number) => void;
  onViewDetails: (product: Product) => void;
}

export function ProductCard({
  product,
  onAddToCart,
  onViewDetails,
}: ProductCardProps) {
  // Local state for currently selected pack size
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(0);
  const [addedAnimation, setAddedAnimation] = useState(false);

  const currentOption = product.packSizes[selectedSizeIndex] || product.packSizes[0];
  const discountPercent = currentOption?.originalPrice
    ? Math.round(
        ((currentOption.originalPrice - currentOption.price) /
          currentOption.originalPrice) *
          100
      )
    : 0;

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!currentOption.inStock) return;
    onAddToCart(product, currentOption.size, currentOption.price);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1500);
  };

  const isJarProduct =
    product.image.includes('lonche') ||
    product.image.includes('chutney') ||
    product.image.includes('ansh_') ||
    product.image.includes('regenerated') ||
    product.image.includes('kolhapuri_masala');

  return (
    <div
      onClick={() => onViewDetails(product)}
      className="group cursor-pointer bg-white rounded-xl border border-[#EBE4D8] overflow-hidden hover:border-[#D7CCC8] hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
    >
      {/* Product Image Slot */}
      <div className={`relative aspect-[4/3] overflow-hidden ${isJarProduct ? 'bg-white' : 'bg-[#F5EFE6]'}`}>
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className={`${
            isJarProduct
              ? 'object-contain p-6 sm:p-7 group-hover:scale-105'
              : 'object-cover group-hover:scale-105'
          } transition-transform duration-500`}
          referrerPolicy="no-referrer"
        />

        {/* Discreet Tag: e.g. Bestseller or Discount */}
        <div className="absolute top-3 left-3 flex flex-col gap-1 items-start">
          {product.isBestseller && (
            <span className="text-[11px] font-bold uppercase tracking-wider bg-[#991B1B] text-white px-2 py-0.5 rounded shadow-sm">
              Bestseller
            </span>
          )}
          {discountPercent > 0 && (
            <span className="text-[11px] font-bold uppercase tracking-wider bg-amber-500 text-stone-900 px-2 py-0.5 rounded shadow-sm">
              Save {discountPercent}%
            </span>
          )}
        </div>

        {/* Quick View Floating Affordance on Desktop Hover */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onViewDetails(product);
          }}
          className="absolute bottom-3 right-3 p-2 bg-white/95 hover:bg-white text-[#292524] rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
          title="Quick View Details"
          aria-label={`View details of ${product.name}`}
        >
          <Eye className="w-4 h-4" />
        </button>
      </div>

      {/* Card Content & Details */}
      <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between">
        <div>
          {/* Category & Rating Row (Clean unboxed metadata) */}
          <div className="flex items-center justify-between text-xs text-[#78716C] mb-1.5">
            <span className="uppercase tracking-wider font-semibold text-[#991B1B]">
              {product.category}
            </span>
            <div className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span className="font-semibold text-[#1C1917] tabular-nums">
                {product.rating}
              </span>
              <span>({product.reviewCount})</span>
            </div>
          </div>

          {/* Product Title */}
          <h3 className="font-serif text-base sm:text-lg font-bold text-[#1C1917] group-hover:text-[#991B1B] transition-colors line-clamp-1">
            {product.name}
          </h3>

          {product.marathiName && (
            <div className="text-xs text-[#78716C] font-serif mb-1">
              {product.marathiName}
            </div>
          )}

          {/* Short Description */}
          <p className="text-xs text-[#57534E] line-clamp-2 mt-1 leading-relaxed mb-4">
            {product.description}
          </p>
        </div>

        {/* Pack Size Selector with dynamic price updates */}
        <div className="pt-3 border-t border-[#F2EDE4]">
          <div className="flex items-center justify-between text-[11px] text-[#78716C] mb-1.5">
            <span>Select Pack Size:</span>
            <span className={currentOption.inStock ? 'text-emerald-700 font-medium' : 'text-rose-600 font-medium'}>
              {currentOption.inStock ? 'In Stock' : 'Out of Stock'}
            </span>
          </div>

          <div
            className="flex flex-wrap gap-1.5 mb-3"
            onClick={(e) => e.stopPropagation()}
          >
            {product.packSizes.map((opt, idx) => {
              const active = idx === selectedSizeIndex;
              return (
                <button
                  key={opt.size}
                  onClick={() => setSelectedSizeIndex(idx)}
                  className={`px-2.5 py-1 text-xs font-medium rounded transition-all ${
                    active
                      ? 'bg-[#991B1B] text-white shadow-xs font-semibold'
                      : 'bg-[#F5EFE6] text-[#44403C] hover:bg-[#EAE2D5]'
                  }`}
                >
                  {opt.size}
                </button>
              );
            })}
          </div>

          {/* Price and Add to Bag Bar */}
          <div className="flex items-center justify-between gap-2 mt-2">
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="font-serif text-lg sm:text-xl font-bold text-[#1C1917] tabular-nums">
                  ₹{currentOption.price}
                </span>
                {currentOption.originalPrice && (
                  <span className="text-xs text-[#A8A29E] line-through tabular-nums">
                    ₹{currentOption.originalPrice}
                  </span>
                )}
              </div>
              <div className="text-[10px] text-[#78716C]">Inc. of all taxes</div>
            </div>

            <button
              onClick={handleAdd}
              disabled={!currentOption.inStock}
              className={`flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                !currentOption.inStock
                  ? 'bg-stone-200 text-stone-500 cursor-not-allowed'
                  : addedAnimation
                  ? 'bg-emerald-700 text-white'
                  : 'bg-[#991B1B] hover:bg-[#7F1D1D] active:scale-95 text-[#FAF7F2]'
              }`}
              title="Add to shopping bag"
            >
              {addedAnimation ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Added!</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>{currentOption.inStock ? 'Add to Cart' : 'Sold Out'}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
