'use client';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function AdminProviders() {
  const [loading, setLoading] = useState(true);
  const [providers, setProviders] = useState<any[]>([]);
  const [saving, setSaving] = useState<string | null>(null);
  const [message, setMessage] = useState('');

  async function load() {
    const { data } = await supabase.from('providers').select('*').order('created_at', { ascending: false });
    setProviders(data || []);
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  async function updateStatus(id: string, status: string) {
    setSaving(id); setMessage('');
    const { data: { user } } = await supabase.auth.getUser();

    const { error } = await supabase.from('providers').update({ verification_status: status, updated_at: new Date().toISOString() }).eq('id', id);
    if (error) setMessage(error.message);
    else {
      await supabase.from('audit_logs').insert({
        actor_id: user?.id,
        action: `provider_${status}`,
        entity_type: 'provider',
        entity_id: id,
        new_value: { verification_status: status },
      });
      setMessage(`Provider marked as ${status}.`);
      load();
    }
    setSaving(null);
  }

  if (loading) return <p className="font-semibold text-[#101B3F]">Loading Providers...</p>;

  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-3xl font-black text-[#101B3F]">Provider Management</h1>
      <p className="mt-2 text-gray-600 mb-6">Review provider applications, documents, and approve/reject.</p>

      {message && <div className="mb-4 rounded-lg bg-green-50 border border-green-200 p-3 text-sm font-semibold text-green-700">{message}</div>}

      <div className="space-y-4">
        {providers.map((p) => {
          const docs = p.verification_documents || {};
          return (
            <div key={p.id} className="rounded-2xl border bg-white p-6">
              <div className="flex flex-wrap justify-between gap-4">
                <div>
                  <h3 className="font-bold text-lg text-[#101B3F]">{p.display_name}</h3>
                  <p className="text-sm text-gray-500">{p.provider_type.replace('_', ' ')} · {p.phone}</p>
                  {p.bio && <p className="mt-2 text-sm text-gray-700">{p.bio}</p>}
                  <p className="text-xs text-gray-400 mt-2">Submitted: {new Date(p.created_at).toLocaleDateString()}</p>
                </div>
                <span className="h-fit rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-[#2457FF]">{p.verification_status}</span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {docs.id_document && <a href={`${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/provider-documents/${docs.id_document}`} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-gray-100 px-3 py-1.5 text-xs font-bold text-[#101B3F] hover:bg-gray-200">?? ID Document</a>}
                {docs.rdb_certificate && <a href={`${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/provider-documents/${docs.rdb_certificate}`} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-gray-100 px-3 py-1.5 text-xs font-bold text-[#101B3F] hover:bg-gray-200">?? RDB Certificate</a>}
                {docs.property_ownership && <a href={`${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/provider-documents/${docs.property_ownership}`} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-gray-100 px-3 py-1.5 text-xs font-bold text-[#101B3F] hover:bg-gray-200">?? Property Ownership</a>}
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <button onClick={() => updateStatus(p.id, 'approved')} disabled={saving === p.id} className="rounded-lg bg-green-600 px-4 py-2 text-xs font-bold text-white">Approve</button>
                <button onClick={() => updateStatus(p.id, 'rejected')} disabled={saving === p.id} className="rounded-lg bg-red-600 px-4 py-2 text-xs font-bold text-white">Reject</button>
                <button onClick={() => updateStatus(p.id, 'under_review')} disabled={saving === p.id} className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-bold text-white">Under Review</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
