export type PropertyPurpose = 'sale' | 'rent';
export type PropertyType = 'apartment' | 'villa' | 'townhouse' | 'penthouse' | 'office';
export type PropertyCity = 'Dubai' | 'Abu Dhabi' | 'Sharjah' | 'Riyadh' | 'Jeddah';
export type PropertyCompletion = 'ready' | 'off-plan';
export type PropertyCountry = 'UAE' | 'KSA';
export type PermitAuthority = 'DLD' | 'FAL';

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
  country: PropertyCountry;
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
  verified: boolean;
  permitAuthority: PermitAuthority;
  permitNumber: string;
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
