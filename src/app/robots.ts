import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || 'https://dar-real-estate-two.vercel.app';
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/ar/admin', '/en/admin'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
