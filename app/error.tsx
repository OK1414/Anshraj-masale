'use client';

import React from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FAF7F2] px-4 py-16 text-[#292524]">
      <div className="max-w-md w-full text-center space-y-5 bg-white p-8 rounded-2xl border border-[#EBE4D8] shadow-sm">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-100 text-[#991B1B] flex items-center justify-center font-serif text-3xl font-bold">
          !
        </div>
        <h1 className="font-serif text-2xl font-bold text-[#1C1917]">
          काहीतरी चूक झाली
        </h1>
        <p className="text-sm text-[#57534E]">
          An unexpected error occurred. Please try reloading the page.
        </p>
        <button
          onClick={() => reset()}
          className="inline-flex items-center justify-center px-6 py-2.5 bg-[#991B1B] text-white text-xs font-bold rounded-lg hover:bg-[#7F1D1D] transition-colors"
        >
          पुन्हा प्रयत्न करा (Try Again)
        </button>
      </div>
    </div>
  );
}
