'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import {
  AlertCircle,
  LayoutGrid,
  Maximize2,
  Minus,
  Package,
  Plus,
  Search,
  ShoppingBag,
  Table as TableIcon,
  X,
} from 'lucide-react';
import { CATEGORIES, PRODUCTS, Product, ProductCategory, formatINR } from '@/data/products';
import { BUSINESS_INFO } from '@/data/site';
import { useLanguage } from '@/hooks/useLanguage';
import { useOrderCart } from '@/hooks/useOrderCart';

export const CatalogSection: React.FC = () => {
  const { lang } = useLanguage();
  const { getCartonQty, updateCartons, totalCartons, estimatedTotal, setDrawerOpen } =
    useOrderCart();

  const [category, setCategory] = useState<ProductCategory>('all');
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [activePoster, setActivePoster] = useState<Product | null>(null);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const matchCat = category === 'all' || p.category === category;
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.quantity.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [category, search]);

  return (
    <section id="catalog" className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="font-serif text-3xl font-extrabold tracking-tight text-[#111A3B] dark:text-[#F8F5EE] sm:text-4xl">
              {lang === 'hi' ? 'होलसेल रेट लिस्ट और कैटलॉग' : 'Wholesale Rate List & Catalog'}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)] sm:text-base">
              {lang === 'hi'
                ? 'प्रति पीस थोक दर, कार्टन पैकिंग और MRP देखें। ऑर्डर बनाने के लिए कार्टन जोड़ें।'
                : 'Check per-unit wholesale rate, carton packing, and MRP. Add cartons to build a quick WhatsApp order.'}
            </p>
          </div>

          <div className="flex items-center gap-2 self-start md:self-auto">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-bold transition ${
                viewMode === 'grid'
                  ? 'border-[#A80010] bg-[#A80010] text-white'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              {lang === 'hi' ? 'कार्ड्स' : 'Cards'}
            </button>
            <button
              type="button"
              onClick={() => setViewMode('table')}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-bold transition ${
                viewMode === 'table'
                  ? 'border-[#A80010] bg-[#A80010] text-white'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
              }`}
            >
              <TableIcon className="h-3.5 w-3.5" />
              {lang === 'hi' ? 'रेट टेबल' : 'Rate Table'}
            </button>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#D49B2A]/45 bg-[#D49B2A]/10 px-4 py-3 text-xs font-medium text-[#7A5309] dark:text-[#F4D078]">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <div className="space-y-1">
            <p>{lang === 'hi' ? BUSINESS_INFO.priceDisclaimerHi : BUSINESS_INFO.priceDisclaimerEn}</p>
            <p className="opacity-90">
              {lang === 'hi' ? BUSINESS_INFO.imageDisclaimerHi : BUSINESS_INFO.imageDisclaimerEn}
            </p>
          </div>
        </div>

        {/* Search + Category Filters */}
        <div className="mt-6 flex flex-col gap-3.5 lg:flex-row lg:items-center lg:justify-between">
          <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
            {CATEGORIES.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-bold transition ${
                    active
                      ? 'bg-[#111A3B] text-white dark:bg-[#F4D078] dark:text-[#111A3B]'
                      : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[#D49B2A]'
                  }`}
                >
                  {lang === 'hi' ? cat.labelHi : cat.labelEn}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={lang === 'hi' ? 'प्रोडक्ट या ब्रांड खोजें...' : 'Search product or brand...'}
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-2.5 pl-9 pr-3 text-base outline-none transition focus:border-[#D49B2A] sm:text-sm"
            />
          </div>
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-[var(--border-subtle)] py-12 text-center">
            <p className="font-semibold">
              {lang === 'hi' ? 'कोई प्रोडक्ट नहीं मिला' : 'No matching products found'}
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setSearch('');
              }}
              className="mt-3 text-xs font-bold text-[#A80010] underline"
            >
              {lang === 'hi' ? 'फ़िल्टर रीसेट करें' : 'Reset filters'}
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((p, idx) => {
              const qty = getCartonQty(p.sno);
              const marginPct = p.mrp > p.price ? Math.round(((p.mrp - p.price) / p.mrp) * 100) : null;
              return (
                <div
                  key={p.sno}
                  className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-2xs transition hover:border-[#D49B2A]/70"
                >
                  {/* Poster / Fallback Header */}
                  {p.image ? (
                    <button
                      type="button"
                      onClick={() => setActivePoster(p)}
                      aria-label={`View poster for ${p.name}`}
                      className="group relative aspect-[3/4] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)]"
                    >
                      <Image
                        src={p.image}
                        alt={`${p.name} (${p.quantity})`}
                        fill
                        priority={idx < 4}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                      <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-black/65 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
                        <Maximize2 className="h-3 w-3" />
                        {lang === 'hi' ? 'देखें' : 'Zoom'}
                      </span>
                    </button>
                  ) : (
                    <div className="relative flex aspect-[3/4] w-full flex-col items-center justify-center border-b border-[var(--border-subtle)] bg-gradient-to-br from-[#FFF8EB] to-[#F7E8C8] p-6 text-center dark:from-[#171F36] dark:to-[#111A3B]">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#A80010]/10 text-[#A80010] dark:bg-[#F4D078]/15 dark:text-[#F4D078]">
                        <Package className="h-7 w-7" />
                      </div>
                      <p className="mt-3 font-serif text-lg font-bold text-[#111A3B] dark:text-[#F4D078]">
                        {p.brand}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[var(--text-secondary)]">
                        {p.name}
                      </p>
                      <span className="mt-3 rounded-full border border-[#D49B2A]/45 bg-[var(--bg-surface)] px-3 py-1 text-xs font-bold text-[var(--text-primary)]">
                        {p.quantity}
                      </span>
                    </div>
                  )}

                  <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <span className="tabular-nums rounded-md bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] font-bold text-[var(--text-secondary)]">
                          #{p.sno} · {p.quantity}
                        </span>
                        {marginPct !== null && (
                          <span className="rounded-md bg-emerald-500/10 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                            {marginPct}% {lang === 'hi' ? 'मार्जिन' : 'margin'}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-2.5 text-base font-bold text-[var(--text-primary)]">
                        {p.name}
                      </h3>
                      <p className="mt-0.5 text-xs font-medium text-[var(--text-secondary)]">
                        {lang === 'hi'
                          ? `1 कार्टन = ${p.carton} पीस`
                          : `1 Carton = ${p.carton} pcs`}
                      </p>
                    </div>

                    <div className="mt-4 flex items-end justify-between border-t border-[var(--border-subtle)] pt-3.5">
                    <div>
                      <p className="text-[11px] font-medium text-[var(--text-secondary)]">
                        {lang === 'hi' ? 'होलसेल दर' : 'Wholesale Price'}
                      </p>
                      <div className="flex items-baseline gap-2">
                        <span className="tabular-nums font-serif text-xl font-extrabold text-[#A80010] dark:text-[#F4D078]">
                          {formatINR(p.price)}
                        </span>
                        <span className="tabular-nums text-xs text-[var(--text-secondary)] line-through">
                          MRP {formatINR(p.mrp)}
                        </span>
                      </div>
                    </div>

                    {qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => updateCartons(p.sno, 1)}
                        className="inline-flex min-h-[40px] items-center gap-1 rounded-xl bg-[#111A3B] px-3.5 py-2 text-xs font-bold text-white transition hover:bg-[#A80010] dark:bg-[#F4D078] dark:text-[#111A3B] dark:hover:bg-[#D49B2A]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        {lang === 'hi' ? 'कार्टन जोड़ें' : 'Add Carton'}
                      </button>
                    ) : (
                      <div className="inline-flex min-h-[40px] items-center rounded-xl border border-[#A80010] bg-[#A80010]/5">
                        <button
                          type="button"
                          onClick={() => updateCartons(p.sno, qty - 1)}
                          aria-label="Decrease cartons"
                          className="flex h-10 w-9 items-center justify-center text-[#A80010] dark:text-[#F4D078]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="tabular-nums px-2 text-xs font-extrabold text-[#A80010] dark:text-[#F4D078]">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartons(p.sno, qty + 1)}
                          aria-label="Increase cartons"
                          className="flex h-10 w-9 items-center justify-center text-[#A80010] dark:text-[#F4D078]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="mt-7 overflow-x-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="border-b border-[var(--border-subtle)] bg-[#111A3B] text-xs font-bold text-white">
                <tr>
                  <th className="px-4 py-3.5">S.No</th>
                  <th className="px-4 py-3.5">{lang === 'hi' ? 'प्रोडक्ट' : 'Product'}</th>
                  <th className="px-4 py-3.5">{lang === 'hi' ? 'पैक साइज़' : 'Quantity'}</th>
                  <th className="px-4 py-3.5">{lang === 'hi' ? 'कार्टन' : 'Carton'}</th>
                  <th className="px-4 py-3.5">{lang === 'hi' ? 'थोक दर' : 'Price'}</th>
                  <th className="px-4 py-3.5">MRP</th>
                  <th className="px-4 py-3.5 text-right">{lang === 'hi' ? 'ऑर्डर' : 'Order'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {filteredProducts.map((p) => {
                  const qty = getCartonQty(p.sno);
                  return (
                    <tr
                      key={p.sno}
                      className="transition-colors hover:bg-[var(--bg-subtle)]/60"
                    >
                      <td className="tabular-nums px-4 py-3 font-semibold text-[var(--text-secondary)]">
                        {p.sno}.
                      </td>
                      <td className="px-4 py-3 font-bold">
                        <div className="flex items-center gap-3">
                          {p.image ? (
                            <button
                              type="button"
                              onClick={() => setActivePoster(p)}
                              aria-label={`View poster for ${p.name}`}
                              className="relative h-12 w-9 shrink-0 overflow-hidden rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)]"
                            >
                              <Image
                                src={p.image}
                                alt={p.name}
                                fill
                                sizes="36px"
                                className="object-cover"
                              />
                            </button>
                          ) : (
                            <div className="flex h-12 w-9 shrink-0 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]">
                              <Package className="h-4 w-4" />
                            </div>
                          )}
                          <span>{p.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-[var(--text-secondary)]">{p.quantity}</td>
                      <td className="tabular-nums px-4 py-3 font-medium">{p.carton}</td>
                      <td className="tabular-nums px-4 py-3 font-extrabold text-[#A80010] dark:text-[#F4D078]">
                        {formatINR(p.price)}
                      </td>
                      <td className="tabular-nums px-4 py-3 text-[var(--text-secondary)]">
                        {formatINR(p.mrp)}
                      </td>
                      <td className="px-4 py-3 text-right">
                        {qty === 0 ? (
                          <button
                            type="button"
                            onClick={() => updateCartons(p.sno, 1)}
                            className="inline-flex items-center gap-1 rounded-lg bg-[#111A3B] px-2.5 py-1.5 text-xs font-bold text-white hover:bg-[#A80010] dark:bg-[#F4D078] dark:text-[#111A3B]"
                          >
                            <Plus className="h-3 w-3" />
                            Add
                          </button>
                        ) : (
                          <div className="inline-flex items-center rounded-lg border border-[#A80010]">
                            <button
                              type="button"
                              onClick={() => updateCartons(p.sno, qty - 1)}
                              className="px-2 py-1 text-[#A80010] dark:text-[#F4D078]"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="tabular-nums px-2 text-xs font-bold">{qty}</span>
                            <button
                              type="button"
                              onClick={() => updateCartons(p.sno, qty + 1)}
                              className="px-2 py-1 text-[#A80010] dark:text-[#F4D078]"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Desktop Order Summary Bar when cartons > 0 */}
        {totalCartons > 0 && (
          <>
            <div className="mt-8 hidden flex-col items-center justify-between gap-4 rounded-2xl border border-[#D49B2A] bg-[#111A3B] px-6 py-4 text-white shadow-lg sm:flex-row md:flex">
              <div className="flex items-center gap-3">
                <ShoppingBag className="h-6 w-6 text-[#F4D078]" />
                <div>
                  <p className="text-sm font-bold">
                    {totalCartons} {lang === 'hi' ? 'कार्टन चुने गए' : 'Carton(s) selected'}
                  </p>
                  <p className="text-xs text-white/75">
                    {lang === 'hi' ? 'अनुमानित ऑर्डर मूल्य:' : 'Estimated order value:'}{' '}
                    <span className="tabular-nums font-bold text-[#F4D078]">
                      {formatINR(estimatedTotal)}
                    </span>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="rounded-xl bg-[#A80010] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#7D000B]"
              >
                {lang === 'hi' ? 'ऑर्डर रिव्यू करें और भेजें' : 'Review & Send on WhatsApp'}
              </button>
            </div>

            {/* Mobile Sticky Bottom Order Bar */}
            <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#D49B2A]/60 bg-[#111A3B] px-4 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] text-white shadow-2xl md:hidden">
              <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold text-white/80">
                    {totalCartons} {lang === 'hi' ? 'कार्टन' : 'Carton(s)'}
                  </p>
                  <p className="tabular-nums font-serif text-base font-extrabold text-[#F4D078]">
                    {formatINR(estimatedTotal)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#A80010] px-4 py-2.5 text-xs font-bold text-white shadow-sm active:scale-95"
                >
                  <ShoppingBag className="h-4 w-4" />
                  {lang === 'hi' ? 'ऑर्डर भेजें' : 'Review Order'}
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Poster Lightbox Modal */}
      {activePoster && activePoster.image && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
          onClick={() => setActivePoster(null)}
        >
          <div
            className="relative flex max-h-[92dvh] w-full max-w-md flex-col overflow-hidden rounded-2xl border border-[#D49B2A]/50 bg-[var(--bg-surface)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-4 py-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-bold">{activePoster.name}</p>
                <p className="text-xs text-[var(--text-secondary)]">
                  {activePoster.quantity} · {formatINR(activePoster.price)} (MRP {formatINR(activePoster.mrp)})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActivePoster(null)}
                aria-label="Close poster preview"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg hover:bg-[var(--bg-subtle)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative aspect-[3/4] w-full bg-[var(--bg-subtle)]">
              <Image
                src={activePoster.image}
                alt={activePoster.name}
                fill
                sizes="(max-width: 640px) 100vw, 448px"
                className="object-contain"
              />
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-[var(--border-subtle)] px-4 py-3">
              <span className="text-xs font-semibold text-[var(--text-secondary)]">
                1 Carton = {activePoster.carton} pcs
              </span>
              <button
                type="button"
                onClick={() => {
                  const cur = getCartonQty(activePoster.sno);
                  updateCartons(activePoster.sno, cur + 1);
                  setActivePoster(null);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#A80010] px-4 py-2 text-xs font-bold text-white hover:bg-[#7D000B]"
              >
                <Plus className="h-3.5 w-3.5" />
                {lang === 'hi' ? 'कार्टन जोड़ें' : 'Add 1 Carton'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
