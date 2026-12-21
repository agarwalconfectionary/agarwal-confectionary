'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Menu, Moon, ShoppingBag, Snowflake, Sun, X } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { useOrderCart } from '@/hooks/useOrderCart';
import { Theme } from '@/hooks/useTheme';

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
  snowEnabled: boolean;
  onToggleSnow: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  theme,
  onToggleTheme,
  snowEnabled,
  onToggleSnow,
}) => {
  const { lang, toggleLang } = useLanguage();
  const { totalCartons, setDrawerOpen } = useOrderCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#catalog', en: 'Rate List', hi: 'रेट लिस्ट' },
    { href: '#brands', en: 'Brands', hi: 'ब्रांड्स' },
    { href: '#wholesale', en: 'Wholesale', hi: 'होलसेल' },
    { href: '#contact', en: 'Contact', hi: 'संपर्क' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-base)]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:gap-4 sm:px-6 sm:py-3 lg:px-8">
        <a href="#home" className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl bg-white p-0.5 ring-1 ring-[#D49B2A]/70 sm:h-11 sm:w-11">
            <Image src="/logo.webp?v=20261219" alt="Agarwal Confectionary" fill className="object-contain" />
          </div>
          <div className="min-w-0 leading-tight">
            <span className="block truncate font-serif text-base font-bold tracking-tight text-[#A80010] dark:text-[#F4D078] sm:text-lg">
              {lang === 'hi' ? 'अग्रवाल कन्फेक्शनरी' : 'Agarwal Confectionary'}
            </span>
            <span className="block truncate text-[11px] font-medium text-[var(--text-secondary)] sm:text-xs">
              {lang === 'hi' ? 'सीकर रोड, जयपुर' : 'Sikar Road, Jaipur'}
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-[var(--text-secondary)] transition-colors hover:text-[#A80010] dark:hover:text-[#F4D078]"
            >
              {lang === 'hi' ? link.hi : link.en}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={toggleLang}
            aria-label="Toggle language"
            className="flex h-10 items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 text-xs font-bold text-[var(--text-primary)] transition hover:border-[#D49B2A]"
          >
            {lang === 'en' ? 'हिंदी' : 'EN'}
          </button>

          <button
            type="button"
            onClick={onToggleSnow}
            aria-label={snowEnabled ? 'Pause snow' : 'Show snow'}
            className={`flex h-10 w-10 items-center justify-center rounded-lg border transition ${
              snowEnabled
                ? 'border-[#38BDF8]/60 bg-[#38BDF8]/10 text-[#0284C7] hover:bg-[#38BDF8]/20 dark:text-[#7DD3FC]'
                : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[#D49B2A]'
            }`}
          >
            <Snowflake className={`h-4 w-4 transition-transform duration-300 ${snowEnabled ? 'rotate-0' : 'opacity-65'}`} />
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle color theme"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition hover:border-[#D49B2A]"
          >
            {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open wholesale order list"
            className="relative flex h-10 items-center gap-2 rounded-lg bg-[#A80010] px-3 text-xs font-bold text-white shadow-sm transition hover:bg-[#7D000B] sm:px-3.5"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">{lang === 'hi' ? 'ऑर्डर लिस्ट' : 'Order List'}</span>
            {totalCartons > 0 && (
              <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#D49B2A] px-1.5 text-[11px] font-extrabold text-[#111A3B]">
                {totalCartons}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-subtle)] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 md:hidden">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
              >
                {lang === 'hi' ? link.hi : link.en}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
