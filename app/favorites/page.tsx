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
        .select('*, listings(id, slug, title, location, price, currency, rent_period, listing_type, listing_images(url, is_cover))')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });
      setItems(data || []);
      setLoading(false);
    })();
  }, []);

  if (loading) return <div className="p-10 text-center font-bold">Loading...</div>;

  return (
    <main className="min-h-screen bg-[#F3F6FF] p-6 pb-24">
      <div className="mx-auto max-w-4xl">
        <Link href="/me" className="text-sm font-semibold text-[#2457FF]">? Back to Me</Link>
        <h1 className="mt-2 text-3xl font-black text-[#101B3F] mb-6">My Favorites</h1>
        {items.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed p-12 text-center bg-white">
            <p className="text-gray-500">Nta listing warabitse. Kanda "?? Save Listing" kuri listing ukunda.</p>
            <Link href="/housing" className="mt-4 inline-block rounded-lg bg-[#2457FF] px-6 py-2.5 font-bold text-white">Browse Housing</Link>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2">
            {items.map((f) => {
              const l = f.listings;
              if (!l) return null;
              const cover = l.listing_images?.find((i: any) => i.is_cover) ?? l.listing_images?.[0];
              return (
                <Link key={f.id} href={`/listings/${l.slug}`} className="rounded-2xl border bg-white overflow-hidden hover:shadow-lg transition">
                  <div className="aspect-[4/3] bg-gray-100">
                    {cover ? <img src={cover.url} alt="" className="h-full w-full object-cover" /> : null}
                  </div>
                  <div className="p-4">
                    <p className="font-bold text-[#101B3F]">{l.title}</p>
                    <p className="text-sm text-gray-500">?? {l.location}</p>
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
