'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';

export default function AdminAddListing() {
  const [providers, setProviders] = useState<any[]>([]);
  const [form, setForm] = useState({
    provider_id: '',
    listing_type: 'housing',
    title: '',
    description: '',
    location: '',
    price: '',
    currency: 'RWF',
    category: 'room',
    rent_period: 'month',
    bedrooms: '',
    bathrooms: '',
    cuisine_type: '',
    opening_hours: '',
    contact_phone: '',
    contact_whatsapp: '',
    status: 'approved',
    is_featured: false,
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    (async () => {
      const { data } = await supabase.from('providers').select('id, display_name').eq('verification_status', 'approved');
      setProviders(data || []);
    })();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true); setMessage('');
    const { error } = await supabase.from('listings').insert({
      provider_id: form.provider_id,
      listing_type: form.listing_type,
      title: form.title.trim(),
      description: form.description.trim(),
      location: form.location.trim(),
      price: Number(form.price) || 0,
      currency: form.currency,
      category: form.category,
      rent_period: form.rent_period,
      bedrooms: form.bedrooms ? Number(form.bedrooms) : null,
      bathrooms: form.bathrooms ? Number(form.bathrooms) : null,
      cuisine_type: form.cuisine_type || null,
      opening_hours: form.opening_hours || null,
      contact_phone: form.contact_phone || null,
      contact_whatsapp: form.contact_whatsapp || null,
      status: form.status,
      is_featured: form.is_featured,
    });
    setLoading(false);
    if (error) setMessage(error.message);
    else { setMessage('✅ Listing yongeweho neza!'); setForm({ ...form, title: '', description: '', location: '', price: '', bedrooms: '', bathrooms: '', cuisine_type: '', opening_hours: '' }); }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <Link href="/admin" className="text-sm font-semibold text-[#2457FF]">← Back to Admin</Link>
      <h1 className="mt-2 text-3xl font-black text-[#101B3F]">Add Listing (Admin)</h1>
      <p className="mt-2 text-gray-600 mb-6">Admin ashobora kongeramo listing ako kanya.</p>
      {message && <div className="mb-4 rounded-lg bg-green-50 p-3 text-sm font-semibold text-green-700">{message}</div>}
      <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-2xl border">
        <div>
          <label className="block text-sm font-bold mb-1">Provider</label>
          <select value={form.provider_id} onChange={(e) => setForm({ ...form, provider_id: e.target.value })} required className="w-full rounded-lg border px-4 py-2">
            <option value="">-- Hitamo umucuruzi --</option>
            {providers.map((p) => <option key={p.id} value={p.id}>{p.display_name}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-bold mb-1">Listing Type</label>
          <select value={form.listing_type} onChange={(e) => setForm({ ...form, listing_type: e.target.value })} className="w-full rounded-lg border px-4 py-2">
            <option value="housing">Housing</option>
            <option value="restaurant">Restaurant</option>
          </select>
        </div>
        <div><label className="block text-sm font-bold mb-1">Title</label><input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required className="w-full rounded-lg border px-4 py-2" /></div>
        <div><label className="block text-sm font-bold mb-1">Description</label><textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required rows={4} className="w-full rounded-lg border px-4 py-2" /></div>
        <div><label className="block text-sm font-bold mb-1">Location</label><input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} required className="w-full rounded-lg border px-4 py-2" /></div>
        <div className="grid grid-cols-2 gap-3">
          <div><label className="block text-sm font-bold mb-1">Price</label><input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="w-full rounded-lg border px-4 py-2" /></div>
          <div><label className="block text-sm font-bold mb-1">Currency</label><input value={form.currency} onChange={(e) => setForm({ ...form, currency: e.target.value })} className="w-full rounded-lg border px-4 py-2" /></div>
        </div>
        <div><label className="block text-sm font-bold mb-1">Category</label><select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full rounded-lg border px-4 py-2"><option value="room">Room</option><option value="apartment">Apartment</option><option value="house">House</option></select></div>
        <div className="grid grid-cols-2 gap-3">
          <div><label className="block text-sm font-bold mb-1">Bedrooms</label><input type="number" value={form.bedrooms} onChange={(e) => setForm({ ...form, bedrooms: e.target.value })} className="w-full rounded-lg border px-4 py-2" /></div>
          <div><label className="block text-sm font-bold mb-1">Bathrooms</label><input type="number" value={form.bathrooms} onChange={(e) => setForm({ ...form, bathrooms: e.target.value })} className="w-full rounded-lg border px-4 py-2" /></div>
        </div>
        <div><label className="block text-sm font-bold mb-1">Contact Phone</label><input value={form.contact_phone} onChange={(e) => setForm({ ...form, contact_phone: e.target.value })} className="w-full rounded-lg border px-4 py-2" /></div>
        <div><label className="block text-sm font-bold mb-1">Contact WhatsApp</label><input value={form.contact_whatsapp} onChange={(e) => setForm({ ...form, contact_whatsapp: e.target.value })} className="w-full rounded-lg border px-4 py-2" /></div>
        <div><label className="block text-sm font-bold mb-1">Status</label><select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="w-full rounded-lg border px-4 py-2"><option value="approved">Approved (public)</option><option value="pending">Pending</option><option value="draft">Draft</option></select></div>
        <label className="flex items-center gap-2"><input type="checkbox" checked={form.is_featured} onChange={(e) => setForm({ ...form, is_featured: e.target.checked })} /> Featured</label>
        <button type="submit" disabled={loading} className="w-full rounded-xl bg-[#2457FF] py-3 font-bold text-white disabled:opacity-50">{loading ? 'Adding...' : 'Add Listing'}</button>
      </form>
    </div>
  );
}
