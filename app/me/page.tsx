'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';

export default function MePage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [role, setRole] = useState<string>('Buyer');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.replace('/login'); return; }
      setUser(user);

      const { data: prof } = await supabase.from('profiles').select('*').eq('id', user.id).maybeSingle();
      setProfile(prof);

      const { data: admin } = await supabase.from('admins').select('role').eq('user_id', user.id).maybeSingle();
      if (admin) { setRole('Admin'); setLoading(false); return; }

      const { data: provider } = await supabase.from('providers').select('id, display_name').eq('profile_id', user.id).maybeSingle();
      if (provider) { setRole('Provider'); setLoading(false); return; }

      setLoading(false);
    })();
  }, [router]);

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push('/');
  }

  if (loading) return <div className="flex min-h-screen items-center justify-center bg-[#F3F6FF]"><p className="font-bold">Loading...</p></div>;

  return (
    <main className="min-h-screen bg-[#F3F6FF] pb-24">
      <div className="mx-auto max-w-lg px-4 pt-8">
        {/* Profile Header */}
        <div className="rounded-2xl bg-white p-6 text-center shadow-sm border border-gray-100">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#2457FF] to-[#FF6B00] text-3xl font-black text-white">
            {profile?.full_name?.charAt(0)?.toUpperCase() || user?.email?.charAt(0)?.toUpperCase() || 'U'}
          </div>
          <h1 className="mt-4 text-xl font-black text-[#101B3F]">{profile?.full_name || 'HAFI User'}</h1>
          <p className="text-sm text-gray-500">{user?.email}</p>
          <span className="mt-3 inline-block rounded-full bg-blue-100 px-4 py-1 text-xs font-bold text-[#2457FF]">
            {role}
          </span>
        </div>

        {/* Quick Stats */}
        <div className="mt-4 grid grid-cols-3 gap-3">
          <div className="rounded-xl bg-white p-4 text-center shadow-sm">
            <p className="text-2xl font-black text-[#2457FF]">0</p>
            <p className="text-xs text-gray-500">Saved</p>
          </div>
          <div className="rounded-xl bg-white p-4 text-center shadow-sm">
            <p className="text-2xl font-black text-[#FF6B00]">0</p>
            <p className="text-xs text-gray-500">Bookings</p>
          </div>
          <div className="rounded-xl bg-white p-4 text-center shadow-sm">
            <p className="text-2xl font-black text-[#101B3F]">0</p>
            <p className="text-xs text-gray-500">Messages</p>
          </div>
        </div>

        {/* Menu Links */}
        <div className="mt-6 rounded-2xl bg-white p-2 shadow-sm border border-gray-100">
          <MeLink href="/favorites" icon="??" label="My Favorites" />
          <MeLink href="/messages" icon="??" label="My Messages" />
          <MeLink href="/feedback" icon="??" label="Give Feedback" />
          <MeLink href="/settings" icon="??" label="Settings" />
          {role === 'Provider' && <MeLink href="/provider/dashboard" icon="??" label="Provider Dashboard" />}
          {role === 'Admin' && <MeLink href="/admin" icon="???" label="Admin Panel" />}
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="mt-6 w-full rounded-2xl bg-red-50 py-4 font-bold text-red-600 hover:bg-red-100 transition"
        >
          ?? Log Out
        </button>
      </div>
    </main>
  );
}

function MeLink({ href, icon, label }: { href: string; icon: string; label: string }) {
  return (
    <Link href={href} className="flex items-center justify-between rounded-xl px-4 py-3 hover:bg-gray-50 transition">
      <span className="flex items-center gap-3 font-semibold text-[#101B3F]">
        <span className="text-xl">{icon}</span> {label}
      </span>
      <span className="text-gray-400">?</span>
    </Link>
  );
}
