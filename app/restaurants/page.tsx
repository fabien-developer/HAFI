import { cacheLife } from 'next/cache';
import { supabaseServer } from '@/lib/supabase-server';
import Link from 'next/link';
import { ListingCard } from '@/components/listing-card';
import { SearchBar } from '@/components/search-bar';

async function getRestaurants() {
  'use cache';
  cacheLife('minutes');
  const sb = supabaseServer();
  const { data } = await sb
    .from('listings')
    .select('id, slug, title, location, price, currency, listing_type, cuisine_type, is_featured, listing_images(url, is_cover)')
    .eq('listing_type', 'restaurant')
    .eq('status', 'approved')
    .order('is_featured', { ascending: false })
    .order('published_at', { ascending: false });
  return data ?? [];
}

export default async function RestaurantsPage() {
  const data = await getRestaurants();
  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <div className="mb-8">
        <Link href="/" className="text-sm font-semibold text-[#2457FF]">← Back to HAFI</Link>
        <h1 className="mt-2 text-3xl font-black text-[#101B3F]">Restaurants in Musanze</h1>
        <p className="mt-1 text-gray-600">{data.length} restaurants</p>
      </div>

      <div className="mb-8 max-w-3xl">
        <SearchBar />
      </div>

      {data.length === 0 ? (
        <p className="rounded-xl border-2 border-dashed p-10 text-center text-gray-500">Nta resitora yagaragara ubu.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((l: any, i: number) => (
            <ListingCard key={l.id} listing={l} index={i} />
          ))}
        </div>
      )}
    </main>
  );
}
