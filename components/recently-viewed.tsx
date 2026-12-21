'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';

type Item = {
  slug: string;
  title: string;
  location: string;
  price: number;
  currency: string;
};

export function RecentlyViewed({ currentSlug }: { currentSlug?: string }) {
  const [items, setItems] = useState<Item[]>([]);

  useEffect(() => {
    const raw = localStorage.getItem('hafi_recent');
    if (!raw) return;
    try {
      const parsed: Item[] = JSON.parse(raw);
      setItems(parsed.filter((x) => x.slug !== currentSlug).slice(0, 6));
    } catch {}
  }, [currentSlug]);

  if (items.length === 0) return null;

  return (
    <section className="mt-12">
      <h2 className="text-2xl font-black text-[#101B3F] mb-4">Recently Viewed</h2>
      <div className="flex gap-4 overflow-x-auto pb-2">
        {items.map((it) => (
          <Link
            key={it.slug}
            href={`/listings/${it.slug}`}
            className="min-w-[200px] rounded-xl border bg-white p-4 hover:shadow-md"
          >
            <p className="font-bold text-sm text-[#101B3F] line-clamp-1">{it.title}</p>
            <p className="text-xs text-gray-500 mt-1">?? {it.location}</p>
            <p className="mt-2 font-bold text-[#2457FF]">
              {Number(it.price).toLocaleString()} {it.currency}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
