import Link from 'next/link';
import { MapPin, Phone, Mail } from 'lucide-react';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/getDictionary';
import { BrandLogo } from '@/components/BrandLogo';

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <footer className="border-t border-slate-200 bg-[#0F1B2D] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5">
              <BrandLogo variant="light" className="h-10 w-10 shrink-0" />
              <span className="text-lg font-bold text-white">{dict.brand.name}</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">{dict.footer.about}</p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              {dict.footer.quickLinks}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href={`/${locale}/properties?purpose=sale`} className="hover:text-[#C8A96A]">
                  {dict.nav.buy}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/properties?purpose=rent`} className="hover:text-[#C8A96A]">
                  {dict.nav.rent}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/off-plan`} className="hover:text-[#C8A96A]">
                  {dict.nav.offPlan}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/favorites`} className="hover:text-[#C8A96A]">
                  {dict.nav.favorites}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/admin`} className="hover:text-[#C8A96A]">
                  {dict.nav.admin}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              {dict.footer.contact}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A96A]" />
                <span>{dict.footer.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#C8A96A]" />
                <span dir="ltr">+971 4 000 0000</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#C8A96A]" />
                <span>hello@dar-realestate.ae</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800 pt-6 text-center text-xs text-slate-500">
          {dict.footer.rights} — 2026
        </div>
      </div>
    </footer>
  );
}
