<div align="center">

# 🏛️ DAR Real Estate | دار للعقارات

**Bilingual (AR RTL / EN LTR) Luxury Real Estate Platform & Lead CRM — UAE & Saudi Arabia**  
*Next.js 16 App Router · TypeScript · Tailwind CSS v4 · Interactive Leaflet Map · MongoDB Atlas · Telegram Bot Alerts*

[![Live Website](https://img.shields.io/badge/Live%20Website-Visit%20Site-C8A96A?style=for-the-badge&logo=vercel&logoColor=0F1B2D)](https://dar-real-estate-two.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![MongoDB Atlas](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/atlas)

</div>

---

## 📖 Overview | نظرة عامة

**DAR Real Estate** is a full-stack, bilingual (Arabic RTL & English LTR) luxury real estate platform and lead-management CRM built for property agencies operating across the **UAE and Saudi Arabia** (Dubai, Abu Dhabi, Sharjah, Riyadh, and Jeddah).

**دار للعقارات** هي منصة عقارية متكاملة ثنائية اللغة (عربي RTL / إنجليزي LTR) ونظام إدارة عملاء (CRM) مصمم لشركات التسويق والتطوير العقاري في **الإمارات والسعودية** (دبي، أبوظبي، الشارقة، الرياض، وجدة).

---

## 🎯 Business Impact

- **Challenge:** Real estate agencies in the GCC lose high-intent buyers due to slow template websites, broken Arabic RTL layouts, lack of regulatory trust signals (DLD / FAL), and disconnected inquiry forms.
- **Solution:** Engineered a mobile-first Next.js 16 platform featuring URL-synced filtering, an interactive Leaflet price-pill map, DLD/FAL permit verification cards, multi-currency (`AED`/`USD`/`SAR`) and area-unit (`sq ft`/`m²`) switching, Mortgage & Net ROI calculators, side-by-side property comparison, printable PDF brochures, instant Telegram Bot lead alerts, and a role-protected Admin CRM backed by MongoDB Atlas.
- **Outcome:** A fast, conversion-focused buyer journey from discovery to viewing booking (In-Person or Video Tour), with every lead captured in a unified pipeline (`New → Contacted → Viewing → Closed`).

---

## ✨ Key Features

- **UAE & Saudi Arabia Portfolio:** 24 verified listings across Dubai, Abu Dhabi, Sharjah, Riyadh, and Jeddah, with **DLD / Trakheesi** (UAE) and **FAL** (KSA) regulatory permit badges.
- **Bilingual AR (RTL) & EN (LTR):** Instant language switching preserving the current route and active search filters.
- **Multi-Currency (`AED` / `USD` / `SAR`) & Area Unit (`sq ft` / `m²`):** Real-time conversion across all listings, details, off-plan developments, comparison tables, and calculators.
- **Off-Plan Developments (`/[locale]/off-plan`):** Flagship GCC developments with visual payment-plan progress bars (`Down Payment → Construction → Handover`), expected ROI, and WhatsApp brochure requests.
- **Interactive Map & Grid Explorer (`/[locale]/properties`):** Split-screen OpenStreetMap (Leaflet) with custom price-pill markers and URL-synced filters.
- **Property Details & Tools (`/[locale]/properties/[slug]`):** Lightbox gallery, Mortgage & Net ROI calculators, In-Person / Video Tour booking, printable PDF brochure, and prefilled WhatsApp advisor links.
- **Side-by-Side Comparison (`/[locale]/compare`) & Favorites (`/[locale]/favorites`):** Compare up to 3 properties or bookmark favorites persistently.
- **Admin CRM & Telegram Alerts (`/[locale]/admin`):** Role-based CRM (`owner` & `evaluator` roles) backed by MongoDB Atlas, plus instant HTML-escaped Telegram Bot notifications on every new lead.

---

## 🛡️ Security & Privacy Architecture

- **Signed JWT Sessions:** `HS256` tokens via `jose` stored in `httpOnly`, `sameSite: 'strict'`, `secure` (in production) cookies (`dar_session`).
- **Role-Based Access & PII Masking:** `owner` sessions (`ADMIN_PASSWORD`) view full lead data; `evaluator` sessions (`DEMO_PASSWORD`, `demo1234` for `/ar/admin` evaluation) receive server-side masked phone numbers, emails, and truncated messages.
- **Timing-Safe Authentication:** Passwords are SHA-256 hashed and compared using `crypto.timingSafeEqual`.
- **Atomic Rate Limiting:** MongoDB TTL-backed rate limits (`5 req / 15 min` on login, `5 req / 10 min` on lead submission, `30 req / 5 min` on status updates) with SHA-256 hashed client IPs—raw IPs are never stored.
- **Input Validation, Size Caps & Honeypot:** Strict `zod` schemas, `readJsonBody` content-type (`415`) and payload-size (`413`) enforcement, plus a hidden `website` honeypot field.
- **CSRF & Cache Hardening:** `Origin` header validation (`assertSameOrigin`) on all mutating routes (`POST`, `PATCH`) and `Cache-Control: no-store, private` on sensitive endpoints.
- **Security Headers & CSP:** `Content-Security-Policy`, `Strict-Transport-Security`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Cross-Origin-Opener-Policy: same-origin`, `Cross-Origin-Resource-Policy: same-origin`, `Referrer-Policy`, and `Permissions-Policy` in `next.config.ts` (`poweredByHeader: false`).
- **Database Hardening:** `mongoose.set('sanitizeFilter', true)`, `ObjectId` validation, and a **90-day TTL index** on leads.

---

## 🔍 Technical SEO

- Dynamic `sitemap.xml` and `robots.txt` configured for `https://dar-real-estate-two.vercel.app`.
- `canonical` URLs and `hreflang` (`ar`, `en`, `x-default`) across all public pages.
- **JSON-LD Structured Data (Schema.org):** `RealEstateAgent` on home pages and `RealEstateListing` + `BreadcrumbList` on property detail pages.
- Full **OpenGraph** and **Twitter (`summary_large_image`)** social cards.

---

## ⚙️ Environment Variables

| Variable | Required | Description |
| :--- | :---: | :--- |
| `MONGODB_URI` | Yes | MongoDB Atlas connection string (`mongodb+srv://...`) |
| `SESSION_SECRET` | Yes | Secret key (min 16 chars) for signing JWT sessions |
| `ADMIN_PASSWORD` | Yes | Private password for full `owner` CRM access |
| `DEMO_PASSWORD` | No | Evaluator password for masked CRM access (defaults to `demo1234`) |
| `NEXT_PUBLIC_SITE_URL` | Yes | Canonical URL (`https://dar-real-estate-two.vercel.app`) |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | No | WhatsApp number for CTAs (digits only) |
| `TELEGRAM_BOT_TOKEN` | No | Telegram Bot token for instant lead alerts |
| `TELEGRAM_CHAT_ID` | No | Target Telegram chat/group ID for alerts |

---

## 🗂️ Architecture

```text
src/
├── app/
│   ├── [locale]/
│   │   ├── page.tsx                 # Home (Hero search, featured, areas, stats, JSON-LD)
│   │   ├── properties/page.tsx      # Listings (URL-synced filters + Grid/Map toggle)
│   │   ├── properties/[slug]/       # Details (Gallery, DLD/FAL, map, Mortgage/ROI, PDF)
│   │   ├── off-plan/page.tsx        # Off-Plan developments & payment-plan bars
│   │   ├── compare/page.tsx         # Side-by-side property comparison (up to 3)
│   │   ├── favorites/page.tsx       # Saved properties
│   │   └── admin/page.tsx           # Role-protected CRM dashboard
│   ├── api/
│   │   ├── leads/route.ts           # POST (public + Telegram) & GET (authenticated)
│   │   ├── leads/[id]/route.ts      # PATCH lead status
│   │   └── admin/{login,logout}/    # Signed JWT cookie auth
│   ├── icon.svg                     # Custom architectural SVG favicon
│   ├── robots.ts                    # Dynamic robots.txt
│   └── sitemap.ts                   # Bilingual sitemap.xml with hreflang
├── components/                      # UI, Map, Calculators, Compare, FloatingWhatsApp
├── context/                         # CurrencyContext, CompareContext, FavoritesContext
├── data/                            # 24 UAE & KSA listings, 4 off-plan projects, 4 advisors
├── i18n/                            # AR (RTL) & EN (LTR) dictionaries & config
└── lib/                             # Auth, rateLimit, security, validation, telegram, leadStore
```

---

## 🚀 Getting Started

```bash
git clone https://github.com/mohamedomar-web/dar-real-estate.git
cd dar-real-estate
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000` (automatically redirects to `/ar`).
