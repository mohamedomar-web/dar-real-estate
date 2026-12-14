'use client';

import { useState, useId } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import type { Dictionary } from '@/i18n/getDictionary';

export function InquiryForm({
  propertyId,
  dict,
}: {
  propertyId: string;
  dict: Dictionary;
}) {
  const baseId = useId();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [viewingDate, setViewingDate] = useState('');
  const [viewingType, setViewingType] = useState<'in-person' | 'video'>('in-person');
  const [message, setMessage] = useState(dict.details.inquiry.defaultMessage);
  const [website, setWebsite] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMsg('');

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          propertyId,
          name,
          phone,
          email,
          viewingDate,
          viewingType,
          message,
          website,
        }),
      });

      if (res.status === 429) {
        setStatus('error');
        setErrorMsg(dict.details.inquiry.tooManyRequests);
        return;
      }

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        const fieldErrs = data?.fields
          ? Object.values(data.fields).flat().filter(Boolean).join(' · ')
          : '';
        setStatus('error');
        setErrorMsg(fieldErrs || dict.details.inquiry.error);
        return;
      }

      setStatus('success');
      setName('');
      setPhone('');
      setEmail('');
      setViewingDate('');
      setWebsite('');
    } catch {
      setStatus('error');
      setErrorMsg(dict.details.inquiry.error);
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
      className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <h3 className="text-base font-bold text-[#0F1B2D]">{dict.details.inquiry.title}</h3>

      {/* Honeypot field */}
      <input
        type="text"
        name="website"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -start-[9999px] h-0 w-0 opacity-0"
      />

      <div className="mt-4 space-y-3">
        <div>
          <label
            htmlFor={`${baseId}-name`}
            className="mb-1 block text-xs font-medium text-slate-600"
          >
            {dict.details.inquiry.name} *
          </label>
          <input
            id={`${baseId}-name`}
            type="text"
            required
            minLength={2}
            maxLength={80}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-[#0F1B2D] focus:border-[#C8A96A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96A]"
          />
        </div>

        <div>
          <label
            htmlFor={`${baseId}-phone`}
            className="mb-1 block text-xs font-medium text-slate-600"
          >
            {dict.details.inquiry.phone} *
          </label>
          <input
            id={`${baseId}-phone`}
            type="tel"
            required
            dir="ltr"
            placeholder="+971 50 000 0000"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-[#0F1B2D] focus:border-[#C8A96A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96A]"
          />
        </div>

        <div>
          <label
            htmlFor={`${baseId}-email`}
            className="mb-1 block text-xs font-medium text-slate-600"
          >
            {dict.details.inquiry.email}
          </label>
          <input
            id={`${baseId}-email`}
            type="email"
            dir="ltr"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-[#0F1B2D] focus:border-[#C8A96A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96A]"
          />
        </div>

        <div>
          <label
            htmlFor={`${baseId}-date`}
            className="mb-1 block text-xs font-medium text-slate-600"
          >
            {dict.details.inquiry.viewingDate}
          </label>
          <input
            id={`${baseId}-date`}
            type="date"
            value={viewingDate}
            onChange={(e) => setViewingDate(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-[#0F1B2D] focus:border-[#C8A96A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96A]"
          />
        </div>

        <div>
          <span className="mb-1.5 block text-xs font-medium text-slate-600">
            {dict.details.inquiry.viewingType}
          </span>
          <div className="grid grid-cols-2 gap-2">
            {(['in-person', 'video'] as const).map((vt) => (
              <button
                key={vt}
                type="button"
                onClick={() => setViewingType(vt)}
                className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                  viewingType === vt
                    ? 'border-[#0F1B2D] bg-[#0F1B2D] text-white'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                }`}
              >
                {vt === 'in-person'
                  ? dict.details.inquiry.viewingInPerson
                  : dict.details.inquiry.viewingVideo}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label
            htmlFor={`${baseId}-message`}
            className="mb-1 block text-xs font-medium text-slate-600"
          >
            {dict.details.inquiry.message}
          </label>
          <textarea
            id={`${baseId}-message`}
            rows={3}
            maxLength={1000}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-[#0F1B2D] focus:border-[#C8A96A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96A]"
          />
        </div>

        {status === 'error' && (
          <p className="text-xs font-medium text-red-600">{errorMsg}</p>
        )}

        <button
          type="submit"
          disabled={status === 'submitting'}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F1B2D] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#1A2C47] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96A]"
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
