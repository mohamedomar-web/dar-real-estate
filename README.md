<div align="center">

# 🏛️ DAR Real Estate | دار للعقارات

**Bilingual (AR RTL / EN LTR) Luxury Real Estate Platform & Lead CRM**  
*Next.js App Router · TypeScript · Tailwind CSS · Interactive Leaflet Map · MongoDB / Zero-Setup Demo Mode*

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20Site-C8A96A?style=for-the-badge&logo=vercel&logoColor=0F1B2D)](https://dar-real-estate.vercel.app)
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
- **Password:** `demo1234` *(configurable via `ADMIN_PASSWORD`)*

---

## ✨ Key Features

- **Bilingual AR (RTL) & EN (LTR):** Seamless language switching that preserves the current route and query parameters.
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
