import type { MetadataRoute } from 'next';
import { locales } from '@/i18n/config';
import { properties } from '@/data/properties';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || 'https://dar-real-estate-two.vercel.app';

  const staticPaths = ['', '/properties', '/off-plan'];

  const staticRoutes = locales.flatMap((locale) =>
    staticPaths.map((path) => ({
      url: `${baseUrl}/${locale}${path}`,
      lastModified: new Date('2026-12-14'),
      alternates: {
        languages: {
          ar: `${baseUrl}/ar${path}`,
          en: `${baseUrl}/en${path}`,
        },
      },
    }))
  );

  const propertyRoutes = locales.flatMap((locale) =>
    properties.map((p) => ({
      url: `${baseUrl}/${locale}/properties/${p.slug}`,
      lastModified: new Date(p.createdAt),
      alternates: {
        languages: {
          ar: `${baseUrl}/ar/properties/${p.slug}`,
          en: `${baseUrl}/en/properties/${p.slug}`,
        },
      },
    }))
  );

  return [...staticRoutes, ...propertyRoutes];
}
