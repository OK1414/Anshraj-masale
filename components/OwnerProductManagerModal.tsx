'use client';

import React, { useState } from 'react';
import { Product, CategoryInfo } from '@/types/ecommerce';
import {
  X,
  Plus,
  Trash2,
  Edit2,
  Save,
  RotateCcw,
  Sparkles,
  Settings2,
  Layers,
  Code2,
  Check,
  CheckCircle2,
  HelpCircle,
} from 'lucide-react';

interface OwnerProductManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  categories: CategoryInfo[];
  onUpdateProducts: (newProducts: Product[]) => void;
  onUpdateCategories: (newCategories: CategoryInfo[]) => void;
  onResetDefaults: () => void;
}

export function OwnerProductManagerModal({
  isOpen,
  onClose,
  products,
  categories,
  onUpdateProducts,
  onUpdateCategories,
  onResetDefaults,
}: OwnerProductManagerModalProps) {
  const [tab, setTab] = useState<'products' | 'categories' | 'integrations'>('products');
  const [editingProductId, setEditingProductId] = useState<string | null>(null);

  // New product form state
  const [newProdName, setNewProdName] = useState('');
  const [newProdMarathi, setNewProdMarathi] = useState('');
  const [newProdCategory, setNewProdCategory] = useState(categories[0]?.name || 'Goda Masala');
  const [newProdPrice, setNewProdPrice] = useState(99);
  const [newProdSize, setNewProdSize] = useState('100g');
  const [newProdDesc, setNewProdDesc] = useState('');
  const [newProdTagline, setNewProdTagline] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  // Category management state
  const [newCatName, setNewCatName] = useState('');
  const [newCatDesc, setNewCatDesc] = useState('');

  if (!isOpen) return null;

  const handleToggleStock = (productId: string, sizeIdx: number) => {
    const updated = products.map((p) => {
      if (p.id !== productId) return p;
      const newSizes = [...p.packSizes];
      newSizes[sizeIdx] = {
        ...newSizes[sizeIdx],
        inStock: !newSizes[sizeIdx].inStock,
      };
      return { ...p, packSizes: newSizes };
    });
    onUpdateProducts(updated);
  };

  const handleUpdatePrice = (productId: string, sizeIdx: number, newPrice: number) => {
    const updated = products.map((p) => {
      if (p.id !== productId) return p;
      const newSizes = [...p.packSizes];
      newSizes[sizeIdx] = {
        ...newSizes[sizeIdx],
        price: newPrice,
      };
      return { ...p, packSizes: newSizes };
    });
    onUpdateProducts(updated);
  };

  const handleDeleteProduct = (productId: string) => {
    if (confirm('Are you sure you want to remove this product from the catalog?')) {
      onUpdateProducts(products.filter((p) => p.id !== productId));
    }
  };

  const handleAddNewProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName.trim()) return;

    const catObj = categories.find((c) => c.name === newProdCategory) || categories[0];
    const newProduct: Product = {
      id: `prod-custom-${Date.now()}`,
      name: newProdName,
      marathiName: newProdMarathi,
      tagline: newProdTagline || 'Fresh stone-ground blend with authentic regional flavor',
      category: catObj.name,
      categorySlug: catObj.slug,
      description: newProdDesc || 'Crafted with premium selected spices and roasted to perfection.',
      longDescription: newProdDesc || 'Heirloom family recipe made with pure, sun-dried ingredients.',
      image: catObj.image || '/images/hero.jpg',
      galleryImages: [catObj.image || '/images/hero.jpg', '/images/whole_spices.jpg'],
      spiceLevel: 'Medium',
      origin: 'Maharashtra',
      packSizes: [
        { size: newProdSize, price: Number(newProdPrice), inStock: true },
        { size: '250g', price: Math.round(Number(newProdPrice) * 2.3), inStock: true },
        { size: '500g', price: Math.round(Number(newProdPrice) * 4.4), inStock: true },
      ],
      rating: 5.0,
      reviewCount: 1,
      isBestseller: false,
      ingredients: ['Coriander', 'Cumin', 'Red Chilli', 'Turmeric', 'Whole Spices'],
      storageInstructions: 'Store in airtight container away from sunlight.',
      fssaiNumber: '11522036000492',
      bestUsedFor: ['Curries', 'Sabzi', 'Rice Dishes'],
      shelfLife: '12 Months',
    };

    onUpdateProducts([newProduct, ...products]);
    setShowAddForm(false);
    setNewProdName('');
    setNewProdMarathi('');
    setNewProdDesc('');
    setNewProdTagline('');
  };

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    const slug = newCatName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const newCat: CategoryInfo = {
      id: `cat-${Date.now()}`,
      name: newCatName,
      slug,
      description: newCatDesc || 'Handcrafted traditional Indian spice collection.',
      image: '/images/hero.jpg',
      itemCount: 0,
    };
    onUpdateCategories([...categories, newCat]);
    setNewCatName('');
    setNewCatDesc('');
  };

  const handleDeleteCategory = (catId: string) => {
    if (confirm('Delete this category?')) {
      onUpdateCategories(categories.filter((c) => c.id !== catId));
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl border border-[#EBE4D8] overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#EBE4D8] bg-[#FAF7F2] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Settings2 className="w-5 h-5 text-[#991B1B]" />
            <div>
              <h2 className="font-serif text-lg font-bold text-[#1C1917]">
                Store Owner & Catalog Manager
              </h2>
              <p className="text-[11px] text-[#78716C]">
                Edit products, adjust prices in ₹, manage pack sizes, and update categories
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-[#78716C] hover:text-[#1C1917] hover:bg-[#EAE2D5] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Controls */}
        <div className="flex border-b border-[#EBE4D8] px-6 bg-white text-xs font-semibold">
          <button
            onClick={() => setTab('products')}
            className={`py-3 px-4 border-b-2 flex items-center gap-1.5 transition-colors ${
              tab === 'products'
                ? 'border-[#991B1B] text-[#991B1B]'
                : 'border-transparent text-[#78716C] hover:text-[#1C1917]'
            }`}
          >
            <Settings2 className="w-3.5 h-3.5" />
            <span>Manage Products ({products.length})</span>
          </button>
          <button
            onClick={() => setTab('categories')}
            className={`py-3 px-4 border-b-2 flex items-center gap-1.5 transition-colors ${
              tab === 'categories'
                ? 'border-[#991B1B] text-[#991B1B]'
                : 'border-transparent text-[#78716C] hover:text-[#1C1917]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Manage Categories ({categories.length})</span>
          </button>
          <button
            onClick={() => setTab('integrations')}
            className={`py-3 px-4 border-b-2 flex items-center gap-1.5 transition-colors ${
              tab === 'integrations'
                ? 'border-[#991B1B] text-[#991B1B]'
                : 'border-transparent text-[#78716C] hover:text-[#1C1917]'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>Production Setup & Integrations</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="overflow-y-auto p-6 space-y-6 text-xs">
          {tab === 'products' && (
            <div className="space-y-6">
              {/* Controls bar */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  onClick={() => setShowAddForm(!showAddForm)}
                  className="flex items-center gap-1.5 px-3.5 py-2 bg-[#991B1B] text-white rounded-lg font-bold hover:bg-[#7F1D1D] transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>{showAddForm ? 'Cancel Form' : 'Add New Masala Product'}</span>
                </button>

                <button
                  onClick={() => {
                    if (confirm('Reset catalog back to initial traditional spice dataset?')) {
                      onResetDefaults();
                    }
                  }}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-stone-600 hover:text-stone-900 border border-stone-300 rounded-lg hover:bg-stone-50 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Restore Sample Catalog</span>
                </button>
              </div>

              {/* Add Product Form */}
              {showAddForm && (
                <form
                  onSubmit={handleAddNewProduct}
                  className="p-5 bg-[#FAF7F2] rounded-xl border border-[#EBE4D8] space-y-4"
                >
                  <div className="font-serif font-bold text-sm text-[#1C1917]">
                    Create New Product Entry
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[11px] text-[#78716C] mb-1 font-semibold">
                        Product Name (English) *
                      </label>
                      <input
                        type="text"
                        required
                        value={newProdName}
                        onChange={(e) => setNewProdName(e.target.value)}
                        placeholder="e.g. Malvani Chicken Masala"
                        className="w-full text-xs p-2 rounded border border-[#D7CCC8] bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-[#78716C] mb-1 font-semibold">
                        Regional Marathi Name
                      </label>
                      <input
                        type="text"
                        value={newProdMarathi}
                        onChange={(e) => setNewProdMarathi(e.target.value)}
                        placeholder="e.g. मालवणी चिकन मसाला"
                        className="w-full text-xs p-2 rounded border border-[#D7CCC8] bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-[#78716C] mb-1 font-semibold">
                        Category
                      </label>
                      <select
                        value={newProdCategory}
                        onChange={(e) => setNewProdCategory(e.target.value)}
                        className="w-full text-xs p-2 rounded border border-[#D7CCC8] bg-white"
                      >
                        {categories.map((c) => (
                          <option key={c.id} value={c.name}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[11px] text-[#78716C] mb-1 font-semibold">
                        Starting Size
                      </label>
                      <input
                        type="text"
                        value={newProdSize}
                        onChange={(e) => setNewProdSize(e.target.value)}
                        placeholder="100g"
                        className="w-full text-xs p-2 rounded border border-[#D7CCC8] bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-[#78716C] mb-1 font-semibold">
                        Price (in ₹) *
                      </label>
                      <input
                        type="number"
                        required
                        value={newProdPrice}
                        onChange={(e) => setNewProdPrice(Number(e.target.value))}
                        className="w-full text-xs p-2 rounded border border-[#D7CCC8] bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-[#78716C] mb-1 font-semibold">
                        Short Tagline
                      </label>
                      <input
                        type="text"
                        value={newProdTagline}
                        onChange={(e) => setNewProdTagline(e.target.value)}
                        placeholder="Hand-roasted in iron kadhai..."
                        className="w-full text-xs p-2 rounded border border-[#D7CCC8] bg-white"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#991B1B] text-white rounded font-bold hover:bg-[#7F1D1D]"
                  >
                    Save & Publish Product
                  </button>
                </form>
              )}

              {/* Product List Table */}
              <div className="border border-[#EBE4D8] rounded-xl overflow-hidden divide-y divide-[#EBE4D8]">
                {products.map((p) => (
                  <div key={p.id} className="p-4 bg-white hover:bg-[#FAF7F2]/50 transition-colors">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm text-[#1C1917]">{p.name}</span>
                          <span className="text-[10px] uppercase font-bold bg-amber-100 text-[#991B1B] px-1.5 py-0.5 rounded">
                            {p.category}
                          </span>
                        </div>
                        <p className="text-[#78716C] text-[11px] line-clamp-1 mt-0.5">
                          {p.tagline}
                        </p>
                      </div>

                      <button
                        onClick={() => handleDeleteProduct(p.id)}
                        className="text-stone-400 hover:text-rose-600 p-1 self-start sm:self-center"
                        title="Delete product"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Pack sizes and quick price edit */}
                    <div className="mt-3 pt-3 border-t border-[#F2EDE4] flex flex-wrap items-center gap-3">
                      <span className="text-[11px] text-[#78716C] font-semibold">
                        Pack Sizes & Prices (₹):
                      </span>
                      {p.packSizes.map((opt, sIdx) => (
                        <div
                          key={opt.size}
                          className="flex items-center gap-1.5 bg-[#FAF7F2] px-2 py-1 rounded border border-[#EBE4D8]"
                        >
                          <span className="font-medium">{opt.size}:</span>
                          <span className="font-mono text-[#991B1B] font-bold">₹</span>
                          <input
                            type="number"
                            value={opt.price}
                            onChange={(e) =>
                              handleUpdatePrice(p.id, sIdx, Number(e.target.value))
                            }
                            className="w-14 text-xs font-mono font-bold p-0.5 border border-[#D7CCC8] rounded bg-white"
                          />
                          <button
                            type="button"
                            onClick={() => handleToggleStock(p.id, sIdx)}
                            className={`text-[10px] px-1.5 py-0.5 rounded font-bold ml-1 ${
                              opt.inStock
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-rose-100 text-rose-800'
                            }`}
                          >
                            {opt.inStock ? 'In Stock' : 'Sold Out'}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'categories' && (
            <div className="space-y-6">
              {/* Add Category Form */}
              <form
                onSubmit={handleAddCategory}
                className="p-4 bg-[#FAF7F2] rounded-xl border border-[#EBE4D8] space-y-3"
              >
                <div className="font-serif font-bold text-sm text-[#1C1917]">
                  Add New Category Collection
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] text-[#78716C] mb-1 font-semibold">
                      Category Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ready Curry Pastes"
                      value={newCatName}
                      onChange={(e) => setNewCatName(e.target.value)}
                      className="w-full text-xs p-2 rounded border border-[#D7CCC8] bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-[#78716C] mb-1 font-semibold">
                      Short Description
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Traditional wet masala pastes"
                      value={newCatDesc}
                      onChange={(e) => setNewCatDesc(e.target.value)}
                      className="w-full text-xs p-2 rounded border border-[#D7CCC8] bg-white"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#991B1B] text-white rounded font-bold hover:bg-[#7F1D1D]"
                >
                  Create Category
                </button>
              </form>

              {/* Categories list */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {categories.map((c) => (
                  <div
                    key={c.id}
                    className="p-3 bg-white rounded-xl border border-[#EBE4D8] flex items-center justify-between"
                  >
                    <div>
                      <div className="font-bold text-sm text-[#1C1917]">{c.name}</div>
                      <div className="text-[11px] text-[#78716C]">{c.description}</div>
                      <div className="text-[10px] font-mono text-[#991B1B] mt-0.5">
                        Slug: {c.slug}
                      </div>
                    </div>
                    <button
                      onClick={() => handleDeleteCategory(c.id)}
                      className="text-stone-400 hover:text-rose-600 p-1"
                      title="Remove category"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'integrations' && (
            <div className="space-y-4 text-xs text-[#44403C] leading-relaxed">
              <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl space-y-2">
                <div className="font-serif font-bold text-sm text-amber-950 flex items-center gap-1.5">
                  <HelpCircle className="w-4 h-4 text-[#991B1B]" />
                  <span>Production E-Commerce Backend & Payment Setup Instructions</span>
                </div>
                <p>
                  As specified in the technical requirements (Section 8 & 16), here are the exact setup instructions for transitioning this frontend to live payment gateways and inventory databases:
                </p>
              </div>

              <div className="space-y-3">
                <div className="p-4 bg-white border border-[#EBE4D8] rounded-xl space-y-1">
                  <div className="font-bold text-[#1C1917]">
                    1. Razorpay / Cashfree Indian Payment Gateway Integration
                  </div>
                  <p className="text-[#57534E]">
                    To accept live UPI, NetBanking, and credit cards with automatic settlement into your Indian current bank account:
                  </p>
                  <ul className="list-disc pl-4 space-y-1 text-[#57534E] pt-1">
                    <li>Create an account on <code className="bg-stone-100 px-1 py-0.5 rounded">razorpay.com</code> with your business PAN and GSTIN.</li>
                    <li>Add <code className="bg-stone-100 px-1 py-0.5 rounded">RAZORPAY_KEY_ID</code> and <code className="bg-stone-100 px-1 py-0.5 rounded">RAZORPAY_KEY_SECRET</code> to your environment variables.</li>
                    <li>Enable webhook endpoints at <code className="bg-stone-100 px-1 py-0.5 rounded">/api/payment/webhook</code> to verify HMAC SHA256 signatures before marking orders as Paid.</li>
                  </ul>
                </div>

                <div className="p-4 bg-white border border-[#EBE4D8] rounded-xl space-y-1">
                  <div className="font-bold text-[#1C1917]">
                    2. Automated Courier & Shipping Integration (Delhivery / Shiprocket)
                  </div>
                  <p className="text-[#57534E]">
                    To automatically book pickups and generate shipping labels directly from your Pune spice warehouse:
                  </p>
                  <ul className="list-disc pl-4 space-y-1 text-[#57534E] pt-1">
                    <li>Configure Shiprocket or Delhivery B2C API credentials.</li>
                    <li>Hook the post-checkout order handler to generate live AWB tracking numbers automatically.</li>
                  </ul>
                </div>

                <div className="p-4 bg-white border border-[#EBE4D8] rounded-xl space-y-1">
                  <div className="font-bold text-[#1C1917]">
                    3. Database Persistence (PostgreSQL / Cloud SQL / Firebase)
                  </div>
                  <p className="text-[#57534E]">
                    Currently, all customer carts, orders, and product modifications are reliably stored in client-side persistent storage. When deploying a multi-admin cloud database, connect Prisma / Drizzle with PostgreSQL or Firebase Firestore to synchronize stock across multiple retail branches.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#FAF7F2] border-t border-[#EBE4D8] flex items-center justify-between">
          <span className="text-[11px] text-[#78716C]">
            Changes are saved to browser local storage.
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-[#292524] hover:bg-[#1C1917] text-white text-xs font-bold rounded-lg transition-colors"
          >
            Close Manager
          </button>
        </div>
      </div>
    </div>
  );
}
