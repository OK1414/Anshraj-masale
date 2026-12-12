'use client';

import React, { useState } from 'react';
import { BUSINESS_INFO } from '@/data/spicesData';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Send,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
} from 'lucide-react';

interface ContactSectionProps {
  onOpenFssai?: () => void;
}

export function ContactSection({ onOpenFssai }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Product Inquiry');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !phone.trim() || !message.trim()) {
      setError('Please provide your name, mobile number, and your message.');
      return;
    }

    setSubmitted(true);
    setTimeout(() => {
      setName('');
      setPhone('');
      setEmail('');
      setMessage('');
    }, 1000);
  };

  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Namaste ${BUSINESS_INFO.name} (${BUSINESS_INFO.marathiName}) team! I am interested in ordering your authentic spices, chutneys, and pickles from Kolhapur.`
  )}`;

  return (
    <section className="py-16 md:py-24 bg-[#FAF7F2] border-b border-[#EBE4D8]" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="text-xs uppercase font-bold tracking-wider text-[#991B1B] mb-2">
            Get in Touch
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1C1917] tracking-tight">
            Customer Care & Spice Inquiries
          </h2>
          <p className="text-sm text-[#78716C] mt-2">
            Have questions about masala customisations, bulk festival orders, or shipping timelines? We are always happy to help.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Direct Business Coordinates */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-2xl bg-white border border-[#EBE4D8] shadow-xs space-y-5">
              <h3 className="font-serif text-lg font-bold text-[#1C1917]">
                Store & Spice Mill Headquarters
              </h3>

              <div className="flex items-start gap-3 text-xs sm:text-sm text-[#44403C]">
                <MapPin className="w-4 h-4 text-[#991B1B] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-[#1C1917]">{BUSINESS_INFO.name}</strong>
                  <span>{BUSINESS_INFO.address}</span>
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs sm:text-sm text-[#44403C]">
                <Phone className="w-4 h-4 text-[#991B1B] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[#78716C] text-xs">Customer Helpline</span>
                  <a
                    href={`tel:${BUSINESS_INFO.phone}`}
                    className="font-bold text-[#1C1917] hover:text-[#991B1B] transition-colors"
                  >
                    {BUSINESS_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs sm:text-sm text-[#44403C]">
                <Mail className="w-4 h-4 text-[#991B1B] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[#78716C] text-xs">Email Address</span>
                  <a
                    href={`mailto:${BUSINESS_INFO.email}`}
                    className="font-medium text-[#1C1917] hover:text-[#991B1B] transition-colors"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs sm:text-sm text-[#44403C]">
                <Clock className="w-4 h-4 text-[#991B1B] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[#78716C] text-xs">Operating Hours</span>
                  <span>{BUSINESS_INFO.hours}</span>
                </div>
              </div>

              {/* Direct WhatsApp CTA Button */}
              <div className="pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold shadow-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat with Us on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* FSSAI license card */}
            <div className="p-4 rounded-xl bg-amber-50/80 border border-amber-200 text-xs text-amber-950 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-emerald-950">FSSAI Certified Food Manufacturer:</strong>
                  <span>Registration No: <strong>{BUSINESS_INFO.fssaiLicense}</strong></span>
                  <div className="text-[11px] text-amber-900 mt-0.5">
                    Operator: {BUSINESS_INFO.legalName} · Valid: {BUSINESS_INFO.fssaiValidity}
                  </div>
                </div>
              </div>
              {onOpenFssai && (
                <button
                  type="button"
                  onClick={onOpenFssai}
                  className="px-3 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg font-bold text-xs shrink-0 transition-colors"
                >
                  View Certificate
                </button>
              )}
            </div>
          </div>

          {/* Right Column: Contact Inquiry Form */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-[#EBE4D8] shadow-xs">
            <h3 className="font-serif text-xl font-bold text-[#1C1917] mb-2">
              Send Us a Message
            </h3>
            <p className="text-xs text-[#78716C] mb-6">
              Fill in the form below and our team will respond within 4 business hours.
            </p>

            {submitted ? (
              <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-xl text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                <h4 className="font-serif text-lg font-bold text-emerald-950">
                  Thank You for Writing to Us!
                </h4>
                <p className="text-xs text-emerald-800">
                  Your inquiry has been received. Our team will contact you shortly on your provided phone or email.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-3 text-xs font-bold text-emerald-800 underline"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <div className="p-3 bg-red-50 text-red-700 text-xs rounded-lg border border-red-200 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#44403C] mb-1">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Anjali Kadam"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full text-xs p-2.5 rounded-lg border border-[#D7CCC8] bg-[#FAF7F2]/50 focus:bg-white focus:outline-none focus:border-[#991B1B]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#44403C] mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98234 56789"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full text-xs p-2.5 rounded-lg border border-[#D7CCC8] bg-[#FAF7F2]/50 focus:bg-white focus:outline-none focus:border-[#991B1B]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#44403C] mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="anjali@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full text-xs p-2.5 rounded-lg border border-[#D7CCC8] bg-[#FAF7F2]/50 focus:bg-white focus:outline-none focus:border-[#991B1B]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#44403C] mb-1">
                      Inquiry Subject
                    </label>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full text-xs p-2.5 rounded-lg border border-[#D7CCC8] bg-[#FAF7F2]/50 focus:bg-white focus:outline-none focus:border-[#991B1B]"
                    >
                      <option value="Product Inquiry">Product Information & Masala Blends</option>
                      <option value="Order Tracking">Existing Order Status & Tracking</option>
                      <option value="Bulk/Gifting">Bulk & Festive Wedding Gifting Orders</option>
                      <option value="Retail Distribution">Retail Distribution / Store Partnerships</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#44403C] mb-1">
                    Your Message / Requirement *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell us what you're looking for or ask any recipe questions..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-lg border border-[#D7CCC8] bg-[#FAF7F2]/50 focus:bg-white focus:outline-none focus:border-[#991B1B]"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#991B1B] hover:bg-[#7F1D1D] active:scale-[0.99] text-white text-xs font-bold rounded-xl shadow-sm transition-all"
                >
                  <span>Send Inquiry</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
