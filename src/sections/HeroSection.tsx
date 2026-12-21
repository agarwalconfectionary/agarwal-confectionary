'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowDownRight, BadgeCheck, MapPin, MessageCircle, PackageCheck, Phone } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { BUSINESS_INFO, getGeneralWhatsAppUrl } from '@/data/site';
import { PRODUCTS, BRANDS } from '@/data/products';

export const HeroSection: React.FC = () => {
  const { lang } = useLanguage();

  const whatsappUrl = getGeneralWhatsAppUrl(lang);

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[var(--border-subtle)] py-8 sm:py-16 lg:py-20"
    >
      {/* Subtle Christmas fairy-light dots along top */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 flex justify-around px-4 pt-1.5 opacity-80"
      >
        {['#A80010', '#D49B2A', '#15803D', '#38BDF8', '#A80010', '#D49B2A', '#15803D', '#38BDF8', '#A80010', '#D49B2A', '#15803D', '#38BDF8'].map(
          (color, i) => (
            <span
              key={i}
              className="h-2 w-2 animate-pulse rounded-full"
              style={{
                backgroundColor: color,
                boxShadow: `0 0 8px ${color}`,
                animationDelay: `${(i % 4) * 0.35}s`,
                animationDuration: '2.2s',
              }}
            />
          )
        )}
      </div>
      <div className="jaali-pattern pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            'radial-gradient(circle at 18% 20%, rgba(186,230,253,0.28), transparent 45%), radial-gradient(circle at 82% 75%, rgba(20,83,60,0.12), transparent 45%), radial-gradient(circle at 50% 10%, rgba(212,155,42,0.14), transparent 40%)',
        }}
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-7">
          <a
            href={BUSINESS_INFO.mapsQueryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D49B2A]/45 bg-[#D49B2A]/10 px-3.5 py-1.5 text-xs font-semibold text-[#8A5F0D] transition hover:border-[#A80010] dark:text-[#F4D078]"
          >
            <MapPin className="h-3.5 w-3.5 text-[#A80010] dark:text-[#F4D078]" />
            <span>
              {lang === 'hi' ? BUSINESS_INFO.addressHi : BUSINESS_INFO.address}
            </span>
          </a>

          <h1 className="font-serif text-4xl font-extrabold leading-[1.08] tracking-tight text-[#111A3B] dark:text-[#F8F5EE] sm:text-5xl lg:text-[54px] xl:text-6xl">
            <span className="block">
              {lang === 'hi' ? 'जयपुर का थोक' : 'Jaipur’s Wholesale'}
            </span>
            <span className="block text-[#A80010] dark:text-[#F4D078]">
              {lang === 'hi' ? 'कन्फेक्शनरी हब' : 'Confectionery Hub'}
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {lang === 'hi'
              ? 'बिस्कुट, टॉफी जार, नूडल्स, पास्ता, केचप, डेयरी घी और होम केयर उत्पादों की सीधी कार्टन सप्लाई — पारदर्शी होलसेल दरें और GST बिलिंग के साथ।'
              : 'Direct carton supply of biscuits, toffee jars, noodles, pasta, tomato ketchup, pure ghee, and home-care essentials for kirana stores, supermarkets, and bulk buyers across Jaipur.'}
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
            <a
              href="#catalog"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#A80010] px-6 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#7D000B] sm:w-auto"
            >
              <span>{lang === 'hi' ? 'होलसेल रेट लिस्ट देखें' : 'Browse Wholesale Rate List'}</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#D49B2A]/60 bg-[var(--bg-surface)] px-5 py-3.5 text-sm font-bold text-[var(--text-primary)] shadow-xs transition hover:border-[#A80010] sm:w-auto"
            >
              <MessageCircle className="h-4 w-4 text-[#25D366]" />
              <span>{lang === 'hi' ? 'व्हाट्सएप ऑर्डर' : 'Order on WhatsApp'}</span>
            </a>

            <a
              href={`tel:+91${BUSINESS_INFO.primaryPhone}`}
              className="inline-flex items-center justify-center gap-2 px-3 py-2 text-sm font-bold text-[var(--text-secondary)] hover:text-[#A80010] dark:hover:text-[#F4D078] sm:justify-start sm:py-3"
            >
              <Phone className="h-4 w-4" />
              <span className="tabular-nums">{BUSINESS_INFO.primaryPhone}</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative rounded-3xl border border-[#D49B2A]/45 bg-[var(--bg-surface)] p-6 shadow-xl sm:p-8">
            {/* Festive Santa Hat corner accent */}
            <svg
              aria-hidden="true"
              viewBox="0 0 64 64"
              className="pointer-events-none absolute -right-3 -top-4 h-14 w-14 rotate-12 drop-shadow-md sm:h-16 sm:w-16"
            >
              <path
                d="M14 40 C16 18, 34 8, 52 16 C46 24, 44 32, 46 40 Z"
                fill="#A80010"
              />
              <circle cx="53" cy="17" r="6" fill="#FFFFFF" />
              <rect x="10" y="37" width="40" height="10" rx="5" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
            </svg>
            <div className="flex flex-col items-center text-center">
              <div className="relative h-40 w-40 overflow-hidden rounded-3xl border-2 border-[#D49B2A]/80 bg-white p-3 shadow-md sm:h-48 sm:w-48">
                <Image
                  src="/logo.webp?v=20261219"
                  alt="Agarwal Confectionary Logo"
                  fill
                  priority
                  className="object-contain p-2"
                />
              </div>

              <h2 className="mt-4 font-serif text-2xl font-bold text-[#A80010] dark:text-[#F4D078]">
                {BUSINESS_INFO.name}
              </h2>
              <p className="mt-1 text-xs font-semibold tracking-wide text-[var(--text-secondary)]">
                GSTIN: <span className="tabular-nums font-bold text-[var(--text-primary)]">{BUSINESS_INFO.gstin}</span>
              </p>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3 border-t border-[var(--border-subtle)] pt-5 text-center">
              <div>
                <p className="tabular-nums font-serif text-2xl font-extrabold text-[#111A3B] dark:text-[#F8F5EE]">
                  {PRODUCTS.length}
                </p>
                <p className="text-[11px] font-medium text-[var(--text-secondary)]">
                  {lang === 'hi' ? 'प्रोडक्ट्स' : 'Active SKUs'}
                </p>
              </div>
              <div>
                <p className="tabular-nums font-serif text-2xl font-extrabold text-[#A80010] dark:text-[#F4D078]">
                  {BRANDS.length}+
                </p>
                <p className="text-[11px] font-medium text-[var(--text-secondary)]">
                  {lang === 'hi' ? 'प्रमुख ब्रांड्स' : 'Top Brands'}
                </p>
              </div>
              <div>
                <div className="flex items-center justify-center gap-1 font-serif text-2xl font-extrabold text-[#111A3B] dark:text-[#F8F5EE]">
                  <PackageCheck className="h-5 w-5 text-[#D49B2A]" />
                  <span>B2B</span>
                </div>
                <p className="text-[11px] font-medium text-[var(--text-secondary)]">
                  {lang === 'hi' ? 'कार्टन सप्लाई' : 'Carton Supply'}
                </p>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-[var(--bg-subtle)] px-3 py-2.5 text-xs font-semibold text-[var(--text-secondary)]">
              <BadgeCheck className="h-4 w-4 shrink-0 text-[#A80010] dark:text-[#F4D078]" />
              <span>
                {lang === 'hi'
                  ? 'जयपुर और आस-पास के रिटेलर्स के लिए थोक सप्लाई'
                  : 'Serving Kirana Stores, Retailers & Bulk Buyers'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
