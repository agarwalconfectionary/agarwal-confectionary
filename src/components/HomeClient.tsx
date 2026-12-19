'use client';

import React from 'react';
import { useTheme } from '@/hooks/useTheme';
import { Navbar } from '@/components/Navbar';
import { FloatingActions } from '@/components/FloatingActions';
import { OrderDrawer } from '@/components/OrderDrawer';
import { HeroSection } from '@/sections/HeroSection';
import { BrandsStrip } from '@/sections/BrandsStrip';
import { CatalogSection } from '@/sections/CatalogSection';
import { WholesaleBenefitsSection } from '@/sections/WholesaleBenefitsSection';
import { ContactSection } from '@/sections/ContactSection';
import { FooterSection } from '@/sections/FooterSection';

export const HomeClient: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)] transition-colors">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <HeroSection />
        <BrandsStrip />
        <CatalogSection />
        <WholesaleBenefitsSection />
        <ContactSection />
      </main>
      <FooterSection />
      <FloatingActions />
      <OrderDrawer />
    </div>
  );
};
