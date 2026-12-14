import type { MetadataRoute } from 'next';
import { locales } from '@/i18n/config';
import { properties } from '@/data/properties';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://dar-real-estate.vercel.app';

  const staticRoutes = locales.flatMap((locale) => [
    { url: `${baseUrl}/${locale}`, lastModified: new Date() },
    { url: `${baseUrl}/${locale}/properties`, lastModified: new Date() },
    { url: `${baseUrl}/${locale}/off-plan`, lastModified: new Date() },
    { url: `${baseUrl}/${locale}/compare`, lastModified: new Date() },
    { url: `${baseUrl}/${locale}/favorites`, lastModified: new Date() },
  ]);

  const propertyRoutes = locales.flatMap((locale) =>
    properties.map((p) => ({
      url: `${baseUrl}/${locale}/properties/${p.slug}`,
      lastModified: new Date(p.createdAt),
    }))
  );

  return [...staticRoutes, ...propertyRoutes];
}
