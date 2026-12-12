'use client';

import React, { useState } from 'react';
import { Tag, Sparkles, Send, Check } from 'lucide-react';

export function OffersBanner() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setTimeout(() => {
      setEmail('');
      setSubscribed(false);
    }, 4000);
  };

  return (
    <section className="py-14 bg-gradient-to-r from-[#7F1D1D] via-[#991B1B] to-[#B91C1C] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-amber-300 uppercase">
              <Tag className="w-4 h-4" />
              <span>Festive Season Spice Hamper Discount</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold tracking-tight text-balance">
              Get 15% Off Your Anshraj Masale Order
            </h2>
            <p className="text-xs sm:text-sm text-amber-100/90 max-w-xl leading-relaxed">
              Use code <strong className="bg-[#701515] px-2 py-0.5 rounded font-mono text-white tracking-widest">ANSH15</strong> at checkout. अस्सल कोल्हापुरी चव आणि घरगुती शेंगदाणा चटणी व गोड लिंबू लोणचे आता थेट तुमच्या दारात.
            </p>
          </div>

          <div className="lg:col-span-5 bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
            <h3 className="font-serif text-base font-bold text-white mb-1">
              Join Our Spice Circle
            </h3>
            <p className="text-xs text-amber-100/80 mb-4">
              Weekly seasonal recipes, spice storage tips, and harvest announcements.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="flex gap-2">
                <input
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-3.5 py-2.5 rounded-lg text-xs bg-white text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-none focus:ring-2 focus:ring-amber-300"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-amber-400 hover:bg-amber-300 text-stone-900 font-bold text-xs rounded-lg transition-colors flex items-center gap-1.5 shrink-0"
                >
                  {subscribed ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-800" />
                      <span>Subscribed</span>
                    </>
                  ) : (
                    <>
                      <span>Join</span>
                      <Send className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>
              <div className="text-[10px] text-amber-200/70">
                No spam ever. Unsubscribe with one click anytime.
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
