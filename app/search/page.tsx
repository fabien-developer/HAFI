import { supabaseServer } from '@/lib/supabase-server';
import Link from 'next/link';
import { ListingCard } from '@/components/listing-card';

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string;
    type?: string;
    location?: string;
    minPrice?: string;
    maxPrice?: string;
    sort?: string;
  }>;
}) {
  const sp = await searchParams;
  const { q, type, location, minPrice, maxPrice, sort } = sp;
  const sb = supabaseServer();

  let query = sb
    .from('listings')
    .select('id, slug, title, location, price, currency, listing_type, rent_period, is_featured, cuisine_type, listing_images(url, is_cover)')
    .eq('status', 'approved');

  if (type) query = query.eq('listing_type', type);
  if (location) query = query.ilike('location', `%${location}%`);
  if (q) query = query.or(`title.ilike.%${q}%,location.ilike.%${q}%,description.ilike.%${q}%`);
  if (minPrice) query = query.gte('price', Number(minPrice));
  if (maxPrice) query = query.lte('price', Number(maxPrice));

  switch (sort) {
    case 'price_asc': query = query.order('price', { ascending: true }); break;
    case 'price_desc': query = query.order('price', { ascending: false }); break;
    case 'popular': query = query.order('view_count', { ascending: false }); break;
    default: query = query.order('is_featured', { ascending: false }).order('published_at', { ascending: false });
  }

  const { data } = await query;
  const listings = data ?? [];

  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <Link href="/" className="text-sm font-semibold text-[#2457FF]">← Back to HAFI</Link>

      <div className="mt-4 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-[#101B3F]">Search Results</h1>
          <p className="mt-1 text-gray-600">
            {listings.length} results{q ? ` for "${q}"` : ''}
          </p>
        </div>

        <form method="get" className="flex flex-wrap items-center gap-2 bg-white p-2 rounded-xl border">
          <input type="hidden" name="q" value={q || ''} />
          <input type="hidden" name="type" value={type || ''} />

          <input
            name="location"
            defaultValue={location || ''}
            placeholder="Location"
            className="rounded-lg border border-gray-200 px-3 py-2 text-sm w-36"
          />
          <input
            name="minPrice"
            type="number"
            defaultValue={minPrice || ''}
            placeholder="Min price"
            className="rounded-lg border border-gray-200 px-3 py-2 text-sm w-28"
          />
          <input
            name="maxPrice"
            type="number"
            defaultValue={maxPrice || ''}
            placeholder="Max price"
            className="rounded-lg border border-gray-200 px-3 py-2 text-sm w-28"
          />
          <select
            name="sort"
            defaultValue={sort || 'newest'}
            className="rounded-lg border border-gray-200 px-3 py-2 text-sm"
          >
            <option value="newest">Newest</option>
            <option value="price_asc">Price ↑</option>
            <option value="price_desc">Price ↓</option>
            <option value="popular">Most viewed</option>
          </select>
          <button className="rounded-lg bg-[#2457FF] px-4 py-2 text-sm font-bold text-white">
            Apply
          </button>
        </form>
      </div>

      {listings.length === 0 ? (
        <p className="mt-10 rounded-xl border-2 border-dashed p-10 text-center text-gray-500">
          Nta kintu kibonetse. Gerageza guhindura filters.
        </p>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {listings.map((l: any, i: number) => (
            <ListingCard key={l.id} listing={l} index={i} />
          ))}
        </div>
      )}
    </main>
  );
}
