'use client';

import React from 'react';
import { FileCheck2, IndianRupee, Layers, Truck } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';

export const WholesaleBenefitsSection: React.FC = () => {
  const { lang } = useLanguage();

  const pillars = [
    {
      icon: IndianRupee,
      titleEn: 'Direct Wholesale Rates',
      titleHi: 'सीधी होलसेल दरें',
      descEn: 'Competitive carton pricing with strong retailer margins across biscuits, jars, ghee, and FMCG.',
      descHi: 'बिस्कुट, जार, घी और FMCG उत्पादों पर आकर्षक रिटेलर मार्जिन और थोक दरें।',
    },
    {
      icon: FileCheck2,
      titleEn: 'GST-Compliant Billing',
      titleHi: 'GST बिलिंग सुविधा',
      descEn: 'Registered wholesale distributor (GSTIN: 08BHBPA8096H2Z8) with transparent tax invoicing.',
      descHi: 'पंजीकृत होलसेल डिस्ट्रीब्यूटर (GSTIN: 08BHBPA8096H2Z8) — पक्के बिल के साथ सप्लाई।',
    },
    {
      icon: Layers,
      titleEn: '40+ Fast-Moving SKUs',
      titleHi: '40+ तेज़ बिकने वाले प्रोडक्ट्स',
      descEn: 'One-stop stock for Toffeeman, Lotus, SiL, Dairy Krishna, Enzo, Glimmer, and New Guard.',
      descHi: 'Toffeeman, Lotus, SiL, Dairy Krishna, Enzo और Glimmer एक ही छत के नीचे।',
    },
    {
      icon: Truck,
      titleEn: 'Sikar Road, Jaipur Hub',
      titleHi: 'सीकर रोड, जयपुर हब',
      descEn: 'Convenient pickup and dispatch from Road Number 9, Sikar Road for Jaipur & nearby towns.',
      descHi: 'रोड नंबर 9, सीकर रोड से जयपुर और आस-पास के क्षेत्रों के लिए त्वरित डिस्पैच।',
    },
  ];

  return (
    <section
      id="wholesale"
      className="border-y border-[var(--border-subtle)] bg-[var(--bg-subtle)]/50 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-serif text-3xl font-extrabold tracking-tight text-[#111A3B] dark:text-[#F8F5EE] sm:text-4xl">
            {lang === 'hi'
              ? 'अग्रवाल कन्फेक्शनरी के साथ व्यापार क्यों करें?'
              : 'Why Retailers Partner With Us'}
          </h2>
          <p className="mt-2 text-sm text-[var(--text-secondary)] sm:text-base">
            {lang === 'hi'
              ? 'किराना स्टोर्स, सुपरमार्केट और थोक खरीदारों के लिए भरोसेमंद सप्लाई।'
              : 'Built for kirana stores, supermarkets, and regional sub-stockists.'}
          </p>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.titleEn}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-2xs"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#A80010]/10 text-[#A80010] dark:bg-[#F4D078]/15 dark:text-[#F4D078]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold">
                  {lang === 'hi' ? item.titleHi : item.titleEn}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {lang === 'hi' ? item.descHi : item.descEn}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
