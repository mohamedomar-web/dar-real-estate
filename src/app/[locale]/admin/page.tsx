import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { isValidLocale, type Locale } from '@/i18n/config';
import { getDictionary, type Dictionary } from '@/i18n/getDictionary';
import { isAdminAuthenticated } from '@/lib/auth';
import { getAllLeads } from '@/lib/leadStore';
import { AdminLogin } from '@/components/AdminLogin';
import { AdminDashboard } from '@/components/AdminDashboard';

async function AdminGate({ dict }: { dict: Dictionary }) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return <AdminLogin dict={dict} />;
  }
  const leads = await getAllLeads();
  return <AdminDashboard initialLeads={leads} dict={dict} />;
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
      <AdminGate dict={dict} />
    </Suspense>
  );
}
