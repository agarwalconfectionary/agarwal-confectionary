'use client';

import React from 'react';
import { BRANDS } from '@/data/products';
import { useLanguage } from '@/hooks/useLanguage';

export const BrandsStrip: React.FC = () => {
  const { lang } = useLanguage();

  return (
    <section id="brands" className="border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)]/70 py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="mb-4 text-center text-xs font-bold tracking-wide text-[var(--text-secondary)]">
          {lang === 'hi'
            ? 'हमारे पास उपलब्ध प्रमुख ब्रांड्स'
            : 'Trusted brands stocked for immediate wholesale dispatch'}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {BRANDS.map((brand) => (
            <div
              key={brand}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-2.5 font-serif text-sm font-bold text-[#111A3B] shadow-2xs dark:text-[#F4D078] sm:text-base"
            >
              {brand}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
