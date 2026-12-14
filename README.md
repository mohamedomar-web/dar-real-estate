<div align="center">

# 🏛️ DAR Real Estate | دار للعقارات

**Bilingual (AR RTL / EN LTR) Luxury Real Estate Platform & Lead CRM**  
*Next.js App Router · TypeScript · Tailwind CSS · Interactive Leaflet Map · MongoDB / Zero-Setup Demo Mode*

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20Site-C8A96A?style=for-the-badge&logo=vercel&logoColor=0F1B2D)](https://dar-real-estate-two.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Optional-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)

</div>

---

## 📖 Overview | نظرة عامة

**DAR Real Estate** is a full-stack, bilingual (Arabic RTL & English LTR) real estate showcase and lead-management platform tailored for luxury property agencies in the **UAE & Gulf market** (Dubai, Abu Dhabi, Sharjah).

**دار للعقارات** هي منصة عقارية متكاملة ثنائية اللغة (عربي RTL / إنجليزي LTR) مصممة خصيصاً لشركات التسويق والتطوير العقاري في **الإمارات والخليج**، تجمع بين تجربة تصفح فاخرة للعملاء ولوحة تحكم (CRM) لإدارة طلبات المعاينة.

---

## 🎯 Case Study (For Agency Owners)

- **The Problem:** Real estate agencies in the Gulf lose high-intent leads due to slow, template-based websites, broken Arabic RTL layouts, and disconnected inquiry forms that never reach sales advisors on time.
- **The Solution:** Built a fast, mobile-first Next.js platform with instant URL-synced filtering, an interactive Leaflet price-pill map, a built-in mortgage calculator, one-tap WhatsApp deep links prefilled with the property title, and a protected Admin CRM dashboard.
- **The Result:** Zero-friction buyer journey from discovery to viewing request, with all leads captured in one pipeline (`New → Contacted → Viewing → Closed`).

---

## 🔐 Demo Admin Credentials

- **Admin CRM URL:** `/ar/admin` or `/en/admin`
- **Public Demo Password:** `demo1234` *(opens `demo` role with server-side PII masking)*
- **Owner Role:** Private password set via `ADMIN_PASSWORD` *(sees full unmasked lead data)*

---

## 🛡️ Security & Privacy Architecture

- **Signed JWT Sessions:** `HS256` tokens via `jose` stored in `httpOnly`, `sameSite: 'strict'`, `secure` (in production) cookies (`dar_session`).
- **Role-Based PII Masking:** `demo` sessions receive masked phone numbers, emails, and truncated messages directly from the server—raw PII never leaves the backend.
- **Timing-Safe Password Check:** Passwords are SHA-256 hashed and compared with `crypto.timingSafeEqual`.
- **Rate Limiting:** Sliding/TTL rate limits (`5 req / 15 min` on login, `5 req / 10 min` on lead submission) backed by MongoDB TTL collection (or in-memory in dev). Client IPs are SHA-256 hashed; raw IPs are never stored.
- **Input Validation & Honeypot:** Strict `zod` schemas on all API routes + hidden `website` honeypot field to block automated spam.
- **CSRF Protection:** `Origin` header validation (`assertSameOrigin`) on all mutating routes (`POST`, `PATCH`).
- **Security Headers & CSP:** `Content-Security-Policy`, `Strict-Transport-Security`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, and `Permissions-Policy` configured in `next.config.ts` (`poweredByHeader: false`). *(Note: `unsafe-inline` is used for scripts/styles to remain compatible with Next.js Partial Prerendering / Cache Components.)*
- **Database Hardening & Retention:** `mongoose.set('sanitizeFilter', true)`, `ObjectId` validation, and a **90-day TTL index** on leads for automatic data retention.

---

## ⚙️ Environment Variables

| Variable | Required | Description |
| :--- | :---: | :--- |
| `MONGODB_URI` | Prod | MongoDB Atlas connection string (`mongodb+srv://...`) |
| `SESSION_SECRET` | Prod | Secret key (min 16 chars) for signing JWT sessions |
| `ADMIN_PASSWORD` | Prod | Private password for full `owner` CRM access |
| `DEMO_PASSWORD` | No | Public demo password (defaults to `demo1234`) |
| `NEXT_PUBLIC_SITE_URL` | No | Canonical URL (defaults to `http://localhost:3000`) |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | No | WhatsApp number for CTAs (digits only) |
| `TELEGRAM_BOT_TOKEN` | No | Telegram Bot token for instant lead alerts |
| `TELEGRAM_CHAT_ID` | No | Target Telegram chat/group ID for alerts |

---

## 🍃 MongoDB Atlas Setup (Free M0)

1. Create a free **M0 Cluster** on [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Under **Database Access**, create a user with `readWrite` permissions on the `dar` database only.
3. Under **Network Access**, allow `0.0.0.0/0` (required for Vercel serverless functions).
4. Copy the `mongodb+srv://USER:PASS@cluster.../` connection string into `.env.local` (and Vercel Environment Variables) as `MONGODB_URI`.

---

## ✨ Key Features

- **Bilingual AR (RTL) & EN (LTR):** Seamless language switching that preserves the current route and query parameters.
- **Multi-Currency Switcher (`AED` / `USD` / `SAR`):** Instant client-side currency conversion across all listings, details, off-plan projects, and the mortgage calculator.
- **Off-Plan Developments (`/[locale]/off-plan`):** Flagship UAE off-plan projects with visual payment-plan progress bars (`Down Payment → Construction → Handover`), ROI badges, and WhatsApp brochure requests.
- **Telegram Bot Instant Alerts:** Real-time advisor notifications via Telegram Bot API whenever a new viewing inquiry is submitted.
- **Interactive Map & Grid View:** Split-screen Leaflet map with custom AED price-pill markers (no API key required).
- **URL-Synced Filtering:** Filter by purpose (Buy/Rent), city, property type, bedrooms, and sort order.
- **Property Details & Mortgage Calculator:** Image gallery with lightbox, specs, amenities, location map, real-time monthly payment estimator, and mobile sticky action bar.
- **WhatsApp Deep Linking:** Prefilled WhatsApp messages with the exact property title.
- **Favorites:** Persistent client-side bookmarking via `localStorage`.
- **Admin CRM Dashboard:** Protected by httpOnly cookie auth, featuring KPI cards, status filtering, and live lead status updates.
- **Zero-Setup Demo Mode:** Runs out of the box with an in-memory lead store, or connects to MongoDB automatically when `MONGODB_URI` is provided.

---

## 🗂️ Architecture

```text
src/
├── app/
│   ├── [locale]/
│   │   ├── page.tsx                 # Home (Hero search, featured, areas, stats, testimonials)
│   │   ├── properties/page.tsx      # Listings (Filters + Grid/Map toggle)
│   │   ├── properties/[slug]/       # Details (Gallery, specs, map, mortgage, inquiry)
│   │   ├── favorites/page.tsx       # Saved properties
│   │   └── admin/page.tsx           # Protected CRM dashboard
│   └── api/
│       ├── leads/route.ts           # POST (public) & GET (admin)
│       ├── leads/[id]/route.ts      # PATCH lead status
│       └── admin/{login,logout}/    # Cookie-based auth
├── components/                      # Reusable UI, Map, Calculator, Forms
├── data/                            # 18 realistic UAE listings & 3 advisors
├── i18n/                            # Custom AR/EN dictionaries & config
└── lib/                             # Filtering, formatting, auth, leadStore
```

---

## 🚀 Getting Started

```bash
git clone <your-repo-url>
cd dar-real-estate
npm install
npm run dev
```

Open `http://localhost:3000` (automatically redirects to `/ar`).

### Deploy to Vercel
1. Push this repository to GitHub.
2. Import the project in [Vercel](https://vercel.com).
3. *(Optional)* Add `MONGODB_URI` and `ADMIN_PASSWORD` in Environment Variables.
4. Click **Deploy**.
