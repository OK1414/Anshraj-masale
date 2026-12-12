'use client';

import React from 'react';
import Image from 'next/image';

interface AnshrajLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showSubtitle?: boolean;
  slogan?: string;
}

export function AnshrajLogo({
  className = '',
  size = 'md',
  showSubtitle = true,
  slogan = 'कोल्हापुरी चवीचा वारसा',
}: AnshrajLogoProps) {
  const sizeMap = {
    sm: { width: 90, height: 68, textClass: 'text-[10px]' },
    md: { width: 140, height: 105, textClass: 'text-xs' },
    lg: { width: 200, height: 150, textClass: 'text-sm' },
    xl: { width: 280, height: 210, textClass: 'text-base' },
  };

  const current = sizeMap[size];

  return (
    <div className={`inline-flex flex-col items-center select-none ${className}`}>
      <div
        style={{ width: current.width, height: current.height }}
        className="relative drop-shadow-md rounded-xl overflow-hidden hover:scale-105 transition-transform duration-300"
      >
        <Image
          src="/assets/aistudio/WhatsApp_Image_2026-10-16_at_9.09.48_PM_784ef1fb.jpeg"
          alt="अंशराज मसाले - कोल्हापुरी चवीचा वारसा"
          fill
          sizes={`${current.width}px`}
          className="object-contain"
          referrerPolicy="no-referrer"
        />
      </div>

      {showSubtitle && (
        <span className={`font-serif font-black text-[#991B1B] uppercase tracking-wider mt-1 text-center ${current.textClass}`}>
          {slogan}
        </span>
      )}
    </div>
  );
}

