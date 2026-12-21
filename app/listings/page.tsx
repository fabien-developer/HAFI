export const instant = false;

import { supabaseServer } from '@/lib/supabase-server';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ReportButton } from '@/components/report-button';
import { BookingForm } from '@/components/booking-form';
import { FavoriteButton } from '@/components/favorite-button';
import { ListingCard } from '@/components/listing-card';

export default async function ListingDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const sb = supabaseServer();

  const { data: l } = await sb
    .from('listings')
    .select('id, provider_id, title, description, listing_type, location, price, currency, rent_period, bedrooms, bathrooms, cuisine_type, opening_hours, contact_phone, contact_whatsapp, slug, is_featured, view_count, listing_images(url, is_cover), providers(id, display_name, profile_id, verification_status)')
    .eq('slug', slug)
    .eq('status', 'approved')
    .maybeSingle();

  if (!l) notFound();

  sb.rpc('increment_listing_view', { listing_slug: slug });

  const images = (l as any).listing_images || [];
  const cover = images.find((i: any) => i.is_cover);
  const others = images.filter((i: any) => i.url !== cover?.url);
  const allImages: any[] = cover ? [cover, ...others] : others;

  const providerRaw = (l as any).providers;
  const provider = Array.isArray(providerRaw) ? providerRaw[0] : providerRaw;

  const { data: similarRaw } = await sb
    .from('listings')
    .select('id, slug, title, location, price, currency, rent_period, listing_type, cuisine_type, is_featured, listing_images(url, is_cover)')
    .eq('listing_type', l.listing_type)
    .eq('status', 'approved')
    .neq('id', l.id)
    .order('is_featured', { ascending: false })
    .limit(3);
  const similar = similarRaw ?? [];

  const { data: reviews } = await sb
    .from('reviews')
    .select('id, rating, comment, created_at')
    .eq('listing_id', l.id)
    .order('created_at', { ascending: false });

  const reviewList = reviews ?? [];
  const avgRating = reviewList.length
    ? (reviewList.reduce((sum, r) => sum + r.rating, 0) / reviewList.length).toFixed(1)
    : null;

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <Link href="/" className="text-sm font-semibold text-[#2457FF]">← Back to HAFI</Link>

      <div className="mt-4 grid gap-2 sm:grid-cols-3">
        {allImages.slice(0, 3).map((img, i) => (
          <img
            key={img.url}
            src={img.url}
            alt={l.title}
            className={`h-48 w-full rounded-xl object-cover ${i === 0 ? 'sm:col-span-2 sm:row-span-2 sm:h-full' : ''}`}
          />
        ))}
        {allImages.length === 0 && (
          <div className="col-span-3 flex h-48 items-center justify-center rounded-xl bg-gray-100 text-gray-400">No image</div>
        )}
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="flex flex-wrap items-center gap-2">
            {l.is_featured && (
              <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-bold text-yellow-800">⭐ Featured</span>
            )}
            {provider?.verification_status === 'approved' && (
              <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700">✅ Verified Provider</span>
            )}
            <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-700">
              {l.listing_type === 'housing' ? '🏠 Housing' : '🍽️ Restaurant'}
            </span>
            <span className="text-xs text-gray-400">👁️ {l.view_count ?? 0} views</span>
          </div>

          <h1 className="mt-3 text-3xl font-black text-[#101B3F]">{l.title}</h1>
          <p className="mt-2 text-gray-600">📍 {l.location}</p>

          {avgRating && (
            <p className="mt-2 text-sm font-bold text-yellow-600">
              ⭐ {avgRating} / 5 ({reviewList.length} reviews)
            </p>
          )}

          <p className="mt-4 whitespace-pre-line text-gray-800">{l.description}</p>

          {l.listing_type === 'housing' && (
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm">
              <Box label="Bedrooms" value={l.bedrooms ?? '—'} />
              <Box label="Bathrooms" value={l.bathrooms ?? '—'} />
              <Box label="Price" value={`${Number(l.price).toLocaleString()} ${l.currency}${l.rent_period ? ' / ' + l.rent_period : ''}`} />
            </div>
          )}

          {l.listing_type === 'restaurant' && (
            <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
              <Box label="Cuisine" value={l.cuisine_type ?? '—'} />
              <Box label="Hours" value={l.opening_hours ?? '—'} />
            </div>
          )}

          <div className="mt-10">
            <h2 className="text-2xl font-black text-[#101B3F] mb-4">Customer Reviews</h2>
            {reviewList.length === 0 ? (
              <p className="text-sm text-gray-500">Nta reviews zirahari. Ba uwa mbere gutanga igitekerezo!</p>
            ) : (
              <div className="space-y-3">
                {reviewList.map((r) => (
                  <div key={r.id} className="rounded-xl border bg-white p-4">
                    <p className="text-yellow-500">{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</p>
                    <p className="mt-1 text-sm text-gray-700">{r.comment}</p>
                    <p className="mt-1 text-xs text-gray-400">{new Date(r.created_at).toLocaleDateString()}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <aside className="lg:col-span-1">
          <div className="sticky top-24 rounded-2xl border bg-white p-5">
            {Number(l.price) > 0 && (
              <p className="text-3xl font-black text-[#2457FF]">
                {Number(l.price).toLocaleString()} {l.currency}
                {l.rent_period && <span className="text-sm font-normal text-gray-500"> / {l.rent_period}</span>}
              </p>
            )}

            <div className="mt-4 rounded-xl bg-gray-50 p-4">
              <p className="text-xs text-gray-500">Provider</p>
              <p className="font-bold text-[#101B3F]">{provider?.display_name}</p>
              {provider?.verification_status === 'approved' && (
                <p className="text-xs font-bold text-green-600">✅ Verified</p>
              )}
              {provider?.id && (
                <Link href={`/provider/${provider.id}`} className="mt-2 inline-block text-sm font-semibold text-[#2457FF] hover:underline">
                  View Storefront →
                </Link>
              )}
            </div>

            {l.provider_id && provider?.profile_id && (
              <BookingForm listingId={l.id} providerId={l.provider_id} />
            )}

            {l.provider_id && (
              <Link
                href={`/messages?listing=${l.id}&provider=${l.provider_id}`}
                className="mt-2 block rounded-lg bg-[#101B3F] py-2.5 text-center font-semibold text-white hover:bg-gray-800 transition"
              >
                💬 Message Provider
              </Link>
            )}

            <FavoriteButton listingId={l.id} />

            {l.contact_phone && (
              <a href={`tel:${l.contact_phone}`} className="mt-2 block rounded-lg bg-[#2457FF] py-2.5 text-center font-semibold text-white">
                📞 Call
              </a>
            )}

            {l.contact_whatsapp && (
              <a href={`https://wa.me/${String(l.contact_whatsapp).replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="mt-2 block rounded-lg bg-[#FF6B00] py-2.5 text-center font-semibold text-white">
                💬 WhatsApp
              </a>
            )}

            <ReportButton listingId={l.id} providerProfileId={provider?.profile_id} />
          </div>
        </aside>
      </div>

      {similar.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-black text-[#101B3F] mb-6">Similar Listings</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((s: any, i: number) => (
              <ListingCard key={s.id} listing={s} index={i} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

function Box({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-lg bg-gray-50 p-3">
      <p className="text-xs text-gray-500">{label}</p>
      <p className="font-medium text-[#101B3F]">{value}</p>
    </div>
  );
}