'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';

export default function AdminUsers() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState<any[]>([]);

  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.replace('/login'); return; }

      // Dukura abantu bose bari muri 'profiles'
      const { data: profiles } = await supabase.from('profiles').select('*').order('created_at', { ascending: false });
      
      // Dukura n'abacuruzi (providers) kugira ngo tubamenye
      const { data: providers } = await supabase.from('providers').select('profile_id, provider_type');
      
      // Duhuza amakuru
      const mergedData = profiles?.map(p => {
        const isProvider = providers?.find(pr => pr.profile_id === p.id);
        return {
          ...p,
          role: isProvider ? `Provider (${isProvider.provider_type.replace('_', ' ')})` : 'Regular User'
        };
      });

      setUsers(mergedData || []);
      setLoading(false);
    })();
  }, [router]);

  if (loading) return <p className="font-semibold text-[#101B3F]">Loading Users Data...</p>;

  return (
    <div>
      <h1 className="text-3xl font-black text-[#101B3F]">All Users Database</h1>
      <p className="mt-2 text-gray-600">View and manage every registered user on HAFI.</p>

      <div className="mt-8 overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
        <table className="w-full text-left text-sm text-gray-600">
          <thead className="bg-gray-50 text-xs uppercase text-gray-500 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4">Full Name</th>
              <th className="px-6 py-4">Role</th>
              <th className="px-6 py-4">Phone</th>
              <th className="px-6 py-4">Joined Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {users.map((u) => (
              <tr key={u.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-semibold text-[#101B3F]">{u.full_name || 'No Name'}</td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${u.role.includes('Provider') ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'}`}>
                    {u.role}
                  </span>
                </td>
                <td className="px-6 py-4">{u.phone || 'N/A'}</td>
                <td className="px-6 py-4">{new Date(u.created_at).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}