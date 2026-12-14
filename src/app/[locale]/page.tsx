import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, ShieldCheck, Sparkles, Building2, Calculator, MessageCircle, Star } from 'lucide-react';
import { isValidLocale, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/getDictionary';
import { getFeaturedProperties } from '@/lib/properties';
import { PropertyCard } from '@/components/PropertyCard';
import { HeroSearch } from '@/components/HeroSearch';
import { siteConfig } from '@/config/site';
import { notFound } from 'next/navigation';

const areas = [
  {
    city: 'Dubai',
    name: { ar: 'دبي مارينا', en: 'Dubai Marina' },
    count: { ar: '340+ عقار', en: '340+ Properties' },
    image: '/images/apartment-1.webp',
  },
  {
    city: 'Dubai',
    name: { ar: 'وسط مدينة دبي', en: 'Downtown Dubai' },
    count: { ar: '210+ عقار', en: '210+ Properties' },
    image: '/images/apartment-2.webp',
  },
  {
    city: 'Dubai',
    name: { ar: 'نخلة جميرا', en: 'Palm Jumeirah' },
    count: { ar: '95+ فيلا وشقة', en: '95+ Villas & Suites' },
    image: '/images/villa-2.webp',
  },
  {
    city: 'Abu Dhabi',
    name: { ar: 'جزيرة السعديات', en: 'Saadiyat Island' },
    count: { ar: '120+ عقار', en: '120+ Properties' },
    image: '/images/villa-1.webp',
  },
];

const testimonials = [
  {
    name: { ar: 'طارق القاسمي', en: 'Tariq Al Qasimi' },
    role: { ar: 'مستثمر عقاري — دبي', en: 'Real Estate Investor — Dubai' },
    quote: {
      ar: 'تعاملت مع دار للعقارات لشراء شقتين في دبي مارينا. الشفافية في الأرقام وسرعة إنهاء إجراءات دائرة الأراضي كانت استثنائية.',
      en: 'Worked with DAR Real Estate to acquire two units in Dubai Marina. Their pricing transparency and DLD handover speed were exceptional.',
    },
  },
  {
    name: { ar: 'ندى الشريف', en: 'Nada El Sherif' },
    role: { ar: 'مشترية منزل — أبوظبي', en: 'Homebuyer — Abu Dhabi' },
    quote: {
      ar: 'المستشارة ساعدتنا في مقارنة 6 فلل في السعديات واختيار الأنسب لعائلتنا. تجربة راقية من أول اتصال حتى استلام المفتاح.',
      en: 'Our advisor helped us compare 6 villas on Saadiyat Island and pick the right one for our family. Seamless from first call to key handover.',
    },
  },
];

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const validLocale: Locale = locale;
  const dict = await getDictionary(validLocale);
  const featured = getFeaturedProperties(6);

  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    name: dict.brand.name,
    url: `${siteConfig.siteUrl}/${validLocale}`,
    logo: `${siteConfig.siteUrl}/icon.svg`,
    telephone: siteConfig.phoneDisplay,
    email: siteConfig.email,
    areaServed: ['United Arab Emirates', 'Saudi Arabia'],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Boulevard Plaza Tower, Downtown Dubai',
      addressLocality: 'Dubai',
      addressCountry: 'AE',
    },
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
      />
      {/* Hero Section */}
      <section className="relative flex min-h-[480px] items-center justify-center overflow-hidden bg-[#0F1B2D] py-12 sm:min-h-[520px] sm:py-16">
        <Image
          src="/images/hero-dubai-skyline.webp"
          alt={dict.hero.title}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F1B2D] via-[#0F1B2D]/50 to-[#0F1B2D]/40" />

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#C8A96A]/40 bg-[#0F1B2D]/70 px-4 py-1.5 text-xs font-semibold tracking-wider text-[#C8A96A] backdrop-blur-sm">
            {dict.hero.eyebrow}
          </span>
          <h1 className="mt-4 max-w-3xl text-balance text-2xl font-bold leading-tight text-white sm:mt-5 sm:text-5xl">
            {dict.hero.title}
          </h1>
          <p className="mt-3 max-w-xl text-pretty text-sm leading-relaxed text-slate-200 sm:mt-4 sm:text-base">
            {dict.hero.subtitle}
          </p>

          <div className="mt-8 flex w-full justify-center">
            <HeroSearch locale={validLocale} dict={dict} />
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-7 sm:px-6 md:grid-cols-4 lg:px-8">
          {[
            { value: '1,200+', label: dict.home.stats.properties },
            { value: '15+', label: dict.home.stats.experience },
            { value: '3,400+', label: dict.home.stats.clients },
            { value: '4.8', label: dict.home.stats.volume },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p dir="ltr" className="text-2xl font-bold tabular-nums text-[#0F1B2D] sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-medium text-slate-500 sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Listings */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#B08E4B]">
              {dict.home.featuredEyebrow}
            </span>
            <h2 className="mt-2 text-2xl font-bold text-[#0F1B2D] sm:text-3xl">
              {dict.home.featuredTitle}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">{dict.home.featuredSubtitle}</p>
          </div>
          <Link
            href={`/${validLocale}/properties`}
            className="inline-flex items-center gap-1.5 self-start rounded-full border border-[#0F1B2D] px-5 py-2.5 text-xs font-bold text-[#0F1B2D] transition hover:bg-[#0F1B2D] hover:text-white"
          >
            <span>{dict.home.viewAll}</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              locale={validLocale}
              dict={dict}
            />
          ))}
        </div>
      </section>

      {/* Explore by Area */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#B08E4B]">
              {dict.home.areasEyebrow}
            </span>
            <h2 className="mt-2 text-2xl font-bold text-[#0F1B2D] sm:text-3xl">
              {dict.home.areasTitle}
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {areas.map((area) => (
              <Link
                key={area.name.en}
                href={`/${validLocale}/properties?city=${encodeURIComponent(area.city)}`}
                className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-slate-900"
              >
                <Image
                  src={area.image}
                  alt={area.name[validLocale]}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover opacity-80 transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F1B2D]/90 via-transparent to-transparent" />
                <div className="absolute bottom-5 start-5 end-5">
                  <p className="text-lg font-bold text-white">{area.name[validLocale]}</p>
                  <p className="mt-1 text-xs font-medium text-[#C8A96A]">
                    {area.count[validLocale]}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why DAR */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-[#B08E4B]">
            {dict.home.whyEyebrow}
          </span>
          <h2 className="mt-2 text-2xl font-bold text-[#0F1B2D] sm:text-3xl">
            {dict.home.whyTitle}
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {dict.home.whyItems.map((item, idx) => {
            const Icon = idx === 0 ? Sparkles : idx === 1 ? ShieldCheck : Building2;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200/80 bg-white p-7 shadow-sm"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0F1B2D] text-[#C8A96A]">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-[#0F1B2D]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Mortgage Banner */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 rounded-3xl bg-[#0F1B2D] p-8 text-white sm:flex-row sm:p-12">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C8A96A]">
              <Calculator className="h-4 w-4" />
              <span>{dict.details.mortgage.title}</span>
            </div>
            <h3 className="mt-2 text-2xl font-bold sm:text-3xl">{dict.home.mortgageBannerTitle}</h3>
            <p className="mt-2 text-sm text-slate-300">{dict.home.mortgageBannerDesc}</p>
          </div>
          <Link
            href={`/${validLocale}/properties?purpose=sale`}
            className="shrink-0 rounded-full bg-[#C8A96A] px-7 py-3.5 text-sm font-bold text-[#0F1B2D] transition hover:bg-white"
          >
            {dict.home.mortgageBannerBtn}
          </Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#B08E4B]">
              {dict.home.testimonialsEyebrow}
            </span>
            <h2 className="mt-2 text-2xl font-bold text-[#0F1B2D] sm:text-3xl">
              {dict.home.testimonialsTitle}
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {testimonials.map((t) => (
              <div
                key={t.name.en}
                className="rounded-2xl border border-slate-200/80 bg-[#FAF8F5] p-7"
              >
                <div className="flex gap-1 text-[#C8A96A]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate-700">
                  &ldquo;{t.quote[validLocale]}&rdquo;
                </p>
                <div className="mt-5">
                  <p className="text-sm font-bold text-[#0F1B2D]">{t.name[validLocale]}</p>
                  <p className="text-xs text-slate-500">{t.role[validLocale]}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final WhatsApp CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-[#0F1B2D] sm:text-3xl">{dict.home.ctaTitle}</h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-slate-600">{dict.home.ctaDesc}</p>
        <a
          href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(dict.home.ctaPrefill)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-emerald-700"
        >
          <MessageCircle className="h-4 w-4" />
          <span>{dict.home.ctaBtn}</span>
        </a>
      </section>
    </div>
  );
}
