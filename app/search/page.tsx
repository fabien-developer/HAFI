import { supabaseServer } from '@/lib/supabase-server';
import Link from 'next/link';

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; type?: string }>;
}) {
  const { q, type } = await searchParams;
  const sb = supabaseServer();

  let query = sb
    .from('listings')
    .select('id, slug, title, location, price, currency, listing_type, listing_images(url, is_cover)')
    .eq('status', 'approved')
    .order('published_at', { ascending: false });

  if (type) query = query.eq('listing_type', type);
  if (q) query = query.or(`title.ilike.%${q}%,location.ilike.%${q}%,description.ilike.%${q}%`);

  const { data } = await query;

  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <Link href="/" className="text-sm font-semibold text-[#2457FF]">← Back to HAFI</Link>
      <h1 className="mt-2 text-3xl font-black text-[#101B3F]">Search Results</h1>
      <p className="mt-1 text-gray-600">
        {data?.length ?? 0} results for "{q || 'all'}"
      </p>

      {!data?.length ? (
        <p className="mt-8 rounded-xl border-2 border-dashed p-10 text-center text-gray-500">
          Nta kintu kibonetse. Gerageza ijambo ryindi.
        </p>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((l: any) => {
            const cover = l.listing_images?.find((i: any) => i.is_cover) ?? l.listing_images?.[0];
            return (
              <Link key={l.id} href={`/listings/${l.slug}`} className="group rounded-xl border bg-white overflow-hidden hover:shadow-lg transition">
                <div className="aspect-[4/3] bg-gray-100">
                  {cover ? <img src={cover.url} alt="" loading="lazy" className="h-full w-full object-cover" /> : null}
                </div>
                <div className="p-4">
                  <p className="font-bold text-[#101B3F] line-clamp-2">{l.title}</p>
                  <p className="text-sm text-gray-500 mt-1">📍 {l.location}</p>
                  <p className="mt-2 font-bold text-[#2457FF]">
                    {Number(l.price).toLocaleString()} {l.currency}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </main>
  );
}
