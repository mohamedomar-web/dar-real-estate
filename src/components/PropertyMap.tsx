'use client';

import Link from 'next/link';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import type { Property } from '@/types/property';
import type { Locale } from '@/i18n/config';
import { formatPrice } from '@/lib/format';

function createPriceIcon(priceText: string) {
  return L.divIcon({
    className: 'dar-price-marker',
    html: `<div style="background:#0F1B2D;color:#fff;padding:4px 10px;border-radius:9999px;font-size:11px;font-weight:700;white-space:nowrap;border:2px solid #C8A96A;box-shadow:0 4px 10px rgba(0,0,0,0.25);">${priceText}</div>`,
    iconSize: [90, 28],
    iconAnchor: [45, 14],
  });
}

export default function PropertyMap({
  properties,
  locale,
  heightClass = 'h-[560px]',
}: {
  properties: Property[];
  locale: Locale;
  heightClass?: string;
}) {
  const center: [number, number] =
    properties.length > 0
      ? [properties[0].lat, properties[0].lng]
      : [25.1972, 55.2744];

  return (
    <div dir="ltr" className={`${heightClass} w-full overflow-hidden rounded-2xl border border-slate-200 shadow-sm`}>
      <MapContainer
        center={center}
        zoom={properties.length === 1 ? 13 : 10}
        scrollWheelZoom={false}
        className="h-full w-full z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {properties.map((p) => {
          const shortPrice =
            p.price >= 1000000
              ? `${(p.price / 1000000).toFixed(1)}M AED`
              : `${Math.round(p.price / 1000)}K AED`;

          return (
            <Marker
              key={p.id}
              position={[p.lat, p.lng]}
              icon={createPriceIcon(shortPrice)}
            >
              <Popup>
                <div className="min-w-[180px] text-start">
                  <p className="text-xs font-bold text-[#0F1B2D]">{p.title[locale]}</p>
                  <p className="mt-1 text-xs font-semibold text-[#B08E4B]">
                    {formatPrice(p.price, locale)}
                  </p>
                  <Link
                    href={`/${locale}/properties/${p.slug}`}
                    className="mt-2 inline-block text-xs font-bold text-[#0F1B2D] underline"
                  >
                    {locale === 'ar' ? 'عرض التفاصيل' : 'View Details'}
                  </Link>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}
