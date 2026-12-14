'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { LogOut, Users, Sparkles, CalendarCheck, CheckCircle, ShieldAlert } from 'lucide-react';
import type { Lead, LeadStatus } from '@/lib/leadStore';
import type { SessionRole } from '@/lib/auth';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/getDictionary';
import { properties } from '@/data/properties';

const statusColors: Record<LeadStatus, string> = {
  new: 'bg-blue-50 text-blue-700 border-blue-200',
  contacted: 'bg-amber-50 text-amber-700 border-amber-200',
  viewing: 'bg-purple-50 text-purple-700 border-purple-200',
  closed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
};

const propertyMap = new Map(properties.map((p) => [p.id, p]));

export function AdminDashboard({
  initialLeads,
  dict,
  locale,
  role,
}: {
  initialLeads: Lead[];
  dict: Dictionary;
  locale: Locale;
  role: SessionRole;
}) {
  const router = useRouter();
  const [leads, setLeads] = useState<Lead[]>(initialLeads);
  const [filter, setFilter] = useState<'all' | LeadStatus>('all');

  const dateFormatter = new Intl.DateTimeFormat(locale === 'ar' ? 'ar-AE' : 'en-AE', {
    dateStyle: 'medium',
    timeStyle: 'short',
    numberingSystem: 'latn',
  });

  const handleStatusChange = async (id: string, status: LeadStatus) => {
    const prevLead = leads.find((l) => l.id === id);
    if (!prevLead) return;

    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
    try {
      const res = await fetch(`/api/leads/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) {
        setLeads((prev) =>
          prev.map((l) => (l.id === id ? { ...l, status: prevLead.status } : l))
        );
      }
    } catch {
      setLeads((prev) =>
        prev.map((l) => (l.id === id ? { ...l, status: prevLead.status } : l))
      );
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    router.refresh();
  };

  const filtered = filter === 'all' ? leads : leads.filter((l) => l.status === filter);

  const kpis = [
    { label: dict.admin.kpis.total, value: leads.length, icon: Users },
    { label: dict.admin.kpis.new, value: leads.filter((l) => l.status === 'new').length, icon: Sparkles },
    { label: dict.admin.kpis.viewing, value: leads.filter((l) => l.status === 'viewing').length, icon: CalendarCheck },
    { label: dict.admin.kpis.closed, value: leads.filter((l) => l.status === 'closed').length, icon: CheckCircle },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Top Bar */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-bold text-[#0F1B2D]">{dict.admin.dashboardTitle}</h1>
          <span
            className={`rounded-full px-3 py-1 text-xs font-bold ${
              role === 'owner'
                ? 'bg-emerald-100 text-emerald-800'
                : 'bg-amber-100 text-amber-800'
            }`}
          >
            {role === 'owner' ? dict.admin.roleOwner : dict.admin.roleDemo}
          </span>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:border-red-300 hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96A]"
        >
          <LogOut className="h-4 w-4" />
          <span>{dict.admin.logout}</span>
        </button>
      </div>

      {/* Demo Banner */}
      {role === 'demo' && (
        <div className="mt-4 flex items-center gap-2.5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs font-medium text-amber-900">
          <ShieldAlert className="h-4 w-4 shrink-0 text-amber-600" />
          <span>{dict.admin.demoBanner}</span>
        </div>
      )}

      {/* KPIs */}
      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-slate-500">{kpi.label}</p>
                <Icon className="h-4 w-4 text-[#C8A96A]" />
              </div>
              <p className="mt-2 text-2xl font-bold text-[#0F1B2D]">{kpi.value}</p>
            </div>
          );
        })}
      </div>

      {/* Status Filter */}
      <div className="mt-6 flex flex-wrap gap-2">
        {(['all', 'new', 'contacted', 'viewing', 'closed'] as const).map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setFilter(st)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96A] ${
              filter === st
                ? 'bg-[#0F1B2D] text-white'
                : 'border border-slate-200 bg-white text-slate-600 hover:border-[#0F1B2D]'
            }`}
          >
            {dict.admin.status[st]}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-start text-sm">
          <thead className="border-b border-slate-200 bg-[#FAF8F5] text-xs font-semibold text-slate-600">
            <tr>
              <th className="px-4 py-3 text-start">{dict.admin.table.client}</th>
              <th className="px-4 py-3 text-start">{dict.admin.table.property}</th>
              <th className="px-4 py-3 text-start">{dict.admin.table.contact}</th>
              <th className="px-4 py-3 text-start">{dict.admin.table.viewingDate}</th>
              <th className="px-4 py-3 text-start">{dict.admin.table.createdAt}</th>
              <th className="px-4 py-3 text-start">{dict.admin.table.status}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((lead) => {
              const prop = propertyMap.get(lead.propertyId);
              return (
                <tr key={lead.id} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-[#0F1B2D]">{lead.name}</p>
                      {lead.isSample && (
                        <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-500">
                          {dict.admin.sampleTag}
                        </span>
                      )}
                    </div>
                    {lead.message && (
                      <p className="mt-0.5 line-clamp-1 max-w-xs text-xs text-slate-500">
                        {lead.message}
                      </p>
                    )}
                  </td>
                  <td className="px-4 py-3.5">
                    {prop ? (
                      <Link
                        href={`/${locale}/properties/${prop.slug}`}
                        className="line-clamp-1 max-w-xs text-xs font-medium text-[#0F1B2D] hover:text-[#B08E4B] hover:underline"
                      >
                        {prop.title[locale]}
                      </Link>
                    ) : (
                      <span className="text-xs text-slate-400">{lead.propertyId}</span>
                    )}
                  </td>
                  <td className="px-4 py-3.5 text-xs text-slate-600">
                    <p dir="ltr">{lead.phone}</p>
                    {lead.email && <p dir="ltr" className="text-slate-400">{lead.email}</p>}
                  </td>
                  <td className="px-4 py-3.5 text-xs text-slate-600">
                    {lead.viewingDate || '—'}
                  </td>
                  <td className="px-4 py-3.5 text-xs text-slate-500">
                    {dateFormatter.format(new Date(lead.createdAt))}
                  </td>
                  <td className="px-4 py-3.5">
                    <select
                      aria-label={dict.admin.table.status}
                      value={lead.status}
                      onChange={(e) => handleStatusChange(lead.id, e.target.value as LeadStatus)}
                      className={`rounded-lg border px-2.5 py-1 text-xs font-semibold focus:outline-none ${statusColors[lead.status]}`}
                    >
                      <option value="new">{dict.admin.status.new}</option>
                      <option value="contacted">{dict.admin.status.contacted}</option>
                      <option value="viewing">{dict.admin.status.viewing}</option>
                      <option value="closed">{dict.admin.status.closed}</option>
                    </select>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
