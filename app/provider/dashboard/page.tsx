'use client';
import { BackButton } from '@/components/back-button';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { PageBanner } from '@/components/page-banner';

export default function ProviderDashboard() {
  const [stats, setStats] = useState({ listings: 0, bookings: 0, messages: 0 });

  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      const { data: provider } = await supabase.from('providers').select('id').eq('profile_id', user.id).maybeSingle();
      if (!provider) return;
      const { count: listingsCount } = await supabase.from('listings').select('*', { count: 'exact', head: true }).eq('provider_id', provider.id);
      const { count: bookingsCount } = await supabase.from('bookings').select('*', { count: 'exact', head: true }).eq('provider_id', provider.id);
      setStats({ listings: listingsCount || 0, bookings: bookingsCount || 0, messages: 0 });
    })();
  }, []);

  return (
    <main className="min-h-screen bg-[#F3F6FF] pb-24">
      <PageBanner
        title="Provider Center"
        subtitle="Manage your business, listings, bookings, and messages."
        imageUrl="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1600&q=80"
      />
      <div className="mx-auto max-w-5xl px-4 py-8">
        <Link href="/me" className="text-sm font-semibold text-[#2457FF]">? <BackButton /></Link>
        <div className="mt-6 grid md:grid-cols-3 gap-4">
          <Stat title="My Listings" value={stats.listings} />
          <Stat title="Bookings" value={stats.bookings} />
          <Stat title="Messages" value={stats.messages} />
        </div>
        <div className="mt-6 grid md:grid-cols-3 gap-6">
          <Link href="/provider/listings" className="bg-white p-6 rounded-2xl border hover:border-[#2457FF] transition"><h2 className="text-lg font-bold mb-2">My Listings</h2><p className="text-sm text-gray-500">Create, edit, or remove your listings.</p></Link>
          <Link href="/provider/listings/new" className="bg-white p-6 rounded-2xl border hover:border-[#FF6B00] transition"><h2 className="text-lg font-bold mb-2">Add New Listing</h2><p className="text-sm text-gray-500">Post a new house or restaurant today.</p></Link>
          <Link href="/provider/bookings" className="bg-white p-6 rounded-2xl border hover:border-[#2457FF] transition"><h2 className="text-lg font-bold mb-2">Booking Requests</h2><p className="text-sm text-gray-500">Accept or reject buyer booking requests.</p></Link>
          <Link href="/messages" className="bg-white p-6 rounded-2xl border hover:border-[#2457FF] transition"><h2 className="text-lg font-bold mb-2">Messages</h2><p className="text-sm text-gray-500">Reply to buyers interested in your services.</p></Link>
        </div>
      </div>
    </main>
  );
}

function Stat({ title, value }: { title: string; value: number }) {
  return <div className="bg-white p-6 rounded-2xl border"><p className="text-sm text-gray-500">{title}</p><p className="text-3xl font-black text-[#2457FF]">{value}</p></div>;
}

