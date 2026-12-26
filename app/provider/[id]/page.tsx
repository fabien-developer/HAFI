import { BackButton } from '@/components/back-button';
import { supabaseServer } from '@/lib/supabase-server';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ListingCard } from '@/components/listing-card';

export const dynamic = 'force-static';

export async function generateStaticParams() {
  const sb = supabaseServer();
  const { data } = await sb
    .from('providers')
    .select('id')
    .eq('verification_status', 'approved');
  const ids = (data ?? []).map((p) => ({ id: p.id }));
  if (ids.length === 0) return [{ id: 'placeholder' }];
  return ids;
}

export default async function ProviderStorefrontPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  if (id === 'placeholder') {
    return (
      <main className="mx-auto max-w-6xl px-4 py-10 text-center">
        <h1 className="text-2xl font-black text-[#101B3F]">Provider Storefront</h1>
        <p className="mt-2 text-gray-600">Nta providers bari mu database ubu.</p>
        <Link href="/" className="mt-4 inline-block rounded-lg bg-[#2457FF] px-6 py-2 font-bold text-white"><BackButton /></Link>
      </main>
    );
  }

  const sb = supabaseServer();
  const { data: provider } = await sb
    .from('providers')
    .select('id, display_name, provider_type, phone, bio, created_at, verification_status')
    .eq('id', id)
    .eq('verification_status', 'approved')
    .maybeSingle();

  if (!provider) notFound();

  const { data: listings } = await sb
    .from('listings')
    .select('id, slug, title, location, price, currency, rent_period, listing_type, cuisine_type, is_featured, listing_images(url, is_cover)')
    .eq('provider_id', id)
    .eq('status', 'approved')
    .order('is_featured', { ascending: false });

  const all = listings ?? [];

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <Link href="/" className="text-sm font-semibold text-[#2457FF]">â† <BackButton /></Link>

      <div className="mt-4 rounded-2xl border bg-white p-6 flex flex-col md:flex-row gap-6 items-start">
        <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-[#2457FF] to-[#101B3F] flex items-center justify-center text-3xl font-black text-white">
          {provider.display_name?.charAt(0)?.toUpperCase()}
        </div>
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-3xl font-black text-[#101B3F]">{provider.display_name}</h1>
            <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700">âœ… Verified Provider</span>
          </div>
          <p className="mt-1 text-sm text-gray-500">{provider.provider_type.replace('_', ' ')}</p>
          {provider.bio && <p className="mt-3 text-gray-700">{provider.bio}</p>}
          <div className="mt-4 flex flex-wrap gap-4 text-sm text-gray-600">
            <span>ðŸ“ž {provider.phone}</span>
            <span>ðŸ“¦ {all.length} listings</span>
          </div>
        </div>
      </div>

      <h2 className="mt-10 text-2xl font-black text-[#101B3F]">Listings by {provider.display_name}</h2>
      {all.length === 0 ? (
        <p className="mt-6 text-gray-500">Nta listings zemejwe kuri uyu mucuruzi.</p>
      ) : (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {all.map((l: any, i: number) => (
            <ListingCard key={l.id} listing={l} index={i} />
          ))}
        </div>
      )}
    </main>
  );
}
