import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <p className="text-5xl font-bold text-[#C8A96A]">404</p>
      <h1 className="mt-3 text-2xl font-bold text-[#0F1B2D]">الصفحة غير موجودة / Page Not Found</h1>
      <Link
        href="/ar"
        className="mt-6 rounded-full bg-[#0F1B2D] px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[#1A2C47]"
      >
        العودة للرئيسية / Back Home
      </Link>
    </div>
  );
}
