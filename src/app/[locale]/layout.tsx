import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Cairo, Inter } from 'next/font/google';
import { notFound } from 'next/navigation';
import { locales, isValidLocale, getDirection, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/getDictionary';
import { FavoritesProvider } from '@/context/FavoritesContext';
import { CurrencyProvider } from '@/context/CurrencyContext';
import { CompareProvider } from '@/context/CompareContext';
import { CompareBar } from '@/components/CompareBar';
import { FloatingWhatsApp } from '@/components/FloatingWhatsApp';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cairo',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const validLocale: Locale = isValidLocale(locale) ? locale : 'ar';
  const dict = await getDictionary(validLocale);

  return {
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_SITE_URL || 'https://dar-real-estate-two.vercel.app'
    ),
    title: {
      default: `${dict.brand.name} | ${dict.brand.tagline}`,
      template: `%s | ${dict.brand.name}`,
    },
    description: dict.hero.subtitle,
    alternates: {
      canonical: `/${validLocale}`,
      languages: {
        ar: '/ar',
        en: '/en',
        'x-default': '/ar',
      },
    },
    openGraph: {
      type: 'website',
      locale: validLocale === 'ar' ? 'ar_AE' : 'en_AE',
      siteName: dict.brand.name,
      title: `${dict.brand.name} | ${dict.brand.tagline}`,
      description: dict.hero.subtitle,
      images: ['/images/hero-dubai-skyline.webp'],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${dict.brand.name} | ${dict.brand.tagline}`,
      description: dict.hero.subtitle,
      images: ['/images/hero-dubai-skyline.webp'],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const dir = getDirection(locale);
  const dict = await getDictionary(locale);

  return (
    <html lang={locale} dir={dir} className={`${cairo.variable} ${inter.variable}`}>
      <body
        className={`min-h-screen flex flex-col bg-[#FAF8F5] text-[#0F1B2D] antialiased ${
          locale === 'ar' ? 'font-[family-name:var(--font-cairo)]' : 'font-[family-name:var(--font-inter)]'
        }`}
      >
        <CurrencyProvider>
          <FavoritesProvider>
            <CompareProvider>
              <Header locale={locale} dict={dict} />
              <main className="min-w-0 flex-1 overflow-x-clip">{children}</main>
              <CompareBar locale={locale} dict={dict} />
              <FloatingWhatsApp dict={dict} />
              <Footer locale={locale} dict={dict} />
            </CompareProvider>
          </FavoritesProvider>
        </CurrencyProvider>
      </body>
    </html>
  );
}
