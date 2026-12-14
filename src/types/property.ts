export type PropertyPurpose = 'sale' | 'rent';
export type PropertyType = 'apartment' | 'villa' | 'townhouse' | 'penthouse' | 'office';
export type PropertyCity = 'Dubai' | 'Abu Dhabi' | 'Sharjah';
export type PropertyCompletion = 'ready' | 'off-plan';

export interface LocalizedText {
  ar: string;
  en: string;
}

export interface Property {
  id: string;
  slug: string;
  title: LocalizedText;
  description: LocalizedText;
  purpose: PropertyPurpose;
  type: PropertyType;
  city: PropertyCity;
  area: LocalizedText;
  price: number; // AED; for rent = yearly
  beds: number;
  baths: number;
  sizeSqft: number;
  amenities: string[];
  images: string[];
  lat: number;
  lng: number;
  featured: boolean;
  agentId: string;
  completion: PropertyCompletion;
  createdAt: string;
}

export interface Agent {
  id: string;
  name: LocalizedText;
  role: LocalizedText;
  phone: string;
  whatsapp: string;
  email: string;
  initials: string;
}
