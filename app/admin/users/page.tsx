'use client';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function AdminUsers() {
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState<any[]>([]);
  const [message, setMessage] = useState('');

  async function load() {
    const { data: profiles } = await supabase.from('profiles').select('*').order('created_at', { ascending: false }).limit(100);
    const { data: admins } = await supabase.from('admins').select('user_id, role');
    const { data: providers } = await supabase.from('providers').select('profile_id, display_name');
    const merged = (profiles || []).map(p => {
      const isAdmin = admins?.find(a => a.user_id === p.id);
      const isProvider = providers?.find(pr => pr.profile_id === p.id);
      return {
        ...p,
        role: isAdmin ? `Admin (${isAdmin.role})` : isProvider ? `Provider (${isProvider.display_name})` : 'Buyer',
      };
    });
    setUsers(merged);
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  async function deleteUser(id: string) {
    if (!confirm('Urizeye ko ushaka gusiba uyu mukoresha? Bishobora gusiba amakuru ye yose.')) return;
    setMessage('');
    const { error } = await supabase.from('profiles').delete().eq('id', id);
    if (error) setMessage(error.message);
    else { setMessage('User profile deleted.'); load(); }
  }

  if (loading) return <p className="font-semibold text-[#101B3F]">Loading Users...</p>;

  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-3xl font-black text-[#101B3F]">Users Database</h1>
      <p className="mt-2 text-gray-600 mb-6">View and manage all registered users.</p>
      {message && <div className="mb-4 rounded-lg bg-green-50 p-3 text-sm font-semibold text-green-700">{message}</div>}
      <div className="overflow-x-auto rounded-2xl border bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 text-xs uppercase text-gray-500">
            <tr>
              <th className="px-6 py-3">Name</th>
              <th className="px-6 py-3">Phone</th>
              <th className="px-6 py-3">Role</th>
              <th className="px-6 py-3">Joined</th>
              <th className="px-6 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {users.map((u) => (
              <tr key={u.id} className="hover:bg-gray-50">
                <td className="px-6 py-3 font-semibold text-[#101B3F]">{u.full_name || 'No Name'}</td>
                <td className="px-6 py-3 text-gray-600">{u.phone || 'N/A'}</td>
                <td className="px-6 py-3">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${u.role.includes('Admin') ? 'bg-purple-100 text-purple-700' : u.role.includes('Provider') ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'}`}>{u.role}</span>
                </td>
                <td className="px-6 py-3 text-gray-500">{new Date(u.created_at).toLocaleDateString()}</td>
                <td className="px-6 py-3">
                  <button onClick={() => deleteUser(u.id)} className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-bold text-white">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
