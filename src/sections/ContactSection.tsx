'use client';

import React, { useState } from 'react';
import { Check, Clock, Copy, ExternalLink, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO, getGeneralWhatsAppUrl } from '@/data/site';
import { useLanguage } from '@/hooks/useLanguage';

export const ContactSection: React.FC = () => {
  const { lang } = useLanguage();
  const [copied, setCopied] = useState(false);

  const copyGst = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS_INFO.gstin);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  return (
    <section id="contact" className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-serif text-3xl font-extrabold tracking-tight text-[#111A3B] dark:text-[#F8F5EE] sm:text-4xl">
              {lang === 'hi' ? 'संपर्क और पता' : 'Visit or Contact Our Wholesale Desk'}
            </h2>
            <p className="mt-2 text-sm text-[var(--text-secondary)] sm:text-base">
              {lang === 'hi'
                ? 'नए रेट कन्फर्म करने, सैंपल देखने या बल्क ऑर्डर के लिए कॉल या व्हाट्सएप करें।'
                : 'Call or message us for today’s updated rates, bulk carton availability, or store pickup.'}
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
                <div className="flex items-center gap-2.5 text-sm font-bold text-[#A80010] dark:text-[#F4D078]">
                  <MapPin className="h-4 w-4" />
                  {lang === 'hi' ? 'पता' : 'Address'}
                </div>
                <p className="mt-2 text-sm font-semibold">
                  {lang === 'hi' ? BUSINESS_INFO.addressHi : BUSINESS_INFO.address}
                </p>
                <a
                  href={BUSINESS_INFO.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#111A3B] underline dark:text-[#F4D078]"
                >
                  {lang === 'hi' ? 'गूगल मैप्स पर देखें' : 'Open in Google Maps'}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
                <div className="flex items-center gap-2.5 text-sm font-bold text-[#A80010] dark:text-[#F4D078]">
                  <Phone className="h-4 w-4" />
                  {lang === 'hi' ? 'फ़ोन नंबर' : 'Phone Numbers'}
                </div>
                <div className="mt-2 flex flex-col gap-1.5">
                  {BUSINESS_INFO.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:+91${phone}`}
                      className="tabular-nums text-base font-extrabold hover:text-[#A80010] dark:hover:text-[#F4D078]"
                    >
                      +91 {phone}
                    </a>
                  ))}
                </div>
                <div className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-[var(--text-secondary)]">
                  <Clock className="h-3.5 w-3.5 text-[#D49B2A]" />
                  <span>{lang === 'hi' ? BUSINESS_INFO.hoursHi : BUSINESS_INFO.hoursEn}</span>
                </div>
              </div>

              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
                <p className="text-xs font-bold text-[var(--text-secondary)]">GSTIN</p>
                <div className="mt-1.5 flex items-center justify-between gap-2">
                  <span className="tabular-nums text-sm font-extrabold">{BUSINESS_INFO.gstin}</span>
                  <button
                    type="button"
                    onClick={copyGst}
                    className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] px-2.5 py-1 text-xs font-bold hover:border-[#D49B2A]"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied ? (lang === 'hi' ? 'कॉपी हुआ' : 'Copied') : lang === 'hi' ? 'कॉपी' : 'Copy'}
                  </button>
                </div>
              </div>

              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition hover:border-[#D49B2A]"
              >
                <div>
                  <p className="text-xs font-bold text-[var(--text-secondary)]">Instagram</p>
                  <p className="mt-1 text-sm font-extrabold">{BUSINESS_INFO.instagramHandle}</p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white">
                  <Instagram className="h-5 w-5" />
                </div>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[#D49B2A]/45 bg-[#111A3B] p-7 text-white shadow-xl">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[#A80010]/25 blur-2xl"
              />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#F4D078]">
                  {lang === 'hi' ? 'तुरंत रेट कन्फर्मेशन' : 'Quick Rate Confirmation'}
                </p>
                <h3 className="mt-2 font-serif text-2xl font-bold">
                  {lang === 'hi'
                    ? 'आज की ताज़ा थोक दरें व्हाट्सएप पर पाएं'
                    : 'Get Today’s Wholesale Rates on WhatsApp'}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/80">
                  {lang === 'hi'
                    ? 'कन्फेक्शनरी, नूडल्स, केचप, घी या डिटर्जेंट के किसी भी कार्टन ऑर्डर के लिए सीधे मैसेज करें।'
                    : 'Message our Sikar Road desk directly for bulk carton pricing, mixed-carton orders, or same-day Jaipur dispatch.'}
                </p>
              </div>

              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={getGeneralWhatsAppUrl(lang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#1FB857]"
                >
                  <MessageCircle className="h-4 w-4" />
                  {lang === 'hi' ? 'व्हाट्सएप पर चैट करें' : 'Chat on WhatsApp (9119298120)'}
                </a>
                <a
                  href={`tel:+91${BUSINESS_INFO.phones[1]}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
                >
                  <Phone className="h-4 w-4 text-[#F4D078]" />
                  {lang === 'hi' ? 'कॉल करें: 7737444495' : 'Call Alternate: 7737444495'}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
