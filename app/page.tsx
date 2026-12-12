'use client';

import React, { useState, useEffect, useMemo } from 'react';
import {
  INITIAL_PRODUCTS,
  INITIAL_CATEGORIES,
  BUSINESS_INFO,
} from '@/data/spicesData';
import { Product, CategoryInfo, CartItem, CouponCode, OrderDetails } from '@/types/ecommerce';

import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { TrustBenefits } from '@/components/TrustBenefits';
import { CategoryGrid } from '@/components/CategoryGrid';
import { MarathiHeritageSection } from '@/components/MarathiHeritageSection';
import { ProductCard } from '@/components/ProductCard';
import { ProductDetailModal } from '@/components/ProductDetailModal';
import { CartDrawer } from '@/components/CartDrawer';
import { CheckoutModal } from '@/components/CheckoutModal';
import { OrderSuccessModal } from '@/components/OrderSuccessModal';
import { AboutSection } from '@/components/AboutSection';
import { WhyChooseUs } from '@/components/WhyChooseUs';
import { TestimonialsSection } from '@/components/TestimonialsSection';
import { RecipesSection } from '@/components/RecipesSection';
import { OffersBanner } from '@/components/OffersBanner';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';
import { SearchModal } from '@/components/SearchModal';
import { OwnerProductManagerModal } from '@/components/OwnerProductManagerModal';
import { FssaiCertificateModal } from '@/components/FssaiCertificateModal';
import { CustomerAccountModal } from '@/components/CustomerAccountModal';
import { Filter, SlidersHorizontal, ArrowRight, Sparkles } from 'lucide-react';

export default function Home() {
  // State for products and categories (persisted in localStorage)
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [categories, setCategories] = useState<CategoryInfo[]>(INITIAL_CATEGORIES);

  // Cart state
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [appliedCoupon, setAppliedCoupon] = useState<CouponCode | null>(null);

  // Modals & Navigation
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [lastOrder, setLastOrder] = useState<OrderDetails | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isManagerOpen, setIsManagerOpen] = useState(false);
  const [isFssaiModalOpen, setIsFssaiModalOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);

  // Filtering & Category selection
  const [selectedCategorySlug, setSelectedCategorySlug] = useState<string>('all');
  const [filterSpiceLevel, setFilterSpiceLevel] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'rating'>('featured');

  // Hydrate from localStorage once mounted
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const savedProducts =
          localStorage.getItem('anshraj_products_v5') ||
          localStorage.getItem('anshraj_products_v4') ||
          localStorage.getItem('anshraj_products_v3') ||
          localStorage.getItem('anshraj_products_v2');
        if (savedProducts) {
          const parsed: Product[] = JSON.parse(savedProducts);
          const synchronized = parsed.map((p) => {
            const initial = INITIAL_PRODUCTS.find((ip) => ip.id === p.id);
            if (initial) {
              return {
                ...p,
                image: initial.image,
                galleryImages: initial.galleryImages,
              };
            }
            return p;
          });
          setProducts(synchronized);
        }
        const savedCategories = localStorage.getItem('anshraj_categories_v2');
        if (savedCategories) {
          setCategories(JSON.parse(savedCategories));
        }
        const savedCart = localStorage.getItem('anshraj_cart_v2');
        if (savedCart) {
          setCartItems(JSON.parse(savedCart));
        }
      } catch (e) {
        console.error('Storage hydration error', e);
      }
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  // Sync cart changes to localStorage
  const updateCart = (newItems: CartItem[]) => {
    setCartItems(newItems);
    try {
      localStorage.setItem('anshraj_cart_v2', JSON.stringify(newItems));
    } catch (e) {
      console.error('Cart sync error', e);
    }
  };

  // Sync products changes to localStorage
  const handleUpdateProducts = (newProducts: Product[]) => {
    setProducts(newProducts);
    try {
      localStorage.setItem('anshraj_products_v5', JSON.stringify(newProducts));
    } catch (e) {
      console.error('Products sync error', e);
    }
  };

  // Sync categories changes to localStorage
  const handleUpdateCategories = (newCategories: CategoryInfo[]) => {
    setCategories(newCategories);
    try {
      localStorage.setItem('anshraj_categories_v2', JSON.stringify(newCategories));
    } catch (e) {
      console.error('Categories sync error', e);
    }
  };

  const handleResetDefaults = () => {
    setProducts(INITIAL_PRODUCTS);
    setCategories(INITIAL_CATEGORIES);
    localStorage.removeItem('anshraj_products_v5');
    localStorage.removeItem('anshraj_products_v4');
    localStorage.removeItem('anshraj_products_v3');
    localStorage.removeItem('anshraj_products_v2');
    localStorage.removeItem('anshraj_categories_v2');
  };

  // Cart operations
  const handleAddToCart = (
    product: Product,
    size: string,
    price: number,
    quantity: number = 1
  ) => {
    const existingIndex = cartItems.findIndex(
      (item) => item.productId === product.id && item.selectedSize === size
    );

    let updated: CartItem[];
    if (existingIndex > -1) {
      updated = [...cartItems];
      updated[existingIndex].quantity += quantity;
    } else {
      updated = [
        ...cartItems,
        {
          productId: product.id,
          productName: product.name,
          image: product.image,
          selectedSize: size,
          price: price,
          quantity: quantity,
        },
      ];
    }
    updateCart(updated);
  };

  const handleUpdateCartQuantity = (productId: string, size: string, delta: number) => {
    const updated = cartItems
      .map((item) => {
        if (item.productId === productId && item.selectedSize === size) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : null;
        }
        return item;
      })
      .filter(Boolean) as CartItem[];
    updateCart(updated);
  };

  const handleRemoveCartItem = (productId: string, size: string) => {
    const updated = cartItems.filter(
      (item) => !(item.productId === productId && item.selectedSize === size)
    );
    updateCart(updated);
  };

  const handleOrderSuccess = (order: OrderDetails) => {
    setIsCheckoutOpen(false);
    setLastOrder(order);
    updateCart([]);
    setAppliedCoupon(null);
  };

  // Smooth scroll helper
  const navigateToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Filtered & Sorted products computation
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        if (selectedCategorySlug !== 'all' && p.categorySlug !== selectedCategorySlug) {
          return false;
        }
        if (filterSpiceLevel !== 'all' && p.spiceLevel !== filterSpiceLevel) {
          return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') {
          return (a.packSizes[0]?.price || 0) - (b.packSizes[0]?.price || 0);
        }
        if (sortBy === 'price-high') {
          return (b.packSizes[0]?.price || 0) - (a.packSizes[0]?.price || 0);
        }
        if (sortBy === 'rating') {
          return b.rating - a.rating;
        }
        // Default: featured/bestseller first
        return (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0);
      });
  }, [products, selectedCategorySlug, filterSpiceLevel, sortBy]);

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#292524]">
      {/* 1. Navigation Bar */}
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenAccount={() => setIsAccountOpen(true)}
        onSelectCategory={(slug) => {
          setSelectedCategorySlug(slug);
          navigateToSection('products');
        }}
        onOpenManager={() => setIsManagerOpen(true)}
        onNavigateSection={navigateToSection}
        onOpenFssai={() => setIsFssaiModalOpen(true)}
      />

      {/* 2. Homepage Hero Section */}
      <div id="hero">
        <Hero
          onShopClick={() => {
            setSelectedCategorySlug('all');
            navigateToSection('products');
          }}
          onStoryClick={() => navigateToSection('about')}
        />
      </div>

      {/* 3. Trust and Benefits Section */}
      <TrustBenefits />

      {/* 4. Marathi Heritage Highlights (अस्सल महाराष्ट्रीयन परंपरेचे खास पैलू) */}
      <MarathiHeritageSection />

      {/* 5. Product Categories Section */}
      <CategoryGrid
        categories={categories}
        selectedCategorySlug={selectedCategorySlug}
        onSelectCategory={(slug) => {
          setSelectedCategorySlug(slug);
          navigateToSection('products');
        }}
      />

      {/* 5. Bestselling & Catalog Products Section */}
      <section className="py-16 md:py-24 bg-white border-b border-[#EBE4D8]" id="products">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <div className="text-xs uppercase font-bold tracking-wider text-[#991B1B] mb-1">
                Authentic Spices & Homemade Blends
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1C1917] tracking-tight">
                {selectedCategorySlug === 'all'
                  ? 'Bestselling Spices & Powders'
                  : categories.find((c) => c.slug === selectedCategorySlug)?.name || 'Spices'}
              </h2>
            </div>
            <p className="text-sm text-[#78716C] max-w-md">
              Freshly ground in weekly small batches. Select your preferred pack size (50g, 100g, 250g, 500g, 1kg) for fresh delivery.
            </p>
          </div>

          {/* Filter Bar & Sorting Row */}
          <div className="p-3.5 bg-[#FAF7F2] rounded-xl border border-[#EBE4D8] mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Category Segmented Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
              <button
                onClick={() => setSelectedCategorySlug('all')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  selectedCategorySlug === 'all'
                    ? 'bg-[#991B1B] text-white shadow-xs'
                    : 'bg-white text-[#44403C] hover:bg-[#EAE2D5] border border-[#D7CCC8]'
                }`}
              >
                All Spices ({products.length})
              </button>
              {categories.slice(0, 6).map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategorySlug(cat.slug)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    selectedCategorySlug === cat.slug
                      ? 'bg-[#991B1B] text-white shadow-xs'
                      : 'bg-white text-[#44403C] hover:bg-[#EAE2D5] border border-[#D7CCC8]'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            {/* Filter by Spice Heat & Sort */}
            <div className="flex items-center gap-3 w-full md:w-auto justify-end text-xs">
              <div className="flex items-center gap-1.5">
                <span className="text-[#78716C] hidden sm:inline">Heat:</span>
                <select
                  value={filterSpiceLevel}
                  onChange={(e) => setFilterSpiceLevel(e.target.value)}
                  className="p-1.5 rounded-lg border border-[#D7CCC8] bg-white text-xs text-[#292524] focus:outline-none"
                >
                  <option value="all">All Heat Levels</option>
                  <option value="Mild">Mild</option>
                  <option value="Medium">Medium</option>
                  <option value="Spicy">Spicy</option>
                  <option value="Fiery">Fiery</option>
                  <option value="Aromatic">Aromatic</option>
                </select>
              </div>

              <div className="flex items-center gap-1.5">
                <span className="text-[#78716C] hidden sm:inline">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="p-1.5 rounded-lg border border-[#D7CCC8] bg-white text-xs text-[#292524] focus:outline-none"
                >
                  <option value="featured">Featured / Bestseller</option>
                  <option value="rating">Highest Rated</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>

          {/* Responsive 4-Column Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="p-12 text-center bg-[#FAF7F2] rounded-2xl border border-[#EBE4D8] space-y-3">
              <p className="text-sm font-bold text-[#1C1917]">
                No spices found in this category or heat level.
              </p>
              <button
                onClick={() => {
                  setSelectedCategorySlug('all');
                  setFilterSpiceLevel('all');
                }}
                className="px-4 py-2 bg-[#991B1B] text-white text-xs font-semibold rounded-lg"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map((prod) => (
                <ProductCard
                  key={prod.id}
                  product={prod}
                  onAddToCart={handleAddToCart}
                  onViewDetails={setSelectedProduct}
                />
              ))}
            </div>
          )}

          {/* Quick View All trigger if category filtered */}
          {selectedCategorySlug !== 'all' && (
            <div className="mt-10 text-center">
              <button
                onClick={() => setSelectedCategorySlug('all')}
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#FAF7F2] hover:bg-[#EFEAE2] border border-[#D7CCC8] text-xs font-bold rounded-lg text-[#1C1917] transition-colors"
              >
                <span>View All {products.length} Products</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 6. Promotional Offers Banner & Newsletter */}
      <OffersBanner />

      {/* 7. About Us Section */}
      <AboutSection onOpenFssai={() => setIsFssaiModalOpen(true)} />

      {/* 8. Our Story / Why Choose Us */}
      <WhyChooseUs />

      {/* 9. Traditional Recipes & Cooking Blog */}
      <RecipesSection
        allProducts={products}
        onAddToCart={handleAddToCart}
      />

      {/* 10. Customer Testimonials */}
      <TestimonialsSection />

      {/* 11. Contact & Customer Support */}
      <ContactSection onOpenFssai={() => setIsFssaiModalOpen(true)} />

      {/* 12. Footer */}
      <Footer
        onSelectCategory={(slug) => {
          setSelectedCategorySlug(slug);
          navigateToSection('products');
        }}
        onNavigateSection={navigateToSection}
        onOpenFssai={() => setIsFssaiModalOpen(true)}
      />

      {/* Modals and Drawers */}
      <ProductDetailModal
        key={selectedProduct?.id || 'none'}
        product={selectedProduct}
        allProducts={products}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        onSelectProduct={setSelectedProduct}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        appliedCoupon={appliedCoupon}
        onApplyCoupon={setAppliedCoupon}
        onProceedToCheckout={() => setIsCheckoutOpen(true)}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cartItems}
        appliedCoupon={appliedCoupon}
        onOrderSuccess={handleOrderSuccess}
      />

      <OrderSuccessModal
        order={lastOrder}
        onClose={() => setLastOrder(null)}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        products={products}
        onSelectProduct={setSelectedProduct}
      />

      <OwnerProductManagerModal
        isOpen={isManagerOpen}
        onClose={() => setIsManagerOpen(false)}
        products={products}
        categories={categories}
        onUpdateProducts={handleUpdateProducts}
        onUpdateCategories={handleUpdateCategories}
        onResetDefaults={handleResetDefaults}
      />

      <FssaiCertificateModal
        isOpen={isFssaiModalOpen}
        onClose={() => setIsFssaiModalOpen(false)}
      />

      <CustomerAccountModal
        isOpen={isAccountOpen}
        onClose={() => setIsAccountOpen(false)}
      />
    </div>
  );
}
