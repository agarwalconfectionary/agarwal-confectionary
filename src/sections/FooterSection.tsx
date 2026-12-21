'use client';

import React from 'react';
import Image from 'next/image';
import { BUSINESS_INFO } from '@/data/site';
import { useLanguage } from '@/hooks/useLanguage';

export const FooterSection: React.FC = () => {
  const { lang } = useLanguage();

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[#111A3B] pt-10 pb-24 text-white md:py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex items-center gap-3.5">
          <div className="relative h-12 w-12 overflow-hidden rounded-xl border border-[#D49B2A] bg-white p-1">
            <Image src="/logo.webp?v=20261219" alt="Agarwal Confectionary" fill className="object-contain" />
          </div>
          <div>
            <p className="font-serif text-lg font-bold text-[#F4D078]">{BUSINESS_INFO.name}</p>
            <p className="text-xs text-white/75">
              {lang === 'hi' ? BUSINESS_INFO.addressHi : BUSINESS_INFO.address} ·{' '}
              {lang === 'hi' ? BUSINESS_INFO.hoursHi : BUSINESS_INFO.hoursEn}
            </p>
          </div>
        </div>

        <div className="text-xs text-white/75 sm:text-right">
          <p className="font-semibold text-[#F4D078]">
            {lang === 'hi'
              ? '🎄 मैरी क्रिसमस और नव वर्ष की शुभकामनाएं!'
              : '🎄 Season’s Greetings & Merry Christmas to all our partners!'}
          </p>
          <p className="mt-1">
            Phone: <span className="tabular-nums font-semibold text-white">9119298120</span>,{' '}
            <span className="tabular-nums font-semibold text-white">7737444495</span>
          </p>
          <p className="mt-1">
            GSTIN: <span className="tabular-nums font-semibold text-white">{BUSINESS_INFO.gstin}</span> ·{' '}
            Instagram: <span className="font-semibold text-[#F4D078]">{BUSINESS_INFO.instagramHandle}</span>
          </p>
          <p className="mt-1.5 text-[11px] text-white/55">
            {lang === 'hi' ? BUSINESS_INFO.imageDisclaimerHi : BUSINESS_INFO.imageDisclaimerEn}
          </p>
        </div>
      </div>
    </footer>
  );
};
