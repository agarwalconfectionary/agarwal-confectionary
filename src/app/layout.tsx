import type { Metadata } from 'next';
import { Fraunces, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/hooks/useLanguage';
import { OrderCartProvider } from '@/hooks/useOrderCart';

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['600', '700', '800'],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'Agarwal Confectionary | Wholesale FMCG & Confectionery Distributor, Jaipur',
  description:
    'Agarwal Confectionary — Road Number 9, Sikar Road, Jaipur. Wholesale distributor for Toffeeman, Lotus, SiL Noodles & Ketchup, Dairy Krishna Ghee, Enzo, Glimmer & Biscuits. Call 9119298120.',
  icons: {
    icon: '/logo.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${jakarta.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased selection:bg-[#A80010] selection:text-white">
        <LanguageProvider>
          <OrderCartProvider>{children}</OrderCartProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
