'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';

export default function AdminOverview() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ providers: 0, pendingProviders: 0, listings: 0, pendingListings: 0 });
  const [pendingProvidersList, setPendingProvidersList] = useState<any[]>([]);
  const [pendingListingsList, setPendingListingsList] = useState<any[]>([]);
  const [saving, setSaving] = useState<string | null>(null);
  const [message, setMessage] = useState('');

  async function loadData() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { router.replace('/login'); return; }

    const { data: role } = await supabase.rpc('current_admin_role');
    if (!role) { router.replace('/'); return; }

    const { data: providers } = await supabase.from('providers').select('*').order('created_at', { ascending: false });
    const { data: listings } = await supabase.from('listings').select('*, listing_images(url, is_cover)').order('created_at', { ascending: false });

    setStats({
      providers: providers?.length || 0,
      pendingProviders: providers?.filter(p => p.verification_status === 'pending' || p.verification_status === 'under_review').length || 0,
      listings: listings?.length || 0,
      pendingListings: listings?.filter(l => l.status === 'pending' || l.status === 'under_review').length || 0,
    });

    setPendingProvidersList(providers?.filter(p => p.verification_status === 'pending' || p.verification_status === 'under_review') || []);
    setPendingListingsList(listings?.filter(l => l.status === 'pending' || l.status === 'under_review') || []);
    setLoading(false);
  }

  useEffect(() => { loadData(); }, []);

  async function updateProviderStatus(id: string, status: string) {
    setSaving(id); setMessage('');
    const { data: { user } } = await supabase.auth.getUser();

    const { error } = await supabase
      .from('providers')
      .update({ verification_status: status, updated_at: new Date().toISOString() })
      .eq('id', id);

    if (error) {
      setMessage(error.message);
    } else {
      // ANDIKA MURI AUDIT LOG
      await supabase.from('audit_logs').insert({
        actor_id: user?.id,
        action: `provider_${status}`,
        entity_type: 'provider',
        entity_id: id,
        new_value: { verification_status: status },
      });
      setMessage(`Provider status updated to ${status}.`);
      await loadData();
    }
    setSaving(null);
  }

  async function updateListingStatus(id: string, status: string) {
    setSaving(id); setMessage('');
    const { data: { user } } = await supabase.auth.getUser();

    const { error } = await supabase
      .from('listings')
      .update({ status, updated_at: new Date().toISOString() })
      .eq('id', id);

    if (error) {
      setMessage(error.message);
    } else {
      // ANDIKA MURI AUDIT LOG
      await supabase.from('audit_logs').insert({
        actor_id: user?.id,
        action: `listing_${status}`,
        entity_type: 'listing',
        entity_id: id,
        new_value: { status },
      });
      setMessage(`Listing status updated to ${status}.`);
      await loadData();
    }
    setSaving(null);
  }

  if (loading) return <p className="font-semibold text-[#101B3F] p-10">Loading Admin Dashboard...</p>;

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-black text-[#101B3F]">Admin Dashboard</h1>
      <p className="mt-2 text-gray-600">Welcome back! Here are the latest requests waiting for your approval.</p>

      {message && (
        <div className="mt-4 rounded-lg bg-green-50 p-3 text-sm text-green-700 font-semibold border border-green-200">
          {message}
        </div>
      )}

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Providers" value={stats.providers} />
        <StatCard title="Pending Providers" value={stats.pendingProviders} highlight={stats.pendingProviders > 0} />
        <StatCard title="Total Listings" value={stats.listings} />
        <StatCard title="Pending Listings" value={stats.pendingListings} highlight={stats.pendingListings > 0} />
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100 flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-[#101B3F]">New Provider Requests</h2>
            <Link href="/admin/providers" className="text-sm font-semibold text-[#2457FF] hover:underline">View All</Link>
          </div>

          {pendingProvidersList.length === 0 ? (
            <div className="flex-1 flex items-center justify-center p-6 bg-gray-50 rounded-xl border border-dashed border-gray-200">
              <p className="text-gray-500 text-sm">No pending provider requests.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {pendingProvidersList.map((p) => (
                <div key={p.id} className="rounded-xl border border-gray-200 p-4">
                  <h3 className="font-bold text-[#101B3F]">{p.display_name}</h3>
                  <p className="text-sm text-gray-500">{p.provider_type.replace('_', ' ')} · {p.phone}</p>
                  <div className="mt-3 flex gap-2">
                    <button onClick={() => updateProviderStatus(p.id, 'approved')} disabled={saving === p.id} className="rounded-lg bg-green-600 px-4 py-1.5 text-xs font-bold text-white hover:bg-green-700 disabled:opacity-50">Approve</button>
                    <button onClick={() => updateProviderStatus(p.id, 'rejected')} disabled={saving === p.id} className="rounded-lg bg-red-600 px-4 py-1.5 text-xs font-bold text-white hover:bg-red-700 disabled:opacity-50">Reject</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100 flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-[#101B3F]">New Listing Requests</h2>
            <Link href="/admin/listings" className="text-sm font-semibold text-[#2457FF] hover:underline">View All</Link>
          </div>

          {pendingListingsList.length === 0 ? (
            <div className="flex-1 flex items-center justify-center p-6 bg-gray-50 rounded-xl border border-dashed border-gray-200">
              <p className="text-gray-500 text-sm">No pending listing requests.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {pendingListingsList.map((l) => {
                const cover = l.listing_images?.find((i: any) => i.is_cover) ?? l.listing_images?.[0];
                return (
                  <div key={l.id} className="rounded-xl border border-gray-200 p-4 flex gap-4">
                    <div className="h-16 w-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                      {cover ? <img src={cover.url} alt="" className="h-full w-full object-cover" /> : null}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-[#101B3F] line-clamp-1">{l.title}</h3>
                      <p className="text-sm text-gray-500">{l.location} · {Number(l.price).toLocaleString()} {l.currency}</p>
                      <div className="mt-2 flex gap-2">
                        <button onClick={() => updateListingStatus(l.id, 'approved')} disabled={saving === l.id} className="rounded-lg bg-green-600 px-3 py-1 text-xs font-bold text-white hover:bg-green-700 disabled:opacity-50">Approve</button>
                        <button onClick={() => updateListingStatus(l.id, 'rejected')} disabled={saving === l.id} className="rounded-lg bg-red-600 px-3 py-1 text-xs font-bold text-white hover:bg-red-700 disabled:opacity-50">Reject</button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, highlight = false }: { title: string; value: number; highlight?: boolean }) {
  return (
    <div className={`rounded-2xl p-6 shadow-sm border ${highlight ? 'bg-[#FFF3E8] border-orange-200' : 'bg-white border-gray-100'}`}>
      <p className="text-sm font-medium text-gray-500">{title}</p>
      <p className={`mt-3 text-4xl font-black ${highlight ? 'text-[#FF6B00]' : 'text-[#2457FF]'}`}>{value}</p>
    </div>
  );
}