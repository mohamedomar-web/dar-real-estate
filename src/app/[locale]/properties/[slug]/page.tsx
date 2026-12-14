import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  BedDouble,
  Bath,
  Maximize2,
  MapPin,
  Check,
  Phone,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { locales, isValidLocale, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/getDictionary';
import { properties } from '@/data/properties';
import { getAgentById } from '@/data/agents';
import { getPropertyBySlug, getSimilarProperties } from '@/lib/properties';
import { formatNumber, formatLocation } from '@/lib/format';
import { PriceDisplay } from '@/components/PriceDisplay';
import { PropertyGallery } from '@/components/PropertyGallery';
import { MortgageCalculator } from '@/components/MortgageCalculator';
import { InquiryForm } from '@/components/InquiryForm';
import { PropertyDetailMap } from '@/components/PropertyDetailMap';
import { PropertyCard } from '@/components/PropertyCard';
import { AreaDisplay } from '@/components/AreaDisplay';
import { PrintBrochureButton } from '@/components/PrintBrochureButton';

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    properties.map((p) => ({ locale, slug: p.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const validLocale: Locale = isValidLocale(locale) ? locale : 'ar';
  const property = getPropertyBySlug(slug);
  if (!property) return {};

  return {
    title: property.title[validLocale],
    description: property.description[validLocale],
    alternates: {
      canonical: `/${validLocale}/properties/${slug}`,
      languages: {
        ar: `/ar/properties/${slug}`,
        en: `/en/properties/${slug}`,
      },
    },
    openGraph: {
      type: 'article',
      title: property.title[validLocale],
      description: property.description[validLocale],
      images: [property.images[0]],
    },
    twitter: {
      card: 'summary_large_image',
      title: property.title[validLocale],
      description: property.description[validLocale],
      images: [property.images[0]],
    },
  };
}

export default async function PropertyDetailsPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) notFound();

  const validLocale: Locale = locale;
  const property = getPropertyBySlug(slug);
  if (!property) notFound();

  const dict = await getDictionary(validLocale);
  const agent = getAgentById(property.agentId);
  const similar = getSimilarProperties(property, 3);
  const BackIcon = validLocale === 'ar' ? ArrowRight : ArrowLeft;

  const whatsappText = encodeURIComponent(
    `${dict.details.agent.whatsappPrefill} ${property.title[validLocale]}`
  );
  const whatsappUrl = `https://wa.me/${agent.whatsapp}?text=${whatsappText}`;
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || 'https://dar-real-estate-two.vercel.app';

  const listingSchema = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateListing',
    name: property.title[validLocale],
    description: property.description[validLocale],
    url: `${baseUrl}/${validLocale}/properties/${property.slug}`,
    image: property.images.map((img) => `${baseUrl}${img}`),
    offers: {
      '@type': 'Offer',
      price: property.price,
      priceCurrency: 'AED',
      availability: 'https://schema.org/InStock',
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: property.area[validLocale],
      addressRegion: property.city,
      addressCountry: property.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: property.lat,
      longitude: property.lng,
    },
    numberOfBedrooms: property.beds,
    floorSize: {
      '@type': 'QuantitativeValue',
      value: property.sizeSqft,
      unitCode: 'FTK',
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: dict.nav.home,
        item: `${baseUrl}/${validLocale}`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: dict.nav.properties,
        item: `${baseUrl}/${validLocale}/properties`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: property.title[validLocale],
        item: `${baseUrl}/${validLocale}/properties/${property.slug}`,
      },
    ],
  };

  return (
    <div className="pb-24 md:pb-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(listingSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Back Link & Brochure */}
        <div className="flex items-center justify-between gap-4 print:hidden">
          <Link
            href={`/${validLocale}/properties`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 transition hover:text-[#0F1B2D]"
          >
            <BackIcon className="h-4 w-4" />
            <span>{dict.details.backToListings}</span>
          </Link>
          <PrintBrochureButton label={dict.details.brochure} />
        </div>

        {/* Title & Price Header */}
        <div className="mt-4 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#0F1B2D] px-3 py-1 text-xs font-semibold text-white">
                {dict.purpose[property.purpose]}
              </span>
              <span className="rounded-full bg-[#C8A96A]/20 px-3 py-1 text-xs font-semibold text-[#B08E4B]">
                {dict.types[property.type]}
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                {dict.completion[property.completion]}
              </span>
            </div>
            <h1 className="mt-3 text-2xl font-bold text-[#0F1B2D] sm:text-3xl">
              {property.title[validLocale]}
            </h1>
            <p className="mt-1.5 flex items-center gap-1.5 text-sm text-slate-500">
              <MapPin className="h-4 w-4 text-[#C8A96A]" />
              <span>{formatLocation(property, validLocale, dict)}</span>
            </p>
          </div>

          <div className="lg:text-end">
            <p className="text-2xl font-bold text-[#0F1B2D] sm:text-3xl">
              <PriceDisplay amountAed={property.price} locale={validLocale} />
            </p>
            {property.purpose === 'rent' && (
              <p className="text-xs text-slate-500">{dict.properties.perYear}</p>
            )}
          </div>
        </div>

        {/* Main Grid */}
        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          {/* Left/Main Column */}
          <div className="space-y-6 lg:col-span-8">
            <PropertyGallery images={property.images} title={property.title[validLocale]} />

            {/* Specs Grid */}
            <div className="grid grid-cols-3 gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FAF8F5] text-[#C8A96A]">
                  <BedDouble className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">{dict.properties.beds}</p>
                  <p className="text-sm font-bold text-[#0F1B2D]">
                    {property.beds === 0
                      ? dict.properties.studio
                      : formatNumber(property.beds, validLocale)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FAF8F5] text-[#C8A96A]">
                  <Bath className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">{dict.properties.baths}</p>
                  <p className="text-sm font-bold text-[#0F1B2D]">
                    {formatNumber(property.baths, validLocale)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FAF8F5] text-[#C8A96A]">
                  <Maximize2 className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">{dict.properties.sqft}</p>
                  <p className="text-sm font-bold text-[#0F1B2D]">
                    <AreaDisplay
                      sizeSqft={property.sizeSqft}
                      locale={validLocale}
                      sqftLabel={dict.properties.sqft}
                      sqmLabel={dict.properties.sqm}
                    />
                  </p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-bold text-[#0F1B2D]">{dict.details.description}</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {property.description[validLocale]}
              </p>
            </div>

            {/* Amenities */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-bold text-[#0F1B2D]">{dict.details.amenities}</h2>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {property.amenities.map((key) => {
                  const label =
                    dict.amenitiesList[key as keyof typeof dict.amenitiesList] || key;
                  return (
                    <div key={key} className="flex items-center gap-2 text-sm text-slate-700">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span>{label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Location Map */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-lg font-bold text-[#0F1B2D]">{dict.details.location}</h2>
              <PropertyDetailMap property={property} locale={validLocale} />
            </div>

            {/* Mortgage Calculator */}
            {property.purpose === 'sale' && (
              <MortgageCalculator price={property.price} locale={validLocale} dict={dict} />
            )}
          </div>

          {/* Right/Sidebar Column */}
          <div className="space-y-6 lg:col-span-4">
            <div className="space-y-6">
              {/* Agent Card */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-wider text-[#B08E4B]">
                  {dict.details.agent.title}
                </p>
                <div className="mt-4 flex items-center gap-3.5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0F1B2D] text-sm font-bold text-[#C8A96A]">
                    {agent.initials}
                  </div>
                  <div>
                    <p className="text-base font-bold text-[#0F1B2D]">{agent.name[validLocale]}</p>
                    <p className="text-xs text-slate-500">{agent.role[validLocale]}</p>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-emerald-700"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>{dict.details.agent.whatsapp}</span>
                  </a>
                  <a
                    href={`tel:${agent.phone.replace(/\s+/g, '')}`}
                    className="flex items-center justify-center gap-2 rounded-xl border border-[#0F1B2D] px-4 py-2.5 text-xs font-bold text-[#0F1B2D] transition hover:bg-[#0F1B2D] hover:text-white"
                  >
                    <Phone className="h-4 w-4" />
                    <span>{dict.details.agent.call}</span>
                  </a>
                </div>
              </div>

              {/* Regulatory Permit Card */}
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5 shadow-sm">
                <div className="flex items-center gap-2 text-emerald-800">
                  <ShieldCheck className="h-5 w-5 text-emerald-600" />
                  <p className="text-xs font-bold uppercase tracking-wider">
                    {dict.details.permit.verifiedBadge}
                  </p>
                </div>
                <p className="mt-2 text-xs font-medium text-slate-700">
                  {property.permitAuthority === 'DLD'
                    ? dict.details.permit.dld
                    : dict.details.permit.fal}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {dict.details.permit.number}:{' '}
                  <span dir="ltr" className="font-mono font-bold text-[#0F1B2D]">
                    {property.permitNumber}
                  </span>
                </p>
              </div>

              {/* Inquiry Form */}
              <div className="print:hidden">
                <InquiryForm propertyId={property.id} dict={dict} />
              </div>
            </div>
          </div>
        </div>

        {/* Similar Properties */}
        {similar.length > 0 && (
          <section className="mt-16 border-t border-slate-200 pt-12 print:hidden">
            <h2 className="text-2xl font-bold text-[#0F1B2D]">{dict.details.similarTitle}</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {similar.map((item) => (
                <PropertyCard key={item.id} property={item} locale={validLocale} dict={dict} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Mobile Sticky Bottom Bar */}
      <div className="fixed bottom-0 start-0 end-0 z-30 flex items-center justify-between gap-3 border-t border-slate-200 bg-white/95 px-4 py-3 backdrop-blur-md md:hidden print:hidden">
        <div>
          <p className="text-sm font-bold text-[#0F1B2D]">
            <PriceDisplay amountAed={property.price} locale={validLocale} />
          </p>
          {property.purpose === 'rent' && (
            <p className="text-[10px] text-slate-500">{dict.properties.perYear}</p>
          )}
        </div>
        <div className="flex items-center gap-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-2 text-xs font-bold text-white"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>{dict.details.agent.whatsapp}</span>
          </a>
          <a
            href={`tel:${agent.phone.replace(/\s+/g, '')}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0F1B2D] px-4 py-2 text-xs font-bold text-white"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>{dict.details.agent.call}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
