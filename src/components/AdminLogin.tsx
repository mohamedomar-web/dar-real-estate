'use client';

import { useState, useId } from 'react';
import { useRouter } from 'next/navigation';
import { Lock } from 'lucide-react';
import type { Dictionary } from '@/i18n/getDictionary';

export function AdminLogin({ dict }: { dict: Dictionary }) {
  const router = useRouter();
  const passwordId = useId();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });

      if (res.status === 429) {
        setError(dict.admin.tooManyAttempts);
        setLoading(false);
        return;
      }

      if (!res.ok) {
        setError(dict.admin.invalidPassword);
        setLoading(false);
        return;
      }

      router.refresh();
    } catch {
      setError(dict.admin.invalidPassword);
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md items-center px-4 py-12">
      <div className="w-full rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#0F1B2D] text-[#C8A96A]">
          <Lock className="h-6 w-6" />
        </div>
        <h1 className="mt-4 text-center text-xl font-bold text-[#0F1B2D]">
          {dict.admin.loginTitle}
        </h1>
        <p className="mt-1 text-center text-xs text-slate-500">{dict.admin.loginSubtitle}</p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor={passwordId}
              className="mb-1 block text-xs font-medium text-slate-600"
            >
              {dict.admin.passwordLabel}
            </label>
            <input
              id={passwordId}
              type="password"
              required
              dir="ltr"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#0F1B2D] focus:border-[#C8A96A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96A]"
            />
          </div>

          {error && <p className="text-xs font-medium text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#0F1B2D] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#1A2C47] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96A]"
          >
            {dict.admin.loginBtn}
          </button>
        </form>

        <div className="mt-5 rounded-xl bg-[#FAF8F5] p-3 text-center text-xs text-slate-600">
          <span>{dict.admin.demoHint} </span>
          <code dir="ltr" className="rounded bg-slate-200 px-1.5 py-0.5 font-mono font-bold text-[#0F1B2D]">
            demo1234
          </code>
        </div>
      </div>
    </div>
  );
}
