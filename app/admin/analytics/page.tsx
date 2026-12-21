'use client';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function AdminAnalytics() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    listings: 0, approved: 0, pending: 0, views: 0,
    bookings: 0, users: 0, providers: 0, reviews: 0, favorites: 0,
  });
  const [topListings, setTopListings] = useState<any[]>([]);

  useEffect(() => {
    (async () => {
      const { data: listings } = await supabase.from('listings').select('id, title, status, view_count');
      const { data: bookings } = await supabase.from('bookings').select('id');
      const { data: users } = await supabase.from('profiles').select('id');
      const { data: providers } = await supabase.from('providers').select('id');
      const { data: reviews } = await supabase.from('reviews').select('id');
      const { data: favorites } = await supabase.from('favorites').select('id');

      const allListings = listings || [];
      setStats({
        listings: allListings.length,
        approved: allListings.filter((l) => l.status === 'approved').length,
        pending: allListings.filter((l) => l.status === 'pending' || l.status === 'under_review').length,
        views: allListings.reduce((sum, l) => sum + (l.view_count || 0), 0),
        bookings: bookings?.length || 0,
        users: users?.length || 0,
        providers: providers?.length || 0,
        reviews: reviews?.length || 0,
        favorites: favorites?.length || 0,
      });

      const sorted = [...allListings].sort((a, b) => (b.view_count || 0) - (a.view_count || 0)).slice(0, 5);
      setTopListings(sorted);
      setLoading(false);
    })();
  }, []);

  if (loading) return <p className="font-semibold text-[#101B3F]">Loading Analytics...</p>;

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-black text-[#101B3F]">Analytics</h1>
      <p className="mt-2 text-gray-600 mb-8">Platform growth and activity overview.</p>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <Card title="Total Listings" value={stats.listings} />
        <Card title="Approved Listings" value={stats.approved} />
        <Card title="Pending Listings" value={stats.pending} />
        <Card title="Total Views" value={stats.views} />
        <Card title="Bookings" value={stats.bookings} />
        <Card title="Users" value={stats.users} />
        <Card title="Providers" value={stats.providers} />
        <Card title="Reviews" value={stats.reviews} />
        <Card title="Favorites" value={stats.favorites} />
      </div>

      <div className="mt-10 rounded-2xl border bg-white p-6">
        <h2 className="text-xl font-bold text-[#101B3F] mb-4">Top 5 Most Viewed Listings</h2>
        {topListings.length === 0 ? (
          <p className="text-sm text-gray-500">Nta listings zirahari.</p>
        ) : (
          <ol className="space-y-2">
            {topListings.map((l, i) => (
              <li key={l.id} className="flex justify-between border-b py-2 text-sm">
                <span>{i + 1}. {l.title}</span>
                <span className="font-bold text-[#2457FF]">{l.view_count || 0} views</span>
              </li>
            ))}
          </ol>
        )}
      </div>
    </div>
  );
}

function Card({ title, value }: { title: string; value: number }) {
  return (
    <div className="rounded-2xl border bg-white p-6">
      <p className="text-sm text-gray-500">{title}</p>
      <p className="mt-2 text-3xl font-black text-[#2457FF]">{value}</p>
    </div>
  );
}
