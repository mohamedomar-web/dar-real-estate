import { notFound } from 'next/navigation';
import { isValidLocale, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/getDictionary';
import { FavoritesClient } from '@/components/FavoritesClient';

export default async function FavoritesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const validLocale: Locale = locale;
  const dict = await getDictionary(validLocale);

  return <FavoritesClient locale={validLocale} dict={dict} />;
}
