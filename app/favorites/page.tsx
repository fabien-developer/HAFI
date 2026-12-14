'use client';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import Link from 'next/link';

export default function FavoritesPage() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { setLoading(false); return; }
      const { data } = await supabase
        .from('favorites')
        .select('*, listings(id, slug, title, location, price, currency, listing_images(url, is_cover))')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });
      if (data) setItems(data);
      setLoading(false);
    })();
  }, []);

  if (loading) return <div className="p-10 text-center font-bold">Loading Favorites...</div>;

  return (
    <main className="min-h-screen bg-[#F3F6FF] p-8">
      <div className="mx-auto max-w-5xl">
        <Link href="/portal" className="text-sm font-semibold text-[#2457FF]">← Back to Dashboard</Link>
        <h1 className="mt-2 text-3xl font-black text-[#101B3F] mb-8">Saved Listings</h1>

        {items.length === 0 ? (
          <p className="rounded-xl border-2 border-dashed p-10 text-center text-gray-500">
            Nta listing warabitse. Kanda "🤍 Save Listing" kuri listing ukunda.
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((f) => {
              const l = f.listings;
              if (!l) return null;
              const cover = l.listing_images?.find((i: any) => i.is_cover) ?? l.listing_images?.[0];
              return (
                <Link key={f.id} href={`/listings/${l.slug}`} className="rounded-xl border bg-white overflow-hidden hover:shadow-lg">
                  <div className="aspect-[4/3] bg-gray-100">
                    {cover ? <img src={cover.url} alt="" className="h-full w-full object-cover" /> : null}
                  </div>
                  <div className="p-4">
                    <p className="font-bold text-[#101B3F]">{l.title}</p>
                    <p className="text-sm text-gray-500">📍 {l.location}</p>
                    <p className="mt-2 font-bold text-[#2457FF]">{Number(l.price).toLocaleString()} {l.currency}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
