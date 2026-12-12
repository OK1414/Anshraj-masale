'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Product } from '@/types/ecommerce';
import {
  X,
  Star,
  ShoppingBag,
  Check,
  ShieldCheck,
  Clock,
  Sparkles,
  Utensils,
  AlertCircle,
  Share2,
} from 'lucide-react';

interface ProductDetailModalProps {
  product: Product | null;
  allProducts: Product[];
  onClose: () => void;
  onAddToCart: (product: Product, size: string, price: number, quantity: number) => void;
  onSelectProduct: (product: Product) => void;
}

export function ProductDetailModal({
  product,
  allProducts,
  onClose,
  onAddToCart,
  onSelectProduct,
}: ProductDetailModalProps) {
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(0);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [activeTab, setActiveTab] = useState<'details' | 'ingredients' | 'reviews'>('details');

  // Customer reviews for this product
  const [newReviewAuthor, setNewReviewAuthor] = useState('');
  const [newReviewComment, setNewReviewComment] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  if (!product) return null;

  const currentOption = product.packSizes[selectedSizeIndex] || product.packSizes[0];
  const related = allProducts
    .filter((p) => p.id !== product.id && (p.categorySlug === product.categorySlug || p.isBestseller))
    .slice(0, 3);

  const handleAdd = () => {
    if (!currentOption.inStock) return;
    onAddToCart(product, currentOption.size, currentOption.price, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewAuthor.trim() || !newReviewComment.trim()) return;
    setReviewSubmitted(true);
    setTimeout(() => {
      setNewReviewAuthor('');
      setNewReviewComment('');
      setReviewSubmitted(false);
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl border border-[#EBE4D8] overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Sticky Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#EBE4D8] bg-[#FAF7F2]">
          <div className="flex items-center gap-2">
            <span className="text-xs uppercase font-bold tracking-wider text-[#991B1B]">
              {product.category}
            </span>
            <span className="text-[#A8A29E]">·</span>
            <span className="text-xs text-[#57534E]">{product.origin}</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-[#78716C] hover:text-[#1C1917] hover:bg-[#EAE2D5] transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto p-6 md:p-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Left: Gallery & Photography */}
            <div className="md:col-span-6 space-y-3">
              {(() => {
                const currentImg = selectedImage || product.image;
                const isJar =
                  currentImg.includes('lonche') ||
                  currentImg.includes('chutney') ||
                  currentImg.includes('ansh_') ||
                  currentImg.includes('regenerated') ||
                  currentImg.includes('kolhapuri_masala');
                return (
                  <div
                    className={`relative aspect-[4/3] rounded-xl overflow-hidden border border-[#EBE4D8] shadow-sm transition-all duration-300 group ${
                      isJar ? 'bg-white' : 'bg-[#FAF7F2]'
                    }`}
                  >
                    <Image
                      src={currentImg}
                      alt={product.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className={`${
                        isJar ? 'object-contain p-5 sm:p-6' : 'object-cover'
                      } transition-transform duration-500 group-hover:scale-105`}
                      referrerPolicy="no-referrer"
                    />
                  </div>
                );
              })()}

              {/* Gallery Thumbnails */}
              {product.galleryImages.length > 1 && (
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {product.galleryImages.map((img, i) => {
                    const isThumbJar =
                      img.includes('lonche') ||
                      img.includes('chutney') ||
                      img.includes('ansh_') ||
                      img.includes('regenerated') ||
                      img.includes('kolhapuri_masala');
                    return (
                      <button
                        key={i}
                        onClick={() => setSelectedImage(img)}
                        className={`relative w-16 h-16 rounded-lg overflow-hidden shrink-0 border-2 transition-all ${
                          (selectedImage || product.image) === img
                            ? 'border-[#991B1B] shadow-xs ring-1 ring-[#991B1B]'
                            : 'border-transparent opacity-70 hover:opacity-100'
                        } ${isThumbJar ? 'bg-white' : 'bg-[#FAF7F2]'}`}
                      >
                        <Image
                          src={img}
                          alt={`Thumbnail ${i + 1}`}
                          fill
                          className={isThumbJar ? 'object-contain p-1' : 'object-cover'}
                          referrerPolicy="no-referrer"
                        />
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Quality & Food Safety Seals */}
              <div className="p-3.5 bg-[#FAF7F2] rounded-xl border border-[#EBE4D8] text-xs space-y-1.5 text-[#57534E]">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span><strong>FSSAI Lic. No:</strong> {product.fssaiNumber}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-amber-700 shrink-0" />
                  <span><strong>Shelf Life:</strong> {product.shelfLife}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#991B1B] shrink-0" />
                  <span><strong>Heat Level:</strong> {product.spiceLevel}</span>
                </div>
              </div>
            </div>

            {/* Right: Contiguous Purchase Module */}
            <div className="md:col-span-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex items-center gap-1 text-amber-500">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    <span className="font-bold text-[#1C1917] text-sm tabular-nums">
                      {product.rating}
                    </span>
                  </div>
                  <span className="text-xs text-[#78716C]">
                    ({product.reviewCount} customer ratings)
                  </span>
                </div>

                <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#1C1917] tracking-tight">
                  {product.name}
                </h1>
                {product.marathiName && (
                  <div className="text-sm text-[#991B1B] font-serif mt-0.5 font-medium">
                    {product.marathiName}
                  </div>
                )}

                <p className="text-xs sm:text-sm text-[#57534E] mt-3 leading-relaxed">
                  {product.tagline}
                </p>

                {/* Price Display */}
                <div className="flex items-baseline gap-3 my-4 p-3 bg-[#FAF7F2] rounded-lg border border-[#EBE4D8]">
                  <span className="font-serif text-3xl font-bold text-[#1C1917] tabular-nums">
                    ₹{currentOption.price}
                  </span>
                  {currentOption.originalPrice && (
                    <span className="text-sm text-[#A8A29E] line-through tabular-nums">
                      ₹{currentOption.originalPrice}
                    </span>
                  )}
                  <span className="text-xs font-semibold text-emerald-700 ml-auto">
                    {currentOption.inStock ? 'Ready to Dispatch' : 'Temporarily Unavailable'}
                  </span>
                </div>

                {/* Pack Size Selection */}
                <div className="mb-5">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#44403C] mb-2">
                    Available Pack Sizes:
                  </div>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                    {product.packSizes.map((opt, i) => (
                      <button
                        key={opt.size}
                        onClick={() => setSelectedSizeIndex(i)}
                        className={`py-2 px-3 text-xs font-semibold rounded-lg border transition-all text-center ${
                          selectedSizeIndex === i
                            ? 'bg-[#991B1B] text-white border-[#991B1B] shadow-xs'
                            : 'bg-white text-[#292524] border-[#D7CCC8] hover:border-[#991B1B]'
                        }`}
                      >
                        <div>{opt.size}</div>
                        <div className="text-[10px] font-normal opacity-90">₹{opt.price}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quantity Stepper */}
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#44403C]">
                    Quantity:
                  </span>
                  <div className="flex items-center border border-[#D7CCC8] rounded-lg bg-white overflow-hidden">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-3 py-1.5 text-base font-bold text-[#44403C] hover:bg-[#FAF7F2] transition-colors"
                      disabled={quantity <= 1}
                    >
                      −
                    </button>
                    <span className="px-4 py-1.5 font-mono text-sm font-bold text-[#1C1917] tabular-nums">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-3 py-1.5 text-base font-bold text-[#44403C] hover:bg-[#FAF7F2] transition-colors"
                    >
                      +
                    </button>
                  </div>
                  <span className="text-xs text-[#78716C]">
                    Total: <strong className="text-[#1C1917]">₹{currentOption.price * quantity}</strong>
                  </span>
                </div>
              </div>

              {/* Buy Actions */}
              <div className="space-y-2 pt-4 border-t border-[#EBE4D8]">
                <button
                  onClick={handleAdd}
                  disabled={!currentOption.inStock}
                  className={`w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-bold text-sm shadow-md transition-all ${
                    !currentOption.inStock
                      ? 'bg-stone-200 text-stone-500 cursor-not-allowed'
                      : added
                      ? 'bg-emerald-700 text-white'
                      : 'bg-[#991B1B] hover:bg-[#7F1D1D] active:scale-[0.99] text-[#FAF7F2]'
                  }`}
                >
                  {added ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Added to Bag!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span>Add to Shopping Bag (₹{currentOption.price * quantity})</span>
                    </>
                  )}
                </button>
                <div className="text-[11px] text-center text-[#78716C]">
                  Free standard delivery across India on orders over ₹499
                </div>
              </div>
            </div>
          </div>

          {/* Deep Tabs: Description, Ingredients & Allergen, Customer Reviews */}
          <div className="pt-6 border-t border-[#EBE4D8]">
            <div className="flex items-center gap-4 border-b border-[#EBE4D8] pb-2 text-sm font-semibold">
              <button
                onClick={() => setActiveTab('details')}
                className={`pb-2 border-b-2 transition-colors ${
                  activeTab === 'details'
                    ? 'border-[#991B1B] text-[#991B1B]'
                    : 'border-transparent text-[#78716C] hover:text-[#1C1917]'
                }`}
              >
                Culinary Story & Usage
              </button>
              <button
                onClick={() => setActiveTab('ingredients')}
                className={`pb-2 border-b-2 transition-colors ${
                  activeTab === 'ingredients'
                    ? 'border-[#991B1B] text-[#991B1B]'
                    : 'border-transparent text-[#78716C] hover:text-[#1C1917]'
                }`}
              >
                Ingredients & Food Label
              </button>
              <button
                onClick={() => setActiveTab('reviews')}
                className={`pb-2 border-b-2 transition-colors ${
                  activeTab === 'reviews'
                    ? 'border-[#991B1B] text-[#991B1B]'
                    : 'border-transparent text-[#78716C] hover:text-[#1C1917]'
                }`}
              >
                Customer Reviews ({product.reviewCount})
              </button>
            </div>

            <div className="pt-4 text-xs sm:text-sm text-[#44403C] leading-relaxed">
              {activeTab === 'details' && (
                <div className="space-y-4">
                  <p>{product.longDescription}</p>

                  <div>
                    <h4 className="font-bold text-[#1C1917] mb-2 flex items-center gap-1.5">
                      <Utensils className="w-4 h-4 text-[#991B1B]" />
                      <span>Best Paired With / Used For:</span>
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {product.bestUsedFor.map((item, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 bg-[#FAF7F2] border border-[#EBE4D8] text-xs font-medium rounded text-[#44403C]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="p-3.5 bg-amber-50/80 rounded-lg border border-amber-200/70 text-xs text-amber-900">
                    <strong>Storage Instructions:</strong> {product.storageInstructions}
                  </div>
                </div>
              )}

              {activeTab === 'ingredients' && (
                <div className="space-y-4">
                  <div>
                    <h4 className="font-bold text-[#1C1917] mb-2">
                      Whole & Powdered Ingredients:
                    </h4>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {product.ingredients.map((ing, idx) => (
                        <div
                          key={idx}
                          className="p-2 bg-[#FAF7F2] rounded border border-[#EBE4D8] text-xs flex items-center gap-1.5"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#991B1B]" />
                          <span>{ing}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {product.allergenInfo && (
                    <div className="flex items-start gap-2 p-3 bg-red-50 text-red-900 border border-red-200 rounded-lg text-xs">
                      <AlertCircle className="w-4 h-4 shrink-0 text-red-600 mt-0.5" />
                      <div>
                        <strong>Allergen Notice:</strong> {product.allergenInfo}
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-2">
                    <div className="p-3 border border-[#EBE4D8] rounded-lg">
                      <div className="text-[#78716C]">Manufacturing Standard</div>
                      <div className="font-bold text-[#1C1917]">Traditional Stone Pulverising & Iron Kadhai Roast</div>
                    </div>
                    <div className="p-3 border border-[#EBE4D8] rounded-lg">
                      <div className="text-[#78716C]">Preservatives / Additives</div>
                      <div className="font-bold text-emerald-800">Zero Artificial Chemicals, Zero Added Colors</div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'reviews' && (
                <div className="space-y-6">
                  {/* Write a review form */}
                  <form onSubmit={handleReviewSubmit} className="p-4 bg-[#FAF7F2] rounded-xl border border-[#EBE4D8] space-y-3">
                    <div className="font-bold text-[#1C1917] text-sm">Leave a Customer Review</div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] text-[#78716C] mb-1 font-medium">Your Name</label>
                        <input
                          type="text"
                          required
                          value={newReviewAuthor}
                          onChange={(e) => setNewReviewAuthor(e.target.value)}
                          placeholder="e.g. Radhika Joshi"
                          className="w-full text-xs p-2 rounded border border-[#D7CCC8] bg-white focus:outline-none focus:border-[#991B1B]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-[#78716C] mb-1 font-medium">Rating</label>
                        <select
                          value={newReviewRating}
                          onChange={(e) => setNewReviewRating(Number(e.target.value))}
                          className="w-full text-xs p-2 rounded border border-[#D7CCC8] bg-white focus:outline-none focus:border-[#991B1B]"
                        >
                          <option value={5}>★★★★★ (5 Stars - Exceptional)</option>
                          <option value={4}>★★★★☆ (4 Stars - Very Good)</option>
                          <option value={3}>★★★☆☆ (3 Stars - Average)</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-[11px] text-[#78716C] mb-1 font-medium">Your Experience</label>
                      <textarea
                        required
                        rows={2}
                        value={newReviewComment}
                        onChange={(e) => setNewReviewComment(e.target.value)}
                        placeholder="Tell us about the aroma, color, and which dish you prepared with this spice..."
                        className="w-full text-xs p-2 rounded border border-[#D7CCC8] bg-white focus:outline-none focus:border-[#991B1B]"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-[#991B1B] text-white rounded text-xs font-semibold hover:bg-[#7F1D1D] transition-colors"
                    >
                      {reviewSubmitted ? 'Thank you! Review Recorded' : 'Submit Review'}
                    </button>
                  </form>

                  {/* Sample verified customer feedback */}
                  <div className="space-y-3">
                    <div className="p-3.5 bg-white border border-[#EBE4D8] rounded-xl space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-[#1C1917]">Pratibha Shinde</span>
                        <span className="text-[11px] text-[#78716C]">Verified Buyer · Pune</span>
                      </div>
                      <div className="flex items-center gap-1 text-amber-500 text-xs">
                        ★★★★★
                      </div>
                      <p className="text-xs text-[#57534E]">
                        “Reminds me exactly of the masala prepared at my native home in Kolhapur. The color is deep and the aroma when you open the foil pack is breathtaking.”
                      </p>
                    </div>

                    <div className="p-3.5 bg-white border border-[#EBE4D8] rounded-xl space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-[#1C1917]">Naveen Sharma</span>
                        <span className="text-[11px] text-[#78716C]">Verified Buyer · Mumbai</span>
                      </div>
                      <div className="flex items-center gap-1 text-amber-500 text-xs">
                        ★★★★★
                      </div>
                      <p className="text-xs text-[#57534E]">
                        &ldquo;Top quality. Fast shipping. We switched our whole house masala supply to Parampara and haven&apos;t looked back.&rdquo;
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Related Products */}
          {related.length > 0 && (
            <div className="pt-6 border-t border-[#EBE4D8]">
              <div className="text-xs font-bold uppercase tracking-wider text-[#991B1B] mb-3">
                You May Also Like
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {related.map((rel) => (
                  <div
                    key={rel.id}
                    onClick={() => onSelectProduct(rel)}
                    className="cursor-pointer p-3 rounded-lg border border-[#EBE4D8] hover:border-[#991B1B] bg-white transition-all flex items-center gap-3"
                  >
                    <div className="relative w-12 h-12 rounded overflow-hidden bg-[#FAF7F2] shrink-0">
                      <Image
                        src={rel.image}
                        alt={rel.name}
                        fill
                        className="object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="overflow-hidden">
                      <div className="text-xs font-bold text-[#1C1917] truncate">{rel.name}</div>
                      <div className="text-xs text-[#991B1B] font-bold">
                        ₹{rel.packSizes[0]?.price}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
