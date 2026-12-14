export const instant = false;

import { supabaseServer } from '@/lib/supabase-server';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ReportButton } from '@/components/report-button';

export default async function ListingDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const sb = supabaseServer();

  const { data: l } = await sb
    .from('listings')
    .select('id, provider_id, title, description, listing_type, location, price, currency, rent_period, bedrooms, bathrooms, cuisine_type, opening_hours, contact_phone, contact_whatsapp, slug, listing_images(url, is_cover), providers(id, display_name, profile_id)')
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

  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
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

      <div className="mt-8 grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2">
          <h1 className="text-3xl font-black text-[#101B3F]">{l.title}</h1>
          <p className="mt-2 text-gray-600">📍 {l.location}</p>
          <p className="mt-4 whitespace-pre-line text-gray-800">{l.description}</p>

          {l.listing_type === 'housing' && (
            <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
              <Box label="Bedrooms" value={l.bedrooms ?? '—'} />
              <Box label="Bathrooms" value={l.bathrooms ?? '—'} />
            </div>
          )}

          {l.listing_type === 'restaurant' && (
            <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
              <Box label="Cuisine" value={l.cuisine_type ?? '—'} />
              <Box label="Hours" value={l.opening_hours ?? '—'} />
            </div>
          )}
        </div>

        <aside className="rounded-xl border border-[#E5EAF5] p-5 h-fit">
          {Number(l.price) > 0 && (
            <p className="text-2xl font-black text-[#2457FF]">
              {Number(l.price).toLocaleString()} {l.currency}
              {l.rent_period && <span className="text-sm font-normal text-gray-500"> / {l.rent_period}</span>}
            </p>
          )}

          <p className="mt-3 text-sm text-gray-600">Provider: {provider?.display_name}</p>

          {l.provider_id && (
            <Link
              href={`/messages?listing=${l.id}&provider=${l.provider_id}`}
              className="mt-4 block rounded-lg bg-[#101B3F] py-2.5 text-center font-semibold text-white hover:bg-gray-800 transition"
            >
              💬 Message Provider
            </Link>
          )}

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

          {/* BUTO NSHYA YO KUREGA (REPORT) */}
          <ReportButton listingId={l.id} providerProfileId={provider?.profile_id} />
        </aside>
      </div>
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