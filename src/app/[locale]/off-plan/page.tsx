import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Building2, Calendar, TrendingUp, Check, MessageCircle, MapPin } from 'lucide-react';
import { isValidLocale, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/getDictionary';
import { offPlanProjects } from '@/data/offplan';
import { siteConfig } from '@/config/site';
import { PriceDisplay } from '@/components/PriceDisplay';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const validLocale: Locale = isValidLocale(locale) ? locale : 'ar';
  const dict = await getDictionary(validLocale);

  return {
    title: dict.offPlan.title,
    description: dict.offPlan.subtitle,
    alternates: {
      canonical: `/${validLocale}/off-plan`,
      languages: {
        ar: '/ar/off-plan',
        en: '/en/off-plan',
      },
    },
  };
}

export default async function OffPlanPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const validLocale: Locale = locale;
  const dict = await getDictionary(validLocale);

  return (
    <div className="pb-16">
      {/* Hero Header */}
      <section className="bg-[#0F1B2D] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#C8A96A]/40 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#C8A96A]">
            <Building2 className="h-3.5 w-3.5" />
            <span>{dict.offPlan.eyebrow}</span>
          </span>
          <h1 className="mt-4 text-3xl font-bold sm:text-4xl">{dict.offPlan.title}</h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
            {dict.offPlan.subtitle}
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          {offPlanProjects.map((project) => {
            const waText = encodeURIComponent(
              `${dict.offPlan.brochurePrefill} ${project.title[validLocale]}`
            );
            return (
              <article
                key={project.id}
                className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm transition hover:shadow-xl"
              >
                <div className="relative aspect-[16/9] w-full bg-slate-100">
                  <Image
                    src={project.image}
                    alt={project.title[validLocale]}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute top-4 start-4 flex items-center gap-2">
                    <span className="rounded-full bg-[#0F1B2D]/90 px-3.5 py-1 text-xs font-bold text-white backdrop-blur-sm">
                      {project.developer[validLocale]}
                    </span>
                    <span className="rounded-full bg-[#C8A96A] px-3.5 py-1 text-xs font-bold text-[#0F1B2D]">
                      {dict.offPlan.paymentPlan}: {project.paymentPlan}
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                    <div>
                      <h2 className="text-xl font-bold text-[#0F1B2D]">
                        {project.title[validLocale]}
                      </h2>
                      <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                        <MapPin className="h-3.5 w-3.5 text-[#C8A96A]" />
                        <span>{project.location[validLocale]}</span>
                      </p>
                    </div>
                    <div className="sm:text-end">
                      <p className="text-[11px] text-slate-500">{dict.offPlan.startingFrom}</p>
                      <p className="text-lg font-bold text-[#0F1B2D]">
                        <PriceDisplay amountAed={project.startingPriceAed} locale={validLocale} />
                      </p>
                    </div>
                  </div>

                  {/* Key Metrics */}
                  <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl bg-[#FAF8F5] p-4">
                    <div className="flex items-center gap-2.5">
                      <Calendar className="h-4 w-4 text-[#C8A96A]" />
                      <div>
                        <p className="text-[11px] text-slate-500">{dict.offPlan.handover}</p>
                        <p className="text-xs font-bold text-[#0F1B2D]">{project.handover}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <TrendingUp className="h-4 w-4 text-emerald-600" />
                      <div>
                        <p className="text-[11px] text-slate-500">{dict.offPlan.expectedRoi}</p>
                        <p className="text-xs font-bold text-emerald-700">{project.expectedRoi}</p>
                      </div>
                    </div>
                  </div>

                  {/* Payment Plan Bar */}
                  <div className="mt-5">
                    <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        style={{ width: `${project.downPaymentPct}%` }}
                        className="bg-[#C8A96A]"
                      />
                      <div
                        style={{ width: `${project.duringConstructionPct}%` }}
                        className="bg-[#0F1B2D]"
                      />
                      <div
                        style={{ width: `${project.onHandoverPct}%` }}
                        className="bg-emerald-600"
                      />
                    </div>
                    <div className="mt-2 flex flex-wrap justify-between gap-2 text-[11px] text-slate-600">
                      <span>
                        <strong className="text-[#B08E4B]">{project.downPaymentPct}%</strong>{' '}
                        {dict.offPlan.downPayment}
                      </span>
                      <span>
                        <strong className="text-[#0F1B2D]">{project.duringConstructionPct}%</strong>{' '}
                        {dict.offPlan.duringConstruction}
                      </span>
                      <span>
                        <strong className="text-emerald-700">{project.onHandoverPct}%</strong>{' '}
                        {dict.offPlan.onHandover}
                      </span>
                    </div>
                  </div>

                  {/* Highlights */}
                  <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                    {project.highlights.map((h) => (
                      <li key={h.en} className="flex items-center gap-2 text-xs text-slate-700">
                        <Check className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                        <span>{h[validLocale]}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={`https://wa.me/${siteConfig.whatsappNumber}?text=${waText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F1B2D] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#1A2C47]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#C8A96A]" />
                    <span>{dict.offPlan.requestBrochure}</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
