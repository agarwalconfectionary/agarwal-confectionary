'use client';

import React, { useState } from 'react';
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useOrderCart } from '@/hooks/useOrderCart';
import { useLanguage } from '@/hooks/useLanguage';
import { formatINR } from '@/data/products';
import { BUSINESS_INFO } from '@/data/site';

export const OrderDrawer: React.FC = () => {
  const { lang } = useLanguage();
  const {
    items,
    isDrawerOpen,
    setDrawerOpen,
    updateCartons,
    clearCart,
    totalCartons,
    estimatedTotal,
  } = useOrderCart();

  const [shopName, setShopName] = useState('');
  const [cityArea, setCityArea] = useState('');

  if (!isDrawerOpen) return null;

  const buildWhatsAppLink = () => {
    if (lang === 'hi') {
      const header = `नमस्ते *अग्रवाल कन्फेक्शनरी*,\nमैं निम्नलिखित होलसेल ऑर्डर की जानकारी / कन्फर्मेशन चाहता हूँ:${
        shopName ? `\n*दुकान / फर्म:* ${shopName}` : ''
      }${cityArea ? `\n*क्षेत्र / शहर:* ${cityArea}` : ''}\n`;

      const lines = items.map(
        (item, idx) =>
          `${idx + 1}. ${item.product.name} (${item.product.quantity}) — *${item.cartons} कार्टन* (${
            item.cartons * item.product.carton
          } पीस @ ${formatINR(item.product.price)}/पीस)`
      );

      const footer = `\n*कुल कार्टन:* ${totalCartons}\n*अनुमानित राशि:* ${formatINR(
        estimatedTotal
      )}\nकृपया नवीनतम दरें और उपलब्धता कन्फर्म करें।`;

      const fullMessage = `${header}\n${lines.join('\n')}\n${footer}`;
      return `https://wa.me/91${BUSINESS_INFO.primaryPhone}?text=${encodeURIComponent(fullMessage)}`;
    }

    const header = `Hello *Agarwal Confectionary*,\nI would like to place / confirm a wholesale order inquiry:${
      shopName ? `\n*Shop:* ${shopName}` : ''
    }${cityArea ? `\n*Area/City:* ${cityArea}` : ''}\n`;

    const lines = items.map(
      (item, idx) =>
        `${idx + 1}. ${item.product.name} (${item.product.quantity}) — *${item.cartons} Carton(s)* (${
          item.cartons * item.product.carton
        } pcs @ ${formatINR(item.product.price)}/pc)`
    );

    const footer = `\n*Total Cartons:* ${totalCartons}\n*Est. Value:* ${formatINR(
      estimatedTotal
    )}\nPlease confirm latest rates and availability.`;

    const fullMessage = `${header}\n${lines.join('\n')}\n${footer}`;
    return `https://wa.me/91${BUSINESS_INFO.primaryPhone}?text=${encodeURIComponent(fullMessage)}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs">
      <div className="flex h-[100dvh] w-full max-w-md flex-col border-l border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#A80010]" />
            <h2 className="font-serif text-lg font-bold">
              {lang === 'hi' ? 'होलसेल ऑर्डर लिस्ट' : 'Wholesale Order List'}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close order drawer"
            className="rounded-lg p-1.5 text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="mb-3 rounded-full bg-[var(--bg-subtle)] p-4 text-[#D49B2A]">
                <ShoppingBag className="h-8 w-8" />
              </div>
              <p className="font-semibold">
                {lang === 'hi' ? 'आपकी ऑर्डर लिस्ट खाली है' : 'Your order list is empty'}
              </p>
              <p className="mt-1 max-w-xs text-sm text-[var(--text-secondary)]">
                {lang === 'hi'
                  ? 'रेट लिस्ट से कार्टन जोड़ें और सीधे व्हाट्सएप पर ऑर्डर कन्फर्म करें।'
                  : 'Add cartons from the rate list to build your wholesale inquiry and send directly on WhatsApp.'}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map(({ product, cartons }) => {
                const lineTotal = product.price * product.carton * cartons;
                return (
                  <div
                    key={product.sno}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-3.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-bold">{product.name}</p>
                        <p className="text-xs text-[var(--text-secondary)]">
                          {product.quantity} · {product.carton} pcs/ctn · {formatINR(product.price)}/pc
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => updateCartons(product.sno, 0)}
                        aria-label={`Remove ${product.name}`}
                        className="text-[var(--text-secondary)] hover:text-[#A80010]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                        <button
                          type="button"
                          onClick={() => updateCartons(product.sno, cartons - 1)}
                          className="px-2.5 py-1 hover:bg-[var(--bg-subtle)]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="tabular-nums px-3 text-xs font-bold">
                          {cartons} {lang === 'hi' ? 'कार्टन' : 'ctn'}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartons(product.sno, cartons + 1)}
                          className="px-2.5 py-1 hover:bg-[var(--bg-subtle)]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <span className="tabular-nums text-sm font-extrabold text-[#A80010] dark:text-[#F4D078]">
                        {formatINR(lineTotal)}
                      </span>
                    </div>
                  </div>
                );
              })}

              <div className="mt-4 space-y-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/60 p-3.5">
                <p className="text-xs font-bold text-[var(--text-secondary)]">
                  {lang === 'hi' ? 'दुकान का विवरण (वैकल्पिक)' : 'Shop details (optional)'}
                </p>
                <input
                  type="text"
                  value={shopName}
                  onChange={(e) => setShopName(e.target.value)}
                  placeholder={lang === 'hi' ? 'आपकी दुकान / फर्म का नाम' : 'Your shop / firm name'}
                  className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm outline-none focus:border-[#D49B2A]"
                />
                <input
                  type="text"
                  value={cityArea}
                  onChange={(e) => setCityArea(e.target.value)}
                  placeholder={lang === 'hi' ? 'शहर / क्षेत्र (जैसे सीकर रोड)' : 'Area / city (e.g. Sikar Road)'}
                  className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm outline-none focus:border-[#D49B2A]"
                />
              </div>
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-base)] px-5 py-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
            <div className="mb-1 flex items-center justify-between text-sm">
              <span className="text-[var(--text-secondary)]">
                {lang === 'hi' ? 'कुल कार्टन' : 'Total Cartons'}
              </span>
              <span className="tabular-nums font-bold">{totalCartons}</span>
            </div>
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm font-semibold">
                {lang === 'hi' ? 'अनुमानित राशि' : 'Estimated Total'}
              </span>
              <span className="tabular-nums font-serif text-xl font-bold text-[#A80010] dark:text-[#F4D078]">
                {formatINR(estimatedTotal)}
              </span>
            </div>
            <p className="mb-3 text-[11px] leading-snug text-[var(--text-secondary)]">
              {lang === 'hi' ? BUSINESS_INFO.priceDisclaimerHi : BUSINESS_INFO.priceDisclaimerEn}
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={clearCart}
                className="rounded-xl border border-[var(--border-subtle)] px-3.5 py-2.5 text-xs font-bold hover:bg-[var(--bg-subtle)]"
              >
                {lang === 'hi' ? 'साफ़ करें' : 'Clear'}
              </button>
              <a
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#1FB857]"
              >
                <MessageCircle className="h-4 w-4" />
                {lang === 'hi' ? 'व्हाट्सएप पर ऑर्डर भेजें' : 'Send Order on WhatsApp'}
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
