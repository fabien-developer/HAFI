'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  const SECRET_PIN = '2026';
  const ADMIN_EMAIL = 'irasoftfabien@gmail.com'; // Hindura iyi niba ari iyi

  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user || user.email !== ADMIN_EMAIL) {
        router.replace('/');
        return;
      }
      setIsAdmin(true);
      if (sessionStorage.getItem('admin_unlocked') === 'true') setIsUnlocked(true);
    })();
  }, [router]);

  function handleUnlock(e: React.FormEvent) {
    e.preventDefault();
    if (pin === SECRET_PIN) {
      sessionStorage.setItem('admin_unlocked', 'true');
      setIsUnlocked(true);
      setError('');
    } else {
      setError('PIN itari yo. Ongera ugerageze.');
      setPin('');
    }
  }

  async function handleLogout() {
    sessionStorage.removeItem('admin_unlocked');
    await supabase.auth.signOut();
    router.push('/');
  }

  if (isAdmin === null) return <div className="p-10 text-center font-bold">Checking Admin Access...</div>;

  if (!isUnlocked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#101B3F]">
        <div className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-2xl">
          <h1 className="text-2xl font-black text-center text-[#101B3F]">Admin Security</h1>
          <p className="text-sm text-gray-500 mt-2 text-center mb-6">Enter your 4-digit PIN to access.</p>
          <form onSubmit={handleUnlock} className="space-y-4">
            <input type="password" maxLength={4} value={pin} onChange={(e) => setPin(e.target.value)} placeholder="••••" className="w-full text-center text-3xl tracking-widest rounded-xl border-2 border-gray-200 py-3 focus:border-[#2457FF] focus:outline-none" autoFocus />
            {error && <p className="text-sm text-red-600 text-center font-semibold">{error}</p>}
            <button type="submit" className="w-full rounded-xl bg-[#2457FF] py-3 font-bold text-white hover:bg-blue-700 transition">Unlock Dashboard</button>
          </form>
        </div>
      </div>
    );
  }

  const links = [
    { name: 'Overview', href: '/admin' },
    { name: 'Users', href: '/admin/users' },
    { name: 'Providers', href: '/admin/providers' },
    { name: 'Listings', href: '/admin/listings' },
    { name: 'Live Chats', href: '/admin/messages' },
    { name: 'Feedback Inbox', href: '/admin/feedback' }, // IYI NSHYA YONGEWEHO
    { name: 'Reported Scammers', href: '/admin/scammers' },
    { name: 'System History', href: '/admin/audit' },
  ];

  return (
    <div className="flex min-h-screen bg-[#F3F6FF]">
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col hidden md:flex">
        <div className="p-6 border-b border-gray-100">
          <Link href="/" className="text-2xl font-black text-[#2457FF]">hafi<span className="text-[#FF6B00]">.</span> <span className="text-sm text-gray-500">Admin</span></Link>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          {links.map((link) => (
            <Link key={link.name} href={link.href} className={`block rounded-lg px-4 py-3 font-semibold transition ${pathname === link.href ? 'bg-[#2457FF] text-white' : 'text-gray-600 hover:bg-gray-50'}`}>{link.name}</Link>
          ))}
        </nav>
        <div className="p-4 border-t border-gray-100">
          <button onClick={handleLogout} className="w-full rounded-lg px-4 py-3 text-left font-semibold text-red-600 hover:bg-red-50">Lock & Logout</button>
        </div>
      </aside>
      <main className="flex-1"><div className="p-6 md:p-10">{children}</div></main>
    </div>
  );
}