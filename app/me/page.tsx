'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';

const icons = {
  heart: (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s-7.5-4.35-10-8.5C-.5 8.5 2 4 6 4c2 0 3.5 1 4 2 0 0 1-2 4-2 4 0 6.5 4.5 5 8.5C19.5 16.65 12 21 12 21z" />
    </svg>
  ),
  chat: (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
    </svg>
  ),
  feedback: (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
    </svg>
  ),
  settings: (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 15a3 3 0 100-6 3 3 0 000 6z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
    </svg>
  ),
  box: (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12" />
    </svg>
  ),
  shield: (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
  logout: (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9" />
    </svg>
  ),
};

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

        <div className="mt-6 rounded-2xl bg-white p-2 shadow-sm border border-gray-100">
          <MeLink href="/favorites" icon={icons.heart} label="My Favorites" />
          <MeLink href="/messages" icon={icons.chat} label="My Messages" />
          <MeLink href="/feedback" icon={icons.feedback} label="Give Feedback" />
          <MeLink href="/settings" icon={icons.settings} label="Settings" />
          {role === 'Provider' && <MeLink href="/provider/dashboard" icon={icons.box} label="Provider Dashboard" />}
          {role === 'Admin' && <MeLink href="/admin" icon={icons.shield} label="Admin Panel" />}
        </div>

        <button
          onClick={handleLogout}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-red-50 py-4 font-bold text-red-600 hover:bg-red-100 transition"
        >
          {icons.logout}
          Log Out
        </button>
      </div>
    </main>
  );
}

function MeLink({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <Link href={href} className="flex items-center justify-between rounded-xl px-4 py-3 hover:bg-gray-50 transition">
      <span className="flex items-center gap-3 font-semibold text-[#101B3F]">
        <span className="text-[#2457FF]">{icon}</span>
        {label}
      </span>
      <span className="text-gray-400">?</span>
    </Link>
  );
}
