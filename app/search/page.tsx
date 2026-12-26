'use client';
import { BackButton } from '@/components/back-button';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { PageBanner } from '@/components/page-banner';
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
      if (type) query = query.eq('listing_type', type);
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
    <main className="bg-[#F3F6FF] min-h-screen pb-24">
      <PageBanner
        title="Search Results"
        subtitle={`${data.length} results${q ? ` for "${q}"` : ''}`}
        imageUrl="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1600&q=80"
      />
      <div className="mx-auto max-w-7xl px-4 py-8">
        <Link href="/" className="text-sm font-semibold text-[#2457FF]">? <BackButton /></Link>
        {data.length === 0 ? (
          <p className="mt-8 rounded-xl border-2 border-dashed p-10 text-center text-gray-500">Nta kintu kibonetse.</p>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.map((l: any, i: number) => <ListingCard key={l.id} listing={l} index={i} />)}
          </div>
        )}
      </div>
    </main>
  );
}

