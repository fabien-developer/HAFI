import { cacheLife } from 'next/cache';
import { supabaseServer } from '@/lib/supabase-server';
import Link from 'next/link';

async function getHousingListings() {
  'use cache';
  cacheLife('minutes');

  const sb = supabaseServer();
  const { data } = await sb
    .from('listings')
    .select('id, slug, title, location, price, currency, rent_period, listing_images(url, is_cover)')
    .eq('listing_type', 'housing')
    .eq('status', 'approved')
    .order('published_at', { ascending: false });

  return data ?? [];
}

export default async function HousingPage() {
  const data = await getHousingListings();

  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <div className="mb-8">
        <Link href="/" className="text-sm font-semibold text-[#2457FF]">← Back to HAFI</Link>
        <h1 className="mt-2 text-3xl font-black text-[#101B3F]">Housing in Musanze</h1>
        <p className="mt-1 text-gray-600">{data.length} listings</p>
      </div>

      {data.length === 0 ? (
        <p className="rounded-xl border-2 border-dashed p-10 text-center text-gray-500">
          Nta nzu yagaragara ubu. Garuka vuba.
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((l: any, index: number) => {
            const cover =
              l.listing_images?.find((i: any) => i.is_cover) ?? l.listing_images?.[0];
            return (
              <Link
                key={l.id}
                href={`/listings/${l.slug}`}
                className="group block overflow-hidden rounded-xl border bg-white transition hover:shadow-lg"
              >
                <div className="aspect-[4/3] bg-gray-100">
                  {cover ? (
                    <img
                      src={cover.url}
                      alt={l.title}
                      loading={index < 3 ? 'eager' : 'lazy'}
                      decoding="async"
                      className="h-full w-full object-cover transition group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-sm text-gray-400">
                      No image
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <p className="font-semibold text-[#101B3F] line-clamp-2">{l.title}</p>
                  <p className="mt-1 text-sm text-gray-500">📍 {l.location}</p>
                  <p className="mt-2 font-bold text-[#2457FF]">
                    {Number(l.price).toLocaleString()} {l.currency}
                    {l.rent_period && (
                      <span className="text-sm font-normal text-gray-500"> / {l.rent_period}</span>
                    )}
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
