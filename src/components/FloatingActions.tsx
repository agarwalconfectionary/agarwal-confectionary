'use client';

import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO, getGeneralWhatsAppUrl } from '@/data/site';
import { useLanguage } from '@/hooks/useLanguage';
import { useOrderCart } from '@/hooks/useOrderCart';

export const FloatingActions: React.FC = () => {
  const { lang } = useLanguage();
  const { totalCartons } = useOrderCart();
  const whatsappUrl = getGeneralWhatsAppUrl(lang);

  return (
    <div
      className={`fixed right-4 z-30 flex flex-col gap-2.5 transition-all sm:right-5 md:bottom-5 ${
        totalCartons > 0 ? 'bottom-20' : 'bottom-5'
      }`}
    >
      <a
        href={`tel:+91${BUSINESS_INFO.primaryPhone}`}
        aria-label="Call Agarwal Confectionary"
        className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D49B2A]/50 bg-[#111A3B] text-white shadow-lg transition hover:scale-105"
      >
        <Phone className="h-5 w-5" />
      </a>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Agarwal Confectionary"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </div>
  );
};
