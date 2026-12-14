import { properties } from '@/data/properties';
import type { Property } from '@/types/property';

export interface PropertyFilterParams {
  purpose?: string;
  type?: string;
  city?: string;
  minPrice?: string;
  maxPrice?: string;
  beds?: string;
  sort?: string;
}

export function filterProperties(params: PropertyFilterParams): Property[] {
  let result = [...properties];

  if (params.purpose && (params.purpose === 'sale' || params.purpose === 'rent')) {
    result = result.filter((p) => p.purpose === params.purpose);
  }

  if (params.type && params.type !== 'all') {
    result = result.filter((p) => p.type === params.type);
  }

  if (params.city && params.city !== 'all') {
    result = result.filter((p) => p.city === params.city);
  }

  const minPrice = params.minPrice ? Number(params.minPrice) : 0;
  if (!Number.isNaN(minPrice) && minPrice > 0) {
    result = result.filter((p) => p.price >= minPrice);
  }

  const maxPrice = params.maxPrice ? Number(params.maxPrice) : 0;
  if (!Number.isNaN(maxPrice) && maxPrice > 0) {
    result = result.filter((p) => p.price <= maxPrice);
  }

  if (params.beds && params.beds !== 'any') {
    const bedsNum = Number(params.beds);
    if (!Number.isNaN(bedsNum)) {
      if (bedsNum >= 4) {
        result = result.filter((p) => p.beds >= 4);
      } else {
        result = result.filter((p) => p.beds === bedsNum);
      }
    }
  }

  switch (params.sort) {
    case 'price-asc':
      result.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      result.sort((a, b) => b.price - a.price);
      break;
    case 'newest':
    default:
      result.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      break;
  }

  return result;
}

export function getPropertyBySlug(slug: string): Property | undefined {
  return properties.find((p) => p.slug === slug);
}

export function getSimilarProperties(property: Property, limit = 3): Property[] {
  return properties
    .filter((p) => p.id !== property.id && (p.city === property.city || p.type === property.type))
    .slice(0, limit);
}

export function getFeaturedProperties(limit = 6): Property[] {
  return properties.filter((p) => p.featured).slice(0, limit);
}
