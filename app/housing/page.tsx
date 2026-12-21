import { cacheLife } from 'next/cache';
import { supabaseServer } from '@/lib/supabase-server';
import Link from 'next/link';
import { ListingCard } from '@/components/listing-card';
import { SearchBar } from '@/components/search-bar';

async function getHousing(category?: string) {
  'use cache';
  cacheLife('minutes');
  const sb = supabaseServer();
  let q = sb
    .from('listings')
    .select('id, slug, title, location, price, currency, rent_period, listing_type, category, is_featured, listing_images(url, is_cover)')
    .eq('listing_type', 'housing')
    .eq('status', 'approved');
  if (category) q = q.eq('category', category);
  const { data } = await q
    .order('is_featured', { ascending: false })
    .order('published_at', { ascending: false });
  return data ?? [];
}

export default async function HousingPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const data = await getHousing(category);

  const cats = [
    { key: '', label: 'All' },
    { key: 'room', label: 'Rooms' },
    { key: 'apartment', label: 'Apartments' },
    { key: 'house', label: 'Houses' },
  ];

  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <div className="mb-8">
        <Link href="/" className="text-sm font-semibold text-[#2457FF]">? Back to HAFI</Link>
        <h1 className="mt-2 text-3xl font-black text-[#101B3F]">Housing in Musanze</h1>
        <p className="mt-1 text-gray-600">{data.length} listings{category ? ` in ${category}` : ''}</p>
      </div>

      <div className="mb-6 max-w-3xl">
        <SearchBar />
      </div>

      <div className="mb-8 flex flex-wrap gap-2">
        {cats.map((c) => (
          <Link
            key={c.key}
            href={c.key ? `/housing?category=${c.key}` : '/housing'}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
              (category || '') === c.key
                ? 'bg-[#2457FF] text-white'
                : 'bg-white border border-gray-200 text-gray-700 hover:border-[#2457FF]'
            }`}
          >
            {c.label}
          </Link>
        ))}
      </div>

      {data.length === 0 ? (
        <p className="rounded-xl border-2 border-dashed p-10 text-center text-gray-500">
          Nta nzu yagaragara muri iyi category.
        </p>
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
