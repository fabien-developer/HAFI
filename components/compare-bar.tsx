'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';

export function CompareBar() {
  const [items, setItems] = useState<any[]>([]);

  useEffect(() => {
    const raw = localStorage.getItem('hafi_compare');
    if (raw) {
      try { setItems(JSON.parse(raw)); } catch {}
    }
  }, []);

  if (items.length === 0) return null;

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 flex items-center gap-3 rounded-full bg-[#101B3F] px-5 py-2 text-sm text-white shadow-2xl">
      <span>{items.length} listings selected</span>
      <Link href="/compare" className="rounded-full bg-[#FF6B00] px-4 py-1 font-bold text-white">Compare</Link>
    </div>
  );
}
