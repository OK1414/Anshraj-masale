'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, Variants } from 'motion/react';
import {
  ArrowRight,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
} from 'lucide-react';
import { BUSINESS_INFO } from '@/data/spicesData';

interface HeroProps {
  onShopClick: () => void;
  onStoryClick: () => void;
}

interface HeroSlide {
  id: string;
  shortName: string;
  marathiName: string;
  tagline: string;
  image: string;
  fit: 'contain' | 'cover';
  badge: string;
  category: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'kanda-lasun',
    shortName: 'कांदा लसूण मसाला',
    marathiName: 'अंशराज अस्सल कोल्हापुरी कांदा लसूण मसाला',
    tagline: 'करवीर-कोल्हापूरची अस्सल तर्री व झणझणीत चव (500g 3D Pack)',
    image: '/images/kolhapuri_masala_box.jpg',
    fit: 'contain',
    badge: 'Bestseller',
    category: 'Kolhapuri Masala',
  },
  {
    id: 'shengdana-chutney',
    shortName: 'शेंगदाणा चटणी',
    marathiName: 'अंशराज घरगुती शेंगदाणा लसूण चटणी',
    tagline: 'खमंग भाजलेले शेंगदाणे, ताजी लसूण व ब्याडगी मिरची (काचेची बरणी)',
    image: '/images/ansh_shengdana_chutney_jar.jpg',
    fit: 'contain',
    badge: 'Bestseller',
    category: 'Chutneys & Pickles',
  },
  {
    id: 'god-limbu-lonche',
    shortName: 'गोड लिंबू लोणचे',
    marathiName: 'अंशराज घरगुती गोड लिंबू लोणचे',
    tagline: 'रसदार कागदी लिंबे, सेंद्रिय गूळ आणि पाचक सुगंधी मसाले (काचेची बरणी)',
    image: '/images/regenerated_image_1792736983002.png',
    fit: 'contain',
    badge: 'Traditional',
    category: 'Chutneys & Pickles',
  },
  {
    id: 'goda-masala',
    shortName: 'गोडा मसाला',
    marathiName: 'अंशराज पारंपरिक गोडा मसाला',
    tagline: '२४ औषधी सुगंधी मसाल्यांची दगडफूल व खोबऱ्यासोबत भाजणी',
    image: '/images/goda_masala.jpg',
    fit: 'cover',
    badge: 'Heritage',
    category: 'Goda Masala',
  },
  {
    id: 'red-chilli',
    shortName: 'ब्याडगी मिरची पूड',
    marathiName: 'अंशराज शुद्ध ब्याडगी लाल मिरची पावडर',
    tagline: 'नैसर्गिक लालभडक रंग आणि मध्यम तिखटपणा देणारी कोल्ड-ग्राउंड मिरची पूड',
    image: '/images/kolhapuri_masala.jpg',
    fit: 'cover',
    badge: 'Natural Red',
    category: 'Red Chilli Powder',
  },
  {
    id: 'shahi-garam',
    shortName: 'शाही गरम मसाला',
    marathiName: 'अंशराज शाही गरम मसाला व खडे मसाले',
    tagline: 'हिरवी वेलची, जायफळ, जावित्री आणि दालचिनीचा शाही सुगंधी खजिना',
    image: '/images/whole_spices.jpg',
    fit: 'cover',
    badge: 'Aromatic',
    category: 'Garam Masala',
  },
  {
    id: 'spices-heritage',
    shortName: 'हळद व मसाले',
    marathiName: 'अंशराज शुद्ध हळद व अस्सल मसाल्यांची मांडणी',
    tagline: '५.२%+ करक्युमिनयुक्त शुद्ध हळद व अस्सल कोल्हापुरी मसाले',
    image: '/images/hero.jpg',
    fit: 'cover',
    badge: 'Pure Curcumin',
    category: 'Whole Spices & Turmeric',
  },
];

export function Hero({ onShopClick, onStoryClick }: HeroProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-cycle through all product images
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [isPaused]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const currentSlide = HERO_SLIDES[currentIndex];

  // Motion animation variants for staggered entrance
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.08,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF7F2] via-[#F4EFE6] to-[#FAF7F2] border-b border-[#EBE4D8]">
      {/* Subtle animated ambient spice warmth */}
      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.35, 0.5, 0.35],
        }}
        transition={{
          repeat: Infinity,
          duration: 9,
          ease: 'easeInOut',
        }}
        className="absolute -top-24 -left-24 w-96 h-96 bg-amber-400/15 rounded-full blur-3xl pointer-events-none"
      />
      <motion.div
        animate={{
          scale: [1, 1.12, 1],
          opacity: [0.3, 0.45, 0.3],
        }}
        transition={{
          repeat: Infinity,
          duration: 11,
          ease: 'easeInOut',
        }}
        className="absolute -bottom-28 -right-20 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16 lg:py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial, Official Logo, Slogan & Conversion Copy */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col justify-center"
          >
            {/* Slogan Element in Marathi */}
            <motion.div
              variants={itemVariants}
              className="font-serif text-sm sm:text-base font-bold text-[#991B1B] mb-3 tracking-wide flex flex-wrap items-center gap-2"
            >
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#991B1B] text-white font-serif font-black text-xs sm:text-sm tracking-wide shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
                कोल्हापुरी चवीचा वारसा
              </span>
              <span className="text-[#7F1D1D] font-serif font-semibold text-xs sm:text-sm">
                — पारंपरिक चव, घरचा स्वाद व आजीच्या हातचा खरा घमघमाट
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="font-serif text-3xl sm:text-5xl lg:text-[3.4rem] font-bold text-[#1C1917] leading-[1.15] tracking-tight mb-4 text-balance"
            >
              Bring Home the Authentic Taste of India
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg text-[#57534E] leading-relaxed max-w-2xl mb-5"
            >
              Discover traditional spices and flavorful masala blends crafted to bring authentic taste, aroma, and warmth to every meal. Hand-roasted in small batches using sun-dried spices and age-old regional recipes.
            </motion.p>

            {/* Marathi Key Points Strip */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-[#44403C] mb-8 bg-white/70 backdrop-blur-xs p-3 rounded-xl border border-[#EBE4D8] max-w-2xl shadow-xs"
            >
              <span className="flex items-center gap-1.5 text-[#991B1B] font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-[#991B1B]" />
                लोखंडी कढईत मंद भाजणी
              </span>
              <span className="flex items-center gap-1.5 text-[#991B1B] font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-[#991B1B]" />
                दगडी खलबत्त्यात कुटलेले
              </span>
              <span className="flex items-center gap-1.5 text-[#991B1B] font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-[#991B1B]" />
                १००% शुद्ध व भेसळमुक्त
              </span>
              <span className="flex items-center gap-1.5 text-[#B45309] font-bold">
                <Sparkles className="w-3 h-3 text-amber-500" />
                कोल्हापुरी चवीचा वारसा
              </span>
            </motion.div>

            {/* Two Prominent CTAs */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-10"
            >
              <motion.button
                whileHover={{ scale: 1.02, backgroundColor: '#7F1D1D' }}
                whileTap={{ scale: 0.98 }}
                onClick={onShopClick}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#991B1B] text-[#FAF7F2] font-semibold text-sm rounded-lg shadow-md transition-colors duration-200"
              >
                <span>Shop Our Products</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onStoryClick}
                className="inline-flex items-center justify-center px-6 py-3.5 bg-white hover:bg-[#EFEAE2] text-[#292524] font-semibold text-sm rounded-lg border border-[#D7CCC8] shadow-xs transition-colors duration-200"
              >
                <span>Explore Our Story</span>
              </motion.button>
            </motion.div>

            {/* Quick trust metrics row */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-[#EBE4D8]"
            >
              <div>
                <div className="font-serif text-2xl font-bold text-[#991B1B] tabular-nums">50+</div>
                <div className="text-xs text-[#78716C] mt-0.5">Years of Heritage</div>
              </div>
              <div>
                <div className="font-serif text-2xl font-bold text-[#991B1B] tabular-nums">24+</div>
                <div className="text-xs text-[#78716C] mt-0.5">Rare Spices Blended</div>
              </div>
              <div>
                <div className="font-serif text-2xl font-bold text-[#991B1B] tabular-nums">0%</div>
                <div className="text-xs text-[#78716C] mt-0.5">Preservatives or Dyes</div>
              </div>
              <div>
                <div className="font-serif text-2xl font-bold text-[#991B1B] tabular-nums">15,000+</div>
                <div className="text-xs text-[#78716C] mt-0.5">Happy Kitchens</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Hero Visual Photography with All Website Products in Attractive Animation */}
          <motion.div
            initial={{ opacity: 0, x: 25, scale: 0.97 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.15 }}
            className="lg:col-span-5 relative"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Attractive Floating Levitation Container */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 4.8, ease: 'easeInOut' }}
              className="relative"
            >
              {/* Pulsating Warm Aura */}
              <motion.div
                animate={{
                  opacity: [0.35, 0.65, 0.35],
                  scale: [0.98, 1.03, 0.98],
                }}
                transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
                className="absolute -inset-2 bg-gradient-to-r from-amber-500/35 via-red-600/40 to-amber-500/35 rounded-3xl blur-xl -z-10 pointer-events-none"
              />

              {/* Main Photo Showcase Container */}
              <div className="relative aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border-4 border-white/95 bg-[#FAF7F2] group">
                {/* Active Image with Slow Ken Burns Breathing Zoom Animation */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide.id}
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: [1, 1.03, 1] }}
                    exit={{ opacity: 0, scale: 1.02 }}
                    transition={{
                      opacity: { duration: 0.4 },
                      scale: { repeat: Infinity, duration: 7.5, ease: 'easeInOut' },
                    }}
                    className={`absolute inset-0 w-full h-full ${
                      currentSlide.fit === 'contain'
                        ? 'bg-gradient-to-br from-[#FFFDF9] via-[#FAF4E8] to-[#F5EAD4]'
                        : ''
                    }`}
                  >
                    <Image
                      src={currentSlide.image}
                      alt={currentSlide.marathiName}
                      fill
                      priority
                      sizes="(max-width: 768px) 100vw, 45vw"
                      className={`${
                        currentSlide.fit === 'contain' ? 'object-contain p-6 sm:p-7' : 'object-cover'
                      } transition-transform duration-700`}
                      referrerPolicy="no-referrer"
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Attractive Shimmer / Diagonal Radiant Light Beam Sweep */}
                <motion.div
                  animate={{ x: ['-140%', '240%'] }}
                  transition={{ repeat: Infinity, duration: 3.5, repeatDelay: 2.5, ease: 'easeInOut' }}
                  className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-20 pointer-events-none z-10"
                />

                {/* Subtle top and bottom gradient scrim for overlay readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/30 pointer-events-none z-10" />

                {/* Floating Top-Left Slide & Product Indicator */}
                <div className="absolute top-3.5 left-3.5 z-20 flex items-center gap-2 px-3 py-1.5 bg-black/60 backdrop-blur-md rounded-xl border border-white/20 text-white shadow-md">
                  <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping shrink-0" />
                  <span className="text-xs font-serif font-bold text-amber-300">
                    {currentIndex + 1}/{HERO_SLIDES.length}
                  </span>
                  <span className="text-[11px] font-semibold text-white/95 truncate max-w-[140px] sm:max-w-[180px]">
                    {currentSlide.shortName}
                  </span>
                </div>

                {/* Floating Official Crest on Top-Right of Image */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.4 }}
                  className="absolute top-3.5 right-3.5 p-1.5 sm:p-2 bg-white/95 backdrop-blur-md rounded-xl border border-amber-300 shadow-md flex items-center gap-2 z-20"
                >
                  <div className="relative w-7 h-7 sm:w-8 sm:h-8 rounded-md overflow-hidden bg-[#991B1B] shrink-0">
                    <Image
                      src="/assets/aistudio/WhatsApp_Image_2026-10-16_at_9.09.48_PM_784ef1fb.jpeg"
                      alt="अंशराज Logo"
                      fill
                      className="object-contain p-0.5"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="text-left hidden xs:block sm:block">
                    <div className="text-[10px] font-bold text-[#991B1B] uppercase tracking-wider">
                      अंशराज मसाले
                    </div>
                    <div className="text-[11px] font-serif font-black text-[#B45309]">
                      कोल्हापुरी चवीचा वारसा
                    </div>
                  </div>
                </motion.div>

                {/* Left Navigation Chevron Button */}
                <button
                  onClick={handlePrev}
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-md border border-white/25 flex items-center justify-center transition-all hover:scale-110 active:scale-95 shadow-md"
                  aria-label="Previous product image"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                {/* Right Navigation Chevron Button */}
                <button
                  onClick={handleNext}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-md border border-white/25 flex items-center justify-center transition-all hover:scale-110 active:scale-95 shadow-md"
                  aria-label="Next product image"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                {/* Floating Bottom Center Minimal Dot Indicators */}
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 px-2.5 py-1 bg-black/50 backdrop-blur-md rounded-full border border-white/15">
                  {HERO_SLIDES.map((slide, idx) => (
                    <button
                      key={slide.id}
                      onClick={() => setCurrentIndex(idx)}
                      className={`h-1.5 rounded-full transition-all ${
                        idx === currentIndex
                          ? 'w-5 bg-amber-400'
                          : 'w-1.5 bg-white/50 hover:bg-white/80'
                      }`}
                      aria-label={`Go to slide ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>

              {/* Attractive Product Thumbnails Strip displaying all website product images */}
              <div className="mt-3.5 bg-white/90 backdrop-blur-md p-2.5 rounded-2xl border border-[#EBE4D8] shadow-sm">
                <div className="flex items-center justify-between px-1.5 pb-2 text-xs">
                  <span className="font-serif font-bold text-[#991B1B] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    वेबसाईटवरील सर्व उत्पादने ({HERO_SLIDES.length} Products)
                  </span>
                  <button
                    onClick={() => setIsPaused((prev) => !prev)}
                    className="text-[11px] font-medium text-[#78716C] hover:text-[#991B1B] flex items-center gap-1 transition-colors px-2 py-0.5 rounded-md hover:bg-stone-100"
                  >
                    {isPaused ? (
                      <>
                        <Play className="w-3 h-3 text-emerald-600" />
                        <span className="text-emerald-700 font-semibold">Play Auto</span>
                      </>
                    ) : (
                      <>
                        <Pause className="w-3 h-3 text-amber-600" />
                        <span>Pause</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
                  {HERO_SLIDES.map((slide, idx) => {
                    const isActive = idx === currentIndex;
                    return (
                      <button
                        key={slide.id}
                        onClick={() => {
                          setCurrentIndex(idx);
                          setIsPaused(true);
                        }}
                        className={`group relative rounded-xl overflow-hidden aspect-square border-2 transition-all p-1 flex flex-col items-center justify-center focus:outline-none ${
                          isActive
                            ? 'border-[#991B1B] ring-2 ring-red-500/25 bg-amber-50 shadow-xs scale-105 z-10'
                            : 'border-[#EBE4D8] hover:border-amber-400 bg-white opacity-85 hover:opacity-100'
                        }`}
                        title={slide.marathiName}
                      >
                        <div className="relative w-full h-full">
                          <Image
                            src={slide.image}
                            alt={slide.shortName}
                            fill
                            sizes="60px"
                            className={
                              slide.fit === 'contain'
                                ? 'object-contain'
                                : 'object-cover rounded-lg'
                            }
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Active Product Headline & Description */}
                <div className="mt-2.5 pt-2 border-t border-stone-200/70 text-center px-1">
                  <div className="text-xs sm:text-sm font-serif font-bold text-[#1C1917] truncate">
                    <span className="text-[#991B1B]">{currentSlide.marathiName}</span>
                  </div>
                  <div className="text-[11px] text-[#78716C] truncate mt-0.5">
                    {currentSlide.tagline}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Subtle decorative background glow */}
            <div className="absolute -top-10 -right-10 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl -z-10 pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-red-600/10 rounded-full blur-3xl -z-10 pointer-events-none" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
