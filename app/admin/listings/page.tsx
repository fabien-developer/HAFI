import { Icon } from '@/components/icon';
'use client';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function AdminListings() {
  const [loading, setLoading] = useState(true);
  const [listings, setListings] = useState<any[]>([]);
  const [saving, setSaving] = useState<string | null>(null);
  const [message, setMessage] = useState('');

  async function load() {
    const { data } = await supabase
      .from('listings')
      .select('*, listing_images(url, is_cover)')
      .order('created_at', { ascending: false });
    setListings(data || []);
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  async function updateStatus(id: string, status: string) {
    setSaving(id);
    await supabase.from('listings').update({ status, updated_at: new Date().toISOString() }).eq('id', id);
    setMessage(`Listing marked as ${status}.`);
    await load();
    setSaving(null);
  }

  async function toggleFeatured(id: string, current: boolean) {
    setSaving(id);
    await supabase.from('listings').update({ is_featured: !current }).eq('id', id);
    setMessage(!current ? 'Listing featured!' : 'Removed from featured.');
    await load();
    setSaving(null);
  }

  if (loading) return <p className="font-semibold text-[#101B3F]">Loading Listings...</p>;

  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-3xl font-black text-[#101B3F]">Listing Management</h1>
      <p className="mt-2 text-gray-600 mb-4">Review, approve, reject, or feature listings.</p>

      {message && (
        <div className="mb-4 rounded-lg border border-green-200 bg-green-50 p-3 text-sm font-semibold text-green-700">
          {message}
        </div>
      )}

      <div className="space-y-4">
        {listings.map((l) => {
          const cover = l.listing_images?.find((i: any) => i.is_cover) ?? l.listing_images?.[0];
          return (
            <div key={l.id} className="rounded-2xl border bg-white p-5 flex gap-4">
              <div className="h-20 w-20 overflow-hidden rounded-lg bg-gray-100">
                {cover ? <img src={cover.url} alt="" className="h-full w-full object-cover" /> : null}
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-bold text-[#101B3F]">
                      {l.title} {l.is_featured && <span className="ml-2 rounded bg-yellow-100 px-2 py-0.5 text-xs font-bold text-yellow-800"><Icon name="star" className="inline h-4 w-4" /> Featured</span>}
                    </h3>
                    <p className="text-sm text-gray-500">{l.listing_type} · {l.location} · {Number(l.price).toLocaleString()} {l.currency}</p>
                  </div>
                  <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-bold">{l.status}</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button onClick={() => updateStatus(l.id, 'approved')} disabled={saving === l.id} className="rounded-lg bg-green-600 px-3 py-1.5 text-xs font-bold text-white">Approve</button>
                  <button onClick={() => updateStatus(l.id, 'rejected')} disabled={saving === l.id} className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-bold text-white">Reject</button>
                  <button onClick={() => toggleFeatured(l.id, !!l.is_featured)} disabled={saving === l.id} className="rounded-lg bg-yellow-500 px-3 py-1.5 text-xs font-bold text-white">
                    {l.is_featured ? 'Unfeature' : 'Feature'}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

