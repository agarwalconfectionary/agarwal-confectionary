'use client';

import React, { useState } from 'react';
import { Snowflake, Sparkles, X } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';

export const FestiveBanner: React.FC = () => {
  const { lang } = useLanguage();
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="relative z-40 border-b border-[#D49B2A]/40 bg-gradient-to-r from-[#0F3D2E] via-[#14533C] to-[#7D000B] px-4 py-2 text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 text-xs font-semibold sm:justify-center">
        <div className="flex items-center gap-2">
          <Snowflake className="h-3.5 w-3.5 shrink-0 text-[#BAE6FD]" />
          <span>
            {lang === 'hi'
              ? 'विंटर व क्रिसमस स्पेशल — टॉफी जार, बिस्कुट और शुद्ध घी पर शानदार होलसेल दरें!'
              : 'Winter & Christmas Wholesale Specials — Bulk rates on Toffee Jars, Biscuits & Pure Ghee!'}
          </span>
          <Sparkles className="hidden h-3.5 w-3.5 shrink-0 text-[#F4D078] sm:inline" />
        </div>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss festive banner"
          className="rounded p-0.5 text-white/75 hover:bg-white/15 hover:text-white sm:absolute sm:right-4"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};
