'use client';
import { useState } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';

export default function AdminAddProvider() {
  const [form, setForm] = useState({ display_name: '', provider_type: 'property_owner', phone: '', bio: '', address: '', status: 'approved' });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true); setMessage('');
    const { error } = await supabase.from('providers').insert({
      profile_id: null, // Admin ashobora kongeramo provider nta user
      display_name: form.display_name.trim(),
      provider_type: form.provider_type,
      phone: form.phone.trim(),
      bio: form.bio.trim(),
      address: form.address.trim(),
      verification_status: form.status,
    });
    setLoading(false);
    if (error) setMessage(error.message);
    else { setMessage('✅ Provider yongeweho neza!'); setForm({ display_name: '', provider_type: 'property_owner', phone: '', bio: '', address: '', status: 'approved' }); }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <Link href="/admin" className="text-sm font-semibold text-[#2457FF]">← Back to Admin</Link>
      <h1 className="mt-2 text-3xl font-black text-[#101B3F]">Add Provider (Admin)</h1>
      {message && <div className="mb-4 rounded-lg bg-green-50 p-3 text-sm font-semibold text-green-700">{message}</div>}
      <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-2xl border">
        <div><label className="block text-sm font-bold mb-1">Display Name</label><input value={form.display_name} onChange={(e) => setForm({ ...form, display_name: e.target.value })} required className="w-full rounded-lg border px-4 py-2" /></div>
        <div><label className="block text-sm font-bold mb-1">Provider Type</label><select value={form.provider_type} onChange={(e) => setForm({ ...form, provider_type: e.target.value })} className="w-full rounded-lg border px-4 py-2"><option value="property_owner">Property Owner</option><option value="restaurant_owner">Restaurant Owner</option><option value="shop_owner">Shop</option><option value="salon">Salon</option><option value="transport">Transport</option><option value="other">Other</option></select></div>
        <div><label className="block text-sm font-bold mb-1">Phone</label><input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required className="w-full rounded-lg border px-4 py-2" /></div>
        <div><label className="block text-sm font-bold mb-1">Bio</label><textarea value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} rows={3} className="w-full rounded-lg border px-4 py-2" /></div>
        <div><label className="block text-sm font-bold mb-1">Address</label><input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="w-full rounded-lg border px-4 py-2" /></div>
        <div><label className="block text-sm font-bold mb-1">Status</label><select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="w-full rounded-lg border px-4 py-2"><option value="approved">Approved</option><option value="pending">Pending</option><option value="under_review">Under Review</option></select></div>
        <button type="submit" disabled={loading} className="w-full rounded-xl bg-[#2457FF] py-3 font-bold text-white disabled:opacity-50">{loading ? 'Adding...' : 'Add Provider'}</button>
      </form>
    </div>
  );
}
