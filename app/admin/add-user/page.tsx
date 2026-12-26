'use client';
import { useState } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';

export default function AdminAddUser() {
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<'buyer' | 'provider' | 'admin'>('buyer');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true); setMessage('');
    if (role === 'admin') {
      const { data: user } = await supabase.from('profiles').select('id').eq('email', email).maybeSingle();
      if (!user) { setMessage('Nta user uri muri iyi email.'); setLoading(false); return; }
      const { error } = await supabase.from('admins').insert({ user_id: user.id, role: 'super_admin' });
      if (error) setMessage(error.message); else setMessage('✅ User yashyizwe nka Admin!');
    } else if (role === 'provider') {
      setMessage('Koresha "Add Provider" page kuri provider.');
    } else {
      setMessage('Nta role ya buyer ikenewe muri admin (buyer ni default).');
    }
    setLoading(false);
  }

  return (
    <div className="max-w-2xl mx-auto">
      <Link href="/admin" className="text-sm font-semibold text-[#2457FF]">← Back to Admin</Link>
      <h1 className="mt-2 text-3xl font-black text-[#101B3F]">Add User Role (Admin)</h1>
      <p className="mt-2 text-gray-600 mb-6">Uzuza email ya user ushaka guhindura role.</p>
      {message && <div className="mb-4 rounded-lg bg-green-50 p-3 text-sm font-semibold text-green-700">{message}</div>}
      <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-2xl border">
        <div><label className="block text-sm font-bold mb-1">Email</label><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full rounded-lg border px-4 py-2" /></div>
        <div><label className="block text-sm font-bold mb-1">Role</label><select value={role} onChange={(e) => setRole(e.target.value as any)} className="w-full rounded-lg border px-4 py-2"><option value="buyer">Buyer</option><option value="provider">Provider</option><option value="admin">Admin</option></select></div>
        <button type="submit" disabled={loading} className="w-full rounded-xl bg-[#2457FF] py-3 font-bold text-white disabled:opacity-50">{loading ? 'Adding...' : 'Add Role'}</button>
      </form>
    </div>
  );
}
