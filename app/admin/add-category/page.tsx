'use client';
import { useState } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';

export default function AdminAddCategory() {
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [categories, setCategories] = useState<any[]>([]);

  async function loadCategories() {
    const { data } = await supabase.from('categories').select('*').order('name');
    setCategories(data || []);
  }

  useState(() => { loadCategories(); });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true); setMessage('');
    const { error } = await supabase.from('categories').insert({ name: name.trim() });
    setLoading(false);
    if (error) setMessage(error.message);
    else { setMessage('✅ Category yongeweho!'); setName(''); loadCategories(); }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <Link href="/admin" className="text-sm font-semibold text-[#2457FF]">← Back to Admin</Link>
      <h1 className="mt-2 text-3xl font-black text-[#101B3F]">Add Category / Service (Admin)</h1>
      {message && <div className="mb-4 rounded-lg bg-green-50 p-3 text-sm font-semibold text-green-700">{message}</div>}
      <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-2xl border">
        <div><label className="block text-sm font-bold mb-1">Category Name</label><input value={name} onChange={(e) => setName(e.target.value)} required className="w-full rounded-lg border px-4 py-2" placeholder="e.g. Tailor, Electrician" /></div>
        <button type="submit" disabled={loading} className="w-full rounded-xl bg-[#2457FF] py-3 font-bold text-white disabled:opacity-50">{loading ? 'Adding...' : 'Add Category'}</button>
      </form>
      <div className="mt-6">
        <h2 className="text-lg font-bold mb-2">Existing Categories</h2>
        <ul className="space-y-1">
          {categories.map((c) => <li key={c.id} className="text-sm text-gray-600">• {c.name}</li>)}
        </ul>
      </div>
    </div>
  );
}
