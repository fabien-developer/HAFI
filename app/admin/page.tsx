'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';

export default function AdminOverview() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ providers: 0, pendingProviders: 0, listings: 0, pendingListings: 0 });

  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.replace('/login'); return; }

      const { data: role } = await supabase.rpc('current_admin_role');
      if (!role) { router.replace('/'); return; }

      const { data: providers } = await supabase.from('providers').select('verification_status');
      const { data: listings } = await supabase.from('listings').select('status');

      setStats({
        providers: providers?.length || 0,
        pendingProviders: providers?.filter(p => p.verification_status === 'pending' || p.verification_status === 'under_review').length || 0,
        listings: listings?.length || 0,
        pendingListings: listings?.filter(l => l.status === 'pending' || l.status === 'under_review').length || 0,
      });
      setLoading(false);
    })();
  }, [router]);

  if (loading) return <p className="font-semibold text-[#101B3F]">Loading Overview...</p>;

  return (
    <div>
      <h1 className="text-3xl font-black text-[#101B3F]">Dashboard Overview</h1>
      <p className="mt-2 text-gray-600">Welcome back! Here is what is happening on HAFI today.</p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Providers" value={stats.providers} />
        <StatCard title="Pending Providers" value={stats.pendingProviders} />
        <StatCard title="Total Listings" value={stats.listings} />
        <StatCard title="Pending Listings" value={stats.pendingListings} />
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <Link href="/admin/providers" className="block rounded-2xl bg-white p-6 shadow-sm border border-gray-100 hover:shadow-md transition">
          <h2 className="text-xl font-bold text-[#101B3F]">Manage Providers →</h2>
          <p className="mt-2 text-sm text-gray-500">Review and approve new property owners and restaurants.</p>
        </Link>
        <Link href="/admin/listings" className="block rounded-2xl bg-white p-6 shadow-sm border border-gray-100 hover:shadow-md transition">
          <h2 className="text-xl font-bold text-[#101B3F]">Manage Listings →</h2>
          <p className="mt-2 text-sm text-gray-500">Review new listings before they go public on the website.</p>
        </Link>
      </div>
    </div>
  );
}

function StatCard({ title, value }: { title: string; value: number }) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100">
      <p className="text-sm font-medium text-gray-500">{title}</p>
      <p className="mt-3 text-4xl font-black text-[#2457FF]">{value}</p>
    </div>
  );
}