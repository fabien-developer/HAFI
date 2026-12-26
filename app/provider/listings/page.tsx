'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { PageBanner } from '@/components/page-banner';

export default function MyListingsPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [listings, setListings] = useState<any[]>([]);

  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.replace('/login'); return; }
      const { data: p } = await supabase.from('providers').select('id').eq('profile_id', user.id).maybeSingle();
      if (!p) { router.replace('/provider/register'); return; }
      const { data } = await supabase.from('listings').select('*').eq('provider_id', p.id).order('created_at', { ascending: false });
      setListings(data || []); setLoading(false);
    })();
  }, [router]);

  if (loading) return <div className="p-10 text-center font-bold">Loading...</div>;

  return (
    <main className="min-h-screen bg-[#F3F6FF] pb-24">
      <PageBanner
        title="My Listings"
        subtitle="Manage your listings (drafts, pending, approved)."
        imageUrl="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1600&q=80"
      />
      <div className="mx-auto max-w-4xl px-4 py-8">
        <Link href="/provider/dashboard" className="text-sm font-semibold text-[#2457FF]">? Back to Provider</Link>
        <div className="mt-4 flex justify-end">
          <Link href="/provider/listings/new" className="rounded-lg bg-[#FF6B00] px-5 py-2 text-sm font-bold text-white">+ New Listing</Link>
        </div>
        {listings.length === 0 ? (
          <p className="mt-8 rounded-xl border-2 border-dashed p-10 text-center text-gray-500">Nta listing ufite. Kanda "+ New Listing".</p>
        ) : (
          <div className="mt-6 space-y-4">
            {listings.map((l) => (
              <div key={l.id} className="rounded-2xl border bg-white p-5 flex justify-between">
                <div>
                  <h3 className="font-bold text-[#101B3F]">{l.title}</h3>
                  <p className="text-sm text-gray-500">{l.listing_type} · {Number(l.price).toLocaleString()} {l.currency}</p>
                </div>
                <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-bold h-fit">{l.status.replaceAll('_', ' ')}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
