'use client';

import type { Dictionary } from '@/i18n/getDictionary';
import { siteConfig } from '@/config/site';

export function FloatingWhatsApp({ dict }: { dict: Dictionary }) {
  const url = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    dict.home.ctaPrefill
  )}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={dict.home.ctaBtn}
      className="group fixed bottom-20 end-5 z-40 flex items-center gap-3 md:bottom-6 md:end-6 print:hidden"
    >
      {/* Desktop hover tooltip */}
      <span className="pointer-events-none hidden items-center gap-2 rounded-full border border-[#C8A96A]/40 bg-[#0F1B2D] px-3.5 py-1.5 text-xs font-semibold text-white opacity-0 shadow-lg transition-all duration-300 group-hover:opacity-100 md:inline-flex">
        <span className="h-2 w-2 rounded-full bg-[#25D366]" />
        <span>{dict.home.ctaBtn}</span>
      </span>

      {/* Button + dual smooth expanding ripple rings */}
      <span className="relative flex h-14 w-14 items-center justify-center">
        <span
          aria-hidden="true"
          className="animate-whatsapp-ripple absolute inset-0 rounded-full bg-[#25D366]/45"
        />
        <span
          aria-hidden="true"
          className="animate-whatsapp-ripple-delayed absolute inset-0 rounded-full bg-[#25D366]/35"
        />
        <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#25D366] to-[#128C7E] text-white ring-2 ring-white/40 shadow-[0_10px_28px_-4px_rgba(37,211,102,0.55)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:scale-105">
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-7 w-7"
            aria-hidden="true"
          >
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.8 14.08c-.24.68-1.41 1.3-1.96 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.37-5.15-4.57-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.61-.38.81-.38.2 0 .41 0 .59.01.19.01.44-.07.69.53.26.62.88 2.15.96 2.31.08.16.13.35.03.55-.1.2-.15.33-.3.51-.15.18-.32.4-.45.54-.15.15-.31.31-.13.61.18.3.79 1.3 1.7 2.11 1.17 1.04 2.16 1.36 2.46 1.51.3.15.48.13.66-.08.18-.2.76-.89.96-1.19.2-.3.41-.25.69-.15.28.1 1.78.84 2.09.99.3.15.51.23.58.35.08.13.08.73-.16 1.41z" />
          </svg>
        </span>
      </span>
    </a>
  );
}
