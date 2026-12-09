'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';

type Provider = {
  id: string; display_name: string; provider_type: string; phone: string | null;
  verification_status: string; created_at: string;
};

export default function AdminProviders() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [providers, setProviders] = useState<Provider[]>([]);
  const [saving, setSaving] = useState<string | null>(null);
  const [message, setMessage] = useState('');

  async function loadProviders() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { router.replace('/login'); return; }
    const { data: role } = await supabase.rpc('current_admin_role');
    if (!role) { router.replace('/'); return; }

    const { data } = await supabase.from('providers').select('*').order('created_at', { ascending: false });
    setProviders(data || []);
    setLoading(false);
  }

  useEffect(() => { loadProviders(); }, []);

  async function updateStatus(id: string, status: string) {
    setSaving(id); setMessage('');
    const { error } = await supabase.from('providers').update({ verification_status: status, updated_at: new Date().toISOString() }).eq('id', id);
    if (error) setMessage(error.message);
    else { setMessage('Provider status updated!'); await loadProviders(); }
    setSaving(null);
  }

  if (loading) return <p className="font-semibold text-[#101B3F]">Loading Providers...</p>;

  return (
    <div>
      <h1 className="text-3xl font-black text-[#101B3F]">Provider Management</h1>
      <p className="mt-2 text-gray-600">Review property owners and restaurant applications.</p>
      
      {message && <div className="mt-4 rounded-lg bg-green-50 p-3 text-sm text-green-700">{message}</div>}

      <div className="mt-8 space-y-4">
        {providers.map((p) => (
          <div key={p.id} className="rounded-xl bg-white p-5 shadow-sm border border-gray-100">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3 className="font-bold text-lg text-[#101B3F]">{p.display_name}</h3>
                <p className="text-sm text-gray-500 mt-1">{p.provider_type.replace('_', ' ')} · Phone: {p.phone || 'N/A'}</p>
                <p className="text-xs text-gray-400 mt-1">Submitted: {new Date(p.created_at).toLocaleDateString()}</p>
              </div>
              <div className="text-sm font-bold text-[#2457FF] bg-blue-50 px-3 py-1 rounded-full">{p.verification_status}</div>
            </div>
            <div className="mt-4 flex gap-2">
              <button onClick={() => updateStatus(p.id, 'approved')} disabled={saving === p.id} className="rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700">Approve</button>
              <button onClick={() => updateStatus(p.id, 'under_review')} disabled={saving === p.id} className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700">Review</button>
              <button onClick={() => updateStatus(p.id, 'rejected')} disabled={saving === p.id} className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700">Reject</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}