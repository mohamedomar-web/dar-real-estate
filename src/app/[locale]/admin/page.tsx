import type { Metadata } from 'next';
import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { isValidLocale, type Locale } from '@/i18n/config';
import { getDictionary, type Dictionary } from '@/i18n/getDictionary';
import { getSession } from '@/lib/auth';
import { getLeadsForRole } from '@/lib/leadStore';
import { AdminLogin } from '@/components/AdminLogin';
import { AdminDashboard } from '@/components/AdminDashboard';

export const metadata: Metadata = {
  title: 'Admin CRM',
  robots: { index: false, follow: false },
};

async function AdminGate({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const session = await getSession();
  if (!session) {
    return <AdminLogin dict={dict} />;
  }
  const leads = await getLeadsForRole(session.role);
  return (
    <AdminDashboard
      initialLeads={leads}
      dict={dict}
      locale={locale}
      role={session.role}
    />
  );
}

export default async function AdminPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const validLocale: Locale = locale;
  const dict = await getDictionary(validLocale);

  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16">
          <div className="h-40 animate-pulse rounded-2xl bg-slate-200" />
        </div>
      }
    >
      <AdminGate dict={dict} locale={validLocale} />
    </Suspense>
  );
}
