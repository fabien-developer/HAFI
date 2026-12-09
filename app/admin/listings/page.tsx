'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';

type Listing = {
  id: string; title: string; listing_type: string; location: string;
  price: number; currency: string; status: string; created_at: string;
};

export default function AdminListings() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [listings, setListings] = useState<Listing[]>([]);
  const [saving, setSaving] = useState<string | null>(null);
  const [message, setMessage] = useState('');

  async function loadListings() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { router.replace('/login'); return; }
    const { data: role } = await supabase.rpc('current_admin_role');
    if (!role) { router.replace('/'); return; }

    const { data } = await supabase.from('listings').select('*').order('created_at', { ascending: false });
    setListings(data || []);
    setLoading(false);
  }

  useEffect(() => { loadListings(); }, []);

  async function updateStatus(id: string, status: string) {
    setSaving(id); setMessage('');
    const { error } = await supabase.from('listings').update({ status, updated_at: new Date().toISOString() }).eq('id', id);
    if (error) setMessage(error.message);
    else { setMessage('Listing status updated!'); await loadListings(); }
    setSaving(null);
  }

  if (loading) return <p className="font-semibold text-[#101B3F]">Loading Listings...</p>;

  return (
    <div>
      <h1 className="text-3xl font-black text-[#101B3F]">Listing Management</h1>
      <p className="mt-2 text-gray-600">Review and approve properties and restaurants before they appear publicly.</p>
      
      {message && <div className="mt-4 rounded-lg bg-green-50 p-3 text-sm text-green-700">{message}</div>}

      <div className="mt-8 space-y-4">
        {listings.map((l) => (
          <div key={l.id} className="rounded-xl bg-white p-5 shadow-sm border border-gray-100">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3 className="font-bold text-lg text-[#101B3F]">{l.title}</h3>
                <p className="text-sm text-gray-500 mt-1">{l.listing_type} · {l.location} · {l.price.toLocaleString()} {l.currency}</p>
                <p className="text-xs text-gray-400 mt-1">Submitted: {new Date(l.created_at).toLocaleDateString()}</p>
              </div>
              <div className="text-sm font-bold text-[#2457FF] bg-blue-50 px-3 py-1 rounded-full">{l.status}</div>
            </div>
            <div className="mt-4 flex gap-2">
              <button onClick={() => updateStatus(l.id, 'approved')} disabled={saving === l.id} className="rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700">Approve</button>
              <button onClick={() => updateStatus(l.id, 'under_review')} disabled={saving === l.id} className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700">Review</button>
              <button onClick={() => updateStatus(l.id, 'rejected')} disabled={saving === l.id} className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700">Reject</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}