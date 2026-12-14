'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#F3F6FF] px-4 text-center">
      <div className="text-5xl mb-4">⚠️</div>
      <h2 className="text-2xl font-bold text-[#101B3F]">Hari ikibazo cyabaye</h2>
      <p className="mt-2 text-sm text-gray-600">{error.message || 'Saza ukundi cyangwa ujye kuri Homepage.'}</p>
      <div className="mt-6 flex gap-3">
        <button onClick={() => reset()} className="rounded-lg bg-[#2457FF] px-6 py-3 font-bold text-white">
          Ongera ugerageze
        </button>
        <Link href="/" className="rounded-lg border bg-white px-6 py-3 font-bold text-[#101B3F]">
          Home
        </Link>
      </div>
    </main>
  );
}
