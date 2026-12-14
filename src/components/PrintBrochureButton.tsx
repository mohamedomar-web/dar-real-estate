'use client';

import { Printer } from 'lucide-react';

export function PrintBrochureButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-[#0F1B2D] transition hover:border-[#C8A96A] hover:text-[#B08E4B] print:hidden"
    >
      <Printer className="h-3.5 w-3.5 text-[#C8A96A]" />
      <span>{label}</span>
    </button>
  );
}
