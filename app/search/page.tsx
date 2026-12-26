'use client';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { ListingCard } from '@/components/listing-card';

export default function SearchPage() {
  const searchParams = useSearchParams();
  const q = searchParams.get('q');
  const type = searchParams.get('type');
  const location = searchParams.get('location');
  const minPrice = searchParams.get('minPrice');
  const maxPrice = searchParams.get('maxPrice');
  const sort = searchParams.get('sort');
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    (async () => {
      let query = supabase
        .from('listings')
        .select('id, slug, title, location, price, currency, rent_period, listing_type, cuisine_type, is_featured, listing_images(url, is_cover)')
        .eq('status', 'approved');

      if (type && (type === 'housing' || type === 'restaurant')) {
        query = query.eq('listing_type', type);
      }
      if (location) query = query.ilike('location', `%${location}%`);
      if (q) query = query.or(`title.ilike.%${q}%,location.ilike.%${q}%,description.ilike.%${q}%`);
      if (minPrice) query = query.gte('price', Number(minPrice));
      if (maxPrice) query = query.lte('price', Number(maxPrice));

      if (sort === 'price_asc') query = query.order('price', { ascending: true });
      else if (sort === 'price_desc') query = query.order('price', { ascending: false });
      else if (sort === 'popular') query = query.order('view_count', { ascending: false });
      else query = query.order('is_featured', { ascending: false }).order('published_at', { ascending: false });

      const { data: listings } = await query;
      setData(listings ?? []);
    })();
  }, [q, type, location, minPrice, maxPrice, sort]);

  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <Link href="/" className="text-sm font-semibold text-[#2457FF]">? Back to HAFI</Link>
      <h1 className="mt-2 text-3xl font-black text-[#101B3F]">Search Results</h1>
      <p className="mt-1 text-gray-600">{data.length} results{q ? ` for "${q}"` : ''}</p>
      {data.length === 0 ? (
        <p className="mt-10 rounded-xl border-2 border-dashed p-10 text-center text-gray-500">Nta kintu kibonetse.</p>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((l: any, i: number) => <ListingCard key={l.id} listing={l} index={i} />)}
        </div>
      )}
    </main>
  );
}
