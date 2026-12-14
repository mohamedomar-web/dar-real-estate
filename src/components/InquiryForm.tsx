'use client';

import { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import type { Dictionary } from '@/i18n/getDictionary';

export function InquiryForm({
  propertyId,
  propertyTitle,
  dict,
}: {
  propertyId: string;
  propertyTitle: string;
  dict: Dictionary;
}) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [viewingDate, setViewingDate] = useState('');
  const [message, setMessage] = useState(dict.details.inquiry.defaultMessage);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          propertyId,
          propertyTitle,
          name,
          phone,
          email,
          viewingDate,
          message,
        }),
      });

      if (!res.ok) throw new Error('Failed');
      setStatus('success');
      setName('');
      setPhone('');
      setEmail('');
      setViewingDate('');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
        <h3 className="mt-3 text-base font-bold text-emerald-900">
          {dict.details.inquiry.successTitle}
        </h3>
        <p className="mt-1 text-xs text-emerald-700">{dict.details.inquiry.successDesc}</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <h3 className="text-base font-bold text-[#0F1B2D]">{dict.details.inquiry.title}</h3>

      <div className="mt-4 space-y-3">
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-600">
            {dict.details.inquiry.name} *
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-[#0F1B2D] focus:border-[#C8A96A] focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-600">
            {dict.details.inquiry.phone} *
          </label>
          <input
            type="tel"
            required
            dir="ltr"
            placeholder="+971 50 000 0000"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-[#0F1B2D] focus:border-[#C8A96A] focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-600">
            {dict.details.inquiry.email}
          </label>
          <input
            type="email"
            dir="ltr"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-[#0F1B2D] focus:border-[#C8A96A] focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-600">
            {dict.details.inquiry.viewingDate}
          </label>
          <input
            type="date"
            value={viewingDate}
            onChange={(e) => setViewingDate(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-[#0F1B2D] focus:border-[#C8A96A] focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-600">
            {dict.details.inquiry.message}
          </label>
          <textarea
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-[#0F1B2D] focus:border-[#C8A96A] focus:outline-none"
          />
        </div>

        {status === 'error' && (
          <p className="text-xs font-medium text-red-600">{dict.details.inquiry.error}</p>
        )}

        <button
          type="submit"
          disabled={status === 'submitting'}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F1B2D] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#1A2C47] disabled:opacity-60"
        >
          <Send className="h-4 w-4" />
          <span>
            {status === 'submitting'
              ? dict.details.inquiry.submitting
              : dict.details.inquiry.submit}
          </span>
        </button>
      </div>
    </form>
  );
}
